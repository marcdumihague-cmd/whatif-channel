// HQ faces. One 2.5D puppet head: every feature lives on a rounded skull and is projected through `X` when the head turns,
// so eyes narrow, the nose comes off the face and hair masses slide by depth. Everything is a pure function of `t`.
import React from "react";
import { clamp, dark, DAY, Emo, INK, Keyed, keyed, lerp, Light, Lip, lite, mix, noise, rnd, spring, Who } from "./core";

export type HeadProps = { who: Who; t: number; emo: Keyed<Emo>; turn?: number; look?: { x: number; y: number }; lip?: Lip; talk?: boolean; light?: Light; tears?: boolean; seed?: number; outfit?: string; swing?: number };
type P = [number, number];
const { sin, cos, asin, abs, max, min, PI, floor, sign, hypot } = Math;
const f1 = (v: number) => (Math.round(v * 10) / 10).toString();

// ---------- line tools ----------
const sp = (p: P[], closed = false, k = 1 / 6) => { // smooth path through points
  const n = p.length, g = (i: number) => (closed ? p[(i + n) % n] : p[clamp(i, 0, n - 1)]);
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2);
    d += `C${f1(b[0] + (c[0] - a[0]) * k)} ${f1(b[1] + (c[1] - a[1]) * k)} ${f1(c[0] - (e[0] - b[0]) * k)} ${f1(c[1] - (e[1] - b[1]) * k)} ${f1(c[0])} ${f1(c[1])}`;
  }
  return closed ? d + "Z" : d;
};
const poly = (p: P[]) => { // closed outline: soft through gentle bends, sharp at real corners
  const n = p.length, md = (a: P, b: P): P => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], s0 = md(p[n - 1], p[0]); let d = `M${f1(s0[0])} ${f1(s0[1])}`;
  for (let i = 0; i < n; i++) {
    const a = p[(i + n - 1) % n], b = p[i], c = p[(i + 1) % n], ux = b[0] - a[0], uy = b[1] - a[1], vx = c[0] - b[0], vy = c[1] - b[1], q = md(b, c), sharp = ux * vx + uy * vy < 0.55 * hypot(ux, uy) * hypot(vx, vy);
    d += sharp ? `L${f1(b[0])} ${f1(b[1])}L${f1(q[0])} ${f1(q[1])}` : `Q${f1(b[0])} ${f1(b[1])} ${f1(q[0])} ${f1(q[1])}`;
  }
  return d + "Z";
};
const at = (p: P[], u: number): P => { // point on the spline through p
  const n = p.length - 1, s = clamp(u) * n, i = min(n - 1, floor(s)), f = s - i, a = p[max(0, i - 1)], b = p[i], c = p[i + 1], e = p[min(n, i + 2)];
  const h = (j: 0 | 1) => 0.5 * (2 * b[j] + (c[j] - a[j]) * f + (2 * a[j] - 5 * b[j] + 4 * c[j] - e[j]) * f * f + (3 * b[j] - a[j] - 3 * c[j] + e[j]) * f * f * f);
  return [h(0), h(1)];
};
const ribbon = (p: P[], w: (k: number) => number, o: { a?: number; b?: number; off?: (k: number) => number; n?: number } = {}) => { // tapered ink stroke / lock
  const { a = 0, b = 1, off, n = 12 } = o, L: P[] = [], R: P[] = [];
  for (let i = 0; i <= n; i++) {
    const q = i / n, u = lerp(a, b, q), c = at(p, u), c0 = at(p, u - 0.02), c1 = at(p, u + 0.02), dx = c1[0] - c0[0], dy = c1[1] - c0[1], m = hypot(dx, dy) || 1, nx = -dy / m, ny = dx / m, d = off ? off(q) : 0, h = w(q) / 2;
    L.push([c[0] + nx * (d + h), c[1] + ny * (d + h)]); R.push([c[0] + nx * (d - h), c[1] + ny * (d - h)]);
  }
  return poly([...L, ...R.reverse()]);
};
const tip2 = (w: number) => (k: number) => w * sin(PI * clamp(k * 0.94 + 0.03)); // pointed at both ends
const table = (T: [number, number][], y: number) => { for (let i = 1; i < T.length; i++) if (y <= T[i][0]) return lerp(T[i - 1][1], T[i][1], clamp((y - T[i - 1][0]) / (T[i][0] - T[i - 1][0]))); return T[T.length - 1][1]; };

// ---------- acting table ----------
// o lid opening, lo lower lid raise, ang lid slant (+ angry), cl closed-eye arc (- = happy arc), pu pupil, ir iris, by brow raise, ba inner brow down,
// bar arch, bs brows together, asy one brow up, ck cheeks, bl blush, mw mouth width, mc corners up, mo open px, th teeth, tb clenched, sk skew, wob wobble,
// p mouth squareness, sq head stretch, pit look down, rol tilt, te tears, nw nose wrinkle, shk tremble, sw sweat, sp sparkle
const N = { o: 1, lo: 0.12, ang: 0, cl: 0.5, pu: 1, ir: 1, by: 0, ba: 0, bar: 1, bs: 0, asy: 0, ck: 0, bl: 0, mw: 1, mc: 4, mo: 0, th: 0, tb: 0, sk: 0, wob: 0, p: 2.2, sq: 1, pit: 0, rol: 0, te: 0, nw: 0, shk: 0, sw: 0, sp: 0 };
type A = typeof N;
// Mouths stay (nearly) closed in every feeling (user, 2027-01-01: the wide-open mouth is "very unnatural"): the eyes and brows act; a mouth only opens to speak.
const EMO: Record<Emo, Partial<A>> = {
  neutral: {},
  happy: { o: 0.98, lo: 0.5, by: 9, ba: -5, ck: 1, bl: 0.45, mw: 1.35, mc: 15, mo: 6, th: 1, p: 2.6, sq: 1.015, rol: 2 },
  love: { o: 0.96, lo: 0.36, pu: 1.26, ir: 1.12, by: 10, ba: -6, bl: 1, ck: 0.7, mw: 0.95, mc: 12, sp: 1, rol: 6, pit: 0.15 },
  smug: { o: 0.66, lo: 0.36, ang: 0.12, asy: 15, by: -2, ba: 4, mc: 8, sk: 1, mw: 1.2, ck: 0.5, pit: -0.5, rol: -5 },
  angry: { o: 0.82, lo: 0.38, ang: 0.6, pu: 0.8, by: -9, ba: 12, bs: 6, mc: -9, mw: 1.05, mo: 11, tb: 1, p: 3.2, nw: 0.6, pit: 0.5 },
  furious: { o: 1.1, lo: 0.34, ang: 0.8, pu: 0.55, ir: 0.85, by: -11, ba: 18, bs: 9, mc: -10, mw: 1.35, mo: 13, tb: 1, p: 3.4, nw: 1, shk: 1, pit: 0.6, sq: 1.02, bl: 0.6 },
  sad: { o: 0.7, lo: 0.1, ang: -0.5, pu: 1.1, by: 5, ba: -14, bs: 4, mc: -10, mw: 0.8, te: 0.3, pit: 0.7, sq: 0.985, rol: 4 },
  cry: { o: 0.7, lo: 0.36, ir: 1.05, pu: 1.15, ang: -0.6, by: 4, ba: -18, bs: 7, mc: -14, mw: 1.05, mo: 2, th: 0.7, wob: 1, te: 1, shk: 0.6, bl: 0.8, nw: 0.5, pit: 0.1, p: 2.6 },
  shocked: { o: 1.34, lo: -0.12, pu: 0.55, ir: 0.84, by: 17, ba: -9, bar: 1.4, mw: 0.66, mc: -4, mo: 4, p: 2, sq: 1.02, pit: -0.3 },
  scared: { o: 1.28, ang: -0.3, pu: 0.48, ir: 0.76, by: 13, ba: -16, bs: 6, mw: 1.0, mc: -9, mo: 6, tb: 1, wob: 0.9, shk: 0.8, sw: 1, p: 3.2, sq: 0.98 },
  worried: { o: 0.98, ang: -0.32, by: 6, ba: -13, bs: 4, mc: -6, mw: 0.72, wob: 0.4, sk: 0.3, sw: 0.6, rol: -3 },
  determined: { o: 0.8, lo: 0.32, ang: 0.48, by: -8, ba: 10, bs: 4, mc: -3, mw: 0.9, pit: 0.35 },
  laugh: { o: 0, cl: -1.15, lo: 0.8, by: 13, ba: -8, ck: 1, bl: 0.6, mw: 1.5, mc: 18, mo: 11, th: 1, p: 2.8, sq: 1.02, pit: -0.7 },
  asleep: { o: 0, cl: 0.8, by: -1, ba: -3, mc: 1, mw: 0.7, mo: 4, pit: 0.8, rol: 7 },
};
// Stronger acting (user, 2026-12-30: "work on the facial expressions"): eyes squeeze, brows travel twice as far, mouths fill the lower face, and the feeling stays in the mouth while they talk.
// Opt in per film, so finished films don't change: <BigFaces.Provider value={true}>.
export const BigFaces = React.createContext(false);
const BIG: Partial<Record<Emo, Partial<A>>> = {
  happy: { o: 0.8, lo: 0.8, by: 13, mw: 1.6, mc: 20, mo: 7 },
  love: { pu: 1.4, ir: 1.18, by: 15, ba: -11, mc: 18, mw: 1.25, lo: 0.5, rol: 9 },
  smug: { o: 0.72, lo: 0.46, ang: 0.26, asy: 24, by: -3, ba: 8, mc: 12, sk: 1.3, mw: 1.3, pit: -0.9, rol: -8 },
  angry: { o: 0.86, lo: 0.46, ang: 0.8, by: -13, ba: 21, bs: 10, mc: -14, mw: 1.35, mo: 16, nw: 0.9 },
  furious: { o: 1.12, lo: 0.42, ang: 0.92, pu: 0.45, by: -15, ba: 27, bs: 13, mc: -15, mw: 1.6, mo: 17, sq: 1.02, bl: 0.9 },
  sad: { o: 0.8, lo: 0.12, ang: -0.7, by: 9, ba: -25, bs: 8, mc: -18, mw: 1.1, te: 0.6, pit: 1, rol: 7 },
  cry: { o: 0.74, lo: 0.42, ang: -0.8, by: 7, ba: -29, bs: 11, mc: -21, mw: 1.15, mo: 2, nw: 0.8 },
  shocked: { o: 1.46, pu: 0.46, ir: 0.78, by: 23, ba: -13, bar: 1.8, mo: 6, mw: 0.7, mc: -6, sq: 1.03 },
  scared: { o: 1.46, pu: 0.34, ir: 0.66, by: 20, ba: -28, bs: 9, mw: 1.15, mc: -13, mo: 8 },
  worried: { o: 1.06, ang: -0.6, by: 10, ba: -25, bs: 9, mc: -13, mw: 1 },
  determined: { o: 0.86, lo: 0.38, ang: 0.68, by: -12, ba: 18, bs: 8, mc: -8, mw: 1.1 },
  laugh: { by: 18, mw: 1.7, mc: 22, mo: 13, sq: 1.02, pit: -0.9 },
};
// mouth shapes: w width, o opening px, p squareness, th upper teeth, tb both teeth rows, to tongue, tu tongue tip up, gv lip under teeth
type Vis = { w: number; o: number; p: number; th: number; tb: number; to: number; tu: number; gv: number };
const V0: Vis = { w: 1, o: 0, p: 2.2, th: 0, tb: 0, to: 0, tu: 0, gv: 0 };
const VIS: Record<string, Partial<Vis>> = { X: {}, A: { w: 0.94 }, B: { w: 1.1, o: 15, p: 3.2, tb: 1 }, C: { w: 1.08, o: 28, th: 1, to: 0.7 }, D: { w: 1.12, o: 46, p: 2.4, th: 1, to: 1 }, E: { w: 0.7, o: 30, p: 2, to: 0.5, th: 0.4 }, F: { w: 0.42, o: 15, p: 2 }, G: { w: 0.98, o: 12, p: 2.4, th: 1, gv: 1 }, H: { w: 0.98, o: 26, th: 0.8, to: 0.6, tu: 1 } };

