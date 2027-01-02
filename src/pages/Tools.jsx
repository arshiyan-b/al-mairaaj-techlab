import React, { Suspense } from "react";
import { Link, Navigate, useLocation, useParams } from "react-router-dom";
import { TOOLS, findTool } from "../data/tools";
import { Crumbs, useTitle } from "../ui/bits";
import { Loading } from "../ui/Layout";
import NotFound from "./NotFound";

export function Tools() {
  useTitle("Tools");
  return (
    <div className="wrap pt-12">
      <h1 className="text-6xl">Tools</h1>
      <p className="mt-3 text-lg text-muted">Everything runs in your browser, with nothing to install.</p>
      <ul className="mt-10 grid gap-4 md:grid-cols-2">
        {TOOLS.map(({ slug, to, title, blurb, Icon }) => (
          <li key={slug}>
            <Link to={to} className="card group flex h-full items-center gap-5 p-6 hover:border-sea">
              <Icon className="h-8 w-8 flex-shrink-0 text-sea" aria-hidden="true" />
              <span><span className="font-display text-xl font-bold">{title}</span><span className="block text-muted">{blurb}</span></span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Tool() {
  const tool = findTool(useParams().tool);
  const { key } = useLocation();
  useTitle(tool ? tool.title : "Page not found");
  if (!tool) return <NotFound />;
  if (!tool.Component) return <Navigate to={tool.to} replace />;
  return (
    <div className="wrap pt-8">
      <Crumbs items={[["Tools", "/tools"], [tool.title]]} />
      <h1 className="mt-6 text-5xl">{tool.title}</h1>
      <p className="mb-8 mt-2 text-muted">{tool.blurb}</p>
      <Suspense fallback={<Loading />}><tool.Component key={key} /></Suspense>
    </div>
  );
}
