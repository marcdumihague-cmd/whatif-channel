// "Soft" style (2026-12-27, user on the HQ look: "too glossy, too dry, very much a drawing, a lot going on, hard to keep track of").
// So: no ink outlines, no shine marks; matte rounded volumes, one light, blurred rooms, ONE person per shot, plain captions.
// Mouths follow tts/visemes.py (`lips.vis` + `lips.amt`), eased between frames. Everything is a pure function of t.
import React from "react";
import { AbsoluteFill } from "remotion";
import { clamp, dark, ease, easeOut, type Keyed, keyed, lerp, lite, mix, noise, rnd, spring } from "../hq/core";

export type P = [number, number];
export type Lips = { vis: string; amt: string };
export type Face = { brow: number; ang: number; lid: number; smile: number; wide?: number; look?: P; tear?: number; blush?: number }; // brow up px, ang > 0 angry / < 0 sad, lid 0 open..1 shut, smile -1..1
export const FACE = {
  calm: { brow: 0, ang: 0, lid: 0.14, smile: 0.15 }, joy: { brow: 16, ang: -0.1, lid: 0.3, smile: 1, blush: 1 }, moved: { brow: 12, ang: -0.55, lid: 0.12, smile: 0.35, tear: 1, blush: 0.8 },
  smug: { brow: 5, ang: 0.12, lid: 0.42, smile: 0.75 }, fake: { brow: 14, ang: -0.4, lid: 0.2, smile: 0.25 }, angry: { brow: -13, ang: 0.8, lid: 0.22, smile: -0.7 },
  shock: { brow: 26, ang: -0.15, lid: -0.12, smile: -0.1, wide: 1 }, sad: { brow: 8, ang: -0.75, lid: 0.3, smile: -0.7, tear: 1 }, worry: { brow: 10, ang: -0.5, lid: 0.06, smile: -0.35 },
} satisfies Record<string, Face>;
export type Mood = keyof typeof FACE;

// ---------- looks: the same people drawn five ways ----------
// soft = matte volumes · ink = black, white and grey with one `spot` colour · print = flat, two inks (cream + `spot`) · night = dark figures, light eyes · paper = cut paper with an edge and a shadow
export type LookKind = "soft" | "ink" | "print" | "night" | "paper";
export type Look = { kind: LookKind; spot?: string; line?: string; lw?: number };
export const LookCtx = React.createContext<Look>({ kind: "soft" });
export const luma = (c: string) => [1, 3, 5].reduce((a, i, k) => a + parseInt(c.slice(i, i + 2), 16) * [0.3, 0.59, 0.11][k], 0) / 255;
const paint = (L: Look, c: string): string => {
  if (L.spot && c === L.spot) return c;
  const l = luma(c);
  if (L.kind === "ink") return l > 0.66 ? "#FAF8F4" : l > 0.46 ? "#CFCCC8" : l > 0.28 ? "#77747A" : "#1D1B22";
  if (L.kind === "print") return l > 0.62 ? "#FFF3DF" : l > 0.3 ? L.spot ?? "#2F6BFF" : "#1C1B3A";
  if (L.kind === "night") return mix("#0B1030", c, 0.13 + l * 0.1);
  return c;
};
export const usePaint = () => { const L = React.useContext(LookCtx); return (c: string) => paint(L, c); };
const LINE: Record<LookKind, [string, number]> = { soft: ["none", 0], ink: ["#1D1B22", 7], print: ["none", 0], night: ["#5C7BD8", 3], paper: ["#FFFBF2", 7] };

// ---------- matte volume: light from the upper left, warm shadow, never a white highlight ----------
const SH = "#5B2F55";
export const Vol: React.FC<{ d: string; c: string; k?: number; children?: React.ReactNode; tf?: string }> = ({ d, c, k = 1, children, tf }) => {
  const id = "v" + React.useId().replace(/:/g, ""), L = React.useContext(LookCtx), [ln, lw0] = LINE[L.kind], lw = L.lw ?? lw0;
  if (L.kind !== "soft") return <g transform={tf}>
    {L.kind === "paper" && <path d={d} fill="#2A1A2E" opacity={0.24} transform="translate(9 13)" />}
    <path d={d} fill={paint(L, c)} stroke={L.line ?? ln} strokeWidth={lw} strokeLinejoin="round" />{children && <><clipPath id={id + "c"}><path d={d} /></clipPath><g clipPath={`url(#${id}c)`}>{children}</g></>}
  </g>;
  return <g transform={tf}>
    <radialGradient id={id} cx="0.36" cy="0.24" r="0.95"><stop offset="0" stopColor={lite(c, 0.17 * k)} /><stop offset="0.45" stopColor={c} /><stop offset="1" stopColor={mix(c, SH, 0.46 * k)} /></radialGradient>
    <path d={d} fill={`url(#${id})`} />{children && <><clipPath id={id + "c"}><path d={d} /></clipPath><g clipPath={`url(#${id}c)`}>{children}</g></>}
  </g>;
};
const Blob: React.FC<{ x: number; y: number; rx: number; ry: number; c: string; o?: number }> = ({ x, y, rx, ry, c, o = 0.5 }) => { // soft patch of colour, no filter
  const id = "b" + React.useId().replace(/:/g, "");
  if (React.useContext(LookCtx).kind !== "soft") return null; // shading belongs to the soft look only
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.5" stopColor={c} stopOpacity={o * 0.55} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>;
};
// a limb: one thick round tube, darker on its lower side
export const Tube: React.FC<{ p: [P, P, P]; w: number; c: string }> = ({ p: [a, b, e], w, c }) => {
  const L = React.useContext(LookCtx), [ln, lw0] = LINE[L.kind], lw = L.lw ?? lw0, d = (x: number, y: number) => `M${a[0] + x} ${a[1] + y}Q${b[0] + x} ${b[1] + y} ${e[0] + x} ${e[1] + y}`;
  if (L.kind !== "soft") return <g fill="none" strokeLinecap="round">{L.kind === "paper" && <path d={d(8, 12)} stroke="#2A1A2E" strokeWidth={w} opacity={0.24} />}{lw > 0 && <path d={d(0, 0)} stroke={L.line ?? ln} strokeWidth={w + lw * 2 - 2} />}<path d={d(0, 0)} stroke={paint(L, c)} strokeWidth={w - 1} /></g>;
  return <g fill="none" strokeLinecap="round">{Array.from({ length: 16 }, (_, i) => i / 15).map((q) => <path key={q} d={d(-q * w * 0.1, -q * w * 0.13)} stroke={mix(mix(c, SH, 0.3), lite(c, 0.05), Math.sqrt(q))} strokeWidth={w * (1 - q * 0.66)} />)}</g>;
};

