import React, { useEffect, useRef, useState } from "react";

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

/** A text box with line numbers. Tab indents; press Escape first to tab out. */
export default function Editor({ value, onChange, onRun, label, errorLine, height = "24rem" }) {
  const gutter = useRef(null), box = useRef(null), leaving = useRef(false);
  const lines = value.split("\n").length;
  useEffect(() => {
    if (errorLine) box.current.scrollTop = Math.max(0, (errorLine - 4) * 24);
  }, [errorLine]);
  const edit = (text, caret) => { onChange(text); requestAnimationFrame(() => box.current?.setSelectionRange(caret, caret)); };
  const onKeyDown = (e) => {
    const { selectionStart: a, selectionEnd: b } = e.target;
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); onRun?.(); return; }
    if (e.key === "Escape") { leaving.current = true; return; }
    if (e.key === "Tab" && !e.shiftKey && !leaving.current) { e.preventDefault(); edit(`${value.slice(0, a)}    ${value.slice(b)}`, a + 4); }
    if (e.key === "Enter" && !e.ctrlKey && !e.metaKey && !e.nativeEvent.isComposing) {
      const indent = value.slice(value.lastIndexOf("\n", a - 1) + 1, a).match(/^[ \t]*/)[0];
      if (indent) { e.preventDefault(); edit(`${value.slice(0, a)}\n${indent}${value.slice(b)}`, a + 1 + indent.length); }
    }
    leaving.current = false;
  };
  return (
    <div className="flex overflow-hidden rounded-2xl border border-white/15 bg-abyss font-mono text-base leading-6 text-[#eaf3f1] sm:text-sm sm:leading-6" style={{ height }}>
      <div ref={gutter} aria-hidden="true" className="select-none overflow-hidden py-4 pl-3 pr-2 text-right text-haze/60">
        {Array.from({ length: lines }, (_, i) => <div key={i} className={`h-6 rounded px-1 ${errorLine === i + 1 ? "bg-coral font-bold text-abyss" : ""}`}>{i + 1}</div>)}
        <div className="h-8" />
      </div>
      <textarea ref={box} value={value} aria-label={label} wrap="off" spellCheck="false" autoCapitalize="off" autoCorrect="off" autoComplete="off"
        onChange={(e) => onChange(e.target.value)} onKeyDown={onKeyDown} onScroll={(e) => { gutter.current.scrollTop = e.target.scrollTop; }}
        className="min-w-0 flex-1 resize-none bg-transparent py-4 pr-4 caret-marigold outline-none [color-scheme:dark] focus-visible:outline-none" />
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
      <pre role="status" tabIndex={0} className="mt-1.5 max-h-[22rem] min-h-[6rem] overflow-auto whitespace-pre-wrap rounded-2xl border border-line bg-mist p-4 font-mono text-sm leading-6">{children || <span className="font-sans text-muted">{empty}</span>}</pre>
    </section>
  );
}

export const Mistake = ({ line, children }) => (
  <p role="alert" className="rounded-xl border-l-4 border-bad bg-mist px-4 py-3"><strong className="font-semibold text-bad">{line ? `Line ${line}. ` : ""}</strong>{children}</p>
);
export const toLines = (text) => (text === "" ? [] : text.replace(/\n$/, "").split("\n"));
