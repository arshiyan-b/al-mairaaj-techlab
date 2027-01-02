import React from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { findCourse, fullName } from "../lib/catalogue";
import { LESSONS } from "../lib/lessons";
import { useProgress } from "../lib/progress";
import { Crumbs, useTitle } from "../ui/bits";
import { PearsonNav } from "./pearson/shared";
import NotFound from "./NotFound";

export default function Topic() {
  const { board, course: cs, topic: ts } = useParams();
  const course = findCourse(board, cs);
  const at = course ? course.topics.findIndex((t) => t.slug === ts) : -1;
  const topic = course?.topics[at];
  const { scores } = useProgress();
  useTitle(topic ? `${topic.title}, ${fullName(course)}` : "Page not found");
  if (!topic) return <NotFound />;
  const paper = course.papers.find((p) => p.topics.includes(topic));
  const before = course.topics[at - 1], after = course.topics[at + 1];
  const points = topic.points.length ? topic.points : [{ number: topic.number, title: topic.title, lessons: topic.lessons }];
  return (
    <div className={`b-${board}`}>
      {course.dialect === "pearson" && <PearsonNav />}
      <div className="wrap pt-8">
      <Crumbs items={[["Home", "/"], [course.boardLabel, `/${board}`], [`${course.class} ${course.short || course.title}`, course.path], [`${course.topicWord} ${topic.number}`]]} />
      <p className="mt-6 text-lg text-muted">{fullName(course)}, {course.topicWord.toLowerCase()} {topic.number}</p>
      <h1 className="mt-1 text-4xl sm:text-5xl">{topic.title}</h1>
      <p className="mt-3 text-muted">{paper.title}</p>
      <ol className="card mt-10 max-w-5xl divide-y divide-line px-6 sm:px-8">
        {points.map((p) => (
          <li key={p.number} className="grid gap-x-6 gap-y-3 py-6 md:grid-cols-[1fr_1.2fr]">
            <div className="flex gap-4"><span className="w-12 flex-shrink-0 font-mono font-semibold leading-7 text-board">{p.number}</span><h2 className="font-sans text-lg font-semibold leading-7">{p.title}</h2></div>
            <ul className="space-y-3 pl-16 md:pl-0">
              {p.lessons.map((l) => (
                <li key={l}>
                  <Link to={`${course.path}/${topic.slug}/${l}`} className="link text-lg">{LESSONS[l].title}</Link>
                  <p className="text-muted">{LESSONS[l].summary}</p>
                  {scores[l] !== undefined && <p className="text-sm">Best quiz score: <strong className="font-semibold">{scores[l]}%</strong></p>}
                </li>
              ))}
              {!p.lessons.length && <li className="text-muted">No lesson yet</li>}
            </ul>
          </li>
        ))}
      </ol>
      <nav aria-label="Topics" className="mt-8 flex max-w-5xl flex-col gap-3 sm:flex-row sm:justify-between">
        {before ? <Link to={`${course.path}/${before.slug}`} className="btn-line py-2"><ArrowLeft className="h-4 w-4 flex-shrink-0" aria-hidden="true" /> {before.number} {before.title}</Link> : <span />}
        {after && <Link to={`${course.path}/${after.slug}`} className="btn-line py-2">{after.number} {after.title} <ArrowRight className="h-4 w-4 flex-shrink-0" aria-hidden="true" /></Link>}
      </nav>
      </div>
    </div>
  );
}