// ---------- mouth ----------
type M = { w: number; o: number; r: number; t: number }; // half width, opening, roundness, teeth
const SHAPES: Record<string, M> = { X: { w: 34, o: 0, r: 0, t: 0 }, A: { w: 31, o: 0, r: 0, t: 0 }, B: { w: 36, o: 13, r: 0, t: 1 }, C: { w: 38, o: 27, r: 0.1, t: 0.7 }, D: { w: 38, o: 45, r: 0.3, t: 0.55 }, E: { w: 25, o: 33, r: 0.8, t: 0.15 }, F: { w: 16, o: 17, r: 1, t: 0 }, G: { w: 33, o: 9, r: 0, t: 1 }, H: { w: 35, o: 24, r: 0.1, t: 0.6 } };
export const mouthAt = (lips: Lips | undefined, t: number): M & { on: number } => {
  if (!lips) return { ...SHAPES.X, on: 0 };
  const at = (f: number) => { const v = lips.vis[f] ?? "X", s = SHAPES[v] ?? SHAPES.X, a = 0.5 + 0.5 * clamp(Number(lips.amt[f] ?? 0) / 8); return { ...s, o: s.o * a, on: v === "X" ? 0 : 1 }; };
  const f = Math.round(t * 30), v = lips.vis[f], W = v === "A" || v === "G" ? [0.06, 0.88, 0.06] : [0.24, 0.52, 0.24]; // lips really meet on m b p
  return [-1, 0, 1].reduce((s, d, i) => { const q = at(f + d), k = W[i]; return { w: s.w + q.w * k, o: s.o + q.o * k, r: s.r + q.r * k, t: s.t + q.t * k, on: s.on + q.on * k }; }, { w: 0, o: 0, r: 0, t: 0, on: 0 });
};
const Mouth: React.FC<{ x: number; y: number; f: Face; m: M & { on: number }; sq: number; skin: string }> = ({ x, y, f, m, sq, skin }) => {
  const K = React.useContext(LookCtx).kind, dk = K === "night" ? "#F2F5FF" : K === "ink" || K === "print" ? "#1D1B22" : "", inside = K === "night" ? "#F2F5FF" : K === "ink" ? "#1D1B22" : K === "print" ? "#1C1B3A" : "#5A1830";
  const id = "m" + React.useId().replace(/:/g, ""), sm = f.smile * (1 - 0.5 * m.on), grin = !m.on && f.smile > 0.9 ? 24 : !m.on && f.wide ? 30 : 0, o = m.on ? m.o : grin;
  const w = (m.w + (f.smile > 0 ? f.smile * 10 : 0) * (1 - m.r)) * (f.wide && !m.on ? 0.6 : 1), up = -sm * 11, W = w * sq;
  const line = `M${x - W} ${y + up}Q${x} ${y - up * 1.1} ${x + W} ${y + up}`;
  if (o < 2.2) return <path d={line} fill="none" stroke={dk || mix(skin, "#6B1E32", 0.72)} strokeWidth={7} strokeLinecap="round" />;
  const top = y - o * 0.2 - up * 0.3, bot = y + o * 0.95 - up * 0.4, k = lerp(0.62, 0.9, m.r);
  const d = `M${x - W} ${y + up}C${x - W * k} ${top - o * 0.22 * m.r - 4} ${x + W * k} ${top - o * 0.22 * m.r - 4} ${x + W} ${y + up}C${x + W * 0.95} ${bot + 5} ${x - W * 0.95} ${bot + 5} ${x - W} ${y + up}Z`;
  return <g><clipPath id={id}><path d={d} /></clipPath><path d={d} fill={inside} stroke={dk || mix(skin, "#A23A4C", 0.6)} strokeWidth={6} strokeLinejoin="round" />
    <g clipPath={`url(#${id})`} opacity={K === "night" ? 0 : 1}><ellipse cx={x} cy={bot + 2} rx={W * 0.72} ry={Math.max(4, o * 0.42)} fill={K === "ink" ? "#77747A" : K === "print" ? "#1C1B3A" : "#D9697A"} /><rect x={x - W * 0.8} y={top - 16} width={W * 1.6} height={16 + Math.min(13, o * 0.42)} rx={7} fill="#FFF6EE" opacity={clamp((m.on ? m.t : 1) * 1.4)} /></g></g>;
};

