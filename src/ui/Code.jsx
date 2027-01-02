import React from "react";
import { highlight } from "../lib/highlight";

export const Tokens = ({ line }) => line.map(([cls, text], i) => <span key={i} className={cls}>{text}</span>);

/** Coloured code that can't be edited. `active` is a line number to mark. */
export default function Code({ code, lang, numbers = false, active, className = "" }) {
  return (
    <pre tabIndex={0} className={`overflow-x-auto font-mono text-[0.875rem] leading-6 text-[#eff1ff] ${className}`}>
      <code className="block w-max min-w-full">
        {highlight(code, lang).map((line, i) => (
          <span key={i} className={`flex min-h-[1.5rem] rounded pr-3 ${active === i + 1 ? "bg-marigold/20" : ""}`}>
            {numbers && <span aria-hidden="true" className={`w-9 flex-shrink-0 select-none pr-3 text-right ${active === i + 1 ? "font-bold text-marigold" : "text-haze/50"}`}>{i + 1}</span>}
            <span><Tokens line={line} />{"\n"}</span>
          </span>
        ))}
      </code>
    </pre>
  );
}
