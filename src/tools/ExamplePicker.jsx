import React, { useEffect, useMemo, useRef, useState } from "react";
import { X } from "lucide-react";
import { EXAMPLES, GROUPS } from "../data/pearsonExamples";

export default function ExamplePicker({ group: startGroup, onPick, onClose }) {
  const box = useRef(null), [query, setQuery] = useState(""), [group, setGroup] = useState(startGroup || "");
  useEffect(() => { box.current.showModal(); }, []);
  const found = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return EXAMPLES.filter((e) => (!group || e.group === group) && words.every((w) => `${e.title} ${e.code} ${GROUPS.find((g) => g.id === e.group).title} ${e.points.join(" ")}`.toLowerCase().includes(w)));
  }, [query, group]);
  return (
    <dialog ref={box} aria-label="Example programs" onClose={onClose} onClick={(e) => e.target === box.current && box.current.close()}
      className="b-pearson m-auto h-[min(46rem,calc(100dvh-2rem))] w-[min(60rem,calc(100%-2rem))] overflow-hidden rounded-3xl border border-line bg-card p-0 text-ink backdrop:bg-abyss/70">
      <div className="flex h-full flex-col">
        <div className="border-b border-line p-5">
          <div className="flex items-center gap-3"><h2 className="mr-auto text-2xl">Example programs</h2><button type="button" onClick={() => box.current.close()} aria-label="Close" className="grid h-11 w-11 place-items-center rounded-full hover:bg-mist"><X className="h-5 w-5" /></button></div>
          <input autoFocus type="search" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search examples" placeholder="Search, like bubble sort or END FOREACH" className="field mt-3 text-base" />
          <div role="group" aria-label="Topic" className="mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]">
            {[{ id: "", title: "All" }, ...GROUPS].map((g) => <button key={g.id} type="button" aria-pressed={group === g.id} onClick={() => setGroup(g.id)} className={`chip flex-shrink-0 ${group === g.id ? "border-board bg-board/15" : ""}`}>{g.title}</button>)}
          </div>
        </div>
        <ul className="grid flex-1 content-start gap-2 overflow-y-auto p-5 sm:grid-cols-2">
          {found.map((e) => (
            <li key={e.id}><button type="button" onClick={() => onPick(e)} className="h-full w-full rounded-2xl border border-line px-4 py-3 text-left hover:border-board hover:bg-mist">
              <span className="block font-semibold">{e.title}</span><span className="block text-[0.9375rem] text-muted">{GROUPS.find((g) => g.id === e.group).title}, syllabus {e.points.join(" and ")}</span>
            </button></li>
          ))}
          {!found.length && <li className="text-muted">No program matches. Try one word, or choose All.</li>}
        </ul>
      </div>
    </dialog>
  );
}
