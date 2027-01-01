import test from "node:test";
import assert from "node:assert/strict";
import { run } from "../src/lib/pseudocode.js";
import { parseLogic, truthTable } from "../src/lib/logic.js";
import { convert, divisions, readNumber } from "../src/lib/numbers.js";

const out = (src, inputs, files) => { const r = run(src, inputs, files); assert.equal(r.error, null, JSON.stringify(r.error)); return r.output; };
const err = (src, inputs) => run(src, inputs).error;

test("loops, totals and trace", () => {
  const r = run("DECLARE Total : INTEGER\nTotal <- 0\nFOR I <- 1 TO 3\n  Total ← Total + I\nNEXT I\nOUTPUT \"Sum \", Total");
  assert.deepEqual(r.output, ["Sum 6"]);
  assert.deepEqual(r.trace.columns, ["Total", "I", "OUTPUT"]);
  assert.deepEqual(r.trace.rows, [{ Total: "0", I: "1" }, { Total: "1", I: "2" }, { Total: "3", I: "3" }, { Total: "6", OUTPUT: "Sum 6" }]);
});
test("selection", () => {
  const src = "DECLARE M : INTEGER\nINPUT M\nIF M >= 50\n  THEN\n    OUTPUT \"Pass\"\n  ELSE\n    OUTPUT \"Fail\"\nENDIF\nCASE OF M\n  0 TO 9 : OUTPUT \"low\"\n  50, 51 : OUTPUT \"mid\"\n    OUTPUT \"again\"\n  OTHERWISE OUTPUT \"other\"\nENDCASE";
  assert.deepEqual(out(src, ["50"]), ["Pass", "mid", "again"]);
  assert.deepEqual(out(src, ["3"]), ["Fail", "low"]);
  assert.deepEqual(out(src, ["77"]), ["Pass", "other"]);
});
test("while, repeat, STEP down", () => {
  assert.deepEqual(out("X <- 5\nWHILE X > 3 DO\nX <- X - 1\nENDWHILE\nREPEAT\nX <- X * 2\nUNTIL X > 10\nOUTPUT X\nFOR I <- 3 TO 1 STEP -1\nOUTPUT I\nNEXT I"), ["12", "3", "2", "1"]);
});
test("arrays, 2D arrays and bubble sort", () => {
  assert.deepEqual(out(`DECLARE A : ARRAY[1:4] OF INTEGER
DECLARE G : ARRAY[1:2, 1:2] OF CHAR
G[2,1] <- 'x'
A[1] <- 4
A[2] <- 1
A[3] <- 3
A[4] <- 2
REPEAT
  Swapped <- FALSE
  FOR I <- 1 TO 3
    IF A[I] > A[I + 1] THEN
      T <- A[I]
      A[I] <- A[I + 1]
      A[I + 1] <- T
      Swapped <- TRUE
    ENDIF
  NEXT I
UNTIL NOT Swapped
OUTPUT A[1], A[2], A[3], A[4], G[2,1]`), ["1234x"]);
});
test("procedures, functions, BYREF, recursion", () => {
  assert.deepEqual(out(`PROCEDURE Swap(BYREF A : INTEGER, B : INTEGER)
  DECLARE T : INTEGER
  T <- A
  A <- B
  B <- T
ENDPROCEDURE
FUNCTION Fact(N : INTEGER) RETURNS INTEGER
  IF N <= 1 THEN
    RETURN 1
  ENDIF
  RETURN N * Fact(N - 1)
ENDFUNCTION
X <- 1
Y <- 2
CALL Swap(X, Y)
OUTPUT X, Y, " ", Fact(5)`), ["21 120"]);
  assert.match(err("FUNCTION F(N : INTEGER) RETURNS INTEGER\nRETURN F(N)\nENDFUNCTION\nOUTPUT F(1)").message, /base case/);
});
test("operators and built-ins", () => {
  assert.deepEqual(out("OUTPUT 7 DIV 2, \" \", MOD(7, 2), \" \", 2 ^ 3, \" \", 1 + 2 * 3, \" \", -2 + 5"), ["3 1 8 7 3"]);
  assert.deepEqual(out("OUTPUT LENGTH(\"Lahore\"), UCASE(\"ab\"), SUBSTRING(\"Karachi\", 1, 3), RIGHT(\"abc\", 2), ROUND(2.345, 2), INT(3.9)"), ["6ABKarbc2.353"]);
  assert.deepEqual(out("OUTPUT \"a\" & \"b\", 0.1 + 0.2, NOT (1 = 2) AND TRUE"), ["ab0.3TRUE"]);
});
test("records and files", () => {
  assert.deepEqual(out("TYPE Student\nDECLARE Name : STRING\nDECLARE Mark : INTEGER\nENDTYPE\nDECLARE S : ARRAY[1:2] OF Student\nS[1].Name <- \"Ali\"\nS[1].Mark <- 9\nS[2] <- S[1]\nS[2].Name <- \"Sara\"\nOUTPUT S[1].Name, S[2].Name, S[2].Mark"), ["AliSara9"]);
  assert.deepEqual(out("OPENFILE \"a.txt\" FOR WRITE\nWRITEFILE \"a.txt\", \"one\"\nWRITEFILE \"a.txt\", \"two\"\nCLOSEFILE \"a.txt\"\nOPENFILE \"a.txt\" FOR READ\nWHILE NOT EOF(\"a.txt\") DO\nREADFILE \"a.txt\", L\nOUTPUT L\nENDWHILE"), ["one", "two"]);
});
test("helpful errors", () => {
  assert.deepEqual(err("X = 3"), { line: 1, message: "Use ← (type <-) to store a value. The = sign compares two values." });
  assert.match(err("output 3").message, /capitals/);
  assert.match(err("DECLARE X : INTEGER\nX <- 2.5").message, /INTEGER/);
  assert.match(err("DECLARE A : ARRAY[1:3] OF INTEGER\nA[4] <- 1").message, /1 to 3/);
  assert.match(err("WHILE TRUE DO\nENDWHILE").message, /never ends/);
  assert.match(err("IF 1 = 1 THEN\nOUTPUT 1").message, /ENDIF/);
  assert.match(err("INPUT X").message, /inputs box/);
  assert.match(err("OUTPUT \"a\" + 1").message, /&/);
  assert.equal(err("X <- 1\n\nOUTPUT Y").line, 3);
  assert.match(err("CONSTANT P <- 3\nP <- 4").message, /constant/);
});
test("logic", () => {
  const outs = (s) => truthTable(parseLogic(s)).rows.map((r) => r.out).join("");
  assert.equal(outs("A AND NOT B"), "0010");
  assert.equal(outs("X = (A NOR B) XOR C"), "10010101".split("").map((_, i) => [1, 0, 0, 1, 0, 1, 0, 1][i]).join(""));
  assert.equal(outs("A.B + C'"), "10101011");
  assert.equal(outs("A NAND B"), "1110");
  assert.throws(() => parseLogic("A AND"), /too early/);
  assert.throws(() => parseLogic("A B"), /gate before/);
});
test("numbers", () => {
  assert.equal(convert(readNumber("156", "denary")).binary, "10011100");
  assert.equal(convert(readNumber("9c", "hexadecimal")).unsigned, 156);
  assert.equal(convert(-100).binary, "10011100");
  assert.equal(convert(300).hexadecimal, "012C");
  assert.deepEqual(divisions(6).map((d) => d.left), [0, 1, 1]);
  assert.throws(() => readNumber("102", "binary"));
});
