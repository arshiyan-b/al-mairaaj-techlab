import React, { useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { useDraft, Mistake } from "./Editor";
import { evaluateLogic, inputsOf, layoutCircuit, parseLogic, truthTable } from "../lib/logic";

const KEYS = ["AND", "OR", "NOT", "NAND", "NOR", "XOR", "(", ")"];
const EXAMPLES = ["A AND (B OR C)", "(A XOR B) AND C", "NOT (A AND B)", "(A NOR B) OR (B AND NOT C)"];
const COL = 120, ROW = 64, GATE_W = 48, PAD = 40;

// Each gate is drawn in a box 48 wide and 40 tall, centred on 0,0.
const AND_SHAPE = "M-24-20H0A20 20 0 0 1 0 20H-24Z", OR_SHAPE = "M-24-20Q4-20 22 0Q4 20-24 20Q-12 0-24-20Z";
function Gate({ op, on }) {
  const negated = ["NAND", "NOR", "NOT"].includes(op);
  const shape = op === "NOT" ? "M-20-16L16 0L-20 16Z" : op.includes("AND") ? AND_SHAPE : OR_SHAPE;
  const tip = op === "NOT" ? 16 : op.includes("AND") ? 20 : 22;
  return (
    <g strokeWidth="2.5" className={on ? "fill-marigold stroke-ink" : "fill-card stroke-ink"}>
      <path d={shape} className={on ? "text-abyss" : ""} />
      {op === "XOR" && <path d="M-31-20Q-19 0-31 20" fill="none" />}
      {negated && <circle cx={tip + 5} cy="0" r="5" />}
      <text x={op === "NOT" ? -6 : -2} y="34" textAnchor="middle" strokeWidth="0" className="fill-muted text-[11px] font-medium">{op}</text>
    </g>
  );
}

function Circuit({ tree, values }) {
  const plan = useMemo(() => layoutCircuit(tree), [tree]);
  const x = (c) => PAD + c * COL, y = (r) => 36 + r * ROW;
  const on = (node) => evaluateLogic(node, values) === 1;
  const width = x(plan.columns) + 90, height = y(plan.rows - 1) + 50;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} style={{ width, maxWidth: "none" }} role="img" aria-label="Circuit diagram">
      {plan.wires.map(({ from, to, port }, i) => {
        const a = x(from.x) + (from.op ? 28 : 12), b = x(to.x) - (to.op === "NOT" ? 20 : 18), y2 = y(to.y) + port * 10;
        const mid = x(to.x) - GATE_W - 8 - (port === 1 ? 6 : 0);
        return <path key={i} d={`M${a} ${y(from.y)}H${Math.max(a, mid)}V${y2}H${b}`} fill="none" strokeWidth="2.5" className={on(from.node) ? "stroke-marigold" : "stroke-muted"} />;
      })}
      <path d={`M${x(plan.out.x) + (plan.out.op ? 28 : 12)} ${y(plan.out.y)}h28`} strokeWidth="2.5" className={on(tree) ? "stroke-marigold" : "stroke-muted"} />
      <text x={x(plan.out.x) + 64} y={y(plan.out.y) + 6} className="fill-ink text-lg font-semibold">{on(tree) ? 1 : 0}</text>
      {plan.leaves.map((l, i) => <text key={i} x={x(0)} y={y(l.y) + 6} textAnchor="middle" className="fill-ink text-lg font-semibold">{l.label}</text>)}
      {plan.gates.map((g, i) => <g key={i} transform={`translate(${x(g.x)} ${y(g.y)})`}><Gate op={g.op} on={on(g.node)} /></g>)}
    </svg>
  );
}

export default function Logic() {
  const { state } = useLocation();
  const [text, setText] = useDraft("logic", state?.code, EXAMPLES[0]);
  const [set, setSet] = useState({});
  const result = useMemo(() => { try { const tree = parseLogic(text); return { tree, table: truthTable(tree) }; } catch (e) { return { error: e.message }; } }, [text]);
  const names = result.tree ? inputsOf(result.tree) : [];
  const values = Object.fromEntries(names.map((n) => [n, set[n] ?? 0]));

  return (
    <div className="space-y-6">
      <div>
        <label htmlFor="expression" className="text-sm font-medium">Expression</label>
        <input id="expression" value={text} onChange={(e) => setText(e.target.value)} spellCheck="false" autoCapitalize="characters" className="field mt-1.5 font-mono text-lg" />
        <div className="mt-3 flex flex-wrap gap-2">
          {KEYS.map((k) => <button key={k} type="button" onClick={() => setText(`${text.trimEnd()} ${k} `)} className="min-h-[44px] min-w-[44px] rounded-xl bg-mist px-3 font-mono text-sm font-medium hover:bg-line">{k}</button>)}
          <button type="button" onClick={() => setText("")} className="min-h-[44px] rounded-xl px-3 text-sm font-medium text-muted hover:text-ink">Clear</button>
        </div>
        <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm"><span className="text-muted">Examples:</span>{EXAMPLES.map((e) => <button key={e} type="button" onClick={() => setText(e)} className="link min-h-[32px] font-mono">{e}</button>)}</p>
      </div>
      {result.error ? <Mistake>{result.error}</Mistake> : (
        <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          <section aria-labelledby="circuit" className="min-w-0">
            <h2 id="circuit" className="text-xl">Circuit</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {names.map((n) => <button key={n} type="button" aria-pressed={values[n] === 1} onClick={() => setSet({ ...set, [n]: 1 - values[n] })}
                className={`min-h-[44px] rounded-xl px-4 font-mono font-semibold ${values[n] ? "bg-marigold text-abyss" : "bg-mist"}`}>{n} = {values[n]}</button>)}
            </div>
            <div className="mt-3 overflow-x-auto rounded-2xl border border-line bg-card p-3" tabIndex={0} role="region" aria-label="Circuit"><Circuit tree={result.tree} values={values} /></div>
            <p className="mt-2 text-sm text-muted">Press an input to switch it. Yellow wires carry a 1.</p>
          </section>
          <section aria-labelledby="truth" className="min-w-0">
            <h2 id="truth" className="text-xl">Truth table</h2>
            <div className="mt-3 max-h-[32rem] overflow-auto rounded-2xl border border-line bg-card" tabIndex={0} role="region" aria-label="Truth table">
              <table className="w-full border-collapse text-center font-mono">
                <thead className="sticky top-0 bg-mist"><tr>{result.table.names.map((n) => <th key={n} scope="col" className="px-3 py-2">{n}</th>)}<th scope="col" className="border-l border-line px-3 py-2">Output</th></tr></thead>
                <tbody>{result.table.rows.map((r, i) => (
                  <tr key={i} className={`border-t border-line ${names.every((n) => r.values[n] === values[n]) ? "bg-mist font-bold" : ""}`}>
                    {result.table.names.map((n) => <td key={n} className="px-3 py-1.5">{r.values[n]}</td>)}<td className="border-l border-line px-3 py-1.5 font-bold">{r.out}</td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
