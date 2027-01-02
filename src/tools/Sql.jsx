import React, { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { Play } from "lucide-react";
import initSqlJs from "sql.js/dist/sql-wasm-browser.js";
import wasm from "sql.js/dist/sql-wasm-browser.wasm?url";
import Editor, { Mistake, useDraft } from "./Editor";
import { SETUP } from "../data/practiceDb";

const START = `SELECT Name, Mark
FROM Student
WHERE City = 'Karachi'
ORDER BY Mark DESC;`;

function Results({ columns, values }) {
  return (
    <div>
      <div className="max-h-[26rem] overflow-auto rounded-2xl border border-line bg-card" tabIndex={0} role="region" aria-label="Results">
        <table className="w-full border-collapse text-sm">
          <thead className="sticky top-0 bg-mist"><tr>{columns.map((c, i) => <th key={i} scope="col" className="border-b border-line px-4 py-2 text-left">{c}</th>)}</tr></thead>
          <tbody>{values.map((r, i) => <tr key={i} className="border-b border-line last:border-0">{r.map((v, j) => <td key={j} className="px-4 py-2">{v === null ? <span className="text-muted">NULL</span> : String(v)}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <p className="mt-2 text-sm text-muted">{values.length} {values.length === 1 ? "record" : "records"}</p>
    </div>
  );
}

export default function Sql() {
  const { state } = useLocation();
  const [code, setCode] = useDraft("sql", state?.code, START);
  const [ready, setReady] = useState(false), [failed, setFailed] = useState(false), [result, setResult] = useState(null), [note, setNote] = useState("");
  const sql = useRef(null), db = useRef(null);
  const reset = () => { db.current?.close(); db.current = new sql.current.Database(); db.current.run(SETUP); };

  useEffect(() => {
    let live = true;
    initSqlJs({ locateFile: () => wasm }).then((SQL) => { if (!live) return; sql.current = SQL; reset(); setReady(true); }).catch(() => live && setFailed(true));
    return () => { live = false; db.current?.close(); db.current = null; };
  }, []);

  const go = () => {
    setNote("");
    try {
      const before = db.current.exec("SELECT total_changes()")[0].values[0][0];
      const tables = db.current.exec(code);
      const changed = db.current.exec("SELECT total_changes()")[0].values[0][0] - before;
      setResult({ tables, changed });
    } catch (e) { setResult({ error: e.message }); }
  };
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="min-w-0 space-y-4">
        <Editor lang="sql" label="SQL" value={code} onChange={setCode} onRun={go} height="16rem" />
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={go} disabled={!ready} className="btn-solid flex-1 sm:flex-none"><Play className="h-4 w-4" aria-hidden="true" /> Run</button>
          <button type="button" onClick={() => { reset(); setResult(null); setNote("The database is back to how it started."); }} disabled={!ready} className="btn-line flex-1 sm:flex-none">Reset the database</button>
        </div>
        {note && <p role="status" className="text-sm text-muted">{note}</p>}
        {failed && <Mistake>The database didn't load. Check your connection and reload the page.</Mistake>}
        <section className="rounded-2xl border border-line p-4 text-sm">
          <h2 className="font-semibold">Tables you can use</h2>
          <p className="mt-2 font-mono">Student (<u>StudentID</u>, Name, City, Mark, ClassID)</p>
          <p className="mt-1 font-mono">Class (<u>ClassID</u>, ClassName, Teacher, Room)</p>
          <p className="mt-2 text-muted">Primary keys are underlined. Student.ClassID is a foreign key to Class.</p>
        </section>
      </div>
      <div className="min-w-0 space-y-5" aria-live="polite">
        {!result && <p className="text-muted">Press Run to see the records your query finds.</p>}
        {result?.error && <Mistake>{result.error}</Mistake>}
        {result?.tables?.map((t, i) => <Results key={i} {...t} />)}
        {result?.changed > 0 && <p>{result.changed} {result.changed === 1 ? "record" : "records"} changed.</p>}
        {result?.tables?.length === 0 && !result.changed && <p>No records match.</p>}
      </div>
    </div>
  );
}
