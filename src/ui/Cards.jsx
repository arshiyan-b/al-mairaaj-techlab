import React from "react";
import { Link } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import Scene from "./Scene";

/** A card that is one link, with a moving picture of what it opens.
    `side` keeps the picture beside the words. On phones it also is when `compact`, to keep lists short. */
export function SceneCard({ to, scene, title, text, compact, side, as: Title = "span" }) {
  if (side) return (
    <Link to={to} className="card lively group flex h-full overflow-hidden">
      <Scene name={scene} className="w-32 flex-shrink-0 rounded-l-[inherit] sm:w-56" />
      <span className="block flex-1 self-center p-5 sm:p-6"><Title className="block font-display text-2xl font-bold leading-tight">{title}</Title><span className="mt-1.5 block leading-snug text-muted">{text}</span></span>
    </Link>
  );
  return (
    <Link to={to} className={`card lively group flex h-full overflow-hidden ${compact ? "flex-row items-stretch sm:flex-col" : "flex-col"}`}>
      <Scene name={scene} className={`rounded-t-[inherit] ${compact ? "w-32 flex-shrink-0 rounded-bl-[inherit] rounded-tr-none sm:w-full sm:rounded-bl-none sm:rounded-tr-[inherit]" : ""}`} />
      <span className={`block flex-1 ${compact ? "self-center p-4 sm:self-auto sm:p-5" : "p-6"}`}>
        <Title className="block font-display text-xl font-bold leading-tight">{title}</Title>
        {text && <span className="mt-1.5 block leading-snug text-muted">{text}</span>}
      </span>
    </Link>
  );
}

export const ToolCards = ({ tools, className }) => (
  <ul className={className}>{tools.map((t) => <li key={t.slug}><SceneCard compact to={t.to} scene={t.scene} title={t.title} text={t.blurb} /></li>)}</ul>
);

export const SimulatorCards = ({ simulators, className }) => (
  <ul className={className}>
    {simulators.map((s, i) => (
      <li key={s.slug}><a href={s.url} target="_blank" rel="noopener" className="card lively group block h-full overflow-hidden">
        <span className="drift block aspect-video bg-mist"><img src={s.thumb} alt="" width="960" height="540" loading="lazy" style={{ animationDelay: `${i * -5}s` }} className="h-full w-full object-cover" /></span>
        <span className="block px-4 py-3.5 sm:px-5"><span className="flex items-center gap-2 font-display text-lg font-bold leading-tight sm:text-xl">{s.title} <ExternalLink className="h-4 w-4 flex-shrink-0" aria-label="opens in a new tab" /></span>
          <span className="mt-1 hidden leading-snug text-muted sm:block">{s.blurb}</span></span>
      </a></li>
    ))}
  </ul>
);
