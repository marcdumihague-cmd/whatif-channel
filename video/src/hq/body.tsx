// The character rig: one jointed skeleton (pose table + IK, blended with anticipation, overshoot and per-joint delay), clothes
// drawn as folded shapes on top of it. Everything is authored facing screen right; face < 0 draws the mirror image.
import React from "react";
import { FLOOR, INK, DAY, Emo, Keyed, Light, Lip, Who, clamp, dark, keyed, lerp, lite, mix, noise } from "./core";
import { Head, HeadBack, skinTones } from "./head";

// ---------- geometry ----------
type P = [number, number];
const rad = Math.PI / 180, F = (n: number) => n.toFixed(1), pt = (p: P) => `${F(p[0])} ${F(p[1])}`;
const add = (a: P, b: P, k = 1): P => [a[0] + b[0] * k, a[1] + b[1] * k];
const mid = (a: P, b: P, k = 0.5): P => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
const dist = (a: P, b: P) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const dir = (d: number): P => [Math.sin(d * rad), Math.cos(d * rad)]; // 0 = down, 90 = screen right, 180 = up
const rot = (p: P, d: number): P => { const c = Math.cos(d * rad), s = Math.sin(d * rad); return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; }; // clockwise
const wrap = (a: number, c: number) => c + ((((a - c + 180) % 360) + 360) % 360) - 180;
// smooth path through points; parts joined with a corner between them
const curveTo = (p: P[], closed = false) => { let s = ""; const n = p.length;
  for (let i = 0; i < (closed ? n : n - 1); i++) { const g = (j: number) => (closed ? p[(j + n) % n] : p[clamp(j, 0, n - 1)]), a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2);
    s += `C${F(b[0] + (c[0] - a[0]) / 6)} ${F(b[1] + (c[1] - a[1]) / 6)} ${F(c[0] - (d[0] - b[0]) / 6)} ${F(c[1] - (d[1] - b[1]) / 6)} ${pt(c)}`; }
  return s; };
const box = (...p: P[]) => `M${p.map(pt).join("L")}Z`; // straight-sided patch
const open = (...parts: P[][]) => parts.map((p, i) => `${i ? "L" : "M"}${pt(p[0])}${curveTo(p)}`).join("");
const shut = (...parts: P[][]) => (parts.length === 1 ? `M${pt(parts[0][0])}${curveTo(parts[0], true)}Z` : open(...parts) + "Z");
// a brush mark: tapered at both ends, bent sideways, w wide in the middle
const blade = (a: P, b: P, bend: number, w: number) => { const l = dist(a, b) || 1, n: P = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l], m = mid(a, b); return `M${pt(a)}Q${pt(add(m, n, bend * 2 + w))} ${pt(b)}Q${pt(add(m, n, bend * 2 - w))} ${pt(a)}Z`; };
// a fold: widest where it leaves the seam, running out to nothing
const wedge = (a: P, b: P, bend: number, w: number) => { const l = dist(a, b) || 1, n: P = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l], q = mid(a, b, 0.45); return `M${pt(add(a, n, w * 0.6))}Q${pt(add(q, n, bend * 2 + w * 0.7))} ${pt(b)}Q${pt(add(q, n, bend * 2 - w * 0.5))} ${pt(add(a, n, -w * 0.5))}Z`; };
type Prof = [number, number, number][]; // [position along, half width on the left of the direction, on the right]
const seg = (A: P, B: P, prof: Prof, c0: number, c1: number) => {
  const l = dist(A, B) || 1, d: P = [(B[0] - A[0]) / l, (B[1] - A[1]) / l], n: P = [-d[1], d[0]];
  const L = prof.map(([u, w]) => add(add(A, d, l * u), n, w)), R = prof.map(([u, , w]) => add(add(A, d, l * u), n, -w)), z = prof[prof.length - 1];
  const cap = (O: P, k: number, wl: number, wr: number): P[] => (k ? [add(add(O, d, k * 0.72), n, wl * 0.72), add(O, d, k), add(add(O, d, k * 0.72), n, -wr * 0.72)] : []);
  const e = cap(B, c1, z[1], z[2]), s = cap(A, -c0, prof[0][1], prof[0][2]).reverse();
  return { d: shut([...L, ...e, ...R.slice().reverse(), ...s]), L, R, end: open([L[L.length - 1], ...e, R[R.length - 1]]), start: s, at: (u: number, w: number): P => { let i = 0; while (i < prof.length - 2 && u > prof[i + 1][0]) i++;
    const k = clamp((u - prof[i][0]) / (prof[i + 1][0] - prof[i][0])), h = w > 0 ? lerp(prof[i][1], prof[i + 1][1], k) : lerp(prof[i][2], prof[i + 1][2], k); return add(add(A, d, l * u), n, w * h); } };
};
const tube = (p: P[], w: number[]) => { const L: P[] = [], R: P[] = [], n = p.length;
  p.forEach((q, i) => { const a = p[Math.max(0, i - 1)], b = p[Math.min(n - 1, i + 1)], l = dist(a, b) || 1, m: P = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; L.push(add(q, m, w[i])); R.unshift(add(q, m, -w[i])); });
  const a = p[n - 2], b = p[n - 1], l = dist(a, b) || 1, d: P = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], m: P = [-d[1], d[0]], e = w[n - 1];
  return shut([...L, add(add(b, d, e * 0.75), m, e * 0.68), add(b, d, e * 1.05), add(add(b, d, e * 0.75), m, -e * 0.68), ...R]); };

// ---------- light and paint ----------
type Lit = { dx: number; dy: number; l: Light };
// same ramp as head.tsx, so skin matches at the neck: coloured light multiplies, night sinks into the ambient colour
const scale = (c: string, k: number, by = "#ffffff", o = 0) => "#" + [1, 3, 5].map((i) => Math.round(Math.min(255, parseInt(c.slice(i, i + 2), 16) * k * lerp(1, parseInt(by.slice(i, i + 2), 16) / 255, o))).toString(16).padStart(2, "0")).join("");
const tones = (c: string, l: Light) => { if (c[0] === "@") { const w = c.slice(1) as Who, k = skinTones(w, l); return { hi: k.l, mid: k.m, fold: mix(k.m, k.s, 0.5), sh: k.s, deep: k.d, rim: mix(k.l, l.rim, 0.7) }; } // "@IVY" = that person's skin
  const n = l.dim ?? 0, d = (x: string) => mix(x, dark(l.amb, 0.6), n * 0.9), q = scale(c, 1, l.key, 0.16 + n * 0.95); return { hi: d(mix(scale(q, 1.05), l.key, 0.06 + n * 0.12)), mid: d(mix(scale(q, 0.85), l.amb, 0.12)), fold: d(mix(scale(q, 0.76), l.amb, 0.19)), sh: d(mix(scale(q, 0.67), l.amb, 0.27)), deep: d(mix(scale(q, 0.4), l.amb, 0.2)), rim: d(mix(c, l.rim, 0.7)) }; };
type Tone = ReturnType<typeof tones>;
type Folds = { sh: string; ink: string };
const folds = (): Folds => ({ sh: "", ink: "" });
const crease = (f: Folds, a: P, b: P, bend: number, w = 12, ink = 2.2) => { f.sh += wedge(a, b, bend, w * 1.25); if (ink) f.ink += wedge(a, mid(a, b, 0.82), bend * 0.8, ink * 1.5); };
// One cel: heavy ink behind (heavier away from the light), then rim, shadow, mid and light shapes made by sliding the silhouette toward the light.
const Cel: React.FC<{ d: string | string[]; c: string; lit: Lit; line?: string; ink?: number; sh?: number; li?: number; rim?: number; f?: Folds; hi?: string; joint?: string; children?: (t: Tone) => React.ReactNode }> = ({ d, c, lit, line, ink = 8, sh = 18, li = 48, rim = 5, f, hi, joint, children }) => {
  const id = "b" + React.useId().replace(/:/g, "") + "_", T = tones(c, lit.l), D = Array.isArray(d) ? d.join("") : d, mv = (k: number) => `translate(${F(lit.dx * k)} ${F(lit.dy * k)})`;
  return (
    <g>
      <path d={line ?? D} transform={mv(-1.6)} fill="none" stroke={INK} strokeWidth={ink} strokeLinejoin="round" strokeLinecap="round" />
      <clipPath id={id}><path d={D} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <path d={D} fill={T.rim} stroke={T.rim} />{joint && <path d={joint} fill={T.sh} stroke={T.sh} strokeWidth={6} /> /* no rim light where a limb runs into the body */}
        <path d={D} transform={mv(rim)} fill={T.sh} stroke={T.sh} strokeWidth={1.5} />
        <path d={D} transform={mv(sh)} fill={T.mid} />
        {hi ? <path d={hi} fill={T.hi} /> : <path d={D} transform={mv(li)} fill={T.hi} />}
        {f && <path d={f.sh} fill={T.fold} />}
        {children?.(T)}
        {f && <path d={f.ink} fill={T.deep} />}
      </g>
    </g>
  );
};

// ---------- hands: wrist at 0,0, fingers toward +y, thumb toward +x ----------
export type HandShape = "relaxed" | "open" | "fist" | "point" | "thumb" | "phone" | "chest" | "grip" | "flat" | "type" | "clasp" | "wrap" | "glove" | "pocket" | "none";
type Part = { p?: P[]; w?: number[]; blob?: P[]; bare?: boolean };
const fin = (x: number, y: number, a: number, l: number, w: number, curl = 0, curl2 = curl): Part => { const p0: P = [x, y], p1 = add(p0, dir(a), l * 0.42), p2 = add(p1, dir(a + curl), l * 0.32), p3 = add(p2, dir(a + curl + curl2), l * 0.26); return { p: [p0, p1, p2, p3], w: [w, w * 1.02, w * 0.93, w * 0.74] }; };
const PALM: P[] = [[-14, -10], [-17, 8], [-25, 30], [-28, 48], [-18, 57], [2, 60], [21, 56], [26, 42], [23, 22], [15, 6], [14, -10]];
const FIST: P[] = [[-14, -10], [-18, 8], [-29, 22], [-31, 44], [-26, 60], [-4, 66], [20, 62], [29, 50], [29, 28], [18, 8], [14, -10]];
const knuck = (n0 = 0): Part[] => [-22, -8, 6, 20].slice(0, 4 - n0).map((x, i) => ({ p: [[x, 62 - Math.abs(i - 1.5) * 1.5], [x - 0.5, 50], [x - 0.5, 34]] as P[], w: [7.4, 8, 7] }));
const HANDS: Record<Exclude<HandShape, "pocket" | "none">, { parts: Part[]; ink?: string }> = {
  relaxed: { parts: [fin(-17, 40, -4, 40, 7, 22), fin(-13, 46, 0, 50, 7.6, 20), fin(-6, 48, 3, 52, 8, 18), { blob: [[-14, -10], [-18, 8], [-25, 28], [-23, 46], [-10, 58], [8, 56], [17, 42], [19, 22], [14, 6], [13, -10]], bare: true }, fin(3, 46, 8, 47, 8.4, 16), { blob: [[-4, 26], [-8, 44], [2, 52], [12, 48], [14, 30]], bare: true }, fin(9, 14, 24, 46, 8.8, -14, -10)], ink: blade([-15, 30], [-8, 46], -2, 1.2) },
  open: { parts: [fin(-21, 46, -23, 40, 7.2, 5), fin(-9, 53, -9, 51, 7.8, 4), fin(5, 55, 3, 55, 8, 2), fin(18, 51, 15, 49, 8, -3), fin(13, 16, 52, 52, 9.4, -14), { blob: PALM, bare: true }], ink: blade([14, 26], [2, 48], 5, 1.3) + blade([-19, 38], [8, 40], 4, 1.1) },
  chest: { parts: [fin(-20, 44, -13, 38, 7.2, 6), fin(-8, 52, -4, 48, 7.8, 5), fin(5, 54, 3, 51, 8, 3), fin(17, 50, 11, 46, 8, -1), fin(13, 16, 46, 48, 9.2, -16), { blob: PALM, bare: true }], ink: blade([-14, 40], [-13, 52], 1, 1.1) + blade([-1, 42], [0, 55], 1, 1.1) + blade([11, 41], [12, 53], 1, 1.1) },
  flat: { parts: [fin(-19, 42, -6, 34, 7.2, 4), fin(-8, 48, -1, 42, 7.8, 3), fin(4, 50, 3, 44, 8, 2), fin(16, 46, 8, 40, 8, 0), fin(12, 14, 40, 44, 9.2, -20), { blob: PALM.map(([x, y]) => [x, y * 0.92] as P), bare: true }], ink: blade([-13, 38], [-13, 48], 1, 1.1) + blade([-1, 39], [-1, 50], 1, 1.1) + blade([11, 38], [11, 48], 1, 1.1) },
  type: { parts: [fin(-20, 38, -8, 27, 7.2, 10), fin(-8, 43, -3, 32, 7.8, 8), fin(5, 44, 2, 34, 8, 6), fin(17, 40, 8, 30, 8, 0), fin(12, 14, 34, 42, 9, -22), { blob: PALM.map(([x, y]) => [x, y * 0.82] as P), bare: true }], ink: blade([-13, 34], [-13, 43], 1, 1.1) + blade([-1, 35], [-1, 44], 1, 1.1) + blade([11, 34], [11, 42], 1, 1.1) },
  fist: { parts: [{ blob: FIST, bare: true }, ...knuck(), { p: [[23, 12], [27, 30], [12, 43], [-5, 43]], w: [9, 9.6, 8.6, 7] }] },
  grip: { parts: [{ blob: FIST, bare: true }, ...knuck().map((q) => ({ ...q, p: q.p!.map(([x, y], i) => [x, y + (i ? -10 : 0)] as P) })), { p: [[23, 6], [30, 20], [29, 36]], w: [8.6, 8.8, 7] }] },
  point: { parts: [fin(18, 48, 0, 64, 10, 1, 2), { blob: FIST, bare: true }, ...knuck(1), { blob: [[10, 30], [10, 52], [20, 60], [28, 50], [29, 30]], bare: true }, { p: [[22, 12], [25, 30], [10, 44], [-6, 45]], w: [9, 9.6, 8.6, 7] }] },
  thumb: { parts: [{ p: [[14, 22], [38, 20], [56, 14], [68, 6]], w: [11, 9.8, 9.6, 7.6] }, { blob: FIST, bare: true }, ...knuck()], ink: blade([22, 34], [16, 14], 3, 1.6) },
  phone: { parts: [{ blob: [[-13, -10], [-14, 6], [-12, 26], [4, 34], [14, 84], [30, 84], [35, 62], [32, 32], [22, 8], [13, -10]], bare: true }, ...[82, 68, 54, 40].map((y, i): Part => ({ p: [[28, y - 4], [8, y], [-10, y + 2], [-23 + i * 2 + (i === 0 ? 4 : 0), y - 1]], w: [8, 8.2, 7.8, 6.4] }))] },
  wrap: { parts: [{ blob: [[-27, -12], [-31, 0], [-28, 14], [0, 18], [28, 14], [31, 0], [26, -13], [0, -17]], bare: true }, fin(-22, 2, -5, 44, 7.6, 4), fin(-8, 4, -2, 53, 8.2, 3), fin(7, 4, 2, 53, 8.4, 1), fin(21, 1, 6, 46, 8.2, -2)] }, // fingers coming round an arm from behind
  glove: { parts: [{ blob: [[-22, -26], [-26, 6], [-48, 26], [-56, 62], [-44, 98], [-6, 112], [36, 104], [54, 74], [48, 34], [26, 6], [22, -26]], bare: true }, { blob: [[18, 22], [44, 14], [64, 30], [66, 58], [50, 76], [30, 62]] }], ink: blade([-34, 74], [26, 82], 6, 2) + blade([-24, 8], [24, 8], 3, 2) }, // boxing glove: takes the colour of fit.glove
  clasp: { parts: [{ blob: [[-15, 110], [-20, 92], [-29, 74], [-27, 52], [0, 46], [27, 52], [28, 74], [18, 92], [15, 110]], bare: true }, { blob: [[-15, -10], [-20, 8], [-29, 24], [-28, 46], [0, 54], [27, 48], [28, 26], [18, 8], [15, -10]], bare: true },
    ...[20, 7, -7, -20].flatMap((x, i): Part[] => [{ p: [[x - 6, 60], [x - 6, 42], [x - 5, 27 + i * 2]], w: [7, 7.6, 6.4] }, { p: [[x, 42], [x + 1, 62], [x + 1, 77 - i * 2]], w: [7, 7.6, 6.4] }]), { p: [[24, 74], [34, 58], [32, 40]], w: [8.5, 9, 7] }, { p: [[25, 24], [38, 38], [39, 56]], w: [8.5, 9, 7] }] },
};
export const Hand: React.FC<{ at: P; h: number; s: HandShape; k: number; c: string; lit: Lit; side: 1 | -1; prop?: React.ReactNode; mirror: number; glove?: boolean; back?: boolean }> = ({ at, h, s, k, c, lit, side, prop, mirror, back }) => { // back = seen from behind: no lines in the palm
  if (s === "none" || s === "pocket") return null;
  const H = HANDS[s], T = tones(c, lit.l), L = rot([lit.dx * side, lit.dy], h * side), all = H.parts.map((q) => (q.p ? tube(q.p, q.w!) : shut(q.blob!))), line = mix(T.deep, INK, 0.55);
  const inner = H.parts.map((q) => q.p ? tube(q.p.map((x) => add(x, L, 1.9)), q.w!.map((w) => w * 0.7)) : (() => { const b = q.blob!, m = b.reduce((a, x) => add(a, x, 1 / b.length), [0, 0] as P); return shut(b.map((x) => add(add(m, [x[0] - m[0], x[1] - m[1]], 0.84), L, 3.4))); })());
  const phone = s === "phone" && !prop;
  return (
    <g transform={`translate(${pt(at)}) rotate(${F(-h)}) scale(${F(side * k * 100) as any / 100} ${k})`}>
      {phone && <g><g transform="translate(-3 18) scale(1.08 1)"><rect x={-31} y={10} width={58} height={122} rx={11} fill={INK} /><rect x={-28} y={13} width={52} height={116} rx={9} fill={dark("#3B4058", lit.l.dim ?? 0)} /><path d="M-28 100L24 40V60L-28 122Z" fill="#fff" opacity={0.1} /><rect x={-24} y={106} width={22} height={19} rx={6} fill={INK} /><circle cx={-18} cy={115} r={4.4} fill="#6C7AA8" /><circle cx={-8} cy={115} r={4.4} fill="#6C7AA8" /></g></g>}
      {prop && <g transform={`translate(0 46) scale(${side * mirror} 1)`}>{prop}</g>}
      <path d={all.join("")} fill={INK} stroke={INK} strokeWidth={6.5 / k} strokeLinejoin="round" />
      {all.map((d, i) => <g key={i}>{!H.parts[i].bare && <path d={d} fill="none" stroke={line} strokeWidth={3.4} />}<path d={d} fill={T.fold} /><path d={inner[i]} fill={T.hi} /></g>)}
      {H.ink && !back && <path d={H.ink} fill={line} />}
    </g>
  );
};