// ---------- cast ----------
type D = { skin: string; hair: string; iris: string; lips: number; out: P[]; ex: number; ey: number; ew: number; eH: number; eL: number; ir: number; tilt: number; lash: number; bw: number; bg: number; ba: number; brow: string; arch?: number; lid?: number; st?: number; ny: number; nw: number; nz: number; my: number; hw: number; age: number; bare?: boolean; cap?: string; bun?: boolean; bald?: boolean }; // bald: no hair, a full beard in the hair colour
// // bare, cap: the DOCTOR's head without the mask, and the colour of the cap (a cleaner's headscarf)
export const CAST: Record<Who, D> = {
  ME: { skin: "#F5C6A2", hair: "#4A2C22", iris: "#3FA562", lips: 0, out: [[0, -246], [48, -236], [80, -200], [87, -160], [84, -124], [79, -92], [62, -58], [33, -30], [12, -21]], ex: 41, ey: -115, ew: 53, eH: 28, eL: 12, ir: 19.5, tilt: 2, lash: 0.35, bw: 10, bg: 39, ba: 0, brow: "#3A2019", ny: -77, nw: 8, nz: 18, my: -51, hw: 21, age: 0 },
  IVY: { skin: "#FCD2B6", hair: "#A8432A", iris: "#1FA39B", lips: 1, out: [[0, -244], [48, -234], [79, -200], [86, -160], [85, -122], [83, -94], [66, -59], [30, -28], [8, -20]], ex: 43, ey: -112, ew: 59, eH: 33, eL: 13, ir: 22.5, tilt: 4, lash: 1, bw: 7.5, bg: 42, ba: 1, brow: "#8A3322", ny: -74, nw: 6, nz: 15, my: -49, hw: 17, age: 0 },
  HALE: { skin: "#C88E62", hair: "#A9A8B4", iris: "#8A5A2E", lips: 0, out: [[0, -246], [50, -238], [82, -204], [90, -164], [88, -126], [90, -92], [80, -52], [48, -24], [18, -15]], ex: 39, ey: -122, ew: 48, eH: 24, eL: 10, ir: 17, tilt: -2, lash: 0, bw: 14, bg: 32, ba: -1, brow: "#8C8A97", ny: -84, nw: 15, nz: 27, my: -47, hw: 24, age: 1 },
  BRETT: { skin: "#F2BE95", hair: "#E9B94F", iris: "#3F83E0", lips: 0.1, out: [[0, -246], [48, -237], [77, -202], [81, -160], [79, -124], [80, -100], [73, -58], [44, -22], [17, -14]], ex: 39, ey: -119, ew: 50, eH: 26, eL: 10, ir: 17.5, tilt: 4, lash: 0.3, bw: 12, bg: 34, ba: 5, brow: "#8F5F22", arch: 0.35, lid: 0.94, st: 0.12, ny: -80, nw: 10, nz: 25, my: -50, hw: 23, age: 0 },
  NURSE: { skin: "#8A5638", hair: "#2A1D22", iris: "#5A3320", lips: 0.45, out: [[0, -246], [50, -236], [80, -200], [85, -160], [83, -122], [80, -88], [66, -50], [38, -24], [14, -17]], ex: 40, ey: -119, ew: 47, eH: 23, eL: 10, ir: 16.5, tilt: 1, lash: 0.3, bw: 10, bg: 34, ba: 0, brow: "#20151A", ny: -83, nw: 14, nz: 21, my: -51, hw: 23, age: 0 },
  DOCTOR: { skin: "#DCA67C", hair: "#33222A", iris: "#7A4A22", lips: 0.6, out: [[0, -246], [48, -236], [79, -200], [85, -160], [82, -124], [79, -92], [62, -56], [32, -28], [10, -20]], ex: 41, ey: -121, ew: 52, eH: 27, eL: 11, ir: 18.5, tilt: 3, lash: 0.7, bw: 7.5, bg: 38, ba: 1, brow: "#33222A", ny: -84, nw: 8, nz: 20, my: -52, hw: 18, age: 0.35 },
  MILO: { skin: "#B47A50", hair: "#33211F", iris: "#7A4A26", lips: 0.15, out: [[0, -246], [48, -236], [80, -200], [86, -160], [84, -124], [79, -92], [61, -57], [32, -29], [11, -20]], ex: 42, ey: -116, ew: 53, eH: 29, eL: 12, ir: 20, tilt: 1, lash: 0.4, bw: 11, bg: 40, ba: -1, brow: "#2A1A19", ny: -78, nw: 11, nz: 19, my: -50, hw: 22, age: 0 },
  LNORA: { skin: "#EDBE96", hair: "#231F33", iris: "#6B3F2A", lips: 0.95, out: [[0, -244], [48, -234], [80, -200], [87, -160], [86, -122], [82, -92], [63, -57], [28, -27], [8, -19]], ex: 43, ey: -112, ew: 57, eH: 31, eL: 12, ir: 22.5, tilt: 6, lash: 1, bw: 7.5, bg: 40, ba: 0, brow: "#2A2230", ny: -75, nw: 7, nz: 14, my: -49, hw: 17, age: 0 },
  TANNER: { skin: "#F7D2B8", hair: "#5A3520", iris: "#6E8AA0", lips: 0.1, out: [[0, -248], [46, -239], [75, -203], [80, -160], [79, -124], [78, -98], [66, -56], [36, -20], [13, -11]], ex: 39, ey: -121, ew: 50, eH: 24, eL: 9, ir: 17, tilt: 5, lash: 0.25, bw: 11, bg: 35, ba: 4, brow: "#452717", arch: 0.5, lid: 0.9, st: 0.1, ny: -81, nw: 9, nz: 26, my: -47, hw: 23, age: 0 },
  NOAH: { skin: "#B9794E", hair: "#2B2026", iris: "#6B3E1E", lips: 0.25, out: [[0, -246], [48, -236], [80, -200], [86, -160], [83, -124], [78, -92], [62, -56], [34, -29], [12, -20]], ex: 41, ey: -115, ew: 53, eH: 28, eL: 12, ir: 19.5, tilt: 1, lash: 0.35, bw: 10.5, bg: 41, ba: 0, brow: "#221820", ny: -78, nw: 11, nz: 20, my: -50, hw: 21, age: 0 },
  NORA: { skin: "#EDB58C", hair: "#2A1F3A", iris: "#8A5A24", lips: 1, out: [[0, -244], [48, -234], [79, -200], [86, -160], [85, -122], [83, -94], [66, -58], [30, -27], [8, -19]], ex: 43, ey: -110, ew: 58, eH: 32, eL: 13, ir: 22, tilt: 5, lash: 1, bw: 8, bg: 40, ba: 1, brow: "#2A1F30", ny: -73, nw: 7, nz: 15, my: -48, hw: 18, age: 0 },
  COLE: { skin: "#F6CDB0", hair: "#A44A22", iris: "#5E8F6A", lips: 0.1, out: [[0, -246], [48, -237], [77, -202], [82, -160], [80, -124], [82, -98], [75, -56], [46, -21], [18, -13]], ex: 39, ey: -119, ew: 50, eH: 25, eL: 10, ir: 17, tilt: 5, lash: 0.3, bw: 11, bg: 33, ba: 6, brow: "#7A3216", arch: 0.4, lid: 0.9, st: 0.05, ny: -80, nw: 10, nz: 26, my: -50, hw: 24, age: 0 },
  REED: { skin: "#D79C70", hair: "#241A20", iris: "#5A3A22", lips: 0, out: [[0, -246], [48, -236], [80, -200], [87, -160], [84, -124], [79, -92], [62, -58], [33, -30], [12, -21]], ex: 41, ey: -115, ew: 53, eH: 28, eL: 12, ir: 19.5, tilt: 2, lash: 0.35, bw: 11, bg: 39, ba: 0, brow: "#1E151A", ny: -77, nw: 9, nz: 18, my: -51, hw: 21, age: 0 },
  JACE: { skin: "#D79C70", hair: "#241A20", iris: "#5A3A22", lips: 0, out: [[0, -246], [48, -236], [80, -200], [87, -160], [84, -124], [79, -92], [62, -58], [33, -30], [12, -21]], ex: 41, ey: -115, ew: 53, eH: 28, eL: 12, ir: 19.5, tilt: 2, lash: 0.35, bw: 11, bg: 39, ba: 0, brow: "#1E151A", ny: -77, nw: 9, nz: 18, my: -51, hw: 21, age: 0 },
  ZOE: { skin: "#FBD9C2", hair: "#EFE2C2", iris: "#3F83C0", lips: 0.95, out: [[0, -244], [48, -234], [80, -200], [87, -160], [86, -122], [82, -92], [63, -57], [28, -27], [8, -19]], ex: 43, ey: -112, ew: 57, eH: 31, eL: 12, ir: 22.5, tilt: 6, lash: 1, bw: 7.5, bg: 40, ba: 0, brow: "#A89468", ny: -75, nw: 7, nz: 14, my: -49, hw: 17, age: 0 },
  SAM: { skin: "#F3C7A4", hair: "#9A6A3E", iris: "#4E7A4A", lips: 0, out: [[0, -246], [48, -236], [80, -200], [87, -160], [84, -124], [79, -92], [62, -58], [33, -30], [12, -21]], ex: 41, ey: -115, ew: 53, eH: 28, eL: 12, ir: 19.5, tilt: 2, lash: 0.35, bw: 10, bg: 39, ba: 0, brow: "#6E4726", ny: -77, nw: 8, nz: 18, my: -51, hw: 21, age: 0 },
  THEO: { skin: "#B87A50", hair: "#3A221C", iris: "#4A2A18", lips: 0, out: [[0, -246], [48, -236], [80, -200], [87, -160], [84, -124], [79, -92], [62, -58], [33, -30], [12, -21]], ex: 41, ey: -115, ew: 53, eH: 28, eL: 12, ir: 19.5, tilt: 2, lash: 0.35, bw: 10, bg: 39, ba: 0, brow: "#2E1A16", ny: -77, nw: 8, nz: 18, my: -51, hw: 21, age: 0 },
  COLT: { skin: "#F1C4A2", hair: "#F3EBDC", iris: "#6E8AA0", lips: 0.1, out: [[0, -248], [46, -239], [75, -203], [80, -160], [79, -124], [78, -98], [66, -56], [36, -20], [13, -11]], ex: 39, ey: -121, ew: 50, eH: 24, eL: 9, ir: 17, tilt: 5, lash: 0.25, bw: 11, bg: 35, ba: 4, brow: "#8F7F66", arch: 0.5, lid: 0.9, st: 0.1, ny: -81, nw: 9, nz: 26, my: -47, hw: 23, age: 0 },
  MIA: { skin: "#9A6240", hair: "#1E1620", iris: "#5A3320", lips: 1, out: [[0, -244], [48, -234], [79, -200], [86, -160], [85, -122], [83, -94], [66, -58], [30, -27], [8, -19]], ex: 43, ey: -110, ew: 58, eH: 32, eL: 13, ir: 22, tilt: 5, lash: 1, bw: 8, bg: 40, ba: 1, brow: "#1E1620", ny: -73, nw: 10, nz: 15, my: -48, hw: 18, age: 0 },
  MAYA: { skin: "#B87A50", hair: "#3A221C", iris: "#4A2A18", lips: 1, out: [[0, -244], [48, -234], [79, -200], [86, -160], [85, -122], [83, -94], [66, -58], [30, -27], [8, -19]], ex: 43, ey: -110, ew: 58, eH: 32, eL: 13, ir: 22, tilt: 5, lash: 1, bw: 8, bg: 40, ba: 1, brow: "#2E1A16", ny: -73, nw: 10, nz: 15, my: -48, hw: 18, age: 0 },
  FINN: { skin: "#E2AE84", hair: "#2A1C1E", iris: "#4A6A8A", lips: 0.15, out: [[0, -246], [48, -236], [80, -200], [86, -160], [84, -124], [79, -92], [61, -57], [32, -29], [11, -20]], ex: 42, ey: -116, ew: 53, eH: 29, eL: 12, ir: 20, tilt: 1, lash: 0.4, bw: 11, bg: 40, ba: -1, brow: "#231619", ny: -78, nw: 11, nz: 19, my: -50, hw: 22, age: 0 },
  DEAN: { skin: "#E9B892", hair: "#2B2024", iris: "#4A5A4A", lips: 0.1, out: [[0, -248], [46, -239], [75, -203], [80, -160], [79, -124], [78, -98], [66, -56], [36, -20], [13, -11]], ex: 39, ey: -121, ew: 50, eH: 24, eL: 9, ir: 17, tilt: 5, lash: 0.25, bw: 13, bg: 35, ba: 4, brow: "#231A1C", arch: 0.5, lid: 0.9, st: 0.1, ny: -81, nw: 9, nz: 26, my: -47, hw: 23, age: 0 },
  LIA: { skin: "#F6C9A6", hair: "#C98B4A", iris: "#5A8A4A", lips: 1, out: [[0, -244], [48, -234], [79, -200], [86, -160], [85, -122], [83, -94], [66, -59], [30, -28], [8, -20]], ex: 43, ey: -112, ew: 59, eH: 33, eL: 13, ir: 22.5, tilt: 4, lash: 1, bw: 7.5, bg: 42, ba: 1, brow: "#8A5E30", ny: -74, nw: 6, nz: 15, my: -49, hw: 17, age: 0 },
  GWEN: { skin: "#EDBE98", hair: "#6E5A50", iris: "#7A4A22", lips: 0.7, out: [[0, -246], [48, -236], [79, -200], [85, -160], [82, -124], [79, -92], [62, -56], [32, -28], [10, -20]], ex: 41, ey: -121, ew: 52, eH: 27, eL: 11, ir: 18.5, tilt: 3, lash: 0.7, bw: 7.5, bg: 38, ba: 1, brow: "#5E3E2A", ny: -84, nw: 8, nz: 20, my: -52, hw: 18, age: 1 },
  CARLA: { skin: "#D79A72", hair: "#6A1E3A", iris: "#3E6E3A", lips: 1, out: [[0, -246], [48, -236], [79, -200], [85, -160], [82, -124], [79, -92], [62, -56], [32, -28], [10, -20]], ex: 41, ey: -121, ew: 52, eH: 27, eL: 11, ir: 18.5, tilt: 3, lash: 1, bw: 7.5, bg: 38, ba: 1, brow: "#3E1424", ny: -84, nw: 8, nz: 20, my: -52, hw: 18, age: 0.4 },
  KIT: { skin: "#F1CDB0", hair: "#1E1A26", iris: "#5E7EA8", lips: 0, out: [[0, -246], [48, -236], [80, -200], [87, -160], [84, -124], [79, -92], [62, -58], [33, -30], [12, -21]], ex: 41, ey: -115, ew: 53, eH: 28, eL: 12, ir: 19.5, tilt: 2, lash: 0.35, bw: 10, bg: 39, ba: 0, brow: "#1C1822", ny: -77, nw: 8, nz: 18, my: -51, hw: 21, age: 0 },
  ELI: { skin: "#F6CBA8", hair: "#C9702E", iris: "#3E8A5A", lips: 0, out: [[0, -246], [48, -236], [80, -200], [87, -160], [84, -124], [79, -92], [62, -58], [33, -30], [12, -21]], ex: 41, ey: -115, ew: 53, eH: 28, eL: 12, ir: 19.5, tilt: 2, lash: 0.35, bw: 10, bg: 39, ba: 0, brow: "#8A4A1E", ny: -77, nw: 8, nz: 18, my: -51, hw: 21, age: 0 },
  VERA: { skin: "#F7DDCB", hair: "#F0E3C6", iris: "#6F9AA8", lips: 1, out: [[0, -246], [48, -236], [79, -200], [85, -160], [82, -124], [79, -92], [62, -56], [32, -28], [10, -20]], ex: 41, ey: -121, ew: 52, eH: 27, eL: 11, ir: 18.5, tilt: 3, lash: 1, bw: 6.5, bg: 38, ba: 5, brow: "#A08F6A", ny: -84, nw: 8, nz: 20, my: -52, hw: 18, age: 1 },
  JUNE: { skin: "#A9704A", hair: "#2A1A1E", iris: "#5A3420", lips: 1, out: [[0, -244], [48, -234], [79, -200], [86, -160], [85, -122], [83, -94], [66, -58], [30, -27], [8, -19]], ex: 43, ey: -110, ew: 58, eH: 32, eL: 13, ir: 22, tilt: 5, lash: 1, bw: 8, bg: 40, ba: 1, brow: "#22161A", ny: -73, nw: 7, nz: 15, my: -48, hw: 18, age: 0 },
};
export const SKIN = Object.fromEntries(Object.entries(CAST).map(([k, v]) => [k, v.skin])) as Record<Who, string>;

// ---------- light ----------
const boost = (c: string, k: number) => "#" + [1, 3, 5].map((i) => Math.round(min(255, parseInt(c.slice(i, i + 2), 16) * k + (k > 1 ? 10 * (k - 1) : 0))).toString(16).padStart(2, "0")).join(""); // brighter / darker, keeps the hue
type Tone = { h: string; l: string; m: string; s: string; d: string };
const soft = (c: Tone): Tone => ({ ...c, m: mix(c.m, c.l, 0.5), s: mix(c.s, c.m, 0.6) }); // blond: gentle shadows
const toner = (L: Light) => (c: string, w = 1, warm = 0): Tone => { // warm = blood under the skin in the shadow tones
  const night = L.dim ?? 0, dk = (x: string) => mix(x, dark(L.amb, 0.6), night * 0.9), k = 0.05 + night * 0.12;
  const tint = (x: string, o: number) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(x.slice(i, i + 2), 16) * lerp(1, parseInt(L.key.slice(i, i + 2), 16) / 255, o)).toString(16).padStart(2, "0")).join(""), c0 = tint(c, (0.16 + night * 0.95) * (warm ? 0.7 : 1)); // coloured light multiplies
  return { h: dk(mix(mix(lite(c0, 0.32 * w), boost(c0, 1.3), 0.5), L.key, k + 0.06)), l: dk(mix(warm ? mix(boost(c0, 1.04), "#E8805A", night * 0.9) : c0, L.key, k * (warm ? 0.6 : 1))), m: dk(mix(mix(boost(c0, 0.86), "#D8553F", warm), L.amb, 0.12)), s: dk(mix(mix(boost(c0, 0.7), "#A8324A", warm), L.amb, 0.24)), d: dk(mix(boost(c0, 0.42), L.amb, 0.2)) };
};
export const skinTones = (who: Who, light: Light = DAY) => toner(light)(CAST[who].skin, 1, 0.13); // h light spot, l lit, m mid, s shadow, d line: so necks and hands match the face

