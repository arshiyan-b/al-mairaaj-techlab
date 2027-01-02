import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { highlight } from "../lib/highlight";
import { Tokens } from "../ui/Code";

/** Code from a lesson link if there is one, otherwise what was last typed here. */
export function useDraft(key, state, fallback) {
  const store = `techlab-${key}`;
  const [value, setValue] = useState(() => {
    if (state !== undefined) return state;
    try { return localStorage.getItem(store) ?? fallback; } catch { return fallback; }
  });
  useEffect(() => { try { localStorage.setItem(store, value); } catch { /* private window */ } }, [store, value]);
  return [value, setValue];
}

/** A code editor: a text box with coloured code drawn behind it.
    Tab indents; press Escape first to tab out. `activeLine` is marked and kept in view. */
export default function Editor({ value, onChange, onRun, label, lang, errorLine, activeLine, height = "24rem", bare = false }) {
  const gutter = useRef(null), paint = useRef(null), box = useRef(null), leaving = useRef(false);
  const lines = useMemo(() => highlight(value, lang), [value, lang]);
  const marked = errorLine || activeLine;
  const follow = () => { const t = box.current; gutter.current.scrollTop = t.scrollTop; paint.current.scrollTop = t.scrollTop; paint.current.scrollLeft = t.scrollLeft; };
  useEffect(() => {
    if (!marked) return;
    const t = box.current, y = (marked - 1) * 24;
    if (y < t.scrollTop || y > t.scrollTop + t.clientHeight - 60) t.scrollTop = Math.max(0, y - t.clientHeight / 2);
    follow();
  }, [marked]);
  useLayoutEffect(follow, [value]);
  const edit = (text, caret) => { onChange(text); requestAnimationFrame(() => box.current?.setSelectionRange(caret, caret)); };
  const onKeyDown = (e) => {
    const { selectionStart: a, selectionEnd: b } = e.target;
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); onRun?.(); return; }
    if (e.key === "Escape") { leaving.current = true; return; }
    if (e.key === "Tab" && !e.shiftKey && !leaving.current) { e.preventDefault(); edit(`${value.slice(0, a)}    ${value.slice(b)}`, a + 4); }
    if (e.key === "Enter" && !e.ctrlKey && !e.metaKey && !e.nativeEvent.isComposing) {
      const line = value.slice(value.lastIndexOf("\n", a - 1) + 1, a);
      const indent = line.match(/^[ \t]*/)[0] + (lang === "pearson" && /\b(THEN|DO|ELSE|TIMES|REPEAT|BEGIN (PROCEDURE|FUNCTION))\s*$/.test(line) && !/\bEND REPEAT\s*$/.test(line) ? "    " : "");
      if (indent) { e.preventDefault(); edit(`${value.slice(0, a)}\n${indent}${value.slice(b)}`, a + 1 + indent.length); }
    }
    leaving.current = false;
  };
  const text = "whitespace-pre font-mono text-base leading-6 sm:text-[0.9375rem] sm:leading-6";
  return (
    <div className={`flex overflow-hidden bg-abyss text-[#eff1ff] ${text} ${bare ? "" : "rounded-2xl border border-line"}`} style={{ height }}>
      <div ref={gutter} aria-hidden="true" className="select-none overflow-hidden py-4 pl-3 pr-2 text-right text-haze/60">
        {lines.map((_, i) => <div key={i} className={`h-6 min-w-[1.75rem] rounded px-1 ${errorLine === i + 1 ? "bg-coral font-bold text-abyss" : activeLine === i + 1 ? "bg-marigold font-bold text-abyss" : ""}`}>{i + 1}</div>)}
        <div className="h-16" />
      </div>
      <div className="relative min-w-0 flex-1">
        <div ref={paint} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden py-4 pr-4">
          <div className="w-max min-w-full">
            {lines.map((l, i) => <div key={i} className={`h-6 ${errorLine === i + 1 ? "bg-coral/20" : activeLine === i + 1 ? "bg-marigold/20" : ""}`}><Tokens line={l} /></div>)}
            <div className="h-16" />
          </div>
        </div>
        <textarea ref={box} value={value} aria-label={label} wrap="off" spellCheck="false" autoCapitalize="off" autoCorrect="off" autoComplete="off"
          onChange={(e) => onChange(e.target.value)} onKeyDown={onKeyDown} onScroll={follow}
          className={`absolute inset-0 h-full w-full resize-none bg-transparent py-4 pr-4 text-transparent caret-marigold outline-none selection:bg-[#9bb7ff]/30 selection:text-transparent [color-scheme:dark] focus-visible:outline-none ${text}`} />
      </div>
    </div>
  );
}

export function Inputs({ value, onChange }) {
  return (
    <label className="block">
      <span className="text-sm font-medium">Inputs, one on each line</span>
      <textarea value={value} onChange={(e) => onChange(e.target.value)} rows={4} spellCheck="false" className="field mt-1.5 resize-y py-2 font-mono text-base sm:text-sm" />
    </label>
  );
}

export function Output({ children, empty }) {
  return (
    <section aria-label="Output">
      <h2 className="text-sm font-medium">Output</h2>
      <pre role="status" tabIndex={0} className="mt-1.5 max-h-[22rem] min-h-[6rem] overflow-auto whitespace-pre-wrap rounded-2xl border border-line bg-card p-4 font-mono text-[0.9375rem] leading-6">{children || <span className="font-sans text-muted">{empty}</span>}</pre>
    </section>
  );
}

export const Mistake = ({ line, children }) => (
  <p role="alert" className="rounded-xl border-l-4 border-bad bg-mist px-4 py-3"><strong className="font-semibold text-bad">{line ? `Line ${line}. ` : ""}</strong>{children}</p>
);
export const toLines = (text) => (text === "" ? [] : text.replace(/\n$/, "").split("\n"));