// ---------- cast ----------
export type Style = "older" | "sweep" | "part" | "messy" | "crop" | "curls" | "bob" | "pony" | "wavy" | "bun" | "updo" | "braids" | "beanie" | "rocker";
export type Cast = { skin: string; hair: string; iris: string; jaw: number; chin: number; brow: string; bw: number; lash?: boolean; style: Style; tash?: boolean; glasses?: boolean; hat?: string; earring?: string; stubble?: boolean };
const P0 = (skin: string, hair: string, iris: string, style: Style, o: Partial<Cast> = {}): Cast => ({ skin, hair, iris, style, jaw: 92, chin: 9, brow: mix(hair, "#2A1822", 0.25), bw: 13, ...o });
const GIRL: Partial<Cast> = { jaw: 84, chin: 6, bw: 9, lash: true };
export const CAST = {
  DAD: P0("#C98F68", "#A6A2A8", "#6B452B", "older", { jaw: 104, chin: 16, brow: "#8E8A92", bw: 19, tash: true }),
  BRETT: P0("#EDB992", "#E2B45C", "#4B7FC4", "sweep", { jaw: 98, chin: 12, brow: "#A9782F", bw: 15 }),
  IVY: P0("#F3C5A8", "#A64E33", "#2F8F88", "part", { ...GIRL, brow: "#8A3D28" }),
  ME: P0("#EEBF9C", "#54352B", "#4C9460", "messy"),
  // song1
  SAM: P0("#D9A27A", "#3A2A2E", "#6B4A2F", "beanie", { hat: "#D98A3D" }), COLE: P0("#F0C4A2", "#2B2230", "#5A7FA8", "rocker", { jaw: 106, chin: 18, bw: 19, stubble: true }), MIA: P0("#A96E4C", "#2A1C22", "#5A3A22", "bob", { ...GIRL, earring: "#E8C46A" }),
  // fire1
  FINN: P0("#EFC6A6", "#6B4330", "#4C7F60", "curls"), DEAN: P0("#F0C09A", "#D9B36A", "#4B7FC4", "crop", { jaw: 102, chin: 14, bw: 16 }), RUBY: P0("#F3C9AE", "#8A3A2A", "#3F7F78", "pony", GIRL), ELI: P0("#F3C9AE", "#8A3A2A", "#3F7F78", "messy", { jaw: 84, chin: 0, bw: 9 }),
  // twin1: one face, two haircuts
  REED: P0("#F2CDAE", "#2A2A3A", "#2A2A3A", "messy"), JACE: P0("#F2CDAE", "#2A2A3A", "#2A2A3A", "messy"), ZOE: P0("#F2CDAE", "#2A2A3A", "#2A2A3A", "bun", GIRL),
  // clock1
  THEO: P0("#D8B08C", "#30303C", "#30303C", "curls", { glasses: true }), MAYA: P0("#B98060", "#26222E", "#30303C", "braids", GIRL), RYDER: P0("#E8C0A0", "#40404C", "#30303C", "sweep", { jaw: 100, chin: 14, bw: 16 }), TEACH: P0("#E8C0A0", "#8A8A96", "#30303C", "older", { jaw: 100, chin: 12, glasses: true }),
  // deal1
  LEO: P0("#C98A62", "#3B2A2A", "#4A3222", "crop"), CLARA: P0("#F4CDB0", "#D9A24E", "#4A7F8F", "wavy", GIRL), MOM: P0("#F0C6AC", "#7A2F3E", "#5A6B7A", "updo", { ...GIRL, jaw: 88, chin: 10, earring: "#F3E3C4" }),
} satisfies Record<string, Cast>;
export type Name = keyof typeof CAST;

