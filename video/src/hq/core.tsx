// "HQ" style (2026-12-27, user: "look like it was made by a whole team of animators"). Shared contract: every other
// file in this folder builds on this one. The world is PORTRAIT: 1080x1920 is what the phone sees at zoom 1.
import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";

export const W = 1080, H = 1920, FLOOR = 1690; // FLOOR = y of the feet in a normal shot
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const ease = (t: number, a: number, b: number) => interpolate(t, [a, Math.max(b, a + 1e-3)], [0, 1], { ...cl, easing: Easing.inOut(Easing.cubic) });
export const easeOut = (t: number, a: number, b: number) => interpolate(t, [a, Math.max(b, a + 1e-3)], [0, 1], { ...cl, easing: Easing.out(Easing.cubic) });
export const spring = (t: number, a: number, d = 0.5) => (t <= a ? 0 : 1 - Math.exp(-6 * (t - a) / d) * Math.cos(11 * (t - a) / d)); // overshoots, settles at 1
export const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 3.7) * 43758.5453; return x - Math.floor(x); };
export const noise = (t: number, seed = 0) => { const i = Math.floor(t), f = t - i, s = f * f * (3 - 2 * f); return lerp(rnd(i + seed * 57), rnd(i + 1 + seed * 57), s) * 2 - 1; }; // smooth, -1..1
export const mix = (a: string, b: string, k: number) => { // blends two #rrggbb colours
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b);
  return "#" + A.map((v, i) => Math.round(lerp(v, B[i], clamp(k))).toString(16).padStart(2, "0")).join("");
};
export const dark = (c: string, k: number) => mix(c, "#0A0820", k);
export const lite = (c: string, k: number) => mix(c, "#FFFFFF", k);
export const INK = "#1A1428";

// ---------- camera ----------
export type Cam = { x: number; y: number; z: number; r?: number }; // the world point in the middle of the screen, zoom, roll in degrees
export const WIDE: Cam = { x: 540, y: 960, z: 1 };
export const CamCtx = React.createContext<Cam>(WIDE);
export const Screen = React.createContext({ w: W, h: H }); // the size of the picture: 1080x1920 unless a 16:9 film provides 1920x1080 (src/mr)
export const camMove = (t: number, a: number, b: number, A: Cam, B: Cam, e = ease): Cam => { const k = e(t, a, b); return { x: lerp(A.x, B.x, k), y: lerp(A.y, B.y, k), z: lerp(A.z, B.z, k), r: lerp(A.r ?? 0, B.r ?? 0, k) }; };
export const Stage: React.FC<{ cam: Cam; children: React.ReactNode }> = ({ cam, children }) => (
  <CamCtx.Provider value={cam}><AbsoluteFill style={{ overflow: "hidden", background: "#0B0918" }}>{children}</AbsoluteFill></CamCtx.Provider>
);
// One plane of the picture. d = 1: where the actors stand; < 1 farther (moves and zooms less); > 1 foreground.
// blur = px, use on at most 2 planes per set. Sets paint x -700..1780 and y -300..2220 so a pan never shows an edge.
export const Plane: React.FC<{ d?: number; blur?: number; o?: number; blend?: React.CSSProperties["mixBlendMode"]; children: React.ReactNode }> = ({ d = 1, blur = 0, o = 1, blend, children }) => {
  const c = React.useContext(CamCtx), { w, h } = React.useContext(Screen), z = 1 + (c.z - 1) * d, x = 540 + (c.x - 540) * d, y = 960 + (c.y - 960) * d;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} style={{ position: "absolute", left: 0, top: 0, overflow: "hidden", opacity: o, mixBlendMode: blend, filter: blur ? `blur(${blur}px)` : undefined, transform: blur ? "scale(1.03)" : undefined /* pushes the faded blur edge off screen */ }}>
      <g transform={`translate(${w / 2} ${h / 2}) rotate(${(c.r ?? 0) * d}) scale(${z}) translate(${-x} ${-y})`}>{children}</g>
    </svg>
  );
};

// ---------- acting ----------
export type Who = "ME" | "IVY" | "HALE" | "BRETT" | "NURSE" | "DOCTOR" | "NOAH" | "NORA" | "COLE" | "MILO" | "LNORA" | "TANNER" | "REED" | "JACE" | "ZOE" | "SAM" | "COLT" | "MIA" | "FINN" | "DEAN" | "LIA" | "GWEN" | "KIT" | "VERA" | "JUNE" | "MAYA" | "THEO" | "ELI" | "CARLA"; // MAYA..CARLA = theo1; FINN..GWEN = jail1, KIT..JUNE = will1; REED..MIA = Ghost's redrawn trials; NOAH, NORA, COLE = misterwhatif's cast; MILO, LNORA, TANNER = lockedin's
export type Emo = "neutral" | "happy" | "love" | "smug" | "angry" | "furious" | "sad" | "cry" | "shocked" | "scared" | "worried" | "determined" | "laugh" | "asleep";
export type Lip = { o: number; v: string }; // mouth opening 0..1 and mouth shape for this frame, from lips.json: X rest, A closed (m/b/p), B teeth, C open, D wide open, E round, F pucker, G f/v, H l
// lips.json (tts/lipsync.py) uses other letters: M closed, F f/v, O round, E wide, A open. Without this an open "A" is drawn as a shut mouth.
const VISEME: Record<string, string> = { X: "X", M: "A", F: "G", O: "E", E: "B" };
// Films voiced since tts/visemes.py carry exact shapes (`vis`, `amt`); older ones fall back to the guess.
export const lipAt = (lips: { open: string; shape: string; vis?: string; amt?: string }, frame: number): Lip | undefined => { if (lips.vis) return { o: Number(lips.amt?.[frame] ?? 0) / 9, v: lips.vis[frame] ?? "X" }; const v = lips.shape[frame], o = Number(lips.open[frame]) / 9; return v ? { o, v: VISEME[v] ?? (o > 0.65 ? "D" : "C") } : undefined; };
export type Light = { side: -1 | 1; key: string; rim: string; amb: string; dim?: number }; // side = where the key light comes from; amb = colour of the shadow side; dim 0..1 darkens everything
export type Keyed<V> = V | [number, V][]; // one value, or [[time, value], ...]: the character eases from one to the next
export const DAY: Light = { side: -1, key: "#FFD9A0", rim: "#FFE9C4", amb: "#5A4E8C" };
export const NIGHT: Light = { side: 1, key: "#9FB4FF", rim: "#B58CFF", amb: "#1E1748", dim: 0.18 };

// which two values are active at t and how far between them (d = blend length in seconds)
export const keyed = <V,>(t: number, v: Keyed<V>, d = 0.3): { a: V; b: V; k: number; since: number } => {
  if (!Array.isArray(v) || !Array.isArray((v as any)[0])) return { a: v as V, b: v as V, k: 1, since: 1e9 };
  const L = v as [number, V][]; let i = 0;
  while (i + 1 < L.length && t >= L[i + 1][0]) i++;
  return i === 0 ? { a: L[0][1], b: L[0][1], k: 1, since: t - L[0][0] } : { a: L[i - 1][1], b: L[i][1], k: easeOut(t, L[i][0], L[i][0] + d), since: t - L[i][0] };
};
