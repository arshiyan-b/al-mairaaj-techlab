// Runs Cambridge-style pseudocode (0478, 2210 and 9618) and records a trace table.
//
// run(source, inputs) returns { output, trace, notes, error }.
// It never throws: mistakes in the program come back as error { line, message }.

const MAX_STEPS = 400_000;
const MAX_OUTPUT = 1000;
const MAX_ROWS = 300;
const MAX_DEPTH = 400;

const KEYWORDS = new Set(("DECLARE CONSTANT IF THEN ELSE ENDIF CASE OF OTHERWISE ENDCASE FOR TO STEP NEXT WHILE DO ENDWHILE REPEAT UNTIL INPUT OUTPUT PRINT " +
  "PROCEDURE ENDPROCEDURE FUNCTION ENDFUNCTION RETURNS RETURN CALL BYREF BYVAL AND OR NOT DIV MOD TRUE FALSE ARRAY TYPE ENDTYPE " +
  "INTEGER REAL STRING CHAR BOOLEAN DATE OPENFILE READFILE WRITEFILE CLOSEFILE READ WRITE APPEND").split(" "));
const BASIC = ["INTEGER", "REAL", "STRING", "CHAR", "BOOLEAN", "DATE"];

class Problem extends Error { constructor(line, message) { super(message); this.line = line; } }
class Return { constructor(value) { this.value = value; } }