const Hair: React.FC<{ who: Name; t: number; back?: boolean }> = ({ who, t, back }) => {
  const LKH = React.useContext(LookCtx).kind, D: Cast = CAST[who], st = D.style, c = D.hair, s = noise(t * 0.8, 3) * 3, strands = (ds: string[]) => ds.map((d) => <path key={d} d={d} fill="none" stroke={LKH === "soft" || LKH === "paper" ? mix(c, SH, 0.3) : LKH === "night" ? "#5C7BD8" : "#1D1B22"} strokeWidth={LKH === "ink" ? 5 : 7} strokeLinecap="round" opacity={LKH === "print" ? 0 : LKH === "ink" ? 0.9 : 0.45} />);
  const bc = mix(c, SH, 0.22);
  if (back) return st === "wavy" ? <Vol c={bc} d={`M-118 -80C-176 20 ${-140 + s} 90 ${-168 + s} 180C${-150 + s} 260 -90 250 -40 236H40C90 250 ${150 + s} 260 ${168 + s} 180C${140 + s} 90 176 20 118 -80Z`} /> : st === "bob" ? <Vol c={bc} d={`M-120 -90C-150 0 -146 70 ${-128 + s} 118C-60 140 60 140 ${128 + s} 118C146 70 150 0 120 -90Z`} />
    : st === "pony" ? <Vol c={bc} d={`M60 -170C150 -210 196 -120 ${178 + s * 2} -10C${172 + s * 3} 60 ${150 + s * 3} 110 ${120 + s * 3} 140C${128 + s} 60 110 -40 60 -110Z`} /> : st === "bun" ? <Vol c={c} d="M-52 -196C-60 -262 60 -262 52 -196C46 -160 -46 -160 -52 -196Z" /> : st === "updo" ? <Vol c={bc} d="M-84 -176C-96 -276 96 -276 84 -176C60 -140 -60 -140 -84 -176Z" />
    : st === "braids" ? <>{[-1, 1].map((S) => <React.Fragment key={S}>{[0, 1, 2, 3, 4].map((k) => <Vol key={k} c={k % 2 ? c : bc} tf={`translate(${S * (116 + k * 4) + s * k * 0.6} ${10 + k * 44})`} d="M-24 0C-24 -30 24 -30 24 0C24 30 -24 30 -24 0Z" />)}</React.Fragment>)}</> : st === "rocker" ? <Vol c={bc} d={`M-116 -80C-140 -30 -142 10 ${-126 + s} 44C-100 40 -90 20 -90 -10H90C90 20 100 40 ${126 + s} 44C142 10 140 -30 116 -80Z`} />
    : st === "part" ? <Vol c={mix(c, SH, 0.22)} d={`M-122 -70C-140 60 ${-150 + s} 190 ${-120 + s} 300C-60 330 70 330 ${124 + s} 300C${152 + s} 190 140 60 122 -70Z`} /> : null;
  if (st === "older") return <Vol c={c} d="M-118 -28C-140 -110 -112 -182 -40 -196C30 -214 108 -184 122 -112C130 -76 126 -48 116 -22C108 -50 104 -74 88 -92C50 -112 -40 -116 -84 -92C-102 -74 -106 -50 -118 -28Z">{strands(["M-70 -112C-50 -160 0 -180 50 -178", "M-24 -116C0 -150 40 -160 84 -146", "M-98 -90C-96 -130 -70 -160 -40 -172"])}</Vol>;
  if (st === "sweep") return <Vol c={c} d={`M-108 -44C-124 -110 -110 -160 -70 -182C-30 -226 60 -232 112 -190C138 -166 128 -120 108 -44C104 -72 98 -90 84 -104C40 -92 -30 -96 -78 -112C-94 -92 -102 -72 -108 -44Z`}>{strands(["M-66 -120C-40 -170 20 -196 84 -190", "M-20 -108C10 -146 60 -166 108 -160", "M-92 -100C-88 -140 -60 -172 -30 -186"])}</Vol>;
  if (st === "part") return <><Vol c={c} d={`M-112 60C-146 -20 -140 -140 -70 -184C-20 -214 60 -206 100 -164C146 -112 138 0 ${116 + s} 80C112 20 106 -40 84 -84C40 -60 -10 -84 -36 -122C-52 -70 -96 -40 -112 60Z`}>{strands(["M-40 -130C-60 -80 -100 -40 -112 10", "M-20 -150C20 -110 70 -100 100 -70"])}</Vol></>;
  if (st === "crop") return <Vol c={c} d="M-110 -40C-122 -110 -104 -168 -56 -184C-10 -202 60 -200 92 -168C120 -136 122 -84 110 -40C106 -70 100 -92 90 -108C40 -126 -40 -126 -90 -108C-100 -92 -106 -70 -110 -40Z">{strands(["M-60 -130C-50 -160 -20 -180 20 -186", "M0 -132C16 -156 44 -172 78 -168"])}</Vol>;
  if (st === "bun" || st === "updo" || st === "pony" || st === "braids") return <Vol c={c} d={`M-112 -20C-132 -110 -104 -190 0 -192C104 -190 132 -110 112 -20C104 -70 84 -106 ${st === "updo" ? 40 : 6} -124C${st === "updo" ? -10 : -20} -106 -96 -84 -112 -20Z`}>{strands(["M0 -124C-20 -150 -20 -170 0 -188", "M-96 -70C-90 -120 -60 -160 -20 -182", "M96 -70C90 -120 60 -160 24 -182"])}</Vol>;
  if (st === "wavy") return <Vol c={c} d={`M-118 40C-150 -30 -140 -150 -60 -186C0 -212 80 -204 114 -150C146 -90 134 -10 ${120 + s} 50C108 0 112 -50 84 -88C50 -76 -10 -90 -40 -126C-60 -80 -106 -60 -118 40Z`}>{strands(["M-44 -132C-70 -90 -104 -50 -116 0", "M-20 -160C30 -120 80 -110 108 -60"])}</Vol>;
  if (st === "bob") return <Vol c={c} d={`M-120 70C-146 -20 -140 -130 -78 -178C-20 -210 60 -206 104 -160C146 -110 140 -10 ${122 + s} 70C96 60 100 -20 96 -72C40 -92 -40 -92 -96 -72C-100 -20 -96 60 -120 70Z`}>{strands(["M-70 -84C-60 -130 -20 -170 30 -180", "M10 -88C30 -130 60 -150 100 -146"])}</Vol>;
  if (st === "rocker") return <Vol c={c} d={`M-116 20C-144 -60 -130 -170 -50 -196C20 -222 104 -196 122 -130C134 -80 126 -30 ${114 + s} 20C108 -30 104 -64 74 -100C50 -120 20 -128 -6 -130C-50 -110 -100 -70 -116 20Z`}>{strands(["M-10 -134C-50 -110 -90 -70 -106 -20", "M10 -140C60 -130 90 -90 108 -30", "M-30 -150C-10 -180 30 -190 60 -186"])}</Vol>;
  if (st === "curls") return <>{([[-104, -60, 34], [-112, -108, 38], [-84, -156, 44], [-34, -186, 48], [24, -190, 48], [78, -164, 44], [110, -114, 38], [104, -62, 34], [-56, -122, 36], [-6, -134, 38], [46, -124, 36]] as number[][]).map(([x, y, r], i) => <Vol key={i} c={i > 7 ? c : mix(c, SH, 0.1)} d={`M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0Z`} />)}</>;
  if (st === "beanie") return <><Vol c={c} d="M-112 -20C-122 -60 -112 -96 -100 -110H100C112 -96 122 -60 112 -20C102 -54 98 -74 86 -88C40 -70 -30 -72 -84 -90C-98 -74 -102 -54 -112 -20Z" /><Vol c={D.hat!} d="M-116 -96C-124 -220 124 -220 116 -96C60 -112 -60 -112 -116 -96Z" /><Vol c={mix(D.hat!, SH, 0.18)} d="M-122 -92C-126 -132 -112 -136 0 -140C112 -136 126 -132 122 -92C60 -108 -60 -108 -122 -92Z" /></>;
  return <Vol c={c} d={`M-108 -34C-138 -110 -112 -178 -52 -188C-20 -220 40 -214 66 -190C118 -178 134 -110 108 -34C104 -64 98 -78 86 -92C70 -74 52 -76 40 -94C24 -70 -6 -72 -16 -96C-34 -70 -60 -72 -72 -90C-92 -74 -102 -60 -108 -34Z`}>{strands(["M-60 -110C-56 -150 -30 -176 6 -182", "M20 -110C20 -146 40 -168 66 -172"])}</Vol>;
};

