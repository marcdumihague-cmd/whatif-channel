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