// ---------- poses ----------
// Wrist targets in the chest frame of an average build: 0,0 = neck joint, shoulders near (-+128, 58), hips near y 370, x + = facing side.
// R is the arm on the left of the screen (near arm when turned), L the other. Lengths u / f < 1 = foreshortened.
export type Arm = { x: number; y: number; h: number; s: HandShape; z?: -1 | 1 | 2; b?: 1 | -1; u?: number; f?: number; hs?: number; w?: number; fl?: boolean; touch?: "hand" | "arm" }; // z: behind the body, in front, in front of the face; b = -1: elbow inward; w = how much it swings when walking, fl = the other side of the hand toward us, touch = what <TouchHand> repeats on top of the person being touched
export type Pose = { lean: number; hip: number; crouch: number; sh: number; tilt: number; head: number; hx: number; feet: [number, number]; R: Arm; L: Arm; heel?: [number, number]; lift?: [number, number]; move?: Move }; // heel = degrees each heel is off the floor; lift = px each foot is raised (a kick, a knee); move = how the body gets INTO this pose (see MOVES)
const HANG: Arm = { x: -150, y: 438, h: -2, s: "relaxed", w: 1 }, m = (a: Arm): Arm => ({ ...a, x: -a.x, h: -a.h });
const B0: Pose = { lean: 0, hip: 8, crouch: 4, sh: 0, tilt: 1.5, head: 0, hx: 0, feet: [-66, 64], R: HANG, L: m(HANG) };
const mk = (p: Partial<Pose>): Pose => ({ ...B0, ...p });
export const POSES = {
  stand: B0,
  slump: mk({ lean: 5, hip: -10, crouch: 14, sh: -20, head: 9, hx: 12, tilt: 3, R: { ...HANG, x: -132, y: 442 }, L: { ...m(HANG), x: 142, y: 440 } }),
  handsPockets: mk({ hip: 14, tilt: -3, sh: 4, feet: [-84, 70], R: { x: -110, y: 344, h: 24, s: "pocket", u: 0.96, f: 0.96 }, L: { ...m(HANG), x: 146 } }), // one hand in the pocket, the other hangs: two bent arms look like a puppet
  fists: mk({ lean: 4, sh: 12, head: 3, hip: 0, feet: [-96, 92], R: { x: -160, y: 424, h: 4, s: "fist" }, L: { x: 176, y: 408, h: -4, s: "fist" } }), // arms down along the body, never square, left and right different (body-guide.md)
  crossArms: mk({ lean: -3, sh: 6, hip: 14, tilt: -2, head: -3, R: { x: 52, y: 226, h: 90, s: "none", u: 0.95, f: 1.08 }, L: { x: -48, y: 214, h: -112, s: "chest", z: 2, u: 0.95, f: 1.08 } }),
  handsOnHips: mk({ lean: -2, sh: 6, feet: [-98, 96], head: -2, R: { x: -150, y: 322, h: 38, s: "chest" }, L: { x: 150, y: 322, h: -38, s: "chest" } }),
  handOnChest: mk({ lean: -2, head: 5, tilt: 3, sh: 5, R: { x: -34, y: 224, h: 122, s: "chest", u: 0.9 } }),
  handsClasped: mk({ lean: 3, sh: 9, head: 6, feet: [-58, 54], R: { x: -34, y: 318, h: 62, s: "clasp", u: 0.92, f: 0.92 }, L: { x: 34, y: 322, h: -62, s: "none", u: 0.92, f: 0.92 } }), // the hands hang in front of the belly, the elbows at the ribs
  pointAt: mk({ lean: 8, hip: 16, sh: 8, tilt: -4, head: 3, hx: 14, feet: [-104, 100], R: { x: -168, y: 384, h: 4, s: "fist" }, L: { x: 354, y: 66, h: 93, s: "point", z: 1, u: 0.74, f: 0.8, hs: 1.72, fl: true } }),
  phoneToEar: mk({ lean: -1, hip: 12, tilt: 4, sh: 4, head: -5, R: { x: -172, y: -6, h: 171, s: "phone", z: 2, u: 0.84, f: 1.16 } }),
  holdPhone: mk({ lean: 2, sh: 2, head: 6, hx: 6, R: { x: -52, y: 226, h: 166, s: "phone", u: 0.92, f: 0.95 }, hip: 12 }),
  cheer: mk({ lean: -4, sh: 26, hip: 0, crouch: -2, head: -6, feet: [-104, 100], R: { x: -246, y: -262, h: 190, s: "fist", z: 2 }, L: { x: 284, y: -236, h: -196, s: "fist", z: 2 } }),
  reachOut: mk({ lean: 9, hip: 16, sh: 6, head: 2, hx: 12, feet: [-108, 96], R: { ...HANG, x: -186, y: 420 }, L: { x: 418, y: 128, h: 84, s: "open", z: 1, f: 1, fl: true } }),
  hug: mk({ lean: 7, hip: 14, sh: 12, head: 8, hx: 14, R: { x: 104, y: 44, h: 74, s: "chest", z: 2, touch: "arm" }, L: { x: 236, y: 130, h: 64, s: "chest", z: -1, fl: true } }),
  armAround: mk({ lean: 3, hip: 16, tilt: -3, head: 6, hx: 6, sh: 4, R: { x: -104, y: 330, h: 30, s: "pocket", u: 0.92, f: 0.92 }, L: { x: 332, y: 206, h: -76, s: "wrap", z: -1, touch: "hand" } }),
  wipeTears: mk({ lean: 3, sh: 12, head: 8, hx: 4, feet: [-60, 56], R: { x: -76, y: -36, h: 150, s: "fist", z: 2, u: 0.76, f: 1.22, hs: 0.95 }, L: { ...m(HANG), x: 146 } }),
  leanPush: mk({ lean: 23, hip: -26, crouch: 26, sh: 8, head: -14, hx: 6, feet: [-190, 70], R: { x: 238, y: 214, h: 66, s: "grip", z: 1 }, L: { x: 292, y: 196, h: 66, s: "grip", z: -1, fl: true } }),
  typing: mk({ lean: 4, sh: 4, head: 6, hx: 8, R: { x: -66, y: 316, h: 22, s: "type", u: 0.88, f: 0.84 }, L: { x: 66, y: 316, h: -22, s: "type", u: 0.88, f: 0.84 } }),
  pressKey: mk({ lean: 7, sh: 8, head: 8, hx: 12, tilt: 4, R: { x: -8, y: 318, h: 16, s: "point", f: 0.92 }, L: { x: 104, y: 330, h: -20, s: "flat", f: 0.9 } }),
  shrug: mk({ sh: 30, head: 9, hip: 4, R: { x: -236, y: 150, h: -128, s: "open", u: 0.95, f: 0.95 }, L: { x: 252, y: 176, h: 118, s: "open", u: 0.95, f: 0.95 } }),
  thumbToSelf: mk({ lean: -4, sh: 6, hip: 16, tilt: 3, head: -5, R: { x: -84, y: 236, h: 78, s: "thumb", u: 0.95, f: 0.98 } }),
  holdHand: mk({ hip: 14, lean: 2, L: { x: 250, y: 404, h: 22, s: "grip" } }),
  bed: mk({ lean: -10, sh: -4, hip: 0, head: 8, hx: 6, R: { x: -142, y: 366, h: 34, s: "flat", u: 0.88, f: 0.84 }, L: { x: 134, y: 362, h: -40, s: "flat", u: 0.88, f: 0.84 } }),
} satisfies Record<string, Pose>;
export type PoseName = keyof typeof POSES;
// in bed the blanket hides everything below the stomach: idle arms rest on it, and gestures aim up at whoever stands beside the bed
const REST: Record<"R" | "L", Arm> = { R: { x: -58, y: 246, h: 80, s: "flat", u: 0.86, f: 0.88 }, L: { x: 44, y: 254, h: -78, s: "flat", u: 0.78, f: 0.86 } };
const BED: Partial<Record<PoseName, Partial<Pose>>> = {
  bed: REST,
  pointAt: { lean: -4, head: 4, hx: 10, sh: 8, tilt: -3, R: REST.R, L: { x: 212, y: 26, h: 116, s: "point", z: 1, u: 0.56, f: 0.6, hs: 1.45, fl: true } },
  reachOut: { lean: 2, head: 4, hx: 10, sh: 6, R: REST.R, L: { x: 262, y: 92, h: 104, s: "open", z: 1, u: 0.9, f: 0.9, fl: true } },
};

