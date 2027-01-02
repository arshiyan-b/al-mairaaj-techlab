import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { byClass, findBoard } from "../lib/catalogue";
import { Bar, useTitle } from "../ui/bits";
import TopicReel from "../ui/TopicReel";
import { SceneCard, SimulatorCards, ToolCards } from "../ui/Cards";
import { PASS, useProgress } from "../lib/progress";
import { PEARSON_HOME, SIMULATORS, toolsFor } from "../data/tools";
import { PAPERS } from "../data/pearsonPapers";
import { EXAMPLES } from "../data/pearsonExamples";
import NotFound from "./NotFound";

// Extra pages that only some boards have
const PRACTICE = {
  pearson: {
    title: "Exam practice for IGCSE Computer Science",
    items: [
      { to: `${PEARSON_HOME}/playground`, scene: "trace", title: "Pseudocode playground", text: `Run Pearson's pseudocode, step through it, and check your own trace tables. ${EXAMPLES.length} programs to start from.` },
      { to: `${PEARSON_HOME}/command-set`, scene: "commands", title: "Command set", text: "Every command on the sheet you get in the exam, with a program to run for each." },
      { to: `${PEARSON_HOME}/past-papers`, scene: "papers", title: "Past papers guide", text: `What ${PAPERS.length} papers asked about algorithms, and programs for the same skills.` },
    ],
  },
};
const INTRO = {
  caie: "Everything here follows Cambridge syllabuses: your subjects, their chapters, and tools that use Cambridge pseudocode.",
  akueb: "Everything here follows AKUEB syllabuses: your subjects grade by grade, their topics, and the tools that go with them.",
  pearson: "Everything here is for Pearson Edexcel: your subjects, their topics, exam practice and tools.",
};

function Subject({ course, done }) {
  return (
    <li className="card lively flex flex-col overflow-hidden">
      <TopicReel topics={course.topics} label={course.topicWord} className="gap-4 bg-board/10 pr-5" picture="w-36 !bg-transparent sm:w-52" />
      <div className="flex flex-1 flex-col p-6 sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-2xl"><Link to={course.path} className="whole">{course.title}</Link></h3>
        {course.codes.length > 0 && <span className="flex flex-shrink-0 flex-col gap-1 font-mono font-semibold text-board">{course.codes.map((c) => <span key={c} className="rounded-lg bg-board/15 px-2.5 py-0.5">{c}</span>)}</span>}
      </div>
      {course.classNote && <p className="mt-1 text-muted">{course.classNote}</p>}
      <ul className="mt-3 flex-1 divide-y divide-line border-b border-line">
        {course.papers.map((p) => <li key={p.title} className="py-2.5"><span className="font-medium">{p.title}</span><span className="block text-[0.9375rem] text-muted">{p.topics.length} {course.topicWord.toLowerCase()}{p.topics.length === 1 ? "" : "s"}{p.facts[0] && `, ${p.facts[0]}`}</span></li>)}
      </ul>
      <p className="mt-4 text-[0.9375rem] text-muted">{done} of {course.lessons.length} lessons passed</p>
      <div className="mt-2"><Bar done={done} of={course.lessons.length} label={`${done} of ${course.lessons.length} lessons passed`} /></div>
      <div className="relative mt-5 flex flex-wrap gap-3 self-start"><Link to={course.path} className="btn-solid" aria-label={`Open ${course.class} ${course.title}`}>Open <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link><Link to={`${course.path}/practise`} className="btn-line" aria-label={`Practise ${course.class} ${course.title}`}>Practise</Link></div>
      </div>
    </li>
  );
}

