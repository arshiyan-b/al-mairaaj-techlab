import { useSyncExternalStore } from "react";

// Whether the site moves: the background, the pictures on cards, and transitions.
// It starts still for people whose device asks for less motion.
const KEY = "techlab-motion", listeners = new Set();
const start = () => {
  try { const saved = localStorage.getItem(KEY); if (saved) return saved === "on"; } catch { /* private window */ }
  return !matchMedia("(prefers-reduced-motion: reduce)").matches;
};
let moving = start();
// index.css stops every animation and transition under .still
const mark = () => document.documentElement.classList.toggle("still", !moving);
mark();

export const isMoving = () => moving;
export const useMoving = () => useSyncExternalStore((l) => { listeners.add(l); return () => listeners.delete(l); }, isMoving);
export const toggleMoving = () => {
  moving = !moving; mark();
  try { localStorage.setItem(KEY, moving ? "on" : "off"); } catch { /* private window */ }
  listeners.forEach((l) => l());
};
