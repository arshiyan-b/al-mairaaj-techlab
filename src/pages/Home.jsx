import React from "react";
import { Link } from "react-router-dom";
import { BookOpenText, ExternalLink, History, SquareTerminal } from "lucide-react";
import { BOARDS, COURSES, fullName } from "../lib/catalogue";
import BoardCard from "../ui/Boards";
import StepDemo from "../ui/StepDemo";
import { useProgress } from "../lib/progress";
import { useTitle } from "../ui/bits";
import { PEARSON_HOME, SIMULATORS, TOOLS } from "../data/tools";
import { EXAMPLES } from "../data/pearsonExamples";
import { PAPERS } from "../data/pearsonPapers";

const FOCUS = [
  { to: `${PEARSON_HOME}/playground`, Icon: SquareTerminal, title: "Pseudocode playground", text: `Run programs written in Pearson's own pseudocode, one line at a time. There are ${EXAMPLES.length} to start from.` },
  { to: `${PEARSON_HOME}/command-set`, Icon: BookOpenText, title: "Command set", text: "Every command in the sheet you get with the paper, each with a program you can run." },
  { to: `${PEARSON_HOME}/past-papers`, Icon: History, title: "Past papers guide", text: `What ${PAPERS.length} past papers asked about algorithms, and programs that practise the same skills.` },
];

export default function Home() {
  useTitle();
  const { last } = useProgress();
  const course = COURSES.find((c) => c.path === last);
  return (
    <>
      <section className="relative">
        <div className="dots absolute inset-0 -z-10" />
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

      <section className="wrap pt-10">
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
          <ul className="grid divide-y divide-line lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {FOCUS.map(({ to, Icon, title, text }) => (
              <li key={to}><Link to={to} className="group block h-full p-7 hover:bg-mist sm:p-8">
                <Icon className="h-8 w-8 text-board" aria-hidden="true" />
                <h3 className="mt-4 text-2xl group-hover:underline">{title}</h3><p className="mt-2 text-muted">{text}</p>
              </Link></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap pt-24">
        <h2 className="text-4xl">Tools</h2>
        <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TOOLS.map(({ slug, to, title, blurb, Icon }, i) => (
            <li key={slug} className={i === 0 ? "sm:col-span-2" : ""}>
              <Link to={to} className="card group flex h-full gap-4 p-6 hover:border-sea">
                <Icon className="mt-0.5 h-7 w-7 flex-shrink-0 text-sea" aria-hidden="true" />
                <span><span className="font-display text-xl font-bold">{title}</span><span className="mt-1 block leading-snug text-muted">{blurb}</span></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap pt-24">
        <h2 className="text-4xl">Simulators</h2>
        <p className="mt-3 text-lg text-muted">See hardware and algorithms at work. These open on the Al Mairaaj simulators site.</p>
        <ul className="mt-7 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {SIMULATORS.map((s) => (
            <li key={s.slug}>
              <a href={s.url} target="_blank" rel="noopener" className="group block">
                <img src={s.thumb} alt="" width="960" height="540" loading="lazy" className="aspect-video w-full rounded-3xl border border-line bg-mist object-cover" />
                <span className="mt-3 flex items-center gap-2 font-display text-xl font-bold group-hover:underline">{s.title} <ExternalLink className="h-4 w-4" aria-label="opens in a new tab" /></span>
                <span className="block text-muted">{s.blurb}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
