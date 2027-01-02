import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, FileText, SquareTerminal } from "lucide-react";
import { COURSE, PLAYGROUND, PearsonNav } from "./shared";
import { PASS, rememberCourse, useProgress } from "../../lib/progress";
import { Bar, useTitle } from "../../ui/bits";
import Scene from "../../ui/Scene";
import { SceneCard } from "../../ui/Cards";
import { scenesFor } from "../../lib/scenes";
import { EXAMPLES, findExample } from "../../data/pearsonExamples";
import { PAPERS } from "../../data/pearsonPapers";
import { COMMANDS } from "../../data/pearsonCommands";

const ABOUT = {
  1: "Plan a solution, then follow, correct and compare algorithms.",
  2: "Write programs with selection, loops, arrays and subprograms.",
  3: "How numbers, text, images and sound become binary.",
  4: "What is inside a computer, and the software that runs it.",
  5: "How devices connect, and how networks stay secure.",
  6: "What new technology means for people and the environment.",
};
const SCENES = scenesFor(COURSE.topics.map((t) => t.title));
const START = ["bubble", "prime", "hunt-average"];

export default function Hub() {
  const { scores } = useProgress();
  useTitle("Pearson IGCSE Computer Science 4CP0");
  useEffect(() => rememberCourse(COURSE.path), []);
  const passed = (list) => list.filter((l) => scores[l] >= PASS).length;
  const done = passed(COURSE.lessons);
  return (
    <div className="b-pearson">
      <PearsonNav />
      <div className="relative border-b border-line bg-board/15">
        <div className="wrap grid gap-10 pb-12 pt-10 lg:grid-cols-[1fr_23rem] lg:pt-14">
          <div>
            <h1 className="text-5xl sm:text-6xl">Pearson IGCSE Computer Science <span className="text-board">4CP0</span></h1>
            <p className="mt-5 max-w-2xl text-xl text-muted">Two papers, six topics and one pseudocode. Learn a topic, then practise in the same commands that the exam uses.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to={PLAYGROUND} className="btn-solid"><SquareTerminal className="h-5 w-5" aria-hidden="true" /> Open the playground</Link>
              <a href="#topics" className="btn-line">See the topics</a>
            </div>
          </div>
          <div className="card self-end p-6">
            <p className="font-display text-xl font-bold">{done} of {COURSE.lessons.length} lessons passed</p>
            <div className="mt-3"><Bar done={done} of={COURSE.lessons.length} label={`${done} of ${COURSE.lessons.length} passed`} /></div>
            <p className="mt-3 text-[0.9375rem] text-muted">Score {PASS}% in a lesson's quiz to pass it. Your scores stay in this browser.</p>
            <Link to={`${COURSE.path}/practise`} className="link mt-3 inline-block">Try 10 mixed questions</Link>
          </div>
        </div>
      </div>

      <section className="wrap grid gap-5 pt-12 lg:grid-cols-[1.1fr_1fr] lg:grid-rows-2">
        <div className="card lively flex flex-col overflow-hidden lg:row-span-2">
          <Scene name="trace" className="h-40 rounded-t-[inherit] sm:h-44" />
          <div className="p-6">
          <h2 className="text-3xl"><Link to={PLAYGROUND} className="whole">Pseudocode playground</Link></h2>
          <p className="mt-2 text-muted">Runs Pearson's commands, not Cambridge's. Step through a program line by line, or fill in its trace table and have it checked.</p>
          <p className="mt-5 text-sm text-muted">Start with one of {EXAMPLES.length} programs</p>
          <ul className="relative mt-2 flex flex-wrap gap-2">{START.map((id) => <li key={id}><Link to={`${PLAYGROUND}?example=${id}`} className="chip">{findExample(id).title}</Link></li>)}</ul>
          </div>
        </div>
        <SceneCard side to={`${COURSE.path}/command-set`} scene="commands" title="Command set" as="h2" text={`All ${COMMANDS.reduce((n, g) => n + g.items.length, 0)} forms on the sheet you get in the exam, explained and ready to run.`} />
        <SceneCard side to={`${COURSE.path}/past-papers`} scene="papers" title="Past papers" as="h2" text={`What ${PAPERS.length} papers asked about algorithms, from ${PAPERS.at(-1).series} to ${PAPERS[0].series}.`} />
      </section>

      <section id="topics" className="wrap pt-20">
        <h2 className="text-4xl">The six topics</h2>
        <p className="mt-2 text-lg text-muted">Both papers can ask about any of them.</p>
        <ol className="mt-7 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {COURSE.topics.map((t, i) => {
            const ok = passed(t.lessons);
            return (
              <li key={t.slug} className="card lively flex flex-col overflow-hidden">
                <Scene name={SCENES[i]} className="rounded-t-[inherit]" />
                <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start gap-4">
                  <span className="grid h-12 w-12 flex-shrink-0 place-items-center rounded-2xl bg-board/15 font-display text-2xl font-bold text-board">{t.number}</span>
                  <div><h3 className="pt-1 text-2xl"><Link to={`${COURSE.path}/${t.slug}`} className="whole">{t.title}</Link></h3><p className="mt-1.5 leading-snug text-muted">{ABOUT[t.number]}</p></div>
                </div>
                <ul className="mt-5 flex-1 border-t border-line pt-3">
                  {t.points.map((p) => (
                    <li key={p.number} className="flex gap-3 py-1"><span className="w-8 flex-shrink-0 font-mono text-[0.9375rem] leading-7 text-board">{p.number}</span><span className={p.lessons.length ? "" : "text-muted"}>{p.title}{!p.lessons.length && " (no lesson yet)"}</span></li>
                  ))}
                </ul>
                <Link to={`${COURSE.path}/${t.slug}`} className="mt-4 flex items-center gap-2 self-start font-semibold text-board hover:underline">
                  {ok > 0 && ok === t.lessons.length ? <><Check className="h-5 w-5" aria-hidden="true" /> All {ok} passed</> : <>{t.lessons.length} {t.lessons.length === 1 ? "lesson" : "lessons"}{ok > 0 && `, ${ok} passed`} <ArrowRight className="h-5 w-5" aria-hidden="true" /></>}
                </Link>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="wrap pt-20">
        <h2 className="text-4xl">The two papers</h2>
        <div className="mt-7 grid gap-5 md:grid-cols-2">
          <div className="card p-7"><h3 className="text-2xl">Paper 1: Principles of Computer Science</h3><p className="mt-2 text-muted">A written paper. Expect to trace, correct and complete pseudocode, and to draw a flowchart.</p>
            <p className="mt-4 font-semibold">2 hours, 80 marks, half of the IGCSE</p></div>
          <div className="card p-7"><h3 className="text-2xl">Paper 2: Application of Computational Thinking</h3><p className="mt-2 text-muted">A practical paper on a computer. You read pseudocode, then write programs in your school's language.</p>
            <p className="mt-4 font-semibold">3 hours, 80 marks, half of the IGCSE</p></div>
        </div>
        <p className="mt-5"><a href={COURSE.source} target="_blank" rel="noopener" className="link inline-flex items-center gap-2"><FileText className="h-4 w-4" aria-hidden="true" /> Pearson's guide to the course (PDF)</a></p>
      </section>
    </div>
  );
}
