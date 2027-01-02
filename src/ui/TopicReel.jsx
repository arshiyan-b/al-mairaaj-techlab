import React, { useEffect, useState } from "react";
import Scene from "./Scene";
import { useMoving } from "../lib/motion";
import { scenesFor } from "../lib/scenes";

/** Goes through a list of topics, showing each one's picture and title.
    Screen readers skip it, because the topics are listed elsewhere on the page. */
export default function TopicReel({ topics, label, className = "", picture = "" }) {
  const [at, setAt] = useState(0), moving = useMoving();
  useEffect(() => {
    if (!moving) return undefined;
    const t = setInterval(() => { if (!document.hidden) setAt((n) => (n + 1) % topics.length); }, 5200);
    return () => clearInterval(t);
  }, [moving, topics.length]);
  const topic = topics[at], [scene] = scenesFor([topic.title]);
  return (
    <div aria-hidden="true" className={`flex items-center ${className}`}>
      <Scene key={scene} name={scene} className={`deal-one flex-shrink-0 ${picture}`} />
      <span className="min-w-0 flex-1 overflow-hidden">
        {label && <span className="block text-sm text-muted">{label} {topic.number}</span>}
        <span key={at} className="roll line-clamp-2 font-semibold leading-snug text-board">{topic.title}</span>
      </span>
    </div>
  );
}