// ---------- pose ----------
const FAR: [number, number][] = [[-246, -4], [-200, 0], [-160, 3], [-140, 0], [-122, -6], [-98, 3], [-62, 3], [-34, 15], [-14, 32]];
const NEAR: [number, number][] = [[-246, 2], [-200, 4], [-160, 12], [-122, 19], [-92, 17], [-58, 10], [-30, 16], [-14, 26]];
const pose = (q: HeadProps, big = false) => {
  const { who, t, emo, look = { x: 0, y: 0 }, lip, talk, tears, seed = who.charCodeAt(0) + who.length } = q, D = CAST[who], L = q.light ?? DAY, T = toner(L), sw = clamp(q.swing ?? 0, -2, 2);
  const key = keyed(t, emo), s = key.since, changed = key.a !== key.b;
  const k = !changed || s > 1.2 ? 1 : s < 0.07 ? -0.13 * sin((PI * s) / 0.07) : spring(s, 0.07, 0.42), a = { ...N, ...EMO[key.a], ...(big && BIG[key.a]) }, b = { ...N, ...EMO[key.b], ...(big && BIG[key.b]) };
  const e = Object.fromEntries(Object.keys(N).map((x) => [x, lerp(a[x as keyof A], b[x as keyof A], k)])) as A;
  if (tears) e.te = max(e.te, 0.85);
  // laughing shakes, crying sobs, sleeping breathes
  const lau = key.b === "laugh" ? k : 0, sob = key.b === "cry" ? k : 0, slp = key.b === "asleep" ? k : 0;
  const ha = lau * abs(sin(t * 13)) * (0.6 + 0.4 * noise(t * 1.3, seed)), sb = sob * max(0, sin(t * 7.3 + sin(t * 2.1) * 2)) ** 3;
  e.mo += ha * 3 + sb * 1 + slp * sin(t * 1.7) * 2; e.o *= 1 - sb * 0.5; e.pit += -ha * 0.35 + slp * sin(t * 1.7) * 0.18 - sb * 0.3;
  // blinks: irregular, sometimes double, one on every change of emotion
  const bl = (d: number) => (d < 0 || d > 0.24 ? 1 : d < 0.07 ? 1 - d / 0.07 : d < 0.1 ? 0 : (d - 0.1) / 0.14), SL = 2.7, i = floor(t / SL + rnd(seed)), t0 = (i - rnd(seed)) * SL + rnd(i + seed * 13) * 1.9;
  const calm = !(changed && s < 1) && e.o < 1.2; // no stray blink on top of a reaction
  let blink = calm ? min(bl(t - t0), rnd(i * 3 + seed) > 0.72 ? bl(t - t0 - 0.3) : 1) : 1; if (changed) blink = min(blink, 0.15 + bl(s));
  e.o *= blink * (e.o < 1.2 ? D.lid ?? 1 : 1); if (e.cl > 0 || blink < 1) e.lo = lerp(max(e.lo, 0.2), e.lo, blink);
  // eye darts
  const di = floor(t / 0.83 + rnd(seed + 5)), df = clamp((t / 0.83 + rnd(seed + 5) - di) / 0.09), dart = (o: number, amp: number) => lerp(rnd(di - 1 + o + seed), rnd(di + o + seed), df) * amp - amp / 2;
  const gx = clamp(look.x, -1.2, 1.2) + dart(0, 0.22) + (e.shk > 0.5 ? noise(t * 19, seed) * 0.05 : 0), gy = clamp(look.y, -1.2, 1.2) + dart(91, 0.14);
  const turn = clamp((q.turn ?? 0.3) + look.x * 0.07 + noise(t * 0.45, seed + 3) * 0.05, -1.05, 1.05), th = turn * 0.45, R = 98;
  const X = (x: number, z = 0) => { const v = clamp(x / R, -1, 1); return R * sin(clamp(asin(v) + th, -1.5, 1.5)) - 9 * turn + z * sin(th) * 1.25; };
  // mouth
  let v = lip?.v ?? "X", o = lip?.o ?? 0, speaking = !!lip && v !== "X";
  if (!lip && talk) { const n = t * 6.4 + seed, j = floor(n), f = n - j; v = "BCDHECGFA"[floor(rnd(j + seed) * 9)]; o = sin(PI * clamp(f * 1.05)) * (0.45 + 0.55 * rnd(j * 5 + 1)) * (noise(t * 1.1, seed) > -0.62 ? 1 : 0); speaking = o > 0.02; }
  const m = { ...V0, w: 1, o: e.mo, p: e.p, th: e.th, tb: e.tb, to: e.mo > 20 ? 0.8 : 0.2 };
  if (speaking) { const z = { ...V0, ...VIS[v] }, loud = 1 + clamp(e.mo / (big ? 70 : 90), 0, big ? 0.75 : 0.35); m.w = z.w; m.o = min(30, z.o * (0.3 + 0.7 * clamp(o)) * loud); /* never wider: user 2027-01-01 */ m.p = z.p; m.th = z.th; m.tb = max(z.tb, z.th && e.nw > 0.5 ? 0.7 : 0); m.to = z.to; m.tu = z.tu; m.gv = z.gv; }
  const pitch = e.pit + look.y * 0.25 + noise(t * 0.5, seed + 9) * 0.09, dy = pitch * 8, jaw = m.o * 0.64;
  const trem = e.shk * 1.3, rol = e.rol * (turn < 0 ? -1 : 1) + noise(t * 0.55, seed) * 1.1 - sw * 2 + noise(t * 17, seed) * trem * 0.4, ox = noise(t * 21, seed + 1) * trem, oy = noise(t * 0.7, seed + 2) * 1.5 - ha * 5 + slp * sin(t * 1.7) * 2;
  const ant = changed && s < 0.07 ? sin((PI * s) / 0.07) * 0.02 : 0, sq = e.sq - ant + noise(t * 0.8, seed + 4) * 0.003;
  const xf = `translate(${f1(ox)} ${f1(oy)}) rotate(${rol.toFixed(2)}) scale(${(1 / Math.sqrt(sq)).toFixed(4)} ${sq.toFixed(4)})`;
  // skull outline, both sides, each with its own "turning toward / away" shape
  const side = (S: number): P[] => D.out.map(([x, y]) => { const f = turn * S, g = f > 0 ? table(FAR, y) * f : table(NEAR, y) * f, drop = y > -75 ? jaw * clamp((y + 75) / 45) : 0; return [S * (x + g), y + drop + (y > -70 ? dy * 0.35 : 0)]; });
  const face: P[] = [...side(1), ...side(-1).reverse().slice(0, -1)];
  // hair point: f 1 = lies on the front of the skull, 0 = crown/side, -1 = behind
  const hp = (x: number, y: number, f = 0): P => [f >= 0 ? lerp(x * (1 - 0.03 * abs(turn)) - 5 * turn, X(clamp(x, -96, 96)) + (x - clamp(x, -96, 96)), f) : x + 22 * turn * f, y + dy * (f > 0 ? 0.75 * f : 0.6 * f)];
  // follow-through: tips lag, every lock on its own clock
  const flow = (p: P[], id: number, amp = 1): P[] => p.map(([x, y], j) => { const u = j / (p.length - 1), w = u * u * amp; return [x + w * (noise(t * 0.9 - u * 0.7 + id * 0.37, id + seed) * 3.4 - sw * 17) - w * rol * 0.35, y + w * (noise(t * 0.8 - u * 0.5, id + seed + 40) * 1.8 - abs(sw) * 3 - ha * 3)]; });
  return { big, D, L, T, e, m, X, turn, th, gx, gy, dy, jaw, xf, face, hp, flow, sw, t, seed, who, sk: T(D.skin, 1, 0.13), hr: who === "BRETT" ? soft(T(D.hair, 1, 0.1)) : T(D.hair), lau, gown: q.outfit === "gown" };
};
type Pose = ReturnType<typeof pose>;

// ---------- hair ----------
const lockW = (w: number, root: number) => (k: number) => w * (k < 0.3 ? lerp(root, 1, sin((k / 0.3) * PI / 2)) : (1 - ((k - 0.3) / 0.7) ** 1.7) ** 0.9);
const Lock: React.FC<{ q: Pose; id: number; p: P[]; w: number; c?: Tone; amp?: number; hi?: number; ink?: number; root?: number; flat?: boolean }> = ({ q, id, p, w, c = q.hr, amp = 1, hi = 1, ink = 1.5, root = 0.22, flat }) => {
  const g = q.flow(p, id, amp), A0 = at(g, 0.4), B0 = at(g, 0.5), nx = -(B0[1] - A0[1]), ny = B0[0] - A0[0], s = nx * -q.L.side * 0.75 + ny * 0.65 > 0 ? 1 : -1;
  const pr = lockW(w, root), mid = at(g, 0.5), edge = mid[0] * -q.L.side > 100;
  const body = ribbon(g, pr, { n: 16 });
  return (
    <g>
      <path d={body} fill={c.l} stroke={mix(c.d, INK, 0.6)} strokeWidth={ink} strokeLinejoin="round" />
      <path d={ribbon(g, (k) => pr(k) * 0.5, { off: (k) => s * pr(k) * 0.25, n: 16 })} fill={c.m} />
      <path d={ribbon(g, (k) => pr(k) * 0.24 * sin(PI * k) ** 0.5, { off: (k) => s * pr(k) * 0.37, n: 12 })} fill={c.s} />
      {!flat && <path d={ribbon(g, tip2(w * 0.2 * hi), { a: 0.2, b: 0.5, off: () => -s * w * 0.24, n: 8 }) + ribbon(g, tip2(w * 0.09 * hi), { a: 0.26, b: 0.62, off: () => -s * w * 0.08, n: 8 }) + ribbon(g, tip2(w * 0.05), { a: 0.6, b: 0.84, off: () => -s * w * 0.14, n: 5 })} fill={c.h} />}
      {!flat && w > 16 && <path d={ribbon(g, tip2(1.7), { a: 0.12, b: 0.93, off: (k) => s * pr(0.12 + k * 0.8) * 0.04, n: 9 }) + ribbon(g, tip2(1.5), { a: 0.3, b: 0.97, off: (k) => -s * pr(0.3 + k * 0.67) * 0.3, n: 8 }) + ribbon(g, tip2(1.5), { a: 0.05, b: 0.7, off: (k) => s * pr(0.05 + k * 0.65) * 0.26, n: 8 })} fill={c.d} opacity={0.75} />}
      {edge && <path d={ribbon(g, tip2(max(2, min(4.4, w * 0.1))), { a: 0.08, b: 0.92, off: (k) => -q.L.side * sign(nx || 1) * (pr(0.08 + k * 0.84) / 2 - 1.8), n: 10 })} fill={q.L.rim} opacity={0.9} />}
    </g>
  );
};
// [points, width, depth, sway]
type LK = [P[], number, number, number?];
const Locks: React.FC<{ q: Pose; L: LK[]; id?: number; c?: Tone; hi?: number; flat?: boolean; ink?: number; only?: "halo" | "body"; root?: number }> = ({ q, L, id = 0, c, hi, flat, ink, only, root = only ? 0.04 : 0.22 }) => <>{only !== "body" && <path d={L.map(([p, w, f, amp = 1], i) => ribbon(q.flow(p.map(([x, y]) => q.hp(x, y, f)), id + i, amp), lockW(w, root), { n: 12 })).join("")} fill={INK} stroke={INK} strokeWidth={6} strokeLinejoin="round" />}{only !== "halo" && L.map(([p, w, f, amp = 1], i) => <Lock key={i} q={q} id={id + i} p={p.map(([x, y]) => q.hp(x, y, f))} w={w} amp={amp} c={c} hi={hi} flat={flat} ink={ink} root={root} />)}</>;
const dense = (L: LK[], k = 0.74): LK[] => L.flatMap((l, i) => { const m = L[i + 1], thin: LK = [l[0], l[1] * k, l[2], l[3]]; const v = 0.75 + rnd(i * 3 + 1) * 0.55, tx = (rnd(i + 40) - 0.5) * 22, ty = (rnd(i + 60) - 0.5) * 16; return m && m[0].length === l[0].length ? [thin, [l[0].map(([x, y], j) => [(x + m[0][j][0]) / 2 + (tx * j) / 3, (y + m[0][j][1]) / 2 + (ty * j) / 3] as P), ((l[1] + m[1]) / 2) * k * v, (l[2] + m[2]) / 2, l[3]] as LK] : [thin]; }); // adds an in-between lock
const Wisps: React.FC<{ q: Pose; L: LK[]; id?: number; c?: string }> = ({ q, L, id = 300, c = q.hr.m }) => <>{L.map(([p, w, f, amp = 1.1], i) => <path key={i} d={ribbon(q.flow(p.map(([x, y]) => q.hp(x, y, f)), id + i, amp), (k) => w * (1 - k * 0.85))} fill={i % 2 ? q.hr.l : c} />)}</>;

const ME_TUFTS: LK[] = [ // sides and back: few, big, uneven
  [[[-78, -178], [-92, -170], [-102, -148], [-104, -122]], 34, 0], [[[-74, -214], [-92, -214], [-108, -202], [-118, -180]], 42, 0], [[[80, -178], [92, -170], [101, -148], [102, -124]], 32, 0], [[[76, -216], [92, -218], [106, -208], [118, -188]], 40, 0]];
const ME_CROWN: LK[] = [ // swept over from the parting, one cowlick against the flow
  [[[-6, -250], [-46, -268], [-84, -258], [-112, -234]], 46, 0.1], [[[52, -240], [82, -256], [102, -248], [116, -232]], 36, 0.1], [[[24, -254], [-6, -282], [-44, -288], [-78, -276]], 44, 0.1], [[[34, -250], [50, -278], [74, -286], [96, -278]], 34, 0.1], [[[30, -252], [26, -280], [8, -296], [-16, -300]], 30, 0.1]];
const ME_FRINGE: LK[] = [ // parted on one side, falls across the forehead
  [[[4, -262], [-62, -240], [-90, -184], [-84, -118]], 44, 0.35], [[[44, -258], [84, -230], [92, -176], [84, -118]], 40, 0.35], [[[40, -262], [70, -240], [80, -204], [66, -166]], 40, 0.85],
  [[[20, -264], [-40, -248], [-78, -204], [-74, -148]], 50, 0.85], [[[34, -264], [-14, -246], [-52, -208], [-48, -156]], 50, 0.95], [[[42, -262], [12, -242], [-20, -210], [-16, -168]], 44, 1], [[[44, -260], [34, -238], [16, -214], [14, -188]], 24, 1]];
const wave = (x: number, y0: number, y1: number, a: number, S: number, n = 6): P[] => Array.from({ length: n }, (_, i) => [x + S * (i % 2 ? a : -a) * (0.7 + 0.12 * i), lerp(y0, y1, i / (n - 1))]);
const IVY_SIDE = (S: number): LK[] => [ // frames the face, falls over the shoulders in waves
  [[[14, -256], [S * 62, -250], [S * 98, -198], ...wave(S * 106, -128, 150, 11, S)], 44, 0.05, 2.6],
  [[[14, -256], [S * 54, -248], [S * 94, -198], ...wave(S * 95, -140, 118, 12, -S)], 40, 0.2, 2.4],
  [[[14, -258], [S * 48, -244], [S * 86, -196], ...wave(S * 88, -140, 44, 9, S, 5)], 30, 0.45, 2.1]];
const IVY_L: LK[] = IVY_SIDE(-1), IVY_R: LK[] = IVY_SIDE(1);
const IVY_BANGS: LK[] = [ // curtain bangs from an off-centre part
  [[[16, -262], [52, -250], [82, -206], [84, -158], [100, -122]], 34, 0.6, 1], [[[14, -262], [-34, -254], [-76, -208], [-84, -152], [-102, -112]], 36, 0.6, 1], [[[20, -260], [46, -240], [64, -204], [70, -172], [86, -150]], 24, 0.9, 1], [[[12, -260], [-20, -240], [-52, -202], [-66, -164], [-88, -138]], 30, 0.9, 1], [[[14, -258], [-2, -236], [-22, -204], [-42, -176], [-66, -158]], 22, 1, 1], [[[18, -258], [26, -232], [40, -204], [56, -186]], 16, 1, 1]];
const IVY_TOP: LK[] = [[[[14, -262], [-44, -264], [-88, -224], [-106, -150]], 30, 0, 0.4], [[[16, -262], [62, -264], [96, -226], [108, -150]], 30, 0, 0.4]];
const IVY_BACK: LK[] = [[[[-60, -200], [-126, -120], [-104, -40], [-140, 40], [-112, 110], [-138, 176]], 66, -1, 3], [[[60, -200], [126, -120], [106, -34], [142, 46], [114, 116], [140, 184]], 66, -1, 3], [[[-40, -160], [-84, -40], [-70, 60], [-92, 140], [-74, 200]], 66, -1, 3], [[[40, -160], [84, -40], [72, 60], [94, 146], [78, 206]], 66, -1, 3], [[[-10, -100], [-30, 20], [-14, 110], [-34, 190]], 64, -1, 2.6], [[[14, -100], [32, 20], [20, 110], [38, 194]], 64, -1, 2.6]];
const HALE_SWEEP: LK[] = [ // combed straight back from the hairline, long strokes
  [[[-79, -152], [-90, -176], [-99, -200], [-98, -226]], 24, 0.1, 0.5], [[[79, -152], [90, -176], [100, -200], [100, -226]], 24, 0.1, 0.5], [[[-76, -176], [-88, -210], [-90, -242], [-68, -266]], 30, 0.4, 0.5], [[[76, -176], [90, -210], [94, -242], [74, -266]], 30, 0.4, 0.5],
  [[[-64, -200], [-78, -238], [-62, -268], [-28, -284]], 32, 0.8, 0.5], [[[64, -200], [80, -236], [72, -266], [48, -286]], 32, 0.8, 0.5], [[[-36, -209], [-46, -248], [-24, -278], [16, -292]], 32, 0.95, 0.5], [[[38, -208], [48, -244], [40, -276], [12, -296]], 32, 0.95, 0.5]];
