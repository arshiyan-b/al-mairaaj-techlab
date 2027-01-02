import React, { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { Play, Square } from "lucide-react";
import Editor, { Inputs, Mistake, Output, toLines, useDraft } from "./Editor";

const START = `name = input("What is your name? ")
marks = [62, 85, 47, 91]

print("Salaam,", name)
print("Your average is", sum(marks) / len(marks))`;

export default function Python() {
  const { state } = useLocation();
  const [code, setCode] = useDraft("python", state?.code, START);
  const [inputs, setInputs] = useDraft("python-inputs", state?.code !== undefined ? (state.inputs || []).join("\n") : undefined, "Sara");
  const [status, setStatus] = useState("loading"), [output, setOutput] = useState(""), [error, setError] = useState(null), [ran, setRan] = useState(false);
  const worker = useRef(null);

  const start = () => {
    setStatus("loading");
    const w = new Worker(new URL("./python.worker.js", import.meta.url), { type: "module" });
    worker.current = w;
    w.onmessage = ({ data }) => {
      if (data.type === "ready") setStatus("ready");
      if (data.type === "failed") setStatus("failed");
      if (data.type === "output") setOutput((o) => o + data.text);
      if (data.type === "done") { setError(data.error); setStatus("ready"); }
    };
    w.onerror = () => setStatus("failed");
    w.postMessage({ type: "load" });
  };
  useEffect(() => { start(); return () => worker.current?.terminate(); }, []);

  const go = () => {
    if (status !== "ready") return;
    setOutput(""); setError(null); setRan(true); setStatus("running");
    worker.current.postMessage({ type: "run", code, inputs: toLines(inputs) });
  };
  const stop = () => { worker.current.terminate(); setOutput((o) => `${o}\nStopped.`); start(); };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="min-w-0 space-y-4">
        <Editor lang="python" label="Python code" value={code} onChange={(v) => { setCode(v); setError(null); }} onRun={go} errorLine={error?.line} height="26rem" />
        <Inputs value={inputs} onChange={setInputs} />
        {status === "running"
          ? <button type="button" onClick={stop} className="btn-line w-full sm:w-auto"><Square className="h-4 w-4" aria-hidden="true" /> Stop</button>
          : <button type="button" onClick={go} disabled={status !== "ready"} className="btn-solid w-full sm:w-auto"><Play className="h-4 w-4" aria-hidden="true" /> {status === "loading" ? "Starting Python…" : "Run"}</button>}
        {status === "loading" && <p className="text-sm text-muted">The first time takes a little longer, while Python downloads (about 7 MB).</p>}
        {status === "failed" && <Mistake>Python didn't load. Check your connection, then <button type="button" className="link" onClick={() => { worker.current.terminate(); start(); }}>try again</button>.</Mistake>}
      </div>
      <div className="min-w-0 space-y-5">
        {error && <Mistake line={error.line}>{error.message}</Mistake>}
        <Output empty={ran && status === "ready" ? "The program finished without any output." : "Press Run to see what your program prints."}>{output}</Output>
      </div>
    </div>
  );
}
