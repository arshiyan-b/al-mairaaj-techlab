import React from "react";
import { ChevronFirst, ChevronLast, ChevronLeft, ChevronRight } from "lucide-react";
import { replay } from "../lib/pearson";

/** Moves through a finished run one line at a time. The editor marks the line. */
export default function StepThrough({ steps, at, onMove, cut }) {
  const { variables, output } = replay(steps, at);
  const step = steps[at], end = steps.length - 1;
  const Move = ({ to, label, Icon }) => <button type="button" onClick={() => onMove(to)} disabled={to < 0 || to > end || to === at} aria-label={label} className="grid h-11 w-11 place-items-center rounded-full bg-mist hover:bg-line disabled:opacity-40"><Icon className="h-5 w-5" /></button>;
  return (
    <div className="p-5">
      <div className="flex items-center gap-2">
        <Move to={0} label="First step" Icon={ChevronFirst} /><Move to={at - 1} label="Previous step" Icon={ChevronLeft} />
        <button type="button" onClick={() => onMove(at + 1)} disabled={at === end} className="btn-solid flex-1">Next step <ChevronRight className="h-5 w-5" aria-hidden="true" /></button>
        <Move to={end} label="Last step" Icon={ChevronLast} />
      </div>
      <input type="range" min="0" max={end} value={at} onChange={(e) => onMove(Number(e.target.value))} aria-label="Step" className="mt-4 w-full accent-marigold" />
      <p role="status" className="mt-1 text-muted">Step {at + 1} of {steps.length}, line {step.line}{step.scope && ` in ${step.scope}`}</p>
      {cut && <p className="text-sm text-muted">Only the first {steps.length} steps are kept.</p>}
      <h3 className="mt-5 font-sans text-base font-semibold">Variables</h3>
      {variables.length ? (
        <dl className="mt-2 divide-y divide-line overflow-hidden rounded-xl border border-line font-mono text-[0.9375rem]">
          {variables.map((v) => (
            <div key={v.key} className={`grid grid-cols-[minmax(7rem,1fr)_2fr] gap-3 px-4 py-2 ${v.changed ? "bg-marigold/25" : ""}`}><dt>{v.name}{v.scope && <span className="block font-sans text-xs text-muted">in {v.scope}</span>}</dt><dd className="break-words font-semibold">{v.value}</dd></div>
          ))}
        </dl>
      ) : <p className="mt-1 text-muted">None yet.</p>}
      <h3 className="mt-5 font-sans text-base font-semibold">Display so far</h3>
      <pre className="mt-2 max-h-60 min-h-[3.5rem] overflow-auto whitespace-pre-wrap rounded-xl bg-mist px-4 py-3 font-mono text-[0.9375rem] leading-6">{output.join("\n")}</pre>
    </div>
  );
}
