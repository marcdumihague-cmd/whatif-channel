// Fights: one punch from heel to fist, and the body it lands on. Give both the same `hit` second; add <ImpactFrame at={hit}>, kick(..., [hit]) and the thud on that second too.
// Study: research/best-fighter-study-2026-12-31.md. Check every picture around the hit with src/hq/fighttest.tsx.
import { clamp, lerp } from "./core";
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

// ---- The one-hand stop (study: research/one-hand-stop-study-2027-01-01.md; example: src/hq/catchtest.tsx) ----
/** Slow motion inside one move: real time in, story time out. Between a and b everything runs at `rate`, then at full speed again. Feed the result to the attacker (pose, run, position), never to the captions. */
export const slow = (t: number, a: number, b: number, rate = 0.12) => (t < a ? t : t < b ? a + (t - a) * rate : t - (b - a) * (1 - rate));
/** The stronger one: straight, one hand in the pocket, the other flat in front of him. He holds THIS pose before, during and after the hit. */
export const stopHand = (reach: P2 = [352, -140]): Partial<Pose> => ({ lean: 0, hip: 8, crouch: 2, sh: 2, head: 3, hx: 2, feet: [-70, 74], R: { x: -104, y: 330, h: 30, s: "pocket", u: 0.92, f: 0.92 }, L: { x: reach[0], y: reach[1], h: 146, s: "open", z: 2, hs: 1.2 } });
/** The attacker before he goes: down and back, then HOLD this 0.3-0.4 s. */
export const ready: Partial<Pose> = { lean: 30, hip: -46, crouch: 70, sh: 18, head: -24, hx: 10, feet: [-190, 110], heel: [34, 0], R: { x: -210, y: 210, h: 20, s: "fist" }, L: { x: 190, y: 250, h: 40, s: "fist" } };
/** Running against the hand: the arms go round and hit nothing. */
export const windmill = (t: number): Partial<Pose> => { const a = (s: number) => { const q = t * 15 + s, x = 215 + 85 * Math.cos(q), y = 205 + 150 * Math.sin(q); return { x, y, h: 78 - 30 * Math.sin(q), s: "fist" as const }; }; return { lean: 27, hip: -30, crouch: 16, sh: 12, head: -32, hx: 4, feet: [-60, 60], R: { ...a(0), z: -1 }, L: { ...a(Math.PI), z: 1 } }; };
/** In the air after the push: bent in the middle, arms and legs trail behind the hips. */
export const thrown: Partial<Pose> = { lean: 34, hip: -40, crouch: 40, sh: 20, head: 20, hx: 10, feet: [90, 210], R: { x: 250, y: 120, h: 100, s: "open", z: -1 }, L: { x: 290, y: 30, h: 110, s: "open", z: 1 }, move: "hit" };
/** How far something has flown after `at`: full speed on the first picture, then it slows down. */
export const sent = (t: number, at: number, far: number, k = 5) => (t <= at ? 0 : far * (1 - Math.exp(-k * (t - at))));
