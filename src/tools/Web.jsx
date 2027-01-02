import React, { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { Play } from "lucide-react";
import Editor, { useDraft } from "./Editor";

const START = `<style>
  body { font-family: Arial, sans-serif; }
  h1 { color: teal; }
  .pass { background-color: gold; }
</style>

<h1>My results</h1>
<table border="1">
  <tr><th>Subject</th><th>Mark</th></tr>
  <tr class="pass"><td>ICT</td><td>84</td></tr>
  <tr><td>Maths</td><td>71</td></tr>
</table>

<button onclick="greet()">Say hello</button>

<script>
  function greet() {
    console.log("Salaam!");
  }
</script>`;

// Sends console messages and errors from the page being previewed to this one.
// The preview is sandboxed, so student code can't reach Tech Lab itself.
const LISTEN = `<script>(() => {
  const send = (kind, list) => parent.postMessage({ techlab: true, kind, text: list.map((v) => { try { return typeof v === "string" ? v : JSON.stringify(v) ?? String(v); } catch { return String(v); } }).join(" ") }, "*");
  for (const kind of ["log", "info", "warn", "error"]) { const was = console[kind]; console[kind] = (...list) => { send(kind, list); was.apply(console, list); }; }
  addEventListener("error", (e) => send("error", [e.message]));
})()</` + `script>`;

const wrapScript = (code) => `<script>\n${code}\n</` + `script>`;

export default function Web() {
  const { state } = useLocation();
  const [code, setCode] = useDraft("web", state?.code === undefined ? undefined : state.lang === "javascript" ? wrapScript(state.code) : state.code, START);
  const [page, setPage] = useState({ n: 0, html: "" }), [log, setLog] = useState([]);
  const frame = useRef(null);
  useEffect(() => {
    const hear = (e) => { if (e.source === frame.current?.contentWindow && e.data?.techlab) setLog((l) => [...l.slice(-199), { kind: e.data.kind, text: String(e.data.text) }]); };
    window.addEventListener("message", hear);
    return () => window.removeEventListener("message", hear);
  }, []);
  const go = () => {
    setLog([]);
    const doctype = code.match(/^\s*<!doctype[^>]*>/i)?.[0];
    setPage((p) => ({ n: p.n + 1, html: doctype ? doctype + LISTEN + code.slice(doctype.length) : `<!DOCTYPE html>${LISTEN}${code}` }));
  };
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="min-w-0 space-y-4">
        <Editor lang="html" label="HTML, CSS and JavaScript" value={code} onChange={setCode} onRun={go} height="32rem" />
        <button type="button" onClick={go} className="btn-solid w-full sm:w-auto"><Play className="h-4 w-4" aria-hidden="true" /> Show the page</button>
      </div>
      <div className="min-w-0 space-y-5">
        <section aria-label="Your page">
          <h2 className="text-sm font-medium">Your page</h2>
          <div className="mt-1.5 h-[22rem] overflow-hidden rounded-2xl border border-line bg-white">
            {page.n > 0 ? <iframe key={page.n} ref={frame} title="Your page" sandbox="allow-scripts allow-modals allow-forms allow-popups" srcDoc={page.html} className="h-full w-full" />
              : <p className="p-4 text-[#4d6664]">Press Show the page to see it here.</p>}
          </div>
        </section>
        <section aria-label="Console">
          <h2 className="text-sm font-medium">Console</h2>
          <div role="log" className="mt-1.5 max-h-48 min-h-[5rem] overflow-auto rounded-2xl border border-line bg-mist p-4 font-mono text-sm leading-6">
            {log.length ? log.map((l, i) => <div key={i} className={l.kind === "error" ? "text-bad" : ""}>{l.text}</div>) : <span className="font-sans text-muted">Messages from console.log appear here.</span>}
          </div>
        </section>
      </div>
    </div>
  );
}
