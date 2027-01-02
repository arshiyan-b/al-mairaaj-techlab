import React, { useState } from "react";
import { Check, X } from "lucide-react";
import { Inline } from "./Prose";
import { Bar } from "./bits";

export const shuffle = (list) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
const deal = (questions) => shuffle(questions).map((q) => ({ ...q, options: shuffle(q.options) }));

/** One question at a time, with the reason after each answer. */
export default function Quiz({ questions, onFinish }) {
  const [deck, setDeck] = useState(() => deal(questions));
  const [at, setAt] = useState(0), [picked, setPicked] = useState(null), [marks, setMarks] = useState([]);
  const q = deck[at];

  const pick = (o) => { if (picked) return; setPicked(o); setMarks([...marks, o.right]); };
  const next = () => {
    if (at + 1 === deck.length) onFinish?.(Math.round((marks.filter(Boolean).length / deck.length) * 100), deck.map((d, i) => ({ lesson: d.lesson, right: marks[i] })));
    setAt(at + 1); setPicked(null);
  };
  const again = () => { setDeck(deal(questions)); setAt(0); setPicked(null); setMarks([]); };

  if (!q) {
    const right = marks.filter(Boolean).length, missed = deck.filter((_, i) => !marks[i]);
    return (
      <div className="max-w-[44rem]" role="status">
        <h2 className="text-3xl">You got {right} out of {deck.length}</h2>
        {missed.length > 0 && <>
          <p className="mt-4">Look at {missed.length === 1 ? "this one" : "these"} again:</p>
          <ul className="mt-2 divide-y divide-line border-y border-line">
            {missed.map((m) => <li key={m.id} className="py-3"><p className="font-medium"><Inline text={m.question} /></p><p className="text-muted"><Inline text={m.options.find((o) => o.right).text} /></p></li>)}
          </ul>
        </>}
        <button type="button" onClick={again} className="btn-solid mt-6">Try the quiz again</button>
      </div>
    );
  }
  return (
    <div className="max-w-[44rem]">
      <p className="text-sm text-muted">Question {at + 1} of {deck.length}</p>
      <div className="mt-2"><Bar done={at + (picked ? 1 : 0)} of={deck.length} label={`${at + (picked ? 1 : 0)} of ${deck.length} answered`} /></div>
      <h2 className="mt-5 text-2xl sm:text-3xl"><Inline text={q.question} /></h2>
      <ul key={q.id} className="deal mt-5 space-y-2.5">
        {q.options.map((o, i) => {
          const shown = picked && (o.right || o === picked);
          return (
            <li key={o.text} style={{ "--i": i }}>
              <button type="button" onClick={() => pick(o)} aria-disabled={!!picked}
                className={`flex min-h-[52px] w-full items-center gap-3 rounded-2xl border-2 bg-card px-5 py-2.5 text-left transition-colors ${shown ? (o.right ? "right border-good bg-good/10" : "wrong border-bad") : `border-line ${picked ? "opacity-60" : "hover:border-sea"}`}`}>
                <span className="flex-1"><Inline text={o.text} /></span>
                {shown && (o.right ? <Check className="h-5 w-5 text-good" aria-label="Correct answer" /> : <X className="h-5 w-5 text-bad" aria-label="Your answer, which is wrong" />)}
              </button>
            </li>
          );
        })}
      </ul>
      <div aria-live="polite">
        {picked && (
          <div className="mt-5">
            <p><strong className="font-semibold">{picked.right ? "Right." : "Not quite."}</strong> <Inline text={q.why} /></p>
            <button type="button" autoFocus onClick={next} className="btn-solid mt-4">{at + 1 === deck.length ? "See your score" : "Next question"}</button>
          </div>
        )}
      </div>
    </div>
  );
}
