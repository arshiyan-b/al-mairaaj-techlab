// Reads a lesson file. See docs/writing-lessons.md for the format.

const splitRow = (line) => line.replace(/^\||\|$/g, "").split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, "|"));

/** Turns lesson text into a list of blocks for ui/Prose.jsx. */
export function parseBlocks(text) {
  const lines = text.split("\n"), blocks = [];
  let i = 0;
  const gather = (test, map) => { const out = []; while (i < lines.length && test(lines[i])) out.push(map(lines[i++])); return out; };
  while (i < lines.length) {
    const line = lines[i];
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
    else blocks.push({ type: "text", text: gather((l) => l.trim() && !/^(```|## |> |\||- |\d+\. )/.test(l), (l) => l).join(" ") });
  }
  return blocks;
}

export function parseLesson(slug, file) {
  const match = file.replace(/\r/g, "").match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`${slug}: the file must start with a --- block`);
  const head = Object.fromEntries(match[1].split("\n").map((l) => [l.slice(0, l.indexOf(":")), l.slice(l.indexOf(":") + 1).trim()]));
  const [notes, rest = ""] = match[2].split(/^# Terms$/m);
  const [termText, quizText = ""] = rest.split(/^# Quiz$/m);
  const list = (s) => (s || "").split(",").map((x) => x.trim()).filter(Boolean);

  const terms = termText.split("\n").filter((l) => l.includes(" :: ")).map((l) => { const [term, meaning] = l.split(" :: "); return { term, meaning }; });
  const quiz = [];
  for (const line of quizText.split("\n")) {
    const q = quiz[quiz.length - 1], body = line.slice(2).trim();
    if (line.startsWith("? ")) quiz.push({ id: `${slug}-${quiz.length}`, lesson: slug, question: body, options: [] });
    else if (line.startsWith("+ ")) q.options.push({ text: body, right: true });
    else if (line.startsWith("- ")) q.options.push({ text: body, right: false });
    else if (line.startsWith("! ")) q.why = body;
  }
  return { slug, title: head.title, summary: head.summary, tools: list(head.tools), sims: list(head.sims), blocks: parseBlocks(notes), terms, quiz };
}
