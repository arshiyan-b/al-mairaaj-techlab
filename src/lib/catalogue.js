import { BOARDS as RAW } from "../data/courses.js";
import { parseSyllabus } from "./syllabus.js";

export const BOARDS = RAW.map((board) => ({
  ...board,
  courses: board.courses.map((course) => {
    const papers = parseSyllabus(course.syllabus);
    const topics = papers.flatMap((p) => p.topics);
    return {
      ...course, papers, topics,
      board: board.id, boardLabel: board.label, topicWord: board.topicWord,
      lessons: [...new Set(topics.flatMap((t) => t.lessons))],
      path: `/${board.id}/${course.slug}`,
    };
  }),
}));

export const COURSES = BOARDS.flatMap((b) => b.courses);
export const findBoard = (id) => BOARDS.find((b) => b.id === id);
export const findCourse = (board, slug) => COURSES.find((c) => c.board === board && c.slug === slug);

/** A board's subjects grouped under O Level, IGCSE and so on. */
export const byClass = (board) => {
  const groups = [];
  for (const course of board.courses) {
    let group = groups.find((g) => g.name === course.class);
    if (!group) groups.push((group = { name: course.class, courses: [] }));
    group.courses.push(course);
  }
  return groups;
};

/** "CAIE O Level Computer Science 2210" */
export const fullName = (c) => [c.boardLabel, c.class, c.title, c.codes.join(" / ")].filter(Boolean).join(" ");