// ---------- builds and clothes ----------
type Build = { sw: number; cw: number; ww: number; hw: number; sp: number; leg: P; arm: P; k: number; nw: number };
export const BUILD: Record<Who, Build> = {
  ME: { sw: 126, cw: 110, ww: 100, hw: 104, sp: 372, leg: [250, 228], arm: [194, 180], k: 1, nw: 32 },
  IVY: { sw: 104, cw: 90, ww: 78, hw: 88, sp: 334, leg: [240, 216], arm: [176, 164], k: 0.84, nw: 25 },
  HALE: { sw: 150, cw: 140, ww: 142, hw: 134, sp: 394, leg: [258, 238], arm: [204, 188], k: 1.14, nw: 45 },
  BRETT: { sw: 152, cw: 132, ww: 112, hw: 112, sp: 400, leg: [274, 250], arm: [208, 192], k: 1.12, nw: 42 },
  NURSE: { sw: 138, cw: 122, ww: 112, hw: 112, sp: 388, leg: [262, 240], arm: [202, 186], k: 1.08, nw: 37 },
  NOAH: { sw: 122, cw: 106, ww: 96, hw: 100, sp: 370, leg: [252, 230], arm: [194, 180], k: 0.98, nw: 31 },
  NORA: { sw: 106, cw: 92, ww: 80, hw: 90, sp: 336, leg: [240, 216], arm: [176, 164], k: 0.85, nw: 25 },
  COLE: { sw: 150, cw: 130, ww: 112, hw: 112, sp: 398, leg: [272, 248], arm: [207, 191], k: 1.1, nw: 41 },
  DOCTOR: { sw: 112, cw: 98, ww: 90, hw: 98, sp: 346, leg: [244, 220], arm: [182, 170], k: 0.92, nw: 27 },
  MILO: { sw: 122, cw: 106, ww: 98, hw: 102, sp: 366, leg: [246, 224], arm: [190, 178], k: 0.98, nw: 31 },
  LNORA: { sw: 102, cw: 89, ww: 76, hw: 88, sp: 330, leg: [236, 212], arm: [174, 162], k: 0.83, nw: 25 },
  TANNER: { sw: 142, cw: 122, ww: 106, hw: 108, sp: 394, leg: [274, 250], arm: [206, 190], k: 1.06, nw: 37 },
  REED: { sw: 126, cw: 110, ww: 100, hw: 104, sp: 372, leg: [250, 228], arm: [194, 180], k: 1, nw: 32 },
  JACE: { sw: 126, cw: 110, ww: 100, hw: 104, sp: 372, leg: [250, 228], arm: [194, 180], k: 1, nw: 32 },
  ZOE: { sw: 102, cw: 89, ww: 76, hw: 88, sp: 330, leg: [236, 212], arm: [174, 162], k: 0.83, nw: 25 },
  SAM: { sw: 122, cw: 106, ww: 98, hw: 102, sp: 366, leg: [246, 224], arm: [190, 178], k: 0.98, nw: 31 },
  THEO: { sw: 122, cw: 106, ww: 98, hw: 102, sp: 366, leg: [246, 224], arm: [190, 178], k: 0.98, nw: 31 },
  COLT: { sw: 142, cw: 122, ww: 106, hw: 108, sp: 394, leg: [274, 250], arm: [206, 190], k: 1.06, nw: 37 },
  MIA: { sw: 106, cw: 92, ww: 80, hw: 90, sp: 336, leg: [240, 216], arm: [176, 164], k: 0.85, nw: 25 },
  MAYA: { sw: 106, cw: 92, ww: 80, hw: 90, sp: 336, leg: [240, 216], arm: [176, 164], k: 0.85, nw: 25 },
  FINN: { sw: 122, cw: 106, ww: 98, hw: 102, sp: 366, leg: [246, 224], arm: [190, 178], k: 0.98, nw: 31 },
  DEAN: { sw: 142, cw: 122, ww: 106, hw: 108, sp: 394, leg: [274, 250], arm: [206, 190], k: 1.06, nw: 37 },
  LIA: { sw: 104, cw: 90, ww: 78, hw: 88, sp: 334, leg: [240, 216], arm: [176, 164], k: 0.84, nw: 25 },
  GWEN: { sw: 112, cw: 98, ww: 90, hw: 98, sp: 346, leg: [244, 220], arm: [182, 170], k: 0.92, nw: 27 },
  CARLA: { sw: 112, cw: 98, ww: 90, hw: 98, sp: 346, leg: [244, 220], arm: [182, 170], k: 0.92, nw: 27 },
  KIT: { sw: 126, cw: 110, ww: 100, hw: 104, sp: 372, leg: [250, 228], arm: [194, 180], k: 1, nw: 32 },
  ELI: { sw: 126, cw: 110, ww: 100, hw: 104, sp: 372, leg: [250, 228], arm: [194, 180], k: 1, nw: 32 },
  VERA: { sw: 112, cw: 98, ww: 90, hw: 98, sp: 346, leg: [244, 220], arm: [182, 170], k: 0.92, nw: 27 },
  JUNE: { sw: 106, cw: 92, ww: 80, hw: 90, sp: 336, leg: [240, 216], arm: [176, 164], k: 0.85, nw: 25 },
};
type Fit = { kind: "dress" | "hoodie" | "varsity" | "jacket" | "cardigan" | "gown" | "scrubs" | "tee"; top: string; sleeve: string; rib: string; under: string; pants: string; shoe: string; sole: string; short?: boolean; glove?: string; letter?: string; apron?: string; stripes?: string; flowers?: string; emblem?: string; belt?: string; chain?: string; cut?: number }; // cut: short sleeves shortened to this part (0.4 = a muscle shirt)
//
export const FIT: Record<Who, Fit> = {
  ME: { kind: "hoodie", top: "#2C4273", sleeve: "#2C4273", rib: "#243762", under: "#2C4273", pants: "#2A3350", shoe: "#ECEEF4", sole: "#FFFFFF" },
  IVY: { kind: "jacket", top: "#7A55B8", sleeve: "#7A55B8", rib: "#66459E", under: "#F6C6D0", pants: "#34456E", shoe: "#F4DCE2", sole: "#FFFFFF" },
  HALE: { kind: "gown", top: "#A9CBE3", sleeve: "#A9CBE3", rib: "#A9CBE3", under: "#A9CBE3", pants: "#A9CBE3", shoe: "#8E9BB0", sole: "#7D8AA0", short: true },
  BRETT: { kind: "varsity", top: "#C22F3B", sleeve: "#F1EADF", rib: "#B02833", under: "#F4F3F6", pants: "#4C6390", shoe: "#D8404A", sole: "#FFFFFF" },
  NURSE: { kind: "scrubs", top: "#4A79C4", sleeve: "#4A79C4", rib: "#3E69AE", under: "#4A79C4", pants: "#446FB6", shoe: "#EDF0F5", sole: "#FFFFFF", short: true },
  NOAH: { kind: "hoodie", top: "#E0812B", sleeve: "#E0812B", rib: "#B9611A", under: "#E0812B", pants: "#39465E", shoe: "#F2EEE4", sole: "#FFFFFF" },
  NORA: { kind: "jacket", top: "#F0708F", sleeve: "#F0708F", rib: "#CF5475", under: "#FFF3E0", pants: "#3F5C8C", shoe: "#FFFFFF", sole: "#FFFFFF" },
  COLE: { kind: "varsity", top: "#1E5BB8", sleeve: "#F3EFE6", rib: "#174890", under: "#2A2D3A", pants: "#2F3648", shoe: "#F2F2F6", sole: "#FFFFFF", letter: "M24 -13Q17 -32 0 -32Q-26 -32 -26 0Q-26 33 0 33Q18 33 25 13L10 6Q7 16 0 16Q-9 16 -9 0Q-9 -15 0 -15Q6 -15 9 -7Z" },
  DOCTOR: { kind: "scrubs", top: "#2E9C96", sleeve: "#2E9C96", rib: "#268681", under: "#2E9C96", pants: "#2A8F8A", shoe: "#EDF0F5", sole: "#FFFFFF", short: true, glove: "#B9D8F2" },
  MILO: { kind: "hoodie", top: "#E39A2B", sleeve: "#E39A2B", rib: "#C27E1C", under: "#E39A2B", pants: "#3B4A6B", shoe: "#D9483B", sole: "#FFFFFF" },
  LNORA: { kind: "jacket", top: "#2F8C86", sleeve: "#2F8C86", rib: "#24736E", under: "#FBF3E4", pants: "#3A3550", shoe: "#FFFFFF", sole: "#E8E4F0" },
  TANNER: { kind: "cardigan", top: "#2B3A78", sleeve: "#2B3A78", rib: "#22306A", under: "#F7F5FA", pants: "#D8C6A4", shoe: "#5A3826", sole: "#2E2230" },
  REED: { kind: "hoodie", top: "#2F6BFF", sleeve: "#2F6BFF", rib: "#2456D6", under: "#2F6BFF", pants: "#33353F", shoe: "#F2F2F2", sole: "#FFFFFF" },
  JACE: { kind: "hoodie", top: "#F0202E", sleeve: "#F0202E", rib: "#C41622", under: "#F0202E", pants: "#33353F", shoe: "#F2F2F2", sole: "#FFFFFF" },
  ZOE: { kind: "jacket", top: "#8C8C96", sleeve: "#8C8C96", rib: "#74747E", under: "#FFFFFF", pants: "#3A3B45", shoe: "#FFFFFF", sole: "#E8E4F0" },
  SAM: { kind: "hoodie", top: "#5B6070", sleeve: "#5B6070", rib: "#474C5A", under: "#5B6070", pants: "#2B2E38", shoe: "#ECECF0", sole: "#FFFFFF" },
  COLT: { kind: "jacket", top: "#22222C", sleeve: "#22222C", rib: "#15151C", under: "#F4F4F8", pants: "#1C1C26", shoe: "#F2F2F6", sole: "#FFFFFF" },
  MIA: { kind: "jacket", top: "#E9E7EE", sleeve: "#E9E7EE", rib: "#C9C6D2", under: "#4A4656", pants: "#4B4F5E", shoe: "#FFFFFF", sole: "#FFFFFF" },
  FINN: { kind: "hoodie", top: "#FF7A10", sleeve: "#FF7A10", rib: "#D95F05", under: "#FF7A10", pants: "#33353F", shoe: "#F2F2F2", sole: "#FFFFFF" },
  DEAN: { kind: "varsity", top: "#3A3B45", sleeve: "#F1F1F4", rib: "#24252D", under: "#F4F4F8", pants: "#5A5D6A", shoe: "#F2F2F6", sole: "#FFFFFF", letter: "M-22 -32H2Q26 -30 26 0Q26 31 2 33H-22ZM-8 -18V19H0Q11 17 11 0Q11 -17 0 -18Z" },
  LIA: { kind: "jacket", top: "#E4E4EA", sleeve: "#E4E4EA", rib: "#C4C4CE", under: "#6A6A78", pants: "#4A4C58", shoe: "#FFFFFF", sole: "#E8E4F0" },
  GWEN: { kind: "cardigan", top: "#85858F", sleeve: "#85858F", rib: "#6E6E78", under: "#F2F2F6", pants: "#3A3B45", shoe: "#2A2A32", sole: "#1A1A20" },
  KIT: { kind: "hoodie", top: "#2A3A66", sleeve: "#2A3A66", rib: "#1E2C52", under: "#2A3A66", pants: "#1C2340", shoe: "#D8DEF0", sole: "#FFFFFF" },
  VERA: { kind: "cardigan", top: "#E8ECF6", sleeve: "#E8ECF6", rib: "#C9D2EA", under: "#232B45", pants: "#232B45", shoe: "#141A2E", sole: "#0E1222" },
  JUNE: { kind: "jacket", top: "#7F93C4", sleeve: "#7F93C4", rib: "#6478AA", under: "#F2F4FA", pants: "#2B3458", shoe: "#FFFFFF", sole: "#FFFFFF" },
  MAYA: { kind: "jacket", top: "#FFC52E", sleeve: "#FFC52E", rib: "#DDA51A", under: "#FFFFFF", pants: "#3A5C94", shoe: "#FFFFFF", sole: "#FFFFFF" },
  THEO: { kind: "hoodie", top: "#1F7FA8", sleeve: "#1F7FA8", rib: "#17627F", under: "#1F7FA8", pants: "#39404E", shoe: "#E8E2D2", sole: "#FFFFFF" },
  ELI: { kind: "hoodie", top: "#2FA866", sleeve: "#2FA866", rib: "#23864F", under: "#2FA866", pants: "#2F3A56", shoe: "#FFFFFF", sole: "#FFFFFF" },
  CARLA: { kind: "cardigan", top: "#C2185B", sleeve: "#C2185B", rib: "#96124A", under: "#FFE9C9", pants: "#2A1A2E", shoe: "#2A1A2E", sole: "#FFFFFF" },
};
export const PROM: Partial<Record<Who, Fit>> = { REED: { kind: "cardigan", top: "#23232E", sleeve: "#23232E", rib: "#15151C", under: "#2F6BFF", pants: "#1E1E28", shoe: "#15151C", sole: "#0E0E14" }, JACE: { kind: "cardigan", top: "#23232E", sleeve: "#23232E", rib: "#15151C", under: "#F0202E", pants: "#1E1E28", shoe: "#15151C", sole: "#0E0E14" }, ZOE: { kind: "dress", top: "#F4F4F8", sleeve: "#F4F4F8", rib: "#F4F4F8", under: "#F4F4F8", pants: "#F4F4F8", shoe: "#E9EDF8", sole: "#C9D2EA", short: true }, LNORA: { kind: "dress", top: "#3F6FE0", sleeve: "#3F6FE0", rib: "#3F6FE0", under: "#3F6FE0", pants: "#3F6FE0", shoe: "#E9EDF8", sole: "#C9D2EA", short: true }, TANNER: { ...FIT.TANNER, top: "#8E1F3A", sleeve: "#8E1F3A", rib: "#7A1830", pants: "#1E1B2C" } }; // outfit="prom"
const CARDI: Fit = { kind: "cardigan", top: "#2F6249", sleeve: "#2F6249", rib: "#25503C", under: "#E9E6F0", pants: "#5D5148", shoe: "#5A3826", sole: "#2E2230" };

// ---------- motion ----------
// how far along a pose change is, `s` seconds after it started: a small move the wrong way, a fast start, an overshoot, a settle
const arrive = (s: number, delay: number, dur: number) => { const q = (s - delay) / dur; if (q <= 0) return 0; if (q < 0.2) return -0.07 * Math.sin((Math.PI * q) / 0.2); const w = (q - 0.2) * 1.5, v = (w * w) / (w + 0.1); return 1 - Math.exp(-4.6 * v) * Math.cos(5 * v); };
// Fight and gesture timing, for poses with `move` (research/best-fighter-study-2026-12-31.md): [start, length] in seconds per body part, so the parts arrive one after another, then hold.
// punch: heel, hip, chest, fist, speeding up until the fist lands PUNCH_LANDS s after the key. hit: put the key on the contact; head, chest, arms, feet last. snap: a gesture that is there in 5 pictures.
export type Move = "punch" | "kick" | "hit" | "snap";
export const PUNCH_LANDS = 0.2;
type BodyPart = "feet" | "hip" | "body" | "head" | "arm";
const MOVES: Record<Move, Record<BodyPart, P> & { ease: (q: number) => number; wrist: number }> = {
  punch: { feet: [0, 0.1], hip: [0.02, 0.12], body: [0.05, 0.13], head: [0.06, 0.14], arm: [0.08, PUNCH_LANDS - 0.08], ease: (q) => q * q * (1.6 - 0.6 * q), wrist: 10 },
  kick: { head: [0, 0.11], body: [0, 0.13], arm: [0.02, 0.15], hip: [0.05, 0.11], feet: [0.08, PUNCH_LANDS - 0.08], ease: (q) => q * q * (1.6 - 0.6 * q), wrist: 30 }, // the head leaves first, the foot arrives last
  hit: { head: [0, 0.1], body: [0.033, 0.2], arm: [0.1, 0.3], hip: [0.12, 0.3], feet: [0.2, 0.3], ease: (q) => 1 + 2.2 * (q - 1) ** 3 + 1.2 * (q - 1) ** 2, wrist: 35 },
  snap: { hip: [0, 0.16], body: [0.02, 0.17], arm: [0.03, 0.19], head: [0.05, 0.18], feet: [0, 0.18], ease: (q) => (q <= 0 ? 0 : q < 0.3 ? -0.08 * Math.sin((Math.PI * q) / 0.3) : 1 + 2.2 * ((q - 1) / 0.7) ** 3 + 1.2 * ((q - 1) / 0.7) ** 2), wrist: 35 },
};
const wave = (keys: P[], p: number) => { p -= Math.floor(p); let i = 0; while (i < keys.length - 2 && p > keys[i + 1][0]) i++; // smooth looped curve through [phase, value] keys, first and last equal
  const n = keys.length - 1, g = (j: number): P => (j < 0 ? [keys[n + j][0] - 1, keys[n + j][1]] : j > n ? [keys[j - n][0] + 1, keys[j - n][1]] : keys[j]), a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2), h = c[0] - b[0], k = (p - b[0]) / h;
  const m0 = ((c[1] - a[1]) / (c[0] - a[0])) * h, m1 = ((d[1] - b[1]) / (d[0] - b[0])) * h; return (2 * k ** 3 - 3 * k * k + 1) * b[1] + (k ** 3 - 2 * k * k + k) * m0 + (-2 * k ** 3 + 3 * k * k) * c[1] + (k ** 3 - k * k) * m1; };
