import test from "node:test";
import assert from "node:assert/strict";
import { replay, run } from "../src/lib/pearson.js";

const out = (src, options) => { const r = run(src, options); assert.equal(r.error, null, JSON.stringify(r.error)); return r.output; };
const err = (src, options) => run(src, options).error?.message;

test("the command set's own forms", () => {
  assert.deepEqual(out("CONST REAL PI\nSET PI TO 3.14159\nSEND PI TO DISPLAY"), ["3.14159"]);
  assert.deepEqual(out("IF 1 = 1 THEN\nSEND 'yes' TO DISPLAY\nELSE\nSEND 'no' TO DISPLAY\nEND IF"), ["yes"]);
  assert.deepEqual(out("SET F TO 0\nWHILE F < 2 DO\nSET F TO F + 1\nSEND F TO DISPLAY\nEND WHILE"), ["1", "2"]);
  assert.deepEqual(out("SET N TO 0\nREPEAT\nSET N TO N + 1\nUNTIL N = 3\nSEND N TO DISPLAY"), ["3"]);
  assert.deepEqual(out("SET N TO 98\nREPEAT 100 - N TIMES\nSEND '*' TO DISPLAY\nEND REPEAT"), ["*", "*"]);
  assert.deepEqual(out("SET A TO [5, 6]\nFOR I FROM 0 TO LENGTH(A) - 1 DO\nSEND A[I] TO DISPLAY\nEND FOR"), ["5", "6"]);
  assert.deepEqual(out("FOR I FROM (LENGTH ([1,2,3]) - 1) TO 0 STEP -1 DO\nSEND I TO DISPLAY\nEND FOR"), ["2", "1", "0"]);
  assert.deepEqual(out("SET W TO ['The', 'sky']\nSET S TO ''\nFOR EACH Word FROM W DO\nSET S TO S & Word & ' '\nEND FOREACH\nSEND S TO DISPLAY"), ["The sky "]);
  assert.deepEqual(out("PROCEDURE Show (A, B)\nBEGIN PROCEDURE\nSEND A & B TO DISPLAY\nEND PROCEDURE\nFUNCTION Add (X, Y)\nBEGIN FUNCTION\nRETURN X + Y\nEND FUNCTION\nShow (Add (2, 3), '!')"), ["5!"]);
  assert.deepEqual(out("SEND 7 MOD 3 & ' ' & 7 DIV 2 & ' ' & 2 ^ 3 & ' ' & 7 / 2 TO DISPLAY # note"), ["1 3 8 3.5"]);
});
test("styles used in past papers", () => {
  assert.deepEqual(out('SET Fred TO 18\nSEND ("Age: ", Fred) TO DISPLAY\nSEND (Fred & "!") TO DISPLAY'), ["Age: 18", "18!"]);
  assert.deepEqual(out("FUNCTION f (n)\nRETURN n * 2\nEND FUNCTION\nSET r TO True\nIF r = TRUE\nTHEN\nSEND f (4) TO DISPLAY\nEND IF"), ["8"]);
  assert.deepEqual(out("IF NOT (1 > 2) AND ((1 = 1) OR (2 = 3)) THEN\nSEND “ok” TO DISPLAY\nEND IF"), ["ok"]);
});
test("input types", () => {
  assert.deepEqual(out("RECEIVE a FROM (INTEGER) KEYBOARD\nRECEIVE b FROM (STRING) CARD_READER\nSEND a + 1 & b TO DISPLAY", { inputs: ["4", "7"] }), ["57"]);
  assert.match(err("RECEIVE a FROM (INTEGER) KEYBOARD", { inputs: ["x"] }), /whole number/);
  assert.match(err("RECEIVE a FROM (INTEGER) KEYBOARD"), /one more line/);
  assert.match(err("RECEIVE a FROM KEYBOARD"), /what type/);
});
test("arrays", () => {
  assert.deepEqual(out("SET A TO [1, 2]\nSET B TO A\nSET B[0] TO 9\nSET A TO A & 3\nSEND A TO DISPLAY\nSEND B TO DISPLAY"), ["[1, 2, 3]", "[9, 2]"]);
  assert.deepEqual(out("SET G[1, 2] TO 5\nSEND G[1, 2] TO DISPLAY\nSET H TO [[1, 2], [3, 4]]\nSEND H[1, 0] & H[0][1] TO DISPLAY"), ["5", "32"]);
  assert.deepEqual(out("SET Name TO 'Sara'\nSEND Name[0] & LENGTH (Name) TO DISPLAY"), ["S4"]);
  assert.match(err("SET A TO [1, 2]\nSEND A[2] TO DISPLAY"), /0 to 1/);
  assert.match(err("SET A TO [1, 2]\nSET A[2] TO 1"), /0 to 1.*&/);
  assert.match(err("SEND A[0] TO DISPLAY"), /doesn't have a value/);
});
test("scope: new names are local, outside names are shared, arrays are passed whole", () => {
  assert.deepEqual(out("SET total TO 1\nPROCEDURE p (n)\nBEGIN PROCEDURE\nSET total TO total + n\nSET inside TO 5\nEND PROCEDURE\np (4)\nSEND total TO DISPLAY"), ["5"]);
  assert.match(err("PROCEDURE p ()\nBEGIN PROCEDURE\nSET inside TO 5\nEND PROCEDURE\np ()\nSEND inside TO DISPLAY"), /inside doesn't/);
  assert.deepEqual(out("PROCEDURE z (arr)\nBEGIN PROCEDURE\nSET arr[0] TO 0\nEND PROCEDURE\nSET A TO [7]\nz (A)\nSEND A[0] TO DISPLAY"), ["0"]);
});
test("files", () => {
  const r = run("READ in.txt Line\nREAD in.txt Line\nWRITE out.txt Line, 5, 'x'\nWRITE out.txt 'end'", { files: { "in.txt": "a\nb\n" } });
  assert.equal(r.error, null); assert.equal(r.files["out.txt"], "b,5,x\nend");
  assert.match(err("READ no.txt L"), /no file/); assert.match(err("READ a.txt L", { files: { "a.txt": "" } }), /no more records/);
});
test("trace table and steps", () => {
  const r = run("SET c TO 0\nFOR i FROM 1 TO 2 DO\nSET c TO c + i\nEND FOR\nSEND c TO DISPLAY");
  assert.deepEqual(r.trace.rows, [{ c: "0", i: "1" }, { c: "1", i: "2" }, { c: "3", DISPLAY: "3" }]);
  assert.deepEqual(r.steps.map((s) => s.line), [1, 2, 3, 2, 3, 5]);
  const at = replay(r.steps, 4);
  assert.deepEqual(at.variables.map((v) => [v.name, v.value, v.changed]), [["c", "3", true], ["i", "2", false]]);
  const f = run("FUNCTION d (n)\nSET m TO n * 2\nRETURN m\nEND FUNCTION\nSET x TO d (4)\nSEND x TO DISPLAY");
  assert.deepEqual(f.steps.map((s) => s.line), [5, 1, 2, 3, 5, 6]);
  assert.deepEqual(replay(f.steps, 3).variables.map((v) => v.scope + v.name), ["dn", "dm"]);
  assert.deepEqual(replay(f.steps, 4).variables.map((v) => v.name + v.value), ["x8"]);
});
test("helpful errors", () => {
  assert.match(err("x <- 5"), /SET x TO/); assert.match(err("x = 5"), /SET x TO/); assert.match(err("OUTPUT 5"), /SEND/);
  assert.match(err("INPUT x"), /RECEIVE/); assert.match(err("DECLARE x : INTEGER"), /":"|aren't declared/); assert.match(err("set x TO 5"), /capitals: SET/);
  assert.match(err("IF 1 = 1 THEN\nSEND 1 TO DISPLAY"), /END IF/); assert.match(err("IF 1 == 1 THEN"), /one = sign/);
  assert.match(err("WHILE TRUE DO\nEND WHILE"), /too long/); assert.match(err("SEND 'a' + 1 TO DISPLAY"), /&/);
  assert.match(err("CONST INTEGER A\nSET A TO 1\nSET A TO 2"), /once/); assert.match(err("REPEAT\nSET x TO 1\nEND REPEAT"), /UNTIL/);
  assert.match(err("FUNCTION f (n)\nSET x TO n\nEND FUNCTION\nSET y TO f (1)"), /RETURN/); assert.match(err("SET x TO len ('a')"), /LENGTH/);
  assert.match(err("IF 1 = 1 THEN\nSET a TO 1\nEND WHILE"), /END IF/); assert.match(err("SEND 1 / 0 TO DISPLAY"), /zero/);
  assert.match(err("FUNCTION f (n)\nRETURN f (n)\nEND FUNCTION\nSET y TO f (1)"), /300 times/);
  assert.match(err("SET a TO '5'\nIF a = 5 THEN\nEND IF"), /compare text with a number/);
});
test("notes, not errors, for small slips", () => {
  const r = run("SET Total TO 1\nIF total = 1 THEN\nSEND Total TO DISPLAY\nENDIF");
  assert.equal(r.error, null); assert.equal(r.notes.length, 2);
});