const BRETT_QUIFF: LK[] = [ // big swept quiff over a short fade
  [[[64, -186], [88, -210], [92, -242], [72, -268]], 30, 0.3, 0.5], [[[56, -194], [78, -234], [64, -272], [26, -294]], 40, 0.7, 0.8], [[[38, -198], [54, -244], [26, -284], [-26, -300]], 44, 0.9, 0.9],
  [[[16, -200], [24, -248], [-14, -282], [-68, -286]], 44, 1, 1], [[[-10, -199], [-8, -240], [-44, -268], [-92, -262]], 42, 0.95, 1], [[[-36, -194], [-42, -226], [-74, -242], [-104, -226]], 36, 0.8, 1], [[[-56, -186], [-68, -204], [-88, -208], [-102, -192]], 24, 0.5, 0.8]];

// MILO: a mop of big curls, each one a hooked lock; LNORA: blunt bangs and a chin-length bob
const curl = (x: number, y: number, r: number, S: number, a0 = -2.4): P[] => Array.from({ length: 6 }, (_, i) => { const a = a0 + (i / 5) * 4.3, q = r * (1 - i * 0.1); return [x + S * cos(a) * q, y + sin(a) * q] as P; });
const MILO_BACK: LK[] = [[-92, -168], [-106, -200], [-98, -236], [-72, -266], [-38, -286], [0, -294], [38, -287], [74, -268], [100, -236], [106, -198], [93, -166]].map(([x, y], i) => [curl(x, y, 23, x < 0 ? -1 : 1, -2.2 + (i % 3) * 0.3), 27, 0.05, 0.35]);
const MILO_TOP: LK[] = [[-74, -226], [-40, -250], [-4, -258], [34, -252], [70, -230], [-84, -192], [84, -194]].map(([x, y], i) => [curl(x, y, 25, i % 2 ? 1 : -1, -2.6), 27, 0.5, 0.4]);
const MILO_FRINGE: LK[] = [[-62, -192], [-34, -206], [-4, -212], [26, -209], [56, -196]].map(([x, y], i) => [curl(x, y, 21, i % 2 ? -1 : 1, -2.5), 24, 0.95, 0.5]);
const LNORA_BANGS: LK[] = [-74, -56, -36, -16, 6, 28, 48, 68].map((x, i) => [[[x * 0.35 + 4, -262], [x * 0.75, -238], [x * 0.98, -200], [x + (i % 2 ? 2 : -2), -153 - (i % 3) * 4]], 30, 0.85, 0.7]);
const LNORA_SIDE = (S: number): LK[] => [[[[8, -262], [S * 64, -256], [S * 106, -196], [S * 110, -110], [S * 104, -40], [S * 78, -14]], 40, 0.05, 1.3], [[[8, -262], [S * 60, -250], [S * 97, -196], [S * 99, -118], [S * 95, -56], [S * 76, -34]], 34, 0.25, 1.1]];
const HALE_ALL = [...dense([...[1, 3, 5, 7].map((i) => HALE_SWEEP[i]), [[[10, -207], [16, -246], [16, -274], [-4, -288]], 36, 1, 0.5]]), ...dense([...[0, 2, 4, 6].map((i) => HALE_SWEEP[i]), [[[-4, -207], [-6, -246], [10, -276], [40, -286]], 38, 1, 0.5]])], BRETT_ALL = dense(BRETT_QUIFF, 0.8);
const NORA_SIDE = (S: number): LK[] => [ // long and straight, tucked behind one shoulder
  [[[10, -256], [S * 64, -250], [S * 100, -196], [S * 108, -120], [S * 110, -30], [S * 112, 60], [S * 100, 168]], 48, 0.05, 1.6], [[[10, -258], [S * 54, -246], [S * 92, -196], [S * 98, -120], [S * 98, -40], [S * 94, 50], [S * 84, 140]], 38, 0.2, 1.5]];
const NORA_BANGS: LK[] = [[-74, 24], [-54, 26], [-32, 26], [-10, 26], [12, 26], [34, 26], [56, 26], [76, 24]].map(([x, w], i): LK => [[[x * 0.35 + 4, -262], [x * 0.8, -236], [x * 1.02, -196], [x * 1.05, -158 + (i % 3) * 5 + Math.abs(x) * 0.12]], w + 8, 0.9, 0.7]);
const NORA_L = NORA_SIDE(-1), NORA_R = NORA_SIDE(1);
const NORA_BACK: LK[] = [-110, -70, -26, 22, 68, 110].map((x): LK => [[[x * 0.6, -190], [x * 1.05, -90], [x * 1.1, 30], [x * 1.05, 130], [x * 0.98, 214]], 66, -1, 1.8]);
const NOAH_CURLS: [number, number, number][] = [ // x, y, size: back row first, then the ones falling on the forehead
  [-92, -150, 21], [92, -150, 21], [-100, -182, 25], [100, -182, 25], [-98, -218, 28], [98, -218, 28], [-78, -250, 30], [78, -250, 30], [-48, -276, 32], [50, -276, 32], [-14, -288, 33], [22, -290, 31],
  [-74, -200, 24], [76, -198, 23], [-56, -232, 30], [56, -232, 30], [-18, -250, 32], [24, -250, 31], [-60, -196, 20], [-32, -206, 24], [2, -204, 25], [36, -208, 24], [62, -194, 19], [-14, -188, 16], [24, -186, 15]];
const mass: Partial<Record<Who, { cap: P[]; line: P[] }>> = { // cap = outer silhouette left to right, line = hairline right to left
  ME: { cap: [[-82, -114], [-94, -150], [-96, -196], [-84, -234], [-50, -258], [0, -268], [50, -258], [86, -234], [97, -196], [95, -150], [83, -114]], line: [[79, -146], [72, -182], [48, -204], [12, -210], [-36, -200], [-68, -180], [-78, -146]] },
  IVY: { cap: [[-86, -100], [-104, -150], [-106, -198], [-90, -240], [-50, -266], [4, -272], [56, -266], [94, -240], [108, -198], [106, -150], [88, -100]], line: [[82, -140], [70, -180], [44, -204], [14, -214], [-20, -204], [-62, -176], [-80, -140]] },
  HALE: { cap: [[-85, -122], [-95, -146], [-99, -188], [-90, -232], [-54, -262], [0, -272], [54, -262], [92, -232], [100, -188], [96, -146], [86, -122]], line: [[80, -134], [78, -172], [66, -204], [38, -210], [2, -204], [-36, -211], [-66, -204], [-78, -172], [-80, -134]] },
  BRETT: { cap: [[-66, -200], [-84, -208], [-82, -236], [-50, -262], [0, -270], [50, -264], [84, -238], [89, -202], [77, -188]], line: [[73, -188], [62, -196], [36, -202], [0, -204], [-36, -199], [-58, -198], [-64, -199]] },
  MILO: { cap: [[-82, -130], [-96, -160], [-101, -200], [-88, -240], [-52, -266], [0, -276], [52, -266], [90, -240], [101, -200], [96, -160], [83, -130]], line: [[79, -152], [72, -178], [48, -194], [12, -200], [-36, -194], [-68, -176], [-78, -152]] },
  LNORA: { cap: [[-86, -90], [-102, -150], [-104, -198], [-88, -240], [-50, -266], [4, -272], [54, -266], [92, -240], [106, -198], [104, -150], [88, -90]], line: [[80, -130], [74, -160], [44, -166], [6, -168], [-36, -166], [-72, -160], [-79, -130]] },
  TANNER: { cap: [[-80, -132], [-90, -150], [-94, -190], [-86, -232], [-52, -262], [0, -272], [52, -262], [88, -232], [95, -190], [91, -150], [81, -132]], line: [[76, -140], [74, -174], [62, -202], [36, -212], [0, -206], [-34, -213], [-62, -203], [-74, -174], [-76, -140]] },
  NOAH: { cap: [[-83, -112], [-96, -150], [-100, -198], [-88, -240], [-52, -272], [0, -282], [52, -272], [89, -240], [101, -198], [97, -150], [84, -112]], line: [[80, -132], [75, -166], [63, -190], [36, -203], [0, -207], [-36, -203], [-63, -190], [-75, -166], [-80, -132]] },
  NURSE: { cap: [[-83, -112], [-92, -150], [-96, -198], [-86, -240], [-50, -266], [0, -273], [50, -266], [87, -240], [97, -198], [93, -150], [84, -112]], line: [[80, -132], [75, -166], [63, -190], [36, -203], [0, -207], [-36, -203], [-63, -190], [-75, -166], [-80, -132]] },
};
mass.NORA = mass.IVY; mass.COLE = mass.HALE;
// whose hair drawing a character borrows, in their own colour
const HAIR: Partial<Record<Who, Who>> = { REED: "NOAH", JACE: "NOAH", ZOE: "LNORA", SAM: "ME", COLT: "TANNER", MIA: "NORA", FINN: "MILO", DEAN: "BRETT", LIA: "IVY", GWEN: "LNORA", KIT: "ME", VERA: "IVY", JUNE: "NORA", MAYA: "NORA", THEO: "ME", ELI: "ME", CARLA: "LNORA" };
for (const [k, v] of Object.entries(HAIR)) mass[k as Who] = mass[v];
const HairFront: React.FC<{ q: Pose; id: string }> = ({ q, id }) => {
  const { hp, hr, T, L } = q, who = HAIR[q.who] ?? q.who, M = mass[who]; if (!M || q.D.bald) return null;
  const outer = M.cap.map(([x, y]) => hp(x, y, 0.1)), d = sp([...outer, ...M.line.map(([x, y]) => hp(x, y, abs(x) > 74 ? 0.5 : 0.92))], true, 0.14);
  const band = (y: number, w: number, a: number): P[] => [-86, -50, 0, 50, 88].map((x) => hp(x, y + (x / 88) ** 2 * a, 0.3));
  return (
    <g>
      {who === "ME" && <Locks q={q} L={ME_CROWN} id={36} only="halo" />}
      {who === "MILO" && <Locks q={q} L={MILO_BACK} id={400} root={0.5} />}
      <path d={d} fill={`url(#${id}h)`} stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
      {who === "ME" && <><Locks q={q} L={ME_TUFTS} id={20} /><Locks q={q} L={ME_FRINGE} id={50} /><Locks q={q} L={ME_CROWN} id={36} only="body" /></>}
      {who === "ME" && <Wisps q={q} L={[[[[20, -260], [6, -294], [26, -314]], 3.4, 0], [[[60, -240], [92, -256], [108, -274]], 3.2, 0], [[[-50, -246], [-86, -270], [-92, -290]], 3, 0], [[[80, -150], [100, -130], [97, -104]], 2.6, 0.1]]} />}
      {who === "IVY" && <><Locks q={q} L={IVY_TOP} id={80} /><Locks q={q} L={IVY_L} id={60} /><Locks q={q} L={IVY_R} id={70} /><Locks q={q} L={IVY_BANGS} id={75} /></>}
      {who === "IVY" && <Wisps q={q} L={[[[[-6, -264], [-30, -286], [-62, -284]], 2.6, 0], [[[30, -264], [58, -284], [84, -272]], 2.6, 0], [[[-66, -196], [-74, -140], [-62, -96], [-70, -50]], 3, 0.8], [[[96, -150], [122, -90], [108, -30], [124, 20]], 3, 0], [[[-98, -120], [-120, -60], [-108, 10], [-126, 60]], 3, 0], [[[16, -256], [44, -222], [58, -180], [50, -150]], 2.8, 1]]} />}
      {who === "HALE" && <><path d={ribbon(band(-140, 0, 0), () => 0)} fill="none" /><Locks q={q} L={HALE_ALL} id={90} hi={1.1} root={0.05} /></>}
      {who === "HALE" && [-1, 1].map((S) => <Locks key={S} q={q} id={104 + S * 4} hi={0.8} only="body" L={[[[[S * 76, -186], [S * 86, -176], [S * 93, -156], [S * 92, -132]], 14, 0.1, 0.2], [[[S * 75, -174], [S * 82, -164], [S * 87, -146], [S * 86, -124]], 13, 0.15, 0.2], [[[S * 76, -160], [S * 80, -148], [S * 82, -130], [S * 80, -114]], 9, 0.3, 0.15]]} />)}
      {who === "HALE" && <Wisps q={q} L={[...(q.gown ? [[[[-20, -270], [-48, -240], [-54, -200], [-44, -172]], 3.2, 1], [[[-10, -274], [-22, -240], [-34, -210], [-22, -186]], 2.8, 1], [[[70, -250], [104, -268], [126, -254]], 5, 0], [[[-60, -260], [-86, -290], [-112, -284]], 5, 0], [[[10, -276], [14, -302], [34, -314]], 4, 0]] as LK[] : []), [[[-40, -268], [-52, -286], [-72, -290]], 3, 0], [[[40, -270], [62, -288], [80, -284]], 3, 0]]} />}
      {who === "MILO" && <><Locks q={q} L={MILO_TOP} id={420} root={0.5} /><Locks q={q} L={MILO_FRINGE} id={440} root={0.5} /></>}
      {who === "LNORA" && <><Locks q={q} L={LNORA_SIDE(-1)} id={460} hi={1.4} /><Locks q={q} L={LNORA_SIDE(1)} id={466} hi={1.4} /><Locks q={q} L={LNORA_BANGS} id={472} hi={1.2} root={0.5} />
        {(() => { const [x, y] = hp(74, -186, 0.6); return <g transform={`translate(${f1(x)} ${f1(y)}) rotate(58)`}><rect x={-24} y={-7} width={48} height={14} rx={7} fill="#FFC93C" stroke={INK} strokeWidth={3.2} /><path d="M-15 -2H8" stroke="#FFF3C4" strokeWidth={3} strokeLinecap="round" /></g>; })()}</>}
      {who === "TANNER" && <><Locks q={q} L={HALE_ALL} id={90} hi={1.5} root={0.05} /><Wisps q={q} L={[[[[-30, -262], [-50, -232], [-60, -204], [-54, -182]], 4, 1]]} /></>}
      {who === "BRETT" && <><Locks q={q} L={BRETT_ALL} id={110} hi={1.2} root={0.3} /><Wisps q={q} L={[[[[-20, -286], [-60, -306], [-96, -300]], 3.6, 0.6], [[[-46, -200], [-60, -186], [-58, -166]], 4, 1], [[[60, -270], [70, -296], [52, -314]], 3.4, 0.3]]} /></>}
      {who === "NORA" && <><Locks q={q} L={IVY_TOP} id={80} /><Locks q={q} L={NORA_L} id={60} /><Locks q={q} L={NORA_R} id={70} /><Locks q={q} L={NORA_BANGS} id={75} hi={1.3} /></>}
      {who === "COLE" && <><Locks q={q} L={HALE_ALL} id={90} hi={1.5} root={0.05} /><Wisps q={q} L={[[[[10, -262], [-14, -240], [-34, -206], [-30, -176]], 7, 1], [[[-40, -268], [-52, -286], [-72, -290]], 3, 0]]} /></>}
      {who === "NOAH" && <g strokeLinecap="round">{[0, 1].map((k) => NOAH_CURLS.map(([x, y, r0], i) => { // ink first, then the curls, so they read as one mop
        const [a, b] = q.flow([[0, -240], [x * 0.98, y]].map(([u, v]) => hp(u, v, y > -212 && abs(x) < 70 ? 0.95 : 0.1)) as P[], 400 + i, 0.4)[1], c = i < 12 ? hr.s : (x * L.side > -10 ? hr.l : hr.m), z = (i * 97) % 360;
        return k === 0 ? <circle key={`a${i}`} cx={a} cy={b} r={r0 + 3.4} fill={INK} /> : <g key={`b${i}`} transform={`translate(${f1(a)} ${f1(b)}) rotate(${z})`}><circle r={r0} fill={c} /><path d={`M${f1(-r0 * 0.7)} ${f1(r0 * 0.1)}A${f1(r0 * 0.7)} ${f1(r0 * 0.7)} 0 1 1 ${f1(r0 * 0.35)} ${f1(r0 * 0.5)}A${f1(r0 * 0.4)} ${f1(r0 * 0.4)} 0 1 1 ${f1(-r0 * 0.1)} ${f1(-r0 * 0.25)}`} fill="none" stroke={hr.d} strokeWidth={3.2} /><path d={`M${f1(-r0 * 0.45)} ${f1(-r0 * 0.62)}A${f1(r0 * 0.78)} ${f1(r0 * 0.78)} 0 0 1 ${f1(r0 * 0.5)} ${f1(-r0 * 0.58)}`} fill="none" stroke={hr.h} strokeWidth={3} opacity={0.75} /></g>; }))}</g>}
      {who === "NURSE" && <g>{Array.from({ length: 60 }, (_, i) => { const row = floor(i / 12), u = ((i % 12) + (row % 2) * 0.5) / 11.5 * 2 - 1, r = 1 - row * 0.17, [x, y] = hp(u * 88 * Math.sqrt(1 - (row / 7) ** 2) * (0.7 + 0.3 * r), -206 - (1 - u * u) * 54 * r + (row ? 0 : -6), 0.35); return <path key={i} d={`M${f1(x - 7)} ${f1(y + 3)}q1 -9 7 -9q6 0 7 8`} fill="none" stroke={i % 3 === 0 && u * L.side > -0.3 ? hr.h : hr.d} strokeWidth={2.6} strokeLinecap="round" opacity={0.8} />; })}
        {Array.from({ length: 17 }, (_, i) => { const a = PI * (i / 16), [x, y] = hp(-cos(a) * 94, -196 - sin(a) * 78, 0.1); const r = 9 + rnd(i) * 3, m = -cos(a) * L.side; return <g key={i}><circle cx={x} cy={y} r={r} fill={m > 0 ? hr.l : hr.m} />{m < -0.35 && <path d={`M${f1(x - L.side * r * 0.2)} ${f1(y - r * 0.85)}A${f1(r)} ${f1(r)} 0 0 ${L.side < 0 ? 1 : 0} ${f1(x - L.side * r * 0.75)} ${f1(y + r * 0.6)}`} fill="none" stroke={L.rim} strokeWidth={2.6} strokeLinecap="round" opacity={0.85} />}</g>; })}</g>}
    </g>
  );
};