const RUN = { x: [[0, 128], [0.17, 0], [0.36, -168], [0.5, -205], [0.64, -84], [0.8, 92], [0.92, 158], [1, 128]] as P[], y: [[0, 0], [0.17, 0], [0.36, 8], [0.5, 128], [0.64, 172], [0.8, 128], [0.92, 40], [1, 0]] as P[], r: [[0, -14], [0.12, 0], [0.24, 6], [0.36, 42], [0.5, 82], [0.64, 62], [0.8, 14], [0.92, -16], [1, -14]] as P[] };
const WALK = { x: [[0, 104], [0.3, 0], [0.6, -112], [0.74, -70], [0.88, 60], [1, 104]] as P[], y: [[0, 0], [0.3, 0], [0.6, 6], [0.74, 46], [0.88, 24], [1, 0]] as P[], r: [[0, -16], [0.12, 0], [0.4, 2], [0.6, 34], [0.74, 38], [0.88, -6], [1, -16]] as P[] };

type ArmJ = { S: P; E: P; W: P; h: number; s: HandShape; z: number; hs: number; fl: boolean; touch?: "hand" | "arm"; bend: number; side: 1 | -1 };
type LegJ = { H: P; K: P; A: P; r: number; dx: number; lift: number };
type Skel = { bed: boolean; pocket: boolean;  P: P; N: P; tp: number; tc: number; head: number; f: number; R: ArmJ; L: ArmJ; lr: LegJ; ll: LegJ; B: Build; c: (x: number, y: number) => P; p: (x: number, y: number) => P };
type Opt = { who: Who; pose: Keyed<PoseName | Partial<Pose>>; face: number; walk: number; run: number; seed: number; bed: boolean; hood: boolean };
const full = (p: PoseName | Partial<Pose>, bed = false): Pose => { const q: Pose = typeof p === "string" ? { ...POSES[p], ...(bed ? BED[p] : {}) } : { ...B0, ...p };
  return bed ? { ...q, R: q.R.y > 300 ? REST.R : q.R, L: q.L.y > 300 ? REST.L : q.L } : q; };
const ik = (A: P, B: P, l1: number, l2: number): number => { const d = clamp(dist(A, B), Math.abs(l1 - l2) + 1, l1 + l2 - 1); return Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)) / rad; };
const angleTo = (A: P, B: P) => Math.atan2(B[0] - A[0], B[1] - A[1]) / rad;

const thick = (B: Build) => Math.sqrt(B.k) * lerp(1, B.hw / 104, 0.5); // leg width
const CALM = 0.4; // how much every joint drifts by itself (was 1: "every joint is going all over the place", user 2027-01-02). Breathing, blinking and acting keep him alive
const solve = (t: number, o: Opt): Skel => {
  const B = BUILD[o.who], f = Math.abs(o.face), K = keyed<PoseName | Partial<Pose>>(t, o.pose), a = full(K.a, o.bed), b = full(K.b, o.bed), first = K.k === 1 && K.since > 1e8, at = (delay: number, dur = 0.5) => (first || K.a === K.b ? 1 : arrive(K.since, delay, dur));
  const mv = first || K.a === K.b || !b.move ? null : MOVES[b.move], by = (part: BodyPart, old: number) => (mv ? mv.ease(clamp((K.since - mv[part][0]) / mv[part][1])) : old);
  const kb = by("body", at(0, 0.46)), kh = by("head", at(0.07, 0.5)), kp = by("hip", kb), kf = by("feet", kb), q = (g: (p: Pose) => number, k = kb) => lerp(g(a), g(b), k), ph = t * (o.run ? o.run * 1.45 : o.walk * 0.95) + o.seed * 0.13, gait = o.run ? 1 : o.walk ? 0.45 : 0, G = o.run ? RUN : WALK;
  const br = Math.sin(t * 1.9 + o.seed * 2.1) + 0.35 * Math.sin(t * 0.83 + o.seed), n = (r: number, i: number) => CALM * noise(t * r + i * 3.1, o.seed + i);
  const bob = o.run ? 30 + 24 * Math.cos(4 * Math.PI * (ph - 0.13)) : o.walk ? 4 + 6 * Math.cos(4 * Math.PI * (ph - 0.03)) : 0, tw = gait * Math.cos(2 * Math.PI * ph); // tw = 1 when the R foot is forward
  const lean = q((p) => p.lean) + (o.run ? 10 * f + 3 : o.walk ? 2 : 0) + n(0.4, 1) * 0.7, crouch = q((p) => p.crouch, kp) + bob, legs = B.leg[0] + B.leg[1];
  const Pv: P = o.bed ? [0, 0] : [q((p) => p.hip, kp) * (gait ? 0.2 : 1) + n(0.33, 2) * 7 + (gait ? (1 - f) * 12 * Math.sin(2 * Math.PI * ph) : 0), -58 - legs + 3 + crouch];
  const tp = lean * 0.35 + (gait ? (1 - f) * 4 * Math.sin(2 * Math.PI * ph) : 0), tc = lean + br * 0.35, sc = B.sp / 372, M = add(Pv, rot([0, -B.sp * 0.42], tp)), N0 = add(M, rot([0, -B.sp * 0.58 - br * 2.2], tc)), N: P = add(N0, rot([q((p) => p.hx, kh) + f * 8, 0], tc));
  const c = (x: number, y: number) => add(N0, rot([x, y], tc)), p = (x: number, y: number) => add(Pv, rot([x, y], tp));
  const tilt = q((x) => x.tilt) + n(0.27, 3) * 0.8 - (1 - f) * tw * 3, up = q((x) => x.sh) * 0.9 + br * 2.6, shoulder = (s: 1 | -1): P => rot([s * (B.sw - 20) * (s < 0 ? 1 - 0.1 * f : 1 - 0.3 * f) - s * tw * 20 * f + 5 * f, 80 * sc - up], tilt);
  const arm = (s: 1 | -1): ArmJ => {
    const S = shoulder(s), elbow = (th: number, i: number, l1: number, b?: number) => { const pick = (e: number) => add(S, dir(e), l1); return [th + i, th - i].sort((g, h) => s * 0.6 * (pick(h)[0] - pick(g)[0]) + pick(h)[1] - pick(g)[1])[b === -1 ? 1 : 0]; }; // the lower, outer one
    const sol = (A0: Arm, m?: Move) => { const A = o.hood && A0.s === "pocket" ? { ...A0, x: s * 50, y: 340, h: -s * 40 } : A0.s === "pocket" ? { ...A0, x: s * B.hw * 0.72 } : A0; /* a hoodie has one pocket in front */ const l1 = B.arm[0] * (A.u ?? 1), l2 = B.arm[1] * (A.f ?? 1), W: P = [A.x * (Math.abs(A.x) > 60 && A.s !== "pocket" ? B.sw / 126 : 1) * (1 - 0.1 * f) + 20 * f, A.y * sc], th = angleTo(S, W), i = ik(S, W, l1, l2), x = elbow(th, i, l1, A.b), E = add(S, dir(x), l1), a1 = wrap(x, s * 50), a2 = angleTo(E, W);
      return { a1, r: wrap(a2 - a1, -s * 78), h: m ? clamp(wrap(A.h - a2, 0), -MOVES[m].wrist, MOVES[m].wrist) : wrap(A.h - a2, 0), W, l1, l2, hs: A.hs ?? 1, w: A.w ?? 0 }; };
    const A = s < 0 ? a.R : a.L, C = s < 0 ? b.R : b.L, g = sol(A, a.move), h = sol(C, b.move), d0 = s < 0 ? 0.03 : 0.07, k1 = by("arm", at(d0, 0.56)), k2 = by("arm", at(d0 + 0.05, 0.6)), k3 = by("arm", at(d0 + 0.1, 0.62)), w = lerp(g.w, h.w, clamp(k1)) * gait, sw = s * tw; // the arm swings against its leg
    const free = o.run ? { a1: lerp(s * (30 - s * tw * 8), 4 + sw * 50, f), r: lerp(-s * (84 + s * tw * 62), 88 + sw * 16, f), h: 6 } : { a1: lerp(s * 9, 3 + sw * 46, f), r: lerp(-s * 10, 16 + sw * 26, f), h: 4 };
    // a move takes the wrist along a straight line and lets the elbow follow (blending the joint angles makes the fist loop); the wrist is straight by halfway
    const line = mv && !w ? ((): { a1: number; r: number; h: number } => { const l1 = lerp(g.l1, h.l1, k1), l2 = lerp(g.l2, h.l2, k1), V = mid(g.W, h.W, k1), u = elbow(angleTo(S, V), ik(S, V, l1, l2), l1, (k1 > 0.5 ? C : A).b), E0 = add(S, dir(u), l1);
      return { a1: u, r: wrap(angleTo(E0, V) - u, 0), h: lerp(g.h, h.h, clamp(k1 * 2)) }; })() : null;
    const a1 = lerp(line ? line.a1 : lerp(g.a1, h.a1, k1), free.a1, Math.min(1, w * (o.run ? 1 : 2.2))) + n(0.5, 5 + s) * 1.3 + br * s * 0.5, r = lerp(line ? line.r : lerp(g.r, h.r, k2), free.r, Math.min(1, w * (o.run ? 1 : 2.2))) + n(0.62, 9 + s) * 1.8, hh = (line ? line.h : lerp(g.h, h.h, k3)) + n(0.8, 13 + s) * 2.5;
    const thru = line ? 0 : g.r * h.r < 0 && !w ? clamp((Math.abs(g.r - h.r) - 80) / 60) * Math.sin(Math.PI * clamp(k2)) : 0; // swinging from inward to outward it passes toward the camera, not down over the hips
    const now = k1 > 0.45 ? C : A, E = add(S, dir(a1), lerp(g.l1, h.l1, k1)), W = add(E, dir(a1 + r), lerp(g.l2, h.l2, k2) * (o.run && w ? 0.9 : 1) * (1 - 0.88 * thru)), shp = now.s === "relaxed" && o.run ? "fist" : now.s;
    const glove = shp === "glove", hw = glove ? clamp(hh, -6, 6) : hh; // a laced boxing glove has no wrist: always in line with the forearm
    const press = shp === "type" || now.s === "point" && now.y > 300 ? Math.max(0, noise(t * 7 + s * 40, o.seed)) * 9 : 0;
    return { S: c(...S), E: c(...E), W: add(c(...W), [0, press]), h: a1 + r + hw - tc, s: shp, z: now.z ?? (s > 0 && now.w ? (gait && f > 0.4 ? -1 : 1) : 1), hs: glove ? clamp(lerp(g.hs, h.hs, k2), 1, 1.12) : lerp(g.hs, h.hs, k2), fl: !!now.fl, touch: now.touch, bend: r, side: s };
  };
  const leg = (s: 1 | -1): LegJ => {
    const H = p(s * (B.hw * 0.96 - 54 * thick(B)) * (1 - 0.32 * f) - (s * tw * 12 * f), 8), pf = ph + (s < 0 ? 0 : 0.5), sn = s < 0 ? 0 : 1, depth = (s < 0 ? 6 : -10) * f, st = [q((x) => x.feet[0], kf), q((x) => x.feet[1], kf)][sn] * (B.hw / 104) * (1 - 0.12 * f);
    const gx = gait ? wave(G.x, pf) : 0, gy = gait ? wave(G.y, pf) : 0, sz = legs / 478, step = mv && !gait ? Math.sin(Math.PI * clamp(kf)) * Math.min(34, Math.abs(b.feet[sn] - a.feet[sn]) * 0.4) : 0, heel = gait ? 0 : q((x) => x.heel?.[sn] ?? 0, kf), up = gait ? 0 : q((x) => x.lift?.[sn] ?? 0, kf), X = gait ? lerp(s * 46, gx * sz + 10, f) : st + heel * 0.35, Y = -58 + depth - heel * 1.1 - step - up - (gait ? gy * sz + (1 - f) * -gx * 0.16 : 0);
    const l1 = B.leg[0], l2 = B.leg[1], A: P = [X, Y], th = angleTo(H, A), i = ik(H, A, l1, l2), pick = (e: number) => add(H, dir(e), l1), fwd = gait || f > 0.45 ? 1 : s, x = [th + i, th - i].sort((g, h) => fwd * (pick(h)[0] - pick(g)[0]))[0], front = gait ? 1 - f : 0, kn = pick(x);
    const K2: P = up > 60 ? kn : front > 0.5 ? add(mid(H, A, 0.52), [s * 8, -gy * 0.1]) : o.run ? kn : o.walk ? mid(mid(H, A, l1 / (l1 + l2)), kn, 0.7) : mid(mid(H, A, l1 / (l1 + l2)), kn, 0.3 + 0.35 * f); // seen from the front a knee bends toward us
    return { H, K: K2, A: gait || dist(H, A) < l1 + l2 ? A : add(H, dir(th), l1 + l2 - 1), r: gait ? wave(G.r, pf) * f : heel - clamp(up / 200) * 0.75 * angleTo(K2, A), dx: gait ? lerp(s * 0.2, 1, f) : lerp(s * 0.42, s < 0 ? 0.92 : 0.98, clamp(f * 1.15)), lift: gy + up };
  };
  return { bed: o.bed, pocket: o.hood && full(K.b).R.s === "pocket", P: Pv, N, tp, tc, head: q((x) => x.head, kh) + lean * 0.35 + n(0.45, 20) * 1.4 + tw * 1.5, f, R: arm(-1), L: arm(1), lr: leg(-1), ll: leg(1), B, c, p };
};

