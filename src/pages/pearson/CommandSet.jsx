import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FileText, Play } from "lucide-react";
import { PLAYGROUND, PearsonNav } from "./shared";
import Code from "../../ui/Code";
import { useTitle } from "../../ui/bits";
import { CHOICES, COMMANDS, COMMAND_SET_URL } from "../../data/pearsonCommands";
import { run } from "../../lib/pearson";

function Command({ item }) {
  const [output, setOutput] = useState(null);
  return (
    <li className="card grid grid-cols-[minmax(0,1fr)] gap-5 p-6 lg:grid-cols-[repeat(2,minmax(0,1fr))] lg:gap-8">
      <div className="min-w-0">
        <Code code={item.form} lang="pearson" className="rounded-xl bg-abyss p-4" />
        <p className="mt-4">{item.note}</p>
      </div>
      <div className="overflow-hidden rounded-xl border border-line bg-abyss text-[#eff1ff]">
        <div className="flex flex-wrap items-center gap-2 border-b border-white/10 bg-panel px-4 py-2">
          <span className="mr-auto text-haze">Example{item.inputs && `, with input ${item.inputs.join(", ")}`}</span>
          <button type="button" onClick={() => setOutput(run(item.code, item).output)} className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-marigold px-4 font-semibold text-abyss"><Play className="h-3.5 w-3.5" aria-hidden="true" /> Run</button>
          <Link to={PLAYGROUND} state={{ code: item.code, inputs: item.inputs || [], files: item.files }} className="inline-flex min-h-[36px] items-center rounded-full bg-white/10 px-4 font-semibold hover:bg-white/20">Edit</Link>
        </div>
        <Code code={item.code} lang="pearson" className="p-4" />
        {output && <pre role="status" className="whitespace-pre-wrap border-t border-white/10 px-4 py-3 font-mono text-[0.9375rem] leading-6 text-marigold">{output.join("\n")}</pre>}
      </div>
    </li>
  );
}

export default function CommandSet() {
  useTitle("Pearson pseudocode command set");
  return (
    <div className="b-pearson">
      <PearsonNav />
      <div className="wrap pt-10">
        <h1 className="text-5xl sm:text-6xl">Pearson's command set</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">The pseudocode that 4CP0 papers are written in. You are given Pearson's sheet with the paper, so learn to find your way around it.</p>
        <p className="mt-3"><a href={COMMAND_SET_URL} target="_blank" rel="noopener" className="link inline-flex items-center gap-2"><FileText className="h-4 w-4" aria-hidden="true" /> Pearson's own sheet (PDF)</a></p>
        <nav aria-label="Groups of commands" className="mt-7 flex flex-wrap gap-2">{COMMANDS.map((g) => <a key={g.id} href={`#${g.id}`} className="chip">{g.title}</a>)}</nav>
        {COMMANDS.map((g) => (
          <section key={g.id} id={g.id} className="pt-14"><h2 className="text-3xl">{g.title}</h2><ul className="mt-5 space-y-5">{g.items.map((item) => <Command key={item.form} item={item} />)}</ul></section>
        ))}
        <section className="pt-14">
          <h2 className="text-3xl">Where the sheet doesn't say</h2>
          <p className="mt-3 max-w-2xl text-muted">The command set leaves a few details open. This is what the playground does.</p>
          <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-6">{CHOICES.map((c) => <li key={c}>{c}</li>)}</ul>
        </section>
      </div>
    </div>
  );
}
