import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { COURSES } from "../src/lib/catalogue.js";
import { scenesFor } from "../src/lib/scenes.js";

test("every topic has a picture that exists", () => {
  const source = readFileSync(new URL("../src/ui/Scene.jsx", import.meta.url), "utf8");
  for (const course of COURSES) for (const paper of course.papers) for (const name of scenesFor(paper.topics.map((t) => t.title))) assert.match(source, new RegExp(`^  ${name}: \\{ beats`, "m"), `${course.path}: ${name}`);
});

test("words inside longer words don't pick the wrong picture", () => {
  assert.deepEqual(scenesFor(["Data representation", "Presentations", "File management"]), ["numbers", "page", "disk"]);
});
