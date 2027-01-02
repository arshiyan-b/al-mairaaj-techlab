// Runs the pseudocode in Pearson's command set for International GCSE 4CP0,
// and records every step so the page can replay it.
// https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/computer-science/2017/formsandadministration/pseudocode-command-set-4cp0-02.pdf
//
// run(source, { inputs, files }) returns { output, trace, steps, files, notes, error }.
// It never throws: mistakes in the program come back as error { line, message }.
//
// The command set leaves some things open. These are the choices made here,
// and data/pearsonCommands.js tells students about them:
//   - a name set inside a subprogram is local, unless it already exists outside
//   - SEND (a, b) joins its values with nothing between them
//   - WRITE adds a record to the end of the file
//   - READ gives a number when the whole record is a number

const MAX_STEPS = 200_000, KEPT_STEPS = 3000, MAX_OUTPUT = 1000, MAX_ROWS = 300, MAX_DEPTH = 300, MAX_ITEMS = 10_000;

export const TYPES = ["INTEGER", "REAL", "BOOLEAN", "CHARACTER", "STRING"];
export const KEYWORDS = ("SET TO CONST IF THEN ELSE END WHILE DO REPEAT UNTIL TIMES FOR FROM STEP EACH FOREACH SEND RECEIVE READ WRITE " +
  "PROCEDURE FUNCTION BEGIN RETURN AND OR NOT DIV MOD").split(" ");
const KEYS = new Set([...KEYWORDS, ...TYPES]);
const JOINED = { ENDIF: "IF", ENDWHILE: "WHILE", ENDREPEAT: "REPEAT", ENDFOR: "FOR", ENDFOREACH: "FOREACH", ENDPROCEDURE: "PROCEDURE", ENDFUNCTION: "FUNCTION" };
// Words students bring from Cambridge pseudocode or from Python
const ELSEWHERE = {
  OUTPUT: "Pearson shows output with SEND, like SEND 'Hello' TO DISPLAY.",
  PRINT: "Pearson shows output with SEND, like SEND 'Hello' TO DISPLAY.",
  DISPLAY: "Pearson shows output with SEND, like SEND 'Hello' TO DISPLAY.",
  INPUT: "Pearson reads input with RECEIVE, like RECEIVE Age FROM (INTEGER) KEYBOARD.",
  DECLARE: "Pearson variables aren't declared. Give the variable a value with SET.",
  CONSTANT: "Pearson writes CONST with a type, like CONST REAL PI, then SET PI TO 3.14.",
  CALL: "Pearson runs a subprogram by its name, like Add (3, 4). Leave out CALL.",
  CASE: "Pearson's command set has no CASE. Use IF with ELSE.",
  ELIF: "Pearson's command set has no ELIF. Put another IF inside the ELSE.",
  ELSEIF: "Write ELSE, then a new IF with its own END IF.",
  NEXT: "Pearson ends a FOR loop with END FOR.",
  DEF: "Pearson starts a subprogram with PROCEDURE or FUNCTION.",
};

class Problem extends Error { constructor(line, message) { super(message); this.line = line; } }
class Return { constructor(value) { this.value = value; } }

const QUOTES = "'\"‘’“”";
const PAIR = { "'": "'", '"': '"', "‘": "’'", "’": "’'", "“": "”\"", "”": "”\"" };