export const Head: React.FC<{ who: Name; t: number; mood: Keyed<Mood>; turn?: number; lips?: Lips; mt?: number; seed?: number }> = ({ who, t, mood, turn = 0, lips, mt = t, seed = who.length }) => {
  const LK = React.useContext(LookCtx), pt = usePaint(), nt = LK.kind === "night", dkl = nt ? "#F2F5FF" : LK.kind === "soft" || LK.kind === "paper" ? "#4A2633" : "#1D1B22", D: Cast = CAST[who], K = keyed(t, mood, 0.35), A: Face = FACE[K.a], B: Face = FACE[K.b], g = (k: "brow" | "ang" | "lid" | "smile" | "wide" | "tear" | "blush") => lerp(A[k] ?? 0, B[k] ?? 0, K.k);
  const f: Face = { brow: g("brow"), ang: g("ang"), lid: g("lid"), smile: g("smile"), wide: g("wide") > 0.5 ? 1 : 0, tear: g("tear"), blush: g("blush") }, m = mouthAt(lips, mt);
  const bt = (t + seed * 1.7) % 3.7, blink = bt < 0.16 ? Math.sin((bt / 0.16) * Math.PI) : 0, lid = clamp(f.lid + blink * 1.1, -0.2, 1), T = turn + noise(t * 0.5, seed) * 0.06;
  const jaw = m.o * 0.42, fx = T * 34, e = (S: number) => ({ x: S * 50 + fx, k: 1 - Math.max(0, T * S) * 0.22 }), dart: P = [noise(Math.floor(t * 1.3), seed) * 3 + T * 7, noise(Math.floor(t * 1.1), seed + 5) * 2];
  const w = D.jaw, face = `M0 -176C78 -176 114 -122 112 -50C111 0 ${w + 2} 34 ${w * 0.78} ${72 + jaw * 0.7}C${w * 0.5} ${102 + jaw + D.chin} ${w * 0.24} ${112 + jaw + D.chin} 0 ${112 + jaw + D.chin}C${-w * 0.24} ${112 + jaw + D.chin} ${-w * 0.5} ${102 + jaw + D.chin} ${-w * 0.78} ${72 + jaw * 0.7}C${-w - 2} 34 -111 0 -112 -50C-114 -122 -78 -176 0 -176Z`;
  return <g>
    <Hair who={who} t={t} back />
    {[-1, 1].map((S) => <Vol key={S} c={D.skin} tf={`translate(${S * 110 - fx * 0.45} -18)`} d="M0 -32C22 -34 26 4 12 28C2 40 -12 34 -14 20C-24 0 -20 -30 0 -32Z" />)}
    <Vol d={face} c={D.skin}>
      <Blob x={-62 + fx} y={34} rx={48} ry={34} c="#E0625A" o={0.2 + 0.25 * (f.blush ?? 0)} /><Blob x={62 + fx} y={34} rx={48} ry={34} c="#E0625A" o={0.2 + 0.25 * (f.blush ?? 0)} />
      {D.stubble && <path d={`M-112 0C-100 60 -70 40 -52 ${44 + jaw * 0.3}Q0 24 52 ${44 + jaw * 0.3}C70 40 100 60 112 0V220H-112Z`} fill={D.hair} opacity={0.13} />}
      <Blob x={0} y={-150} rx={150} ry={60} c={SH} o={0.4} /><Blob x={fx} y={104 + jaw} rx={60} ry={24} c={lite(D.skin, 0.2)} o={0.4} />
    </Vol>
    {[-1, 1].map((S) => { const q = e(S), R = 27, h = 31 * (f.wide ? 1.14 : 1), id = `${who}${S}`, open = 1 - lid; return <g key={S} transform={`translate(${q.x} -24) scale(${q.k * 1.22} 1.22)`}>
      <Blob x={0} y={0} rx={50} ry={48} c={SH} o={0.2} /><clipPath id={id}><path d={`M${-R - 2} ${h * 0.12}C${-R} ${-h * open * 1.15} ${R} ${-h * open * 1.15} ${R + 2} ${h * 0.12}C${R * 0.8} ${h * lerp(0.95, 0.3, clamp(lid))} ${-R * 0.8} ${h * lerp(0.95, 0.3, clamp(lid))} ${-R - 2} ${h * 0.12}Z`} /></clipPath>
      {open > 0.1 ? <g clipPath={`url(#${id})`}><rect x={-34} y={-44} width={68} height={88} fill={nt ? "#FFFFFF" : "#FBF3EC"} /><circle cx={dart[0]} cy={dart[1] + 1} r={f.wide ? 15 : 18} fill={nt ? "#0B1030" : LK.kind === "soft" || LK.kind === "paper" ? D.iris : LK.kind === "ink" ? "#1D1B22" : pt(D.iris)} /><circle cx={dart[0]} cy={dart[1] + 1} r={f.wide ? 7 : 9.5} fill="#2A1822" /><circle cx={dart[0] - 6} cy={dart[1] - 6} r={3.6} fill="#FFF" opacity={0.75} />
        <rect x={-34} y={-h * open - 8} width={68} height={17} fill={SH} opacity={0.22} /></g> : null}
      <path d={open > 0.1 ? `M${-R - 3} ${h * 0.12}C${-R} ${-h * open * 1.15} ${R} ${-h * open * 1.15} ${R + 3} ${h * 0.12}` : `M${-R} 4Q0 ${f.smile > 0 ? -8 : 14} ${R} 4`} fill="none" stroke={dkl} strokeWidth={D.lash ? 7 : 5.5} strokeLinecap="round" />
      {D.lash && <path d={`M${S * (R + 1)} 2l${S * 9} -8`} stroke={dkl} strokeWidth={5} strokeLinecap="round" />}
      {!!f.tear && f.tear > 0.3 && <path d={`M${S * 12} ${30 + ((t * 34 + S * 20 + 40) % 70)}q-8 14 0 20q9 -6 0 -20Z`} fill="#BFE3F2" opacity={0.85 * f.tear} />}
      <path d={`M${-S * 27} ${-45 - f.brow * 0.8 + f.ang * 14}Q${S * 2} ${-57 - f.brow * 0.8} ${S * 30} ${-45 - f.brow * 0.8 - f.ang * 8}`} fill="none" stroke={nt ? "#C9D5FF" : LK.kind === "soft" || LK.kind === "paper" ? D.brow : "#1D1B22"} strokeWidth={D.bw * 0.85} strokeLinecap="round" />
    </g>; })}
    <Blob x={fx * 1.35 + 7} y={20} rx={26} ry={20} c={SH} o={0.42} /><ellipse cx={fx * 1.35} cy={13} rx={D.tash ? 22 : 13} ry={D.tash ? 16 : 10} fill={LK.kind === "soft" ? lite(mix(D.skin, "#E0625A", 0.12), 0.05) : "none"} />{LK.kind !== "soft" && !D.tash && <path d={`M${fx * 1.35 - 9} 18q9 9 18 0`} fill="none" stroke={nt ? "#8FA4E8" : LK.kind === "paper" ? mix(D.skin, SH, 0.5) : "#1D1B22"} strokeWidth={5} strokeLinecap="round" />}
    {D.glasses && <g fill="none" stroke={nt ? "#C9D5FF" : dkl} strokeWidth={6}>{[-1, 1].map((S) => <circle key={S} cx={e(S).x} cy={-22} r={46} />)}<path d={`M${fx - 5} -26h10`} /></g>}
    {D.earring && [-1, 1].map((S) => <circle key={S} cx={S * 112 - fx * 0.45} cy={30} r={8} fill={D.earring} />)}
    <Mouth x={fx * 1.1} y={62} f={f} m={m} sq={1 - Math.abs(T) * 0.12} skin={D.skin} />
    {D.tash && <Vol c={D.hair} tf={`translate(${fx * 1.2} ${40 - m.o * 0.12})`} d={`M0 -10C22 -18 54 -6 ${66 + m.w * 0.1} 22C44 18 20 16 0 12C-20 16 -44 18 ${-66 - m.w * 0.1} 22C-54 -6 -22 -18 0 -10Z`} />}
    <Hair who={who} t={t} />
  </g>;
};

