import React from "react";
import { NavLink } from "react-router-dom";
import { findCourse } from "../../lib/catalogue";
import { PEARSON_HOME } from "../../data/tools";

export const COURSE = findCourse("pearson", "igcse-computer-science");
/** The address of a syllabus point such as "2.2". */
export const pointLink = (number) => `${COURSE.path}/${COURSE.topics.find((t) => t.number === number.split(".")[0]).slug}`;
export const pointTitle = (number) => COURSE.topics.flatMap((t) => t.points).find((p) => p.number === number).title;
export const PLAYGROUND = `${PEARSON_HOME}/playground`;

const TABS = [["Overview", PEARSON_HOME], ["Playground", PLAYGROUND], ["Command set", `${PEARSON_HOME}/command-set`], ["Past papers", `${PEARSON_HOME}/past-papers`], ["Practise", `${PEARSON_HOME}/practise`]];

/** The bar that joins the 4CP0 pages together. */
export function PearsonNav() {
  return (
    <nav aria-label="Pearson IGCSE Computer Science" className="border-b border-line bg-card">
      <div className="wrap flex gap-1 overflow-x-auto [scrollbar-width:none]">
        <span className="hidden flex-shrink-0 items-center pr-4 font-display font-bold text-board sm:flex">Pearson 4CP0</span>
        {TABS.map(([label, to]) => <NavLink key={to} to={to} end className={({ isActive }) => `flex min-h-[48px] flex-shrink-0 items-center border-b-4 px-3.5 pt-1 font-medium ${isActive ? "border-board text-ink" : "border-transparent text-muted hover:text-ink"}`}>{label}</NavLink>)}
      </div>
    </nav>
  );
}
