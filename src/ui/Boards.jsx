import React from "react";
import { Link } from "react-router-dom";
import { byClass } from "../lib/catalogue";

/** A board's subjects, grouped by class, with each subject's code. */
export function Subjects({ board, big = false }) {
  return byClass(board).map((group) => (
    <section key={group.name} className="mt-6">
      <h3 className="text-sm font-medium text-muted">{group.name}</h3>
      <ul className="mt-1 border-t border-ink/15">
        {group.courses.map((c) => (
          <li key={c.slug} className="border-b border-ink/15">
            <Link to={c.path} className={`group -mx-2 flex items-baseline justify-between gap-4 rounded-lg px-2 hover:bg-ink/5 ${big ? "py-5" : "py-3.5"}`}>
              <span>
                <span className={`font-medium group-hover:text-sea ${big ? "text-xl" : ""}`}>{big ? c.title : c.short || c.title}</span>
                {c.classNote && <span className="block text-sm text-muted">{c.classNote}</span>}
                {big && <span className="block text-sm text-muted">{c.exams}</span>}
              </span>
              {c.codes.length > 0 && <span className={`flex-shrink-0 font-mono font-semibold text-sea ${big ? "text-lg" : "text-sm"}`}>{c.codes.join(" ")}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  ));
}
