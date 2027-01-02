import React, { useEffect, useRef, useState } from "react";
import { useMoving } from "../lib/motion";

// Small moving pictures for cards. Each one shows its subject really working: the
// bars are a bubble sort, the gate is an AND gate, the cipher is a shift of three.
//
// A picture is a function of `n`, a beat that counts from 0 to `beats - 1` and
// starts again. CSS glides between beats (.mv in index.css). `rest` is the beat to
// show when the site is still, so pick one that makes sense as a drawing.
// The drawing area is 240 by 110.

const At = ({ x = 0, y = 0, o = 1, children }) => <g className="mv" style={{ transform: `translate(${x}px, ${y}px)`, opacity: o }}>{children}</g>;
const Word = ({ x, y, children, className = "fill-ink", ...rest }) => <text x={x} y={y} className={`mv ${className}`} {...rest}>{children}</text>;
const Tile = ({ x, y, w = 30, h = 30, on, children }) => (
  <g><rect x={x} y={y} width={w} height={h} rx="7" className={`mv ${on ? "fill-marigold" : "fill-board/25"}`} /><Word x={x + w / 2} y={y + h / 2 + 5.5} textAnchor="middle" className={on ? "fill-onsolid" : "fill-ink"}>{children}</Word></g>
);

// Bubble sort, worked out once: where each bar stands, and the two being compared
const BARS = [5, 3, 6, 2, 4];
const SORT = (() => {
  const a = BARS.map((_, i) => i), steps = [{ order: [...a], pair: [] }];
  for (let end = a.length - 1; end > 0; end--) for (let i = 0; i < end; i++) {
    steps.push({ order: [...a], pair: [a[i], a[i + 1]] });
    if (BARS[a[i]] > BARS[a[i + 1]]) { [a[i], a[i + 1]] = [a[i + 1], a[i]]; steps.push({ order: [...a], pair: [a[i], a[i + 1]] }); }
  }
  return [...steps, ...Array(3).fill({ order: [...a], pair: [], done: true })];
})();

const LINES = [[0, 64], [0, 92], [16, 70], [16, 54], [0, 46]];
const TRACE = [[0, 0], [1, 0], [2, 0], [3, 5], [1, 5], [2, 5], [3, 12], [1, 12], [2, 12], [3, 20], [4, 20], [4, 20]];
const TABLE = [1, 1, 2, 3, 3, 6];
const TYPED = 'print("Salaam")';
const MARKS = [["Ali", 62], ["Hira", 85], ["Omar", 47], ["Zoya", 91]];
const NODES = [[28, 55], [88, 22], [84, 90], [152, 22], [156, 88], [212, 55]];
const WIRES = [[0, 1], [0, 2], [1, 3], [2, 4], [1, 4], [2, 3], [3, 5], [4, 5]];
const ROUTES = [0, 1, 3, 5, 5, 0, 2, 4, 5, 5, 0, 1, 4, 5, 5];
const PLAIN = "HELLO", shift = (c) => String.fromCharCode(((c.charCodeAt(0) - 65 + 3) % 26) + 65);
const LIST = [4, 7, 2, 9, 5];
const HEART = ["0110110", "1111111", "1111111", "0111110", "0011100", "0001000"];
const SOUND = [30, 52, 66, 58, 34, 18, 22, 44, 62, 48];
const BLOCKS = [["IF mark > 50 THEN", "END IF"], ["FOR i FROM 1 TO 5 DO", "END FOR"], ["WHILE n > 0 DO", "END WHILE"], ["REPEAT", "UNTIL n = 0"]];
const CELLS = [12, 8, 20, 15, 9];
const LAYERS = [[40, [25, 55, 85]], [120, [18, 42, 68, 92]], [200, [38, 72]]];

