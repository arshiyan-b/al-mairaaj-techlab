import React, { Suspense, useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { ArrowLeftRight, ChevronDown, Menu, Moon, Pause, Play, Search, Sun, X } from "lucide-react";
import Logo from "./Logo";
import SearchDialog from "./SearchDialog";
import Background from "./Background";
import { useBoard } from "./bits";
import { BOARDS, byClass } from "../lib/catalogue";
import { PEARSON_HOME, toolsFor } from "../data/tools";

function ThemeButton() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));
  const toggle = () => {
    document.documentElement.classList.toggle("dark", !dark);
    try { localStorage.setItem("techlab-theme", dark ? "light" : "dark"); } catch { /* private window */ }
    setDark(!dark);
  };
  return (
    <button type="button" onClick={toggle} aria-label={dark ? "Use the light theme" : "Use the dark theme"} className="grid h-11 w-11 place-items-center rounded-full hover:bg-mist">
      {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  );
}

export const Loading = () => <p role="status" className="wrap py-24 text-muted">Loading&hellip;</p>;

/** A menu that opens under its button, and closes on Escape or a click elsewhere. */
function Dropdown({ label, wide, children }) {
  const [open, setOpen] = useState(false), box = useRef(null);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return undefined;
    const away = (e) => { if (!box.current.contains(e.target)) setOpen(false); };
    const key = (e) => { if (e.key === "Escape") { setOpen(false); box.current.querySelector("button").focus(); } };
    document.addEventListener("pointerdown", away); document.addEventListener("focusin", away); document.addEventListener("keydown", key);
    return () => { document.removeEventListener("pointerdown", away); document.removeEventListener("focusin", away); document.removeEventListener("keydown", key); };
  }, [open]);
  return (
    <div ref={box} className="relative">
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className={`flex min-h-[44px] items-center gap-1.5 rounded-full px-4 font-medium hover:bg-mist ${open ? "bg-mist" : ""}`}>
        {label} <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      {open && <div className={`card absolute left-1/2 top-full mt-2 -translate-x-1/2 p-5 shadow-2xl shadow-black/30 ${wide || "w-96"}`}>{children}</div>}
    </div>
  );
}

const BoardLinks = ({ board }) => (
  <div className={`b-${board.id}`}>
    <Link to={`/${board.id}`} className="font-display text-xl font-bold text-board hover:underline">{board.label}</Link>
    <ul className="mt-2">
      {board.courses.map((c) => (
        <li key={c.slug}><Link to={c.path} className="-mx-2 flex min-h-[40px] items-center rounded-lg px-2 py-1 leading-snug hover:bg-mist"><span>{c.class} {c.short || c.title}</span></Link></li>
      ))}
    </ul>
  </div>
);
const ToolLinks = ({ board }) => toolsFor(board).map(({ slug, to, title, Icon }) => (
  <Link key={slug} to={to} className="-mx-2 flex min-h-[44px] items-center gap-3 rounded-lg px-2 hover:bg-mist"><Icon className="h-5 w-5 text-board" aria-hidden="true" /> {title}</Link>
));
/** One board's subjects under IGCSE, International A Level and so on. */
const SubjectLinks = ({ board }) => byClass(board).map((g) => (
  <div key={g.name}>
    <p className="text-sm font-medium text-muted">{g.name}</p>
    <ul className="mt-1">{g.courses.map((c) => <li key={c.slug}><Link to={c.path} className="-mx-2 flex min-h-[44px] items-center justify-between gap-4 rounded-lg px-2 py-1 font-medium leading-snug hover:bg-mist">{c.short || c.title}<span className="font-mono text-sm text-board">{c.codes.join(" ")}</span></Link></li>)}</ul>
  </div>
));