// ---------- face parts ----------
const Eye: React.FC<{ q: Pose; S: number; id: string }> = ({ q, S, id }) => {
  const { D, e, X, T, L, sk, gx, gy, dy } = q, n = 14, us = Array.from({ length: n + 1 }, (_, i) => -1 + (2 * i) / n), ey = D.ey + dy, o = e.o, sm = clamp(o * 1.25);
  const px = (u: number) => X(S * (D.ex + (u * D.ew) / 2)), base = (u: number) => ey + lerp(D.tilt * 0.6, -D.tilt, (u + 1) / 2) - e.ck * 1.5, sh = (u: number) => (1 - abs(u - 0.1 * (1 - u * u)) ** 2.3) ** 0.75;
  const shut = (u: number) => base(u) + e.cl * D.eH * 0.42 * sh(u) + (e.cl < 0 ? 4 : 2);
  const up0 = (u: number) => max(base(u) - D.eH * o * (1 + e.ang * 0.25 * u) * sh(u), base(u) - D.eH * o * (1.42 - 0.8 * abs(e.ang) + e.ang * 0.95 * u) * (abs(u) === 1 ? 0 : 1)), lo0 = (u: number) => base(u) + D.eL * (1 - 1.55 * e.lo) * (1 - abs(u) ** 2.4) ** 0.85;
  const lo = (u: number) => lerp(shut(u), lo0(u), clamp(o * 1.9)), up = (u: number) => min(lo(u), lerp(shut(u), up0(u), sm));
  const U: P[] = us.map((u) => [px(u), up(u)]), W: P[] = us.map((u) => [px(u), lo(u)]), shape = poly([...U, ...[...W].reverse()]);
  const cx = X(S * D.ex + gx * D.ew * 0.2), cy = ey - D.eH * 0.2 + gy * D.eH * 0.34 + (e.lo > 0.3 ? 0 : 1), r = D.ir * e.ir, fw = clamp((X(S * D.ex + 8) - X(S * D.ex - 8)) / 16 / 0.96, 0.45, 1.06), rx = r * fw, pr = r * 0.47 * e.pu;
  const lw = 2.4 + D.lash * 3.6 + D.age * 0.6, wing = D.lash * 6, crease = (u: number) => min(up(u) - 3 - 3.5 * clamp(o), base(u) - D.eH * (0.95 + 0.2 * clamp(o - 1, 0, 0.5)) * sh(u) * (1 - clamp(-e.cl) * (1 - sm) * 0.0) - 4 + e.ang * u * -3);
  const ir = T(D.iris), wh = T("#FBF8FF"), hx = L.side * rx * 0.36, dk = mix(INK, sk.d, 0.15), lashY = (u: number) => (o < 0.25 ? 1 : -1) * (e.cl < 0 ? -1 : 1) * 1;
  const lid: P[] = us.slice(1, -1).map((u) => [px(u), crease(u)]);
  return (
    <g>
      <clipPath id={`${id}e${S}`}><path d={shape} /></clipPath>
      {/* socket and lid */}
      <path d={sp([[px(-1.15), ey - 8], [px(-0.8), ey - D.eH - 9], [px(0.2), ey - D.eH - 13], [px(1.15), ey - D.eH * 0.7 - 4], [px(1.12), ey + 3], [px(0), ey + D.eL + 4], [px(-1.1), ey + 5]], true)} fill={sk.m} opacity={0.32 + D.age * 0.35 + (e.nw > 0.4 ? 0.15 : 0)} />
      <path d={poly([...lid, ...[...U].reverse()])} fill={S === L.side ? sk.l : sk.m} />
      <path d={shape} fill={wh.l} />
      <g clipPath={`url(#${id}e${S})`}>
        <ellipse cx={px(0.9)} cy={ey + 2} rx={D.ew * 0.2} ry={D.eH} fill={sk.m} opacity={0.3} /><ellipse cx={px(-1)} cy={ey + 3} rx={5} ry={5} fill="#E58A86" opacity={0.7} />
        {e.te > 0.2 && <path d={poly([...W, ...[...W].reverse().map(([x, y]): P => [x, y - 5])])} fill="#F09A98" opacity={0.5 * e.te} />}
        <ellipse cx={cx} cy={cy} rx={rx + 0.6} ry={r + 0.6} fill={dark(D.iris, 0.72)} />
        <ellipse cx={cx} cy={cy} rx={rx * 0.89} ry={r * 0.89} fill={`url(#${id}i)`} />
        {Array.from({ length: 9 }, (_, i) => { const a = 0.15 + (i / 8) * (PI - 0.3); return <path key={i} d={`M${f1(cx + cos(a) * rx * 0.45)} ${f1(cy + sin(a) * r * 0.45)}L${f1(cx + cos(a) * rx * 0.8)} ${f1(cy + sin(a) * r * 0.8)}`} stroke={i % 2 ? lite(ir.l, 0.45) : ir.l} strokeWidth={1.3} opacity={0.7} />; })}
        <ellipse cx={cx} cy={cy + r * 0.58} rx={rx * 0.5} ry={r * 0.22} fill={lite(ir.h, 0.35)} opacity={0.65} />
        <ellipse cx={cx} cy={cy} rx={pr * fw} ry={pr} fill="#120C1E" />
        <path d={poly([...U, ...[...us].reverse().map((u): P => [px(u), up(u) + 3 + D.eH * 0.2 * clamp(o)])])} fill="#3A2A5C" opacity={0.42} />
        {e.te > 0.05 && <path d={poly([...W.map(([x, y]): P => [x, y + 1]), ...[...us].reverse().map((u): P => [px(u), lo(u) - (2 + 3.6 * clamp(e.te)) * (1 - u * u * 0.6) - noise(q.t * 3 + u * 2, 5) * 0.8])])} fill="#D8F0FF" opacity={0.75} />}
        <path d={sp(W.map(([x, y]) => [x, y - 1.4] as P))} fill="none" stroke="#FFF" strokeWidth={1.5} opacity={0.75} />
      </g>
      {o > 0.2 && <g clipPath={`url(#${id}e${S})`}>
        <ellipse cx={cx + hx} cy={cy - r * 0.4} rx={r * 0.3 * (0.8 + 0.2 * fw)} ry={r * 0.33} fill="#FFF" />
        <circle cx={cx - hx * 1.05} cy={cy + r * 0.38} r={r * 0.15} fill="#FFF" opacity={0.92} />
        {e.sp > 0.3 && <><circle cx={cx - hx * 0.9} cy={cy - r * 0.34} r={r * 0.13} fill="#FFF" /><circle cx={cx + hx * 0.7} cy={cy + r * 0.5} r={r * 0.11} fill="#FFD9EC" /></>}
        {(e.te > 0.2) && <ellipse cx={cx + hx * 0.2} cy={cy + r * 0.62 + noise(q.t * 4, 3) * 0.6} rx={r * 0.34} ry={r * 0.12} fill="#FFF" opacity={0.8} />}
      </g>}
      {/* lash line, crease, lower lid */}
      <path d={poly([...U, [px(1) + S * wing * fw, up(1) - wing * 0.75 * lashY(1)], ...[...us].reverse().map((u): P => [px(u), up(u) - lw * (0.45 + 0.55 * ((u + 1) / 2)) * (u === -1 ? 0.3 : 1) - (u > 0.6 ? D.lash : 0)])])} fill={dk} />
      {D.lash > 0.5 && !(e.cl < 0 && o < 0.3) && [0.66, 0.9].map((u, i) => { const l = (9 + i * 5) * D.lash, s = lashY(u); return <path key={i} d={ribbon([[px(u), up(u) - s * 1], [px(u) + S * l * 0.35 * fw, up(u) - s * (lw + l * 0.45)], [px(u) + S * l * 0.95 * fw, up(u) - s * (lw + l * 0.75)]], (k) => 3.4 * (1 - k), { n: 5 })} fill={dk} />; })}
      <path d={ribbon(lid, tip2(1.9 + D.age), { a: 0.04, b: 1, n: 10 })} fill={mix(sk.d, INK, 0.25)} opacity={0.8} />
      <path d={ribbon(W, tip2(1.9 + D.age * 0.5), { a: 0.2, b: 1, n: 10 })} fill={mix(sk.d, INK, 0.45)} opacity={0.85} />
      {e.lo > 0.3 && <path d={ribbon(us.slice(3, 12).map((u) => [px(u), max(lo(u), ey) + 6 + (1 - u * u) * 2] as P), tip2(2))} fill={sk.d} opacity={0.6 * clamp(e.lo * 2 - 0.6)} />}
      {/* age: bags and crow's feet */}
      {D.age > 0 && <g opacity={clamp(D.age * 1.2)}>
        <path d={sp([[px(-0.95), ey + 5], [px(-0.2), ey + D.eL + 6], [px(0.8), ey + 6], [px(0.7), ey + 14], [px(-0.2), ey + D.eL + 13], [px(-0.9), ey + 11]], true)} fill={sk.s} opacity={0.4} />
        <path d={ribbon([[px(-0.9), ey + 11], [px(-0.1), ey + D.eL + 13], [px(0.85), ey + 12]], tip2(2.6))} fill={sk.d} opacity={0.85} />
        {[-6, 0, 7].map((a, i) => <path key={i} d={ribbon([[px(1.2), ey + a * 0.5], [px(1.42), ey + a * 0.9 - 1], [px(1.62), ey + a * 1.5]], tip2(2))} fill={sk.d} opacity={0.45 + 0.4 * e.ck} />)}</g>}
    </g>
  );
};

const Brow: React.FC<{ q: Pose; S: number; o?: number }> = ({ q, S, o = 1 }) => {
  const { D, e, X, T, dy, L } = q, y = D.ey + dy - D.bg - e.by - (S > 0 ? e.asy : -e.asy * 0.35), c = T(D.brow), w = D.bw * (q.big ? 1.3 : 1);
  const p: P[] = [[X(S * (D.ex - D.ew * 0.5 + 1 - e.bs)), y + 2 + (e.ba + D.ba) * 0.95], [X(S * (D.ex - D.ew * 0.12 - e.bs * 0.6)), y - 1 - 2 * e.bar * (D.arch ?? 1) + e.ba * 0.4], [X(S * (D.ex + D.ew * 0.24)), y - 3 - 4 * e.bar * (D.arch ?? 1) - e.ba * 0.2], [X(S * (D.ex + D.ew * 0.62)), y + 5 - e.ba * 0.42]];
  const pr = (k: number) => w * (k < 0.12 ? 0.6 + k * 3.3 : 1 - ((k - 0.12) / 0.88) ** 1.7 * 0.88);
  return <g opacity={o}>
    <path d={ribbon(p, pr, { n: 14 })} fill={c.m} stroke={INK} strokeWidth={D.age ? 1.8 : 1.1} strokeLinejoin="round" />
    <path d={ribbon(p, (k) => pr(k) * 0.42, { off: (k) => S * pr(k) * -0.2, b: 0.9 })} fill={S === L.side ? c.h : c.l} opacity={0.8} />
    {Array.from({ length: D.age === 1 ? 6 : 4 }, (_, i) => { const u = i / (D.age === 1 ? 6 : 5), a = at(p, u), h = w * (D.age === 1 ? 0.75 : 0.55); return <path key={i} d={ribbon([[a[0], a[1] + 1], [a[0] + S * h * 0.45, a[1] - h * 0.6], [a[0] + S * h * 1.1, a[1] - h * (0.85 - u * 0.3)]], (k) => w * 0.36 * (1 - k), { n: 4 })} fill={i % 2 ? c.l : c.m} stroke="none" />; })}
  </g>;
};

const Nose: React.FC<{ q: Pose }> = ({ q }) => {
  const { D, e, X, sk, dy, turn, L } = q, y = D.ny + dy * 1.15 - e.nw * 3, w = D.nw, z = D.nz, sd = -L.side, far = turn >= 0 ? 1 : -1, k = clamp(abs(turn) * 1.7 - 0.1), top = D.ey + dy;
  const nx = (x: number, zz: number) => X(x, zz), tip: P = [nx(0, z * 1.12), y];
  const st = D.st ?? (D.age === 1 ? 0 : 0.36), nt = lerp(top, y, st);
  const bridge: P[] = [...(D.age === 1 ? [[nx(far * 7, 3), top - 12], [nx(far * 3.5, z * 0.35), top + 2]] as P[] : []), [nx(far * 3, z * 0.75), lerp(top, y, D.st ?? (D.age ? 0.62 : 0.35))], [nx(far * w * 0.42, z * 1.12), y - 4], [nx(far * w * 0.3, z * 1.12), y + 5], [nx(0, z * 0.85), y + 8]];
  return <g>
    <path d={sp([[nx(sd * 4, z * st), nt - 8 + st * 10], [nx(sd * 4, z * lerp(0.4, 0.7, st)), lerp(nt, y, 0.25)], [nx(sd * 3, z), y - 6], [nx(sd * 2, z * 1.1), y + 6], [nx(sd * w, z * 0.55), y + 8], [nx(sd * w * 1.35, z * 0.4), y], [nx(sd * w * 0.9, z * 0.3), lerp(nt, y, 0.6)], [nx(sd * lerp(11, 6, st), z * st * 0.6), nt + 4]], true)} fill={sk.m} opacity={0.9} />
    <path d={sp([[nx(-w * 1.05, z * 0.5), y + 5], [nx(-w * 0.4, z * 0.8), y + 6.5], [nx(0, z), y + 8], [nx(w * 0.4, z * 0.8), y + 6.5], [nx(w * 1.05, z * 0.5), y + 5], [nx(w * 0.6, z * 0.35), y + 13], [nx(0, z * 0.6), y + 15], [nx(-w * 0.6, z * 0.35), y + 13]], true)} fill={sk.s} opacity={0.75} />
    <ellipse cx={tip[0] + L.side * w * 0.22} cy={tip[1] - 3} rx={w * 0.34} ry={w * 0.28} fill={sk.h} opacity={0.9} /><path d={ribbon([[nx(L.side * 2, z * 0.6), lerp(nt, y, 0.2)], [nx(L.side * 2, z * 0.95), y - 9]], tip2(3.4))} fill={sk.h} opacity={0.6} />
    <path d={ribbon(bridge, (u) => (0.5 + u * 2.4) * k)} fill={INK} />
    {[-1, 1].map((S) => <g key={S}>
      <path d={ribbon([[nx(S * w * 0.95, z * 0.42), y - 4], [nx(S * w * 1.32, z * 0.36), y + 2 - e.nw * 1.5], [nx(S * w * 1.08, z * 0.45), y + 7]], tip2(D.age || w > 11 ? 3 : 2.2))} fill={INK} opacity={S === far ? 1 - k * 0.8 : 0.9} />
      <path d={ribbon([[nx(S * w * 0.24, z * 0.85), y + 7.5], [nx(S * w * 0.55, z * 0.7), y + 5], [nx(S * w * 0.86, z * 0.5), y + 7.5]], tip2(3.4))} fill={INK} opacity={S === far ? 1 - k * 0.6 : 1} />
      {e.nw > 0.2 && <path d={ribbon([[nx(S * 3, 8), top - 10], [nx(S * 6.5, 6), top - 18], [nx(S * 6, 3), top - 28]], tip2(3))} fill={sk.d} opacity={e.nw} />}
      {e.nw > 0.3 && <path d={ribbon([[nx(S * 5, 12), top + 14], [nx(S * 10, 6), top + 10], [nx(S * 15, 2), top + 13]], tip2(2.2))} fill={sk.d} opacity={e.nw * 0.7} />}
    </g>)}
  </g>;
};