/** Every topic on the board, one subject at a time. */
function Topics({ board }) {
  const [slug, setSlug] = useState(board.courses[0].slug);
  const course = board.courses.find((c) => c.slug === slug) || board.courses[0];
  return (
    <section id="topics" className="wrap scroll-mt-20 pt-20">
      <h2 className="text-4xl">Every {board.topicWord.toLowerCase()}</h2>
      <div role="group" aria-label="Subject" className="mt-5 flex flex-wrap gap-2">
        {board.courses.map((c) => <button key={c.slug} type="button" aria-pressed={c === course} onClick={() => setSlug(c.slug)} className={`chip ${c === course ? "border-board !bg-board/25" : ""}`}>{c.class} {c.short || c.title}</button>)}
      </div>
      <div key={course.slug} className="card mt-5 divide-y divide-line px-6 sm:px-8">
        {course.papers.map((p) => (
          <div key={p.title} className="grid gap-x-10 gap-y-3 py-7 lg:grid-cols-[17rem_1fr]">
            <h3 className="text-xl">{p.title}</h3>
            <ul className="deal grid content-start gap-x-8 sm:grid-cols-2">
              {p.topics.map((t, i) => (
                <li key={t.slug} style={{ "--i": i }}><Link to={`${course.path}/${t.slug}`} className="-mx-3 flex min-h-[44px] items-baseline gap-3 rounded-xl px-3 py-2 hover:bg-mist">
                  <span className="w-7 flex-shrink-0 font-mono font-semibold text-board">{t.number}</span><span className={t.lessons.length ? "font-medium" : "text-muted"}>{t.title}{!t.lessons.length && " (no lessons yet)"}</span>
                </Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Board() {
  const board = findBoard(useParams().board);
  const { scores } = useProgress();
  useTitle(board ? `${board.label} computing subjects` : "Page not found");
  if (!board) return <NotFound />;
  const practice = PRACTICE[board.id];
  const jumps = [["Subjects", "subjects"], practice && ["Exam practice", "practice"], [`Every ${board.topicWord.toLowerCase()}`, "topics"], ["Tools", "tools"], ["Simulators", "simulators"]].filter(Boolean);
  return (
    <div>
      <div className="wrap pb-6 pt-14 sm:pt-20">
        <h1 className="text-7xl text-board sm:text-8xl">{board.label}</h1>
        <p className="mt-5 max-w-2xl text-xl leading-relaxed">{INTRO[board.id]}</p>
        {board.note && <p className="mt-2 text-muted">{board.note}</p>}
        <nav aria-label="On this page" className="mt-8 flex flex-wrap gap-2">{jumps.map(([label, id]) => <a key={id} href={`#${id}`} className="chip">{label}</a>)}</nav>
      </div>

      <div id="subjects" className="scroll-mt-20">
        {byClass(board).map((group) => (
          <section key={group.name} className="wrap pt-10">
            <h2 className="text-4xl">{group.name}</h2>
            <ul className="mt-5 grid gap-5 md:grid-cols-2">{group.courses.map((c) => <Subject key={c.slug} course={c} done={c.lessons.filter((l) => scores[l] >= PASS).length} />)}</ul>
          </section>
        ))}
      </div>

      {practice && (
        <section id="practice" className="wrap scroll-mt-20 pt-20">
          <h2 className="text-4xl">{practice.title}</h2>
          <ul className="mt-6 grid gap-5 md:grid-cols-3">
            {practice.items.map(({ to, scene, title, text }) => <li key={to}><SceneCard to={to} scene={scene} title={title} text={text} as="h3" /></li>)}
          </ul>
        </section>
      )}

      <Topics key={board.id} board={board} />

      <section id="tools" className="wrap scroll-mt-20 pt-20">
        <h2 className="text-4xl">Tools</h2>
        <ToolCards tools={toolsFor(board.id)} className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" />
      </section>

      <section id="simulators" className="wrap scroll-mt-20 pt-20">
        <h2 className="text-4xl">Simulators</h2>
        <p className="mt-2 text-lg text-muted">These open on the Al Mairaaj simulators site.</p>
        <SimulatorCards simulators={SIMULATORS} className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-3" />
      </section>
    </div>
  );
}
