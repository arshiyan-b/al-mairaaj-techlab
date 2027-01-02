import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Pause, Play } from "lucide-react";
import Code from "./Code";
import { replay, run } from "../lib/pearson";
import { PEARSON_HOME } from "../data/tools";

const PROGRAM = `SET Marks TO [62, 85, 47, 91]
SET Highest TO Marks[0]
FOR EACH Mark FROM Marks DO
    IF Mark > Highest THEN
        SET Highest TO Mark
    END IF
END FOREACH
SEND 'Highest: ' & Highest TO DISPLAY`;

/** A real program running one line at a time. */
export default function StepDemo() {
  const { steps } = useMemo(() => run(PROGRAM), []);
  const still = useRef(typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [at, setAt] = useState(still.current ? steps.length - 1 : 0), [going, setGoing] = useState(!still.current);
  useEffect(() => {
    if (!going) return undefined;
    const t = setTimeout(() => setAt((n) => (n + 1) % steps.length), at === steps.length - 1 ? 3200 : 950);
    return () => clearTimeout(t);
  }, [going, at, steps]);
  const { variables, output } = replay(steps, at);
  return (
    <figure className="b-pearson overflow-hidden rounded-3xl border border-line bg-abyss text-[#eff1ff] shadow-2xl shadow-black/30">
      <figcaption className="flex items-center gap-3 border-b border-white/10 bg-panel py-2 pl-5 pr-2">
        <span className="mr-auto font-semibold">Finding the highest mark</span>
        <button type="button" onClick={() => setGoing(!going)} aria-label={going ? "Pause the demo" : "Play the demo"} className="grid h-10 w-10 place-items-center rounded-full hover:bg-white/10">{going ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}</button>
      </figcaption>
      <Code code={PROGRAM} lang="pearson" numbers active={steps[at].line} className="px-2 py-4" />
      <div className="grid grid-cols-[1fr_1.2fr] border-t border-white/10">
        <div className="border-r border-white/10 p-5">
          <p className="text-sm text-haze">Variables</p>
          <dl className="mt-2 min-h-[4rem] font-mono text-[0.9375rem]">
            {variables.filter((v) => v.name !== "Marks").map((v) => <div key={v.key} className={`flex justify-between rounded px-2 leading-7 ${v.changed ? "bg-marigold text-abyss" : ""}`}><dt>{v.name}</dt><dd className="font-semibold">{v.value}</dd></div>)}
          </dl>
        </div>
        <div className="flex flex-col p-5">
          <p className="text-sm text-haze">Display</p>
          <p className="mt-2 font-mono text-[0.9375rem] leading-7">{output.join("\n")}<span aria-hidden="true" className="inline-block h-5 w-2.5 translate-y-1 bg-marigold" /></p>
          <Link to={`${PEARSON_HOME}/playground`} state={{ code: PROGRAM, inputs: [] }} className="mt-auto self-start pt-3 font-semibold text-marigold underline decoration-marigold/40 underline-offset-4 hover:decoration-marigold">Change this program</Link>
        </div>
      </div>
    </figure>
  );
}