const mouthGeo = (q: Pose) => {
  const { D, e, m, X, dy, t } = q, w = D.hw * 1.15 * m.w * lerp(1, e.mw, m.o > 0 && m.w < 0.8 ? (q.big ? 0.7 : 0.45) : 1), y0 = D.my + dy + (m.gv ? -1 : 0) - max(0, e.mc) * 0.12, op = max(0, m.o) * 1.13, wob = (u: number) => e.wob * (sin(u * 7 + t * 11) * 1.8 + noise(t * 9 + u * 2, 7) * 1.6) * (1 - 0.4 * abs(u));
  const mc = e.mc * (m.w < 0.8 ? (q.big ? 0.8 : 0.4) : 1), bend = (u: number) => -mc * (u * u - 0.4) * (1 + e.sk * 0.95 * u) - e.sk * (u > 0 ? 7 * u * u : -1.5 * u * u), xx = (u: number, z = 7) => X(u * w + e.sk * 4, z * (1 - u * u) + 1);
  const yU = (u: number) => y0 + bend(u) * (op > 6 && e.mc > 0 ? 0.8 : 1) + wob(u) - op * 0.2 * (1 - abs(u) ** (m.p + 0.4)) - e.nw * 2 * (1 - u * u);
  const yL = (u: number) => y0 + bend(u) + wob(u + 0.3) * 0.7 + op * 0.8 * (1 - abs(u) ** m.p) ** (m.p > 2.9 ? 0.6 : 0.8);
  const rd = clamp((0.98 - w / (D.hw * 1.15)) / 0.15) * clamp(op / 10) * (e.tb > 0.5 && m.w === 1 ? 0 : 1), oval = (u: number) => Math.sqrt(max(0, 1 - u * u)); // small open mouths become real O shapes
  return { w, y0, op, xx, yU: (u: number) => lerp(yU(u), y0 + op * 0.12 - op * 0.36 * oval(u) + wob(u), rd), yL: (u: number) => lerp(yL(u), y0 + op * 0.12 + op * 0.66 * oval(u) + wob(u), rd) };
};
const Mouth: React.FC<{ q: Pose; id: string }> = ({ q, id }) => {
  const { D, e, m, sk, T, lau } = q, { op, xx, yU, yL } = mouthGeo(q), us = Array.from({ length: 17 }, (_, i) => -1 + i / 8), U = us.map((u): P => [xx(u), yU(u)]), B = us.map((u): P => [xx(u), max(yU(u), yL(u))]), open = op > 1.6, shape = poly([...U, ...[...B].reverse()]), R = [...us].reverse();
  const lip = T(mix(D.skin, "#C2384E", 0.32 + D.lips * 0.3)), lh = 2.5 + D.lips * 4, squeeze = m.w < 0.8 ? 1.5 : 1, th = min(op * 0.42, 9.5) * m.th, smile = clamp(max(e.ck * 0.9, (e.mc - 4) / 12, e.nw * 0.8, D.age * 0.75)), cor = (S: number): P => [xx(S), yU(S)];
  return <g>
    {/* nasolabial / smile folds */}
    {[-1, 1].map((S) => { const c = cor(S); return <path key={S} d={ribbon(D.age === 1 ? [[q.X(S * (D.nw + 5), 3), D.ny + q.dy + 3], [q.X(S * (abs(D.hw * m.w * e.mw) * 0.75 + 13)), lerp(D.ny, D.my, 0.5) + q.dy], [c[0] + S * 10, c[1] + 12]] : [[c[0] + S * 1, c[1] - 12], [c[0] + S * 7, c[1] - 3], [c[0] + S * 6, c[1] + 7]], tip2(2.4 + D.age * 1.2))} fill={sk.d} opacity={smile * (0.55 + D.age * 0.3)} />; })}
    {/* smirk: one deep cheek crease */}
    {e.sk > 0.5 && (() => { const c = cor(1); return <><path d={ribbon([[c[0] + 1, c[1] - 15], [c[0] + 8, c[1] - 5], [c[0] + 6, c[1] + 8]], tip2(4))} fill={INK} opacity={0.75 * e.sk} /><path d={sp([[c[0] + 7, c[1] - 14], [c[0] + 13, c[1] - 4], [c[0] + 9, c[1] + 9], [c[0] + 7, c[1] - 3]], true)} fill={sk.s} opacity={0.7} /></>; })()}
    {/* lips */}
    <path d={poly([...U, ...R.map((u): P => [xx(u, 9), yU(u) - lh * squeeze * (1 - u * u) ** 0.7 * (1 - 0.22 * Math.exp(-((u / 0.16) ** 2)))])])} fill={lip.m} opacity={0.35 + D.lips * 0.6} />
    <path d={poly([...B, ...R.map((u): P => [xx(u, 9), max(yU(u), yL(u)) + (lh * 1.25 + 1) * squeeze * (1 - u * u) ** 0.7])])} fill={lip.l} opacity={0.35 + D.lips * 0.6} />
    <path d={ribbon(us.slice(5, 11).map((u): P => [xx(u, 9) + q.L.side * 2, max(yU(u), yL(u)) + lh * 0.62]), tip2(2.4))} fill={lip.h} opacity={0.35 + D.lips * 0.5} />
    <path d={ribbon(us.slice(4, 13).map((u): P => [xx(u, 5), max(yU(u), yL(u)) + lh * 1.25 + 5 + (1 - u * u) * 3]), tip2(5))} fill={sk.s} opacity={0.6} />
    {open && <>
      <clipPath id={`${id}m`}><path d={shape} /></clipPath>
      <path d={shape} fill="#4B0F22" />
      <g clipPath={`url(#${id}m)`}>
        <path d={poly([...U, ...R.map((u): P => [xx(u), yU(u) + op * 0.45])])} fill="#2A0716" />
        {m.to > 0.1 && <><ellipse cx={xx(m.tu ? 0 : 0.08)} cy={lerp(yL(0) + 3, yU(0) + 9, m.tu * 0.6)} rx={abs(xx(0.62) - xx(-0.62)) / 2} ry={max(3, op * 0.32) * (m.to + 0.25)} fill="#D9566B" /><path d={ribbon([[xx(0), yL(0) - op * 0.24], [xx(0.03), yL(0)]], tip2(2.6))} fill="#A93550" /></>}
        {m.th > 0.05 && <><path d={poly([...U.map(([x, y]): P => [x, y - 2]), ...R.map((u): P => [xx(u), yU(u) + (m.gv ? op * 0.8 : th) * (1 - 0.35 * u * u)])])} fill="#FFFBF4" />
          <path d={poly([...U, ...R.map((u): P => [xx(u), yU(u) + 2.2])])} fill="#8D7FA8" opacity={0.45} /></>}
        {m.tb > 0.3 && <><path d={shape} fill="#FFFBF4" opacity={m.tb < 0.9 ? 0 : 1} />{m.tb < 0.9 ? <path d={poly([...B.map(([x, y]): P => [x, y + 2]), ...R.map((u): P => [xx(u), yL(u) - min(op * 0.25, 7) * (1 - 0.4 * u * u)])])} fill="#EFE6EA" /> : <>
          <path d={ribbon(us.map((u): P => [xx(u), lerp(yU(u), yL(u), 0.54)]), () => 1.7)} fill="#6A4A66" />
          {[-0.72, -0.48, -0.24, 0, 0.24, 0.48, 0.72].map((u) => <path key={u} d={`M${f1(xx(u))} ${f1(yU(u))}V${f1(yL(u))}`} stroke="#B9A5BC" strokeWidth={1.1} />)}
          <path d={poly([...U, ...R.map((u): P => [xx(u), yU(u) + 2.6])])} fill="#8D7FA8" opacity={0.5} /></>}</>}
        {lau > 0.5 && <path d={poly([...B.map(([x, y]): P => [x, y + 2]), ...R.map((u): P => [xx(u), yL(u) - 4])])} fill="#EFE6EA" opacity={0.0} />}
      </g>
      <path d={ribbon(B, tip2(2.6), { n: 18 })} fill={INK} />
    </>}
    <path d={ribbon(U, (k) => (open ? 3 : 3.4) * (0.55 + 0.45 * sin(PI * k)), { n: 18 })} fill={INK} />
    {!open && (e.mc > 6 || e.mc < -6) && [-1, 1].map((S) => { const c = cor(S), g = e.sk ? (S > 0 ? 1.2 : 0.3) : 0.8; return <path key={S} d={ribbon([[c[0] - S, c[1] - 4 * g], [c[0] + S * 2.5, c[1] + (e.mc < 0 ? 2 : 0)], [c[0], c[1] + 5 * g]], tip2(2.6))} fill={INK} opacity={0.8} />; })}
  </g>;
};

const Moustache: React.FC<{ q: Pose }> = ({ q }) => {
  const { D, m, e, X, T, L } = q, { yU, xx, op } = mouthGeo(q), c = T(D.hair === "#A9A8B4" ? "#B4B2BE" : D.hair), top = D.ny + q.dy * 1.1 + 9 - e.nw * 2, lift = op * 0.1, cy = (S: number) => yU(S) + 3;
  const lk = (S: number, i: number): P[] => { const f = i / 5, tx = S * (7 + f * (D.hw * max(0.8, m.w * e.mw) * 0.95 + 13)), end = lerp(yU(S * f * 0.7) + 8 - lift, cy(S) + 9, f); return [[X(S * (2 + f * 3), 17), top - 1 + f * 2], [X(S * (7 + f * 15), 15), top + 5 - f * 2], [X(tx * 0.92, 11 - f * 6), lerp(top, end, 0.62 - f * 0.12)], [X(tx + S * f * 4, 10 - f * 6), end - f * 2]]; };
  const base: P[] = [[X(0, 18), top - 1], [X(17, 14), top + 3], [X(D.hw * max(0.8, m.w * e.mw) * 0.85 + 9, 6), cy(1) + 1], [X(D.hw * 0.7, 10), yU(0.6) + 3], [X(0, 14), yU(0) + 2 - lift], [X(-D.hw * 0.7, 10), yU(-0.6) + 3], [X(-D.hw * max(0.8, m.w * e.mw) * 0.85 - 9, 6), cy(-1) + 1], [X(-17, 14), top + 3]];
  return <g>
    <path d={sp(base, true)} fill={c.s} stroke={INK} strokeWidth={2.4} transform="translate(0 1)" />
    {[-1, 1].map((S) => [5, 4, 3, 2, 1, 0].map((i) => <Lock key={`${S}${i}`} q={q} id={200 + i * 2 + S} p={lk(S, i)} w={15.5 - i * 0.4} root={0.5} c={S === L.side ? { ...c } : { ...c, l: mix(c.l, c.m, 0.4) }} amp={0.12} ink={1.4} hi={0.9} />))}
  </g>;
};

// a full beard: from both ears down past the chin, the moustache part goes round the mouth; the mouth is drawn on top of it
const Beard: React.FC<{ q: Pose }> = ({ q }) => { const { D, X, T, L, dy, jaw, sk } = q, c = T(D.hair), top = D.ny + dy + 15, j = jaw, a = (x: number, y: number, z = 0): P => [X(x, z), y];
  const d = sp([a(-88, -128), a(-92, -80), a(-86, -34 + j * 0.6), a(-60, 6 + j), a(-34, 24 + j), a(-14, 22 + j), a(0, 32 + j), a(16, 22 + j), a(36, 24 + j), a(62, 4 + j), a(87, -36 + j * 0.6), a(92, -82), a(88, -128), a(76, -100), a(66, -72), a(44, -64 + dy, 6), a(24, top + 4, 12), a(0, top, 18), a(-24, top + 4, 12), a(-44, -64 + dy, 6), a(-66, -72), a(-76, -100)], true, 0.13);
  return <g strokeLinejoin="round"><path d={d} fill={c.m} stroke={INK} strokeWidth={5} />
    <path d={sp([a(L.side * 84, -92), a(L.side * 78, -44 + j * 0.6), a(L.side * 52, -6 + j)])} fill="none" stroke={c.h} strokeWidth={5} strokeLinecap="round" opacity={0.8} />
    {[-44, -18, 12, 40].map((x) => <path key={x} d={sp([a(x, -12 + j), a(x * 0.94, 0 + j), a(x * 0.8, 12 + j)])} fill="none" stroke={c.d} strokeWidth={3.5} strokeLinecap="round" />)}
    <path d={sp([a(L.side * 56, -206), a(L.side * 40, -226), a(L.side * 14, -234)])} fill="none" stroke={sk.h} strokeWidth={13} strokeLinecap="round" /></g>; };
const Ear: React.FC<{ q: Pose; S: number }> = ({ q, S }) => {
  const { sk, turn, D, dy, L } = q, near = max(0, -turn * S), far = max(0, turn * S), x = lerp(84, 66, near) - far * 10, y = D.ey + 6 - dy * 0.4, w = lerp(15, 25, near), c = S === L.side ? sk.l : sk.m, p = (u: number, v: number): P => [S * (x + u * w), y + v];
  return <g>
    <path d={sp([p(-0.3, -20), p(0.35, -29), p(1, -20), p(0.95, 0), p(0.55, 17), p(0.05, 25), p(-0.35, 14)], true)} fill={c} stroke={turn * S > 0.12 ? INK : "none"} strokeWidth={2.8} />
    <path d={ribbon([p(-0.2, -23), p(0.35, -29), p(1, -20), p(0.95, 0), p(0.55, 17), p(0.05, 25), p(-0.3, 17)], tip2(3.6), { n: 18 })} fill={INK} />
    <path d={sp([p(0.1, -14), p(0.6, -15), p(0.6, 2), p(0.25, 10), p(0, 2)], true)} fill={sk.s} />
    <path d={ribbon([p(0, -17), p(0.5, -22), p(0.8, -14), p(0.74, 0), p(0.45, 11)], tip2(2.6))} fill={sk.d} />
    {(q.who === "IVY" || q.who === "NORA") && <g><circle cx={p(0.1, 0)[0]} cy={y + 27} r={4} fill="#FFE08A" stroke={INK} strokeWidth={1.4} /><circle cx={p(0.1, 0)[0] - 1} cy={y + 26} r={1.4} fill="#FFF" /></g>}
  </g>;
};

const Tears: React.FC<{ q: Pose }> = ({ q }) => {
  const { D, e, X, t, seed, dy } = q; if (e.te < 0.5) return null;
  return <g opacity={clamp((e.te - 0.5) * 4)}>{[-1, 1].map((S) => {
    const p: P[] = [[X(S * (D.ex + 4)), D.ey + dy + D.eL * (1 - e.lo * 1.4) + 1], [X(S * (D.ex + 8), 4), D.ey + dy + 26], [X(S * (D.ex + 5), 3), D.ey + dy + 50], [X(S * (D.ex - 2), 2), -44 + q.jaw * 0.5], [X(S * (D.ex - 12)), -28 + q.jaw]], f = (t * 0.62 + rnd(seed + S)) % 1, g = f < 0.25 ? f * 0.5 : 0.125 + ((f - 0.25) / 0.75) ** 1.7 * 0.9, a = at(p, g), r = 6.4 * clamp(f * 6) * clamp((1 - f) * 8), g2 = ((t * 0.41 + rnd(seed + S + 9)) % 1) ** 1.5, b = at(p, g2);
    return <g key={S}>
      <path d={ribbon(p, (k) => (q.big ? (8 + k * 5) * Math.sqrt(1 - clamp((k - 0.82) / 0.18) ** 2) : 8.5 * (1 - k * 0.4)) + noise(k * 6 + t * 2, S + 4) * 0.8, { b: 0.96 })} fill={q.big ? "#BCE6FF" : "#A9DBFF"} opacity={q.big ? 1 : 0.45} stroke={q.big ? INK : "none"} strokeWidth={2.2} strokeLinejoin="round" /><path d={ribbon(p, (k) => 2.2 * (1 - k * 0.6), { b: 0.94, off: () => 2 })} fill="#FFF" opacity={0.85} />
      <path d={`M${f1(a[0])} ${f1(a[1] - r * 2.1)}q${f1(r * 1.5)} ${f1(r * 2)} 0 ${f1(r * 3.3)}q${f1(-r * 1.5)} ${f1(-r * 1.3)} 0 ${f1(-r * 3.3)}`} fill="#CFEFFF" stroke="#5C86B8" strokeWidth={1} /><circle cx={a[0] - 1} cy={a[1] + 1} r={r * 0.3} fill="#FFF" /><circle cx={b[0]} cy={b[1]} r={3.2 * sin(PI * g2)} fill="#E6F7FF" />
    </g>;
  })}</g>;
};

