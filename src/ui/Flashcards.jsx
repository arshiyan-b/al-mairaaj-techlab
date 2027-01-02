import React, { useState } from "react";

export default function Flashcards({ terms }) {
  const [at, setAt] = useState(0), [open, setOpen] = useState(false);
  const card = terms[at];
  const move = (by) => { setAt((at + by + terms.length) % terms.length); setOpen(false); };
  return (
    <div className="max-w-[44rem]">
      <p className="text-sm text-muted">Card {at + 1} of {terms.length}</p>
      <button key={at} type="button" onClick={() => setOpen(!open)} className="flip mt-2 block w-full text-center">
        <span className={`flip-in min-h-[15rem] ${open ? "turned" : ""}`}>
          <span aria-hidden={open} className="card flex flex-col items-center justify-center gap-4 p-8"><span className="font-display text-3xl font-bold">{card.term}</span><span className="text-muted">Say what it means, then press to check</span></span>
          <span aria-hidden={!open} className="card flex flex-col items-center justify-center gap-4 border-board p-8"><span className="font-display text-xl font-bold text-board">{card.term}</span><span className="max-w-md text-lg">{card.meaning}</span></span>
        </span>
      </button>
      <p role="status" className="sr-only">{open ? card.meaning : ""}</p>
      <div className="mt-4 flex gap-3">
        <button type="button" onClick={() => move(-1)} className="btn-line flex-1">Previous card</button>
        <button type="button" onClick={() => move(1)} className="btn-solid flex-1">Next card</button>
      </div>
    </div>
  );
}
