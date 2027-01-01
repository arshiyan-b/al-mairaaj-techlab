import React, { Suspense, lazy } from "react";
import { Link } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import { BOARDS, COURSES, fullName } from "../lib/catalogue";
import { Subjects } from "../ui/Boards";
import { useProgress } from "../lib/progress";
import { useTitle } from "../ui/bits";
import { SIMULATORS, TOOLS } from "../data/tools";

const Pseudocode = lazy(() => import("../tools/Pseudocode"));

export default function Home() {
  useTitle();
  const { last } = useProgress();
  const course = COURSES.find((c) => c.path === last);
  return (
    <>
      <section className="bg-mist">
        <div className="wrap pb-16 pt-10 sm:pt-14">
          <h1 className="max-w-3xl text-4xl sm:text-5xl">Choose your exam board, then your subject</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">Lessons, quizzes and coding tools for Computer Science, ICT and IT, in the order of your own syllabus.</p>
          {course && <p className="mt-4">Last time you opened <Link to={course.path} className="link">{fullName(course)}</Link>.</p>}
          <div className="stroke-line mt-10 grid lg:grid-cols-3">
            {BOARDS.map((board) => (
              <section key={board.id} aria-labelledby={board.id}>
                <h2 id={board.id} className="text-4xl"><Link to={`/${board.id}`} className="hover:text-sea">{board.label}</Link></h2>
                <p className="mt-1 text-muted">{board.name}</p>
                <Subjects board={board} />
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap pt-20">
        <h2 className="text-3xl">Run your pseudocode</h2>
        <p className="mb-8 mt-3 max-w-2xl text-muted">Change the program or its inputs, then press Run. You get the output and a trace table.</p>
        <Suspense fallback={<p className="min-h-[24rem] text-muted">Loading&hellip;</p>}><Pseudocode embedded /></Suspense>
      </section>

      <section className="wrap pt-20">
        <h2 className="text-3xl">Tools</h2>
        <ul className="mt-6 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {TOOLS.map(({ slug, title, blurb, Icon }) => (
            <li key={slug} className="border-t border-line">
              <Link to={`/tools/${slug}`} className="group flex gap-4 py-5">
                <Icon className="mt-0.5 h-6 w-6 flex-shrink-0 text-sea" aria-hidden="true" />
                <span><span className="font-semibold group-hover:text-sea">{title}</span><span className="block text-muted">{blurb}</span></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap pt-20">
        <h2 className="text-3xl">Simulators</h2>
        <p className="mt-3 text-muted">These open on the Al Mairaaj simulators site.</p>
        <ul className="mt-6 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {SIMULATORS.map((s) => (
            <li key={s.slug}>
              <a href={s.url} target="_blank" rel="noopener" className="group block">
                <img src={s.thumb} alt="" width="960" height="540" loading="lazy" className="aspect-video w-full rounded-2xl bg-mist object-cover" />
                <span className="mt-3 flex items-center gap-2 font-semibold group-hover:text-sea">{s.title} <ExternalLink className="h-4 w-4" aria-label="opens in a new tab" /></span>
                <span className="block text-muted">{s.blurb}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