function tokenise(source, note) {
  const tokens = [];
  source.split("\n").forEach((text, i) => {
    const line = i + 1;
    let p = 0;
    const add = (t, v, length) => { tokens.push({ t, v, line }); p += length; };
    while (p < text.length) {
      const rest = text.slice(p);
      let m;
      if ((m = rest.match(/^\s+/))) { p += m[0].length; continue; }
      if (rest[0] === "#") break;
      const before = tokens[tokens.length - 1];
      if (before && before.line === line && before.t === "key" && (before.v === "READ" || before.v === "WRITE")
        && (m = rest.match(/^(?:['"‘’“”]([^'"‘’“”]+)['"‘’“”]|([A-Za-z_][\w.-]*))/))) { add("file", m[1] || m[2], m[0].length); continue; }
      if (QUOTES.includes(rest[0])) {
        const end = [...rest].findIndex((c, n) => n > 0 && PAIR[rest[0]].includes(c));
        if (end < 0) throw new Problem(line, "This text has no closing quotation mark.");
        add("text", rest.slice(1, end), end + 1);
      } else if ((m = rest.match(/^\d+(\.\d+)?/))) add("num", Number(m[0]), m[0].length);
      else if ((m = rest.match(/^[A-Za-z_]\w*/))) {
        const word = m[0];
        if (/^(true|false)$/i.test(word)) add("bool", word.toUpperCase() === "TRUE", word.length);
        else if (JOINED[word]) {
          note(`Pearson writes ${word} as two words: END ${JOINED[word]}.`);
          tokens.push({ t: "key", v: "END", line }); add("key", JOINED[word], word.length);
        } else add(KEYS.has(word) ? "key" : "name", word, word.length);
      } else if ((m = rest.match(/^(==|!=|←|<=|>=|<>|≤|≥|≠|[-+*/^&=<>()[\],])/))) {
        if (m[0] === "==") throw new Problem(line, "Use one = sign to compare two values.");
        if (m[0] === "!=") throw new Problem(line, "Write <> for \"not equal to\".");
        add("op", { "≤": "<=", "≥": ">=", "≠": "<>" }[m[0]] || m[0], m[0].length);
      } else if (rest.startsWith("//")) throw new Problem(line, "Comments start with # in Pearson pseudocode.");
      else throw new Problem(line, `"${rest[0]}" isn't used in Pearson pseudocode.`);
    }
    tokens.push({ t: "eol", v: "the end of the line", line });
  });
  tokens.push({ t: "eof", v: "the end of the program", line: source.split("\n").length });
  return tokens;
}