// ---------- drawing: limbs ----------
const top = (A: P, B: P, k: number, r: number) => seg(A, mid(A, B, k), [[0, r, r], [1, r, r]], r, 0).d;
type Geo = { up: ReturnType<typeof seg>; lo: ReturnType<typeof seg>; line: string; edge: string; seam: string };
const armGeo = (j: ArmJ, k: number, puff: number): Geo => {
  // puff 0 = bare arm, 1 = sleeve. "out" = the elbow side
  const z = lerp(1, j.hs, 0.75), o = Math.sign(j.bend) * -1 || 1, fx = clamp(Math.abs(j.bend) / 110), w = (a: number, b: number) => lerp(a, b, puff) * k, sd = (out: number, inn: number): P => (o > 0 ? [out, inn] : [inn, out]);
  const up = seg(j.S, j.E, [[0, ...sd(w(33, 40), w(33, 40))], [0.3, ...sd(w(36, 43), w(35, 40))], [0.68, ...sd(w(31, 39), w(32, 37))], [1, ...sd(w(26, 36), w(25, 31))]], w(29, 38), w(25, lerp(33, 25, fx)));
  const lo = seg(j.E, j.W, [[0, ...sd(w(26, 36), w(22, 27))], [0.22, ...sd(w(30, 37.5), w(29, 34 - fx * 3))], [0.6, ...sd(w(25, 34) * lerp(1, z, 0.6), w(24, 34) * lerp(1, z, 0.6))], [0.9, ...sd(w(16, 30) * z, w(15.5, 30) * z)], [1, ...sd(w(15, 24) * z, w(15, 24) * z)]], w(26, lerp(34, 29, fx)), puff ? 5 : 0);
  const top_ = up.start, outer = j.side > 0 ? up.R : up.L, inner = j.side > 0 ? up.L : up.R, cap = [top_[1], j.side > 0 ? top_[0] : top_[2]];
  const line = open([...cap.slice(0, 2), ...outer]) + open([mid(inner[1], inner[2], 0.1), ...inner.slice(2)]) + up.end + lo.d;
  return { up, lo, line, seam: open([top_[1], j.side > 0 ? top_[2] : top_[0], inner[0], mid(inner[1], inner[2], 0.2)]), edge: open(lo.L.slice(1)) + open(lo.R.slice(1)) };
};
const GLOVE = 1.02; // a glove is about 2/3 of a head wide, also on a giant
const ArmV: React.FC<{ j: ArmJ; o: Opt; fit: Fit; lit: Lit; B: Build; skin: string; mirror: number; prop?: React.ReactNode }> = ({ j, fit, lit, B, skin, mirror, prop }) => {
  const g = armGeo(j, B.k, 1), bare = fit.short ? armGeo(j, B.k, 0) : null, bn = Math.abs(j.bend), fx = clamp((bn - 15) / 90), o = Math.sign(j.bend) * -1 || 1, f = folds(), k = B.k, d = dir(angleTo(j.E, j.W)), hand = fit.glove ?? skin;
  const H = <Hand at={j.W} h={j.h} s={j.s === "wrap" ? "none" : j.s} k={k * 0.98 * j.hs * (j.s === "glove" ? GLOVE / Math.max(1, k) : 1)} c={hand} lit={lit} side={(j.side < 0) !== j.fl ? 1 : -1} mirror={mirror} prop={prop} />;
  if (bare) {
    const cut = fit.cut ?? 1, kk = k > 1.2 ? k * 0.88 : k /* no shoulder pads on a big man */, sl = seg(j.S, j.E, [[0, 43 * kk, 43 * kk], [0.4 * cut, 45 * kk, 45 * kk], [0.66 * cut, 47 * kk, 47 * kk], [0.72 * cut, 47 * kk, 47 * kk]], 38 * kk, 0), out = j.side > 0 ? sl.R : sl.L, inn = j.side > 0 ? sl.L : sl.R, u = sl.at, el = bare.up.at(1, 0);
    crease(f, u(0.12, 0.2 * j.side), u(0.62, 0.55 * j.side), 7, 9); crease(f, u(0.3, -0.9), u(0.72, -0.35), -6, 10); crease(f, u(0.5, 0.95), u(0.76, 0.5), 4, 7);
    const m0 = mid(j.S, j.E, 0.72 * cut), ud = dir(angleTo(j.S, j.E)), rim = open([sl.L[3], add(mid(m0, sl.L[3]), ud, -3 * k), add(m0, ud, -5 * k), add(mid(m0, sl.R[3]), ud, -3 * k), sl.R[3]]), hole = shut([sl.L[3], add(mid(m0, sl.L[3], 0.8), ud, 9 * k), add(m0, ud, 15 * k), add(mid(m0, sl.R[3], 0.8), ud, 9 * k), sl.R[3]], [sl.R[3], sl.L[3]]); // hole = the inside of the sleeve seen past the arm
    return <g><path d={hole} fill={tones(fit.sleeve, lit.l).deep} stroke={INK} strokeWidth={7} strokeLinejoin="round" />{H}
      <Cel d={[bare.up.d, bare.lo.d]} c={skin} lit={lit} line={bare.line} sh={11} li={30} rim={4}>{(T) => <g><path d={blade(bare.up.at(0.97, -0.8 * o), add(el, d, 14 * k), 4 * o, 5 + fx * 5)} fill={T.sh} />{cut < 1 && <path d={blade(bare.up.at(0.42, 0.95 * o), bare.up.at(0.86, 0.35 * o), 13 * o, 5) + blade(bare.up.at(0.4, -0.95 * o), bare.up.at(0.72, -0.35 * o), -9 * o, 4) + blade(bare.lo.at(0.1, 0.5 * o), bare.lo.at(0.5, 0.15 * o), 8 * o, 4)} fill={T.deep} />}<path d={bare.edge} fill="none" stroke={T.deep} strokeWidth={fx > 0.15 ? 2.6 : 0} /></g>}</Cel>
      {fit.glove && <Cel d={seg(add(j.W, d, -34 * k), add(j.W, d, 4), [[0, 20 * k, 20 * k], [0.3, 18 * k, 18 * k], [1, 16 * k, 16 * k]], 0, 0).d} c={fit.glove} lit={lit} sh={8} li={20} rim={3} ink={6} />}
      {fit.kind === "gown" && j.side > 0 && <Cel d={seg(add(j.W, d, -24 * k), add(j.W, d, -8), [[0, 18 * k * lerp(1, j.hs, 0.7), 18 * k * lerp(1, j.hs, 0.7)], [1, 17 * k * lerp(1, j.hs, 0.7), 17 * k * lerp(1, j.hs, 0.7)]], 4, 4).d} c="#F4F6FA" lit={lit} sh={7} li={18} rim={2} ink={5}>{() => <path d={blade(add(j.W, d, -16 * k), add(j.W, d, -15 * k + 4), 0, 5)} fill="#5B8FD0" />}</Cel>}
      <Cel d={sl.d} c={fit.sleeve} lit={lit} line={open([sl.start[1], j.side > 0 ? sl.start[0] : sl.start[2], ...out]) + open(inn.slice(1)) + rim} f={f} joint={top(j.S, j.E, 0.3, 56 * k)}>{(T) => <g>{fit.kind === "gown" && <Dots at={(a, b) => u(b * 0.8, a)} n={3} m={5} />}<path d={open([sl.start[1], j.side > 0 ? sl.start[2] : sl.start[0], inn[0], mid(inn[0], inn[1], 0.7)])} fill="none" stroke={T.deep} strokeWidth={3.2} /><path d={rim} transform={`translate(${pt(dir(angleTo(j.S, j.E)).map((x) => x * -9) as P)})`} fill="none" stroke={T.sh} strokeWidth={3} /></g>}</Cel>
    </g>;
  }
  const U = g.up.at, W = g.lo.at, s = j.side, A = (v: number) => v * o; // A(+) = elbow side
  crease(f, U(0.2, -0.95 * s), U(0.5, 0.1 * s), 8 * s, 10); crease(f, U(0.08, -0.5 * s), U(0.34, 0.5 * s), 6 * s, 7, 1.6); // armpit pulls
  crease(f, U(0.99, A(-0.95)), U(0.74, A(0.35)), 5 * o, 9 + 7 * fx); crease(f, W(0.06, A(-0.9)), W(0.02, A(0.55)), -4 * o, 8 + 8 * fx, 2.6); crease(f, W(0.1, A(-1)), W(0.3, A(0.25)), -5 * o, 9 + 6 * fx); // elbow
  crease(f, U(0.66, A(-1)), U(0.56, A(0)), 5 * o, 7, 1.7);
  if (bn < 60) crease(f, U(0.9, A(0.95)), W(0.12, A(0.35)), 5 * o, 7, 1.6);
  crease(f, W(0.72, 0.95), W(0.8, -0.35), 5, 8); crease(f, W(0.84, -0.95), W(0.88, 0.45), -5, 9); crease(f, W(0.6, -0.9), W(0.68, 0), -5, 6, 1.6); crease(f, W(0.95, 0.9), W(0.97, -0.6), 3, 7, 1.7); // cloth stacked on the cuff
  const z = lerp(1, j.hs, 0.75) * k, c0 = add(j.W, d, -9 * z), c1 = add(j.W, d, 17 * z), cuff = seg(c0, c1, [[0, 22 * z, 22 * z], [0.6, 22 * z, 22 * z], [1, 19 * z, 19 * z]], 4, 4), ribs = [-0.7, -0.35, 0, 0.35, 0.7].map((x) => `M${pt(cuff.at(0, x))}L${pt(cuff.at(1, x))}`).join("");
  return <g>{H}
    {j.s !== "pocket" && <Cel d={cuff.d} c={fit.rib} lit={lit} sh={9} li={26} rim={4} ink={6.5}>{(T) => <g><path d={ribs} stroke={T.deep} strokeWidth={1.8} opacity={0.7} />{fit.kind === "varsity" && <path d={`M${pt(cuff.at(0.4, 1.2))}L${pt(cuff.at(0.4, -1.2))}M${pt(cuff.at(0.85, 1.2))}L${pt(cuff.at(0.85, -1.2))}`} stroke="#F4EDE2" strokeWidth={4.5} />}</g>}</Cel>}
    <Cel d={[g.up.d, g.lo.d]} c={fit.sleeve} lit={lit} line={g.line} f={f} joint={top(j.S, j.E, 0.3, 52 * k)}>{(T) => <g><path d={g.seam} fill="none" stroke={fit.kind === "varsity" ? INK : T.deep} strokeWidth={fit.kind === "varsity" ? 5 : 3.4} /><path d={g.edge} fill="none" stroke={T.deep} strokeWidth={bn > 24 ? 3 : 0} /></g>}</Cel>
    {fx > 0.1 && <path d={blade(W(0.03, A(-0.98)), W(0.52, A(-1)), 0, 2.6)} fill={INK} />}
  </g>;
};

// shoe: ankle at 0,0, sole at y 58; dx = how far the toe points sideways
const Shoe: React.FC<{ l: LegJ; fit: Fit; lit: Lit; k: number }> = ({ l, fit, lit, k }) => {
  const g = Math.sign(l.dx) || 1, q = Math.abs(l.dx), x = (n: number) => 22 + n * q, L = { ...lit, dx: lit.dx * g }, lace = fit.kind !== "cardigan" && fit.kind !== "gown" && fit.kind !== "dress", tx = 34 + 66 * q, d1 = 6 * (1 - q);
  const up = shut([[-25, -22], [-27, 6], [-31 - 7 * q, 26], [-30 - 6 * q, 50]], [[-30 - 6 * q, 50], [tx, 50 + d1]], [[tx, 50 + d1], [tx + 1, 34 + d1], [tx - 14, 18 + d1], [x(30), 8], [x(8), -12], [22, -24]]), so = shut([[-34 - 7 * q, 44], [-36 - 7 * q, 55], [-24, 60], [tx - 12, 61 + d1], [tx + 5, 54 + d1], [tx + 5, 43 + d1], [tx - 14, 46 + d1], [0, 46]]);
  const f = folds(); crease(f, [-22, 8], [6, 20], 4, 7, 1.5);
  return <g transform={`translate(${pt(l.A)}) rotate(${F(l.r)}) scale(${g * k} ${k})`}>
    <Cel d={up} c={fit.shoe} lit={L} sh={12} li={34} rim={4} f={f}>{(T) => <g>
      {fit.kind !== "gown" && <path d={open([[tx - 30, 60], [tx - 34, 36 + d1], [tx - 18, 16 + d1]])} fill="none" stroke={T.deep} strokeWidth={2.4} />}
      {lace && [0, 1, 2].map((i) => <path key={i} d={blade([x(4 + i * 11) - 14, -4 + i * 9], [x(12 + i * 12) + 4, -8 + i * 9], -3, 4)} fill="#fff" stroke={T.deep} strokeWidth={1.6} />)}
      {lace && <path d={open([[-30, 34], [-6, 26], [x(6), 44]])} fill="none" stroke={fit.kind === "varsity" ? "#fff" : T.sh} strokeWidth={6} />}</g>}</Cel>
    <Cel d={so} c={fit.sole} lit={L} sh={7} li={22} rim={2} ink={7}>{(T) => <path d={`M-40 53L${F(tx + 6)} ${F(53 + d1)}`} stroke={T.sh} strokeWidth={2.4} />}</Cel>
    {lace && <path d={blade([x(2), -14], [x(20), -26], 4, 3) + blade([x(2), -14], [x(-12), -28], -4, 3)} fill="#fff" stroke={INK} strokeWidth={1.6} />}
  </g>;
};
const LegV: React.FC<{ l: LegJ; s: 1 | -1; fit: Fit; lit: Lit; S: Skel; skin: string }> = ({ l, s, fit, lit, S, skin }) => {
  const B = S.B, k = thick(B), bare = fit.kind === "gown" || fit.kind === "dress", wide = fit.kind === "scrubs" || fit.kind === "cardigan" ? 1.16 : 1, f = folds(), bend = wrap(angleTo(l.K, l.A) - angleTo(l.H, l.K), 0), fx = clamp(Math.abs(bend) / 90), o = Math.sign(bend) * -1 || 1, w = (n: number) => n * k * (n > 46 ? 1 : wide) * (bare ? 0.72 : 1); // wide trousers flare below the thigh
  const hem = mid(l.K, l.A, 0.96), sd = (o0: number, i0: number): P => (s > 0 ? [i0, o0] : [o0, i0]), up = seg(l.H, l.K, [[0, ...sd(w(54), w(66))], [0.16, ...sd(w(54), w(62))], [0.42, ...sd(w(49), w(49))], [0.75, w(41), w(41)], [1, w(37), w(37)]], w(20), w(36)), lo = seg(l.K, hem, [[0, w(37), w(37)], [0.3, w(39), w(38)], [0.7, w(33), w(33)], [0.92, w(bare ? 22 : 34), w(bare ? 22 : 34)], [1, w(bare ? 20 : 33), w(bare ? 20 : 33)]], w(36), 5);
  const out = s > 0 ? up.R : up.L, inn = s > 0 ? up.L : up.R, U = up.at, D = lo.at, A = (v: number) => v * o;
  if (!bare) {
    crease(f, U(0.06, -0.9 * s), U(0.3, 0.2 * s), 9 * s, 12); crease(f, U(0.16, -1 * s), U(0.4, -0.2 * s), 6 * s, 8, 1.6);
    crease(f, U(0.93, A(-1)), U(0.86, A(0.4)), 5 * o, 9 + 8 * fx); crease(f, D(0.06, A(-1)), D(0.14, A(0.5)), -5 * o, 9 + 8 * fx); crease(f, U(0.98, 0.9), D(0.06, 0.1), 4, 6, 1.6);
    crease(f, D(0.66, 1), D(0.76, -0.3), 6, 9); crease(f, D(0.78, -1), D(0.84, 0.5), -6, 10); crease(f, D(0.88, 1), D(0.93, -0.5), 5, 9); crease(f, D(0.5, -0.9), D(0.6, 0.1), -5, 6, 1.5);
  }
  return <g><Shoe l={l} fit={fit} lit={lit} k={Math.sqrt(B.k)} />
    <Cel d={[up.d, lo.d]} c={bare ? skin : fit.pants} lit={lit} f={f} joint={top(l.H, l.K, 0.2, 70 * k * wide)} line={open(out) + open([mid(inn[0], inn[1], s < 0 ? 0.2 : 0.9), ...inn.slice(1)]) + up.end + lo.d} li={56} rim={3.5}>{(T) => <g>
      {!bare && fit.kind !== "scrubs" && <path d={open([U(0, 0.72 * s * -1), U(0.5, 0.74 * -s), U(1, 0.7 * -s), D(0.5, 0.72 * -s), D(1, 0.7 * -s)])} fill="none" stroke={T.deep} strokeWidth={1.8} opacity={0.6} />}
      {!bare && <path d={open([D(0.955, 1.1), D(0.97, 0), D(0.955, -1.1)])} fill="none" stroke={T.deep} strokeWidth={2} />}</g>}</Cel>
  </g>;
};