const Mask: React.FC<{ q: Pose; id: string }> = ({ q, id }) => { // surgical mask: rides the jaw, puffs with the breath
  const { X, T, D, dy, jaw, m, t, L, turn } = q, c = T("#A9DCE0"), pf = noise(t * 1.4, 3) * 1.4 + m.o * 0.05, top = D.ny + dy - 14, bot = -13 + jaw * 0.8, f = turn, sd = -L.side;
  const ex = (S: number) => S * (78 - (f * S < 0 ? 12 * abs(f) : 0) + (f * S > 0 ? 2 * f : 0));
  const p: P[] = [[X(0, 26), top - 7 + pf * 0.4], [X(26, 12), top], [ex(1), top + 13], [ex(1) - 1, -72], [lerp(ex(1), X(30), 0.42) + 6, -36 + jaw * 0.5], [X(22, 9), bot], [X(0, 16), bot + 3], [X(-22, 9), bot], [lerp(ex(-1), X(-30), 0.42) - 6, -36 + jaw * 0.5], [ex(-1) + 1, -72], [ex(-1), top + 13], [X(-26, 12), top]];
  const fold = (y: number, b: number): P[] => [[ex(-1) + 6, y - 5], [X(-34, 8), y + b * 0.6], [X(0, 24 + pf), y + b], [X(34, 8), y + b * 0.6], [ex(1) - 6, y - 5]];
  return <g>
    <clipPath id={`${id}k`}><path d={sp(p, true, 0.13)} /></clipPath>
    {[-1, 1].map((S) => turn * S < 0.5 && <g key={S}><path d={ribbon([[ex(S), top + 15], [S * lerp(86, 74, max(0, -turn * S)), D.ey - 8]], () => 2.8)} fill={c.h} stroke={INK} strokeWidth={0.8} /><path d={ribbon([[ex(S) - S * 2, -64], [S * lerp(86, 74, max(0, -turn * S)), D.ey + 22]], () => 2.8)} fill={c.h} stroke={INK} strokeWidth={0.8} /></g>)}
    <path d={sp(p, true, 0.13)} fill={c.l} stroke={INK} strokeWidth={3} />
    <g clipPath={`url(#${id}k)`}>
      <path d={sp([[X(sd * 8, 26), top - 14], [X(sd * 14, 22), -76], [X(sd * 30, 14), -50], [X(sd * 14, 12), 0], [sd * 130, 0], [sd * 130, top - 14]], true)} fill={c.m} /><path d={sp([[X(sd * 44, 12), top - 14], [X(sd * 50, 10), -70], [X(sd * 44, 8), -40], [X(sd * 26, 8), 0], [sd * 130, 0], [sd * 130, top - 14]], true)} fill={c.s} />
      <path d={sp([[X(-24, 14), bot + 8], [X(0, 20), -26 + jaw * 0.6], [X(24, 14), bot + 8]], true)} fill={c.s} opacity={0.6} />
      {[-68, -52, -37].map((y, i) => <g key={i}><path d={ribbon(fold(y + jaw * i * 0.25, 5 + i * 2), tip2(4.5))} fill={c.s} /><path d={ribbon(fold(y + 4 + jaw * i * 0.25, 5 + i * 2), tip2(2.2))} fill={c.h} /></g>)}
      <path d={ribbon([[ex(-1), top + 17], [X(-26, 12), top + 5], [X(0, 26), top - 1], [X(26, 12), top + 5], [ex(1), top + 17]], () => 2.2)} fill={c.s} /><path d={sp(p, true, 0.13)} fill="none" stroke={`url(#${id}r)`} strokeWidth={9} />
    </g>
  </g>;
};
const Cap: React.FC<{ q: Pose; id: string }> = ({ q, id }) => {
  const { hp, T, L, t, X, dy } = q, c = T(q.D.cap ?? "#2F9C98"), sd = -L.side, up: P[] = [[-88, -156], [-104, -198], [-98, -246], [-60, -280], [0, -290], [60, -282], [100, -248], [106, -198], [89, -156]], out = up.map(([x, y], i) => { const h = hp(x, y, 0.05); return [h[0] + noise(t * 0.8 + i, 3) * 0.8, h[1]] as P; });
  const lo: P[] = [[84, -164], [56, -186], [0, -196], [-56, -186], [-84, -164]], line = lo.map(([x, y]) => hp(x, y, 0.9)), d = sp([...out, ...line], true, 0.15);
  return <g>
    <Locks q={q} id={230} L={[[[[-80, -172], [-92, -146], [-84, -112], [-90, -92]], 13, 0.3, 0.7], [[[80, -172], [92, -146], [84, -112], [91, -90]], 13, 0.3, 0.7]]} />
    <clipPath id={`${id}c`}><path d={d} /></clipPath><path d={d} fill={c.l} stroke={INK} strokeWidth={3.4} />
    <g clipPath={`url(#${id}c)`}>
      <path d={sp([[sd * 26, -310], [sd * 46, -250], [sd * 40, -200], [sd * 60, -150], [sd * 150, -150], [sd * 150, -310]], true)} fill={c.m} /><path d={sp([[sd * 66, -310], [sd * 82, -250], [sd * 74, -200], [sd * 84, -150], [sd * 150, -150], [sd * 150, -310]], true)} fill={c.s} />
      {Array.from({ length: 22 }, (_, i) => { const [x, y] = hp(((i * 47) % 200) - 100, -205 - ((i * 31) % 84), 0.4); return <path key={i} d={`M${f1(x)} ${f1(y)}m-4 0h8m-4 -4v8`} stroke={c.h} strokeWidth={2.2} strokeLinecap="round" opacity={0.5} />; })}
      {[-70, -34, 0, 36, 72].map((x, i) => <path key={x} d={ribbon([hp(x * 0.95, -186 + (x / 40) ** 2 * 2, 0.8), hp(x * 0.9 + 5, -220, 0.5), hp(x * 0.75, -250 - i, 0.3)], (k) => 6 * (1 - k))} fill={c.s} />)}
      <path d={ribbon(line.map(([x, y]): P => [x, y - 7]), () => 13)} fill={c.m} /><path d={ribbon(line.map(([x, y]): P => [x, y - 14]), () => 1.8)} fill={c.d} /><path d={ribbon(line.map(([x, y]): P => [x, y - 4]), tip2(3))} fill={c.h} />
      <path d={d} fill="none" stroke={`url(#${id}r)`} strokeWidth={10} /><path d={ribbon([[L.side * 78, -240], [L.side * 52, -268], [L.side * 14, -280]], tip2(8))} fill={c.h} opacity={0.8} />
    </g><path d={ribbon([[X(-70), -178 + dy], [X(0), -192 + dy], [X(70), -178 + dy]], () => 0)} fill="none" />
  </g>;
};

const RoundGlasses: React.FC<{ q: Pose }> = ({ q }) => { // round metal frames, squeezed on the far side when the head turns
  const { X, D, dy, turn, L } = q, y = D.ey + dy * 0.9 + 3, c = (S: number) => X(S * (D.ex + 1), 6), rx = (S: number) => 38 * (1 - 0.32 * max(0, turn * S)), g = L.dim ? "#D9C28A" : "#F0C24B";
  const rims = [-1, 1].map((S) => ({ S, x: c(S), r: rx(S) })), bridge = `M${f1(rims[0].x + rims[0].r)} ${f1(y - 6)}Q${f1((rims[0].x + rims[0].r + rims[1].x - rims[1].r) / 2)} ${f1(y - 17)} ${f1(rims[1].x - rims[1].r)} ${f1(y - 6)}`;
  const arm = (S: number) => `M${f1(c(S) + S * rx(S))} ${f1(y - 8)}L${f1(X(S * 84))} ${f1(y - 13)}`;
  return <g fill="none" strokeLinecap="round">{[[INK, 9], [g, 4.2]].map(([col, w]) => <g key={w} stroke={col as string} strokeWidth={w as number}>{rims.map(({ S, x, r }) => <ellipse key={S} cx={x} cy={y} rx={r} ry={37} />)}<path d={bridge + arm(-1) + arm(1)} /></g>)}
    {rims.map(({ S, x, r }) => <path key={S} d={`M${f1(x - r * 0.66)} ${f1(y - 12)}Q${f1(x - r * 0.5)} ${f1(y - 27)} ${f1(x - r * 0.12)} ${f1(y - 30)}`} stroke="#FFF" strokeWidth={5} opacity={0.75} />)}</g>;
};
// ---------- the head ----------
const Defs: React.FC<{ q: Pose; id: string }> = ({ q, id }) => {
  const { L, D, T, hr } = q, i = T(D.iris), rs = -L.side > 0;
  return <defs>
    <linearGradient id={`${id}i`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={dark(i.l, 0.55)} /><stop offset="0.45" stopColor={i.l} /><stop offset="1" stopColor={lite(i.h, 0.3)} /></linearGradient>
    <linearGradient id={`${id}r`} gradientUnits="userSpaceOnUse" x1="-100" x2="100" y1="0" y2="0"><stop offset={rs ? 0.72 : 0} stopColor={L.rim} stopOpacity={rs ? 0 : 0.95} /><stop offset={rs ? 1 : 0.28} stopColor={L.rim} stopOpacity={rs ? 0.95 : 0} /></linearGradient>
    <linearGradient id={`${id}h`} gradientUnits="userSpaceOnUse" x1={L.side * 100} x2={-L.side * 100} y1="-260" y2="-120"><stop offset="0" stopColor={hr.l} /><stop offset="0.45" stopColor={hr.m} /><stop offset="1" stopColor={hr.s} /></linearGradient>
    {q.who === "BRETT" && <linearGradient id={`${id}u`} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="-205" y2="-104"><stop offset="0" stopColor={T("#B5863A").m} /><stop offset="0.4" stopColor={T("#B5863A").m} stopOpacity="0.8" /><stop offset="1" stopColor={T("#B5863A").m} stopOpacity="0" /></linearGradient>}
    <radialGradient id={`${id}g`}><stop offset="0" stopColor={q.sk.h} /><stop offset="0.45" stopColor={q.sk.h} stopOpacity="0.6" /><stop offset="1" stopColor={q.sk.h} stopOpacity="0" /></radialGradient>
    <radialGradient id={`${id}b`}><stop offset="0" stopColor="#F2545B" stopOpacity="0.62" /><stop offset="1" stopColor="#F2545B" stopOpacity="0" /></radialGradient>
  </defs>;
};
const shades = (q: Pose, off: number): P[] => { const sd = -q.L.side, j = q.jaw, x = (v: number) => q.X(sd * (v + off)); return [[x(20), -262], [x(48), -212], [x(58), -170], [x(50), -146], [x(60), -120], [x(60), -98], [x(42), -78], [x(34), -60], [x(36), -44 + j * 0.5], [x(16), -18 + j], [x(8), 10 + j], [sd * 150, 10 + j], [sd * 150, -262]]; };

export const HeadBack: React.FC<HeadProps> = (p) => {
  const id = React.useId().replace(/:/g, "") + "_", q = pose(p, React.useContext(BigFaces)), { hp, hr, T } = q, who = q.D.bare && !q.D.bun ? "NORA" : HAIR[q.who] ?? q.who, c = q.D.bun ? hr : who === "DOCTOR" ? T("#2F9C98") : who === "BRETT" ? T("#B5863A") : hr; if (q.D.bald) return null;
  if (who === "IVY" || who === "NORA") return <g transform={q.xf}><path d={sp(q.flow([[-60, -240], [-112, -160], [-116, -60], [-122, 40], [-108, 130], [-50, 176], [10, 184], [60, 178], [112, 136], [124, 40], [118, -60], [114, -160], [60, -240]].map(([x, y]) => hp(x, y, -1)), 9, 0), true)} fill={hr.s} stroke={INK} strokeWidth={3.4} /><Locks q={q} L={who === "NORA" ? NORA_BACK : IVY_BACK} id={130} c={{ h: hr.l, l: hr.m, m: hr.s, s: hr.d, d: hr.d }} /></g>;
  if (who === "LNORA") return <g transform={q.xf}><path d={sp(q.flow([[-60, -240], [-108, -170], [-114, -90], [-106, -22], [-60, 4], [0, 8], [60, 4], [106, -22], [114, -90], [108, -170], [60, -240]].map(([x, y]) => hp(x, y, -0.8)), 9, 0), true)} fill={hr.s} stroke={INK} strokeWidth={3.4} /></g>;
  // back of the skull and nape: only seen when the head turns; bun = hair tied low, at the side
  return <g transform={q.xf} id={id}>{q.D.bun && <g transform={`translate(${hp(-96, -78, -1).map(f1).join(" ")})`}><circle r={40} fill={hr.m} stroke={INK} strokeWidth={3.4} />{[26, 13].map((k) => <path key={k} d={`M${-k} 6a${k} ${k} 0 1 1 ${k} ${k}`} fill="none" stroke={hr.d} strokeWidth={4} strokeLinecap="round" />)}</g>}<path d={sp([[-60, -252], [-99, -210], [-104, -160], [-97, -112], [-76, -74], [-40, -56], [40, -56], [76, -74], [97, -112], [104, -160], [99, -210], [60, -252]].map(([x, y]) => hp(x * (who === "BRETT" ? 0.87 : 0.95), y, -0.55)), true)} fill={who === "BRETT" ? c.m : c.s} stroke={INK} strokeWidth={3.4} /></g>;
};

const Glasses: React.FC<{ q: Pose }> = ({ q }) => { const { X, D, dy, L, turn } = q, y = D.ey + dy + 2, w = (S: number): P[] => [[X(S * 12, 14), y - 20], [X(S * 40, 10), y - 33], [X(S * 72, 4), y - 24], [X(S * 73, 4), y + 6], [X(S * 58, 6), y + 27], [X(S * 28, 10), y + 26], [X(S * 13, 14), y + 8]];
  return <g fill="none" strokeLinejoin="round" strokeLinecap="round">{[-1, 1].map((S) => <g key={S}>
    <path d={sp(w(S), true)} fill="#DDF2FF" fillOpacity={0.1} stroke={INK} strokeWidth={9} /><path d={sp(w(S), true)} stroke="#3B2A4A" strokeWidth={5} /><path d={`M${f1(X(S * 40 + L.side * 16, 8))} ${f1(y - 24)}l${-L.side * 13} 20`} stroke="#FFF" strokeWidth={4} opacity={0.55} />
    {turn * S < 0.5 && <path d={`M${f1(X(S * 73, 4))} ${f1(y - 14)}L${f1(X(S * 92))} ${f1(y - 18)}`} stroke={INK} strokeWidth={7} />}</g>)}
    <path d={sp([[X(-12, 14), y - 10], [X(0, 20), y - 16], [X(12, 14), y - 10]])} stroke={INK} strokeWidth={8} /></g>; };

// a flat cap and round black glasses for whoever is drawn inside this context; the number = how far the glasses have slid down (100 = off)
export const BlindMan = React.createContext<number | null>(null);
const Blind: React.FC<{ q: Pose; k: number }> = ({ q, k }) => { const { X, D, dy, hp } = q, y = D.ey + dy + k, c = [-1, 1].map((S) => X(S * D.ex, 8)); return <g stroke={INK} strokeLinejoin="round">
  <path d={sp([hp(-101, -178, 0.1), hp(-108, -226, 0.1), hp(-70, -276, 0.1), hp(0, -292, 0.1), hp(74, -276, 0.1), hp(110, -226, 0.1), hp(101, -178, 0.1), hp(50, -192, 0.9), hp(0, -196, 0.9), hp(-50, -192, 0.9)], true)} fill="#8C7A66" strokeWidth={5} />
  <path d={sp([hp(-84, -196, 0.9), hp(-46, -212, 0.9), hp(0, -216, 0.9), hp(46, -212, 0.9), hp(84, -196, 0.9), hp(60, -172, 1.1), hp(0, -166, 1.2), hp(-60, -172, 1.1)], true)} fill="#6E5E4C" strokeWidth={5} /><path d={`M${pt2(hp(0, -288, 0.3))}L${pt2(hp(0, -218, 0.8))}`} strokeWidth={3} fill="none" />
  {k < 100 && <g opacity={clamp((100 - k) / 12)}><path d={`M${f1(X(-88))} ${f1(y - 8)}L${f1(X(88))} ${f1(y - 8)}`} strokeWidth={7} fill="none" />{c.map((x, i) => <g key={i}><circle cx={x} cy={y} r={33} fill="#17141C" strokeWidth={6} /><path d={`M${f1(x - 17)} ${f1(y + 4)}Q${f1(x - 15)} ${f1(y - 17)} ${f1(x + 4)} ${f1(y - 19)}`} stroke="#FFF" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.85} /></g>)}</g>}</g>; };