export const Hand: React.FC<{ x: number; y: number; r: number; c: string; s?: number; open?: boolean }> = ({ x, y, r, c, s = 1, open }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
  {open ? [-24, -8, 8, 24].map((q, i) => <Tube key={q} c={c} w={20} p={[[q * 0.8, -16], [q, -42], [q * 1.3, -60 + Math.abs(i - 1.4) * 7]]} />) : null}
  <Tube c={c} w={21} p={[[-24, 6], [-42, -6], [-44, -26]]} /><Vol c={c} d="M-32 -14C-32 -36 32 -36 34 -12C38 22 24 38 0 38C-26 38 -34 20 -32 -14Z">{!open && [-12, 4, 19].map((q) => <path key={q} d={`M${q} -30V2`} stroke={mix(c, SH, 0.4)} strokeWidth={4} opacity={0.5} strokeLinecap="round" />)}</Vol></g>;

// upper body, head pivot at (0,0) = base of the neck. hands: [x, y, rotation, open?]
export type HandAt = [number, number, number, boolean?];
export const Person: React.FC<{ who: Name; t: number; x: number; y: number; s?: number; mood: Keyed<Mood>; turn?: number; lips?: Lips; outfit: "gown" | "varsity" | "hoodie" | "jacket" | "leather" | "tee" | "suit" | "dress" | "blazer"; col?: [string, string]; letter?: string; L: Keyed<HandAt>; R: Keyed<HandAt>; lean?: number; mt?: number; front?: React.ReactNode }> = ({ who, t, mt = t, front, x, y, s = 1, mood, turn = 0, lips, outfit, col, letter = "B", L, R, lean = 0 }) => {
  const C = col ?? { gown: ["#A9C6D6", "#A9C6D6"], varsity: ["#B23A42", "#EADFCF"], hoodie: ["#3E5682", "#3E5682"], jacket: ["#7B62A8", "#7B62A8"], leather: ["#2E2A36", "#2E2A36"], tee: ["#D8D3C8", "#D8D3C8"], suit: ["#2C3350", "#2C3350"], dress: ["#B8506A", "#B8506A"], blazer: ["#5E2F48", "#5E2F48"] }[outfit], sk = CAST[who].skin, br = Math.sin(t * 1.9) * 4, LX = React.useContext(LookCtx), cp = usePaint(), short = outfit === "gown" || outfit === "tee" || outfit === "dress";
  const amt = lips ? [-3, -2, -1, 0, 1, 2, 3].reduce((q, d) => q + Number(lips.amt[Math.round(mt * 30) + d] ?? 0), 0) / 63 : 0, nod = amt * 9, tilt = lean + noise(t * 0.6, 2) * 1.6 + amt * noise(t * 2.4, 6) * 5;
  const hand = (v: Keyed<HandAt>, S: number) => { const k = keyed(t, v as any, 0.45) as any, q = clamp(k.since / 0.45), z = k.since > 100 ? 1 : spring(t, t - k.since, 0.55); const p = [0, 1, 2].map((i) => lerp(k.a[i], k.b[i], q <= 0 ? 0 : z)); return { x: p[0] + noise(t * 1.1, S + 8) * 5, y: p[1] + noise(t * 0.9, S + 12) * 6 - amt * 14, r: p[2], open: !!k.b[3] }; };
  const arm = (S: number, v: Keyed<HandAt>) => { const h = hand(v, S), sh: P = [S * 146, 104 + br], d = Math.hypot(h.x - sh[0], h.y - sh[1]), el: P = [(sh[0] + h.x) / 2 + S * Math.max(34, 170 - d * 0.32), (sh[1] + h.y) / 2 + Math.max(20, 150 - d * 0.25)]; const mid: P = short ? [lerp(sh[0], el[0], 0.55), lerp(sh[1], el[1], 0.55)] : [h.x, h.y];
    return <g key={S}><Tube c={short ? sk : C[1]} w={short ? 58 : 92} p={[sh, el, [h.x, h.y]]} />{short && <Tube c={C[1]} w={104} p={[sh, [lerp(sh[0], mid[0], 0.6), lerp(sh[1], mid[1], 0.6)], mid]} />}<Hand x={h.x} y={h.y} r={h.r} c={sk} s={1.25} open={h.open} /></g>; };
  return <g transform={`translate(${x} ${y}) scale(${s}) rotate(${lean * 0.4})`}>
    <Vol c={sk} d="M-46 -40H46L56 70H-56Z"><Blob x={0} y={-20} rx={80} ry={50} c={SH} o={0.6} /></Vol>
    <Vol c={C[0]} d={`M-52 ${26 + br}C-120 ${36 + br} -176 ${46 + br} -196 118C-214 300 -204 700 -200 1500H200C204 700 214 300 196 118C176 ${46 + br} 120 ${36 + br} 52 ${26 + br}C30 66 -30 66 -52 ${26 + br}Z`}>
      {outfit === "varsity" && <><path d="M-62 20L-34 1500H34L62 20C30 70 -30 70 -62 20Z" fill={cp("#F3EEE6")} /><path d="M-60 24L-32 1500M60 24L32 1500" stroke={cp("#EADFCF")} strokeWidth={13} fill="none" /><text x={-112} y={190} fontSize={70} fontWeight={900} fill={cp("#F3E3C4")} fontFamily="Inter Display, Inter, sans-serif">{letter}</text></>}
      {outfit === "gown" && Array.from({ length: 34 }, (_, i) => <circle key={i} cx={-180 + (i * 67) % 370} cy={90 + (i * 83) % 560} r={6} fill="#7FA6BD" opacity={0.5} />)}
      {outfit === "hoodie" && <path d="M-22 60V190M22 60V176" stroke="#DDE3EE" strokeWidth={8} strokeLinecap="round" />}
      {(outfit === "leather" || outfit === "jacket" || outfit === "blazer") && <><path d={outfit === "blazer" ? "M-60 20L0 330L60 20Z" : "M-58 20L-26 1500H26L58 20Z"} fill={cp(outfit === "blazer" ? "#F3EADF" : "#EFE8DE")} /><path d={outfit === "blazer" ? "M-64 22L0 334L64 22M0 334V1500" : "M-60 22L-28 1500M60 22L28 1500"} fill="none" stroke={cp(mix(C[0], "#1A1020", 0.45))} strokeWidth={9} /></>}
      {outfit === "suit" && <><path d="M-64 18L0 300L64 18Z" fill={cp("#FAF6EE")} /><path d="M-15 40H15L24 230L0 270L-24 230Z" fill={cp(LX.spot ?? "#8E2C36")} /><path d="M-68 20L0 304L68 20M0 304V1500" fill="none" stroke={cp("#151A30")} strokeWidth={9} /></>}
      {outfit === "tee" && <path d="M-60 24Q0 90 60 24" fill="none" stroke={cp(mix(C[0], "#1A1020", 0.3))} strokeWidth={14} />}
      <Blob x={150} y={420} rx={150} ry={420} c={SH} o={0.4} /><Blob x={0} y={40} rx={120} ry={70} c={SH} o={0.4} />
    </Vol>
    {outfit === "varsity" && <path d={`M-64 ${30 + br}Q0 ${92 + br} 64 ${30 + br}`} fill="none" stroke={cp("#8E2C36")} strokeWidth={24} strokeLinecap="round" />}
    <g transform={`translate(0 ${-104 + br * 0.6 + nod * 0.6}) rotate(${tilt} 0 80)`}><Head who={who} t={t} mood={mood} turn={turn} lips={lips} mt={mt} /></g>
    {front}{arm(-1, L)}{arm(1, R)}
  </g>;
};

// ---------- stage: a blurred room behind, one crisp person, a soft vignette and paper grain ----------
export const Shot: React.FC<{ t: number; a: number; b: number; from?: [number, number, number]; to?: [number, number, number]; back: React.ReactNode; children: React.ReactNode; blur?: number }> = ({ t, a, b, from = [540, 960, 1], to = [540, 940, 1.06], back, children, blur = 9 }) => {
  const k = ease(t, a - 0.6, b + 0.6), [x, y, z] = [0, 1, 2].map((i) => lerp(from[i], to[i], k)), hx = noise(t * 0.5, 1) * 4, hy = noise(t * 0.45, 2) * 5;
  const L = (d: number, c: React.ReactNode, bl = 0) => <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", filter: bl ? `blur(${bl}px)` : undefined, transform: bl ? "scale(1.05)" : undefined /* the faded blur edge stays off screen */ }}><g transform={`translate(540 960) scale(${1 + (z - 1) * d}) translate(${-540 - (x - 540 + hx) * d} ${-960 - (y - 960 + hy) * d})`}>{c}</g></svg>;
  return <AbsoluteFill style={{ overflow: "hidden", background: "#C9B8B0" }}>{L(0.45, back, blur)}{L(1, children)}
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 40% 30%, rgba(255,226,180,0.20), transparent 55%), radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(60,28,60,0.34) 105%)" }} /></AbsoluteFill>;
};
export const Room: React.FC<{ t: number; wall?: string }> = ({ t, wall = "#D8C2B4" }) => <g>
  <rect x={-400} y={-400} width={1900} height={2800} fill={wall} /><rect x={-400} y={1420} width={1900} height={1000} fill={mix(wall, "#6D4C5E", 0.42)} />
  <rect x={560} y={260} width={420} height={640} rx={26} fill="#FFF3DC" /><rect x={592} y={292} width={356} height={576} rx={14} fill="#FFD9A0" /><circle cx={800} cy={640} r={110} fill="#FFF0C4" /><path d="M592 760Q700 690 800 770T948 740V868H592Z" fill="#C99A92" /><rect x={760} y={292} width={18} height={576} fill="#FFF3DC" />
  <path d={`M470 220H610Q${590 + noise(t * 0.4, 4) * 14} 640 620 1000H470Z M930 220H1080V1000H920Q${950 + noise(t * 0.4, 6) * 14} 640 930 220Z`} fill="#B9788A" />
  <rect x={40} y={420} width={250} height={300} rx={20} fill={mix(wall, "#FFFFFF", 0.4)} /><circle cx={165} cy={560} r={62} fill="#DB8E84" /></g>;
