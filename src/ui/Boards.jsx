import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { byClass } from "../lib/catalogue";

/** One exam board and its subjects, in the board's colour. */
export default function BoardCard({ board }) {
  return (
    <section aria-labelledby={`board-${board.id}`} className={`card b-${board.id} flex flex-col overflow-hidden`}>
      <div className="bg-board/15 px-6 pb-5 pt-6">
        <h3 id={`board-${board.id}`} className="text-4xl text-board"><Link to={`/${board.id}`} className="hover:underline">{board.label}</Link></h3>
        <p className="mt-1 text-muted">{board.name}</p>
      </div>
      <div className="flex-1 px-6 pb-4">
        {byClass(board).map((group) => (
          <div key={group.name} className="mt-5">
            <h4 className="text-sm font-medium text-muted">{group.name}</h4>
            <ul>
              {group.courses.map((c) => (
                <li key={c.slug}>
                  <Link to={c.path} className="-mx-3 flex min-h-[48px] items-center justify-between gap-3 rounded-xl px-3 py-1.5 font-semibold leading-snug hover:bg-mist">
                    <span>{c.short || c.title}{c.classNote && <span className="block text-sm font-normal text-muted">{c.classNote}</span>}</span>
                    <span className="flex-shrink-0 font-mono text-sm text-board">{c.codes.join(" ")}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <Link to={`/${board.id}`} className="flex min-h-[52px] items-center justify-between border-t border-line px-6 font-semibold hover:bg-mist">Open the {board.label} page <ArrowRight className="h-5 w-5 text-board" aria-hidden="true" /></Link>
    </section>
  );
}
