// Cartoon light (2026-12-30, from the "12 words" reel, research/reel-lessons-2026-12-30.md): one light idea per shot, flat shapes only, never glossy or realistic.
import React from "react";
import { AbsoluteFill } from "remotion";
import { INK, clamp, ease, noise, rnd } from "../hq/core";

const ALL = { x: -900, y: -500, width: 2900, height: 3000 };
// Air: put it first among a set's children. The set behind goes pale (or dark), so the eye lands on the person.
export const Air: React.FC<{ k?: number; c?: string }> = ({ k = 0.45, c = "#FFFFFF" }) => <rect {...ALL} fill={c} opacity={k} />;
// Cast: the person's own flat shadow, bigger, on the wall behind them = threat. Pass the same actor as child. Keep it to 1 or 2 shots, it draws the actor twice.
export const Cast: React.FC<{ x: number; dx?: number; s?: number; o?: number; y?: number; children: React.ReactNode }> = ({ x, dx = 210, s = 1.3, o = 0.5, y = 1690, children }) => (
  <g transform={`translate(${x + dx} ${y}) scale(${s}) translate(${-x} ${-y})`} opacity={o} style={{ filter: "brightness(0)" }}>{children}</g>);
// Beam: one hard-edged cone of light with a few slow dust dots, over a dark Air.
export const Beam: React.FC<{ t: number; x: number; y?: number; w?: number; lean?: number; o?: number; c?: string }> = ({ t, x, y = -400, w = 300, lean = 0, o = 0.5, c = "#FFFFFF" }) => <g>
  <path d={`M${x - w * 0.25} ${y}H${x + w * 0.25}L${x + lean + w} 1760H${x + lean - w}Z`} fill={c} opacity={o} />
  {Array.from({ length: 14 }, (_, i) => { const q = (rnd(i) + t * 0.03 * (0.5 + rnd(i + 9))) % 1; return <circle key={i} cx={x + lean * q + (rnd(i + 30) - 0.5) * w * 2 * q + noise(t * 0.4, i) * 20} cy={y + 2100 * q} r={3 + rnd(i + 50) * 5} fill={c} opacity={0.8 * Math.sin(q * 3.14)} />; })}</g>;
// Wipe: the same picture, same camera, in two states (lie -> truth, before -> after). A ragged inked line sweeps up and leaves b behind it.
export const Wipe: React.FC<{ t: number; at: number; d?: number; w?: number; h?: number; edge?: string; a: React.ReactNode; b: React.ReactNode }> = ({ t, at, d = 0.55, w = 1080, h = 1920, edge = "#FFFFFF", a, b }) => {
  const k = ease(t, at, at + d); if (k <= 0) return <>{a}</>; if (k >= 1) return <>{b}</>;
  const y = (i: number) => (h + 120) * (1 - k) - 60 + (rnd(i * 7) - 0.5) * 190 + noise(t * 9, i) * 30, P = Array.from({ length: 19 }, (_, i) => [clamp(i / 18) * w, y(i)]);
  const line = P.map(([x, q], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${q.toFixed(1)}`).join("");
  return <>{a}<AbsoluteFill style={{ clipPath: `path("${line}L${w} ${h}L0 ${h}Z")` }}>{b}</AbsoluteFill>
    <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0 }}><path d={line} fill="none" stroke={INK} strokeWidth={34} strokeLinejoin="round" /><path d={line} fill="none" stroke={edge} strokeWidth={18} strokeLinejoin="round" /></svg></>;
};
// Puddle: flat cartoon water that mirrors whoever stands at x,y. `lie` = what it shows first, `truth` = what it shows after the drop at `at` (who he really is). Put it before the person. y = the feet.
// Both are drawn upside down and squashed (`k`), cut in strips that slide: a hand-drawn ripple, no blur, no shine.
export const Puddle: React.FC<{ t: number; x: number; y: number; at?: number; w?: number; h?: number; k?: number; c?: string; lie: React.ReactNode; truth?: React.ReactNode }> = ({ t, x, y, at = 1e9, w = 480, h = 720, k = 0.58, c = "#7C8AD6", lie, truth }) => {
  const id = React.useId().replace(/:/g, ""), u = t - at, wave = u < -0.12 ? 0 : u < 0 ? (u + 0.12) / 0.12 : Math.exp(-u * 3.2), N = 22, H = h / N;
  // a wobbly outline: big lobes, so it reads as spilled water and not as an egg
  const P = [[-0.34, -0.07], [0.3, -0.05], [0.8, 0.06], [0.84, 0.26], [1, 0.46], [0.84, 0.72], [0.62, 0.94], [0.1, 0.92], [-0.42, 1], [-0.84, 0.82], [-0.86, 0.56], [-1, 0.34], [-0.8, 0.1]].map(([a, b]) => [x + a * w, y + b * h]), mid = (a: number[], b: number[]) => `${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2}`;
  const shape = `M${mid(P[P.length - 1], P[0])}` + P.map((p, i) => `Q${p[0]} ${p[1]} ${mid(p, P[(i + 1) % P.length])}`).join("") + "Z";
  return <g><defs><clipPath id={`${id}c`}><path d={shape} /></clipPath><g id={`${id}r`} transform={`translate(0 ${y * (1 + k)}) scale(1 ${-k})`}>{u >= 0 && truth ? truth : lie}</g>
    {Array.from({ length: N }, (_, i) => <clipPath key={i} id={`${id}${i}`}><rect x={x - 900} y={y - 50 + i * H} width={1800} height={H + 1} /></clipPath>)}</defs>
    <path d={shape} fill={c} stroke={INK} strokeWidth={9} />
    <g clipPath={`url(#${id}c)`}>{Array.from({ length: N }, (_, i) => <g key={i} transform={`translate(${(Math.sin(i * 0.9 - t * 5) * (2 + 46 * wave)).toFixed(1)} 0)`}><g clipPath={`url(#${id}${i})`}><use href={`#${id}r`} /></g></g>)}
      <path d={shape} fill={c} opacity={0.18} />
      {[0, 0.16, 0.32].map((d) => { const q = (u - d) / 0.9; return q > 0 && q < 1 && <ellipse key={d} cx={x} cy={y + h * 0.42} rx={w * 1.2 * q} ry={h * 0.34 * q} fill="none" stroke="#FFFFFF" strokeWidth={9 * (1 - q)} />; })}</g>
  </g>; };
