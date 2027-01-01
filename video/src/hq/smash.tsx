// Things that break in a fight: a wall first only cracks, then bursts from the hole outwards, the pieces hang, then everything falls at once.
// Study: research/calm-king-fight-study-2027-01-01.md. Test: src/hq/smashtest.tsx.
import React from "react";
import { INK, clamp, easeOut, rnd } from "./core";
import type { Pose } from "./body";

type P2 = [number, number];
type Look = { c?: string; side?: string; dust?: string };
const shards = (w: number, h: number, hit: P2, seed: number) => { // crooked cells, small near the hit, big far from it: rows and columns are packed towards it
  const pack = (n: number, L: number, c: number) => { const k = c / L; return Array.from({ length: n + 1 }, (_, i) => { const u = i / n; return L * (u < k ? k - k * (1 - u / k) ** 1.5 : k + (1 - k) * ((u - k) / (1 - k)) ** 1.5); }); };
  const nx = Math.max(4, Math.round(w / 75)), ny = Math.max(6, Math.round(h / 95)), X = pack(nx, w, hit[0]), Y = pack(ny, h, hit[1]);
  const pt = (i: number, j: number): P2 => { const k = seed + i * 31 + j * 57, e = i > 0 && i < nx && j > 0 && j < ny ? 1 : 0; return [X[i] + e * (rnd(k) - 0.5) * 0.75 * (X[i + 1] - X[i] || 0), Y[j] + e * (rnd(k + 9) - 0.5) * 0.75 * (Y[j + 1] - Y[j] || 0)]; };
  return Array.from({ length: nx * ny }, (_, n) => { const i = n % nx, j = Math.floor(n / nx), q = [pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1)], c: P2 = [(q[0][0] + q[2][0] + q[1][0] + q[3][0]) / 4, (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4];
    return { c, d: "M" + q.map(([x, y]) => `${(x - c[0]).toFixed(1)} ${(y - c[1]).toFixed(1)}`).join("L") + "Z", size: Math.abs(q[2][0] - q[0][0]) * Math.abs(q[2][1] - q[0][1]), k: rnd(seed + n * 13), k2: rnd(seed + n * 29 + 3) }; }); };
/** A wall (or door, vending machine, statue) from (x, y), w by h. `hit` = where, measured inside it.
 *  crack: something lands on it, only cracks and chips. burst: it gives way. Leave 0.15-0.3 s between them, or use burst alone for a body that flies straight through.
 *  dir = which way the force goes, [px/s, px/s]. hang = seconds the pieces float after the burst; then all of them fall on the same picture. children = what is painted on the whole wall. */
