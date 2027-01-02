// Fights as single drawings: 12 a second, each one a finished pose that stands still for 1/12 s. Nothing glides from pose to pose, that is what makes a fast fight readable.
// Study with every drawing in words: research/ring-fight-study-2027-01-02.md. Example: src/hq/ringtest.tsx. Camera and dust stay at 30 pictures a second.
import React from "react";
import { Actor, Pose } from "./body";
import { Emo, clamp, rnd } from "./core";

export const BEAT = 1 / 12;
/** story time in whole drawings */
export const beat = (t: number) => Math.floor(t / BEAT + 1e-3);
type P2 = [number, number];
/** One drawing. R = the arm nearest to us (left of the screen when he faces right), L = the far one; wrist positions in px from the neck, x = towards the enemy, y = down, whatever the lean. Aim a straight arm too FAR (600): then it is always straight. */
export type Cel = { lean?: number; down?: number; hip?: number; feet?: P2; heel?: P2; lift?: P2; R?: P2; L?: P2; head?: number; hx?: number; sh?: number; x?: number; y?: number; spin?: number; flip?: boolean; back?: boolean; emo?: Emo; n?: number; zR?: -1 | 1 | 2; zL?: -1 | 1 | 2 };
// down = px the hips sink; x = px he stands further towards the enemy; spin = degrees the whole body is turned round the hips (falls, rolls, flights); flip = he faces away from the enemy; n = how many drawings long it is held
const GUARD: Required<Pick<Cel, "lean" | "down" | "hip" | "feet" | "R" | "L">> = { lean: 10, down: 92, hip: -12, feet: [-215, 165], R: [60, 34], L: [170, 16] };
const pose = (c: Cel): Partial<Pose> => { const q = { ...GUARD, ...c }, a = (-q.lean * Math.PI) / 180, arm = ([x, y]: P2, z: -1 | 1 | 2) => ({ x: x * Math.cos(a) - y * Math.sin(a), y: x * Math.sin(a) + y * Math.cos(a), h: 0, s: "glove" as const, z });
  return { lean: q.lean, hip: q.hip, crouch: q.down, feet: q.feet, heel: c.heel ?? [22, 0], lift: c.lift ?? [0, 0], head: c.head ?? 0, hx: c.hx ?? 8, sh: c.sh ?? 14, R: arm(q.R, c.zR ?? 1), L: arm(q.L, c.zL ?? 1) }; };
/** which drawing of the list is on, `from` = the second the first one appears */
export const celAt = (t: number, from: number, list: Cel[]): Cel => { let k = beat(t) - beat(from + 1e-3); for (const c of list) { if (k < (c.n ?? 1)) return c; k -= c.n ?? 1; } return list[list.length - 1]; };
type Who = Pick<React.ComponentProps<typeof Actor>, "who" | "s" | "light" | "seed" | "turn">;
/** One fighter playing his list. dir 1 = he attacks to the right, -1 = to the left. ghosts = pale copies of earlier drawings (only for a flurry of dodges). */
export const Drawn: React.FC<Who & { t: number; from: number; list: Cel[]; x: number; y?: number; dir: 1 | -1; ghosts?: number; shadow?: boolean }> = ({ t, from, list, x, y = 1690, dir, ghosts = 0, shadow = true, s = 1, ...who }) => {
  const one = (c: Cel, pale: boolean) => { const X = x + dir * (c.x ?? 0), Y = y + (c.y ?? 0), f = c.flip ? -dir : dir, hy = Y - 480 * s; // turned round the hips
    return <g transform={c.spin ? `rotate(${dir * c.spin} ${X} ${hy})` : undefined} opacity={pale ? 0.26 : 1}><Actor {...who} t={Math.floor(t / BEAT) * BEAT} x={X} y={Y} s={s} face={f * 0.8} pose={pose(c)} emo={c.emo ?? "determined"} back={c.back} shadow={shadow && !pale && !c.spin} /></g>; };
  return <>{Array.from({ length: ghosts }, (_, i) => ghosts - i).map((k) => <React.Fragment key={k}>{one(celAt(t - k * 2 * BEAT, from, list), true)}</React.Fragment>)}{one(celAt(t, from, list), false)}</>; };

