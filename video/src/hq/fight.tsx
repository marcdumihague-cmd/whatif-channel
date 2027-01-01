// Fights: one punch from heel to fist, and the body it lands on. Give both the same `hit` second; add <ImpactFrame at={hit}>, kick(..., [hit]) and the thud on that second too.
// Study: research/best-fighter-study-2026-12-31.md. Check every picture around the hit with src/hq/fighttest.tsx.
import { clamp, lerp } from "./core";
import React from "react";
import { PUNCH_LANDS, Pose } from "./body";
type Keys = [number, Partial<Pose>][];
type P2 = [number, number];
const G = "glove" as const;
export const guard: Partial<Pose> = { lean: 6, hip: -6, crouch: 26, sh: 16, head: 4, hx: 8, feet: [-120, 104], R: { x: -20, y: 90, h: 168, s: G, z: 1, hs: 1.1 }, L: { x: 170, y: 60, h: 160, s: G, z: 1, hs: 1.15 } };
const load: Partial<Pose> = { ...guard, lean: -8, hip: -34, crouch: 44, head: 6, L: { x: 60, y: 90, h: 165, s: G, z: 1, hs: 1.1 } }; // weight on the back leg, fist still at the chin
const land: Partial<Pose> = { lean: 18, hip: 40, crouch: 22, sh: 18, head: -8, hx: 14, feet: [-150, 120], heel: [38, 0], R: guard.R, L: { x: 375, y: -205, h: 112, s: G, z: 1, hs: 1.4 } };
const after: Partial<Pose> = { ...land, lean: 25, hip: 48, L: { x: 380, y: -90, h: 92, s: G, z: 1, hs: 1.3 } }; // the body keeps turning, the arm follows down
/** The one who punches. The fist lands exactly on `hit`, then stays 3 pictures. reach = where the wrist lands [x, y] from the neck. */
export const punch = (hit: number, reach: P2 = [375, -205]): Keys => { const L = { ...land.L!, x: reach[0], y: reach[1] };
  return [[-9, guard], [hit - PUNCH_LANDS - 0.3, { ...load, move: "snap" }], [hit - PUNCH_LANDS, { ...land, L, move: "punch" }], [hit + 0.1, { ...after, move: "snap" }], [hit + 0.36, { ...guard, move: "snap" }]]; };
/** The one who is hit: head first, then chest, arms, and a step back. */
export const hurt = (hit: number): Keys => [[-9, guard],
  [hit, { lean: -24, hip: 26, crouch: 18, sh: 4, head: -30, hx: -26, feet: [-150, 70], R: { x: 60, y: 70, h: 120, s: G, z: 1, hs: 1.1 }, L: { x: 270, y: 60, h: 120, s: G, z: 1, hs: 1.15 }, move: "hit" }],
  [hit + 0.5, { ...guard, lean: 14, crouch: 40, head: 14, R: { x: -90, y: 250, h: 40, s: G, z: 1, hs: 1.1 }, L: { x: 150, y: 250, h: 20, s: G, z: 1, hs: 1.1 } }]]; // no move: getting his balance back is slow and soft
/** `face` of the one who punches: the shoulders turn into the punch. */
export const twist = (t: number, hit: number, side: 1 | -1 = 1) => side * (0.25 + 0.4 * clamp((t - hit + 0.16) / 0.16) ** 2 + 0.15 * clamp((t - hit - 0.1) / 0.12) - 0.4 * clamp((t - hit - 0.36) / 0.2));
/** x offset of the one who is hit: starts after the held contact, fast, then stops. */
export const shove = (t: number, hit: number, px = 90) => lerp(0, px, 1 - (1 - clamp((t - hit - 0.08) / 0.36)) ** 3);