function parse(tokens, note) {
  let i = 0;
  const peek = (n = 0) => tokens[Math.min(i + n, tokens.length - 1)];
  const at = (v, n = 0) => (peek(n).t === "op" || peek(n).t === "key") && peek(n).v === v;
  const fail = (message, tok = peek()) => { throw new Problem(tok.line, message); };
  const show = (tok) => (tok.t === "eol" || tok.t === "eof" ? tok.v : tok.t === "text" ? `'${tok.v}'` : `"${tok.v}"`);
  const take = (v) => (at(v) ? tokens[i++] : null);
  const need = (v, why) => take(v) || fail(why || `Expected ${v} here, but found ${show(peek())}.`);
  const skip = () => { while (peek().t === "eol") i++; };
  const name = (what) => {
    if (peek().t === "name") return tokens[i++].v;
    if (peek().t === "key") fail(`${peek().v} is a command word, so it can't be ${what}.`);
    return fail(`Expected ${what} here, but found ${show(peek())}.`);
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
  function list(close) {
    const items = [];
    skip();
    if (take(close)) return items;
    do { skip(); items.push(expression()); skip(); } while (take(","));
    need(close, `Expected ${close} to close this list, but found ${show(peek())}.`);
    return items;
  }
  function primary() {
    const tok = peek(), { line } = tok;
    if (tok.t === "num" || tok.t === "text" || tok.t === "bool") { i++; return indexed({ k: "lit", v: tok.v, line }); }
    if (take("[")) return { k: "array", items: list("]"), line };
    if (take("(")) { const e = expression(); need(")", peek().v === "," ? "Commas inside brackets only work in SEND." : "This bracket is never closed."); return e; }
    if (tok.t === "name") {
      i++;
      if (take("(")) return indexed({ k: "call", name: tok.v, args: list(")"), line });
      return indexed({ k: "var", name: tok.v, line });
    }
    return fail(`Expected a value here, but found ${show(tok)}.`);
  }
  function indexed(node) {
    while (at("[")) {
      const { line } = tokens[i++];
      const index = [expression()];
      while (take(",")) index.push(expression());
      need("]", "This square bracket is never closed.");
      node = { k: "index", base: node, index, line };
    }
    return node;
  }
  const power = () => { const base = primary(); if (!at("^")) return base; const { line } = tokens[i++]; return { k: "bin", op: "^", left: base, right: unary(), line }; };
  const unary = () => { const { line } = peek(); if (take("-")) return { k: "neg", e: unary(), line }; if (take("+")) return unary(); return power(); };
  const times = binary(unary, ["*", "/", "DIV", "MOD"]);
  const plus = binary(times, ["+", "-"]);
  const append = binary(plus, ["&"]);
  const compare = binary(append, ["=", "<>", "<", ">", "<=", ">="]);
  const not = () => { const { line } = peek(); return take("NOT") ? { k: "not", e: not(), line } : compare(); };
  const and = binary(not, ["AND"]);
  const expression = binary(and, ["OR"]);

  const place = (what) => {
    const { line } = peek();
    const node = indexed({ k: "var", name: name(what), line });
    return node;
  };
  const type = () => {
    const tok = peek();
    if (tok.t === "key" && TYPES.includes(tok.v)) { i++; return tok.v; }
    return fail(tok.t === "name" && TYPES.includes(tok.v.toUpperCase()) ? `Write data types in capitals: ${tok.v.toUpperCase()}.` : `Expected a data type: ${TYPES.join(", ")}.`);
  };
  const params = () => {
    const names = [];
    if (!take("(")) return names;
    if (take(")")) return names;
    do names.push(name("a parameter name")); while (take(","));
    need(")", "This bracket is never closed.");
    return names;
  };

  /** Commands up to END, ELSE or UNTIL. */
  function block(opener, what) {
    const body = [];
    for (;;) {
      skip();
      if (peek().t === "eof") fail(`This ${opener.v} is never finished. It needs ${what}.`, opener);
      if (at("END") || at("ELSE") || at("UNTIL")) return body;
      body.push(statement());
      if (!["eol", "eof"].includes(peek().t) && !at("END") && !at("ELSE") && !at("UNTIL")) fail(`${show(peek())} wasn't expected here. Put each command on its own line.`);
    }
  }
  function end(what, opener) {
    const tok = peek();
    if (!take("END")) fail(`The ${opener.v} on line ${opener.line} needs END ${what} before this ${tok.v}.`);
    if (what === "FOREACH" && take("FOR")) { take("EACH"); note("Pearson ends a FOR EACH loop with END FOREACH."); return; }
    if (!take(what)) {
      const found = peek().t === "key" ? `END ${peek().v}` : "END";
      fail(`Expected END ${what} to finish the ${opener.v} on line ${opener.line}, but found ${found}.`);
    }
  }

  function statement() {
    const first = peek(), { line } = first;
    if (take("SET")) {
      const to = place("a variable name");
      if (at("=") || at("←")) fail("SET uses TO, like SET Total TO 0.");
      need("TO", `SET needs TO and a value, like SET ${to.name || "Total"} TO 0.`);
      return { k: "set", to, e: expression(), line };
    }
    if (take("CONST")) { const t = type(); return { k: "const", type: t, name: name("a constant name"), line }; }
    if (take("IF")) {
      const test = expression();
      skip(); need("THEN", "IF needs THEN after its condition.");
      const yes = block(first, "END IF");
      const no = take("ELSE") ? block(first, "END IF") : [];
      end("IF", first);
      return { k: "if", test, yes, no, line };
    }
    if (take("WHILE")) {
      const test = expression();
      skip(); need("DO", "WHILE needs DO after its condition.");
      const body = block(first, "END WHILE"); end("WHILE", first);
      return { k: "while", test, body, line };
    }
    if (take("REPEAT")) {
      if (peek().t !== "eol") {
        const count = expression(); need("TIMES", "To repeat a number of times, write REPEAT 5 TIMES.");
        const body = block(first, "END REPEAT"); end("REPEAT", first);
        return { k: "times", count, body, line };
      }
      const body = block(first, "UNTIL and a condition");
      need("UNTIL", "This REPEAT finishes with UNTIL and a condition. Only REPEAT ... TIMES uses END REPEAT.");
      const until = tokens[i - 1].line;
      return { k: "until", test: expression(), body, line, until };
    }
    if (at("FOREACH") || (at("FOR") && at("EACH", 1))) {
      i += at("FOREACH") ? 1 : 2;
      const item = name("a variable name"); need("FROM", "FOR EACH needs FROM and an array, like FOR EACH Mark FROM Marks DO.");
      const from = expression(); skip(); need("DO", "FOR EACH needs DO at the end of the line.");
      const body = block(first, "END FOREACH"); end("FOREACH", first);
      return { k: "each", item, from, body, line };
    }
    if (take("FOR")) {
      const counter = name("a counter variable");
      need("FROM", `FOR needs FROM and TO, like FOR ${counter} FROM 1 TO 10 DO.`);
      const from = expression(); need("TO", `FOR needs TO and a last value, like FOR ${counter} FROM 1 TO 10 DO.`);
      const to = expression(), by = take("STEP") ? expression() : null;
      skip(); need("DO", "FOR needs DO at the end of the line.");
      const body = block(first, "END FOR"); end("FOR", first);
      return { k: "for", counter, from, to, by, body, line };
    }
    if (take("SEND")) {
      let items;
      const start = i;
      // SEND ("Total: ", total) TO DISPLAY, which exam papers use
      if (take("(")) { items = [expression()]; while (take(",")) items.push(expression()); if (items.length > 1) need(")"); else { i = start; items = null; } }
      if (!items) { items = [expression()]; while (take(",")) items.push(expression()); }
      need("TO", "SEND needs TO and a device, like SEND Total TO DISPLAY.");
      return { k: "send", items, device: name("a device such as DISPLAY"), line };
    }
    if (take("RECEIVE")) {
      const to = place("a variable name");
      need("FROM", "RECEIVE needs FROM, a type and a device, like RECEIVE Age FROM (INTEGER) KEYBOARD.");
      need("(", "Say what type to read, like RECEIVE Age FROM (INTEGER) KEYBOARD.");
      const t = type(); need(")");
      return { k: "receive", to, type: t, device: name("a device such as KEYBOARD"), line };
    }
    if (at("READ") || at("WRITE")) {
      const { v } = tokens[i++];
      if (peek().t !== "file") fail(`${v} needs a file name, like ${v} marks.txt Record.`);
      const file = tokens[i++].v; take(",");
      if (v === "READ") return { k: "read", file, to: place("a variable for the record"), line };
      const items = [expression()]; while (take(",")) items.push(expression());
      return { k: "write", file, items, line };
    }
    if (at("PROCEDURE") || at("FUNCTION")) {
      const word = tokens[i++].v, n = name("a subprogram name"), ps = params();
      skip();
      if (take("BEGIN")) need(word);
      const body = block(first, `END ${word}`); end(word, first);
      return { k: "sub", fn: word === "FUNCTION", name: n, params: ps, body, line };
    }
    if (take("RETURN")) return { k: "return", e: expression(), line };
    if (first.t === "name") {
      const upper = first.v.toUpperCase();
      if (at("(", 1)) { const e = primary(); if (e.k === "call") return { k: "do", call: e, line }; }
      if (ELSEWHERE[upper] && !at("=", 1)) fail(ELSEWHERE[upper]);
      if (KEYS.has(upper)) fail(`Write command words in capitals: ${upper}.`);
      if (at("←", 1) || at("=", 1) || (at("<", 1) && at("-", 2))) fail(`Pearson stores a value with SET: SET ${first.v} TO ...`);
      fail(`"${first.v}" isn't a command. To store a value, write SET ${first.v} TO ...`);
    }
    if (at("END") || at("ELSE") || at("UNTIL")) fail(`This ${first.v} has nothing to finish.`);
    if (at("BEGIN")) fail("BEGIN goes straight after the PROCEDURE or FUNCTION line.");
    return fail(`A command can't start with ${show(first)}.`);
  }

  const program = [];
  for (;;) {
    skip();
    if (peek().t === "eof") return program;
    program.push(statement());
    if (!["eol", "eof"].includes(peek().t)) fail(`${show(peek())} wasn't expected here. Put each command on its own line.`);
  }
}

const isArray = (v) => v !== null && typeof v === "object";
export function display(v, inside = false) {
  if (v === undefined) return "";
  if (typeof v === "boolean") return v ? "TRUE" : "FALSE";
  if (typeof v === "number") return String(Number(v.toPrecision(12)));
  if (isArray(v)) return `[${v.items.slice(0, 40).map((x) => display(x, true)).join(", ")}${v.items.length > 40 ? ", …" : ""}]`;
  return inside ? `'${v}'` : v;
}
const kind = (v) => (typeof v === "number" ? "a number" : typeof v === "boolean" ? "TRUE or FALSE" : isArray(v) ? "an array" : "text");
const copy = (v) => (isArray(v) ? { ...v, items: v.items.map(copy) } : v);

export function run(source, { inputs = [], files = {} } = {}) {
  const output = [], notes = [], rows = [], columns = [], steps = [];
  const result = { output, notes, steps, trace: { columns, rows, cut: false }, files: {}, error: null };
  const waiting = [...inputs];
  const disk = new Map(Object.entries(files).map(([n, t]) => [n, { lines: t === "" ? [] : t.replace(/\n$/, "").split("\n"), at: 0 }]));
  const globals = new Map(), subs = new Map(), spelling = new Map();
  let count = 0, depth = 0, row = null, step = null, back = false;

  const note = (m) => { if (!notes.includes(m)) notes.push(m); };
  const stop = (line, message) => { throw new Problem(line, message); };
  const keyOf = (n) => {
    const key = n.toLowerCase();
    if (!spelling.has(key)) spelling.set(key, n);
    else if (spelling.get(key) !== n) note(`You wrote both ${spelling.get(key)} and ${n}. They count as one name here, but use one spelling in the exam.`);
    return key;
  };

  // Steps and the trace table
  function newStep(line, scope) {
    step = { line, scope: scope.label || "", set: [], out: [], gone: [] };
    if (steps.length < KEPT_STEPS) steps.push(step);
    back = false;
  }
  function tick(line, scope) {
    if (++count > MAX_STEPS) stop(line, "Stopped: this program runs for too long. Check that the loop can end.");
    newStep(line, scope);
  }
  const now = (line, scope) => { if (back || !step) newStep(line, scope); };
  function cell(column, value) {
    if (!columns.includes(column)) columns.push(column);
    if (!row || column in row) {
      if (rows.length >= MAX_ROWS) { result.trace.cut = true; return; }
      rows.push((row = {}));
    }
    row[column] = value;
  }

  const find = (n, scope) => scope.get(keyOf(n)) || globals.get(keyOf(n));
  function whole(value, line, what = "An index") {
    if (typeof value !== "number" || !Number.isInteger(value)) stop(line, `${what} must be a whole number, but this is ${display(value, true)}.`);
    return value;
  }
  const last = (items) => (items.length === 1 ? "It has only position 0." : `Its positions are 0 to ${items.length - 1}.`);

  function put(node, value, scope, line) {
    now(line, scope);
    if (node.k === "var") {
      let v = find(node.name, scope);
      if (!v) scope.set(keyOf(node.name), (v = { name: node.name }));
      if (v.constant) {
        if (v.value !== undefined) stop(line, `${v.name} is a constant, so it can only be set once.`);
        if (!fits(value, v.type)) stop(line, `${v.name} is a ${v.type} constant, so it can't hold ${display(value, true)}.`);
      }
      v.value = copy(value);
      step.set.push([v.name, display(v.value, true)]);
      if (!isArray(value)) cell(v.name, display(value));
      return;
    }
    // Numbers[2], Grid[1, 3] or Grid[1][3]
    const path = [];
    let base = node;
    while (base.k === "index") { path.unshift(...base.index.map((e) => whole(evaluate(e, scope), line))); base = base.base; }
    if (base.k !== "var") stop(line, "A value can't be stored here.");
    now(line, scope);
    let v = find(base.name, scope);
    if (!v) scope.set(keyOf(base.name), (v = { name: base.name }));
    if (v.value === undefined) v.value = { items: [], open: true };
    if (typeof v.value === "string") stop(line, `${v.name} holds text. One character can't be changed, so build new text with &.`);
    let array = v.value;
    path.forEach((n, d) => {
      if (!isArray(array)) stop(line, d ? `${v.name} doesn't have that many dimensions.` : `${v.name} isn't an array.`);
      if (n < 0 || n >= MAX_ITEMS || (!array.open && n >= array.items.length)) {
        stop(line, `${v.name} has no position ${n}. ${array.items.length ? last(array.items) : ""} Add items to the end with &.`.replace("  ", " "));
      }
      while (array.items.length < n) array.items.push(undefined);
      if (d === path.length - 1) array.items[n] = copy(value);
      else array = array.items[n] ??= { items: [], open: true };
    });
    step.set.push([v.name, display(v.value, true)]);
    if (!isArray(value)) cell(`${v.name}[${path.join(", ")}]`, display(value));
  }
  const fits = (v, type) => (type === "INTEGER" ? Number.isInteger(v) : type === "REAL" ? typeof v === "number" : type === "BOOLEAN" ? typeof v === "boolean"
    : type === "CHARACTER" ? typeof v === "string" && v.length === 1 : typeof v === "string");

  const number = (v, op, line) => (typeof v === "number" ? v : stop(line, `${op} works on numbers, but was given ${kind(v)}${op === "+" && typeof v === "string" ? ". Join text with &" : ""}.`));
  const truth = (v, op, line) => (typeof v === "boolean" ? v : stop(line, `${op} needs TRUE or FALSE, but was given ${kind(v)}.`));

  function evaluate(node, scope) {
    const { line } = node;
    switch (node.k) {
      case "lit": return node.v;
      case "array": return { items: node.items.map((e) => copy(evaluate(e, scope))), open: node.items.length === 0 };
      case "var": {
        const v = find(node.name, scope);
        if (!v && subs.has(node.name.toLowerCase())) stop(line, `Put brackets after ${node.name} to run it.`);
        if (!v || v.value === undefined) stop(line, `${node.name} doesn't have a value yet. Check the spelling, or SET it first.`);
        return v.value;
      }
      case "index": {
        let value = evaluate(node.base, scope);
        const label = node.base.name || "This";
        for (const e of node.index) {
          const n = whole(evaluate(e, scope), line);
          const items = typeof value === "string" ? value : isArray(value) ? value.items : stop(line, `${label} isn't an array or text, so it has no positions.`);
          if (n < 0 || n >= items.length) stop(line, `${label} has no position ${n}. ${items.length ? last(items) : "It is empty."}`);
          value = items[n];
          if (value === undefined) stop(line, `${label} has nothing stored at position ${n} yet.`);
        }
        return value;
      }
      case "call": return call(node, scope, true);
      case "neg": return -number(evaluate(node.e, scope), "-", line);
      case "not": return !truth(evaluate(node.e, scope), "NOT", line);
      default: return operate(node, scope);
    }
  }
  function operate({ op, left, right, line }, scope) {
    const a = evaluate(left, scope);
    if (op === "AND") return truth(a, op, line) && truth(evaluate(right, scope), op, line);
    if (op === "OR") return truth(a, op, line) || truth(evaluate(right, scope), op, line);
    const b = evaluate(right, scope);
    if (op === "&") {
      if (isArray(a)) return { items: [...a.items, ...(isArray(b) ? b.items : [b])].map(copy), open: false };
      if (isArray(b)) stop(line, "To add to an array, put the array first: Names & 'Sara'.");
      return display(a) + display(b);
    }
    if (["=", "<>", "<", ">", "<=", ">="].includes(op)) {
      if (isArray(a) || isArray(b)) stop(line, "Compare one item at a time, not a whole array.");
      if (typeof a !== typeof b) stop(line, `You can't compare ${kind(a)} with ${kind(b)}.`);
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

  function call({ name, args, line }, scope, wantsValue) {
    const sub = subs.get(name.toLowerCase());
    if (!sub) {
      const upper = name.toUpperCase();
      if (upper === "LENGTH" || upper === "RANDOM") {
        if (args.length !== 1) stop(line, `${upper} takes one value in its brackets.`);
        const v = evaluate(args[0], scope);
        if (upper === "LENGTH") return isArray(v) ? v.items.length : typeof v === "string" ? v.length : stop(line, `LENGTH works on arrays and text, but was given ${kind(v)}.`);
        if (whole(v, line, "RANDOM's limit") < 0) stop(line, "RANDOM needs a limit of 0 or more.");
        return Math.floor(Math.random() * (v + 1));
      }
      if (["INT", "STR", "ROUND", "UCASE", "LCASE", "UPPER", "LOWER", "SUBSTRING", "MID", "LEN", "ASC", "CHR", "ORD", "RANGE"].includes(upper)) {
        stop(line, `${name} isn't in Pearson's command set. The built-in functions are LENGTH and RANDOM${upper === "LEN" ? "" : ". Use an index to pick out one character, like Name[0]"}.`);
      }
      stop(line, `There is no subprogram called ${name}.`);
    }
    if (wantsValue && !sub.fn) stop(line, `${sub.name} is a procedure, so it doesn't give back a value. Use a FUNCTION for that.`);
    if (args.length !== sub.params.length) stop(line, `${sub.name} takes ${sub.params.length} value${sub.params.length === 1 ? "" : "s"}, but was given ${args.length}.`);
    const values = args.map((a) => evaluate(a, scope));
    if (++depth > MAX_DEPTH) stop(line, `${sub.name} has called itself ${MAX_DEPTH} times without finishing.`);
    const local = new Map();
    local.label = sub.name;
    tick(sub.line, local);
    sub.params.forEach((p, n) => {
      local.set(keyOf(p), { name: p, value: values[n] });
      step.set.push([p, display(values[n], true)]);
      if (!isArray(values[n])) cell(p, display(values[n]));
    });
    const done = execute(sub.body, local);
    depth--;
    step.gone.push(...[...local.values()].map((v) => v.name));
    back = true;
    if (!sub.fn) return undefined;
    if (!(done instanceof Return)) stop(sub.line, `${sub.name} finished without reaching RETURN.`);
    return done.value;
  }

  function receive(type, device, line) {
    if (!waiting.length) stop(line, `The program asked for another value from the ${device}. Add one more line to the inputs.`);
    const raw = waiting.shift(), clean = raw.trim();
    if (type === "INTEGER" || type === "REAL") {
      const n = Number(clean);
      if (clean === "" || Number.isNaN(n) || (type === "INTEGER" && !Number.isInteger(n))) stop(line, `The input "${raw}" isn't ${type === "INTEGER" ? "a whole number" : "a number"}, so it can't be read as ${type === "INTEGER" ? "an INTEGER" : "a REAL"}.`);
      return n;
    }
    if (type === "BOOLEAN") return /^true$/i.test(clean) ? true : /^false$/i.test(clean) ? false : stop(line, `The input "${raw}" isn't TRUE or FALSE.`);
    if (type === "CHARACTER" && raw.length !== 1) stop(line, `The input "${raw}" isn't one character.`);
    return raw;
  }

  function execute(body, scope) {
    for (const s of body) {
      if (s.k === "sub") continue;
      tick(s.line, scope);
      const done = perform(s, scope);
      if (done instanceof Return) return done;
    }
    return undefined;
  }
  function perform(s, scope) {
    const { line } = s;
    const again = (test) => { const ok = test(); return ok; };
    switch (s.k) {
      case "set": put(s.to, evaluate(s.e, scope), scope, line); return undefined;
      case "const": {
        if (find(s.name, scope)) stop(line, `${s.name} already exists.`);
        scope.set(keyOf(s.name), { name: s.name, constant: true, type: s.type });
        return undefined;
      }
      case "if": return execute(truth(evaluate(s.test, scope), "IF", line) ? s.yes : s.no, scope);
      case "while": {
        let first = true;
        while (again(() => { if (!first) tick(line, scope); first = false; return truth(evaluate(s.test, scope), "WHILE", line); })) {
          const done = execute(s.body, scope);
          if (done instanceof Return) return done;
        }
        return undefined;
      }
      case "until":
        for (;;) {
          const done = execute(s.body, scope);
          if (done instanceof Return) return done;
          tick(s.until, scope);
          if (truth(evaluate(s.test, scope), "UNTIL", s.until)) return undefined;
        }
      case "times": {
        const n = whole(evaluate(s.count, scope), line, "The number of TIMES");
        for (let t = 0; t < n; t++) {
          if (t) tick(line, scope);
          const done = execute(s.body, scope);
          if (done instanceof Return) return done;
        }
        return undefined;
      }
      case "for": {
        const from = number(evaluate(s.from, scope), "FOR", line), to = number(evaluate(s.to, scope), "FOR", line), by = s.by ? number(evaluate(s.by, scope), "STEP", line) : 1;
        if (by === 0) stop(line, "STEP can't be 0.");
        for (let n = from, first = true; by > 0 ? n <= to : n >= to; n += by, first = false) {
          if (!first) tick(line, scope);
          put({ k: "var", name: s.counter }, n, scope, line);
          const done = execute(s.body, scope);
          if (done instanceof Return) return done;
        }
        return undefined;
      }
      case "each": {
        const from = evaluate(s.from, scope);
        const items = typeof from === "string" ? [...from] : isArray(from) ? [...from.items] : stop(line, `FOR EACH goes through an array or text, but was given ${kind(from)}.`);
        for (const [n, item] of items.entries()) {
          if (n) tick(line, scope);
          put({ k: "var", name: s.item }, item, scope, line);
          const done = execute(s.body, scope);
          if (done instanceof Return) return done;
        }
        return undefined;
      }
      case "send": {
        const words = s.items.map((e) => display(evaluate(e, scope))).join("");
        now(line, scope);
        if (output.length >= MAX_OUTPUT) stop(line, `Stopped after ${MAX_OUTPUT} lines of output.`);
        const screen = s.device.toUpperCase() === "DISPLAY";
        const text = screen ? words : `${s.device}: ${words}`;
        output.push(text); step.out.push(text);
        cell(s.device.toUpperCase(), words);
        return undefined;
      }
      case "receive": put(s.to, receive(s.type, s.device, line), scope, line); return undefined;
      case "read": {
        const f = disk.get(s.file);
        if (!f) stop(line, `There is no file called ${s.file}. Add it under Files.`);
        if (f.at >= f.lines.length) stop(line, `There are no more records in ${s.file}.`);
        const record = f.lines[f.at++];
        put(s.to, /^-?\d+(\.\d+)?$/.test(record.trim()) ? Number(record) : record, scope, line);
        return undefined;
      }
      case "write": {
        if (!disk.has(s.file)) disk.set(s.file, { lines: [], at: 0 });
        disk.get(s.file).lines.push(s.items.map((e) => display(evaluate(e, scope))).join(","));
        return undefined;
      }
      case "return": return new Return(evaluate(s.e, scope));
      case "do": call(s.call, scope, false); return undefined;
      default: return stop(line, "This command can't run.");
    }
  }

  try {
    const program = parse(tokenise(source, note), note);
    const gather = (body) => body.forEach((s) => { if (s.k === "sub") { if (subs.has(s.name.toLowerCase())) stop(s.line, `There are two subprograms called ${s.name}.`); subs.set(s.name.toLowerCase(), s); } });
    gather(program);
    if (execute(program, globals) instanceof Return) note("RETURN belongs inside a function.");
  } catch (e) {
    if (e instanceof Problem) result.error = { line: e.line, message: e.message };
    else if (e instanceof RangeError) result.error = { line: null, message: "This program nests too deeply to run." };
    else throw e;
  }
  result.files = Object.fromEntries([...disk].map(([n, f]) => [n, f.lines.join("\n")]));
  result.cut = count > KEPT_STEPS;
  return result;
}

/** What the screen and variables looked like just after a step. */
export function replay(steps, upTo) {
  const values = new Map(), output = [];
  let changed = new Set();
  for (let i = 0; i <= upTo && i < steps.length; i++) {
    if (i) for (const n of steps[i - 1].gone) values.delete(`${steps[i - 1].scope}/${n}`);
    const s = steps[i];
    changed = new Set();
    for (const [name, value] of s.set) {
      const key = s.scope && !values.has(`/${name}`) ? `${s.scope}/${name}` : `/${name}`;
      values.set(key, { name, value, scope: key.startsWith("/") ? "" : s.scope });
      changed.add(key);
    }
    output.push(...s.out);
  }
  return { variables: [...values].map(([key, v]) => ({ key, ...v, changed: changed.has(key) })), output };
}