const SCENES = {
  // A program running, with its total changing
  trace: { beats: TRACE.length, ms: 800, rest: 3, draw: (n) => <>
    <At y={TRACE[n][0] * 18}><rect x="12" y="9" width="126" height="18" rx="5" className="fill-marigold/30" /><path d="M17 13l6 5-6 5z" className="fill-marigold" /></At>
    {LINES.map(([x, w], i) => <rect key={i} x={30 + x} y={14 + i * 18} width={w} height="8" rx="4" className={`mv ${TRACE[n][0] === i ? "fill-marigold" : "fill-board/50"}`} />)}
    <rect x="156" y="26" width="70" height="58" rx="10" className="fill-board/20" /><Word x="191" y="46" textAnchor="middle" className="fill-muted small">Total</Word>
    <Word key={TRACE[n][1]} x="191" y="72" textAnchor="middle" className="fill-ink pop big">{TRACE[n][1]}</Word></> },
  // A trace table being filled in
  table: { beats: 10, ms: 700, rest: 6, draw: (n) => <>
    {["i", "total"].map((h, c) => <Word key={h} x={78 + c * 84} y="22" textAnchor="middle" className="fill-board">{h}</Word>)}
    {TABLE.map((v, i) => { const x = 40 + (i % 2) * 84, y = 30 + Math.floor(i / 2) * 25; return (
      <g key={i}><rect x={x} y={y} width="76" height="21" rx="5" className={`mv ${n === i + 1 ? "fill-marigold" : "fill-board/20"}`} /><Word x={x + 38} y={y + 16} textAnchor="middle" className={n === i + 1 ? "fill-onsolid" : "fill-ink"} style={{ opacity: n > i ? 1 : 0 }}>{v}</Word></g>); })}</> },
  python: { beats: TYPED.length + 24, ms: 130, rest: TYPED.length + 4, draw: (n) => <>
    <Word x="18" y="44" className="fill-board">&gt;&gt;&gt;</Word><Word x="54" y="44">{TYPED.slice(0, n)}</Word>
    <rect x={(n > TYPED.length + 2 ? 18 : 54 + Math.min(n, TYPED.length) * 9) + 2} y={n > TYPED.length + 2 ? 84 : 31} width="8" height="17" className="fill-marigold" />
    {n > TYPED.length + 2 && <Word x="18" y="74">Salaam</Word>}</> },
  // WHERE mark > 70: each row is checked, then only the matches stay
  sql: { beats: 9, ms: 750, rest: 5, draw: (n) => <>
    <Word x="120" y="21" textAnchor="middle" className="fill-board">WHERE mark &gt; 70</Word>
    {MARKS.map(([name, mark], i) => { const keep = mark > 70, sorted = n >= 5 && n < 8, place = sorted ? MARKS.slice(0, i).filter((m) => m[1] > 70).length : i; return (
      <At key={name} x={sorted && !keep ? 24 : 0} y={31 + place * 19} o={sorted && !keep ? 0 : n > i && !keep && n < 8 ? 0.35 : 1}><rect x="46" width="148" height="17" rx="5" className={`mv ${n === i + 1 ? "fill-marigold" : n > i && keep && n < 8 ? "fill-board/60" : "fill-board/20"}`} />
        <Word x="56" y="13" className={`small ${n === i + 1 ? "fill-onsolid" : "fill-ink"}`}>{name}</Word><Word x="184" y="13" textAnchor="end" className={`small ${n === i + 1 ? "fill-onsolid" : "fill-ink"}`}>{mark}</Word></At>); })}</> },
  // Tags on the left build the page on the right
  web: { beats: 7, ms: 850, rest: 4, draw: (n) => <>
    {["<h1>", "<p>", "<img>"].map((t, i) => <Word key={t} x="18" y={36 + i * 26} className={n === i + 1 ? "fill-marigold" : "fill-board"} style={{ opacity: n > i ? 1 : 0.3 }}>{t}</Word>)}
    <rect x="92" y="12" width="132" height="86" rx="9" className="fill-board/20" /><path d="M92 25h132" className="stroke-board/40" />{[101, 109, 117].map((x) => <circle key={x} cx={x} cy="18.5" r="2.2" className="fill-board" />)}
    <At x={n > 0 ? 0 : 14} o={n > 0 ? 1 : 0}><rect x="102" y="33" width="76" height="10" rx="4" className="fill-ink" /></At>
    <At x={n > 1 ? 0 : 14} o={n > 1 ? 1 : 0}><rect x="102" y="50" width="54" height="5" rx="2.5" className="fill-muted" /><rect x="102" y="60" width="48" height="5" rx="2.5" className="fill-muted" /><rect x="102" y="70" width="52" height="5" rx="2.5" className="fill-muted" /></At>
    <At x={n > 2 ? 0 : 14} o={n > 2 ? 1 : 0}><rect x="168" y="50" width="46" height="38" rx="5" className="fill-marigold" /><path d="M172 84l12-16 9 10 6-6 11 12z" className="fill-onsolid" /></At></> },
  logic: { beats: 4, ms: 1300, rest: 3, draw: (n) => { const a = n >> 1, b = n & 1, q = a & b, wire = (v) => `mv ${v ? "stroke-marigold" : "stroke-board/50"}`; return <>
    <g fill="none" strokeWidth="4" strokeLinecap="round"><path d="M54 36h42" className={wire(a)} /><path d="M54 74h42" className={wire(b)} /><path d="M148 55h34" className={wire(q)} /></g>
    <path d="M96 22h20a33 33 0 0 1 0 66H96z" strokeWidth="3" className="fill-board/25 stroke-board" /><Word x="118" y="60" textAnchor="middle" className="fill-ink small">AND</Word>
    <Tile x={22} y={21} on={a}>{a}</Tile><Tile x={22} y={59} on={b}>{b}</Tile><circle cx="200" cy="55" r="18" className={`mv ${q ? "fill-marigold" : "fill-board/25"}`} /><Word x="200" y="60.5" textAnchor="middle" className={q ? "fill-onsolid" : "fill-ink"}>{q}</Word></>; } },
  // Counting in binary, with the denary and hexadecimal below
  numbers: { beats: 16, ms: 900, rest: 13, draw: (n) => <>
    {[8, 4, 2, 1].map((v, i) => <g key={v}><Word x={51 + i * 46} y="20" textAnchor="middle" className="fill-muted small">{v}</Word><Tile x={32 + i * 46} y={27} w={38} h={36} on={n & v}>{n & v ? 1 : 0}</Tile></g>)}
    <Word x="78" y="93" textAnchor="middle" className="fill-ink big">{n}</Word><Word x="120" y="91" textAnchor="middle" className="fill-muted">=</Word><Word x="162" y="93" textAnchor="middle" className="fill-board big">{n.toString(16).toUpperCase()}</Word></> },
  sort: { beats: SORT.length, ms: 620, rest: 5, draw: (n) => { const s = SORT[n]; return BARS.map((h, i) => (
    <At key={i} x={28 + s.order.indexOf(i) * 38}><rect y={98 - h * 14} width="30" height={h * 14} rx="6" className={`mv ${s.pair.includes(i) ? "fill-marigold" : s.done ? "fill-good" : "fill-board/60"}`} /><Word x="15" y="91" textAnchor="middle" className={s.pair.includes(i) || s.done ? "fill-onsolid" : "fill-ink"} style={s.done ? { fill: "rgb(var(--page))" } : undefined}>{h}</Word></At>)); } },
  // Looking along an array for the highest value
  array: { beats: 8, ms: 850, rest: 4, draw: (n) => { const at = Math.min(Math.max(n - 1, 0), 4), best = Math.max(...LIST.slice(0, at + 1)); return <>
    {LIST.map((v, i) => <g key={i}><Tile x={25 + i * 39} y={28} w={34} h={32} on={n > 0 && n < 6 && at === i}>{v}</Tile><Word x={42 + i * 39} y="20" textAnchor="middle" className="fill-muted small">{i}</Word></g>)}
    <At x={42 + at * 39} y={66}><path d="M0 0l6 9H-6z" className="fill-marigold" /></At>
    <Word x="96" y="99" textAnchor="middle" className="fill-muted">Highest</Word><Word key={best} x="152" y="100" textAnchor="middle" className="fill-ink big pop">{best}</Word></>; } },
  flow: { beats: 8, ms: 800, rest: 2, draw: (n) => { const [x, y] = [[36, 55], [104, 55], [104, 55], [188, 27], [188, 27], [36, 55], [104, 55], [188, 83]][n], on = (...b) => `mv ${b.includes(n) ? "fill-board/60" : "fill-board/20"}`; return <>
    <path d="M58 55h20M130 55l0 0M104 31V27h54M104 79v4h54" fill="none" strokeWidth="3" className="stroke-board/50" />
    <rect x="14" y="39" width="44" height="32" rx="16" className={on(0, 5)} /><path d="M104 27l28 28-28 28-28-28z" className={on(1, 2, 6)} /><rect x="158" y="12" width="62" height="30" rx="7" className={on(3, 4)} /><rect x="158" y="68" width="62" height="30" rx="7" className={on(7)} />
    <Word x="142" y="20" textAnchor="middle" className="fill-muted small">Y</Word><Word x="142" y="99" textAnchor="middle" className="fill-muted small">N</Word>
    <At x={x} y={y}><circle r="8" className="fill-marigold" /></At></>; } },
  cpu: { beats: 6, ms: 900, rest: 1, draw: (n) => { const stage = n >> 1; return <>
    <path d="M92 48h56M92 66h56" strokeWidth="3" className="stroke-board/40" />
    {[22, 40, 58, 76].map((v) => <path key={v} d={`M${v + 6} 14v8M${v + 6} 80v8`} strokeWidth="3" className="stroke-board/60" />)}
    <rect x="20" y="22" width="72" height="58" rx="9" className={`mv ${stage > 0 ? "fill-board/60" : "fill-board/25"}`} /><Word x="56" y="57" textAnchor="middle">CPU</Word>
    <rect x="148" y="22" width="72" height="58" rx="9" className={`mv ${stage === 0 ? "fill-board/60" : "fill-board/25"}`} /><Word x="184" y="57" textAnchor="middle">RAM</Word>
    <At x={n === 0 ? 98 : n === 1 ? 142 : n === 2 ? 98 : 98} y={n < 2 ? 48 : 66} o={n < 3 ? 1 : 0}><circle r="7" className="fill-marigold" /></At>
    <Word x="120" y="102" textAnchor="middle" className="fill-board small">{["Fetch", "Decode", "Execute"][stage]}</Word></>; } },
  network: { beats: ROUTES.length, ms: 700, rest: 2, draw: (n) => <>
    {WIRES.map(([a, b]) => <path key={`${a}${b}`} d={`M${NODES[a]}L${NODES[b]}`} strokeWidth="3" className="stroke-board/40" />)}
    {NODES.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 5 ? 11 : 16} strokeWidth="3" className={`mv stroke-board ${ROUTES[n] === i ? "fill-board" : "fill-card"}`} />)}
    <At key={Math.floor(n / 5)} x={NODES[ROUTES[n]][0]} y={NODES[ROUTES[n]][1]}><rect x="-9" y="-7" width="18" height="14" rx="3" className="fill-marigold" /><path d="M-8-5L0 1l8-6" fill="none" strokeWidth="2" className="stroke-onsolid" /></At></> },
  // A Caesar cipher: every letter moves on by three
  cipher: { beats: 14, ms: 560, rest: 3, draw: (n) => { const k = n < 7 ? n : 13 - n; return <>
    {[...PLAIN].map((c, i) => <Tile key={i} x={20 + i * 41} y={22} w={36} h={40} on={k > i}>{k > i ? shift(c) : c}</Tile>)}
    <At x={110}><path d={k > 5 ? "M3 84v-5a7 7 0 0 1 14 0v5" : "M3 84v-7a7 7 0 0 1 14 0"} fill="none" strokeWidth="3.5" className="stroke-board" /><rect y="83" width="20" height="16" rx="4" className="fill-board" /></At></>; } },
  // A firewall lets one through and turns one away
  shield: { beats: 6, ms: 750, rest: 1, draw: (n) => { const bad = n >= 3, step = n % 3; return <>
    <path d="M14 55h212" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" className="stroke-board/50" />
    <path d="M120 12l32 11v28c0 24-16 39-32 47-16-8-32-23-32-47V23z" strokeWidth="3" className={`mv stroke-board ${step === 1 ? (bad ? "fill-bad/40" : "fill-good/40") : "fill-board/20"}`} />
    <At key={bad} x={bad ? [26, 74, 26][step] : [26, 120, 214][step]} y={55}>{bad ? <path d="M-8-8L8 8M8-8L-8 8" strokeWidth="5" strokeLinecap="round" className="stroke-bad" /> : <path d="M-9 0l6 7L9-7" fill="none" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" className="stroke-good" />}</At></>; } },
  // Sampling a sound wave
  wave: { beats: 14, ms: 480, rest: 10, draw: (n) => <>
    <path d={`M18 ${92 - SOUND[0]}${SOUND.slice(1).map((v, i) => { const x = 18 + i * 22.5, y = 92 - SOUND[i]; return `C${x + 11} ${y} ${x + 11} ${92 - v} ${x + 22.5} ${92 - v}`; }).join("")}`} fill="none" strokeWidth="3" className="stroke-board" />
    <path d="M12 94h216" strokeWidth="2" className="stroke-board/40" />
    {SOUND.map((v, i) => <g key={i} className="mv" style={{ opacity: n > i ? 1 : 0 }}><path d={`M${18 + i * 22.5} 94V${92 - v}`} strokeWidth="2.5" className="stroke-marigold/60" /><circle cx={18 + i * 22.5} cy={92 - v} r="5" className="fill-marigold" /></g>)}</> },
  // A bitmap drawn one row at a time
  pixels: { beats: 10, ms: 520, rest: 7, draw: (n) => <>{HEART.map((row, y) => <g key={y}>
    {[...row].map((b, x) => <rect key={x} x={20 + x * 15} y={10 + y * 15.3} width="13.5" height="13.5" rx="2.5" className={`mv ${b === "1" && n > y ? "fill-marigold" : "fill-board/20"}`} />)}
    <Word x="224" y={21.5 + y * 15.3} textAnchor="end" className={`tiny ${n === y + 1 ? "fill-marigold" : "fill-board"}`} style={{ opacity: n > y ? 1 : 0.25 }}>{row}</Word></g>)}</> },
  // The same paragraph set left, centred and right
  page: { beats: 3, ms: 1400, rest: 0, draw: (n) => <>
    <rect x="62" y="8" width="116" height="94" rx="8" className="fill-board/20" />
    {[[60, "fill-marigold"], [92, "fill-board/60"], [74, "fill-board/60"], [86, "fill-board/60"], [48, "fill-board/60"]].map(([w, c], i) => <At key={i} x={74 + [0, (92 - w) / 2, 92 - w][n]} y={19 + i * 15.5}><rect width={w} height={i ? 7 : 10} rx="3.5" className={c} /></At>)}</> },
  disk: { beats: 8, ms: 700, rest: 1, draw: (n, turn) => <>
    <g className="mv turn" style={{ transform: `rotate(${turn * 50}deg)`, transformOrigin: "100px 55px" }}>
      <circle cx="100" cy="55" r="46" className="fill-board/25" />{[36, 26].map((r) => <circle key={r} cx="100" cy="55" r={r} fill="none" strokeWidth="1.5" className="stroke-board/50" />)}
      <path d="M100 19a36 36 0 0 1 31 18" fill="none" strokeWidth="9" className="stroke-board" /><path d="M77 67a26 26 0 0 0 20 14" fill="none" strokeWidth="9" className="stroke-good" /><circle cx="100" cy="55" r="9" className="fill-board" /></g>
    <g className="mv" style={{ transform: `rotate(${[0, 0, -11, -11, -4, -4, -15, -15][n]}deg)`, transformOrigin: "200px 92px" }}><path d="M200 92L133 42" strokeWidth="6" strokeLinecap="round" className="stroke-marigold" /><circle cx="200" cy="92" r="11" className="fill-marigold" /></g></> },
  // A key is pressed, the computer works, and a letter appears
  io: { beats: 5, ms: 800, rest: 3, draw: (n, turn) => { const letter = "ABC"[Math.floor(turn / 5) % 3]; return <>
    <path d="M62 55h32M146 55h26" strokeWidth="3" className="stroke-board/50" />
    <At y={n === 0 ? 5 : 0}><rect x="18" y="35" width="44" height="40" rx="9" className={`mv ${n === 0 ? "fill-marigold" : "fill-board/30"}`} /><Word x="40" y="61" textAnchor="middle" className={n === 0 ? "fill-onsolid" : "fill-ink"}>{letter}</Word></At>
    <rect x="94" y="29" width="52" height="52" rx="9" className={`mv ${n === 2 ? "fill-board" : "fill-board/30"}`} />{[0, 1, 2].map((i) => <rect key={i} x="104" y={42 + i * 11} width={[32, 22, 28][i]} height="4.5" rx="2" className="fill-card" />)}
    <rect x="172" y="28" width="52" height="42" rx="6" className="fill-board/30" /><path d="M198 70v12M184 84h28" strokeWidth="4" strokeLinecap="round" className="stroke-board/50" />
    <Word x="198" y="55" textAnchor="middle" className="fill-ink big" style={{ opacity: n > 2 ? 1 : 0 }}>{letter}</Word>
    <At key={Math.floor(turn / 5)} x={[62, 92, 120, 172, 172][n]} y={55} o={n === 1 || n === 3 ? 1 : 0}><circle r="6" className="fill-marigold" /></At></>; } },
  sheet: { beats: 8, ms: 750, rest: 6, draw: (n) => { const cells = CELLS.slice(0, 3), shown = cells.slice(0, Math.min(n, 3)), sum = shown.reduce((a, b) => a + b, 0); return <>
    {["A", "B"].map((c, i) => <Word key={c} x={78 + i * 92} y="19" textAnchor="middle" className="fill-muted small">{c}</Word>)}
    {cells.map((v, r) => <g key={r}><rect x="34" y={26 + r * 19} width="88" height="17" rx="3" className={`mv ${n === r + 1 ? "fill-marigold" : "fill-board/20"}`} /><Word x="114" y={39 + r * 19} textAnchor="end" className={`small ${n === r + 1 ? "fill-onsolid" : "fill-ink"}`}>{v}</Word>
      <rect x="126" y={26 + r * 19} width="88" height="17" rx="3" className="fill-board/10" /><rect x="126" y={26 + r * 19} width={v * 4.2} height="17" rx="3" className="mv fill-board/60" style={{ transform: `scaleX(${n > r ? 1 : 0})`, transformOrigin: "126px 0" }} /></g>)}
    <rect x="34" y="84" width="180" height="19" rx="3" className="fill-board/30" /><Word x="42" y="98" className="fill-board small">=SUM(A1:A3)</Word><Word x="206" y="98.5" textAnchor="end">{sum}</Word></>; } },
  chart: { beats: 9, ms: 700, rest: 6, draw: (n) => { const v = [30, 46, 38, 64, 78]; return <>
    <path d="M30 10v86h186" fill="none" strokeWidth="3" strokeLinecap="round" className="stroke-board/50" />
    {v.map((h, i) => <rect key={i} x={44 + i * 34} y={95 - h} width="22" height={h} rx="4" className="mv fill-board/50" style={{ transform: `scaleY(${n > i ? 1 : 0})`, transformOrigin: "0 95px" }} />)}
    <path d={`M${v.map((h, i) => `${55 + i * 34} ${91 - h}`).join("L")}`} pathLength="1" strokeDasharray="1" fill="none" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="mv stroke-marigold" style={{ strokeDashoffset: n > 5 ? 0 : 1, opacity: n > 5 ? 1 : 0 }} /></>; } },
  // A signal passing through the layers of a neural network
  brain: { beats: 5, ms: 750, rest: 1, draw: (n) => <>
    {LAYERS.slice(0, 2).map(([x, ys], l) => ys.flatMap((y) => LAYERS[l + 1][1].map((to) => <path key={`${l}${y}${to}`} d={`M${x} ${y}L${LAYERS[l + 1][0]} ${to}`} strokeWidth="2" className={`mv ${n === l + 1 ? "stroke-marigold/70" : "stroke-board/25"}`} />)))}
    {LAYERS.map(([x, ys], l) => ys.map((y, i) => <circle key={`${x}${y}`} cx={x} cy={y} r="10" strokeWidth="3" className={`mv stroke-board ${n === l || (n >= 2 && l === 2 && i === 0) ? "fill-marigold" : "fill-card"}`} />))}</> },
  // One person's news reaching everybody
  people: { beats: 6, ms: 800, rest: 2, draw: (n) => [0, 1, 2, 3, 4].map((i) => { const far = Math.abs(i - 2), on = n < 5 && n >= far + 1; return (
    <g key={i}><At x={36 + i * 42} y={on && n === far + 1 ? 48 : 55}><circle cy="-15" r="10" className={`mv ${on ? "fill-marigold" : "fill-board/50"}`} /><path d="M-15 24a15 20 0 0 1 30 0z" className={`mv ${on ? "fill-marigold" : "fill-board/50"}`} /></At></g>); }) },
  window: { beats: 4, ms: 1000, rest: 2, draw: (n) => <>{[0, 1, 2].map((i) => { const place = (i - n + 9) % 3; return (
    <g key={i} className="mv" style={{ transform: `translate(${44 + place * 24}px, ${10 + place * 13}px)`, opacity: 0.45 + place * 0.27 }}><rect width="104" height="62" rx="8" strokeWidth="2.5" className={`mv stroke-board ${place === 2 ? "fill-card" : "fill-mist"}`} /><path d="M1 15h102" strokeWidth="2.5" className="stroke-board" /><circle cx="10" cy="8" r="2.5" className="fill-marigold" /><rect x="12" y="25" width={[60, 44, 72][i]} height="7" rx="3.5" className="fill-board/60" /><rect x="12" y="39" width={[40, 70, 52][i]} height="7" rx="3.5" className="fill-board/40" /></g>); })}</> },
  // Pearson's commands that come in pairs, holding the lines between them
  commands: { beats: 8, ms: 850, rest: 1, draw: (n) => { const [top, end] = BLOCKS[n >> 1], open = n % 2; return <>
    <At y={open ? 0 : 16}><rect x="18" y="12" width="204" height="26" rx="7" className="fill-board" /><Word x="30" y="30" style={{ fill: "rgb(var(--page))" }}>{top}</Word></At>
    <At o={open}><rect x="46" y="46" width="112" height="7" rx="3.5" className="fill-marigold" /><rect x="46" y="58" width="78" height="7" rx="3.5" className="fill-marigold/60" /></At>
    <path d="M25 30v50" strokeWidth="14" className="mv stroke-board" style={{ opacity: open }} /><At y={open ? 0 : -18}><rect x="18" y="73" width="130" height="26" rx="7" className="fill-board" /><Word x="30" y="91" style={{ fill: "rgb(var(--page))" }}>{end}</Word></At></>; } },
  // Papers, each marked and then put to the back
  papers: { beats: 6, ms: 800, rest: 1, draw: (n) => { const top = n >> 1; return [2, 1, 0].map((d) => (top + d) % 3).sort((a, b) => ((b - top + 3) % 3) - ((a - top + 3) % 3)).map((i) => { const d = (i - top + 3) % 3; return (
    <g key={i} className="mv" style={{ transform: `translate(${80 + d * 24}px, ${16 - d * 5}px) rotate(${d * 7 - 4}deg)`, opacity: 1 - d * 0.25 }}><rect width="72" height="84" rx="6" strokeWidth="2.5" className="fill-card stroke-board" />
      {[0, 1, 2].map((q) => <g key={q}><circle cx="13" cy={19 + q * 23} r="4" className="fill-board" /><rect x="23" y={15.5 + q * 23} width={[36, 28, 33][(q + i) % 3]} height="6" rx="3" className="fill-board/40" /></g>)}
      <path d="M40 58l8 9 15-20" fill="none" pathLength="1" strokeDasharray="1" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" className="mv stroke-marigold" style={{ strokeDashoffset: d === 0 && n % 2 ? 0 : 1, opacity: d === 0 && n % 2 ? 1 : 0 }} /></g>); }); } },
};
export const SCENE_NAMES = Object.keys(SCENES);

// One observer for every picture, so those off the screen don't run
const onSight = new Map();
let observer;
const watch = (el, tell) => {
  observer ??= new IntersectionObserver((list) => list.forEach((e) => onSight.get(e.target)?.(e.isIntersecting)), { rootMargin: "40px" });
  onSight.set(el, tell); observer.observe(el);
  return () => { observer.unobserve(el); onSight.delete(el); };
};

/** A moving picture. It runs while it is on the screen, and faster while its card is pointed at. */
export default function Scene({ name, className = "" }) {
  const { beats, ms, rest, draw } = SCENES[name];
  const box = useRef(null), moving = useMoving();
  const [turn, setTurn] = useState(rest), [seen, setSeen] = useState(false), [eager, setEager] = useState(false);
  useEffect(() => watch(box.current, setSeen), []);
  useEffect(() => {
    const card = box.current.closest(".lively");
    if (!card) return undefined;
    const on = (e) => { if (e.pointerType === "mouse") setEager(true); }, off = () => setEager(false);
    card.addEventListener("pointerenter", on); card.addEventListener("pointerleave", off);
    return () => { card.removeEventListener("pointerenter", on); card.removeEventListener("pointerleave", off); };
  }, []);
  useEffect(() => {
    if (!moving) { setTurn(rest); return undefined; }
    if (!seen) return undefined;
    // Each starts at its own moment, so a page of cards doesn't tick together
    let every;
    const pace = eager ? ms * 0.55 : ms, next = () => { if (!document.hidden) setTurn((t) => t + 1); };
    const first = setTimeout(() => { next(); every = setInterval(next, pace); }, eager ? 60 : Math.random() * 900);
    return () => { clearTimeout(first); clearInterval(every); };
  }, [moving, seen, eager, ms, rest]);
  return (
    <span ref={box} aria-hidden="true" className={`stage block overflow-hidden bg-board/10 ${className}`}>
      <svg viewBox="0 0 240 110" className="block h-full w-full">{draw(turn % beats, turn)}</svg>
    </span>
  );
}
