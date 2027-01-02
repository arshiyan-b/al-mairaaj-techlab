import React, { useEffect, useRef, useState } from "react";

/** Output with a place to type in it, like a terminal. `asking` is the id of the input() that is waiting. */
export default function Console({ output, asking, onAnswer, empty, busy }) {
  const [typed, setTyped] = useState(""), box = useRef(null), field = useRef(null);
  useEffect(() => { box.current.scrollTop = box.current.scrollHeight; }, [output, asking]);
  useEffect(() => {
    setTyped("");
    if (!asking) return;
    field.current.focus({ preventScroll: true });
    // On a phone the console is below the editor, so bring it up when the program waits
    const { top, bottom } = field.current.getBoundingClientRect();
    if (top < 80 || bottom > (window.visualViewport?.height ?? window.innerHeight) - 16) field.current.scrollIntoView({ block: "center" });
  }, [asking]);
  // The last line is the prompt, so the answer is typed beside it
  const cut = output.lastIndexOf("\n") + 1, prompt = output.slice(cut);
  const submit = (e) => { e.preventDefault(); onAnswer(typed); };
  return (
    <section aria-label="Output">
      <h2 className="text-sm font-medium">Output</h2>
      <div ref={box} tabIndex={0} onClick={() => { if (asking && !window.getSelection().toString()) field.current.focus(); }}
        className={`mt-1.5 h-[26rem] overflow-auto rounded-2xl border bg-abyss p-4 font-mono text-base leading-6 text-[#eff1ff] sm:text-[0.9375rem] ${asking ? "cursor-text border-marigold" : "border-line"}`}>
        <div role="log" className="whitespace-pre-wrap break-words">{asking ? output.slice(0, cut) : output}{!output && !asking && <span className="font-sans text-haze">{busy ? "Running…" : empty}</span>}</div>
        {asking && (
          <form onSubmit={submit} className="flex flex-wrap items-baseline">
            <label htmlFor="console-input" className="max-w-full whitespace-pre-wrap break-words">{prompt || <span className="sr-only">Your program is waiting for input</span>}</label>
            <input id="console-input" ref={field} value={typed} onChange={(e) => setTyped(e.target.value)} autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck="false" enterKeyHint="send"
              className="min-w-[8rem] flex-1 bg-transparent font-mono text-marigold caret-marigold outline-none [color-scheme:dark] focus-visible:outline-none" />
            <button type="submit" className="ml-2 min-h-[36px] rounded-full bg-marigold px-4 font-sans text-sm font-semibold text-abyss">Enter</button>
          </form>
        )}
      </div>
    </section>
  );
}