// A whole exchange (research/calm-fighter-study-2027-01-01.md): a blow lands every 0.35-0.45 s, each one is 3-4 pictures of swing and 4-7 pictures of complete hold. The holds make it readable, not the speed.
const F0 = "fist" as const;
const ready: Partial<Pose> = { lean: 8, hip: -10, crouch: 34, sh: 14, head: 2, hx: 8, feet: [-130, 110], R: { x: -40, y: 110, h: 165, s: F0, z: 1, hs: 1.15 }, L: { x: 150, y: 80, h: 160, s: F0, z: 1, hs: 1.15 } };
export const BLOWS = { // [wind-up, end]. The free arm reaches out first and is then pulled back as far as the fist goes out: that trade turns the chest, and the turn is the power
  straight: [{ ...ready, lean: -12, hip: -46, crouch: 52, head: 8, L: { x: -60, y: 130, h: 150, s: F0, z: 1, hs: 1.1 }, R: { x: 210, y: 70, h: 110, s: F0, z: 1, hs: 1.25 } }, { ...ready, lean: 26, hip: 48, crouch: 44, sh: 30, head: 10, hx: -4, heel: [38, 0], feet: [-190, 135], L: { x: 385, y: -165, h: 110, s: F0, z: 1, hs: 1.5 }, R: { x: -215, y: 150, h: 60, s: F0, z: 1, hs: 1.1 } }],
  over: [{ ...ready, lean: -16, hip: -30, crouch: 20, R: { x: -150, y: -210, h: 190, s: F0, z: 2, hs: 1.2 }, L: { x: 240, y: 40, h: 120, s: F0, z: 1, hs: 1.2 } }, { ...ready, lean: 38, hip: 30, crouch: 66, sh: 20, head: 8, heel: [30, 0], R: { x: 290, y: 190, h: 50, s: F0, z: 2, hs: 1.45 }, L: { x: -170, y: 190, h: 60, s: F0, z: -1, hs: 1.1 } }],
  hook: [{ ...ready, lean: -6, hip: -36, crouch: 44, L: { x: -210, y: 90, h: 200, s: F0, z: -1, hs: 1.1 }, R: { x: 190, y: 60, h: 120, s: F0, z: 1, hs: 1.2 } }, { ...ready, lean: 20, hip: 38, crouch: 42, sh: 26, head: 8, heel: [30, 0], L: { x: 350, y: -100, h: 105, s: F0, z: 1, hs: 1.4 }, R: { x: -205, y: 140, h: 60, s: F0, z: 1, hs: 1.1 } }],
  kick: [{ ...ready, lean: -22, hip: 20, crouch: 14, head: 12, feet: [120, 60], lift: [330, 0], R: { x: 170, y: 30, h: 130, s: F0, z: 1, hs: 1.15 }, L: { x: 230, y: 120, h: 110, s: F0, z: -1, hs: 1.1 } }, { ...ready, lean: -42, hip: 34, crouch: -4, head: 22, feet: [420, 40], lift: [930, 0], heel: [0, 12], R: { x: -250, y: 190, h: -60, s: F0, z: 1, hs: 1.15 }, L: { x: 130, y: 10, h: 150, s: F0, z: -1, hs: 1.1 } }], // knee first, then it unfolds; head and arms go the other way
} satisfies Record<string, Partial<Pose>[]>;
export type Blow = [hit: number, kind: keyof typeof BLOWS];
/** The one who attacks. Every blow is completely still from `hit` until the next wind-up: that hold is what the eye reads. */
export const flurry = (blows: Blow[], end?: number, up = 0): Keys => /* up = how much higher a straight or a hook lands: aim at the other one's face */ [[-9, ready], ...blows.flatMap(([hit, k]): Keys => [[hit - PUNCH_LANDS - (k === "kick" ? 0.17 : 0.13), { ...BLOWS[k][0], move: "snap" }], [hit - PUNCH_LANDS, { ...BLOWS[k][1], ...(up && (k === "straight" || k === "hook") ? { L: { ...BLOWS[k][1].L!, y: BLOWS[k][1].L!.y - up } } : {}), move: k === "kick" ? "kick" : "punch" }]]), ...(end ? [[end, { ...ready, move: "snap" }] as Keys[0]] : [])];
/** The calm one: hands in the pockets, only the chest and head move, half a head, and no earlier than the blow. Effort against no effort shows who is stronger. */
export const calm: Partial<Pose> = { lean: 0, hip: 12, crouch: 6, tilt: -3, sh: 2, feet: [-84, 70], R: { x: -104, y: 330, h: 30, s: "pocket", u: 0.92, f: 0.92 }, L: { x: 104, y: 330, h: -30, s: "pocket", u: 0.92, f: 0.92 } };
export const sway = (blows: Blow[]): Keys => [[-9, calm], ...blows.map(([hit, k], i): Keys[0] => [hit - (k === "kick" ? 0.2 : 0.12), { ...calm, ...(k === "kick" ? { lean: 16, hip: -30, crouch: 265, head: 10, feet: [-120, 110] } : k === "over" ? { lean: -22, hip: -4, head: 10, hx: -14 } : i % 2 ? { lean: -20, hip: 26, head: -14, hx: -20 } : { lean: -27, hip: 30, head: 8, hx: -22 }), move: k === "kick" ? "snap" : "hit" }])]; // "hit": the head goes first, the feet last
/** `face` of the one who attacks: wound up the chest is open to us, on the blow he has turned past the side. The R arm turns him the other way. */
export const trunk = (t: number, blows: Blow[]) => blows.reduce((v, [hit, k]) => { const [a, b] = k === "over" ? [0.95, 0.3] : k === "kick" ? [0.3, 0.75] : [0.15, 0.95], up = clamp((t - hit + PUNCH_LANDS + 0.13) / 0.14), go = clamp((t - hit + 0.15) / 0.13) ** 2; return lerp(lerp(v, a, up), b, go); }, 0.6);
/** The pull through a caught arm, one or two pictures apart: the fist is taken down, that drags the shoulder and chest forward, and only then does the body leave. Move him with skid(t, at + 0.17, ...). */
export const yanked = (at: number): Keys => [[at, { ...BLOWS.straight[1], lean: 40, head: -6, sh: 0, L: { x: 330, y: 170, h: 40, s: F0, z: 1, hs: 1.4 }, move: "snap" }], [at + 0.17, { ...braced, lean: 48, move: "hit" }]];
/** Thrown back on his feet: fast at once, half the speed every 0.13 s, never an even slide. px = the whole distance. */
export const skid = (t: number, at: number, px: number, k = 5.3) => (t <= at ? 0 : px * (1 - Math.exp(-k * (t - at))));
export const braced: Partial<Pose> = { ...ready, lean: 34, hip: -40, crouch: 150, head: -24, feet: [-240, 170], R: { x: -230, y: 130, h: 250, s: "open", z: -1, hs: 1.1 }, L: { x: 190, y: 330, h: 30, s: "open", z: 1, hs: 1.15 } };
/** Motion blur for drawings: earlier moments of the same figure, see-through, under the real one. What holds still stays sharp, only the swinging arm smears. */
export const Smear: React.FC<{ on: boolean; draw: (back: number) => React.ReactNode }> = ({ on, draw }) => <>{on && [0.055, 0.04, 0.025].map((b, i) => <g key={b} opacity={0.16 + i * 0.1}>{draw(b)}</g>)}{draw(0)}</>;
/** Air pushed away by a blow: stands up like a curtain at the fist on the picture of full reach and is gone 5 pictures later. Hit or miss. */
export const Gust: React.FC<{ t: number; at: number; x: number; y: number; s?: number }> = ({ t, at, x, y, s = 1 }) => { const u = (t - at) / 0.2; if (u < 0 || u >= 1) return null;
  return <g fill="#FFFFFF">{[-2, -1, 0, 1, 2].map((i) => { const h = (150 + 60 * Math.cos(i * 2.3)) * s * (0.5 + 0.9 * u), X = x + i * 24 * s + 70 * s * u, w = 17 * s * (1 - u); return <path key={i} d={`M${X} ${y - h}Q${X + w + 26 * u} ${y} ${X} ${y + h * 0.8}Q${X - w} ${y} ${X} ${y - h}Z`} opacity={0.75 * (1 - u)} />; })}</g>; };