// ---------- drawing: torso ----------
const Dots: React.FC<{ at: (u: number, v: number) => P; n: number; m: number }> = ({ at, n, m }) => { let a = "", b = ""; // the gown's small print
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const [x, y] = at(((i + (j % 2 ? 0.75 : 0.25)) / n) * 2 - 1, (j + 0.5) / m), s = `M${F(x)} ${F(y - 5)}l4.4 5l-4.4 5l-4.4 -5Z`; if ((i + j) % 3) a += s; else b += s; }
  return <g opacity={0.75}><path d={a} fill="#5F8FC0" /><path d={b} fill="#E9F3FA" /></g>; };
const Torso: React.FC<{ S: Skel; lag: P; fit: Fit; lit: Lit; cast: string; mirror: number; layer: "back" | "body" | "neck"; skin: string; seed: number }> = ({ S, lag, fit, lit, cast, mirror, layer, skin }) => {
  const { c, p, f, B } = S, sl = -B.sw * (1 - 0.1 * f), sr = B.sw * (1 - 0.3 * f), sc = B.sp / 372, cx = 26 * f, nw = B.nw, kd = fit.kind, hood = kd === "hoodie", y0 = hood ? 26 : 0, bend = S.tc - S.tp, squash = clamp(Math.abs(bend) / 14 + 0.25);
  const drop = kd === "gown" || kd === "scrubs" ? 74 : kd === "varsity" || kd === "jacket" ? 8 : 34, flare = kd === "gown" ? 1.12 : kd === "scrubs" ? 1.08 : 1;
  const EL: P[] = [c(sl + 8, 58 * sc), c(-B.cw * (1 - 0.06 * f), 158 * sc), mid(c(-B.ww * 1.02, 262 * sc), p(-B.ww * 1.02, -108 * sc)), p(-B.hw * 1.02 * flare, -28), p(-B.hw * flare, drop - 14)];
  const ER: P[] = [c(sr - 6, 58 * sc), c(B.cw * (1 - 0.2 * f), 158 * sc), mid(c(B.ww * (1 - 0.12 * f), 262 * sc), p(B.ww * (1 - 0.12 * f), -108 * sc)), p(B.hw * (1.02 - 0.12 * f) * flare, -28), p(B.hw * (1 - 0.12 * f) * flare, drop - 14)];
  if (kd === "gown") { const bed = S.bed, a = mid(S.lr.K, S.lr.A, 0.12), b = mid(S.ll.K, S.ll.A, 0.12); // one loose piece down to the knees
    EL.splice(2, 3, p(-B.hw * 1.08, -90), bed ? p(-B.hw * 1.12, 10) : add(p(-B.hw * 1.14, 60), a, 0), bed ? p(-B.hw * 1.12, 90) : add(a, [-70, 0])); ER.splice(2, 3, p(B.hw * 0.98, -90), p(B.hw * 1.04, bed ? 10 : 60), bed ? p(B.hw, 90) : add(b, [70, 0])); }
  if (kd === "dress") { const a = mid(S.lr.K, S.lr.A, 0.2), b = mid(S.ll.K, S.ll.A, 0.2), y = Math.max(a[1], b[1]), sw = lag[0] * 0.8; // fitted waist, wide skirt to under the knee
    EL.splice(3, 2, p(-B.hw * 1.32, 30), [Math.min(a[0], b[0]) - 104 + sw, y]); ER.splice(3, 2, p(B.hw * 1.28, 30), [Math.max(a[0], b[0]) + 104 + sw, y]); }
  const edge = (e: P[], v: number): P => { const q = clamp(v, 0, 1.2) * 4, i = Math.min(3, Math.floor(q)), k = q - i, g = (j: number) => e[clamp(j, 0, 4)], h = (d: 0 | 1) => { const [a, b, cc, d2] = [g(i - 1)[d], g(i)[d], g(i + 1)[d], g(i + 2)[d]]; return 0.5 * (2 * b + (cc - a) * k + (2 * a - 5 * b + 4 * cc - d2) * k * k + (3 * b - a - 3 * cc + d2) * k ** 3); }; return [h(0), h(1)]; };
  const T = (u: number, v: number): P => { const w = u + 0.24 * f * (1 - u * u), a = edge(EL, v), b = edge(ER, v), q = mid(a, b, (w + 1) / 2); return [q[0], q[1] + (1 - u * u) * 10 * v]; };
  const trap = (s: 1 | -1): P[] => [c(s < 0 ? sl + 8 : sr - 6, 58 * sc), c((s < 0 ? sl : sr) * 0.7, 30 * sc), c(s * (nw + 16) + cx * 0.4, Math.max(12, y0)), c(s * (nw + 2) + cx * 0.4, y0)];
  const nk = (depth: number, sharp = false): P[][] => { const a = c(-nw - 2 + cx * 0.4, y0), b = c(nw + 2 + cx * 0.4, y0), m0 = c(cx, depth); return sharp ? [[a, m0], [m0, b]] : [[a, c(-nw * 0.72 + cx * 0.8, depth * 0.72), m0, c(nw * 0.72 + cx * 0.8, depth * 0.72), b]]; };
  const V = [0, 0.25, 0.5, 0.75, 1], hem: P[] = [T(-1, 1), T(-0.4, 1.02), T(0.3, 1.02), T(1, 1)], body = (depth: number, sharp = false) => shut(EL, hem, V.slice().reverse().map((v) => edge(ER, v)), trap(1), ...nk(depth, sharp).map((x) => x.slice().reverse()).reverse(), trap(-1).reverse());
  const pull = (s: 1 | -1) => { const a = s < 0 ? S.R : S.L, A = angleTo(a.S, a.E); return clamp(Math.abs(wrap(A - s * 8, 0)) / 90); };
  const G = (tee = false) => { const g = folds(), pr = pull(-1), pl = pull(1); // folds that answer the pose: armpit pulls grow with a raised arm, waist creases with a bend
    crease(g, T(-0.97, 0.24), T(-0.42 - 0.1 * pr, 0.12 - 0.1 * pr), 7, 9 + 9 * pr); crease(g, T(-0.99, 0.29), T(-0.5, 0.3 - 0.12 * pr), 8, 8 + 8 * pr, 1.8); crease(g, T(0.97, 0.24), T(0.5 + 0.1 * pl, 0.12 - 0.1 * pl), -7, 9 + 9 * pl); crease(g, T(0.99, 0.3), T(0.6, 0.31 - 0.12 * pl), -8, 7 + 8 * pl, 1.8);
    const s = bend > 0 ? 1 : -1; // the side that is squeezed
    crease(g, T(s, 0.56), T(s * 0.3, 0.61), -6 * s, 8 + 9 * squash); crease(g, T(s, 0.66), T(s * 0.42, 0.68), 5 * s, 7 + 8 * squash, 1.8); crease(g, T(-s, 0.62), T(-s * 0.5, 0.55), 6 * s, 9, 1.8); crease(g, T(-s, 0.8), T(-s * 0.35, 0.86), -5 * s, 9);
    crease(g, T(-0.7, 0.98), T(-0.5, 0.8), 5, 9, 1.8); crease(g, T(0.76, 0.98), T(0.55, 0.82), -5, 9, 1.8); if (!tee) crease(g, T(0.2, 0.99), T(0.12, 0.88), 3, 7, 1.5); return g; };
  const glow = (o = 0) => { const s = Math.sign(lit.dx), q = ([[0, 0.12], [0.15, 0.3], [0.3, 0.12], [0.44, -0.12], [0.58, 0.02], [0.74, -0.2], [0.88, -0.04], [1.15, -0.16]] as P[]).map(([v, u]) => T(-s * (u + o), v)); return shut(q, [T(s * 1.2, 1.15), T(s * 1.2, -0.1)]); }; // the lit side of the chest, its edge following the form
  const Cast = ({ t }: { t: Tone }) => <path d={cast} transform={`translate(${F(-lit.dx * 20)} ${F(-lit.dy * 24)})`} fill={t.sh} />; // arms and head throw their shadow on the chest
  const chin = (t: Tone) => <path d={shut([c(-92 + cx, -10), c(-70 + cx, 48), c(cx, 78), c(74 + cx, 46), c(94 + cx, -10)])} transform={`translate(${F(-lit.dx * 14)} 0)`} fill={t.sh} />;
  const neck = <Cel d={shut([add(S.N, rot([-nw * 0.9, -62], S.head)), c(-nw + cx * 0.4, -14), c(-nw - 30, 26), c(-nw * 0.7 + cx, 78), c(cx, 104), c(nw * 0.7 + cx, 78), c(nw + 30, 26), c(nw + cx * 0.4, -14), add(S.N, rot([nw * 0.9, -62], S.head))])} c={skin} lit={lit} sh={12} li={36} rim={4}>{(t) => <g>
    <path d={shut([add(S.N, rot([-60, -60], S.head)), add(S.N, rot([-44, -2], S.head)), add(S.N, rot([lit.dx * -14, 22], S.head)), add(S.N, rot([48, -2], S.head)), add(S.N, rot([60, -60], S.head))])} fill={t.sh} />
    <path d={blade(c(-nw * 0.7 + cx * 0.4, 0), c(-6 + cx, 48), 4, 2) + blade(c(nw * 0.75 + cx * 0.4, 0), c(9 + cx, 48), -4, 2) + blade(c(-12 + cx, 56), c(-nw - 14, 40), 4, 2) + blade(c(14 + cx, 56), c(nw + 14, 40), -4, 2)} fill={t.deep} opacity={0.8} /></g>}</Cel>;
  if (layer === "back") return hood ? <Cel d={shut([c(-104, 52), c(-100, 4), c(-62, -34), c(0, -44), c(64, -34), c(98, 2), c(100, 52), c(0, 80)])} c={dark(fit.top, 0.3)} lit={lit} sh={16} li={90} />
    : kd === "gown" ? null : <Cel d={shut([c(-nw - 20, 26), c(-nw - 12, -16), c(cx * 0.3, -24), c(nw + 13, -16), c(nw + 20, 26), c(0, 50)])} c={dark(kd === "varsity" ? fit.rib : fit.top, 0.25)} lit={lit} sh={12} li={60} />;

  const rib = (u = 0.95, c0 = fit.rib  , o1 = -1, o2 = 1) => { const a = (u0: number, k: number) => add(T(u0 * u, 1), rot([0, k * 28], S.tp)), pts = (v: number) => [0, 0.33, 0.67, 1].map((k) => a(lerp(o1, o2, k), v)), y = 1; let r = ""; for (let i = 1; i < 26; i++) { const q = lerp(o1, o2, i / 26); r += `M${pt(a(q, -0.2))}L${pt(a(q, y))}`; }
    return <Cel d={shut(pts(-0.3), [a(o2, -0.3), a(o2 * 0.96, y)], pts(y).map((q, i) => (i ? q : a(o1 * 0.96, y))).reverse(), [a(o1 * 0.96, y), a(o1, -0.3)])} c={c0} lit={lit} sh={14} li={70}>{(t) => <g><path d={r} stroke={t.deep} strokeWidth={2} opacity={0.6} /><path d={open(pts(0.05))} fill="none" stroke={t.sh} strokeWidth={9} /></g>}</Cel>; };
  // a jacket front: s = side, from the side seam to its open edge (u at the collar, middle, hem); the free edge swings behind the body
  const front = (s: 1 | -1, u0: number, u1: number, u2: number, kids: (t: Tone, at: (u: number, v: number) => P) => React.ReactNode, ribbed: boolean) => {
    const sw = (v: number, k: number): P => [lag[0] * k * v * v, lag[1] * 0.3 * k * v * v], e = s < 0 ? EL : ER, at = (u: number, v: number) => T(u, v), y1 = ribbed ? 1 : 1.03, op = [0.06, 0.3, 0.55, 0.8, y1].map((v) => add(T(v < 0.5 ? lerp(u0, u1, v * 2) : lerp(u1, u2, (v - 0.5) * 2), v), sw(v, 1))), top = [c(s * (nw + 8) + cx * 0.4, 4), op[0]];
    const hm = [T(s, 1), T(s * 0.75, y1), op[4]], d = shut(V.map((v) => edge(e, v)), hm, op.slice().reverse(), top.slice().reverse(), trap(s).slice(0, 3).reverse()), g = G();
    crease(g, op[3], T(lerp(u2, s, 0.7), 0.68), 6 * s, 9); crease(g, op[1], T(lerp(u1, s, 0.6), 0.4), -6 * s, 8, 1.7);
    return <g><Cel d={shut(op.map((q) => add(q, [-s * 9, 3])), [op[4], T(s * 0.6, 1)], [T(s * 0.6, 0.1), op[0]])} c={dark(fit.top, 0.45)} lit={lit} ink={6} />
      {ribbed && (() => { const a = (k: number, v: number) => add(add(T(lerp(s * 0.96, u2, k), 1), rot([0, v * 32], S.tp)), sw(1, k)), q = [0, 0.5, 1]; let r = ""; for (let i = 1; i < 12; i++) r += `M${pt(a(i / 12, 0))}L${pt(a(i / 12, 1))}`; return <Cel d={shut(q.map((k) => a(k, -0.3)), [a(1, -0.3), a(0.98, 1)], q.slice().reverse().map((k) => a(k === 0 ? 0.04 : k * 0.98, 1)), [a(0.04, 1), a(0, -0.3)])} c={fit.rib} lit={lit} sh={12} li={60}>{(t) => <g><path d={r} stroke={t.deep} strokeWidth={2} opacity={0.6} />{kd === "varsity" && [0.42, 0.74].map((v) => <path key={v} d={open(q.map((k) => a(k, v)))} fill="none" stroke="#F4EDE2" strokeWidth={5} />)}<path d={open(q.map((k) => a(k, 0.06)))} fill="none" stroke={t.sh} strokeWidth={10} /></g>}</Cel>; })()}
      <Cel d={d} c={fit.top} lit={lit} f={g} hi={s === Math.sign(lit.dx) ? glow(-0.5) : "M0 0"} sh={20}>{(t) => <g><Cast t={t} />{kids(t, at)}</g>}</Cel></g>;
  };
  const slit = (t: Tone, a: P, b: P) => <g><path d={blade(a, b, 3, 7)} fill={t.sh} /><path d={blade(a, b, 0, 4)} fill={t.deep} /></g>;

  if (layer === "neck") { // what sits on top of the shoulders once the arms are on
    if (hood) { const g = folds(); crease(g, c(-88 + cx, 20), c(-20 + cx, 86), 9, 8); crease(g, c(90, 18), c(26 + cx, 84), -9, 8); crease(g, c(-66 + cx, 12), c(-34 + cx, 58), 5, 6, 1.6); crease(g, c(70, 10), c(44 + cx, 56), -5, 6, 1.6);
      return <g>{S.pocket && <Pocket T={T} c={fit.top} lit={lit} full />}
        <Cel d={shut([c(-100, 40), c(-88, 66), c(-44 + cx, 98), c(cx, 114)], [c(cx, 114), c(48 + cx, 96), c(90, 64), c(99, 38), c(90, 4), c(66, -16)], [c(66, -16), c(50 + cx * 0.6, 26), c(4 + cx, 72)], [c(4 + cx, 72), c(-46 + cx * 0.8, 28), c(-66, -16)], [c(-66, -16), c(-92, 4), c(-100, 40)])} c={fit.top} lit={lit} f={g} sh={16} li={44}>{(t) => <g><path d={shut([c(-80 + cx, -30), c(-44 + cx, 40), c(cx, 74), c(52 + cx, 38), c(84 + cx, -30)])} transform={`translate(${F(-lit.dx * 12)} 0)`} fill={t.sh} /><path d={open([c(cx + 4, 70), c(cx - 2, 92), c(cx + 1, 116)])} fill="none" stroke={t.deep} strokeWidth={3.4} /><circle cx={c(cx - 25, 80)[0]} cy={c(cx - 25, 80)[1]} r={5} fill={t.deep} /><circle cx={c(cx + 25, 80)[0]} cy={c(cx + 25, 80)[1]} r={5} fill={t.deep} /></g>}</Cel></g>; }
    return null;
  }
  // ----- body layer
  if (hood) {
      const str = (s: 1 | -1) => { const a = c(cx + s * 25, 80), l1 = 92 + s * 7, sw = (k: number): P => [lag[0] * k + s * 3 * k, l1 * k * (1 - Math.abs(lag[0]) * 0.002) + lag[1] * 0.4 * k], q = [a, add(a, sw(0.5)), add(a, sw(1))]; return <g key={s}><path d={open(q)} fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round" /><path d={open(q)} fill="none" stroke={tones("#E8EAF2", lit.l).mid} strokeWidth={5.5} strokeLinecap="round" /><path d={open([q[2], add(q[2], [lag[0] * 0.14, 16])])} stroke={INK} strokeWidth={12} strokeLinecap="round" /><path d={open([q[2], add(q[2], [lag[0] * 0.14, 15])])} stroke={tones("#B9BECD", lit.l).mid} strokeWidth={6.5} strokeLinecap="round" /></g>; };
  return <g>{neck}{rib()}<Cel d={body(60)} c={fit.top} lit={lit} f={G()} hi={glow()} sh={26}>{(t) => <g><Cast t={t} />{chin(t)}</g>}</Cel>{!S.pocket && <Pocket T={T} c={fit.top} lit={lit} />}{str(-1)}{str(1)}</g>; }
  // a plain T-shirt: stripes = vertical bars, emblem = a crescent on the chest, belt = the waistband of boxing shorts
  if (kd === "tee") return <g>{neck}<Cel d={body(58)} c={fit.top} lit={lit} f={G(true)} hi={glow()} sh={26}>{(t) => <g>
    {fit.stripes && [-0.8, -0.4, 0, 0.4, 0.8].map((u) => <path key={u} d={open([T(u, 0), T(u, 0.5), T(u, 1.05)])} fill="none" stroke={tones(fit.stripes!, lit.l).mid} strokeWidth={24} />)}
    <Cast t={t} />{chin(t)}<path d={open(...nk(62))} fill="none" stroke={tones(fit.rib, lit.l).mid} strokeWidth={13} />
    {fit.emblem && <g transform={`translate(${pt(T(0.02, 0.36))}) rotate(${F(S.tc - 14)}) scale(${mirror} 1)`}><path d="M18 -46A48 48 0 1 0 18 46A38 38 0 1 1 18 -46Z" fill={fit.emblem} stroke={INK} strokeWidth={5} strokeLinejoin="round" /></g>}</g>}</Cel>
    {fit.chain && [[INK, 19], [fit.chain, 10]].map(([q, w]) => <path key={w} d={open([c(-nw - 10, 14), c(-34 + cx, 92), add(c(cx, 128), lag, 0.3), c(36 + cx, 92), c(nw + 10, 14)])} fill="none" stroke={q as string} strokeWidth={w as number} strokeLinecap="round" />)}
    {fit.belt && rib(0.97, fit.belt)}</g>;
  if (kd === "scrubs") return <g>{neck}<Cel d={body(82, true)} c={fit.top} lit={lit} f={G()} hi={glow()} sh={26}>{(t) => <g><Cast t={t} />{chin(t)}
    <path d={open(...nk(94, true))} fill="none" stroke={t.sh} strokeWidth={15} /><path d={open(...nk(104, true))} fill="none" stroke={t.deep} strokeWidth={2.2} />
    <path d={box(T(0.28, 0.24), T(0.66, 0.24), T(0.66, 0.39), T(0.47, 0.42), T(0.28, 0.39))} fill="none" strokeLinejoin="round" stroke={t.deep} strokeWidth={2.6} /><path d={open([T(0.28, 0.265), T(0.66, 0.265)])} stroke={t.deep} strokeWidth={1.8} />
    {fit.flowers ? [[-0.55, 0.3], [0.1, 0.42], [0.62, 0.55], [-0.35, 0.62], [-0.7, 0.85], [0.2, 0.82], [0.7, 0.9]].map(([u, v], i) => <g key={i} transform={`translate(${pt(T(u, v))}) rotate(${i * 40})`}>{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cy={-15} rx={10} ry={15} transform={`rotate(${r})`} fill={fit.flowers} />)}<circle r={7} fill="#FFD23F" /></g>)
      : <><path d={`M${pt(T(0.38, 0.17))}L${pt(T(0.38, 0.27))}`} stroke={INK} strokeWidth={8} /><path d={`M${pt(T(0.38, 0.18))}L${pt(T(0.38, 0.25))}`} stroke="#E6E9F2" strokeWidth={4} /></>}
    <path d={open([T(-0.98, 0.95), T(0, 0.965), T(0.98, 0.95)])} fill="none" stroke={t.deep} strokeWidth={2} />
    <path d={blade(T(-0.72, 0.72), T(-0.7, 0.92), 3, 3) + blade(T(0.74, 0.72), T(0.72, 0.92), -3, 3)} fill={t.deep} /></g>}</Cel>
    {!fit.flowers && <g transform={`translate(${pt(T(-0.42, 0.27))}) rotate(${F(S.tc + lag[0] * 0.4)}) scale(${mirror} 1)`}><rect x={-23} y={-6} width={46} height={62} rx={6} fill={INK} /><rect x={-19.5} y={-2.5} width={39} height={55} rx={4} fill={tones("#F4F6FB", lit.l).mid} /><rect x={-19.5} y={-2.5} width={39} height={11} fill="#3C6FC4" /><rect x={-13} y={13} width={17} height={20} rx={3} fill="#C9A48C" /><path d="M8 16h8M8 23h8M-13 40h28M-13 46h18" stroke="#8B93A8" strokeWidth={2.6} /><path d="M0 -14V-2" stroke={INK} strokeWidth={7} /></g>}
    {fit.apron && <Cel d={shut([T(-0.5, 0.2), T(0, 0.215), T(0.5, 0.2)], [T(0.8, 0.52), T(0.84, 1.02), T(0, 1.035), T(-0.84, 1.02), T(-0.8, 0.52)])} c={fit.apron} lit={lit} sh={16} li={40} ink={5} />}
    {fit.glove && !fit.apron && <g fill="none" strokeLinecap="round">{[[INK, 14], [dark("#3A3F58", lit.l.dim ?? 0), 8.5], ["#7E88A8", 2.5]].map(([q, w]) => <path key={w} d={open([c(-nw - 14, -8), c(-nw - 22, 50), c(-34 + cx, 120), add(c(-30 + cx, 176), lag, 0.5)]) + open([c(nw + 14, -8), c(nw + 24, 50), c(48 + cx, 118), add(c(54 + cx, 168), lag, 0.5)])} stroke={q as string} strokeWidth={w as number} />)}<circle cx={add(c(-30 + cx, 184), lag, 0.5)[0]} cy={add(c(-30 + cx, 184), lag, 0.5)[1]} r={15} fill="#C6CCDC" stroke={INK} strokeWidth={5} /></g>}</g>;
  if (kd === "dress") return <g>{neck}<Cel d={body(74)} c={fit.top} lit={lit} f={G()} hi={glow()} sh={28}>{(t) => <g><path d={G().sh} fill={t.sh} opacity={0.6} /><g opacity={0.8}><Cast t={t} />{chin(t)}</g>
    {[-0.62, -0.28, 0.08, 0.44, 0.76].map((u, i) => <path key={u} d={blade(T(u * 0.62, 0.5), T(u, 1.03), (i % 2 ? -6 : 6), 15)} fill={i % 2 ? t.sh : t.deep} opacity={i % 2 ? 0.9 : 0.4} />)}
    <path d={open(...nk(80))} fill="none" stroke={t.hi} strokeWidth={5} />
    {Array.from({ length: 26 }, (_, i) => { const q = T(((i * 0.618) % 1) * 1.8 - 0.9, 0.56 + ((i * 0.37) % 1) * 0.44); return <circle key={i} cx={q[0]} cy={q[1]} r={2 + (i % 3)} fill="#EAF2FF" opacity={0.85} />; })}</g>}</Cel>
    <Cel d={shut([T(-1.0, 0.46), T(0, 0.475), T(1.0, 0.46)], [T(1.0, 0.505), T(0, 0.52), T(-1.0, 0.505)])} c="#F4D27A" lit={lit} sh={8} li={30} ink={6} /></g>;
  if (kd === "gown") return <g>{neck}<Cel d={body(50)} c={fit.top} lit={lit} f={G()} hi={glow()} sh={30}>{(t) => <g><Dots at={(u, v) => T(u, v * 1.02)} n={8} m={S.bed ? 11 : 17} /><path d={G().sh} fill={t.sh} opacity={0.6} /><g opacity={0.72}><Cast t={t} />{chin(t)}</g>
    <path d={open(...nk(57))} fill="none" stroke={tones("#7FA9CC", lit.l).mid} strokeWidth={12} /><path d={open(...nk(66))} fill="none" stroke={t.deep} strokeWidth={2} />
    <path d={open([T(0.44, 0.02), T(0.52, 0.3), T(0.5, 0.65), T(0.56, 1.02)])} fill="none" stroke={t.deep} strokeWidth={2.6} /></g>}</Cel>
    <path d={blade(T(0.47, 0.13), add(T(0.36, 0.24), lag, 0.5), 6, 4) + blade(T(0.47, 0.13), add(T(0.56, 0.26), lag, 0.5), -6, 4) + blade(T(0.47, 0.13), T(0.38, 0.1), 5, 6) + blade(T(0.47, 0.13), T(0.57, 0.1), -5, 6)} fill={tones("#F2F7FB", lit.l).mid} stroke={INK} strokeWidth={2.4} /></g>;
  // open fronts over a shirt
  const under = <Cel d={body(kd === "jacket" ? 66 : kd === "cardigan" ? 30 : 40)} c={fit.under} lit={lit} f={G(true)} hi={glow()} sh={30}>{(t) => <g>{chin(t)}
    <path d={shut([T(-1, 0), T(-0.32, 0.05), T(-0.24, 0.5), T(-0.4, 1.1), T(-1, 1.1)])} transform={`translate(${F(-lit.dx * 16)} 4)`} fill={t.sh} /><path d={shut([T(1, 0), T(0.4, 0.05), T(0.34, 0.5), T(0.5, 1.1), T(1, 1.1)])} transform={`translate(${F(-lit.dx * 16)} 4)`} fill={t.sh} />
    {kd !== "cardigan" && <path d={open(...nk(kd === "jacket" ? 74 : 49))} fill="none" stroke={t.sh} strokeWidth={3} />}
    {kd === "cardigan" && <g><path d={open([T(0.0, 0.06), T(0.02, 0.5), T(0.02, 1.05)])} fill="none" stroke={t.deep} strokeWidth={2.4} /><path d={open([T(-0.13, 0.1), T(-0.12, 0.5), T(-0.12, 1.05)])} fill="none" stroke={t.sh} strokeWidth={2.4} />{[0.16, 0.31, 0.46, 0.61, 0.76].map((v) => <circle key={v} cx={T(-0.055, v)[0]} cy={T(-0.055, v)[1]} r={4.6} fill="#fff" stroke={t.deep} strokeWidth={2} />)}</g>}</g>}</Cel>;
  if (kd === "varsity") {
    const B1 = fit.letter ?? "M-17 -26H4Q19 -26 19 -13Q19 -4 11 -1Q22 2 22 13Q22 27 5 27H-17ZM-5 -16V-5H2Q8 -5 8 -10.500Q8 -16 2 -16ZM-5 5V17H3Q10 17 10 11Q10 5 3 5Z";
    return <g>{neck}{under}
      {front(1, 0.3, 0.36, 0.46, (t, at) => <g>{slit(t, at(0.72, 0.66), at(0.64, 0.88))}{[0.2, 0.42, 0.64, 0.86].map((v) => { const q = add(at(lerp(0.32, 0.46, v) + 0.07, v), [lag[0] * v * v, 0]); return <g key={v}><circle cx={q[0]} cy={q[1]} r={8} fill={INK} /><circle cx={q[0]} cy={q[1]} r={5.6} fill="#F4EDE2" /></g>; })}
        <g transform={`translate(${pt(at(fit.letter ? 0.5 : 0.68, 0.27))}) rotate(${F(S.tc)}) scale(${mirror * (1 - 0.15 * f) * (fit.letter ? 0.85 : 1.12)} ${fit.letter ? 0.85 : 1.12})`}><path d={B1} fill={INK} stroke={INK} strokeWidth={12} strokeLinejoin="round" /><path d={B1} fill="none" stroke={tones("#F6E9CF", lit.l).mid} strokeWidth={7} strokeLinejoin="round" /><path d={B1} fillRule="evenodd" fill={tones(fit.letter ? "#FFE27A" : "#26345F", lit.l).mid} /></g></g>, true)}
      {front(-1, -0.2, -0.26, -0.36, (t, at) => slit(t, at(-0.72, 0.66), at(-0.62, 0.88)), true)}
      {[1, -1].map((s) => { const a = s < 0 ? [c(-nw - 14, -14), c(-nw - 14 + cx * 0.4, 30), c(-0.2 * B.cw + cx * 0.8 + 0, 74)] : [c(nw + 14, -14), c(nw + 16 + cx * 0.4, 30), c(0.3 * B.cw + cx * 0.6, 74)], b = [c(s * (nw - 6) + cx * 0.4, -12), c(s * (nw - 8) + cx * 0.6, 24), c((s < 0 ? -0.1 : 0.22) * B.cw + cx * 0.8, 66)], mm = (k: number) => a.map((q, i) => mid(q, b[i], k)); return <Cel key={s} d={shut(a, b.slice().reverse())} c={fit.rib} lit={lit} sh={8} li={30} ink={7}>{(t) => <g><path d={open(mm(0.32)) + open(mm(0.68))} fill="none" stroke="#F4EDE2" strokeWidth={5} /><path d={open(mm(0.96))} fill="none" stroke={t.deep} strokeWidth={3} /></g>}</Cel>; })}</g>;
  }
  if (kd === "jacket") return <g>{neck}
    <path d={open([c(-nw - 2 + cx * 0.4, 6), c(-14 + cx, 48), c(cx, 60), c(18 + cx, 47), c(nw + 2 + cx * 0.4, 6)])} fill="none" stroke={tones("#E9C46A", lit.l).hi} strokeWidth={3} />{under}
    <circle cx={c(cx, 62)[0] + lag[0] * 0.2} cy={c(cx, 62)[1]} r={7.5} fill={INK} /><circle cx={c(cx, 62)[0] + lag[0] * 0.2} cy={c(cx, 62)[1]} r={5} fill="#F3CF74" />
    {front(1, 0.4, 0.42, 0.56, (t, at) => <g>{slit(t, at(0.86, 0.66), at(0.72, 0.86))}<path d={open([at(0.46, 0.33), at(1, 0.3)])} fill="none" stroke={t.deep} strokeWidth={2.4} /><path d={box(at(0.6, 0.33), at(0.9, 0.31), at(0.88, 0.42), at(0.75, 0.46), at(0.62, 0.42))} fill="none" strokeLinejoin="round" stroke={t.deep} strokeWidth={2.4} /></g>, true)}
    {front(-1, -0.34, -0.36, -0.52, (t, at) => <g>{slit(t, at(-0.86, 0.66), at(-0.7, 0.86))}<path d={open([at(-0.4, 0.33), at(-1, 0.3)])} fill="none" stroke={t.deep} strokeWidth={2.4} /><path d={box(at(-0.52, 0.33), at(-0.86, 0.31), at(-0.84, 0.42), at(-0.69, 0.46), at(-0.54, 0.42))} fill="none" strokeLinejoin="round" stroke={t.deep} strokeWidth={2.4} /></g>, true)}
    {[1, -1].map((s) => { const x = (q: number) => s * q + cx * 0.5, g = folds(); crease(g, c(x(nw + 14), 14), c(x(nw + 30), 70), 3 * s, 6, 1.6); return <Cel key={s} d={shut([c(x(nw - 2), -20), c(x(nw + 24), 0), c(x(nw + 48), 46)], [c(x(nw + 48), 46), c(x(nw + 22), 98)], [c(x(nw + 22), 98), c(x(nw + 6), 46), c(x(nw - 2), -20)])} c={lite(fit.top, 0.1)} lit={lit} f={g} sh={8} li={30} ink={7} />; })}</g>;
  return <g>{neck}{under}
    {[1, -1].map((s) => <Cel key={s} d={shut([c(s * (nw - 2) + cx * 0.4, -18), c(s * (nw + 26) + cx * 0.4, 18)], [c(s * (nw + 26) + cx * 0.4, 18), c(s * 34 + cx, 78)], [c(s * 34 + cx, 78), c(s * 4 + cx, 36)], [c(s * 4 + cx, 36), c(s * (nw - 2) + cx * 0.4, -18)])} c={fit.under} lit={lit} sh={8} li={30} ink={6.5} />)}
    {front(1, 0.26, 0.24, 0.34, (t, at) => <g><path d={open([0.04, 0.3, 0.55, 0.8, 1].map((v) => add(at((v < 0.5 ? lerp(0.26, 0.24, v * 2) : lerp(0.24, 0.34, (v - 0.5) * 2)) + 0.12, v), [lag[0] * v * v, 0])))} fill="none" stroke={t.deep} strokeWidth={2.6} />{[0.34, 0.52, 0.7, 0.88].map((v) => { const q = add(at(0.32 + (v > 0.5 ? (v - 0.5) * 0.2 : 0), v), [lag[0] * v * v, 0]); return <g key={v}><circle cx={q[0]} cy={q[1]} r={7.5} fill={INK} /><circle cx={q[0]} cy={q[1]} r={5} fill="#D9B07A" /></g>; })}<path d={box(at(0.5, 0.66), at(0.88, 0.66), at(0.87, 0.9), at(0.5, 0.91))} fill="none" strokeLinejoin="round" stroke={t.deep} strokeWidth={2.8} /><path d={open([at(0.5, 0.7), at(0.88, 0.7)])} stroke={t.deep} strokeWidth={2} /></g>, true)}
    {front(-1, -0.26, -0.24, -0.34, (t, at) => <g><path d={open([0.04, 0.3, 0.55, 0.8, 1].map((v) => add(at((v < 0.5 ? lerp(-0.26, -0.24, v * 2) : lerp(-0.24, -0.34, (v - 0.5) * 2)) - 0.12, v), [lag[0] * v * v, 0])))} fill="none" stroke={t.deep} strokeWidth={2.6} /><path d={box(at(-0.5, 0.66), at(-0.88, 0.66), at(-0.87, 0.9), at(-0.5, 0.91))} fill="none" strokeLinejoin="round" stroke={t.deep} strokeWidth={2.8} /><path d={open([at(-0.5, 0.7), at(-0.88, 0.7)])} stroke={t.deep} strokeWidth={2} /></g>, true)}</g>;
};
const Pocket: React.FC<{ T: (u: number, v: number) => P; c: string; lit: Lit; full?: boolean }> = ({ T, c, lit, full }) => { const g = folds(), w = full ? 6 : 0; crease(g, T(-0.3, 0.95), T(-0.2, 0.78), 4, 8, 1.6); crease(g, T(0.36, 0.95), T(0.24, 0.8), -4, 8, 1.6); if (full) { crease(g, T(-0.5, 0.8), T(-0.1, 0.84), 5, 9, 1.8); crease(g, T(0.5, 0.8), T(0.12, 0.85), -5, 9, 1.8); }
  return <Cel d={shut([T(-0.32, 0.66), T(0.32, 0.66)], [T(0.32, 0.66), add(T(0.5, 0.76), [w, 0]), T(0.64, 0.87)], [T(0.64, 0.87), T(0.63, 0.97)], [T(0.63, 0.97), T(0, 0.975), T(-0.63, 0.97)], [T(-0.63, 0.97), T(-0.64, 0.87)], [T(-0.64, 0.87), add(T(-0.5, 0.76), [-w, 0]), T(-0.32, 0.66)])} c={c} lit={lit} f={g} sh={14} li={60} ink={6}>{(t) => <path d={open([T(-0.36, 0.68), T(-0.53, 0.78), T(-0.6, 0.88)]) + open([T(0.36, 0.68), T(0.53, 0.78), T(0.6, 0.88)])} fill="none" stroke={t.deep} strokeWidth={2} />}</Cel>; };
