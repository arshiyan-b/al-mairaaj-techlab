// Boolean expressions: reading them, working out truth tables, and laying out circuits.
// Accepts words (A AND NOT B) and algebra (A.B + C', or ¬A ∧ B).

const WORDS = { AND: "AND", OR: "OR", NOT: "NOT", NAND: "NAND", NOR: "NOR", XOR: "XOR", EOR: "XOR" };
const SIGNS = { ".": "AND", "·": "AND", "∧": "AND", "&": "AND", "*": "AND", "+": "OR", "∨": "OR", "|": "OR", "⊕": "XOR", "¬": "NOT", "!": "NOT", "~": "NOT" };

export function parseLogic(text) {
  // "X = A AND B" is how exam questions write it, so drop the "X ="
  const source = text.replace(/^\s*[A-Za-z]\w*\s*=(?!=)/, "");
  const tokens = [];
  for (const [m] of source.matchAll(/[A-Za-z]\w*|[01]|\S/g)) {
    if (WORDS[m.toUpperCase()]) tokens.push({ op: WORDS[m.toUpperCase()] });
    else if (SIGNS[m]) tokens.push({ op: SIGNS[m] });
    else if (/^[A-Za-z]/.test(m)) tokens.push({ name: m.toUpperCase() });
    else if ("()'01".includes(m)) tokens.push({ sign: m });
    else throw new Error(`"${m}" isn't part of a logic expression.`);
  }
  if (!tokens.length) throw new Error("Type an expression, like A AND NOT B.");
  let i = 0;
  const level = (next, ops) => () => {
    let left = next();
    while (tokens[i] && ops.includes(tokens[i].op)) { const { op } = tokens[i++]; left = { op, in: [left, next()] }; }
    return left;
  };
  const unit = () => {
    const t = tokens[i++];
    let node;
    if (!t) throw new Error("The expression stops too early. Something is missing at the end.");
    if (t.op === "NOT") return { op: "NOT", in: [unit()] };
    if (t.op) throw new Error(`${t.op} needs an input on each side.`);
    if (t.name) node = { name: t.name };
    else if (t.sign === "(") {
      node = expression();
      if (!tokens[i] || tokens[i].sign !== ")") throw new Error("A bracket is never closed.");
      i++;
    } else if (t.sign === "0" || t.sign === "1") node = { value: Number(t.sign) };
    else throw new Error(`"${t.sign}" is in the wrong place.`);
    while (tokens[i] && tokens[i].sign === "'") { i++; node = { op: "NOT", in: [node] }; }
    return node;
  };
  const and = level(unit, ["AND", "NAND"]);
  const xor = level(and, ["XOR"]);
  const expression = level(xor, ["OR", "NOR"]);
  const tree = expression();
  if (i < tokens.length) {
    const t = tokens[i];
    throw new Error(t.sign === ")" ? "There is a closing bracket with no opening one." : `Put a gate before "${t.name || t.sign || t.op}".`);
  }
  return tree;
}

export const inputsOf = (node, set = new Set()) => {
  if (node.name) set.add(node.name);
  (node.in || []).forEach((n) => inputsOf(n, set));
  return [...set].sort();
};

export function evaluateLogic(node, values) {
  if (node.name) return values[node.name];
  if (node.value !== undefined) return node.value;
  const [a, b] = node.in.map((n) => evaluateLogic(n, values));
  switch (node.op) {
    case "NOT": return 1 - a;
    case "AND": return a & b;
    case "OR": return a | b;
    case "NAND": return 1 - (a & b);
    case "NOR": return 1 - (a | b);
    default: return a ^ b;
  }
}

export function truthTable(tree) {
  const names = inputsOf(tree);
  if (names.length > 5) throw new Error("Use five inputs or fewer, so the table stays readable.");
  const rows = Array.from({ length: 2 ** names.length }, (_, n) => {
    const values = Object.fromEntries(names.map((name, i) => [name, (n >> (names.length - 1 - i)) & 1]));
    return { values, out: evaluateLogic(tree, values) };
  });
  return { names, rows };
}

/** Places each gate for drawing: inputs on the left, output on the right. */
export function layoutCircuit(tree) {
  let leaf = 0;
  const gates = [], wires = [], leaves = [];
  const height = (n) => (n.in ? 1 + Math.max(...n.in.map(height)) : 0);
  const place = (node) => {
    if (!node.in) {
      const spot = { x: 0, y: leaf++, label: node.name || String(node.value), node };
      leaves.push(spot);
      return spot;
    }
    const from = node.in.map(place);
    const spot = { x: height(node), y: from.reduce((s, f) => s + f.y, 0) / from.length, op: node.op, node };
    gates.push(spot);
    from.forEach((f, i) => wires.push({ from: f, to: spot, port: from.length === 1 ? 0 : i === 0 ? -1 : 1 }));
    return spot;
  };
  const out = place(tree);
  return { gates, wires, leaves, out, columns: height(tree), rows: leaf };
}
