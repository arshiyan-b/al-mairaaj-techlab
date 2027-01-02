import React from "react";
import { Link } from "react-router-dom";
import { BOARDS, COURSES, fullName } from "../lib/catalogue";
import BoardCard from "../ui/Boards";
import { SceneCard, SimulatorCards, ToolCards } from "../ui/Cards";
import StepDemo from "../ui/StepDemo";
import { useProgress } from "../lib/progress";
import { useTitle } from "../ui/bits";
import { PEARSON_HOME, SIMULATORS, TOOLS } from "../data/tools";
import { EXAMPLES } from "../data/pearsonExamples";
import { PAPERS } from "../data/pearsonPapers";

const FOCUS = [
  { to: `${PEARSON_HOME}/playground`, scene: "trace", title: "Pseudocode playground", text: `Run programs written in Pearson's own pseudocode, one line at a time. There are ${EXAMPLES.length} to start from.` },
  { to: `${PEARSON_HOME}/command-set`, scene: "commands", title: "Command set", text: "Every command in the sheet you get with the paper, each with a program you can run." },
  { to: `${PEARSON_HOME}/past-papers`, scene: "papers", title: "Past papers guide", text: `What ${PAPERS.length} past papers asked about algorithms, and programs that practise the same skills.` },
];

export default function Home() {
  useTitle();
  const { last } = useProgress();
  const course = COURSES.find((c) => c.path === last);
  return (
    <>
      <section className="relative">
        <div className="wrap grid items-center gap-12 pb-16 pt-12 lg:grid-cols-[1.05fr_1fr] lg:pb-20 lg:pt-16">
          <div>
            <h1 className="text-[2.75rem] sm:text-6xl xl:text-7xl">Computer Science, set out by your exam board</h1>
            <p className="mt-5 max-w-xl text-xl leading-relaxed text-muted">Lessons, quizzes and tools that follow your syllabus point by point. Free to use, with no account.</p>
            <p className="mt-8 font-semibold">Which board are you with?</p>
            <ul className="mt-3 flex flex-wrap gap-3">
              {BOARDS.map((b) => (
                <li key={b.id} className={`b-${b.id}`}><Link to={`/${b.id}`} className="flex min-h-[56px] items-center rounded-2xl border-2 border-board px-6 font-display text-2xl font-bold text-board transition-colors hover:bg-board hover:text-page">{b.label}</Link></li>
              ))}
            </ul>
            {course && <p className="mt-6 text-muted">Last time you opened <Link to={course.path} className="link">{fullName(course)}</Link>.</p>}
          </div>
          <StepDemo />
        </div>
      </section>

      <section id="boards" className="wrap pt-10">
        <h2 className="text-4xl">Find your subject</h2>
        <div className="mt-7 grid gap-6 lg:grid-cols-3">{BOARDS.map((b) => <BoardCard key={b.id} board={b} />)}</div>
      </section>

      <section className="b-pearson wrap pt-24">
        <div className="overflow-hidden rounded-[2rem] border border-line bg-card">
          <div className="grid gap-x-12 gap-y-6 bg-board/15 p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div><h2 className="text-4xl sm:text-5xl">Pearson IGCSE Computer Science <span className="whitespace-nowrap text-board">4CP0</span></h2>
              <p className="mt-3 max-w-2xl text-lg text-muted">The first subject with its own set of exam tools.</p></div>
            <Link to={PEARSON_HOME} className="btn-solid">Open 4CP0</Link>
          </div>
          <ul className="grid gap-5 p-5 sm:p-7 md:grid-cols-3">
            {FOCUS.map(({ to, scene, title, text }) => <li key={to}><SceneCard to={to} scene={scene} title={title} text={text} as="h3" /></li>)}
          </ul>
        </div>
      </section>

      <section className="wrap pt-24">
        <h2 className="text-4xl">Tools</h2>
        <ToolCards tools={TOOLS} className="mt-7 flex flex-wrap justify-center gap-4 [&>li]:w-full sm:[&>li]:w-[calc(50%-0.5rem)] lg:[&>li]:w-[calc(25%-0.75rem)]" />
      </section>

      <section className="wrap pt-24">
        <h2 className="text-4xl">Simulators</h2>
        <p className="mt-3 text-lg text-muted">See hardware and algorithms at work. These open on the Al Mairaaj simulators site.</p>
        <SimulatorCards simulators={SIMULATORS} className="mt-7 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3" />
      </section>
    </>
  );
}
