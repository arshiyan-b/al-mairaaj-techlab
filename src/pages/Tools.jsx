import React, { Suspense } from "react";
import { Link, Navigate, useLocation, useParams } from "react-router-dom";
import { findTool, toolsFor } from "../data/tools";
import { Crumbs, useBoard, useTitle } from "../ui/bits";
import { Loading } from "../ui/Layout";
import NotFound from "./NotFound";

export function Tools() {
  const board = useBoard(), { board: wanted } = useParams();
  useTitle(board ? `${board.label} tools` : "Tools");
  if (wanted && !board) return <NotFound />;
  return (
    <div className="wrap pt-10">
      {board && <Crumbs items={[[board.label, `/${board.id}`], ["Tools"]]} />}
      <h1 className={`text-6xl ${board ? "mt-6" : ""}`}>{board ? `Tools for ${board.label}` : "Tools"}</h1>
      <p className="mt-3 text-lg text-muted">Everything runs in your browser, with nothing to install.</p>
      <ul className="mt-10 grid gap-4 md:grid-cols-2">
        {toolsFor(board?.id).map(({ slug, to, title, blurb, Icon }) => (
          <li key={slug}>
            <Link to={to} className="card group flex h-full items-center gap-5 p-6 hover:border-board">
              <Icon className="h-8 w-8 flex-shrink-0 text-board" aria-hidden="true" />
              <span><span className="font-display text-xl font-bold">{title}</span><span className="block text-muted">{blurb}</span></span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Tool() {
  const params = useParams(), tool = findTool(params.tool), board = useBoard();
  const { key } = useLocation();
  useTitle(tool ? tool.title : "Page not found");
  if (!tool || (params.board && !board)) return <NotFound />;
  // A tool made for another board, or one with a page of its own
  if (board && tool.boards && !tool.boards.includes(board.id)) return <Navigate to={`/${board.id}/tools`} replace />;
  if (!tool.Component) return <Navigate to={tool.to} replace />;
  return (
    <div className="wrap pt-8">
      <Crumbs items={[...(board ? [[board.label, `/${board.id}`]] : []), ["Tools", board ? `/${board.id}/tools` : "/tools"], [tool.title]]} />
      <h1 className="mt-6 text-5xl">{tool.title}</h1>
      <p className="mb-8 mt-2 text-muted">{tool.blurb}</p>
      <Suspense fallback={<Loading />}><tool.Component key={key} /></Suspense>
    </div>
  );
}
