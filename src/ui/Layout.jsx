import React, { Suspense, useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { ChevronDown, Menu, Moon, Search, Sun, X } from "lucide-react";
import Logo from "./Logo";
import SearchDialog from "./SearchDialog";
import { BOARDS } from "../lib/catalogue";
import { PEARSON_HOME, TOOLS } from "../data/tools";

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
      {open && <div className={`card absolute left-1/2 top-full mt-2 -translate-x-1/2 p-5 shadow-2xl shadow-black/30 ${wide ? "w-[52rem]" : "w-96"}`}>{children}</div>}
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
const ToolLinks = () => TOOLS.map(({ slug, to, title, Icon }) => (
  <Link key={slug} to={to} className="-mx-2 flex min-h-[44px] items-center gap-3 rounded-lg px-2 hover:bg-mist"><Icon className="h-5 w-5 text-sea" aria-hidden="true" /> {title}</Link>
));

export default function Layout() {
  const [menu, setMenu] = useState(false), [searching, setSearching] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setMenu(false); setSearching(false); window.scrollTo(0, 0); }, [pathname]);
  useEffect(() => {
    const onKey = (e) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setSearching(true); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const item = ({ isActive }) => `flex min-h-[44px] items-center rounded-full px-4 font-medium hover:bg-mist ${isActive ? "text-sea" : ""}`;
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="btn-solid fixed left-3 top-3 z-50 -translate-y-20 focus:translate-y-0">Skip to content</a>
      <header className="sticky top-0 z-30 border-b border-line bg-page/95 backdrop-blur">
        <div className="wrap flex h-[4.25rem] items-center gap-1.5">
          <Link to="/" aria-label="Tech Lab home" className="mr-auto flex items-center gap-2.5 rounded-lg sm:gap-3">
            <Logo className="h-7 flex-shrink-0 sm:h-9" />
            <span className="whitespace-nowrap border-l border-line pl-2.5 font-display text-base font-bold sm:pl-3 sm:text-xl">Tech Lab</span>
          </Link>
          <nav aria-label="Main" className="hidden items-center lg:flex">
            <Dropdown label="Exam boards" wide><div className="grid grid-cols-3 gap-8">{BOARDS.map((b) => <BoardLinks key={b.id} board={b} />)}</div></Dropdown>
            <Dropdown label="Tools"><ToolLinks /></Dropdown>
            <NavLink to={PEARSON_HOME} end className={item}>Pearson IGCSE</NavLink>
            <NavLink to={`${PEARSON_HOME}/playground`} className={item}>Playground</NavLink>
          </nav>
          <button type="button" onClick={() => setSearching(true)} className="ml-1 flex h-11 min-w-[44px] items-center justify-center gap-2.5 rounded-full text-muted hover:bg-mist lg:border lg:border-line lg:bg-card lg:pl-4 lg:pr-5">
            <Search className="h-5 w-5" aria-hidden="true" /><span className="sr-only lg:not-sr-only">Search topics</span>
          </button>
          <ThemeButton />
          <button type="button" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label="Menu" className="grid h-11 w-11 place-items-center rounded-full hover:bg-mist lg:hidden">
            {menu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        {menu && (
          <nav aria-label="Main" className="wrap max-h-[calc(100vh-4.25rem)] overflow-y-auto border-t border-line pb-8 pt-4 lg:hidden">
            <Link to={`${PEARSON_HOME}/playground`} className="btn-solid w-full">Open the Pearson playground</Link>
            <div className="mt-6 grid gap-6 sm:grid-cols-3">{BOARDS.map((b) => <BoardLinks key={b.id} board={b} />)}</div>
            <p className="mt-6 font-display text-xl font-bold">Tools</p><div className="mt-2"><ToolLinks /></div>
          </nav>
        )}
      </header>

      <main id="main" className="flex-1"><Suspense fallback={<Loading />}><Outlet /></Suspense></main>

      <footer className="mt-24 border-t border-line bg-card">
        <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div>
            <Logo className="h-10" />
            <p className="mt-4 max-w-xs text-muted">Tech Lab is Al Mairaaj's place for computing: lessons, practice and tools, arranged by exam board.</p>
            <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1"><a className="link" href="https://almairaaj.com">Al Mairaaj</a><a className="link" href="https://simulators.almairaaj.com">Simulators</a></p>
          </div>
          {BOARDS.map((b) => (
            <div key={b.id}>
              <p className="font-semibold">{b.label}</p>
              <ul className="mt-2 text-[0.9375rem] text-muted">{b.courses.map((c) => <li key={c.slug}><Link to={c.path} className="block py-1 leading-snug hover:text-ink hover:underline">{c.class} {c.short || c.title}</Link></li>)}</ul>
            </div>
          ))}
          <div>
            <p className="font-semibold">Tools</p>
            <ul className="mt-2 text-[0.9375rem] text-muted">{TOOLS.map((t) => <li key={t.slug}><Link to={t.to} className="block py-1 leading-snug hover:text-ink hover:underline">{t.title}</Link></li>)}</ul>
          </div>
        </div>
        <div className="border-t border-line"><p className="wrap py-5 text-sm text-muted">Tech Lab is independent. It isn't endorsed by Cambridge, AKU-EB or Pearson.</p></div>
      </footer>
      {searching && <SearchDialog onClose={() => setSearching(false)} />}
    </div>
  );
}
