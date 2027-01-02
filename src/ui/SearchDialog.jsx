import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { COURSES, fullName } from "../lib/catalogue";
import { PEARSON_HOME, TOOLS } from "../data/tools";

const INDEX = [
  { title: "Pearson command set", where: "Pearson IGCSE Computer Science 4CP0", to: `${PEARSON_HOME}/command-set`, text: "pearson pseudocode command set reference syntax keywords 4cp0" },
  { title: "Pearson past papers guide", where: "Pearson IGCSE Computer Science 4CP0", to: `${PEARSON_HOME}/past-papers`, text: "pearson past papers questions exam 4cp0" },
  ...TOOLS.map((t) => ({ title: t.title, where: "Tool", to: t.to, text: `${t.title} ${t.blurb} tool` })),
  ...COURSES.map((c) => ({ title: `${c.title} ${c.codes.join(" / ")}`, where: `${c.boardLabel} ${c.class}`, to: c.path, text: `${fullName(c)} ${c.short || ""}` })),
  ...COURSES.flatMap((c) => c.topics.flatMap((t) => [
    { title: t.title, where: `${fullName(c)}, ${c.topicWord.toLowerCase()} ${t.number}`, to: `${c.path}/${t.slug}`, text: `${t.title} ${fullName(c)} ${c.short || ""}` },
    ...t.points.map((p) => ({ title: `${p.number} ${p.title}`, where: fullName(c), to: `${c.path}/${t.slug}`, text: `${p.title} ${p.number} ${fullName(c)} ${c.short || ""}` })),
  ])),
].map((x) => ({ ...x, text: x.text.toLowerCase(), key: x.title.toLowerCase() }));

export function search(query) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return INDEX.filter((x) => words.every((w) => x.text.includes(w)))
    .map((x, i) => ({ x, i, rank: words.filter((w) => x.key.includes(w)).length }))
    .sort((a, b) => b.rank - a.rank || a.i - b.i).slice(0, 30).map((r) => r.x);
}

export default function SearchDialog({ onClose }) {
  const [query, setQuery] = useState(""), [at, setAt] = useState(0);
  const box = useRef(null), list = useRef(null), go = useNavigate();
  const found = useMemo(() => search(query), [query]);
  useEffect(() => { box.current.showModal(); }, []);
  useEffect(() => { list.current?.children[at]?.scrollIntoView({ block: "nearest" }); }, [at]);
  const open = (item) => { onClose(); go(item.to); };
  const onKey = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setAt((n) => Math.min(n + 1, found.length - 1)); }
    if (e.key === "ArrowUp") { e.preventDefault(); setAt((n) => Math.max(n - 1, 0)); }
    if (e.key === "Enter" && found[at]) { e.preventDefault(); open(found[at]); }
  };
  return (
    <dialog ref={box} aria-label="Search" onClose={onClose} onClick={(e) => e.target === box.current && box.current.close()}
      className="mx-auto mt-[8vh] w-[min(40rem,calc(100%-2rem))] rounded-3xl border border-line bg-card p-0 text-ink backdrop:bg-abyss/60">
      <div className="p-4">
        <input autoFocus type="search" value={query} onChange={(e) => { setQuery(e.target.value); setAt(0); }} onKeyDown={onKey}
          aria-label="Search" placeholder="A topic, subject or code, like encryption 0478" className="field text-base" />
        <ul ref={list} className="mt-3 max-h-[60vh] overflow-y-auto">
          {found.map((item, i) => (
            <li key={item.to + item.title}>
              <button type="button" onClick={() => open(item)} className={`w-full rounded-xl px-3 py-2.5 text-left hover:bg-mist ${i === at ? "bg-mist" : ""}`}>
                <span className="block font-medium">{item.title}</span>
                <span className="block text-sm text-muted">{item.where}</span>
              </button>
            </li>
          ))}
        </ul>
        {query.trim() && !found.length && <p className="px-3 py-4 text-muted">Nothing matches. Try one word, or a subject code.</p>}
      </div>
    </dialog>
  );
}
