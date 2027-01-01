import { slugify } from "./slug.js";

const splitLessons = (text) => {
  const [title, lessons = ""] = text.split(" > ");
  return { title: title.trim(), lessons: lessons.split(",").map((s) => s.trim()).filter(Boolean) };
};

/** Turns the plain-text syllabus in data/courses.js into papers, topics and points. */
export function parseSyllabus(text) {
  const papers = [];
  for (const raw of text.split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith("# ")) {
      const [title, duration, marks, weight, note] = line.slice(2).split("|").map((s) => s.trim());
      papers.push({ title, facts: [duration, marks, weight].filter(Boolean), note, topics: [] });
      continue;
    }
    const match = line.match(/^(\d+)(\.\d+)?\s+(.+)$/);
    if (!match || !papers.length) throw new Error(`Can't read this syllabus line: ${line}`);
    const [, whole, part, rest] = match;
    const { title, lessons } = splitLessons(rest);
    const topics = papers[papers.length - 1].topics;
    if (!part) {
      topics.push({ number: whole, title, slug: `${whole}-${slugify(title)}`, lessons, points: [] });
    } else {
      const topic = topics[topics.length - 1];
      if (!topic || topic.number !== whole) throw new Error(`${line} isn't under topic ${whole}`);
      topic.points.push({ number: whole + part, title, lessons });
      for (const l of lessons) if (!topic.lessons.includes(l)) topic.lessons.push(l);
    }
  }
  return papers;
}