// ---- The one-hand stop (study: research/one-hand-stop-study-2027-01-01.md; example: src/hq/catchtest.tsx) ----
/** Slow motion inside one move: real time in, story time out. Between a and b everything runs at `rate`, then at full speed again. Feed the result to the attacker (pose, run, position), never to the captions. */
export const slow = (t: number, a: number, b: number, rate = 0.12) => (t < a ? t : t < b ? a + (t - a) * rate : t - (b - a) * (1 - rate));
/** The stronger one: straight, one hand in the pocket, the other flat in front of him. He holds THIS pose before, during and after the hit. */
export const stopHand = (reach: P2 = [352, -140]): Partial<Pose> => ({ lean: 0, hip: 8, crouch: 2, sh: 2, head: 3, hx: 2, feet: [-70, 74], R: { x: -104, y: 330, h: 30, s: "pocket", u: 0.92, f: 0.92 }, L: { x: reach[0], y: reach[1], h: 146, s: "open", z: 2, hs: 1.2 } });
/** The attacker before he goes: down and back, then HOLD this 0.3-0.4 s. */
export const sunk: Partial<Pose> = { lean: 30, hip: -46, crouch: 70, sh: 18, head: -24, hx: 10, feet: [-190, 110], heel: [34, 0], R: { x: -210, y: 210, h: 20, s: "fist" }, L: { x: 190, y: 250, h: 40, s: "fist" } };
/** Running against the hand: the arms go round and hit nothing. */
export const windmill = (t: number): Partial<Pose> => { const a = (s: number) => { const q = t * 15 + s, x = 215 + 85 * Math.cos(q), y = 205 + 150 * Math.sin(q); return { x, y, h: 78 - 30 * Math.sin(q), s: "fist" as const }; }; return { lean: 27, hip: -30, crouch: 16, sh: 12, head: -32, hx: 4, feet: [-60, 60], R: { ...a(0), z: -1 }, L: { ...a(Math.PI), z: 1 } }; };
/** In the air after the push: bent in the middle, arms and legs trail behind the hips. */
export const thrown: Partial<Pose> = { lean: 34, hip: -40, crouch: 40, sh: 20, head: 20, hx: 10, feet: [90, 210], R: { x: 250, y: 120, h: 100, s: "open", z: -1 }, L: { x: 290, y: 30, h: 110, s: "open", z: 1 }, move: "hit" };