/** Whether the background moves. It starts still for people who ask for less motion. */
function useMotion() {
  const [moving, setMoving] = useState(() => {
    try { const saved = localStorage.getItem("techlab-motion"); if (saved) return saved === "on"; } catch { /* private window */ }
    return !matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const toggle = () => { try { localStorage.setItem("techlab-motion", moving ? "off" : "on"); } catch { /* private window */ } setMoving(!moving); };
  return [moving, toggle];
}

export default function Layout() {
  const [menu, setMenu] = useState(false), [searching, setSearching] = useState(false);
  const { pathname, hash } = useLocation(), board = useBoard(), [moving, toggleMotion] = useMotion();
  // Overviews get the full background. Lessons, quizzes and tools get a faint one.
  const calm = !["/", "/tools", board && `/${board.id}`, `${PEARSON_HOME}`].includes(pathname);
  useEffect(() => { setMenu(false); setSearching(false); 
    const target = hash && !hash.includes("=") && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView(); else window.scrollTo(0, 0);
  }, [pathname, hash]);
  useEffect(() => {
    const onKey = (e) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setSearching(true); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const item = ({ isActive }) => `flex min-h-[44px] items-center rounded-full px-4 font-medium hover:bg-mist ${isActive ? "text-sea" : ""}`;
  return (
    <div className={`flex min-h-screen flex-col ${board ? `b-${board.id}` : ""}`}>
      <Background colours={board ? ["board", "board", "solid"] : ["caie", "akueb", "pearson"]} calm={calm} moving={moving} />
      <a href="#main" className="btn-solid fixed left-3 top-3 z-50 -translate-y-20 focus:translate-y-0">Skip to content</a>
      <header className="sticky top-0 z-30 border-b border-line bg-page/95 backdrop-blur">
        <div className="wrap flex h-[4.25rem] items-center sm:gap-1.5">
          <div className="mr-auto flex min-w-0 items-center gap-2.5 sm:gap-3">
            <Link to="/" aria-label="Tech Lab home, all exam boards" className="flex items-center gap-2.5 rounded-lg sm:gap-3">
              <Logo className="h-6 flex-shrink-0 sm:h-9" />
              <span className={`whitespace-nowrap border-l border-line pl-2.5 font-display text-base font-bold sm:pl-3 sm:text-xl ${board ? "hidden sm:inline" : ""}`}>Tech Lab</span>
            </Link>
            {board && <Link to={`/${board.id}`} className="whitespace-nowrap rounded-full bg-board/15 px-3 py-1 font-display text-base font-bold text-board hover:bg-board/25 sm:text-lg">{board.label}</Link>}
          </div>
          <nav aria-label="Main" className="hidden items-center whitespace-nowrap xl:flex">
            {board ? <>
              <Dropdown label="Subjects"><div className="space-y-4 whitespace-normal"><SubjectLinks board={board} /></div></Dropdown>
              <Dropdown label="Tools"><ToolLinks board={board.id} /></Dropdown>
              {board.id === "pearson" && <><NavLink to={`${PEARSON_HOME}/playground`} className={item}>Playground</NavLink><NavLink to={`${PEARSON_HOME}/past-papers`} className={item}>Past papers</NavLink></>}
              <Link to="/#boards" className="flex min-h-[44px] items-center gap-2 rounded-full px-4 font-medium text-muted hover:bg-mist"><ArrowLeftRight className="h-4 w-4" aria-hidden="true" /> Change board</Link>
            </> : <>
              <Dropdown label="Exam boards" wide="w-[52rem]"><div className="grid grid-cols-3 gap-8 whitespace-normal">{BOARDS.map((b) => <BoardLinks key={b.id} board={b} />)}</div></Dropdown>
              <Dropdown label="Tools"><ToolLinks /></Dropdown>
            </>}
          </nav>
          <button type="button" onClick={() => setSearching(true)} className="ml-1 flex h-11 min-w-[44px] items-center justify-center gap-2.5 rounded-full text-muted hover:bg-mist whitespace-nowrap min-[1400px]:border min-[1400px]:border-line min-[1400px]:bg-card min-[1400px]:pl-4 min-[1400px]:pr-5">
            <Search className="h-5 w-5" aria-hidden="true" /><span className="sr-only min-[1400px]:not-sr-only min-[1400px]:!whitespace-nowrap">Search {board ? board.label : "topics"}</span>
          </button>
          <ThemeButton />
          <button type="button" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label="Menu" className="grid h-11 w-11 place-items-center rounded-full hover:bg-mist xl:hidden">
            {menu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        {menu && (
          <nav aria-label="Main" className="wrap max-h-[calc(100vh-4.25rem)] overflow-y-auto border-t border-line pb-8 pt-4 xl:hidden">
            {board ? <>
              {board.id === "pearson" && <div className="mb-6 grid gap-3 sm:grid-cols-2"><Link to={`${PEARSON_HOME}/playground`} className="btn-solid">Open the playground</Link><Link to={`${PEARSON_HOME}/past-papers`} className="btn-line">Past papers</Link></div>}
              <div className="space-y-5"><SubjectLinks board={board} /></div>
              <p className="mt-6 font-display text-xl font-bold">Tools</p><div className="mt-2"><ToolLinks board={board.id} /></div>
              <Link to="/#boards" className="btn-line mt-6 w-full"><ArrowLeftRight className="h-4 w-4" aria-hidden="true" /> Change board</Link>
            </> : <>
              <div className="grid gap-6 sm:grid-cols-3">{BOARDS.map((b) => <BoardLinks key={b.id} board={b} />)}</div>
              <p className="mt-6 font-display text-xl font-bold">Tools</p><div className="mt-2"><ToolLinks /></div>
            </>}
          </nav>
        )}
      </header>

      <main id="main" className="flex-1"><Suspense fallback={<Loading />}><Outlet /></Suspense></main>

      <footer className="relative mt-24 border-t border-line bg-card">
        <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-flow-col lg:auto-cols-fr">
          <div>
            <Logo className="h-10" />
            <p className="mt-4 max-w-xs text-muted">Tech Lab is Al Mairaaj's place for computing: lessons, practice and tools, arranged by exam board.</p>
            <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1"><a className="link" href="https://almairaaj.com">Al Mairaaj</a><a className="link" href="https://simulators.almairaaj.com">Simulators</a></p>
          </div>
          {(board ? byClass(board).map((g) => ({ name: g.name, courses: g.courses })) : BOARDS.map((b) => ({ name: b.label, courses: b.courses, full: true }))).map((g) => (
            <div key={g.name}>
              <p className="font-semibold">{g.name}</p>
              <ul className="mt-2 text-[0.9375rem] text-muted">{g.courses.map((c) => <li key={c.slug}><Link to={c.path} className="block py-1 leading-snug hover:text-ink hover:underline">{g.full && c.class} {c.short || c.title}</Link></li>)}</ul>
            </div>
          ))}
          <div>
            <p className="font-semibold">Tools</p>
            <ul className="mt-2 text-[0.9375rem] text-muted">{toolsFor(board?.id).map((t) => <li key={t.slug}><Link to={t.to} className="block py-1 leading-snug hover:text-ink hover:underline">{t.title}</Link></li>)}</ul>
          </div>
        </div>
        <div className="border-t border-line"><div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-4 text-sm text-muted">
          <p>Tech Lab is independent. It isn't endorsed by {board ? board.label : "Cambridge, AKU-EB or Pearson"}.</p>
          <button type="button" onClick={toggleMotion} className="inline-flex min-h-[44px] items-center gap-2 font-medium hover:text-ink">{moving ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />} {moving ? "Pause the background" : "Play the background"}</button>
        </div></div>
      </footer>
      {searching && <SearchDialog board={board} onClose={() => setSearching(false)} />}
    </div>
  );
}
