import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Check, Copy, FilePlus2, Library, Play, Plus, RotateCcw, Share2, Trash2 } from "lucide-react";
import { COURSE, PearsonNav, pointLink, pointTitle } from "./shared";
import Editor, { toLines } from "../../tools/Editor";
import StepThrough from "../../tools/StepThrough";
import TraceTable from "../../tools/TraceTable";
import ExamplePicker from "../../tools/ExamplePicker";
import { EXAMPLES, GROUPS, findExample } from "../../data/pearsonExamples";
import { findPaper, paperName } from "../../data/pearsonPapers";
import { run } from "../../lib/pearson";
import { useTitle } from "../../ui/bits";

const STORE = "techlab-pearson";
const fromExample = (e) => ({ code: e.code, inputs: e.inputs.join("\n"), files: e.files, example: e.id });
const EMPTY = { code: "", inputs: "", files: {}, example: null };

const pack = (w) => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify([w.code, w.inputs, w.files])))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
function unpack(text) {
  try {
    const [code, inputs, files] = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(text.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0))));
    if (typeof code !== "string" || typeof inputs !== "string") return null;
    return { code, inputs, files: Object.fromEntries(Object.entries(files || {}).filter(([, v]) => typeof v === "string")), example: null };
  } catch { return null; }
}
/** A shared link, an example, code sent from a lesson, or the last thing written here. */
function opening({ hash, search, state }) {
  const shared = hash.startsWith("#code=") && unpack(hash.slice(6));
  if (shared) return shared;
  const example = findExample(new URLSearchParams(search).get("example"));
  if (example) return fromExample(example);
  if (state?.code !== undefined) return { code: state.code, inputs: (state.inputs || []).join("\n"), files: state.files || {}, example: null };
  try { const saved = JSON.parse(localStorage.getItem(STORE)); if (typeof saved?.code === "string") return { ...EMPTY, ...saved }; } catch { /* nothing saved */ }
  return fromExample(findExample("total"));
}

const Tab = ({ on, children, ...rest }) => <button type="button" aria-pressed={on} {...rest} className={`min-h-[52px] flex-shrink-0 border-b-4 px-4 pt-1 font-semibold ${on ? "border-board" : "border-transparent text-muted hover:text-ink"}`}>{children}</button>;
const Small = ({ Icon, children, ...rest }) => <button type="button" {...rest} className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-3.5 font-medium hover:bg-mist"><Icon className="h-4 w-4" aria-hidden="true" /> {children}</button>;

function Files({ files, after, onChange }) {
  const names = Object.keys(files), made = Object.entries(after || {}).filter(([n, t]) => files[n] !== t);
  const add = () => { let n = 1; while (files[`file${n}.txt`] !== undefined) n++; onChange({ ...files, [`file${n}.txt`]: "" }); };
  const rename = (old, name) => { if (!/^[A-Za-z_][\w.-]*$/.test(name) || (name !== old && files[name] !== undefined)) return; onChange(Object.fromEntries(Object.entries(files).map(([n, t]) => [n === old ? name : n, t]))); };
  return (
    <div className="space-y-4">
      {!names.length && <p className="text-muted">Add a file for READ to use. Each line is one record.</p>}
      {names.map((n, i) => (
        <div key={i}>
          <div className="flex items-center gap-2"><input defaultValue={n} onBlur={(e) => { rename(n, e.target.value.trim()); e.target.value = Object.keys(files)[i] ?? n; }} onKeyDown={(e) => e.key === "Enter" && e.target.blur()} key={n} aria-label="File name" spellCheck="false" className="field max-w-xs font-mono" />
            <button type="button" onClick={() => onChange(Object.fromEntries(Object.entries(files).filter(([x]) => x !== n)))} aria-label={`Remove ${n}`} className="grid h-11 w-11 place-items-center rounded-full hover:bg-mist"><Trash2 className="h-4 w-4" /></button></div>
          <textarea value={files[n]} onChange={(e) => onChange({ ...files, [n]: e.target.value })} aria-label={`Contents of ${n}`} rows={4} spellCheck="false" className="field mt-2 resize-y py-2 font-mono text-base" />
        </div>
      ))}
      <button type="button" onClick={add} className="chip"><Plus className="h-4 w-4" aria-hidden="true" /> Add a file</button>
      {made.map(([n, t]) => <div key={n}><p className="font-semibold">{n} after running</p><pre className="mt-1.5 max-h-48 overflow-auto rounded-xl bg-mist px-4 py-3 font-mono text-[0.9375rem] leading-6">{t}</pre></div>)}
    </div>
  );
}

