import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { Check, FileText } from "lucide-react";
import { findCourse, fullName } from "../lib/catalogue";
import { PASS, rememberCourse, useProgress } from "../lib/progress";
import { Bar, Crumbs, useTitle } from "../ui/bits";
import NotFound from "./NotFound";

export default function Course() {
  const { board, course: slug } = useParams();
  const course = findCourse(board, slug);
  const { scores } = useProgress();
  useTitle(course ? fullName(course) : "Page not found");
  useEffect(() => { if (course) rememberCourse(course.path); }, [course]);
  if (!course) return <NotFound />;
  const passed = (list) => list.filter((l) => scores[l] >= PASS).length;
  const done = passed(course.lessons);
  return (
    <div className="wrap pt-8">
      <Crumbs items={[["Boards", "/"], [course.boardLabel, `/${board}`], [`${course.class} ${course.short || course.title}`]]} />
      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_22rem]">
        <div>
          <p className="text-lg text-muted">{course.boardLabel} {course.class}{course.classNote && `, ${course.classNote}`}</p>
          <h1 className="mt-1 text-4xl sm:text-5xl">{course.title} {course.codes.length > 0 && <span className="whitespace-nowrap text-sea">{course.codes.join(" / ")}</span>}</h1>
          {course.codeNote && <p className="mt-3 text-muted">{course.codeNote}.</p>}
          <p className="mt-3 text-muted">{course.exams}</p>
          <p className="mt-3"><a href={course.source} target="_blank" rel="noopener" className="link inline-flex items-center gap-2"><FileText className="h-4 w-4" aria-hidden="true" /> Official {course.boardLabel} document (PDF)</a></p>
        </div>
        <div className="self-start rounded-2xl bg-mist p-5">
          <p className="font-semibold">{done} of {course.lessons.length} lesson quizzes passed</p>
          <div className="mt-3"><Bar done={done} of={course.lessons.length} label={`${done} of ${course.lessons.length} passed`} /></div>
          <p className="mt-3 text-sm text-muted">A pass is {PASS}% or more. Your scores stay in this browser.</p>
          <Link to={`${course.path}/practise`} className="btn-solid mt-4 w-full">Practise this subject</Link>
        </div>
      </div>

      {course.papers.map((paper) => (
        <section key={paper.title} className="pt-14">
          <h2 className="text-2xl sm:text-3xl">{paper.title}</h2>
          <ul className="mt-2 flex flex-wrap gap-x-6 text-muted">{paper.facts.map((f) => <li key={f}>{f}</li>)}</ul>
          {paper.note && <p className="mt-1 text-muted">{paper.note}</p>}
          <ol className="mt-5 grid gap-x-12 lg:grid-cols-2">
            {paper.topics.map((t) => {
              const ok = passed(t.lessons);
              return (
                <li key={t.slug} className="border-t border-line">
                  <Link to={`${course.path}/${t.slug}`} className="group flex gap-4 py-4">
                    <span className="w-9 flex-shrink-0 font-mono text-2xl font-semibold leading-7 text-sea"><span className="sr-only">{course.topicWord} </span>{t.number}</span>
                    <span className="flex-1">
                      <span className="text-lg font-medium leading-7 group-hover:text-sea">{t.title}</span>
                      <span className="block text-sm text-muted">{t.lessons.length ? `${t.lessons.length} ${t.lessons.length === 1 ? "lesson" : "lessons"}${ok ? `, ${ok} passed` : ""}` : "No lessons yet"}</span>
                    </span>
                    {t.lessons.length > 0 && ok === t.lessons.length && <span className="grid h-7 w-7 flex-shrink-0 place-items-center rounded-full bg-marigold text-abyss"><Check className="h-4 w-4" aria-label="All passed" /></span>}
                  </Link>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </div>
  );
}
