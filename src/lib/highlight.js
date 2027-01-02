// Splits code into coloured pieces. It only has to look right, so it is a
// pattern for each language and not a full parser.
import { KEYWORDS, TYPES } from "./pearson.js";

const words = (s) => new Set(s.split(" "));
const CAMBRIDGE = words("DECLARE CONSTANT IF THEN ELSE ENDIF CASE OF OTHERWISE ENDCASE FOR TO STEP NEXT WHILE DO ENDWHILE REPEAT UNTIL INPUT OUTPUT PRINT PROCEDURE ENDPROCEDURE FUNCTION ENDFUNCTION RETURNS RETURN CALL BYREF BYVAL AND OR NOT DIV MOD TRUE FALSE TYPE ENDTYPE OPENFILE READFILE WRITEFILE CLOSEFILE READ WRITE APPEND");
const LANGS = {
  pearson: { note: /^#.*/, keys: new Set([...KEYWORDS, "TRUE", "FALSE", "True", "False"]), types: new Set([...TYPES, "DISPLAY", "KEYBOARD", "CARD_READER"]) },
  pseudocode: { note: /^\/\/.*/, keys: CAMBRIDGE, types: words("INTEGER REAL STRING CHAR BOOLEAN DATE ARRAY") },
  python: { note: /^#.*/, keys: words("and as break class continue def del elif else except False finally for from global if import in is lambda None not or pass raise return True try while with"), types: words("int str float bool list dict input print range len self") },
  javascript: { note: /^\/\/.*/, keys: words("const let var function return if else for while do switch case break continue new true false null of in"), types: words("console Number String Math prompt alert") },
  sql: { note: /^--.*/, keys: words("SELECT FROM WHERE ORDER BY ASC DESC AND OR NOT INSERT INTO VALUES UPDATE SET DELETE INNER JOIN ON GROUP AS LIKE CREATE TABLE PRIMARY KEY"), types: words("COUNT SUM AVG MIN MAX INTEGER TEXT") },
  html: { note: /^<!--.*?-->/, tag: /^<\/?[a-zA-Z!][\w-]*|^\/?>/, keys: new Set(), types: new Set() },
};

/** One array of [class, text] pairs for each line. */
export function highlight(code, lang) {
  const L = LANGS[lang];
  return code.split("\n").map((line) => {
    if (!L) return [["", line]];
    const out = [];
    let p = 0, plain = "";
    const add = (cls, text) => { if (plain) out.push(["", plain]); plain = ""; out.push([cls, text]); p += text.length; };
    while (p < line.length) {
      const rest = line.slice(p);
      let m;
      if ((m = rest.match(L.note))) add("tk-note", m[0]);
      else if (L.tag && (m = rest.match(L.tag))) add("tk-key", m[0]);
      else if ((m = rest.match(/^(["'“‘])[^"'”’]*["'”’]/))) add("tk-text", m[0]);
      else if ((m = rest.match(/^\d+(\.\d+)?/))) add("tk-num", m[0]);
      else if ((m = rest.match(/^[A-Za-z_]\w*/))) {
        const w = m[0];
        if (L.keys.has(w)) add("tk-key", w); else if (L.types.has(w)) add("tk-type", w);
        else if (!L.tag && /^\s*\(/.test(rest.slice(w.length))) add("tk-call", w);
        else { plain += w; p += w.length; }
      } else { plain += rest[0]; p++; }
    }
    if (plain || !out.length) out.push(["", plain]);
    return out;
  });
}
