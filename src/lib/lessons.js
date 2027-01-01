import { parseLesson } from "./lessonText";

const files = import.meta.glob("../content/lessons/*.md", { query: "?raw", import: "default", eager: true });

export const LESSONS = Object.fromEntries(Object.entries(files).map(([path, text]) => {
  const slug = path.split("/").pop().replace(".md", "");
  return [slug, parseLesson(slug, text)];
}));
