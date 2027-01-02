// Reads a lesson file. See docs/writing-lessons.md for the format.

const splitRow = (line) => line.replace(/^\||\|$/g, "").split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, "|"));

/** Turns lesson text into a list of blocks for ui/Prose.jsx. */
export function parseBlocks(text) {
  const lines = text.split("\n"), blocks = [];
  let i = 0;
  const gather = (test, map) => { const out = []; while (i < lines.length && test(lines[i])) out.push(map(lines[i++])); return out; };
  let only;
  const push = blocks.push.bind(blocks);
  blocks.push = (b) => push(only ? { ...b, only } : b);
  while (i < lines.length) {
    const line = lines[i];
    // ::: pearson ... ::: is only for courses with that dialect. Name several with spaces: ::: pearson python
    if (line.startsWith(":::")) { only = line.slice(3).trim() || undefined; i++; continue; }
    if (!line.trim()) { i++; continue; }
    if (line.startsWith("```")) {
      const [lang, ...options] = line.slice(3).trim().split(" ");
      const inputs = options.join(" ").replace(/^inputs=/, "").split(",").filter(Boolean);
      i++;
      const code = gather((l) => !l.startsWith("```"), (l) => l).join("\n");
      i++;
      blocks.push({ type: "code", lang, code, inputs });
    } else if (line.startsWith("## ")) { blocks.push({ type: "heading", text: line.slice(3) }); i++; }
    else if (line.startsWith("> ")) blocks.push({ type: "quote", text: gather((l) => l.startsWith("> "), (l) => l.slice(2)).join(" ") });
    else if (line.startsWith("|")) blocks.push({ type: "table", rows: gather((l) => l.startsWith("|"), splitRow) });
    else if (line.startsWith("- ")) blocks.push({ type: "list", items: gather((l) => l.startsWith("- "), (l) => l.slice(2)) });
    else if (/^\d+\. /.test(line)) blocks.push({ type: "steps", items: gather((l) => /^\d+\. /.test(l), (l) => l.replace(/^\d+\. /, "")) });
    else blocks.push({ type: "text", text: gather((l) => l.trim() && !/^(```|:::|## |> |\||- |\d+\. )/.test(l), (l) => l).join(" ") });
  }
  return [...blocks];
}

/** "[pearson] text" marks a term or question for one kind of pseudocode. */
function tagged(item, field) {
  const match = item[field].match(/^\[([\w ]+)\] (.*)$/);
  return match ? { ...item, only: match[1], [field]: match[2] } : item;
}

/** A lesson as one course should see it, with the right kind of pseudocode. */
export function lessonFor(lesson, dialect = "others") {
  const keep = (list) => list.filter((x) => !x.only || x.only.split(" ").includes(dialect));
  return { ...lesson, blocks: keep(lesson.blocks), terms: keep(lesson.terms), quiz: keep(lesson.quiz) };
}

export function parseLesson(slug, file) {
  const match = file.replace(/\r/g, "").match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`${slug}: the file must start with a --- block`);
  const head = Object.fromEntries(match[1].split("\n").map((l) => [l.slice(0, l.indexOf(":")), l.slice(l.indexOf(":") + 1).trim()]));
  const [notes, rest = ""] = match[2].split(/^# Terms$/m);
  const [termText, quizText = ""] = rest.split(/^# Quiz$/m);
  const list = (s) => (s || "").split(",").map((x) => x.trim()).filter(Boolean);

  const terms = termText.split("\n").filter((l) => l.includes(" :: ")).map((l) => { const [term, meaning] = l.split(" :: "); return tagged({ term, meaning }, "term"); });
  const quiz = [];
  for (const line of quizText.split("\n")) {
    const q = quiz[quiz.length - 1], body = line.slice(2).trim();
    if (line.startsWith("? ")) quiz.push(tagged({ id: `${slug}-${quiz.length}`, lesson: slug, question: body, options: [] }, "question"));
    else if (line.startsWith("+ ")) q.options.push({ text: body, right: true });
    else if (line.startsWith("- ")) q.options.push({ text: body, right: false });
    else if (line.startsWith("! ")) q.why = body;
  }
  return { slug, title: head.title, summary: head.summary, tools: list(head.tools), sims: list(head.sims), blocks: parseBlocks(notes), terms, quiz };
}
