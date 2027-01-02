import React, { useEffect, useRef } from "react";

const CELL = 46, SPEED = 95, TAIL = 150, FRAME = 1000 / 30;

/** One circuit track: across, a 45 degree bend, and across again, like the strokes of the Al Mairaaj logo. */
function makeTrack(width, height, random) {
  const points = [];
  let x = Math.floor(random() * (width / CELL + 4) - 4) * CELL, y = Math.floor(random() * (height / CELL + 1)) * CELL;
  points.push([x, y]);
  const bends = 2 + Math.floor(random() * 3);
  for (let i = 0; i < bends; i++) {
    x += (2 + Math.floor(random() * 5)) * CELL; points.push([x, y]);
    const drop = (1 + Math.floor(random() * 2)) * CELL * (random() < 0.5 ? -1 : 1);
    x += Math.abs(drop); y += drop; points.push([x, y]);
  }
  x += (2 + Math.floor(random() * 5)) * CELL; points.push([x, y]);
  const at = [0];
  for (let i = 1; i < points.length; i++) at.push(at[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]));
  return { points, at, length: at[at.length - 1] };
}
function spot({ points, at, length }, s) {
  const d = Math.max(0, Math.min(length, s));
  let i = 1;
  while (i < at.length - 1 && at[i] < d) i++;
  const k = (d - at[i - 1]) / (at[i] - at[i - 1]);
  return [points[i - 1][0] + (points[i][0] - points[i - 1][0]) * k, points[i - 1][1] + (points[i][1] - points[i - 1][1]) * k];
}

/** Circuit tracks with signals running along them, behind every page.
    `calm` fades it on pages made for reading. `moving` is false when it is paused. */
export default function Background({ colours, calm, moving }) {
  const box = useRef(null), still = useRef(null), live = useRef(null);
  const key = colours.join();
  useEffect(() => {
    const base = still.current.getContext("2d"), top = live.current.getContext("2d");
    let tracks = [], width = 0, height = 0, paint = [], line = "", frame = 0, last = 0, resizing = 0;

    const readColours = () => {
      const style = getComputedStyle(box.current);
      const rgb = (name) => style.getPropertyValue(name).trim().split(/\s+/).join(",");
      paint = key.split(",").map((c) => rgb(`--${c}`)); line = rgb("--line");
    };
    const drawTracks = () => {
      base.clearRect(0, 0, width, height);
      for (const t of tracks) {
        base.strokeStyle = `rgba(${line},.75)`; base.lineWidth = 2; base.lineJoin = "round";
        base.beginPath(); t.points.forEach(([x, y], i) => (i ? base.lineTo(x, y) : base.moveTo(x, y))); base.stroke();
        for (const [x, y] of [t.points[0], t.points[t.points.length - 1]]) {
          base.beginPath(); base.arc(x, y, 5, 0, 7); base.fillStyle = `rgba(${paint[t.colour % paint.length]},.55)`; base.fill();
        }
      }
    };
    const drawSignals = () => {
      top.clearRect(0, 0, width, height);
      top.lineWidth = 3; top.lineCap = "butt"; top.lineJoin = "round";
      for (const t of tracks) {
        const colour = paint[t.colour % paint.length];
        for (let i = 0; i < 10; i++) {
          const from = t.s - TAIL * (1 - i / 10), to = t.s - TAIL * (1 - (i + 1) / 10);
          if (to <= 0 || from >= t.length) continue;
          const a = Math.max(0, from), b = Math.min(t.length, to);
          top.strokeStyle = `rgba(${colour},${(0.85 * ((i + 1) / 10) ** 1.6).toFixed(3)})`;
          top.beginPath(); top.moveTo(...spot(t, a));
          t.at.forEach((d, n) => { if (d > a && d < b) top.lineTo(...t.points[n]); });
          top.lineTo(...spot(t, b)); top.stroke();
        }
        if (t.s > 0 && t.s < t.length) {
          const [x, y] = spot(t, t.s);
          top.fillStyle = `rgba(${colour},.22)`; top.beginPath(); top.arc(x, y, 10, 0, 7); top.fill();
          top.fillStyle = `rgba(${colour},1)`; top.beginPath(); top.arc(x, y, 3.5, 0, 7); top.fill();
        }
      }
    };
    const setUp = () => {
      width = window.innerWidth; height = window.innerHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      for (const c of [still.current, live.current]) { c.width = width * ratio; c.height = height * ratio; c.getContext("2d").setTransform(ratio, 0, 0, ratio, 0, 0); }
      const count = Math.round(Math.min(22, Math.max(7, (width * height) / 62000)));
      tracks = Array.from({ length: count }, (_, i) => {
        const t = makeTrack(width, height, Math.random);
        return { ...t, colour: i, s: Math.random() * (t.length + TAIL), speed: SPEED * (0.7 + Math.random() * 0.7) };
      });
      drawTracks(); drawSignals();
    };
    const tick = (now) => {
      frame = requestAnimationFrame(tick);
      const gone = now - last;
      if (gone < FRAME) return;
      last = now;
      const seconds = Math.min(gone, 100) / 1000;
      for (const t of tracks) { t.s += t.speed * seconds; if (t.s > t.length + TAIL) t.s = -Math.random() * 400; }
      drawSignals();
    };
    const play = () => { cancelAnimationFrame(frame); if (moving && !document.hidden) { last = performance.now(); frame = requestAnimationFrame(tick); } };
    // Phone browsers change the height as their bars hide, so only a new width starts again
    const onResize = () => { clearTimeout(resizing); resizing = setTimeout(() => { if (window.innerWidth !== width || window.innerHeight > height + 160) setUp(); }, 150); };
    const themes = new MutationObserver(() => { readColours(); drawTracks(); drawSignals(); });

    readColours(); setUp(); play();
    themes.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("resize", onResize); document.addEventListener("visibilitychange", play);
    return () => { cancelAnimationFrame(frame); clearTimeout(resizing); themes.disconnect(); window.removeEventListener("resize", onResize); document.removeEventListener("visibilitychange", play); };
  }, [key, moving]);
  return (
    <div ref={box} aria-hidden="true" className={`pointer-events-none tracks fixed inset-0 -z-10 transition-opacity duration-700 ${calm ? "opacity-25" : "opacity-70"}`}>
      <canvas ref={still} className="absolute inset-0 h-full w-full" /><canvas ref={live} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
