import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, BookOpenText, ExternalLink, History, SquareTerminal } from "lucide-react";
import { byClass, findBoard } from "../lib/catalogue";
import { Bar, useTitle } from "../ui/bits";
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
      { to: `${PEARSON_HOME}/playground`, Icon: SquareTerminal, title: "Pseudocode playground", text: `Run Pearson's pseudocode, step through it, and check your own trace tables. ${EXAMPLES.length} programs to start from.` },
      { to: `${PEARSON_HOME}/command-set`, Icon: BookOpenText, title: "Command set", text: "Every command on the sheet you get in the exam, with a program to run for each." },
      { to: `${PEARSON_HOME}/past-papers`, Icon: History, title: "Past papers guide", text: `What ${PAPERS.length} papers asked about algorithms, and programs for the same skills.` },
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
    <li className="card flex flex-col p-6 sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-2xl"><Link to={course.path} className="hover:underline">{course.title}</Link></h3>
        {course.codes.length > 0 && <span className="flex flex-shrink-0 flex-col gap-1 font-mono font-semibold text-board">{course.codes.map((c) => <span key={c} className="rounded-lg bg-board/15 px-2.5 py-0.5">{c}</span>)}</span>}
      </div>
      {course.classNote && <p className="mt-1 text-muted">{course.classNote}</p>}
      <ul className="mt-4 flex-1 divide-y divide-line border-y border-line">
        {course.papers.map((p) => <li key={p.title} className="py-2.5"><span className="font-medium">{p.title}</span><span className="block text-[0.9375rem] text-muted">{p.topics.length} {course.topicWord.toLowerCase()}{p.topics.length === 1 ? "" : "s"}{p.facts[0] && `, ${p.facts[0]}`}</span></li>)}
      </ul>
      <p className="mt-4 text-[0.9375rem] text-muted">{done} of {course.lessons.length} lessons passed</p>
      <div className="mt-2"><Bar done={done} of={course.lessons.length} label={`${done} of ${course.lessons.length} lessons passed`} /></div>
      <div className="mt-5 flex flex-wrap gap-3"><Link to={course.path} className="btn-solid" aria-label={`Open ${course.class} ${course.title}`}>Open <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link><Link to={`${course.path}/practise`} className="btn-line" aria-label={`Practise ${course.class} ${course.title}`}>Practise</Link></div>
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
      <div className="card mt-5 divide-y divide-line px-6 sm:px-8">
        {course.papers.map((p) => (
          <div key={p.title} className="grid gap-x-10 gap-y-3 py-7 lg:grid-cols-[17rem_1fr]">
            <h3 className="text-xl">{p.title}</h3>
            <ul className="grid content-start gap-x-8 sm:grid-cols-2">
              {p.topics.map((t) => (
                <li key={t.slug}><Link to={`${course.path}/${t.slug}`} className="-mx-3 flex min-h-[44px] items-baseline gap-3 rounded-xl px-3 py-2 hover:bg-mist">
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
          <ul className="card mt-6 grid divide-y divide-line overflow-hidden lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {practice.items.map(({ to, Icon, title, text }) => (
              <li key={to}><Link to={to} className="group block h-full p-7 hover:bg-mist"><Icon className="h-8 w-8 text-board" aria-hidden="true" /><h3 className="mt-4 text-2xl group-hover:underline">{title}</h3><p className="mt-2 text-muted">{text}</p></Link></li>
            ))}
          </ul>
        </section>
      )}

      <Topics key={board.id} board={board} />

      <section id="tools" className="wrap scroll-mt-20 pt-20">
        <h2 className="text-4xl">Tools</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {toolsFor(board.id).map(({ slug, to, title, blurb, Icon }) => (
            <li key={slug}><Link to={to} className="card flex h-full gap-4 p-6 hover:border-board"><Icon className="mt-0.5 h-7 w-7 flex-shrink-0 text-board" aria-hidden="true" /><span><span className="font-display text-xl font-bold">{title}</span><span className="mt-1 block leading-snug text-muted">{blurb}</span></span></Link></li>
          ))}
        </ul>
      </section>

      <section id="simulators" className="wrap scroll-mt-20 pt-20">
        <h2 className="text-4xl">Simulators</h2>
        <p className="mt-2 text-lg text-muted">These open on the Al Mairaaj simulators site.</p>
        <ul className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-3">
          {SIMULATORS.map((s) => (
            <li key={s.slug}><a href={s.url} target="_blank" rel="noopener" className="card group block h-full overflow-hidden hover:border-board">
              <img src={s.thumb} alt="" width="960" height="540" loading="lazy" className="aspect-video w-full bg-mist object-cover" />
              <span className="flex items-center gap-2 px-4 py-3 font-semibold leading-snug sm:px-5">{s.title} <ExternalLink className="h-4 w-4 flex-shrink-0" aria-label="opens in a new tab" /></span></a></li>
          ))}
        </ul>
      </section>
    </div>
  );
}
