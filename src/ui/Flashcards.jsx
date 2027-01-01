import React, { useState } from "react";

export default function Flashcards({ terms }) {
  const [at, setAt] = useState(0), [open, setOpen] = useState(false);
  const card = terms[at];
  const move = (by) => { setAt((at + by + terms.length) % terms.length); setOpen(false); };
  return (
    <div className="max-w-[44rem]">
      <p className="text-sm text-muted">Card {at + 1} of {terms.length}</p>
      <button type="button" onClick={() => setOpen(!open)} aria-live="polite" className="mt-2 flex min-h-[15rem] w-full flex-col items-center justify-center gap-4 rounded-2xl bg-mist p-8 text-center">
        <span className="text-2xl font-semibold">{card.term}</span>
        {open ? <span className="max-w-md text-lg">{card.meaning}</span> : <span className="text-muted">Say what it means, then press to check</span>}
      </button>
      <div className="mt-4 flex gap-3">
        <button type="button" onClick={() => move(-1)} className="btn-line flex-1">Previous card</button>
        <button type="button" onClick={() => move(1)} className="btn-solid flex-1">Next card</button>
      </div>
    </div>
  );
}