function Hunt({ hunt }) {
  const [shown, setShown] = useState(0);
  return (
    <div className="mt-2">
      <p><strong className="font-semibold">Find the mistake.</strong> {hunt.ask} Run it and see what happens.</p>
      {shown > 0 && <p className="mt-1">Look at line {hunt.line}.</p>}
      {shown > 1 && <p className="mt-1">{hunt.fix}</p>}
      {shown < 2 && <button type="button" onClick={() => setShown(shown + 1)} className="link mt-1 min-h-[36px]">{shown ? "Show the answer" : "Give me a hint"}</button>}
    </div>
  );
}

export default function Playground() {
  useTitle("Pearson pseudocode playground");
  const location = useLocation(), navigate = useNavigate();
  const [work, setWork] = useState(() => opening(location));
  const [before, setBefore] = useState(null), [result, setResult] = useState(null), [view, setView] = useState("output"), [at, setAt] = useState(0);
  const [side, setSide] = useState(() => (Object.keys(work.files).length ? "files" : "inputs")), [picking, setPicking] = useState(null), [said, setSaid] = useState("");
  const results = useRef(null), top = useRef(null), first = useRef(true);
  const example = findExample(work.example);

  useEffect(() => { try { localStorage.setItem(STORE, JSON.stringify(work)); } catch { /* private window */ } }, [work]);
  // Following a link to another example while already here
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (location.search || location.hash || location.state?.code !== undefined) load(opening(location));
  }, [location.key]);
  useEffect(() => { if (!said) return undefined; const t = setTimeout(() => setSaid(""), 2500); return () => clearTimeout(t); }, [said]);

  const change = (part) => { setWork({ ...work, ...part }); setResult(null); };
  function load(next) { setBefore(work.code.trim() && work.code !== next.code && (!example || example.code !== work.code) ? work : null); setWork(next); setResult(null); setAt(0); setSide(Object.keys(next.files).length ? "files" : "inputs"); }
  const pick = (e) => {
    setPicking(null); load(fromExample(e));
    if (location.search || location.hash) navigate(location.pathname, { replace: true });
    top.current.scrollIntoView({ block: "start" });
  };
  const go = () => {
    const r = run(work.code, { inputs: toLines(work.inputs), files: work.files });
    setResult(r); setAt(0);
    if (r.error) setView("output");
    if (window.innerWidth < 1024) requestAnimationFrame(() => results.current.scrollIntoView({ block: "start", behavior: "smooth" }));
  };
  const copy = async (text, message) => { try { await navigator.clipboard.writeText(text); setSaid(message); } catch { setSaid("Your browser blocked copying"); } };

  const ran = result && result.steps.length > 0;
  const stepping = view === "steps" && ran;
  const asks = useMemo(() => (work.code.match(/^\s*RECEIVE\b/gm) || []).length, [work.code]);

  return (
    <div className="b-pearson">
      <PearsonNav />
      <div className="wrap pt-10">
        <h1 className="text-5xl sm:text-6xl">Pseudocode playground</h1>
        <p className="mt-4 max-w-3xl text-lg text-muted">Write pseudocode the way {COURSE.codes[0]} papers do, with SET, SEND and RECEIVE, and run it here. Your work is saved in this browser.</p>

        <div ref={top} className="mt-8 grid scroll-mt-20 gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
          <section aria-label="Your program" className="card min-w-0 overflow-hidden">
            <div className="flex flex-wrap items-center gap-1 px-3 py-2.5">
              <button type="button" onClick={() => setPicking("")} className="mr-1 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-board/15 px-4 font-semibold text-board hover:bg-board/25"><Library className="h-4 w-4" aria-hidden="true" /> {EXAMPLES.length} examples</button>
              <Small Icon={FilePlus2} onClick={() => load(EMPTY)}>New</Small>
              <Small Icon={said === "Code copied" ? Check : Copy} onClick={() => copy(work.code, "Code copied")}>Copy</Small>
              <Small Icon={said === "Link copied" ? Check : Share2} onClick={() => copy(`${window.location.origin}${location.pathname}#code=${pack(work)}`, "Link copied")}>Share</Small>
              <button type="button" onClick={go} className="btn-solid ml-auto w-full sm:w-auto"><Play className="h-4 w-4" aria-hidden="true" /> Run</button>
              <span role="status" className="sr-only">{said}</span>
            </div>
            {before && <p className="flex flex-wrap items-center gap-x-3 border-t border-line bg-mist px-5 py-2">Your last program was replaced. <button type="button" onClick={() => { setWork(before); setBefore(null); setResult(null); }} className="link inline-flex min-h-[36px] items-center gap-1.5"><RotateCcw className="h-4 w-4" aria-hidden="true" /> Bring it back</button></p>}
            {example && (
              <div className="border-t border-line px-5 py-3">
                <h2 className="font-sans text-base font-semibold">{example.title}</h2>
                <p className="flex flex-wrap gap-x-4 text-[0.9375rem] text-muted">{example.points.map((p) => <Link key={p} to={pointLink(p)} className="underline decoration-line underline-offset-4 hover:text-ink">{p} {pointTitle(p)}</Link>)}</p>
                {example.like.length > 0 && <p className="text-[0.9375rem] text-muted">Same skill as {example.like.map((id, i) => <React.Fragment key={id}>{i > 0 && " and "}<Link to={`${COURSE.path}/past-papers`} className="underline decoration-line underline-offset-4 hover:text-ink">{paperName(findPaper(id))}</Link></React.Fragment>)}</p>}
                {example.hunt && <Hunt key={example.id} hunt={example.hunt} />}
              </div>
            )}
            <Editor bare lang="pearson" label="Your pseudocode" value={work.code} onChange={(code) => change({ code })} onRun={go} errorLine={result?.error?.line} activeLine={stepping ? result.steps[at].line : null} height="clamp(20rem, 56vh, 34rem)" />
            <div className="flex border-b border-line px-2">
              <Tab on={side === "inputs"} onClick={() => setSide("inputs")}>Inputs</Tab>
              <Tab on={side === "files"} onClick={() => setSide("files")}>Files{Object.keys(work.files).length > 0 && ` (${Object.keys(work.files).length})`}</Tab>
            </div>
            <div className="p-5">
              {side === "inputs"
                ? <label className="block"><span className="text-muted">{asks ? "What you would type when RECEIVE asks, one value on each line" : "This program has no RECEIVE, so it needs no inputs"}</span>
                  <textarea value={work.inputs} onChange={(e) => change({ inputs: e.target.value })} rows={4} spellCheck="false" className="field mt-2 resize-y py-2 font-mono text-base" /></label>
                : <Files files={work.files} after={result?.files} onChange={(files) => change({ files })} />}
            </div>
          </section>

          <section ref={results} aria-label="Results" className="card flex min-h-[26rem] min-w-0 scroll-mt-20 flex-col overflow-hidden lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:self-start">
            <div className="flex overflow-x-auto border-b border-line px-2 [scrollbar-width:none]">
              <Tab on={view === "output"} onClick={() => setView("output")}>Display</Tab>
              <Tab on={view === "steps"} onClick={() => setView("steps")}>Step through</Tab>
              <Tab on={view === "trace"} onClick={() => setView("trace")}>Trace table</Tab>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto">
              {result?.error && <p role="alert" className="m-5 mb-0 rounded-xl border-l-4 border-bad bg-bad/10 px-4 py-3"><strong className="font-semibold text-bad">{result.error.line ? `Line ${result.error.line}. ` : ""}</strong>{result.error.message}</p>}
              {!result && <div className="p-6 text-muted"><p>Press Run, or Ctrl and Enter, to run your program.</p>
                <p className="mt-3">{view === "steps" ? "Then you can move through it one line at a time and watch the variables change." : view === "trace" ? "Then you can see its trace table, or fill one in yourself and have it checked." : "Everything it sends to the display appears here."}</p></div>}
              {result && view === "output" && <div className="p-5">
                <pre role="status" tabIndex={0} className="overflow-x-auto whitespace-pre-wrap font-mono leading-7">{result.output.join("\n") || (!result.error && <span className="font-sans text-muted">The program finished without sending anything to the display.</span>)}</pre>
                {result.notes.length > 0 && <div className="mt-5 rounded-xl bg-mist px-4 py-3"><p className="font-semibold">For the exam</p>{result.notes.map((n) => <p key={n} className="mt-1">{n}</p>)}</div>}
              </div>}
              {view === "steps" && ran && <StepThrough steps={result.steps} at={at} onMove={setAt} cut={result.cut} />}
              {view === "trace" && ran && (result.trace.rows.length ? <TraceTable trace={result.trace} /> : <p className="p-6 text-muted">No variable changed, so there is nothing to trace.</p>)}
            </div>
          </section>
        </div>

        <section className="pt-20">
          <h2 className="text-4xl">Programs to start from</h2>
          <p className="mt-2 text-lg text-muted">All written for Tech Lab, to practise what 4CP0 papers ask for.</p>
          <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {GROUPS.map((g) => <li key={g.id} className={g.id === "hunt" ? "sm:col-span-2" : ""}><button type="button" onClick={() => setPicking(g.id)} className={`card h-full w-full p-5 text-left hover:border-board ${g.id === "hunt" ? "bg-board/15" : ""}`}>
              <span className="flex items-baseline justify-between gap-3 font-display text-xl font-bold">{g.title}<span className="text-board">{EXAMPLES.filter((e) => e.group === g.id).length}</span></span><span className="mt-1 block leading-snug text-muted">{g.blurb}</span></button></li>)}
          </ul>
          <p className="mt-8">Not sure how to write something? <Link to={`${COURSE.path}/command-set`} className="link">Look it up in the command set</Link>.</p>
        </section>
      </div>
      {picking !== null && <ExamplePicker group={picking} onPick={pick} onClose={() => setPicking(null)} />}
    </div>
  );
}
