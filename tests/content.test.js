import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { COURSES } from "../src/lib/catalogue.js";
import { lessonFor, parseLesson } from "../src/lib/lessonText.js";
import { run } from "../src/lib/pseudocode.js";
import { run as runPearson } from "../src/lib/pearson.js";
import { parseLogic } from "../src/lib/logic.js";

const dir = new URL("../src/content/lessons/", import.meta.url);
const lessons = readdirSync(dir).map((f) => parseLesson(f.replace(".md", ""), readFileSync(new URL(f, dir), "utf8")));
const slugs = new Set(lessons.map((l) => l.slug));

test("every syllabus link has a lesson, and every lesson is used", () => {
  const used = new Set(COURSES.flatMap((c) => c.lessons));
  assert.deepEqual([...used].filter((l) => !slugs.has(l)), []);
  assert.deepEqual([...slugs].filter((l) => !used.has(l)), []);
});
test("topics and points are numbered in order", () => {
  for (const c of COURSES) {
    c.topics.forEach((t, i) => {
      assert.equal(Number(t.number), i + 1, `${c.path} ${t.title}`);
      t.points.forEach((p, j) => assert.equal(p.number, `${i + 1}.${j + 1}`, `${c.path} ${p.title}`));
    });
  }
});
test("lessons are complete", () => {
  const toolData = readFileSync(new URL("../src/data/tools.js", import.meta.url), "utf8");
  for (const l of lessons) {
    assert.ok(l.title && l.summary, l.slug);
    assert.ok(l.terms.length >= 4, `${l.slug} terms`);
    assert.ok(l.quiz.length >= 4, `${l.slug} quiz`);
    for (const s of [...l.tools, ...l.sims]) assert.ok(toolData.includes(`slug: "${s}"`), `${l.slug}: ${s}`);
    for (const s of l.sims) assert.ok(existsSync(new URL(`../public/thumbs/${s}.webp`, import.meta.url)));
    for (const q of l.quiz) {
      assert.equal(q.options.length, 4, q.question);
      assert.equal(q.options.filter((o) => o.right).length, 1, q.question);
      assert.equal(new Set(q.options.map((o) => o.text)).size, 4, q.question);
      assert.ok(q.why, q.question);
    }
    for (const b of l.blocks) if (b.type === "table") assert.ok(b.rows.every((r) => r.length === b.rows[0].length), `${l.slug}: ${b.rows[0]}`);
  }
});
test("pseudocode and logic examples run", () => {
  for (const l of lessons) for (const b of l.blocks) {
    if (b.lang === "logic") parseLogic(b.code);
    if (b.lang !== "pseudocode" && b.lang !== "pearson") continue;
    const r = b.lang === "pearson" ? runPearson(b.code, { inputs: b.inputs }) : run(b.code, b.inputs);
    assert.equal(r.error, null, `${l.slug}: ${JSON.stringify(r.error)}`);
    assert.deepEqual(r.notes, [], l.slug);
    assert.ok(r.output.length, l.slug);
  }
});
test("Python examples run", { skip: spawnSync("python3", ["--version"]).status !== 0 }, () => {
  for (const l of lessons) for (const b of l.blocks) if (b.lang === "python") {
    const r = spawnSync("python3", ["-c", b.code], { input: b.inputs.join("\n"), encoding: "utf8" });
    assert.equal(r.status, 0, `${l.slug}: ${r.stderr}`);
  }
});

test("nothing from Cambridge appears in a Pearson lesson", () => {
  for (const c of COURSES.filter((x) => x.board === "pearson")) for (const slug of c.lessons) {
    const l = lessonFor(lessons.find((x) => x.slug === slug), c.dialect);
    assert.ok(c.dialect && !l.blocks.some((b) => b.lang === "pseudocode"), `${c.path} ${slug}`);
    assert.doesNotMatch(JSON.stringify([l.summary, l.blocks, l.terms, l.quiz]), /CAIE|Cambridge|DECLARE |AKUEB/, `${c.path} ${slug}`);
    assert.ok(l.quiz.length >= 4 && l.terms.length >= 4, slug);
  }
});
test("each board's students see only their own pseudocode", () => {
  for (const c of COURSES.filter((x) => x.dialect === "pearson")) for (const slug of c.lessons) {
    const l = lessonFor(lessons.find((x) => x.slug === slug), "pearson");
    assert.ok(!l.blocks.some((b) => b.lang === "pseudocode"), slug);
    assert.doesNotMatch(JSON.stringify([l.blocks, l.terms]), /DECLARE|CALL |ENDIF|ENDWHILE|<-|Cambridge|CAIE/, slug);
    assert.ok(l.quiz.length >= 4 && l.terms.length >= 4, slug);
  }
  for (const l of lessons) assert.ok(!lessonFor(l).blocks.some((b) => b.lang === "pearson"), l.slug);
});