// a policeman's cap for whoever is drawn inside this context (dog3)
export const CopCap = React.createContext(false);
const Cop: React.FC<{ q: Pose }> = ({ q }) => { const { hp } = q; return <g stroke={INK} strokeLinejoin="round">
  <path d={sp([hp(-96, -196, 0.1), hp(-128, -250, 0.1), hp(-84, -300, 0.1), hp(0, -322, 0.1), hp(84, -300, 0.1), hp(128, -250, 0.1), hp(96, -196, 0.1), hp(0, -214, 0.9)], true)} fill="#26356E" strokeWidth={6} />
  <path d={sp([hp(-96, -226, 0.5), hp(0, -244, 0.9), hp(96, -226, 0.5), hp(94, -192, 0.5), hp(0, -208, 1), hp(-94, -192, 0.5)], true)} fill="#18234E" strokeWidth={5} /><path d={sp([hp(-82, -200, 0.8), hp(0, -214, 1), hp(82, -200, 0.8), hp(60, -172, 1.2), hp(0, -164, 1.35), hp(-60, -172, 1.2)], true)} fill="#10162E" strokeWidth={5} />
  <circle cx={hp(0, -268, 0.9)[0]} cy={hp(0, -268, 0.9)[1]} r={21} fill="#FFD25A" strokeWidth={5} /></g>; };
// a boxer's cloth mask with round eye holes + a blue plaster on the cheek, for whoever is drawn inside this context (mask1). lift: 0 = on, 1 = pushed up on the forehead, null = no mask, plaster only
export const Boxer = React.createContext<{ lift: number | null; c?: string } | null>(null);
const BoxerMask: React.FC<{ q: Pose; lift: number; c: string }> = ({ q, lift, c }) => { const { X, D, dy, turn, T } = q, k = T(c), up = -92 * lift, y = D.ey + dy * 0.9 + 3 + up, a = (x: number, yy: number, z = 6): P => [X(x, z), yy + dy * 0.6 + up];
  const hole = [-1, 1].map((S) => { const x = X(S * (D.ex + 1), 6), r = 39 * (1 - 0.32 * max(0, turn * S)); return `M${f1(x - r)} ${f1(y)}A${f1(r)} 38 0 1 0 ${f1(x + r)} ${f1(y)}A${f1(r)} 38 0 1 0 ${f1(x - r)} ${f1(y)}Z`; }).join("");
  const d = sp([a(-90, -128, 0), a(-88, -186, 0), a(-50, -218), a(0, -226), a(50, -218), a(88, -186, 0), a(90, -128, 0), a(80, -84, 2), a(46, -70, 8), a(17, -82, 12), a(0, -92, 18), a(-17, -82, 12), a(-46, -70, 8), a(-80, -84, 2)], true, 0.14);
  return <g fillRule="evenodd" strokeLinejoin="round"><path d={d + hole} fill={k.l} stroke={INK} strokeWidth={5} /><path d={sp([a(0, -222), a(-9, -180, 10), a(0, -132, 16), a(9, -180, 10)], true)} fill={k.s} /><path d={sp([a(L0(q) * 82, -176, 0), a(L0(q) * 58, -204), a(L0(q) * 26, -214)])} fill="none" stroke={k.h} strokeWidth={7} strokeLinecap="round" /></g>; };
const L0 = (q: Pose) => q.L.side;
const Plaster: React.FC<{ q: Pose; c: string }> = ({ q, c }) => { const { X, dy, jaw, T } = q; return <g transform={`translate(${f1(X(-42, 6))} ${f1(-55 + dy * 0.4 + jaw * 0.4)}) rotate(24) scale(${f1(10 * (1 - 0.35 * max(0, -q.turn))) as any / 10} 1)`}><rect x={-29} y={-11} width={58} height={22} rx={11} fill={T(c).l} stroke={INK} strokeWidth={4} /><rect x={-11} y={-11} width={22} height={22} fill={T(c).h} /><path d="M-22 0h.1M-17 -4h.1M22 0h.1M17 4h.1" stroke={INK} strokeWidth={3} strokeLinecap="round" /></g>; };
const pt2 = (p: P) => `${f1(p[0])} ${f1(p[1])}`;
export const Head: React.FC<HeadProps> = (p) => { const blind = React.useContext(BlindMan), box = React.useContext(Boxer), cop = React.useContext(CopCap);
  const id = React.useId().replace(/:/g, "") + "_", q = pose(p, React.useContext(BigFaces)), { D, e, L, X, sk, who, T, face, turn, dy, t } = q, fp = sp(face, true, 0.155), doc = who === "DOCTOR", sd = -L.side;
  const cheek = (S: number, dx = 0): P => [X(S * (D.ex + 9 + dx)), D.ey + dy + 34 - e.ck * 4], sweat = (t * 0.35 + 0.2) % 1, hairOf = HAIR[who] ?? who, fringe = hairOf === "ME" ? ME_FRINGE : hairOf === "IVY" ? IVY_BANGS : hairOf === "LNORA" ? LNORA_BANGS : hairOf === "NORA" ? NORA_BANGS : hairOf === "MILO" ? MILO_FRINGE : [];
  return (
    <g transform={q.xf}>
      <Defs q={q} id={id} />
      <clipPath id={`${id}f`}><path d={fp} /></clipPath>
      {[-1, 1].map((S) => turn * S > 0.12 && <Ear key={S} q={q} S={S} />)}
      <path d={fp} fill={sk.l} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <g clipPath={`url(#${id}f)`}>
        <path d={sp(shades(q, 0), true)} fill={sk.m} stroke={mix(sk.l, "#E8573E", 0.45)} strokeWidth={3} strokeOpacity={0.55} />
        <path d={sp(shades(q, 21), true)} fill={sk.s} />
        {/* under the jaw, light on forehead and cheek */}
        <ellipse cx={X(L.side * 30)} cy={-190 + dy} rx={40} ry={22} fill={`url(#${id}g)`} opacity={0.6} /><ellipse cx={X(L.side * 47)} cy={D.ey + dy + 27} rx={24} ry={14} fill={`url(#${id}g)`} opacity={0.75 + e.ck * 0.25} />
        <path d={sp([[X(-24, 4), -28 + q.jaw + dy * 0.3], [X(0, 8), -34 + q.jaw + dy * 0.3], [X(24, 4), -28 + q.jaw + dy * 0.3], [X(20), 0 + q.jaw], [X(-20), 0 + q.jaw]], true)} fill={sk.m} opacity={0.5} />
        {[-1, 1].map((S) => { const c = cheek(S); return <ellipse key={S} cx={c[0]} cy={c[1]} rx={25} ry={16} fill={`url(#${id}b)`} opacity={(who === "NURSE" ? 0.35 : who === "HALE" ? 0.4 : who === "IVY" || who === "LNORA" ? 0.6 : 0.42) * 0.75 * (1 - (L.dim ?? 0) * 2.5) + e.bl * 0.75 * (1 - (L.dim ?? 0) * 1.6)} />; })}
        {who === "NURSE" && <path d={sp([[X(-84), -112], [X(-66), -84], [X(-34), -66 + dy], [X(-20), -44 + q.jaw * 0.6], [X(0, 5), -38 + q.jaw * 0.9], [X(20), -44 + q.jaw * 0.6], [X(34), -66 + dy], [X(66), -84], [X(84), -112], [120, -60], [40, 20 + q.jaw], [-40, 20 + q.jaw], [-120, -60]], true)} fill={T("#4A2C22").m} opacity={0.6} />}
        <path d={fp} fill="none" stroke={`url(#${id}r)`} strokeWidth={who === "BRETT" ? 11 : 15} />
        {who === "BRETT" && [-1, 1].map((S) => <g key={S}>
          <path d={sp([[S * 100, -214], [X(S * 66), -190], [X(S * 71), -160], [X(S * 72), -134], [X(S * 78), -106], [S * 104, -100]], true)} fill={`url(#${id}u)`} />
          {Array.from({ length: 26 }, (_, i) => { const y = -186 + rnd(i + 9) * 62, x = X(S * (72 + rnd(i + 50) * 14)); return <path key={i} d={`M${f1(x)} ${f1(y)}l${f1(S * 2.5)} 6`} stroke={T("#8A6426").m} strokeWidth={1.5} strokeLinecap="round" opacity={0.5 * clamp((-110 - y) / 50)} />; })}
          {/* cheekbone, jaw plane */}
          <path d={sp([[X(S * 86), -108], [X(S * 68), -93 - e.ck * 4], [X(S * 50), -84 - e.ck * 4], [X(S * 57), -66 + q.jaw * 0.3], [X(S * 67), -48 + q.jaw * 0.5], [X(S * 80), -40 + q.jaw * 0.5], [S * 110, -44]], true, 0.12)} fill={S === L.side ? sk.m : sk.s} opacity={S === L.side ? 0.45 : 0.5} />
          <path d={sp([[X(S * 14, 8), -36 + q.jaw], [X(S * 24, 6), -25 + q.jaw], [X(S * 42), -14 + q.jaw], [X(S * 20), -6 + q.jaw]], true)} fill={sk.m} opacity={0.55} />
          <path d={ribbon([[X(S * 4, 14), D.ny + dy + 13], [X(S * 4.5, 13), D.my + dy - 8]], tip2(3))} fill={sk.m} opacity={0.7} />
        </g>)}
        {who === "BRETT" && <path d={ribbon([[X(-3, 10), -26 + q.jaw + dy * 0.3], [X(0, 10), -19 + q.jaw + dy * 0.3], [X(0, 10), -13 + q.jaw]], tip2(3))} fill={sk.d} opacity={0.8} />}
        {/* shadow the hair throws on the face */}
        <g transform={`translate(${sd * 5} 11)`} fill={sk.s} opacity={0.75}>{fringe.map(([pp, w, f, amp = 1], i) => <path key={i} d={ribbon(q.flow(pp.map(([x, y]) => q.hp(x, y, f)), (who === "ME" ? 50 : 75) + i, amp), (k) => w * (k < 0.4 ? 1 : 1 - ((k - 0.4) / 0.6) ** 1.6))} />)}</g>
        {!fringe.length && mass[who] && !D.bald && <path d={sp([[-110, -290], [110, -290], ...mass[who]!.line.map(([x, y]) => { const h = q.hp(x, y, 0.92); return [h[0] + sd * 4, h[1] + 11] as P; })], true, 0.12)} fill={sk.s} opacity={0.7} />}
        {doc && <path d={sp([[-110, -290], [110, -290], [X(86), -150], [X(56), -172 + dy], [X(0), -183 + dy], [X(-56), -172 + dy], [X(-86), -150]], true, 0.12)} fill={sk.s} opacity={0.75} />}
        {/* age lines */}
        {D.age === 1 && [0, 1, 2].map((i) => <path key={i} d={ribbon([[X(-46 + i * 5), -178 + i * 11 + dy - e.by * 0.5], [X(-16), -183 + i * 11 + dy - e.by * (0.5 + i * 0.1) + e.ba * 0.3], [X(18), -182 + i * 11 + dy - e.by * (0.5 + i * 0.1) + e.ba * 0.3], [X(48 - i * 5), -177 + i * 11 + dy - e.by * 0.5]], tip2(2.4 + clamp(e.by / 14) * 1.2))} fill={sk.d} opacity={0.42 + clamp(abs(e.by) / 20) * 0.5} />)}
        {D.age === 1 && [-1, 1].map((S) => <path key={S} d={ribbon([[X(S * 68), -104 + dy], [X(S * 58), -84 + dy], [X(S * 62), -58 + q.jaw * 0.3]], tip2(5))} fill={sk.s} opacity={0.55} />)}
        {who === "IVY" && [[-1, 30, -91], [-1, 40, -86], [-1, 49, -92], [-1, 57, -85], [-1, 35, -80], [1, 28, -90], [1, 38, -85], [1, 47, -92], [1, 56, -86], [1, 43, -78], [-1, 8, -88], [1, 9, -84], [-1, 20, -88], [1, 18, -92]].map(([S, x, y], i) => <ellipse key={i} cx={X(S * x, x < 12 ? 14 : 0)} cy={y + dy - e.ck * 3} rx={1.7 + rnd(i) * 0.9} ry={1.6 + rnd(i) * 0.7} fill="#B5613F" opacity={0.62} />)}
      </g>
      <path d={fp} fill="none" stroke={INK} strokeWidth={3.6} strokeLinejoin="round" />
      {who === "BRETT" && [[2, 3, 4], [15, 14, 13]].map((n) => <path key={n[0]} d={ribbon(n.map((k) => face[k]), () => 8, { b: 0.8 })} fill={`url(#${id}u)`} />)}
      {[-1, 1].map((S) => turn * S <= 0.12 && <Ear key={S} q={q} S={S} />)}
      {/* far-side features first */}
      {(turn > 0 ? [1, -1] : [-1, 1]).map((S) => <g key={S} clipPath={turn * S > 0.7 ? `url(#${id}f)` : undefined}><Eye q={q} S={S} id={id} /></g>)}
      <Nose q={q} />
      {D.bald && <Beard q={q} />}
      {(!doc || D.bare) && <Mouth q={q} id={id} />}
      {who === "HALE" && !D.bald && <Moustache q={q} />}
      {who === "NOAH" && <Glasses q={q} />}
      {e.bl > 0.55 && (who === "IVY" || e.sp > 0.4) && [-1, 1].map((S) => [0, 1, 2].map((i) => { const c = cheek(S, i * 7 - 9); return <path key={`${S}${i}`} d={ribbon([[c[0] + 3, c[1] - 4], [c[0] - 2, c[1] + 5]], tip2(2.4))} fill="#D8404E" opacity={0.6 * e.bl} />; }))}
      <Tears q={q} />
      {box && <Plaster q={q} c={box.c ?? "#1FA8FF"} />}
      {box && box.lift !== null && box.lift < 0.5 && <BoxerMask q={q} lift={box.lift} c={box.c ?? "#1FA8FF"} />}
      {doc && !D.bare && <Mask q={q} id={id} />}
      {doc ? <Cap q={q} id={id} /> : <HairFront q={q} id={id} />}
      {[-1, 1].map((S) => <Brow key={S} q={q} S={S} />)}
      {(who === "MILO" || who === "SAM") && <RoundGlasses q={q} />}
      {box && box.lift !== null && box.lift >= 0.5 && <BoxerMask q={q} lift={box.lift} c={box.c ?? "#1FA8FF"} />}
      {blind !== null && <Blind q={q} k={blind} />}
      {cop && <Cop q={q} />}
      {e.sw > 0.2 && [[-62, -176, 0], [70, -150, 0.45]].map(([x, y, ph], i) => { const f = (sweat + ph) % 1, r = 5 * clamp(f * 5) * clamp((1 - f) * 5) * e.sw, cx = X(x), cy = y + dy + f * f * 46; return <g key={i}><path d={`M${f1(cx)} ${f1(cy - r * 2.2)}q${f1(r * 1.7)} ${f1(r * 2.1)} 0 ${f1(r * 3.4)}q${f1(-r * 1.7)} ${f1(-r * 1.3)} 0 ${f1(-r * 3.4)}`} fill="#C9ECFF" stroke="#4E78A8" strokeWidth={1.3} /><circle cx={cx - 1} cy={cy + 1} r={r * 0.3} fill="#FFF" /></g>; })}
    </g>
  );
};