export const BedBack: React.FC = () => <><Vol c="#B7A9B8" d="M170 760Q170 700 230 700H850Q910 700 910 760V1700H170Z" /><Vol c="#F2EBE4" d="M190 860C200 780 300 760 540 760C780 760 880 780 890 860C910 1010 900 1120 870 1180H210C180 1120 170 1010 190 860Z" /></>;
export const Blanket: React.FC<{ t: number }> = ({ t }) => <><Vol c="#6F9A9A" d={`M-60 1560C160 ${1480 + Math.sin(t * 1.9) * 5} 380 1500 540 ${1488 + Math.sin(t * 1.9) * 6}C720 1500 940 1470 1140 1560V2200H-60Z`} /><path d={`M-60 1580C160 ${1500 + Math.sin(t * 1.9) * 5} 380 1520 540 ${1508 + Math.sin(t * 1.9) * 6}C720 1520 940 1490 1140 1580`} fill="none" stroke="#E9E2DA" strokeWidth={62} strokeLinecap="round" /></>;

// plain captions: 2-4 words, one weight, no outline and no jumping
export const Caption: React.FC<{ text: string; k: number }> = ({ text, k }) => <div style={{ position: "absolute", left: 90, right: 90, top: 1470, textAlign: "center", fontFamily: "'Inter Display', Inter, sans-serif", fontWeight: 800, fontSize: 74, lineHeight: 1.08, color: "#FFF9F0", letterSpacing: -1, textShadow: "0 3px 22px rgba(50,20,45,0.75), 0 2px 6px rgba(50,20,45,0.6)", opacity: clamp(k * 2), transform: `translateY(${(1 - k) * 12}px)` }}>{text}</div>;
export { clamp, dark, ease, easeOut, lerp, rnd };
export type { Keyed };

