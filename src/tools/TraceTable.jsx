import React, { useEffect, useState } from "react";

const same = (typed, right) => typed.trim().replace(/^['"]|['"]$/g, "").toLowerCase() === (right ?? "").trim().toLowerCase();

/** The finished trace table, or an empty one to fill in and check. */
export default function TraceTable({ trace }) {
  const [testing, setTesting] = useState(false), [typed, setTyped] = useState({}), [checked, setChecked] = useState(false);
  useEffect(() => { setTesting(false); setTyped({}); setChecked(false); }, [trace]);
  const { rows, columns } = trace;
  const cells = rows.flatMap((r, i) => columns.map((c) => ({ key: `${i}/${c}`, right: r[c] })));
  const marks = cells.filter((c) => c.right !== undefined);
  const got = marks.filter((c) => same(typed[c.key] || "", c.right)).length;
  const extra = cells.filter((c) => c.right === undefined && (typed[c.key] || "").trim()).length;
  const tooLong = rows.length > 40;
  return (
    <div className="p-5">
      <div className="flex flex-wrap items-center gap-2">
        {testing ? <>
          <button type="button" onClick={() => setChecked(true)} className="btn-solid">Check my table</button>
          <button type="button" onClick={() => { setTesting(false); setChecked(false); }} className="btn-line">Show the answer</button>
        </> : <button type="button" onClick={() => { setTesting(true); setTyped({}); setChecked(false); }} disabled={tooLong} className="btn-line">Fill it in yourself</button>}
      </div>
      <p role="status" className="mt-3 text-muted">
        {checked ? <strong className="font-semibold text-ink">{got === marks.length && !extra ? `All ${marks.length} values are right.` : `${got} of ${marks.length} values are right.${extra ? ` ${extra} ${extra === 1 ? "cell" : "cells"} should be empty.` : ""}`}</strong>
          : testing ? "Write a value only when it changes, and leave the other cells empty." : tooLong ? "This table is too long to fill in. Try a shorter program." : "Each variable has a column. A new row starts when a value changes again."}
      </p>
      <div className="mt-4 max-h-[30rem] overflow-auto rounded-xl border border-line" tabIndex={0} role="region" aria-label="Trace table">
        <table className="w-full border-collapse font-mono text-[0.9375rem]">
          <thead className="sticky top-0 bg-mist"><tr>{columns.map((c) => <th key={c} scope="col" className="whitespace-nowrap border-b border-line px-3 py-2 text-left">{c}</th>)}</tr></thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-b border-line last:border-0">
                {columns.map((c) => {
                  const key = `${i}/${c}`, value = typed[key] || "";
                  if (!testing) return <td key={c} className="h-10 border-r border-line px-3 last:border-0">{r[c] ?? ""}</td>;
                  const ok = same(value, r[c]);
                  const state = !checked || (ok && r[c] === undefined) ? "" : ok ? "bg-good/20" : "bg-bad/20";
                  return <td key={c} className={`border-r border-line p-0 last:border-0 ${state}`}><input value={value} onChange={(e) => { setTyped({ ...typed, [key]: e.target.value }); setChecked(false); }} aria-label={`${c}, row ${i + 1}`} aria-invalid={checked && !ok} spellCheck="false" autoCapitalize="off" autoComplete="off" className="h-10 w-full min-w-[5rem] bg-transparent px-3 text-base outline-offset-[-3px] sm:text-[0.9375rem]" /></td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {trace.cut && <p className="mt-2 text-sm text-muted">Only the first 300 rows are shown.</p>}
    </div>
  );
}
