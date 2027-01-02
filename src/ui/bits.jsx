import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { findBoard } from "../lib/catalogue";

/** The exam board whose pages these are, or undefined on the home page and shared pages. */
export const useBoard = () => findBoard(useLocation().pathname.split("/")[1]);

export function useTitle(title) {
  useEffect(() => { document.title = title ? `${title} | Tech Lab` : "Tech Lab | Al Mairaaj"; }, [title]);
}

export function Crumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm text-muted">
        {items.map(([label, to], i) => (
          <li key={label} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />}
            {to ? <Link to={to} className="py-1 hover:text-ink hover:underline">{label}</Link> : <span aria-current="page" className="text-ink">{label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** A coloured bar that fills as quizzes are passed. */
export function Bar({ done, of, label }) {
  const box = useRef(null), [seen, setSeen] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); o.disconnect(); } });
    o.observe(box.current);
    return () => o.disconnect();
  }, []);
  return (
    <div ref={box} role="img" aria-label={label} className="h-2 overflow-hidden rounded-full bg-line">
      <div className="h-full rounded-full bg-marigold transition-[width] duration-1000 ease-out" style={{ width: `${of && seen ? (done / of) * 100 : 0}%` }} />
    </div>
  );
}
