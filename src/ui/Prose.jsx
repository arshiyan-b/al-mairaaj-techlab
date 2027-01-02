import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Play } from "lucide-react";
import { run } from "../lib/pseudocode";
import { run as runPearson } from "../lib/pearson";
import Code from "./Code";
import { TOOL_FOR, findTool, toolPath } from "../data/tools";
import { useBoard } from "./bits";

/** **bold** and `code` inside a line of text. */
export function Inline({ text }) {
  return text.split(/(`[^`]+`|\*\*.+?\*\*)/).map((part, i) => {
    if (part.startsWith("`") && part.length > 2) return <code key={i}>{part.slice(1, -1)}</code>;
    if (part.startsWith("**") && part.length > 4) return <strong key={i} className="font-semibold">{part.slice(2, -2)}</strong>;
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

const LANGUAGE = { pseudocode: "Pseudocode", pearson: "Pearson pseudocode", python: "Python", sql: "SQL", html: "HTML", javascript: "JavaScript", logic: "Logic expression" };
const RUN = { pseudocode: run, pearson: (code, inputs) => runPearson(code, { inputs }) };

function CodeBlock({ lang, code, inputs }) {
  const [output, setOutput] = useState(null);
  const tool = findTool(TOOL_FOR[lang]), board = useBoard();
  const show = () => { const r = RUN[lang](code, inputs); setOutput(r.error ? [...r.output, r.error.message] : r.output); };
  return (
    <figure className="overflow-hidden rounded-2xl border border-line bg-abyss text-[#eff1ff]">
      <figcaption className="flex flex-wrap items-center gap-2 border-b border-white/10 bg-panel px-4 py-2 text-[0.9375rem] text-haze">
        <span className="mr-auto">{LANGUAGE[lang]}{inputs.length > 0 && <span>, with inputs {inputs.join(", ")}</span>}</span>
        {RUN[lang] && <button type="button" onClick={show} className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-marigold px-4 font-semibold text-abyss"><Play className="h-3.5 w-3.5" aria-hidden="true" /> Run</button>}
        {tool && <Link to={toolPath(tool, board?.id)} state={{ code, inputs, lang }} className="inline-flex min-h-[36px] items-center rounded-full bg-white/10 px-4 font-semibold text-[#eff1ff] hover:bg-white/20">Edit and run</Link>}
      </figcaption>
      <Code code={code} lang={lang} className="p-4" />
      {output && (
        <div role="status" className="border-t border-white/10 px-4 py-3">
          <p className="text-sm text-haze">Output</p>
          <pre className="mt-1 whitespace-pre-wrap font-mono text-sm leading-6">{output.join("\n")}</pre>
        </div>
      )}
    </figure>
  );
}

export function Table({ rows }) {
  const [head, ...body] = rows;
  return (
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Table">
      <table className="grid-table">
        <thead><tr>{head.map((c, i) => <th key={i} scope="col"><Inline text={c} /></th>)}</tr></thead>
        <tbody>{body.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}><Inline text={c} /></td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

export default function Prose({ blocks }) {
  return (
    <div className="prose-lab max-w-[44rem]">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "heading": return <h2 key={i}>{b.text}</h2>;
          case "quote": return <blockquote key={i}><Inline text={b.text} /></blockquote>;
          case "table": return <Table key={i} rows={b.rows} />;
          case "list": return <ul key={i}>{b.items.map((t, j) => <li key={j}><Inline text={t} /></li>)}</ul>;
          case "steps": return <ol key={i}>{b.items.map((t, j) => <li key={j}><Inline text={t} /></li>)}</ol>;
          case "code": return <CodeBlock key={i} {...b} />;
          default: return <p key={i}><Inline text={b.text} /></p>;
        }
      })}
    </div>
  );
}