const Pelvis: React.FC<{ S: Skel; fit: Fit; lit: Lit }> = ({ S, fit, lit }) => { const { p, B, f } = S, w = B.hw, g = folds(), cx = 12 * f;
  crease(g, p(cx + 6, 66), p(-w * 0.62, 38), 7, 10); crease(g, p(cx + 6, 62), p(w * 0.66, 36), -7, 10); crease(g, p(cx + 4, 80), p(-w * 0.4, 62), 4, 7, 1.6);
  return <Cel d={shut([p(-w * (0.86 - 0.12 * f), -24), p(-w * (0.95 - 0.16 * f), 20), p(-w * (0.8 - 0.1 * f), 56), p(cx - 4, 92), p(w * 0.72, 56), p(w * (0.92 - 0.14 * f), 20), p(w * (0.86 - 0.12 * f), -24)])} c={fit.pants} lit={lit} f={g} li={70} rim={0} line={open([p(-w * (0.88 - 0.12 * f), -20), p(-w * (0.95 - 0.16 * f), 24)]) + open([p(w * (0.86 - 0.12 * f), -20), p(w * (0.92 - 0.14 * f), 24)])}>{(t) => <path d={open([p(cx, -20), p(cx + 9, 40), p(cx + 1, 82)])} fill="none" stroke={t.deep} strokeWidth={3} />}</Cel>; };