/** The white brush streak: the path the fist or foot has just flown, drawn on the picture of contact, thinner on each next drawing, gone after 4. pts = the way, start to end. */
export const Streak: React.FC<{ t: number; at: number; pts: P2[]; w?: number; c?: string; n?: number }> = ({ t, at, pts, w = 60, c = "#FFFFFF", n = 9 }) => { const k = beat(t) - beat(at + 1e-3); if (k < 0 || k > 3) return null;
  const way = (q: number): P2 => { const u = q * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(u)), f = u - i, g = (j: number) => pts[clamp(j, 0, pts.length - 1)], [a, b, d, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; return [0, 1].map((m) => b[m] + 0.5 * f * (d[m] - a[m] + f * (2 * a[m] - 5 * b[m] + 4 * d[m] - e[m] + f * (3 * (b[m] - d[m]) + e[m] - a[m])))) as P2; };
  return <g fill={c} opacity={[0.92, 0.7, 0.4, 0.2][k]}>{Array.from({ length: n }, (_, i) => { const off = (i / (n - 1) - 0.5) * w, q0 = rnd(i + 3) * 0.35 + k * 0.16, q1 = 1 - rnd(i + 9) * 0.08, M = 14, mid = Array.from({ length: M + 1 }, (_, j) => { const q = q0 + (q1 - q0) * (j / M), p = way(q), p2 = way(Math.min(1, q + 0.02)), l = Math.hypot(p2[0] - p[0], p2[1] - p[1]) || 1, nx = -(p2[1] - p[1]) / l, ny = (p2[0] - p[0]) / l, fat = (j / M) * (1 - (j / M) ** 8) * (w / n) * (0.5 + 0.9 * rnd(i + 5)) * (1 - 0.22 * k); return { p: [p[0] + nx * off, p[1] + ny * off] as P2, nx, ny, fat }; });
    return <path key={i} d={`M${mid.map((m) => `${m.p[0] + m.nx * m.fat} ${m.p[1] + m.ny * m.fat}`).join("L")}L${mid.slice().reverse().map((m) => `${m.p[0] - m.nx * m.fat} ${m.p[1] - m.ny * m.fat}`).join("L")}Z`} />; })}</g>; };
/** Contact: a star of thin white needles round the fist for 2 drawings, then only loose drops. */
export const Burst: React.FC<{ t: number; at: number; x: number; y: number; r?: number; c?: string }> = ({ t, at, x, y, r = 190, c = "#FFFFFF" }) => { const k = beat(t) - beat(at + 1e-3); if (k < 0 || k > 4) return null;
  if (k < 2) return <g fill={c} opacity={0.95}>{Array.from({ length: 44 }, (_, i) => { const a = ((i + rnd(i + k * 50) * 0.8) / 44) * 6.283, R = r * (0.45 + 0.75 * rnd(i + 7 + k * 50)) * (1 + 0.12 * k), q = r * 0.16, b = 0.05; return <path key={i} d={`M${x + Math.cos(a - b) * q} ${y + Math.sin(a - b) * q}L${x + Math.cos(a) * R} ${y + Math.sin(a) * R}L${x + Math.cos(a + b) * q} ${y + Math.sin(a + b) * q}Z`} />; })}</g>;
  return <g fill={c} opacity={0.9 - 0.25 * (k - 2)}>{Array.from({ length: 18 }, (_, i) => { const a = rnd(i) * 6.283, R = r * (0.9 + 0.3 * k * rnd(i + 4)); return <circle key={i} cx={x + Math.cos(a) * R} cy={y + Math.sin(a) * R + k * k * 5} r={3 + rnd(i + 2) * 5} />; })}</g>; };
