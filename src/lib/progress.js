import { useSyncExternalStore } from "react";

// Quiz scores and the last subject opened. Kept in this browser only.
const KEY = "techlab-progress";
const EMPTY = { scores: {}, last: null };
const listeners = new Set();
let state = EMPTY;
try { state = { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY)) }; } catch { /* private window */ }

function save(next) {
  state = next;
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* private window */ }
  listeners.forEach((l) => l());
}

export const useProgress = () => useSyncExternalStore((l) => { listeners.add(l); return () => listeners.delete(l); }, () => state);
export const rememberCourse = (path) => { if (state.last !== path) save({ ...state, last: path }); };
/** Keeps the best score, from 0 to 100. */
export const saveScore = (lesson, percent) => save({ ...state, scores: { ...state.scores, [lesson]: Math.max(percent, state.scores[lesson] ?? 0) } });
export const PASS = 75;