export const Smash: React.FC<{ t: number; x: number; y: number; w: number; h: number; hit: P2; crack?: number; burst: number; dir?: P2; hang?: number; seed?: number; floor?: number; children?: React.ReactNode } & Look> = ({ t, x, y, w, h, hit, crack = 1e9, burst, dir = [0, 0], hang = 0.5, seed = 1, floor = 1800, c = "#C8745A", side = "#7C3F35", dust = "#D9A98C", children }) => {
  const S = React.useMemo(() => shards(w, h, hit, seed), [w, h, hit[0], hit[1], seed]), cr = clamp((t - crack) / 0.1), u = t - burst, R = Math.hypot(w, h);
  if (u < 0) return <g transform={`translate(${x + (cr > 0 && t - crack < 0.07 ? Math.sign(dir[0] || 1) * 7 : 0)} ${y})`} strokeLinejoin="round" strokeLinecap="round"><rect width={w} height={h} fill={c} stroke={INK} strokeWidth={9} />{children}
    {cr > 0 && <g fill="none" stroke={INK}>{Array.from({ length: 11 }, (_, i) => { const a = (i / 11) * 6.28 + rnd(seed + i) * 0.5, L = (190 + 330 * rnd(seed + i * 7)) * cr, p = (q: number, j: number): string => `${Math.min(w, Math.max(0, hit[0] + Math.cos(a + j) * L * q))} ${Math.min(h, Math.max(0, hit[1] + Math.sin(a + j) * L * q))}`, j = (rnd(seed + i * 3) - 0.5) * 0.7; // every crack is a crooked line with one branch
      return <g key={i}><path d={`M${p(0, 0)}L${p(0.3, j)}L${p(0.6, -j * 0.5)}L${p(1, j * 0.3)}`} strokeWidth={11 - 6 * rnd(i)} /><path d={`M${p(0.6, -j * 0.5)}L${p(0.85, j * 1.3)}`} strokeWidth={5} /></g>; })}<circle cx={hit[0]} cy={hit[1]} r={46 * cr} fill={side} stroke={INK} strokeWidth={7} /></g>}
    {cr > 0 && Array.from({ length: 12 }, (_, i) => { const v = t - crack, a = rnd(i + seed) * 6.28; return <circle key={i} cx={hit[0] - Math.sign(dir[0] || 1) * 90 * easeOut(v, 0, 0.3) * (1 + rnd(i)) + Math.cos(a) * 130 * v} cy={hit[1] + Math.sin(a) * 260 * easeOut(v, 0, 0.3) + 900 * v * v} r={8 + 9 * rnd(i + 4)} fill={c} stroke={INK} strokeWidth={4} />; })}</g>;
  const grow = 0.55 + 0.45 * (1 - Math.exp(-u / 0.05)), fade = clamp(1 - (u - 0.25) / 0.9); // dust: almost full size on the second picture, then it only thins out
  const cloud = (n: number, o: number, s: number) => <g fill={dust} opacity={o * fade}>{Array.from({ length: n }, (_, i) => { const a = rnd(i + seed * 3) * 6.28, r = R * 0.3 * Math.sqrt(rnd(i + 70)) * grow; return <circle key={i} cx={hit[0] + Math.cos(a) * r * 0.8 + dir[0] * 0.16 * (1 - Math.exp(-5 * u))} cy={hit[1] + Math.sin(a) * r * 1.5 - 60 * u} r={(70 + 95 * rnd(i + 20)) * grow * s * (1 + u * 0.4)} />; })}</g>;
  return <g transform={`translate(${x} ${y})`} strokeLinejoin="round">{cloud(26, 0.9, 1.15)}
    {S.map((s, i) => { const dx = s.c[0] - hit[0], dy = s.c[1] - hit[1], r = Math.hypot(dx, dy) || 1, v = u - r / 9000; // the break runs outwards from the hole
      const near = Math.exp(-r / 260), e = (1 - Math.exp(-7 * Math.max(0, v))) / 7, fly = (420 + 1500 * near) * (0.5 + s.k), fall = Math.max(0, u - hang - 0.02 * s.k), g = 2600 * fall * fall; // fast for 3 pictures, then it almost floats, then all fall together
      const X = s.c[0] + (dx / r) * fly * e + dir[0] * (0.35 + near) * (0.5 + s.k2) * e + 26 * Math.max(0, v) * (s.k - 0.5), y0 = s.c[1] + (dy / r) * fly * e * 0.9 + dir[1] * e + 20 * Math.max(0, v) * (s.k2 - 0.5), Y = Math.min(y0 + g, floor - y + 30 * s.k), rot = (s.k - 0.5) * (1100 * e + 60 * Math.max(0, v) + 260 * fall * (Y < floor - y ? 1 : 0.6)), q = 0.62 + 0.38 * Math.cos(rot / 40), z = s.size < 5000 ? 1 : 0.94;
      if (near > 0.72 && s.k > 0.45) return null; // right at the hole it is powder, no pieces
      return <g key={i} transform={`translate(${X} ${Y}) rotate(${rot}) scale(${q * z} ${z})`}><path d={s.d} transform="translate(9 13)" fill={side} stroke={INK} strokeWidth={7} /><path d={s.d} fill={c} stroke={INK} strokeWidth={6} /></g>; })}
    {Array.from({ length: 46 }, (_, i) => { const a = rnd(i + seed * 5) * 6.28, e = (1 - Math.exp(-6 * u)) / 6, v = 900 + 2600 * rnd(i + 90), f = Math.max(0, u - hang); return <circle key={i} cx={hit[0] + Math.cos(a) * v * e + dir[0] * e * 0.8} cy={Math.min(hit[1] + Math.sin(a) * v * e + 2400 * f * f, floor - y + 8)} r={4 + 9 * rnd(i + 11)} fill={i % 3 ? side : c} stroke={INK} strokeWidth={3} />; })}{cloud(12, 0.5, 0.8)}</g>; };

/** Flicked or kicked away: the hips go first, head, arms and legs are left behind, like a C. For one who looks to the right and flies to the left. */
export const folded: Partial<Pose> = { lean: 62, hip: -150, crouch: 120, sh: 10, head: 26, hx: 20, feet: [190, 330], lift: [300, 430], heel: [30, 20], R: { x: 330, y: -70, h: 100, s: "open", z: -1, hs: 1.15 }, L: { x: 380, y: 40, h: 95, s: "open", z: 1, hs: 1.25 } };
/** After the last wall: chest up, feet under him, arms out. Then `allFours`. */
export const unfold: Partial<Pose> = { lean: 8, hip: 0, crouch: 130, head: -10, feet: [-130, 170], lift: [150, 90], R: { x: -330, y: -120, h: 230, s: "open", z: -1, hs: 1.15 }, L: { x: 330, y: -40, h: 130, s: "open", z: 1, hs: 1.25 } };
export const allFours: Partial<Pose> = { lean: 74, hip: -110, crouch: 300, head: -34, feet: [-330, -150], R: { x: 130, y: 330, h: 10, s: "flat", z: -1, hs: 1.15 }, L: { x: 330, y: 360, h: 10, s: "flat", z: 1, hs: 1.25 } };
/** Speed of a body that goes through things: each wall takes a third of it, the air takes the rest. Returns the distance at time t. */
export const through = (t: number, at: number, v0: number, hits: number[], drag = 0.9) => { let d = 0, v = v0, a = at; for (const b of [...hits, 1e9]) { const e = Math.min(t, b); if (e <= a) break; d += (v * (1 - Math.exp(-drag * (e - a)))) / drag; v *= Math.exp(-drag * (e - a)) * 0.66; a = e; } return d; };
