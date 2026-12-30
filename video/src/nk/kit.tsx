// lockedin's own drawing kit (2026-12-27): one skeleton, three looks, picked with <Look.Provider value="noir|paper|soft">.
// noir = night, two flat tones and one warm light. paper = cut paper with soft shadows. soft = rounded, matte, pastel.
// Rules it follows (youtube/hq-animation.md "Easy to follow"): one person per shot, plain captions, no shine, calm backs.
// Everything is a pure function of t. Mouths read lips.vis + lips.amt (tts/visemes.py).
import React from "react";
import { AbsoluteFill } from "remotion";
import { clamp, ease, easeOut, Keyed, keyed, lerp, lite, mix, noise, rnd, spring } from "../hq/core";
export { clamp, ease, easeOut, keyed, lerp, lite, mix, noise, rnd, spring };
export type { Keyed };

export type P = [number, number];
export type LookName = "noir" | "paper" | "soft";
export const Look = React.createContext<LookName>("soft");
const useLook = () => React.useContext(Look);
// ends on "_": without it id "r1" + "c" was the same name as id "r1c" (one photo lost its hair, 2026-12-30)
const useId = (p: string) => p + React.useId().replace(/[^\w]/g, "") + "_";
export const LAMP = "#FFB061", NAVY = "#131B45", PLUM = "#5B2F55";

