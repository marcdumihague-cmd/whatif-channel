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