function tokenise(source) {
  const tokens = [];
  source.split("\n").forEach((text, i) => {
    const line = i + 1;
    let p = 0;
    while (p < text.length) {
      const rest = text.slice(p);
      let m;
      if ((m = rest.match(/^\s+/))) { p += m[0].length; continue; }
      if (rest.startsWith("//")) break;
      if ((m = rest.match(/^["“”]([^"“”]*)["“”]/)) || (m = rest.match(/^['‘’]([^'‘’]*)['‘’]/))) tokens.push({ t: "text", v: m[1], line });
      else if (/^["'“”‘’]/.test(rest)) throw new Problem(line, "This text has no closing quotation mark.");
      else if ((m = rest.match(/^\d+(\.\d+)?/))) tokens.push({ t: "num", v: Number(m[0]), line });
      else if ((m = rest.match(/^[A-Za-z_]\w*/))) {
        const word = m[0];
        if (KEYWORDS.has(word)) tokens.push({ t: "key", v: word, line });
        else tokens.push({ t: "name", v: word, line });
      } else if ((m = rest.match(/^(<-|←|<=|>=|<>|≤|≥|≠|[-+*/^&=<>()[\],:.])/))) {
        const v = { "←": "<-", "≤": "<=", "≥": ">=", "≠": "<>" }[m[0]] || m[0];
        tokens.push({ t: "op", v, line });
      } else throw new Problem(line, `"${rest[0]}" isn't used in pseudocode.`);
      p += m[0].length;
    }
    tokens.push({ t: "eol", v: "the end of the line", line });
  });
  tokens.push({ t: "eof", v: "the end of the program", line: source.split("\n").length });
  return tokens;
}

function parse(tokens) {
  let i = 0;
  const peek = (n = 0) => tokens[Math.min(i + n, tokens.length - 1)];
  const is = (v) => (peek().t === "op" || peek().t === "key") && peek().v === v;
  const fail = (message, token = peek()) => { throw new Problem(token.line, message); };
  const show = (tok) => (tok.t === "eol" || tok.t === "eof" ? tok.v : `"${tok.v}"`);
  const take = (v) => (is(v) ? tokens[i++] : null);
  const need = (v, why) => take(v) || fail(why || `Expected ${v} here, but found ${show(peek())}.`);
  const name = (what = "a name") => {
    if (peek().t === "name") return tokens[i++].v;
    if (peek().t === "key") fail(`${peek().v} is a pseudocode keyword, so it can't be used as ${what}.`);
    return fail(`Expected ${what} here, but found ${show(peek())}.`);
  };
  const skipLines = () => { while (peek().t === "eol") i++; };
  const endLine = () => {
    if (peek().t !== "eol" && peek().t !== "eof") fail(`${show(peek())} wasn't expected here. Put each statement on its own line.`);
  };

  // Expressions, loosest first
  const binary = (next, ops) => () => {
    let left = next();
    while ((peek().t === "op" || peek().t === "key") && ops.includes(peek().v)) {
      const { v: op, line } = tokens[i++];
      left = { k: "bin", op, left, right: next(), line };
    }
    return left;
  };
  const primary = () => {
    const tok = peek();
    if (tok.t === "num" || tok.t === "text") { i++; return { k: "lit", v: tok.v, line: tok.line }; }
    if (take("TRUE")) return { k: "lit", v: true, line: tok.line };
    if (take("FALSE")) return { k: "lit", v: false, line: tok.line };
    if (take("(")) { const e = expression(); need(")", "This bracket is never closed."); return e; }
    // DIV and MOD are written as functions in 0478 and 2210, and as operators in 9618.
    if ((is("DIV") || is("MOD")) && peek(1).v === "(") {
      const op = tokens[i++].v; i++;
      const left = expression(); need(","); const right = expression(); need(")");
      return { k: "bin", op, left, right, line: tok.line };
    }
    if (tok.t === "name") return place();
    return fail(`Expected a value here, but found ${show(tok)}.`);
  };
  const power = () => {
    const base = primary();
    if (!is("^")) return base;
    const { line } = tokens[i++];
    return { k: "bin", op: "^", left: base, right: unary(), line };
  };
  const unary = () => {
    const { line } = peek();
    if (take("-")) return { k: "neg", e: unary(), line };
    if (take("+")) return unary();
    return power();
  };
  const times = binary(unary, ["*", "/", "DIV", "MOD"]);
  const plus = binary(times, ["+", "-", "&"]);
  const compare = binary(plus, ["=", "<>", "<", ">", "<=", ">="]);
  const not = () => { const { line } = peek(); return take("NOT") ? { k: "not", e: not(), line } : compare(); };
  const and = binary(not, ["AND"]);
  const expression = binary(and, ["OR"]);

  // Something with a place in memory: a variable, an array element or a field.
  function place() {
    const { line } = peek();
    let node = { k: "var", name: name(), line };
    if (is("(")) return { k: "call", name: node.name, args: args(), line };
    for (;;) {
      if (take("[")) {
        const at = [expression()];
        while (take(",")) at.push(expression());
        need("]", "This square bracket is never closed.");
        node = { k: "index", base: node, at, line };
      } else if (take(".")) node = { k: "field", base: node, name: name("a field name"), line };
      else return node;
    }
  }
  function args() {
    const list = [];
    if (!take("(")) return list;
    if (take(")")) return list;
    do list.push(expression()); while (take(","));
    need(")", "This bracket is never closed.");
    return list;
  }

  function type() {
    const tok = peek();
    if (take("ARRAY")) {
      need("[", "An array needs its bounds, like ARRAY[1:10] OF INTEGER.");
      const bounds = [];
      do { const low = expression(); need(":"); bounds.push([low, expression()]); } while (take(","));
      need("]"); need("OF");
      return { array: bounds, of: type() };
    }
    if (tok.t === "key" && BASIC.includes(tok.v)) { i++; return { basic: tok.v }; }
    if (tok.t === "name") {
      if (BASIC.includes(tok.v.toUpperCase())) fail(`Write data types in capitals: ${tok.v.toUpperCase()}.`);
      i++; return { record: tok.v, line: tok.line };
    }
    return fail(`Expected a data type such as INTEGER or STRING, but found ${show(tok)}.`);
  }
  function parameters() {
    const list = [];
    if (!take("(")) return list;
    if (take(")")) return list;
    let byRef = false;
    do {
      if (take("BYREF")) byRef = true; else if (take("BYVAL")) byRef = false;
      const names = [name("a parameter name")];
      // "a, b : INTEGER" shares one type
      while (is(",") && peek(1).t === "name" && peek(2).v !== ":" ) { i++; names.push(name()); }
      if (is(",") && peek(1).t === "name") { i++; names.push(name()); }
      need(":", "Give each parameter a data type, like Name : STRING.");
      const t = type();
      names.forEach((n) => list.push({ name: n, type: t, byRef }));
    } while (take(","));
    need(")");
    return list;
  }

  const atEnd = (ends) => peek().t === "eof" || (peek().t === "key" && ends.includes(peek().v));
  function block(ends, opener, stop) {
    const body = [];
    for (;;) {
      skipLines();
      if (atEnd(ends) || (stop && stop())) break;
      body.push(statement());
      endLine();
    }
    if (peek().t === "eof" && ends.length) fail(`This ${opener.v} is never finished. It needs ${ends.join(" or ")}.`, opener);
    return body;
  }
  // A CASE branch starts "value :" or "low TO high :"
  const startsBranch = () => {
    if (is("OTHERWISE")) return true;
    if (!(peek().t === "num" || peek().t === "text" || is("-") || is("TRUE") || is("FALSE"))) return false;
    for (let n = 0; peek(n).t !== "eol" && peek(n).t !== "eof"; n++) if (peek(n).v === ":" && peek(n).t === "op") return true;
    return false;
  };

  function statement() {
    const first = peek();
    const { line } = first;
    if (take("DECLARE")) {
      const names = [name("a variable name")];
      while (take(",")) names.push(name("a variable name"));
      need(":", "Give the variable a data type, like DECLARE Total : INTEGER.");
      return { k: "declare", names, type: type(), line };
    }
    if (take("CONSTANT")) {
      const n = name("a constant name");
      take("<-") || need("=", "Give the constant a value, like CONSTANT Pi <- 3.142.");
      return { k: "constant", name: n, e: expression(), line };
    }
    if (take("TYPE")) {
      const n = name("a type name");
      const fields = [];
      skipLines();
      while (!is("ENDTYPE")) {
        need("DECLARE", "Each field in a TYPE starts with DECLARE, and the TYPE ends with ENDTYPE.");
        const names = [name("a field name")];
        while (take(",")) names.push(name());
        need(":");
        const t = type();
        names.forEach((f) => fields.push({ name: f, type: t }));
        endLine(); skipLines();
      }
      i++;
      return { k: "type", name: n, fields, line };
    }
    if (take("IF")) {
      const test = expression();
      skipLines();
      need("THEN", "IF needs THEN after its condition.");
      const yes = block(["ELSE", "ENDIF"], first);
      const no = take("ELSE") ? block(["ENDIF"], first) : [];
      need("ENDIF");
      return { k: "if", test, yes, no, line };
    }
    if (take("CASE")) {
      need("OF");
      const subject = place();
      const branches = []; let other = null;
      skipLines();
      while (!is("ENDCASE")) {
        if (peek().t === "eof") fail("This CASE is never finished. It needs ENDCASE.", first);
        if (!startsBranch()) fail("Start each CASE branch with a value and a colon, like 1 : OUTPUT \"One\".");
        if (take("OTHERWISE")) { take(":"); other = block(["ENDCASE"], first, startsBranch); continue; }
        const values = [];
        do { const low = unary(); values.push(take("TO") ? [low, unary()] : [low]); } while (take(","));
        need(":");
        branches.push({ values, body: block(["ENDCASE", "OTHERWISE"], first, startsBranch) });
      }
      i++;
      return { k: "case", subject, branches, other, line };
    }
    if (take("FOR")) {
      const counter = name("a counter variable");
      need("<-", "FOR needs a starting value, like FOR Count <- 1 TO 10.");
      const from = expression(); need("TO"); const to = expression();
      const step = take("STEP") ? expression() : null;
      const body = block(["NEXT"], first);
      need("NEXT");
      if (peek().t === "name") {
        const tok = tokens[i++];
        if (tok.v.toLowerCase() !== counter.toLowerCase()) fail(`This loop counts with ${counter}, so it should end with NEXT ${counter}.`, tok);
      }
      return { k: "for", counter, from, to, step, body, line };
    }
    if (take("WHILE")) {
      const test = expression();
      skipLines(); take("DO");
      const body = block(["ENDWHILE"], first); need("ENDWHILE");
      return { k: "while", test, body, line };
    }
    if (take("REPEAT")) {
      const body = block(["UNTIL"], first); need("UNTIL");
      return { k: "repeat", test: expression(), body, line };
    }
    if (take("INPUT")) {
      const list = [];
      if (peek().t === "text") { const prompt = expression(); take(","); list.push({ prompt }); }
      do list.push({ to: place() }); while (take(","));
      return { k: "input", list, line };
    }
    if (take("OUTPUT") || take("PRINT")) {
      const list = [expression()];
      while (take(",")) list.push(expression());
      return { k: "output", list, line };
    }
    if (is("PROCEDURE") || is("FUNCTION")) {
      const fn = tokens[i++].v === "FUNCTION";
      const n = name(fn ? "a function name" : "a procedure name");
      const params = parameters();
      let returns = null;
      if (fn) { need("RETURNS", "A FUNCTION says what it gives back, like RETURNS INTEGER."); returns = type(); }
      const end = fn ? "ENDFUNCTION" : "ENDPROCEDURE";
      const body = block([end], first); need(end);
      return { k: "sub", fn, name: n, params, returns, body, line };
    }
    if (take("RETURN")) return { k: "return", e: expression(), line };
    if (take("CALL")) { const n = name("a procedure name"); return { k: "do", name: n, args: args(), line }; }
    if (take("OPENFILE")) {
      const file = expression(); need("FOR");
      const mode = ["READ", "WRITE", "APPEND"].find(take) || fail("Open a file FOR READ, WRITE or APPEND.");
      return { k: "open", file, mode, line };
    }
    if (take("READFILE")) { const file = expression(); need(","); return { k: "read", file, to: place(), line }; }
    if (take("WRITEFILE")) { const file = expression(); need(","); return { k: "write", file, e: expression(), line }; }
    if (take("CLOSEFILE")) return { k: "close", file: expression(), line };
    if (first.t === "name") {
      const upper = first.v.toUpperCase();
      if (KEYWORDS.has(upper) && peek(1).v !== "<-") fail(`Write keywords in capitals: ${upper}.`);
      const to = place();
      if (to.k === "call") fail(`Use CALL to run a procedure: CALL ${to.name}(...).`, first);
      if (is("=")) fail("Use ← (type <-) to store a value. The = sign compares two values.");
      need("<-", `"${first.v}" isn't a statement. To store a value, write ${first.v} <- value.`);
      return { k: "set", to, e: expression(), line };
    }
    if (first.t === "key" && /^(END|ELSE|NEXT|UNTIL|THEN)/.test(first.v)) fail(`${first.v} has nothing to finish here.`);
    return fail(`A statement can't start with ${show(first)}.`);
  }

  const program = block([], peek());
  return program;
}

const BUILT_IN = {
  length: [1, (s) => text(s).length],
  lcase: [1, (s) => text(s).toLowerCase()], to_lower: [1, (s) => text(s).toLowerCase()],
  ucase: [1, (s) => text(s).toUpperCase()], to_upper: [1, (s) => text(s).toUpperCase()],
  substring: [3, (s, at, n) => part(text(s), at, n)], mid: [3, (s, at, n) => part(text(s), at, n)],
  left: [2, (s, n) => part(text(s), 1, n)],
  right: [2, (s, n) => part(text(s), text(s).length - n + 1, n)],
  round: [2, (x, places) => { const f = 10 ** places; return Math.sign(x) * Math.round((Math.abs(x) + Number.EPSILON) * f) / f; }],
  int: [1, (x) => Math.trunc(x)],
  random: [0, () => Math.random()], rand: [1, (x) => Math.random() * x],
  asc: [1, (c) => text(c).charCodeAt(0)], chr: [1, (n) => String.fromCharCode(n)],
  num_to_str: [1, (x) => String(x)], str_to_num: [1, (s) => { const n = Number(s); if (Number.isNaN(n) || !String(s).trim()) throw new Error(`"${s}" isn't a number.`); return n; }],
  is_num: [1, (s) => String(s).trim() !== "" && !Number.isNaN(Number(s))],
};
function text(s) { if (typeof s !== "string") throw new Error(`This works on text, but was given ${display(s)}.`); return s; }
function part(s, at, n) {
  if (at < 1 || n < 0 || at + n - 1 > s.length) throw new Error(`"${s}" has ${s.length} characters, so it has no ${n} characters starting at position ${at}.`);
  return s.slice(at - 1, at - 1 + n);
}
export const display = (v) => {
  if (v === undefined) return "";
  if (typeof v === "boolean") return v ? "TRUE" : "FALSE";
  if (typeof v === "number") return String(Number(v.toPrecision(12)));
  if (typeof v === "object") return v.cells ? "an array" : "a record";
  return v;
};
const kind = (v) => (typeof v === "number" ? "a number" : typeof v === "boolean" ? "TRUE or FALSE" : typeof v === "string" ? "text" : display(v));

export function run(source, inputs = [], files = {}) {
  const output = [], notes = [], rows = [], columns = [];
  const result = { output, notes, trace: { columns, rows, cut: false }, error: null };
  const disk = new Map(Object.entries(files)), open = new Map();
  const waiting = [...inputs];
  const globals = new Map(), subs = new Map(), types = new Map();
  let steps = 0, depth = 0, row = null;

  const note = (m) => { if (!notes.includes(m)) notes.push(m); };
  const stop = (line, message) => { throw new Problem(line, message); };
  function record(column, value) {
    if (!columns.includes(column)) columns.push(column);
    if (!row || column in row) {
      if (rows.length >= MAX_ROWS) { result.trace.cut = true; return; }
      rows.push((row = {}));
    }
    row[column] = display(value);
  }

  function blank(type, line, scope) {
    if (type.array) {
      const bounds = type.array.map(([a, b]) => [evaluate(a, scope), evaluate(b, scope)]);
      const size = bounds.reduce((n, [a, b]) => n * (b - a + 1), 1);
      if (!(size > 0) || size > 100_000 || !Number.isInteger(size)) stop(line, "These array bounds don't work. Use whole numbers, with the smaller one first.");
      return { bounds, of: type.of, cells: new Map() };
    }
    if (type.record) {
      const fields = types.get(type.record.toLowerCase());
      if (!fields) stop(type.line || line, `There is no data type called ${type.record}.`);
      const fieldCells = new Map();
      for (const f of fields) fieldCells.set(f.name.toLowerCase(), { name: f.name, type: f.type, value: f.type.basic ? undefined : blank(f.type, line, scope) });
      return { fields: fieldCells };
    }
    return undefined;
  }
  const copy = (v) => {
    if (typeof v !== "object") return v;
    if (v.cells) return { ...v, cells: new Map([...v.cells].map(([k, x]) => [k, { ...x, value: copy(x.value) }])) };
    return { fields: new Map([...v.fields].map(([k, x]) => [k, { ...x, value: copy(x.value) }])) };
  };
  function check(value, type, label, line) {
    const t = type && type.basic;
    if (!t) return;
    const ok = t === "INTEGER" ? Number.isInteger(value) : t === "REAL" ? typeof value === "number" : t === "BOOLEAN" ? typeof value === "boolean"
      : t === "CHAR" ? typeof value === "string" && value.length === 1 : typeof value === "string";
    if (!ok) stop(line, `${label} is ${t === "INTEGER" ? "an INTEGER" : `a ${t}`}, so it can't store ${typeof value === "string" ? `"${value}"` : display(value)}.`);
  }

  const look = (name, scope) => scope.get(name.toLowerCase()) || globals.get(name.toLowerCase());

  /** Finds the cell a variable, array element or field lives in. */
  function cellOf(node, scope, making) {
    if (node.k === "var") {
      let cell = look(node.name, scope);
      if (!cell) {
        if (!making) stop(node.line, `${node.name} doesn't have a value yet. Check the spelling, or give it a value first.`);
        cell = { name: node.name, value: undefined };
        scope.set(node.name.toLowerCase(), cell);
        note(`${node.name} isn't declared. It still runs here, but in an exam write DECLARE ${node.name} first.`);
      }
      return { cell, label: cell.name };
    }
    if (node.k === "index") {
      const { cell, label } = cellOf(node.base, scope, false);
      const array = cell.value;
      if (!array || !array.cells) stop(node.line, `${label} isn't an array.`);
      const at = node.at.map((e) => evaluate(e, scope));
      if (at.length !== array.bounds.length) stop(node.line, `${label} needs ${array.bounds.length === 1 ? "one index" : `${array.bounds.length} indexes`}.`);
      at.forEach((n, d) => {
        const [low, high] = array.bounds[d];
        if (!Number.isInteger(n) || n < low || n > high) stop(node.line, `${label} runs from ${low} to ${high}, so it has no position ${display(n)}.`);
      });
      const key = at.join(",");
      if (!array.cells.has(key)) array.cells.set(key, { type: array.of, value: array.of.basic ? undefined : blank(array.of, node.line, scope) });
      return { cell: array.cells.get(key), label: `${label}[${key}]` };
    }
    if (node.k === "field") {
      const { cell, label } = cellOf(node.base, scope, false);
      const field = cell.value && cell.value.fields && cell.value.fields.get(node.name.toLowerCase());
      if (!field) stop(node.line, `${label} has no field called ${node.name}.`);
      return { cell: field, label: `${label}.${field.name}` };
    }
    return stop(node.line, "A value can't be stored here.");
  }
  function assign(node, value, scope, line) {
    const { cell, label } = cellOf(node, scope, true);
    if (cell.constant) stop(line, `${label} is a constant, so it can't change.`);
    check(value, cell.type, label, line);
    cell.value = copy(value);
    if (typeof value !== "object") record(label, value);
  }

  function evaluate(node, scope) {
    switch (node.k) {
      case "lit": return node.v;
      case "var": case "index": case "field": {
        if (node.k === "var" && !look(node.name, scope) && subs.get(node.name.toLowerCase())?.fn) return call(node.name, [], scope, node.line, true);
        const { cell, label } = cellOf(node, scope, false);
        if (cell.value === undefined) stop(node.line, `${label} doesn't have a value yet.`);
        return cell.value;
      }
      case "call": return call(node.name, node.args, scope, node.line, true);
      case "neg": return -number(evaluate(node.e, scope), "-", node.line);
      case "not": return !truth(evaluate(node.e, scope), "NOT", node.line);
      default: return operate(node, scope);
    }
  }
  const number = (v, op, line) => (typeof v === "number" ? v : stop(line, `${op} works on numbers, but was given ${kind(v)}${op === "+" ? ". Join text with &" : ""}.`));
  const truth = (v, op, line) => (typeof v === "boolean" ? v : stop(line, `${op} needs TRUE or FALSE, but was given ${kind(v)}.`));
  function operate({ op, left, right, line }, scope) {
    const a = evaluate(left, scope);
    if (op === "AND") return truth(a, op, line) && truth(evaluate(right, scope), op, line);
    if (op === "OR") return truth(a, op, line) || truth(evaluate(right, scope), op, line);
    const b = evaluate(right, scope);
    if (op === "&") return display(a) + display(b);
    if (["=", "<>", "<", ">", "<=", ">="].includes(op)) {
      if (typeof a !== typeof b || typeof a === "object") stop(line, `You can't compare ${kind(a)} with ${kind(b)}.`);
      return { "=": a === b, "<>": a !== b, "<": a < b, ">": a > b, "<=": a <= b, ">=": a >= b }[op];
    }
    number(a, op, line); number(b, op, line);
    if (["/", "DIV", "MOD"].includes(op) && b === 0) stop(line, "A number can't be divided by zero.");
    switch (op) {
      case "+": return a + b;
      case "-": return a - b;
      case "*": return a * b;
      case "/": return a / b;
      case "^": return a ** b;
      case "DIV": return Math.trunc(a / b);
      default: return a % b;
    }
  }

  function call(name, args, scope, line, wantsValue) {
    const sub = subs.get(name.toLowerCase());
    if (!sub) {
      const built = BUILT_IN[name.toLowerCase()];
      if (name.toLowerCase() === "eof") {
        const file = evaluate(args[0], scope), f = open.get(file);
        if (!f) stop(line, `${file} isn't open.`);
        return f.at >= f.lines.length;
      }
      if (!built || !wantsValue) stop(line, `There is no ${wantsValue ? "function" : "procedure"} called ${name}.`);
      const values = args.map((a) => evaluate(a, scope));
      if (values.length !== built[0]) stop(line, `${name.toUpperCase()} takes ${built[0]} value${built[0] === 1 ? "" : "s"}, but was given ${values.length}.`);
      try { return built[1](...values); } catch (e) { return stop(line, e.message); }
    }
    if (sub.fn !== wantsValue) stop(line, sub.fn ? `${sub.name} is a function, so use its value, like Answer <- ${sub.name}(...).` : `${sub.name} is a procedure, so run it with CALL.`);
    if (args.length !== sub.params.length) stop(line, `${sub.name} takes ${sub.params.length} value${sub.params.length === 1 ? "" : "s"}, but was given ${args.length}.`);
    if (++depth > MAX_DEPTH) stop(line, `${sub.name} has called itself ${MAX_DEPTH} times. Check that its base case is reached.`);
    const local = new Map();
    sub.params.forEach((p, n) => {
      if (p.byRef) {
        if (!["var", "index", "field"].includes(args[n].k)) stop(line, `${p.name} is passed BYREF, so give it a variable.`);
        local.set(p.name.toLowerCase(), cellOf(args[n], scope, true).cell);
      } else {
        const value = copy(evaluate(args[n], scope));
        check(value, p.type, p.name, line);
        local.set(p.name.toLowerCase(), { name: p.name, type: p.type, value });
        if (typeof value !== "object") record(p.name, value);
      }
    });
    const done = execute(sub.body, local);
    depth--;
    if (!sub.fn) return undefined;
    if (!(done instanceof Return)) stop(sub.line, `${sub.name} finished without reaching RETURN.`);
    check(done.value, sub.returns, `The value ${sub.name} returns`, line);
    return done.value;
  }

  function fromInput(type, line) {
    if (!waiting.length) stop(line, "The program asked for another input. Add one more line to the inputs box.");
    const raw = waiting.shift();
    const t = type && type.basic;
    if (t === "INTEGER" || t === "REAL" || (!t && raw.trim() !== "" && !Number.isNaN(Number(raw)))) {
      const n = Number(raw);
      if (raw.trim() === "" || Number.isNaN(n)) stop(line, `The input "${raw}" isn't a number.`);
      return n;
    }
    if (t === "BOOLEAN") return /^true$/i.test(raw.trim());
    return raw;
  }
  const print = (s, line) => {
    if (output.length >= MAX_OUTPUT) stop(line, `Stopped after ${MAX_OUTPUT} lines of output.`);
    output.push(s);
  };

  function execute(body, scope) {
    for (const s of body) {
      if (++steps > MAX_STEPS) stop(s.line, "Stopped: this program runs for too long. Check that the loop can end.");
      const done = step(s, scope);
      if (done instanceof Return) return done;
    }
    return undefined;
  }
  function step(s, scope) {
    const tick = () => { if (++steps > MAX_STEPS) stop(s.line, "Stopped: this loop never ends. Check that its condition can change."); };
    switch (s.k) {
      case "declare":
        for (const n of s.names) scope.set(n.toLowerCase(), { name: n, type: s.type, value: blank(s.type, s.line, scope) });
        return undefined;
      case "constant": scope.set(s.name.toLowerCase(), { name: s.name, constant: true, value: evaluate(s.e, scope) }); return undefined;
      case "type": types.set(s.name.toLowerCase(), s.fields); return undefined;
      case "set": assign(s.to, evaluate(s.e, scope), scope, s.line); return undefined;
      case "input":
        for (const item of s.list) {
          if (item.prompt) { print(display(evaluate(item.prompt, scope)), s.line); continue; }
          assign(item.to, fromInput(cellOf(item.to, scope, true).cell.type, s.line), scope, s.line);
        }
        return undefined;
      case "output": {
        const words = s.list.map((e) => {
          const v = evaluate(e, scope);
          if (typeof v === "object") stop(s.line, `Output one item at a time. This is ${display(v)}.`);
          return display(v);
        }).join("");
        print(words, s.line); record("OUTPUT", words);
        return undefined;
      }
      case "if": return execute(truth(evaluate(s.test, scope), "IF", s.line) ? s.yes : s.no, scope);
      case "case": {
        const v = evaluate(s.subject, scope);
        for (const b of s.branches) {
          if (b.values.some(([low, high]) => (high ? v >= evaluate(low, scope) && v <= evaluate(high, scope) : v === evaluate(low, scope)))) return execute(b.body, scope);
        }
        return s.other ? execute(s.other, scope) : undefined;
      }
      case "for": {
        const from = number(evaluate(s.from, scope), "FOR", s.line), to = number(evaluate(s.to, scope), "FOR", s.line);
        const by = s.step ? number(evaluate(s.step, scope), "STEP", s.line) : 1;
        if (by === 0) stop(s.line, "STEP can't be 0.");
        if (!look(s.counter, scope)) scope.set(s.counter.toLowerCase(), { name: s.counter });
        const counter = { k: "var", name: s.counter, line: s.line };
        for (let n = from; by > 0 ? n <= to : n >= to; n += by) {
          tick(); assign(counter, n, scope, s.line);
          const done = execute(s.body, scope);
          if (done instanceof Return) return done;
        }
        return undefined;
      }
      case "while":
        while (truth(evaluate(s.test, scope), "WHILE", s.line)) {
          tick();
          const done = execute(s.body, scope);
          if (done instanceof Return) return done;
        }
        return undefined;
      case "repeat":
        do {
          tick();
          const done = execute(s.body, scope);
          if (done instanceof Return) return done;
        } while (!truth(evaluate(s.test, scope), "UNTIL", s.test.line || s.line));
        return undefined;
      case "sub": return undefined;
      case "do": call(s.name, s.args, scope, s.line, false); return undefined;
      case "return": return new Return(evaluate(s.e, scope));
      case "open": {
        const f = evaluate(s.file, scope);
        if (s.mode === "READ" && !disk.has(f)) stop(s.line, `There is no file called ${f}. Write to it first, earlier in the program.`);
        if (s.mode === "WRITE" || !disk.has(f)) disk.set(f, []);
        open.set(f, { mode: s.mode, lines: disk.get(f), at: 0 });
        return undefined;
      }
      case "read": case "write": {
        const name = evaluate(s.file, scope), f = open.get(name);
        if (!f) stop(s.line, `${name} isn't open.`);
        if (s.k === "read") {
          if (f.mode !== "READ") stop(s.line, `${name} isn't open FOR READ.`);
          if (f.at >= f.lines.length) stop(s.line, `There is nothing left to read in ${name}. Check EOF first.`);
          assign(s.to, f.lines[f.at++], scope, s.line);
        } else {
          if (f.mode === "READ") stop(s.line, `${name} is open FOR READ, so it can't be written to.`);
          f.lines.push(display(evaluate(s.e, scope)));
        }
        return undefined;
      }
      case "close": open.delete(evaluate(s.file, scope)); return undefined;
      default: return stop(s.line, "This statement can't run.");
    }
  }

  try {
    const program = parse(tokenise(source));
    for (const s of program) if (s.k === "sub") subs.set(s.name.toLowerCase(), s);
    if (execute(program, globals) instanceof Return) note("RETURN belongs inside a function.");
  } catch (e) {
    if (e instanceof Problem) result.error = { line: e.line, message: e.message };
    else if (e instanceof RangeError) result.error = { line: null, message: "This program nests too deeply to run." };
    else throw e;
  }
  return result;
}
