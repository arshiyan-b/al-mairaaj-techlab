import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { Play } from "lucide-react";
import Editor, { Inputs, Mistake, Output, toLines, useDraft } from "./Editor";
import { run } from "../lib/pseudocode";

const START = `// Adds up numbers until you enter 0
DECLARE Number, Total : INTEGER
Total <- 0
REPEAT
    INPUT Number
    Total <- Total + Number
UNTIL Number = 0
OUTPUT "The total is ", Total`;

function Trace({ trace }) {
  return (
    <section aria-label="Trace table">
      <h2 className="text-sm font-medium">Trace table</h2>
      <div className="mt-1.5 max-h-[22rem] overflow-auto rounded-2xl border border-line" tabIndex={0}>
        <table className="w-full border-collapse font-mono text-sm">
          <thead className="sticky top-0 bg-mist"><tr>{trace.columns.map((c) => <th key={c} scope="col" className="border-b border-line px-4 py-2 text-left">{c}</th>)}</tr></thead>
          <tbody>{trace.rows.map((r, i) => <tr key={i} className="border-b border-line last:border-0">{trace.columns.map((c) => <td key={c} className="h-9 px-4">{r[c] ?? ""}</td>)}</tr>)}</tbody>
        </table>
      </div>
      {trace.cut && <p className="mt-2 text-sm text-muted">Only the first 300 rows are shown.</p>}
    </section>
  );
}

export default function Pseudocode({ embedded = false }) {
  const { state } = useLocation();
  const sent = embedded ? null : state;
  const [code, setCode] = useDraft(embedded ? "home-code" : "pseudocode", sent?.code, START);
  const [inputs, setInputs] = useDraft(embedded ? "home-inputs" : "pseudocode-inputs", sent?.code !== undefined ? (sent.inputs || []).join("\n") : undefined, "5\n12\n8\n0");
  const [result, setResult] = useState(() => (embedded ? run(code, toLines(inputs)) : null));
  const go = () => setResult(run(code, toLines(inputs)));
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="min-w-0 space-y-4">
        <Editor label="Pseudocode" value={code} onChange={(v) => { setCode(v); if (result?.error) setResult({ ...result, error: null }); }} onRun={go} errorLine={result?.error?.line} height={embedded ? "15rem" : "26rem"} />
        <Inputs value={inputs} onChange={setInputs} />
        <button type="button" onClick={go} className="btn-solid w-full sm:w-auto"><Play className="h-4 w-4" aria-hidden="true" /> Run</button>
      </div>
      <div className="min-w-0 space-y-5">
        {result?.error && <Mistake line={result.error.line}>{result.error.message}</Mistake>}
        <Output empty="Press Run to see what your program outputs.">{result?.output.join("\n")}</Output>
        {result?.trace.rows.length > 0 && <Trace trace={result.trace} />}
        {result?.notes.map((n) => <p key={n} className="text-sm text-muted">{n}</p>)}
        {!embedded && (
          <details className="rounded-2xl border border-line px-4 py-3">
            <summary className="cursor-pointer font-medium">What you can use</summary>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm">
              <li>Type <code className="font-mono">&lt;-</code> for the ← arrow. Write keywords in capitals.</li>
              <li>DECLARE, CONSTANT, ARRAY, and TYPE for records</li>
              <li>IF, CASE, FOR, WHILE, REPEAT, PROCEDURE, FUNCTION, CALL, BYREF</li>
              <li>DIV, MOD, ROUND, INT, RANDOM, LENGTH, UCASE, LCASE, SUBSTRING, MID, LEFT, RIGHT</li>
              <li>OPENFILE, READFILE, WRITEFILE, CLOSEFILE and EOF. Files last until the program ends.</li>
              <li>Press Ctrl and Enter to run.</li>
            </ul>
          </details>
        )}
      </div>
    </div>
  );
}
