import React, { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { Play, Square } from "lucide-react";
import Console from "./Console";
import Editor, { Inputs, Mistake, toLines, useDraft } from "./Editor";
import { prepareInput, sendAnswer } from "./pythonInput";

const START = `name = input("What is your name? ")
marks = [62, 85, 47, 91]

print("Salaam,", name)
print("Your average is", sum(marks) / len(marks))`;

export default function Python() {
  const { state } = useLocation();
  const [code, setCode] = useDraft("python", state?.code, START);
  const [inputs, setInputs] = useDraft("python-inputs", state?.code !== undefined ? (state.inputs || []).join("\n") : undefined, "Sara");
  const [status, setStatus] = useState("loading"), [output, setOutput] = useState(""), [error, setError] = useState(null), [ran, setRan] = useState(false);
  // live: the program can wait for typing. If a browser can't do that, inputs are listed before running.
  const [live, setLive] = useState(true), [asking, setAsking] = useState(null);
  const worker = useRef(null), session = useRef(0), settle = useRef(() => {});

  const end = () => { session.current++; settle.current(); worker.current?.terminate(); worker.current = null; setAsking(null); };
  const start = async () => {
    end();
    const mine = session.current;
    setStatus("loading");
    const ok = await prepareInput();
    if (mine !== session.current) return;
    const w = new Worker(new URL("./python.worker.js", import.meta.url), { type: "module" });
    worker.current = w;
    w.onmessage = ({ data }) => {
      if (mine !== session.current) return;
      if (data.type === "ready") { setLive(data.live); setStatus("ready"); }
      if (data.type === "failed") setStatus("failed");
      if (data.type === "output") setOutput((o) => o + data.text);
      if (data.type === "ask") setAsking(data.id);
      if (data.type === "answered") settle.current();
      if (data.type === "done") { setAsking(null); setError(data.error); setStatus("ready"); }
    };
    w.onerror = () => { if (mine === session.current) setStatus("failed"); };
    w.postMessage({ type: "load", live: ok });
  };
  useEffect(() => { start(); return end; }, []);

  const go = () => {
    if (status !== "ready") return;
    setOutput(""); setError(null); setRan(true); setStatus("running");
    worker.current.postMessage({ type: "run", code, inputs: toLines(inputs) });
  };
  const answer = (value) => { settle.current = sendAnswer(asking, value); setAsking(null); };
  const stop = () => { setOutput((o) => `${o}${o && !o.endsWith("\n") ? "\n" : ""}Stopped.`); start(); };
  const samples = state?.code === code && state.inputs?.length ? state.inputs : null;

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="min-w-0 space-y-4">
        <Editor lang="python" label="Python code" value={code} onChange={(v) => { setCode(v); setError(null); }} onRun={go} errorLine={error?.line} height="26rem" />
        {!live && <Inputs value={inputs} onChange={setInputs} />}
        {status === "running"
          ? <button type="button" onClick={stop} className="btn-line w-full sm:w-auto"><Square className="h-4 w-4" aria-hidden="true" /> Stop</button>
          : <button type="button" onClick={go} disabled={status !== "ready"} className="btn-solid w-full sm:w-auto"><Play className="h-4 w-4" aria-hidden="true" /> {status === "loading" ? "Starting Python…" : "Run"}</button>}
        {status === "loading" && <p className="text-sm text-muted">The first time takes a little longer, while Python downloads (about 7 MB).</p>}
        {status === "failed" && <Mistake>Python didn't load. Check your connection, then <button type="button" className="link" onClick={start}>try again</button>.</Mistake>}
      </div>
      <div className="min-w-0 space-y-4">
        <Console output={output} asking={asking} onAnswer={answer} busy={status === "running"} empty={ran && status === "ready" ? "The program finished without any output." : "Press Run to see what your program prints."} />
        {live && (samples
          ? <p className="text-muted">Values to try, one at a time: <span className="font-mono text-ink">{samples.join(", ")}</span></p>
          : <p className="text-muted">When your program reaches <code className="font-mono">input()</code> it waits here. Type your answer and press Enter.</p>)}
        {error && <Mistake line={error.line}>{error.message}</Mistake>}
      </div>
    </div>
  );
}
