import React, { useState } from "react";
import { Mistake, useDraft } from "./Editor";
import { BASES, convert, divisions, readNumber } from "../lib/numbers";

const Result = ({ label, value }) => (
  <div className="min-w-0 border-t-2 border-sea pt-3"><dt className="text-sm text-muted">{label}</dt><dd className="mt-1 break-all font-mono text-2xl font-semibold">{value}</dd></div>
);

export default function Numbers() {
  const [text, setText] = useDraft("numbers", undefined, "156");
  const [base, setBase] = useState("denary");
  let n, error;
  try { n = readNumber(text, base); } catch (e) { error = e.message; }
  const c = error ? null : convert(n);
  const flip = (i) => {
    const bits = c.binary.split(""); bits[i] = bits[i] === "1" ? "0" : "1";
    setBase("binary"); setText(bits.join(""));
  };
  const change = (b) => {
    if (c) setText(b === "denary" ? String(n) : b === "binary" ? c.binary : c.hexadecimal);
    setBase(b);
  };
  const on = c ? c.binary.split("").map((bit, i) => (bit === "1" ? 2 ** (c.width - 1 - i) : 0)).filter(Boolean) : [];
  return (
    <div className="space-y-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <fieldset>
          <legend className="text-sm font-medium">Convert from</legend>
          <div className="mt-1.5 flex gap-2">
            {Object.keys(BASES).map((b) => <button key={b} type="button" aria-pressed={base === b} onClick={() => change(b)} className={`min-h-[44px] flex-1 rounded-xl px-2 text-sm font-medium capitalize ${base === b ? "bg-solid text-onsolid" : "bg-mist"}`}>{b}</button>)}
          </div>
        </fieldset>
        <label className="block"><span className="text-sm font-medium">Number</span>
          <input value={text} onChange={(e) => setText(e.target.value)} spellCheck="false" autoCapitalize="characters" className="field mt-1.5 font-mono text-lg" /></label>
      </div>
      {error ? <Mistake>{error}</Mistake> : <>
        <dl className="grid gap-6 sm:grid-cols-3">
          <Result label="Denary" value={n} /><Result label="Binary" value={c.binary.match(/.{4}/g).join(" ")} /><Result label="Hexadecimal" value={c.hexadecimal} />
        </dl>
        <section>
          <h2 className="text-xl">Place values</h2>
          <p className="mt-1 text-muted">Press a bit to flip it.</p>
          <div className="mt-3 grid max-w-3xl grid-cols-8 gap-1.5 sm:gap-2">
            {c.binary.split("").map((bit, i) => (
              <button key={i} type="button" onClick={() => flip(i)} aria-label={`The ${2 ** (c.width - 1 - i)} bit is ${bit}`} className={`rounded-xl py-3 text-center ${bit === "1" ? "bg-marigold text-abyss" : "bg-mist"}`}>
                <span className="block text-[11px] sm:text-sm">{2 ** (c.width - 1 - i)}</span><span className="block font-mono text-2xl font-semibold">{bit}</span>
              </button>
            ))}
          </div>
          <p className="mt-4 font-mono">{on.length ? `${on.join(" + ")} = ${c.unsigned}` : "Every bit is 0, so the number is 0."}</p>
          {c.signed < 0 && <p className="mt-2">As a two's complement number, the leftmost bit is worth -{2 ** (c.width - 1)}, so this is <strong className="font-semibold">{c.signed}</strong>.</p>}
        </section>
        <div className="grid gap-8 md:grid-cols-2">
          {n >= 0 && <section>
            <h2 className="text-xl">Dividing by 2</h2>
            <p className="mt-1 text-muted">Read the remainders from the bottom up.</p>
            <table className="grid-table mt-3 font-mono"><thead><tr><th scope="col">Divide</th><th scope="col">Result</th><th scope="col">Remainder</th></tr></thead>
              <tbody>{divisions(n).map((d, i) => <tr key={i}><td>{d.n} ÷ 2</td><td>{d.half}</td><td className="font-bold">{d.left}</td></tr>)}</tbody></table>
          </section>}
          <section>
            <h2 className="text-xl">Four bits at a time</h2>
            <p className="mt-1 text-muted">Each group of four bits is one hexadecimal digit.</p>
            <table className="grid-table mt-3 font-mono"><thead><tr><th scope="col">Bits</th><th scope="col">Denary</th><th scope="col">Hexadecimal</th></tr></thead>
              <tbody>{c.binary.match(/.{4}/g).map((b, i) => <tr key={i}><td>{b}</td><td>{parseInt(b, 2)}</td><td className="font-bold">{parseInt(b, 2).toString(16).toUpperCase()}</td></tr>)}</tbody></table>
          </section>
        </div>
      </>}
    </div>
  );
}
