import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import { findCourse, fullName } from "../lib/catalogue";
import { LESSONS } from "../lib/lessons";
import { lessonFor } from "../lib/lessonText";
import { saveScore } from "../lib/progress";
import { Crumbs, useTitle } from "../ui/bits";
import { findSimulator, findTool, toolPath } from "../data/tools";
import Prose from "../ui/Prose";
import Quiz from "../ui/Quiz";
import Flashcards from "../ui/Flashcards";
import { PearsonNav } from "./pearson/shared";
import NotFound from "./NotFound";

const TABS = ["Notes", "Quiz", "Flashcards"];

export default function Lesson() {
  const { board, course: cs, topic: ts, lesson: slug } = useParams();
  const course = findCourse(board, cs);
  const topic = course?.topics.find((t) => t.slug === ts);
  const lesson = topic?.lessons.includes(slug) ? lessonFor(LESSONS[slug], course.dialect) : null;
  const [tab, setTab] = useState("Notes");
  useEffect(() => setTab("Notes"), [slug, ts, cs]);
  useTitle(lesson ? `${lesson.title}, ${fullName(course)}` : "Page not found");
  if (!lesson) return <NotFound />;

  const points = topic.points.filter((p) => p.lessons.includes(slug));
  const own = { pearson: "pearson-pseudocode", python: "python" }[course.dialect];
  const tools = [...new Set(lesson.tools.map((t) => (t === "pseudocode" && own ? own : t)))].map(findTool);
  const next = topic.lessons[topic.lessons.indexOf(slug) + 1];
  const open = (t) => { setTab(t); window.scrollTo(0, 0); };
  return (
    <div className={`b-${board}`}>
      {course.dialect === "pearson" && <PearsonNav />}
      <div className="wrap pt-8">
      <Crumbs items={[[course.boardLabel, `/${board}`], [`${course.class} ${course.short || course.title}`, course.path], [`${topic.number} ${topic.title}`, `${course.path}/${topic.slug}`], [lesson.title]]} />
      <h1 className="mt-6 max-w-3xl text-4xl sm:text-5xl">{lesson.title}</h1>
      <p className="mt-3 max-w-2xl text-lg text-muted">{lesson.summary}</p>

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="min-w-0">
          <div role="group" aria-label="Parts of this lesson" className="mb-8 flex gap-1 border-b border-line">
            {TABS.map((t) => <button key={t} type="button" aria-pressed={tab === t} onClick={() => setTab(t)} className={`-mb-px min-h-[48px] border-b-4 px-4 font-semibold ${tab === t ? "border-board" : "border-transparent text-muted hover:text-ink"}`}>{t}</button>)}
          </div>
          {tab === "Notes" && <>
            <Prose blocks={lesson.blocks} />
            <div className="mt-10 flex flex-wrap gap-3">
              <button type="button" onClick={() => open("Quiz")} className="btn-solid">Take the quiz</button>
              <button type="button" onClick={() => open("Flashcards")} className="btn-line">Learn the key terms</button>
            </div>
          </>}
          {tab === "Quiz" && <Quiz key={slug} questions={lesson.quiz} onFinish={(percent) => saveScore(slug, percent)} />}
          {tab === "Flashcards" && <Flashcards key={slug} terms={lesson.terms} />}
        </div>

        <aside className="card space-y-7 self-start p-6 lg:sticky lg:top-24">
          <section>
            <h2 className="text-lg">On your syllabus</h2>
            <p className="mt-2 text-muted">{fullName(course)}</p>
            <ul className="mt-1">
              <li>{course.topicWord} {topic.number}: {topic.title}</li>
              {points.map((p) => <li key={p.number}>{p.number} {p.title}</li>)}
            </ul>
          </section>
          {(tools.length > 0 || lesson.sims.length > 0) && <section>
            <h2 className="text-lg">Try it</h2>
            <ul className="mt-2 space-y-2">
              {tools.map((t) => <li key={t.slug}><Link to={toolPath(t, board)} className="link">{t.title} tool</Link></li>)}
              {lesson.sims.map((s) => <li key={s}><a href={findSimulator(s).url} target="_blank" rel="noopener" className="link">{findSimulator(s).title} simulator <ExternalLink className="inline h-3.5 w-3.5" aria-label="opens in a new tab" /></a></li>)}
            </ul>
          </section>}
          {next && <section>
            <h2 className="text-lg">Next in this {course.topicWord.toLowerCase()}</h2>
            <p className="mt-2"><Link to={`${course.path}/${topic.slug}/${next}`} className="link">{LESSONS[next].title}</Link></p>
          </section>}
        </aside>
      </div>
      </div>
    </div>
  );
}