// ---------- the actor ----------
export type ActorProps = { who: Who; t: number; x: number; y?: number; s?: number; face?: number; pose: Keyed<PoseName | Partial<Pose>>; emo: Keyed<Emo>; turn?: Keyed<number>; look?: { x: number; y: number }; lip?: Lip; talk?: boolean; light?: Light; tears?: boolean; seed?: number; outfit?: "home" | "gown" | "prom" | "default"; walk?: number; run?: number; inBed?: boolean; holdR?: React.ReactNode; holdL?: React.ReactNode; shadow?: boolean; part?: "touch"; back?: boolean }; // back = his back is to us: shoulder blades and spine instead of the chest (fights, drawn.tsx)
// The touching hand (armAround) or arm (hug) alone: same props as the Actor, drawn after the person being touched.
export const TouchHand: React.FC<ActorProps> = (p) => <Actor {...p} part="touch" />;
export const Actor: React.FC<ActorProps> = ({ who, t, x, y = FLOOR, s = 1, face = 0, pose, emo, turn = face, look, lip, talk, light = DAY, tears, seed = who.length * 3 + who.charCodeAt(0), outfit = "default", walk = 0, run = 0, inBed = false, holdR, holdL, shadow = true, part, back }) => {
  const id = "s" + React.useId().replace(/:/g, "") + "_", mirror = face < 0 ? -1 : 1, fit = who === "HALE" && outfit === "home" ? CARDI : outfit === "gown" ? FIT.HALE : (outfit === "prom" && PROM[who]) || FIT[who], o: Opt = { who, pose, face, walk, run, seed, bed: inBed, hood: fit.kind === "hoodie" };
  const S = solve(t, o), S1 = solve(t - 0.07, o), S2 = solve(t - 0.15, o), v = (a: Skel, b: Skel): P => [b.N[0] - a.N[0], b.N[1] - a.N[1]], v1 = v(S, S1), v2 = v(S1, S2), nz = noise(t * 0.7, seed) * 3; // loose cloth trails where the chest was
  const lag: P = [clamp(v1[0] * 0.55 + v2[0] * 0.45 + nz - S.tc * 0.5, -46, 46), clamp(v1[1] * 0.6 + v2[1] * 0.4, -40, 40)], lit: Lit = { dx: light.side * mirror * 0.86, dy: -0.52, l: light }, skin = "@" + who;
  const pocketed = [S.R, S.L].filter((a) => a.s === "pocket"), hoodie = fit.kind === "hoodie";
  const armP = (a: ArmJ) => { const g = armGeo(a, S.B.k, 1); return g.up.d + g.lo.d; }, cast = [S.R, S.L].filter((a) => a.z > 0).map(armP).join("");
  const Arm = (a: ArmJ, prop?: React.ReactNode) => <ArmV j={a} o={o} fit={fit} lit={lit} B={S.B} skin={skin} mirror={mirror} prop={prop} />;
  const tk = keyed(t, turn);
  const headP = { who, t, emo, turn: tk.a === tk.b ? tk.b : lerp(tk.a, tk.b, arrive(tk.since, 0, 0.42)), look, lip, talk, light, tears, seed, outfit, swing: clamp((v1[0] * mirror) / 30, -1, 1) };
  const H = (C: typeof Head) => <g transform={`translate(${pt(S.N)}) rotate(${F(S.head)}) scale(${mirror} 1)`}><C {...headP} /></g>;
  const tor = (layer: "back" | "body" | "neck") => <Torso S={S} lag={lag} fit={fit} lit={lit} cast={cast} mirror={mirror} layer={layer} skin={skin} seed={seed} />;
  const at = (z: number) => <>{S.L.z === z && Arm(S.L, holdL)}{S.R.z === z && Arm(S.R, holdR)}</>;
  if (part === "touch") return <g transform={`translate(${F(x)} ${F(y)}) scale(${s * mirror} ${s})`}>{[S.R, S.L].map((a) => a.touch && <g key={a.side}>{a.touch === "arm" ? Arm(a) : <Hand at={a.W} h={a.h} s={a.s} k={S.B.k * 0.98 * a.hs} c={fit.glove ?? skin} lit={lit} side={(a.side < 0) !== a.fl ? 1 : -1} mirror={mirror} />}</g>)}</g>;
  return (
    <g transform={`translate(${F(x)} ${F(y)}) scale(${s * mirror} ${s})`}>
      {shadow && !inBed && <g><radialGradient id={id}><stop offset="0" stopColor="#0A0820" stopOpacity={0.5} /><stop offset="0.55" stopColor="#0A0820" stopOpacity={0.24} /><stop offset="1" stopColor="#0A0820" stopOpacity={0} /></radialGradient>
        <ellipse cx={S.P[0] - lit.dx * 36} cy={4} rx={250} ry={38} fill={`url(#${id})`} />{[S.lr, S.ll].map((l, i) => <ellipse key={i} cx={l.A[0] + 28 * l.dx} cy={2 + (l.A[1] + 58 + l.lift) * 0.9} rx={76 - l.lift * 0.15} ry={11} fill="#0A0820" opacity={clamp(0.5 - l.lift / 260)} />)}</g>}
      {at(-1)}
      {H(HeadBack as typeof Head)}
      {!inBed && <g>{fit.kind !== "gown" && fit.kind !== "dress" && <Pelvis S={S} fit={fit} lit={lit} />}<LegV l={S.ll} s={1} fit={fit} lit={lit} S={S} skin={skin} /><LegV l={S.lr} s={-1} fit={fit} lit={lit} S={S} skin={skin} /></g>}
      {tor("back")}
      {tor("body")}
      {back && <g fill="none" stroke={dark(fit.top, 0.45)} strokeLinecap="round"><path d={open([S.c(8, 70), S.c(20, 200), S.p(8, -60)])} strokeWidth={7} /><path d={open([S.c(-84, 76), S.c(-34, 128), S.c(-52, 196)]) + open([S.c(92, 76), S.c(56, 128), S.c(72, 196)])} strokeWidth={9} /></g>}
      {at(1)}{tor("neck")}
      {!hoodie && pocketed.map((a) => <PocketOver key={a.side} a={a} S={S} fit={fit} lit={lit} />)}
      {H(Head)}
      {at(2)}
    </g>
  );
};
// a hand in a pocket: the cloth of the pocket bulges over it
const PocketOver: React.FC<{ a: ArmJ; S: Skel; fit: Fit; lit: Lit }> = ({ a, S, fit, lit }) => { const q = a.W, s = a.side, g = folds(); crease(g, add(q, [-s * 20, 12]), add(q, [-s * 56, 40]), 4 * s, 8, 1.6);
  const c = fit.kind === "scrubs" ? fit.pants : fit.top, T = tones(c, lit.l), A = add(q, [s * 30, -8]), B = add(q, [-s * 32, -38]); void S;
  return <g><path d={shut([A, B], [B, add(q, [-s * 50, 0]), add(q, [-s * 44, 30]), add(q, [-s * 6, 40]), add(q, [s * 24, 26]), A])} fill={s === Math.sign(lit.dx) ? T.hi : T.mid} /><path d={g.sh + blade(add(q, [-s * 48, 2]), add(q, [-s * 4, 42]), 13 * s, 9)} fill={T.sh} /><path d={g.ink} fill={T.deep} /><path d={blade(add(A, [s * 6, 3]), add(B, [-s * 5, -5]), 0, 9)} fill={INK} /><path d={blade(add(A, [s * 2, 8]), add(B, [-s * 2, 5]), 0, 3)} fill={T.sh} /></g>; };
