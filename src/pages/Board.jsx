import React from "react";
import { Link, useParams } from "react-router-dom";
import { byClass, findBoard } from "../lib/catalogue";
import { Crumbs, useTitle } from "../ui/bits";
import NotFound from "./NotFound";

export default function Board() {
  const board = findBoard(useParams().board);
  useTitle(board ? `${board.label} computing subjects` : "Page not found");
  if (!board) return <NotFound />;
  return (
    <div className={`b-${board.id}`}>
      <div className="border-b border-line bg-board/15">
        <div className="wrap pb-12 pt-7">
          <Crumbs items={[["Home", "/"], [board.label]]} />
          <h1 className="mt-7 text-6xl text-board sm:text-7xl">{board.label}</h1>
          <p className="mt-3 text-xl">{board.name}</p>
          {board.note && <p className="mt-1 text-muted">{board.note}</p>}
        </div>
      </div>
      {byClass(board).map((group) => (
        <section key={group.name} className="wrap pt-12">
          <h2 className="text-3xl">{group.name}</h2>
          <ul className="mt-5 grid gap-5 md:grid-cols-2">
            {group.courses.map((c) => (
              <li key={c.slug}>
                <Link to={c.path} className="card group flex h-full flex-col p-7 hover:border-board">
                  <span className="flex items-start justify-between gap-4">
                    <span className="font-display text-2xl font-bold leading-tight group-hover:underline">{c.title}</span>
                    {c.codes.length > 0 && <span className="flex-shrink-0 rounded-lg bg-board/15 px-2.5 py-1 font-mono font-semibold text-board">{c.codes.join(" ")}</span>}
                  </span>
                  {c.classNote && <span className="mt-1 text-muted">{c.classNote}</span>}
                  <span className="mt-4 text-muted">{c.papers.map((p) => p.title.split(":")[0]).join(", ")}</span>
                  <span className="mt-1 text-muted">{c.topics.length} {board.topicWord.toLowerCase()}s, {c.lessons.length} lessons</span>
                  {c.dialect && <span className="mt-4 font-semibold text-board">With its own pseudocode playground</span>}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