// a lifted shirt and what is under it: bandage (peel 0..1 = it comes off), or a real scar
export const BellyShot: React.FC<{ t: number; at: number; who: Name; cloth: string; jacket?: string; scar?: boolean; peel?: number }> = ({ t, at, who, cloth, jacket, scar, peel = 0 }) => {
  const k = spring(t, at, 0.7), sk = CAST[who].skin, br = Math.sin(t * 1.9) * 5, hem = lerp(1420, 760, clamp(k, 0, 1.06)) + br;
  return <g>
    <Vol c={sk} d={`M210 200C${170 - br} 700 200 1100 230 1500H850C880 1100 ${910 + br} 700 870 200Z`}><path d="M540 600V1090" stroke={mix(sk, SH, 0.35)} strokeWidth={10} opacity={0.35} strokeLinecap="round" /><Blob x={540} y={1200} rx={26} ry={34} c={SH} o={0.75} /><Blob x={860} y={900} rx={170} ry={600} c={SH} o={0.4} /></Vol>
    {scar ? <g transform="translate(390 1080) rotate(24)"><path d="M-110 0Q0 20 110 -4" stroke="#B8434A" strokeWidth={15} fill="none" strokeLinecap="round" />{[-80, -40, 0, 40, 80].map((x) => <path key={x} d={`M${x} -20L${x + 3} 24`} stroke="#6E3A46" strokeWidth={6} strokeLinecap="round" />)}</g>
      : <g transform={`translate(300 990) rotate(${peel * 70})`}><Vol c="#F4EEE4" d="M14 0H206Q220 0 220 14V136Q220 150 206 150H14Q0 150 0 136V14Q0 0 14 0Z"><path d="M42 0V150M178 0V150" stroke="#E3D3BE" strokeWidth={26} /></Vol></g>}
    <Vol c="#5B6684" d="M150 1460Q540 1530 930 1460L980 2300H100Z" />
    <Vol c={cloth} d={`M190 -100H890V${hem - 40}Q720 ${hem + 26} 540 ${hem}Q350 ${hem + 26} 190 ${hem - 40}Z`}>{[300, 430, 560, 690, 800].map((x, i) => <Blob key={x} x={x} y={hem - 150 + (i % 2) * 40} rx={34} ry={170} c={SH} o={0.3 * clamp(k)} />)}</Vol>
    {jacket && <><Vol c={jacket} d="M60 -100H330C250 500 250 1100 280 2500H20Z" /><Vol c={jacket} d="M1020 -100H750C830 500 830 1100 800 2500H1060Z" /></>}
    <Tube c={jacket ? "#EADFCF" : cloth} w={150} p={[[1130, 1160], [980, 980], [760, hem - 20]]} /><Hand x={712} y={hem - 26} r={-70} c={sk} s={2} />
  </g>;
};
