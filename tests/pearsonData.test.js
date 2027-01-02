import test from "node:test";
import assert from "node:assert/strict";
import { run } from "../src/lib/pearson.js";
import { EXAMPLES, GROUPS } from "../src/data/pearsonExamples.js";
import { COMMANDS } from "../src/data/pearsonCommands.js";
import { PAPERS } from "../src/data/pearsonPapers.js";
import { findCourse } from "../src/lib/catalogue.js";

const points = new Set(findCourse("pearson", "igcse-computer-science").topics.flatMap((t) => t.points.map((p) => p.number)));
const clean = (r, what) => { assert.equal(r.error, null, `${what}: ${JSON.stringify(r.error)}`); assert.deepEqual(r.notes, [], what); assert.ok(r.output.length, what); };

test("every example runs cleanly and points at real places", () => {
  assert.equal(new Set(EXAMPLES.map((e) => e.id)).size, EXAMPLES.length);
  for (const e of EXAMPLES) {
    clean(run(e.code, e), e.id);
    assert.ok(GROUPS.some((g) => g.id === e.group), e.id);
    for (const p of e.points) assert.ok(points.has(p), `${e.id} ${p}`);
    for (const l of e.like) assert.ok(PAPERS.some((p) => p.id === l), `${e.id} ${l}`);
    assert.equal(!!e.hunt, e.group === "hunt", e.id);
  }
  for (const g of GROUPS) assert.ok(EXAMPLES.some((e) => e.group === g.id), g.id);
});
test("examples give the right answers", () => {
  const last = (id, inputs) => { const e = EXAMPLES.find((x) => x.id === id); return run(e.code, { ...e, inputs: inputs || e.inputs }).output.at(-1); };
  const want = { rickshaw: "The fare is Rs 185", minutes: "3 hours and 20 minutes", fence: "Panels needed: 19", tickets: "Total: Rs 4200", average: "Average: 75", vowels: "computing has 3 vowels",
    initials: "ANK", username: "fat104a", total: "Average: 71", "above-below": "Frost: 2, no frost: 4", "reverse-copy": "['d', 'c', 'b', 'a']", "reverse-swap": "[42, 23, 16, 15, 8, 4]",
    sales: "All shops: 1215", prime: "19", pattern: "B204 is valid: TRUE", linear: "Noor is at position 3", binary: "Found at position 5", bubble: "[10, 13, 14, 29, 37]",
    merge: "[4, 7, 9, 11, 30, 42, 50]", "to-binary": "156 is 10011100", "to-denary": "45", rle: "3W2B3W", caesar: "PHHW DW QRRQ", savings: "Weeks needed: 4", passwords: "Passwords to change: 2",
    "hunt-average": "Average: 39.6666666667", "hunt-box": "Use the 5 kg box", "hunt-count": "Red cars: 2" };
  for (const [id, answer] of Object.entries(want)) assert.equal(last(id), answer, id);
  assert.equal(last("rail-fence", ["ABCDEFGHI"]), "AEIBDFHCG");
  assert.equal(last("binary", ["13"]), "Not in the list"); assert.equal(last("linear", ["x"]), "x is not in the list");
  assert.equal(last("pattern", ["BX04"]), "BX04 is valid: FALSE"); assert.equal(last("pattern", ["b204"]), "b204 is valid: FALSE");
});
test("every command example runs cleanly", () => { for (const g of COMMANDS) for (const c of g.items) clean(run(c.code, c), c.form); });
