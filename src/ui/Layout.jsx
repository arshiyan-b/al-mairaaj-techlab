import React, { Suspense, useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import Logo from "./Logo";
import SearchDialog from "./SearchDialog";
import { BOARDS } from "../lib/catalogue";

const NAV = [...BOARDS.map((b) => ({ to: `/${b.id}`, label: b.label })), { to: "/tools", label: "Tools" }];

function ThemeButton() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));
  const toggle = () => {
    document.documentElement.classList.toggle("dark", !dark);
    try { localStorage.setItem("techlab-theme", dark ? "light" : "dark"); } catch { /* private window */ }
    setDark(!dark);
  };
  return (
    <button type="button" onClick={toggle} aria-label={dark ? "Use the light theme" : "Use the dark theme"} className="grid h-11 w-11 place-items-center rounded-xl hover:bg-mist">
      {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  );
}

export const Loading = () => <p role="status" className="wrap py-24 text-muted">Loading&hellip;</p>;

export default function Layout() {
  const [menu, setMenu] = useState(false), [searching, setSearching] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setMenu(false); setSearching(false); window.scrollTo(0, 0); }, [pathname]);
  useEffect(() => {
    const onKey = (e) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setSearching(true); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const item = ({ isActive }) => `flex min-h-[44px] items-center rounded-xl px-4 font-medium hover:bg-mist ${isActive ? "text-sea" : ""}`;
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="btn-solid fixed left-3 top-3 z-50 -translate-y-20 focus:translate-y-0">Skip to content</a>
      <header className="sticky top-0 z-30 border-b border-line bg-page">
        <div className="wrap flex h-16 items-center gap-2">
          <Link to="/" aria-label="Tech Lab home" className="mr-auto flex items-center gap-2.5 rounded-lg sm:gap-3">
            <Logo className="h-7 flex-shrink-0 sm:h-9" />
            <span className="whitespace-nowrap border-l border-line pl-2.5 text-[15px] sm:pl-3 font-semibold sm:text-lg">Tech Lab</span>
          </Link>
          <nav aria-label="Main" className="hidden md:flex">{NAV.map((n) => <NavLink key={n.to} to={n.to} className={item}>{n.label}</NavLink>)}</nav>
          <button type="button" onClick={() => setSearching(true)} className="flex h-11 min-w-[44px] items-center justify-center gap-2 rounded-xl px-3 font-medium hover:bg-mist">
            <Search className="h-5 w-5" aria-hidden="true" /><span className="sr-only lg:not-sr-only">Search</span>
          </button>
          <ThemeButton />
          <button type="button" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label="Menu" className="grid h-11 w-11 place-items-center rounded-xl hover:bg-mist md:hidden">
            {menu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        {menu && <nav aria-label="Main" className="wrap border-t border-line py-2 md:hidden">{NAV.map((n) => <NavLink key={n.to} to={n.to} className={item}>{n.label}</NavLink>)}</nav>}
      </header>

      <main id="main" className="flex-1"><Suspense fallback={<Loading />}><Outlet /></Suspense></main>

      <footer className="mt-20 border-t border-line">
        <div className="wrap flex flex-wrap items-center gap-x-8 gap-y-3 py-8 text-sm text-muted">
          <p className="mr-auto">Tech Lab by Al Mairaaj, for computing students.</p>
          <a className="hover:text-ink" href="https://almairaaj.com">Al Mairaaj</a>
          <a className="hover:text-ink" href="https://simulators.almairaaj.com">Simulators</a>
        </div>
      </footer>
      {searching && <SearchDialog onClose={() => setSearching(false)} />}
    </div>
  );
}
