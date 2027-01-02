import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import { PLAYGROUND, PearsonNav } from "./shared";
import { useTitle } from "../../ui/bits";
import { PAPERS, PAST_PAPERS_URL, paperName } from "../../data/pearsonPapers";
import { EXAMPLES } from "../../data/pearsonExamples";

export default function PastPapers() {
  useTitle("Pearson 4CP0 past papers guide");
  const [show, setShow] = useState(0);
  return (
    <div className="b-pearson">
      <PearsonNav />
      <div className="wrap pt-10">
        <h1 className="text-5xl sm:text-6xl">What past papers ask</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">The algorithm and programming questions from {PAPERS.length} papers, described in a line each. Under each paper are programs of our own that practise the same skills.</p>
        <p className="mt-6"><a href={PAST_PAPERS_URL} target="_blank" rel="noopener" className="btn-solid">Get the papers from Pearson <ExternalLink className="h-4 w-4" aria-label="opens in a new tab" /></a></p>
        <p className="mt-3 max-w-2xl text-[0.9375rem] text-muted">Papers sat in the past 12 months are open to teachers only.</p>
        <div role="group" aria-label="Show" className="mt-10 flex flex-wrap gap-2">
          {["Both papers", "Paper 1", "Paper 2"].map((label, n) => <button key={label} type="button" aria-pressed={show === n} onClick={() => setShow(n)} className={`chip ${show === n ? "border-board bg-board/15" : ""}`}>{label}</button>)}
        </div>
        <ol className="mt-6 space-y-5">
          {PAPERS.filter((p) => !show || p.paper === show).map((p) => (
            <li key={p.id} id={p.id} className="card grid gap-6 p-7 lg:grid-cols-[13rem_1fr_19rem]">
              <h2 className="text-2xl">{p.series}<span className="block text-board">Paper {p.paper}</span></h2>
              <ul className="divide-y divide-line">
                {p.asked.map(([q, marks, what]) => (
                  <li key={q} className="grid grid-cols-[1fr_auto] gap-x-5 py-3 first:pt-0 sm:grid-cols-[8rem_1fr_auto]"><span className="font-semibold">Question {q}</span><span className="order-last col-span-2 sm:order-none sm:col-span-1">{what}</span><span className="text-muted">{marks} {marks === 1 ? "mark" : "marks"}</span></li>
                ))}
              </ul>
              <div>
                <h3 className="font-sans text-base font-semibold">Practise the same skills</h3>
                <ul className="mt-2">{EXAMPLES.filter((e) => e.like.includes(p.id)).map((e) => <li key={e.id}><Link to={`${PLAYGROUND}?example=${e.id}`} aria-label={`${e.title}, for ${paperName(p)}`} className="link inline-block py-1">{e.title}</Link></li>)}</ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
