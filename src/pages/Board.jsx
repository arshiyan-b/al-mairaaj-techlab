import React from "react";
import { useParams } from "react-router-dom";
import { findBoard } from "../lib/catalogue";
import { Subjects } from "../ui/Boards";
import { Crumbs, useTitle } from "../ui/bits";
import NotFound from "./NotFound";

export default function Board() {
  const board = findBoard(useParams().board);
  useTitle(board ? `${board.label} computing subjects` : "Page not found");
  if (!board) return <NotFound />;
  return (
    <div className="wrap pt-8">
      <Crumbs items={[["Boards", "/"], [board.label]]} />
      <h1 className="mt-6 text-5xl">{board.label}</h1>
      {board.name !== board.label && <p className="mt-2 text-lg text-muted">{board.name}</p>}
      {board.note && <p className="mt-2 text-muted">{board.note}</p>}
      <div className="mt-4 max-w-4xl"><Subjects board={board} big /></div>
    </div>
  );
}
