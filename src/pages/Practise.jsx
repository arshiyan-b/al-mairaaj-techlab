import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { findCourse, fullName } from "../lib/catalogue";
import { LESSONS } from "../lib/lessons";
import { lessonFor } from "../lib/lessonText";
import { Crumbs, useTitle } from "../ui/bits";
import Quiz, { shuffle } from "../ui/Quiz";
import { PearsonNav } from "./pearson/shared";
import NotFound from "./NotFound";

const COUNT = 10;
const draw = (course) => shuffle(course.lessons.flatMap((l) => lessonFor(LESSONS[l], course.dialect).quiz)).slice(0, COUNT);

export default function Practise() {
  const { board, course: slug } = useParams();
  const course = findCourse(board, slug);
  const [round, setRound] = useState(() => ({ n: 0, questions: course ? draw(course) : [] }));
  const [missed, setMissed] = useState(null);
  useTitle(course ? `Practise ${fullName(course)}` : "Page not found");
  if (!course) return <NotFound />;
  const finish = (_, answers) => setMissed([...new Set(answers.filter((a) => !a.right).map((a) => a.lesson))]);
  const topicFor = (lesson) => course.topics.find((t) => t.lessons.includes(lesson));
  return (
    <div className={`b-${board}`}>
      {course.dialect === "pearson" && <PearsonNav />}
      <div className="wrap pt-8">
      <Crumbs items={[["Home", "/"], [course.boardLabel, `/${board}`], [`${course.class} ${course.short || course.title}`, course.path], ["Practise"]]} />
      <h1 className="mb-8 mt-6 text-4xl">Practise {fullName(course)}</h1>
      <Quiz key={round.n} questions={round.questions} onFinish={finish} />
      {missed && <div className="mt-8 max-w-[44rem]">
        {missed.length > 0 && <><h2 className="text-xl">Lessons to read again</h2>
          <ul className="mt-2 space-y-1">{missed.map((l) => <li key={l}><Link className="link" to={`${course.path}/${topicFor(l).slug}/${l}`}>{LESSONS[l].title}</Link></li>)}</ul></>}
        <button type="button" onClick={() => { setMissed(null); setRound({ n: round.n + 1, questions: draw(course) }); window.scrollTo(0, 0); }} className="btn-line mt-6">Get {COUNT} new questions</button>
      </div>}
      </div>
    </div>
  );
}