// ---------- one shape, three materials ----------
export const Sh: React.FC<{ d: string; c: string; tf?: string; k?: number; lift?: number; children?: React.ReactNode }> = ({ d, c, tf, k = 1, lift = 1, children }) => {
  const look = useLook(), id = useId("s");
  const kids = children ? <><clipPath id={id + "c"}><path d={d} /></clipPath><g clipPath={`url(#${id}c)`}>{children}</g></> : null;
  if (look === "paper") return <g transform={tf}>{lift > 0 && [[5, 7, 0.16], [10, 15, 0.1]].map(([x, y, o]) => <path key={x} d={d} transform={`translate(${x * lift} ${y * lift})`} fill="#3A1E2E" opacity={o} />)}<path d={d} fill={c} stroke={lite(c, 0.16)} strokeWidth={2} />{kids}</g>;
  if (look === "noir") return <g transform={tf}><path d={d} fill={mix(c, NAVY, 0.62)} /><clipPath id={id}><path d={d} /></clipPath><g clipPath={`url(#${id})`}><path d={d} transform={`translate(${-20 * k} ${-8 * k})`} fill={mix(mix(c, LAMP, 0.16), NAVY, 0.1)} /></g>{kids}</g>;
  return <g transform={tf}><radialGradient id={id} cx="0.36" cy="0.24" r="0.95"><stop offset="0" stopColor={lite(c, 0.16 * k)} /><stop offset="0.5" stopColor={c} /><stop offset="1" stopColor={mix(c, PLUM, 0.38 * k)} /></radialGradient><path d={d} fill={`url(#${id})`} />{kids}</g>;
};
export const circ = (x: number, y: number, r: number, ry = r) => `M${x - r} ${y}A${r} ${ry} 0 1 1 ${x + r} ${y}A${r} ${ry} 0 1 1 ${x - r} ${y}Z`;
export const box = (x: number, y: number, w: number, h: number, r = 0) => `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`;
export const Glow: React.FC<{ x: number; y: number; r: number; ry?: number; c: string; o?: number }> = ({ x, y, r, ry = r, c, o = 0.5 }) => { const id = useId("g"); return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.5" stopColor={c} stopOpacity={o * 0.4} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry} fill={`url(#${id})`} /></>; };
// a limb with a real elbow or knee
export const Limb: React.FC<{ p: P[]; w: number; c: string }> = ({ p, w, c }) => {
  const look = useLook(), d = "M" + p.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L"), q = { d, fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;
  if (look === "paper") return <g>{[[5, 7, 0.16], [9, 13, 0.1]].map(([x, y, o]) => <path key={x} {...q} transform={`translate(${x} ${y})`} stroke="#3A1E2E" opacity={o} strokeWidth={w} />)}<path {...q} stroke={c} strokeWidth={w} /></g>;
  if (look === "noir") return <g><path {...q} stroke={mix(c, NAVY, 0.62)} strokeWidth={w} /><path {...q} transform={`translate(${-w * 0.12} ${-w * 0.05})`} stroke={mix(mix(c, LAMP, 0.16), NAVY, 0.1)} strokeWidth={w * 0.74} /></g>;
  return <g>{Array.from({ length: 13 }, (_, i) => i / 12).map((k) => <path key={k} {...q} transform={`translate(${-k * w * 0.08} ${-k * w * 0.1})`} stroke={mix(mix(c, PLUM, 0.26), lite(c, 0.05), k)} strokeWidth={w * (1 - k * 0.55)} />)}</g>;
};

// ---------- faces ----------
export type Lips = { vis: string; amt: string };
type Face = { brow: number; ang: number; lid: number; smile: number; wide?: number; tear?: number; blush?: number }; // ang > 0 angry, < 0 sad; lid 0 open .. 1 shut
export const FACE = {
  calm: { brow: 0, ang: 0, lid: 0.12, smile: 0.15 }, joy: { brow: 14, ang: -0.1, lid: 0.28, smile: 1, blush: 1 }, warm: { brow: 8, ang: -0.3, lid: 0.2, smile: 0.7, blush: 0.9 },
  moved: { brow: 12, ang: -0.6, lid: 0.12, smile: 0.4, tear: 1, blush: 0.8 }, smug: { brow: 5, ang: 0.15, lid: 0.4, smile: 0.8 }, cold: { brow: -8, ang: 0.45, lid: 0.32, smile: -0.25 },
  angry: { brow: -13, ang: 0.85, lid: 0.2, smile: -0.75 }, shock: { brow: 26, ang: -0.15, lid: -0.12, smile: -0.1, wide: 1 }, scared: { brow: 20, ang: -0.7, lid: -0.05, smile: -0.5, wide: 1 },
  sad: { brow: 6, ang: -0.75, lid: 0.32, smile: -0.7 }, cry: { brow: 8, ang: -0.85, lid: 0.3, smile: -0.85, tear: 1, blush: 0.7 }, worry: { brow: 10, ang: -0.55, lid: 0.06, smile: -0.4 }, brave: { brow: -4, ang: 0.35, lid: 0.08, smile: 0.05 }, asleep: { brow: 2, ang: -0.1, lid: 1.05, smile: 0 },
} satisfies Record<string, Face>;
export type Mood = keyof typeof FACE;

type M = { w: number; o: number; r: number; t: number; on: number }; // half width, opening, roundness, teeth, speaking
const SHAPE: Record<string, [number, number, number, number]> = { X: [33, 0, 0, 0], A: [30, 0, 0, 0], B: [36, 14, 0, 1], C: [37, 28, 0.1, 0.7], D: [37, 45, 0.3, 0.55], E: [25, 33, 0.8, 0.15], F: [16, 17, 1, 0], G: [32, 9, 0, 1], H: [34, 24, 0.1, 0.6] };
export const mouthAt = (lips: Lips | undefined, t: number): M => {
  if (!lips) return { w: 33, o: 0, r: 0, t: 0, on: 0 };
  const f = Math.round(t * 30), v0 = lips.vis?.[f], K = v0 === "A" || v0 === "G" ? [0.06, 0.88, 0.06] : [0.24, 0.52, 0.24], z = [0, 0, 0, 0, 0]; // lips really meet on m b p
  [-1, 0, 1].forEach((d, i) => { const v = lips.vis?.[f + d] ?? "X", s = SHAPE[v] ?? SHAPE.X, a = 0.5 + 0.5 * clamp(Number(lips.amt?.[f + d] ?? 0) / 8); [s[0], s[1] * a, s[2], s[3], v === "X" ? 0 : 1].forEach((q, j) => { z[j] += q * K[i]; }); });
  return { w: z[0], o: z[1], r: z[2], t: z[3], on: z[4] };
};
const Mouth: React.FC<{ x: number; y: number; f: Face; m: M; sq: number; skin: string }> = ({ x, y, f, m, sq, skin }) => {
  const id = useId("m"), look = useLook(), ink = look === "noir" ? "#1B1030" : "#5A1830", sm = f.smile * (1 - 0.5 * m.on), o = m.on > 0.05 ? m.o : f.smile > 0.9 ? 24 : f.wide ? 26 : 0;
  const W = (m.w + Math.max(0, f.smile) * 10 * (1 - m.r)) * (f.wide && m.on < 0.05 ? 0.6 : 1) * sq, up = -sm * 11;
  if (o < 2.2) return <path d={`M${x - W} ${y + up}Q${x} ${y - up * 1.1} ${x + W} ${y + up}`} fill="none" stroke={mix(skin, "#5B1630", 0.72)} strokeWidth={7} strokeLinecap="round" />;
  const top = y - o * 0.2 - up * 0.3, bot = y + o * 0.95 - up * 0.4, k = lerp(0.62, 0.9, m.r), d = `M${x - W} ${y + up}C${x - W * k} ${top - o * 0.22 * m.r - 4} ${x + W * k} ${top - o * 0.22 * m.r - 4} ${x + W} ${y + up}C${x + W * 0.95} ${bot + 5} ${x - W * 0.95} ${bot + 5} ${x - W} ${y + up}Z`;
  return <g><clipPath id={id}><path d={d} /></clipPath><path d={d} fill={ink} stroke={mix(skin, "#8E2F44", 0.6)} strokeWidth={5} strokeLinejoin="round" />
    <g clipPath={`url(#${id})`}><ellipse cx={x} cy={bot + 2} rx={W * 0.72} ry={Math.max(4, o * 0.4)} fill="#D3606F" /><rect x={x - W * 0.8} y={top - 16} width={W * 1.6} height={16 + Math.min(13, o * 0.42)} rx={7} fill="#FFF6EE" opacity={clamp((m.on > 0.05 ? m.t : 1) * 1.4)} /></g></g>;
};

// ---------- cast (this account only) ----------
export type HairName = "messy" | "pony" | "slick" | "curls" | "quiff" | "hat" | "cap" | "mop" | "buns" | "long";
export type Outfit = "hoodie" | "blazer" | "blouse" | "gown" | "denim" | "polo" | "vest" | "overalls" | "apron" | "dress" | "top";
type Cast = { skin: string; hair: string; iris: string; style: HairName; jaw: number; chin: number; bw: number; lash?: boolean; glasses?: string; freckles?: boolean; stache?: boolean; hat?: string; mask?: string; band?: string; fit: Outfit; cloth: [string, string] };
export const CAST = {
  // lift
  SAM: { skin: "#C98A62", hair: "#2C2430", iris: "#5A3A28", style: "messy", jaw: 88, chin: 8, bw: 14, fit: "hoodie", cloth: ["#5E7FA8", "#5E7FA8"] },
  MAYA: { skin: "#E9B48F", hair: "#3A2238", iris: "#4A3040", style: "pony", jaw: 80, chin: 6, bw: 10, lash: true, fit: "blouse", cloth: ["#F2E3D2", "#F2E3D2"] },
  DEREK: { skin: "#F1C3A0", hair: "#C48A48", iris: "#5F86A8", style: "slick", jaw: 104, chin: 18, bw: 15, fit: "blazer", cloth: ["#8A3445", "#8A3445"] },
  // auction
  FINN: { skin: "#F0BC92", hair: "#8A4B2A", iris: "#3E7A5E", style: "cap", hat: "#D9553F", jaw: 90, chin: 6, bw: 13, freckles: true, fit: "overalls", cloth: ["#3F6C93", "#F0DFC2"] },
  RUBY: { skin: "#A9694A", hair: "#4B2230", iris: "#5B3524", style: "curls", jaw: 84, chin: 5, bw: 10, lash: true, fit: "denim", cloth: ["#7FA3BF", "#7FA3BF"] },
  PRESTON: { skin: "#F6D0B4", hair: "#EBD08A", iris: "#6C93B8", style: "quiff", jaw: 94, chin: 14, bw: 12, fit: "polo", cloth: ["#E88BA0", "#E88BA0"] },
  SELLER: { skin: "#DDA27C", hair: "#8C7D74", iris: "#5A4636", style: "hat", hat: "#C79A5B", jaw: 108, chin: 14, bw: 18, stache: true, fit: "vest", cloth: ["#7A5138", "#EFE4CF"] },
  // party
  OLLIE: { skin: "#F4C5A2", hair: "#C9683A", iris: "#5C8A56", style: "mop", jaw: 92, chin: 4, bw: 13, freckles: true, fit: "apron", cloth: ["#F3EBDD", "#F3EBDD"] },
  LILA: { skin: "#B97B55", hair: "#33202E", iris: "#5A3524", style: "buns", jaw: 86, chin: 3, bw: 10, lash: true, glasses: "#E3A93B", fit: "dress", cloth: ["#F2C14E", "#F2C14E"] },
  PAIGE: { skin: "#F8D3BC", hair: "#EAC27A", iris: "#5E8FB8", style: "long", jaw: 82, chin: 9, bw: 9, lash: true, fit: "top", cloth: ["#A273C9", "#A273C9"] },
  // hear (series)
  NICO: { skin: "#D9A077", hair: "#2B2230", iris: "#4A3426", style: "mop", jaw: 90, chin: 5, bw: 13, fit: "hoodie", cloth: ["#E8833A", "#E8833A"] },
  ELLIE: { skin: "#F6CDB2", hair: "#A8432C", iris: "#4E8A6A", style: "long", jaw: 83, chin: 6, bw: 10, lash: true, freckles: true, fit: "dress", cloth: ["#4FA39A", "#4FA39A"] },
  BLAKE: { skin: "#EBB994", hair: "#3B2A24", iris: "#4B5A6B", style: "slick", jaw: 104, chin: 17, bw: 16, fit: "blazer", cloth: ["#5B3E8C", "#5B3E8C"] },
  // hotdog (series): JADEM = Jade with her robber mask on
  JADE: { skin: "#A9694A", hair: "#2A1C2C", iris: "#5B3524", style: "curls", jaw: 83, chin: 5, bw: 11, lash: true, fit: "hoodie", cloth: ["#3F8C7A", "#3F8C7A"] },
  JADEM: { skin: "#A9694A", hair: "#2A1C2C", iris: "#5B3524", style: "curls", jaw: 83, chin: 5, bw: 11, lash: true, mask: "#1B1426", fit: "hoodie", cloth: ["#3F8C7A", "#3F8C7A"] },
  BOSS: { skin: "#F3D3BE", hair: "#D8D2DC", iris: "#5F7E98", style: "buns", jaw: 92, chin: 12, bw: 9, lash: true, glasses: "#D2483E", fit: "blazer", cloth: ["#7A2F55", "#7A2F55"] },
  GUS: { skin: "#E3AE86", hair: "#6B3A22", iris: "#3E7A5E", style: "messy", jaw: 90, chin: 6, bw: 14, fit: "hoodie", cloth: ["#D9553F", "#D9553F"] },
  // forgot (series)
  LEO: { skin: "#8F5539", hair: "#241A22", iris: "#4A2E20", style: "mop", jaw: 90, chin: 7, bw: 14, fit: "hoodie", cloth: ["#F2C14E", "#F2C14E"] },
  MIA: { skin: "#F2C7A8", hair: "#3B2A3E", iris: "#5A7E9C", style: "pony", jaw: 82, chin: 4, bw: 10, lash: true, band: "#FFF6EA", fit: "gown", cloth: ["#A9C6D6", "#A9C6D6"] },
  MIA0: { skin: "#F2C7A8", hair: "#3B2A3E", iris: "#5A7E9C", style: "pony", jaw: 82, chin: 4, bw: 10, lash: true, fit: "dress", cloth: ["#7FB6A0", "#7FB6A0"] }, // before the fall
  TYLER: { skin: "#E8AE82", hair: "#D9A44E", iris: "#4E8FA8", style: "messy", jaw: 102, chin: 15, bw: 14, fit: "polo", cloth: ["#E2675C", "#E2675C"] },
  DOC: { skin: "#D9A077", hair: "#B9B2BC", iris: "#4A3A34", style: "slick", jaw: 98, chin: 12, bw: 17, stache: true, fit: "blazer", cloth: ["#F4F1EC", "#F4F1EC"] },
} satisfies Record<string, Cast>;
export type Name = keyof typeof CAST;

const CURL_B: [number, number, number][] = [[-118, -120, 56], [118, -120, 56], [-146, -50, 58], [146, -50, 58], [-150, 26, 56], [150, 26, 56], [-124, 92, 50], [124, 92, 50], [-70, -190, 58], [70, -190, 58], [0, -214, 60]];
const CURL_F: [number, number, number][] = [[-92, -128, 40], [-48, -158, 42], [4, -166, 42], [54, -156, 42], [96, -124, 40], [-112, -84, 28], [112, -84, 28]];
const Strands: React.FC<{ c: string; ds: string[] }> = ({ c, ds }) => <>{ds.map((d) => <path key={d} d={d} fill="none" stroke={mix(c, "#2A1430", 0.35)} strokeWidth={6} strokeLinecap="round" opacity={0.4} />)}</>;
const Hair: React.FC<{ who: Name; t: number; back?: boolean }> = ({ who, t, back }) => {
  const D: Cast = CAST[who], c = D.hair, s = noise(t * 0.8, 3) * 5, bc = mix(c, "#1E1026", 0.25);
  if (back) switch (D.style) {
    case "pony": return <Sh c={bc} d={`M30 -196C150 -240 ${222 + s} -120 ${200 + s} 20C${194 + s} 90 ${168 + s * 2} 130 ${150 + s * 2} 170C130 110 142 40 118 -20C98 -90 70 -130 30 -196Z`} />;
    case "curls": return <>{CURL_B.map(([x, y, r], i) => <Sh key={i} c={bc} d={circ(x + noise(t * 0.7, i) * 3, y, r)} lift={0.6} />)}</>;
    case "buns": return <>{[-1, 1].map((S) => <Sh key={S} c={c} d={circ(S * 96, -202 + s * 0.3, 54)} />)}<Sh c={bc} d="M-112 -60C-130 20 -120 70 -96 92H96C120 70 130 20 112 -60Z" /></>;
    case "long": return <Sh c={bc} d={`M-118 -90C-150 60 ${-146 + s} 230 ${-122 + s} 340C-60 362 60 362 ${122 + s} 340C${146 + s} 230 150 60 118 -90Z`} />;
    default: return null;
  }
  switch (D.style) {
    case "messy": return <Sh c={c} d="M-114 -14C-142 -110 -120 -190 -54 -196C-22 -234 48 -228 76 -200C132 -188 142 -100 114 -14C110 -56 102 -82 86 -100C66 -76 46 -80 30 -106C10 -76 -20 -78 -34 -110C-54 -80 -80 -84 -92 -98C-106 -76 -110 -48 -114 -14Z"><Strands c={c} ds={["M-60 -118C-60 -156 -34 -184 4 -190", "M30 -112C28 -150 46 -176 72 -180"]} /></Sh>;
    case "pony": return <Sh c={c} d="M-114 -8C-130 -120 -92 -204 0 -206C94 -204 130 -120 114 -8C108 -72 88 -112 38 -138C-10 -104 -68 -100 -96 -72C-106 -52 -110 -30 -114 -8Z"><Strands c={c} ds={["M34 -140C70 -160 96 -150 110 -110", "M20 -140C-20 -110 -70 -106 -100 -76"]} /></Sh>;
    case "slick": return <Sh c={c} d="M-113 -36C-126 -130 -102 -200 -20 -214C62 -226 130 -184 115 -36C108 -84 98 -112 80 -130C30 -152 -40 -152 -82 -128C-100 -108 -106 -78 -113 -36Z"><Strands c={c} ds={["M-60 -140C-50 -176 -20 -196 20 -200", "M-14 -148C0 -178 30 -194 66 -190", "M36 -146C50 -168 74 -178 96 -168"]} /></Sh>;
    case "curls": return <>{CURL_F.map(([x, y, r], i) => <Sh key={i} c={c} d={circ(x, y, r)} lift={0.6} />)}</>;
    case "quiff": return <Sh c={c} d="M-110 -44C-124 -110 -112 -160 -72 -184C-34 -236 66 -244 118 -196C142 -170 130 -120 110 -44C104 -74 98 -92 84 -106C40 -94 -30 -98 -78 -114C-94 -94 -104 -72 -110 -44Z"><Strands c={c} ds={["M-66 -122C-40 -176 20 -204 88 -196", "M-20 -112C10 -150 60 -172 112 -164"]} /></Sh>;
    case "hat": return <><Sh c={c} d="M-114 -70C-120 -20 -112 20 -100 40C-96 0 -94 -40 -90 -84ZM114 -70C120 -20 112 20 100 40C96 0 94 -40 90 -84Z" lift={0} /><Sh c={D.hat!} d="M-96 -96C-104 -200 -80 -246 -34 -240C-10 -226 10 -226 34 -240C80 -246 104 -200 96 -96Z" /><path d="M-97 -128Q0 -104 97 -128L96 -96Q0 -74 -96 -96Z" fill={mix(D.hat!, "#3A1E1E", 0.55)} /><Sh c={mix(D.hat!, "#6B3E1E", 0.12)} d="M-186 -112C-150 -84 -60 -108 0 -108C60 -108 150 -84 186 -112C170 -62 70 -70 0 -70C-70 -70 -170 -62 -186 -112Z" /></>;
    case "cap": return <><Sh c={c} d="M-114 -96C-130 -50 -122 0 -108 20C-104 -10 -100 -40 -88 -84ZM114 -96C130 -50 122 0 108 20C104 -10 100 -40 88 -84ZM-80 -96L-60 -58L-34 -92L-8 -62L18 -94Z" lift={0.4} /><Sh c={D.hat!} d="M-118 -84C-122 -196 -60 -228 0 -228C60 -228 122 -196 118 -84Z"><path d="M0 -230V-90" stroke={mix(D.hat!, "#3A1010", 0.3)} strokeWidth={4} opacity={0.5} /></Sh><Sh c={mix(D.hat!, "#3A1010", 0.14)} d="M-128 -92C-90 -136 90 -136 128 -92C140 -70 100 -72 0 -78C-100 -72 -140 -70 -128 -92Z" /></>;
    case "mop": return <Sh c={c} d="M-118 6C-150 -90 -130 -196 -50 -204C-10 -236 70 -222 94 -190C146 -160 142 -70 116 6C116 -30 110 -56 100 -72C88 -50 66 -52 56 -74C44 -46 14 -46 4 -74C-10 -46 -40 -48 -50 -76C-64 -50 -88 -54 -98 -72C-110 -50 -114 -26 -118 6Z"><Strands c={c} ds={["M-50 -80C-56 -130 -30 -170 10 -184", "M4 -78C4 -130 30 -160 60 -172", "M56 -78C62 -116 80 -140 104 -146"]} /></Sh>;
    case "buns": return <Sh c={c} d="M-116 12C-136 -110 -96 -206 0 -208C96 -206 136 -110 116 12C112 -48 92 -96 6 -152C-88 -96 -112 -48 -116 12Z"><Strands c={c} ds={["M4 -200V-154", "M-20 -146C-70 -120 -96 -80 -108 -40", "M30 -146C76 -120 98 -80 108 -40"]} /></Sh>;
    case "long": return <Sh c={c} d={`M-122 150C-146 20 -146 -200 0 -210C146 -200 146 20 ${122 + s} 150C118 40 112 -50 56 -120C30 -146 10 -160 -8 -168C-20 -130 -70 -96 -96 -60C-110 -20 -116 60 -122 150Z`}><Strands c={c} ds={["M-10 -168C-50 -150 -96 -110 -112 -50", "M20 -160C80 -120 112 -40 118 40"]} /></Sh>;
  }
};

export const Head: React.FC<{ who: Name; t: number; mood: Keyed<Mood>; turn?: number; lips?: Lips; bg?: boolean; gaze?: P }> = ({ who, t, mood, turn = 0, lips, gaze = [0, 0] }) => {
  const look = useLook(), D: Cast = CAST[who], seed = who.length + who.charCodeAt(0), K = keyed(t, mood, 0.3), A: Face = FACE[K.a], B: Face = FACE[K.b], g = (k: keyof Face) => lerp(A[k] ?? 0, B[k] ?? 0, K.k);
  const f: Face = { brow: g("brow"), ang: g("ang"), lid: g("lid"), smile: g("smile"), wide: g("wide") > 0.5 ? 1 : 0, tear: g("tear"), blush: g("blush") }, m = mouthAt(lips, t), id = useId("h");
  const bt = (t + seed * 1.7) % 3.7, lid = clamp(f.lid + (bt < 0.16 ? Math.sin((bt / 0.16) * Math.PI) * 1.1 : 0), -0.2, 1), T = turn + noise(t * 0.5, seed) * 0.05, fx = T * 36, jaw = m.o * 0.42, w = D.jaw, ch = 112 + jaw + D.chin;
  const face = look === "noir" ? `M0 -176C78 -176 112 -122 110 -50C108 0 ${w + 4} 30 ${w * 0.84} ${66 + jaw * 0.7}L${w * 0.42} ${ch - 4}Q0 ${ch + 8} ${-w * 0.42} ${ch - 4}L${-w * 0.84} ${66 + jaw * 0.7}C${-w - 4} 30 -108 0 -110 -50C-112 -122 -78 -176 0 -176Z`
    : `M0 -176C78 -176 114 -122 112 -50C111 0 ${w + 4} 34 ${w * 0.8} ${72 + jaw * 0.7}C${w * 0.52} ${ch - 10} ${w * 0.24} ${ch} 0 ${ch}C${-w * 0.24} ${ch} ${-w * 0.52} ${ch - 10} ${-w * 0.8} ${72 + jaw * 0.7}C${-w - 4} 34 -111 0 -112 -50C-114 -122 -78 -176 0 -176Z`;
  const E = look === "noir" ? 1.02 : look === "paper" ? 1.1 : 1.24, white = look === "noir" ? "#E9DDD0" : "#FFF8F0", lidC = look === "noir" ? "#1A1236" : "#3E2030", dx = noise(Math.floor(t * 1.3), seed) * 3 + T * 8 + gaze[0], dy = noise(Math.floor(t * 1.1), seed + 5) * 2 + gaze[1];
  return <g>
    {[-1, 1].map((S) => <Sh key={S} c={D.skin} lift={0.4} tf={`translate(${S * 110 - fx * 0.45} -18)`} d="M0 -32C22 -34 26 4 12 28C2 40 -12 34 -14 20C-24 0 -20 -30 0 -32Z" />)}
    <Sh d={face} c={D.skin} lift={0.6}>
      {look !== "noir" && [-62, 62].map((x) => look === "paper" ? <circle key={x} cx={x + fx} cy={34} r={24} fill="#E2675C" opacity={0.18 + 0.3 * (f.blush ?? 0)} /> : <Glow key={x} x={x + fx} y={34} r={48} ry={34} c="#E0625A" o={0.2 + 0.25 * (f.blush ?? 0)} />)}
      {D.freckles && [-78, -62, -48, 48, 62, 78].map((x, i) => <circle key={x} cx={x + fx} cy={24 + (i % 2) * 12} r={4} fill={mix(D.skin, "#8A3E1E", 0.5)} opacity={0.7} />)}
      {look === "soft" && <Glow x={0} y={-150} r={150} ry={60} c={PLUM} o={0.35} />}
    </Sh>
    {D.mask && <path d={`M${-112 + fx * 0.3} -62Q${fx} -84 ${112 + fx * 0.3} -62L${108 + fx * 0.3} 0Q${50 + fx} 34 ${12 + fx} 0H${-12 + fx}Q${-50 + fx} 34 ${-108 + fx * 0.3} 0Z`} fill={D.mask} />}
    {[-1, 1].map((S) => { const R = 27, h = 31 * (f.wide ? 1.14 : 1), open = 1 - lid, k = 1 - Math.max(0, T * S) * 0.22; return <g key={S} transform={`translate(${S * 50 + fx} -24) scale(${k * E} ${E})`}>
      <clipPath id={id + S}><path d={`M${-R - 2} ${h * 0.12}C${-R} ${-h * open * 1.15} ${R} ${-h * open * 1.15} ${R + 2} ${h * 0.12}C${R * 0.8} ${h * lerp(0.95, 0.3, clamp(lid))} ${-R * 0.8} ${h * lerp(0.95, 0.3, clamp(lid))} ${-R - 2} ${h * 0.12}Z`} /></clipPath>
      {open > 0.1 && <g clipPath={`url(#${id}${S})`}><rect x={-34} y={-44} width={68} height={88} fill={white} /><circle cx={dx} cy={dy + 1} r={f.wide ? 14 : 18} fill={look === "paper" ? "#2E1B28" : D.iris} />{look !== "paper" && <circle cx={dx} cy={dy + 1} r={f.wide ? 7 : 9.5} fill="#22121F" />}<circle cx={dx - 6} cy={dy - 6} r={3.4} fill="#FFF" opacity={0.8} /></g>}
      <path d={open > 0.1 ? `M${-R - 3} ${h * 0.12}C${-R} ${-h * open * 1.15} ${R} ${-h * open * 1.15} ${R + 3} ${h * 0.12}` : `M${-R} 4Q0 ${f.smile > 0.5 ? -8 : 14} ${R} 4`} fill="none" stroke={lidC} strokeWidth={D.lash ? 7.5 : 5.5} strokeLinecap="round" />
      {D.lash && <path d={`M${S * (R + 1)} 2l${S * 10} -9`} stroke={lidC} strokeWidth={5} strokeLinecap="round" />}
      {!!f.tear && f.tear > 0.3 && <path d={`M${S * 12} ${30 + ((t * 34 + S * 20 + 40) % 74)}q-9 16 0 23q10 -7 0 -23Z`} fill={look === "noir" ? "#9FC4E8" : "#A9D6EC"} opacity={0.9 * f.tear} />}
      <path d={`M${-S * 27} ${-46 - f.brow * 0.8 + f.ang * 14}Q${S * 2} ${-58 - f.brow * 0.8} ${S * 30} ${-46 - f.brow * 0.8 - f.ang * 8}`} fill="none" stroke={mix(D.hair, "#1E1026", 0.3)} strokeWidth={D.bw * 0.85} strokeLinecap="round" />
    </g>; })}
    {D.glasses && <g fill="none" stroke={D.glasses} strokeWidth={8}>{[-1, 1].map((S) => <circle key={S} cx={S * 52 + fx * 1.05} cy={-22} r={47} />)}<path d={`M${-6 + fx} -26Q${fx} -34 ${6 + fx} -26`} /></g>}
    {look === "soft" ? <><Glow x={fx * 1.35 + 7} y={20} r={26} ry={20} c={PLUM} o={0.4} /><ellipse cx={fx * 1.35} cy={13} rx={13} ry={10} fill={lite(mix(D.skin, "#E0625A", 0.12), 0.05)} /></>
      : <path d={look === "noir" ? `M${fx * 1.35 + 4} -22L${fx * 1.35 + 20} 20Q${fx * 1.35} 28 ${fx * 1.35 - 12} 20Z` : `M${fx * 1.35 - 13} 20Q${fx * 1.35} -8 ${fx * 1.35 + 13} 20Q${fx * 1.35} 30 ${fx * 1.35 - 13} 20Z`} fill={look === "noir" ? mix(D.skin, NAVY, 0.6) : mix(D.skin, "#C4573F", 0.35)} />}
    <Mouth x={fx * 1.1} y={62} f={f} m={m} sq={1 - Math.abs(T) * 0.12} skin={D.skin} />
    {D.stache && <Sh c={D.hair} lift={0.4} tf={`translate(${fx * 1.2} ${36 - m.o * 0.12})`} d="M0 -12C30 -22 70 -8 84 24C54 18 24 18 0 12C-24 18 -54 18 -84 24C-70 -8 -30 -22 0 -12Z" />}
    <Hair who={who} t={t} />
    {D.band && <Sh c={D.band} lift={0.4} d="M-122 -86C-80 -130 80 -130 122 -86L120 -132C80 -176 -80 -176 -120 -132Z"><path d="M-90 -100L-60 -150M-10 -112L16 -164M60 -106L88 -146" stroke="#D8CFC4" strokeWidth={6} /></Sh>}
  </g>;
};

// ---------- hands and bodies ----------
export type Pose = "fist" | "open" | "point" | "hold";
export const Hand: React.FC<{ x: number; y: number; r: number; c: string; s?: number; pose?: Pose }> = ({ x, y, r, c, s = 1, pose = "fist" }) => { const cl = mix(c, "#4A1E3A", 0.35); return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
  {pose === "open" && [-25, -8, 9, 25].map((q, i) => <Limb key={q} c={c} w={19} p={[[q * 0.8, -16], [q, -42], [q * 1.3, -60 + Math.abs(i - 1.4) * 7]]} />)}
  {pose === "point" && <Limb c={c} w={20} p={[[-18, -16], [-20, -50], [-20, -74]]} />}
  <Limb c={c} w={21} p={pose === "hold" ? [[-22, 10], [-38, -8], [-30, -30]] : [[-24, 6], [-42, -6], [-44, -26]]} />
  <Sh c={c} lift={0.3} k={0.5} d="M-32 -14C-32 -36 32 -36 34 -12C38 22 24 38 0 38C-26 38 -34 20 -32 -14Z">{pose !== "open" && [-12, 4, 19].map((q) => <path key={q} d={`M${q} -30V2`} stroke={cl} strokeWidth={4} opacity={0.5} strokeLinecap="round" />)}</Sh></g>; };
export type HandAt = [number, number, number, Pose?]; // x, y from the neck, rotation, shape
const reach = (a: P, b: P, l1: number, l2: number, side: number): P => { // where the elbow goes
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.max(1, Math.hypot(dx, dy)), D = Math.min(d, l1 + l2 - 1), q = (l1 * l1 - l2 * l2 + D * D) / (2 * D), h = Math.sqrt(Math.max(0, l1 * l1 - q * q)) * (d > l1 + l2 ? 0 : 1);
  return [a[0] + (dx / d) * q * (d / D) - (dy / d) * h * side, a[1] + (dy / d) * q * (d / D) + (dx / d) * h * side];
};
const Clothes: React.FC<{ D: Cast; fit: Outfit; br: number }> = ({ D, fit, br }) => { const c = D.cloth[0], dk = mix(c, "#2A1430", 0.28), skin = D.skin; switch (fit) {
  case "hoodie": return <><path d={`M-110 ${30 + br}C-90 130 90 130 110 ${30 + br}C70 80 -70 80 -110 ${30 + br}Z`} fill={dk} /><path d="M-26 92V210M26 92V196" stroke={lite(c, 0.7)} strokeWidth={8} strokeLinecap="round" /><path d="M-120 470H120L150 640H-150Z" fill={dk} opacity={0.6} /></>;
  case "blazer": return <><path d={`M-60 ${20 + br}L0 330L60 ${20 + br}Z`} fill="#F1EAE0" /><path d="M-16 70H16L10 104L24 300L0 334L-24 300L-10 104Z" fill="#2F4A6E" /><path d={`M-64 ${16 + br}L-120 130L-70 150L-4 350L-4 700M64 ${16 + br}L120 130L70 150L4 350`} fill="none" stroke={dk} strokeWidth={12} strokeLinejoin="round" /></>;
  case "blouse": return <><path d={`M-56 ${22 + br}L0 110L56 ${22 + br}Z`} fill={skin} /><path d={`M-62 ${20 + br}L-70 90L0 120L70 90L62 ${20 + br}`} fill="none" stroke={dk} strokeWidth={9} strokeLinejoin="round" /><path d="M0 120V900" stroke={dk} strokeWidth={5} />{[180, 270, 360, 450].map((y) => <circle key={y} cx={12} cy={y} r={7} fill={dk} />)}</>;
  case "gown": return <>{Array.from({ length: 30 }, (_, i) => <circle key={i} cx={-180 + (i * 67) % 370} cy={90 + (i * 83) % 560} r={6} fill={dk} opacity={0.5} />)}</>;
  case "denim": return <><path d={`M-54 ${24 + br}L-44 1500H44L54 ${24 + br}Z`} fill="#F4EADB" /><path d={`M-58 ${22 + br}L-46 900M58 ${22 + br}L46 900M-190 170H-62M62 170H190`} stroke={dk} strokeWidth={8} fill="none" /><path d="M-150 210H-80V290L-115 306L-150 290ZM80 210H150V290L115 306L80 290Z" fill="none" stroke={dk} strokeWidth={7} /></>;
  case "polo": return <><path d={`M-64 ${18 + br}L-40 110L0 74L40 110L64 ${18 + br}`} fill={lite(c, 0.45)} /><path d="M0 74V210" stroke={dk} strokeWidth={7} /><circle cx={12} cy={120} r={6} fill="#FFF" /><circle cx={12} cy={170} r={6} fill="#FFF" /></>;
  case "vest": return <><path d={`M-70 ${20 + br}L0 300L70 ${20 + br}Z`} fill={D.cloth[1]} /><path d="M0 60L-46 36V88ZM0 60L46 36V88Z" fill="#B23A42" /><path d="M0 300V900" stroke={dk} strokeWidth={6} />{[350, 430, 510].map((y) => <circle key={y} cx={16} cy={y} r={8} fill="#E8C56E" />)}</>;
  case "overalls": return <><path d="M-220 -20H220V260H-220Z" fill={D.cloth[1]} /><path d="M-230 -20H-118V1500H-230ZM118 -20H230V1500H118Z" fill={D.cloth[1]} opacity={0.0} /><path d="M-128 20L-104 270H104L128 20" fill="none" stroke={c} strokeWidth={40} /><path d="M-130 240H130V1500H-130Z" fill={c} /><path d="M-62 300H62V400Q0 430 -62 400Z" fill="none" stroke={dk} strokeWidth={7} /><circle cx={-106} cy={262} r={13} fill="#E8C56E" /><circle cx={106} cy={262} r={13} fill="#E8C56E" /></>;
  case "apron": return <><path d={`M-90 ${24 + br}L-110 210H110L90 ${24 + br}`} fill="none" stroke="#3E8E88" strokeWidth={22} /><path d="M-124 200H124L156 1500H-156Z" fill="#3E8E88" /><path d="M-40 330C-40 290 40 290 40 330ZM-54 330H54L44 384H-44Z" fill="#FBE9D2" /><circle cx={0} cy={290} r={11} fill="#E2675C" /></>;
  case "dress": return <><path d={`M-70 ${22 + br}Q0 110 70 ${22 + br}Z`} fill={skin} /><path d="M-200 430H200V466H-200Z" fill={dk} opacity={0.7} />{Array.from({ length: 34 }, (_, i) => <circle key={i} cx={-186 + (i * 71) % 380} cy={130 + (i * 89) % 700} r={9} fill="#FFF6E2" opacity={0.75} />)}</>;
  case "top": return <><path d={`M-96 ${26 + br}Q0 150 96 ${26 + br}Z`} fill={skin} /><path d={`M-60 ${40 + br}Q0 118 60 ${40 + br}`} fill="none" stroke="#F1D27A" strokeWidth={5} /></>;
} };
// upper body: (x, y) = the base of the neck. full = legs too (stands on y + 1180 * s). walk = 0..1 stride size.
export const Person: React.FC<{ who: Name; t: number; x: number; y: number; s?: number; mood: Keyed<Mood>; turn?: number; lips?: Lips; fit?: Outfit; L?: Keyed<HandAt>; R?: Keyed<HandAt>; lean?: number; full?: boolean; walk?: number; holdL?: React.ReactNode; holdR?: React.ReactNode; flip?: boolean; headless?: boolean; gaze?: P }> = ({ who, t, x, y, s = 1, mood, turn = 0, lips, fit, L = [-182, 578, 0], R = [182, 578, 0], lean = 0, full, walk = 0, holdL, holdR, flip, gaze }) => {
  const look = useLook(), D: Cast = CAST[who], F = fit ?? D.fit, body = F === "gown" ? "#A9C6D6" : F === "overalls" ? D.cloth[1] : D.cloth[0], slv = F === "vest" || F === "overalls" ? D.cloth[1] : body, bare = F === "gown" || F === "polo" || F === "dress" || F === "overalls" || F === "top" || F === "apron", girl = !!D.lash, sw = girl ? 0.86 : 1;
  const br = Math.sin(t * 1.9 + who.length) * 4, amt = lips ? [-3, -2, -1, 0, 1, 2, 3].reduce((q, d) => q + Number(lips.amt?.[Math.round(t * 30) + d] ?? 0), 0) / 63 : 0, st = Math.sin(t * 9) * walk;
  const hand = (v: Keyed<HandAt>, S: number) => { const k = keyed(t, v as any, 0.4) as { a: HandAt; b: HandAt; since: number }, z = k.since > 100 ? 1 : spring(t, t - k.since, 0.55), p = [0, 1, 2].map((i) => lerp(k.a[i] as number, k.b[i] as number, clamp(z, 0, 1.12))); return { x: p[0] + noise(t * 1.1, S + 8) * 4 + S * st * 40, y: p[1] + noise(t * 0.9, S + 12) * 5 - amt * 14 - Math.abs(st) * 30, r: p[2], pose: k.b[3] ?? "fist" }; };
  const arm = (S: number, v: Keyed<HandAt>, held?: React.ReactNode) => { const h = hand(v, S), a: P = [S * 150 * sw, 104 + br], el = reach(a, [h.x, h.y], 245, 235, h.y < 120 && Math.abs(h.x) > 150 ? S : -S * -1 * (h.x * S < 0 || h.y < 420 ? -1 : -1)), w = (girl ? 74 : 86), mid: P = [lerp(a[0], el[0], 0.62), lerp(a[1], el[1], 0.62)];
    return <g key={S}><Limb c={bare ? D.skin : slv} w={bare ? w * 0.66 : w} p={[a, el, [h.x, h.y]]} />{bare && <Limb c={slv} w={w * 1.12} p={[a, mid]} />}{held && <g transform={`translate(${h.x} ${h.y}) rotate(${h.r})`}>{held}</g>}<Hand x={h.x} y={h.y} r={h.r} c={D.skin} s={1.2} pose={h.pose as Pose} /></g>; };
  const bot = full ? 600 : 1500, tw = 196 * sw, pants = F === "dress" ? D.skin : F === "overalls" ? D.cloth[0] : F === "blazer" ? "#33303F" : F === "gown" ? "#A9C6D6" : "#4A5570", leg = (S: number) => { const f = Math.sin(t * 9 + (S > 0 ? 0 : Math.PI)) * walk, hip: P = [S * 66 * sw, 580], foot: P = [S * 74 * sw + f * 120, 1140 - Math.max(0, f) * 50]; return <g key={S}><Limb c={pants} w={F === "dress" ? 62 : 104 * sw} p={[hip, [(hip[0] + foot[0]) / 2 + f * 30, 860], foot]} /><Sh c={look === "noir" ? "#C9C2CE" : "#FBF3E8"} lift={0.4} tf={`translate(${foot[0]} ${foot[1]})`} d="M-46 34C-50 -10 -20 -30 14 -24C50 -16 76 6 76 34Z" /></g>; };
  const torso = F === "dress" && full ? `M-52 ${26 + br}C-110 ${36 + br} ${-tw + 14} ${46 + br} ${-tw} 118C${-tw + 6} 260 -140 380 -138 430C-190 600 -250 720 -262 800H262C250 720 190 600 138 430C140 380 ${tw - 6} 260 ${tw} 118C${tw - 14} ${46 + br} 110 ${36 + br} 52 ${26 + br}C30 66 -30 66 -52 ${26 + br}Z`
    : `M-52 ${26 + br}C-120 ${36 + br} ${-tw + 20} ${46 + br} ${-tw} 118C${-tw - 14} 300 ${-tw} 500 ${-tw + 8} ${bot}H${tw - 8}C${tw} 500 ${tw + 14} 300 ${tw} 118C${tw - 20} ${46 + br} 120 ${36 + br} 52 ${26 + br}C30 66 -30 66 -52 ${26 + br}Z`;
  return <g transform={`translate(${x} ${y - Math.abs(st) * 14}) scale(${flip ? -s : s} ${s}) rotate(${lean})`}>
    {full && [-1, 1].map(leg)}
    <g transform={`translate(0 ${-104 + br * 0.6})`}><Hair who={who} t={t} back /></g>
    <Sh c={D.skin} lift={0} d="M-44 -40H44L54 78H-54Z"><rect x={-60} y={-40} width={120} height={44} fill={mix(D.skin, look === "noir" ? NAVY : PLUM, 0.35)} opacity={0.6} /></Sh>
    <Sh c={body} d={torso}><Clothes D={D} fit={F} br={br} />{look === "soft" && <Glow x={150} y={420} r={150} ry={420} c={PLUM} o={0.3} />}</Sh>
    <g transform={`translate(0 ${-104 + br * 0.6 + amt * 6}) rotate(${noise(t * 0.6, 2) * 1.6 + amt * noise(t * 2.4, 6) * 5} 0 80)`}><Head who={who} t={t} mood={mood} turn={turn} lips={lips} gaze={gaze} /></g>
    {arm(-1, L, holdL)}{arm(1, R, holdR)}
  </g>;
};

// ---------- camera, captions, title ----------
export type C3 = [number, number, number]; // world x, y in the middle of the screen, zoom
export const Shot: React.FC<{ t: number; a: number; b: number; from?: C3; to?: C3; back: React.ReactNode; front?: React.ReactNode; children?: React.ReactNode; blur?: number; shake?: number; bg?: string }> = ({ t, a, b, from = [540, 960, 1], to = [540, 940, 1.06], back, front, children, blur, shake = 0, bg = "#C9B8B0" }) => {
  const look = useLook(), k = ease(t, a - 0.6, b + 0.6), [x, y, z] = [0, 1, 2].map((i) => lerp(from[i], to[i], k)), hx = noise(t * 0.5, 1) * 4 + noise(t * 17, 3) * shake, hy = noise(t * 0.45, 2) * 5 + noise(t * 19, 4) * shake, bl = blur ?? { noir: 5, paper: 2.5, soft: 8 }[look];
  const L = (d: number, c: React.ReactNode, q = 0) => <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", filter: q ? `blur(${q}px)` : undefined, transform: q ? "scale(1.03)" : undefined }}><g transform={`translate(540 960) scale(${1 + (z - 1) * d}) translate(${-540 - (x - 540 + hx) * d} ${-960 - (y - 960 + hy) * d})`}>{c}</g></svg>;
  return <AbsoluteFill style={{ overflow: "hidden", background: bg }}>{L(0.5, back, bl)}{L(1, children)}{front && L(1.3, front, bl * 1.4)}
    <AbsoluteFill style={{ background: look === "noir" ? "radial-gradient(ellipse at 50% 42%, transparent 45%, rgba(6,8,30,0.62) 110%)" : look === "paper" ? "radial-gradient(ellipse at 50% 45%, transparent 60%, rgba(80,40,30,0.2) 110%)" : "radial-gradient(ellipse at 40% 30%, rgba(255,226,180,0.16), transparent 55%), radial-gradient(ellipse at 50% 45%, transparent 58%, rgba(60,28,60,0.28) 108%)" }} /></AbsoluteFill>;
};
const FONT = "'Inter Display', Inter, sans-serif";
export const Caption: React.FC<{ text: string; k: number }> = ({ text, k }) => { const look = useLook(), base: React.CSSProperties = { position: "absolute", left: 80, right: 80, top: 1450, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 76, lineHeight: 1.1, letterSpacing: -1, opacity: clamp(k * 2), transform: `translateY(${(1 - k) * 10}px)` };
  if (look === "paper") return <div style={base}><span style={{ display: "inline-block", background: "#FFF7E8", color: "#3A2030", padding: "10px 34px 16px", borderRadius: 10, boxShadow: "6px 10px 0 rgba(58,30,46,0.18)", rotate: "-0.8deg" }}>{text}</span></div>;
  return <div style={base}><span style={{ display: "inline-block", background: look === "noir" ? "rgba(8,10,34,0.8)" : "rgba(52,24,56,0.8)", color: "#FFF9F0", padding: "10px 32px 16px", borderRadius: 24 }}>{text}</span></div>; };
// both lines in ONE vibrant colour, never white (user, 2026-12-30)
export const Title: React.FC<{ t: number; until: number; a: string; b: string; y?: number }> = ({ t, until, a, b, y = 190 }) => { const look = useLook(), o = 1 - ease(t, until - 0.2, until); return o <= 0 ? null : <div style={{ position: "absolute", left: 40, right: 40, top: y, textAlign: "center", fontFamily: FONT, fontWeight: 900, letterSpacing: -2, lineHeight: 1.02, opacity: o, transform: `scale(${1 + t * 0.012})`, color: { noir: "#FFD21F", paper: "#E8202A", soft: "#FF2D6B" }[look], textShadow: look === "paper" ? "none" : look === "soft" ? "0 0 5px #fff, 0 0 5px #fff, 0 0 9px #fff, 0 6px 22px rgba(20,10,40,0.35)" : "0 5px 0 rgba(20,10,40,0.75), 0 0 34px rgba(20,10,40,0.8)" }}>
  <span style={{ display: "inline-block", ...(look === "paper" ? { background: "#FFF7E8", padding: "14px 40px 22px", borderRadius: 12, boxShadow: "8px 12px 0 rgba(58,30,46,0.2)", rotate: "-1.2deg" } : {}) }}><div style={{ fontSize: Math.min(82, 1480 / a.length) }}>{a}</div><div style={{ fontSize: Math.min(118, 1250 / b.length), whiteSpace: "nowrap" }}>{b}</div></span></div>; };
// one vote option: put it above the last shots. top = 170 for A, 370 for B
export const VoteCard: React.FC<{ t: number; at: number; l: string; big: string; sub: string; c: string; y: number; tilt?: number }> = ({ t, at, l, big, sub, c, y, tilt = 0 }) => { const k = spring(t, at, 0.5), CREAM = "#FFF3DC"; return t < at ? null : <div style={{ position: "absolute", left: 90, right: 90, top: y, height: 176, transform: `rotate(${tilt}deg) scale(${0.7 + 0.3 * k})`, background: CREAM, borderRadius: 16, boxShadow: "8px 12px 0 rgba(58,30,46,0.22)", display: "flex", alignItems: "center", fontFamily: FONT, color: "#3A2030" }}>
  <div style={{ width: 150, height: "100%", background: c, color: CREAM, borderRadius: "16px 0 0 16px", fontWeight: 900, fontSize: 120, display: "flex", alignItems: "center", justifyContent: "center" }}>{l}</div><div style={{ paddingLeft: 34 }}><div style={{ fontWeight: 900, fontSize: 78, lineHeight: 1, letterSpacing: -2 }}>{big}</div><div style={{ fontWeight: 700, fontSize: 44, marginTop: 10 }}>{sub}</div></div></div>; };
export const Follow: React.FC = () => <div style={{ position: "absolute", left: 0, right: 0, top: 1330, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 46 }}><span style={{ background: "#D2483E", color: "#FFF3DC", borderRadius: 40, padding: "12px 36px" }}>+ Follow for Part 2</span></div>;
