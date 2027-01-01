// One character rig, three looks (2026-12-27, misterwhatif night work). Started from the ghost session's soft kit (../sf/kit.tsx).
//   soft  = matte rounded volumes, blurred rooms      paper = cut-out layers with cream edges and shadows, 15 fps stop motion
//   ink   = black and white comic, only FIRE colours stay
// One person per shot, one overlay at a time. World 1080x1920; a Person's (x, y) is the base of the neck.
import React from "react";
import { AbsoluteFill } from "remotion";
import { captionGroups } from "../hq/fx";
import { clamp, ease, easeOut, Keyed, keyed, lerp, lite, mix, noise, rnd, spring } from "../hq/core";
export { clamp, ease, easeOut, keyed, lerp, lite, mix, noise, rnd, spring };

export type P = [number, number];
export type Look = "soft" | "paper" | "ink" | "toon"; // toon = TV cartoon: plum outline, flat colour, one hard shadow
export const LookCtx = React.createContext<Look>("soft");
export const useLook = () => React.useContext(LookCtx);
export const FIRE = ["#FF7A1A", "#FFB02E", "#FFE27A", "#E2470F"]; // the only colours the ink look keeps
const SH = "#5B2F55", BLK = "#17141C", PLUM = "#2A1433";
const lum = (c: string) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)); return (r * 0.3 + g * 0.59 + b * 0.11) / 255; };
const GREY = ["#1E1B22", "#4A474F", "#86838B", "#BDBBC0", "#E4E3E5", "#FFFFFF"];
export const tone = (L: Look, c: string) => (L !== "ink" || !c.startsWith("#") || FIRE.includes(c) ? c : GREY[Math.min(5, Math.round(Math.pow(lum(c), 1.15) * 5.6))]);
const uid = () => "k" + React.useId().replace(/:/g, "");

// ---------- shapes ----------
export const Vol: React.FC<{ d: string; c: string; k?: number; children?: React.ReactNode; tf?: string; line?: number }> = ({ d, c, k = 1, children, tf, line = 1 }) => {
  const L = useLook(), id = uid(), T = tone(L, c);
  const inner = children && <><clipPath id={id + "c"}><path d={d} /></clipPath><g clipPath={`url(#${id}c)`}>{children}</g></>;
  if (L === "paper") return <g transform={tf}><path d={d} transform="translate(7 11)" fill="#2B1B3A" stroke="#2B1B3A" strokeWidth={9 * line} strokeLinejoin="round" opacity={0.2} /><path d={d} fill={T} stroke="#FFF8EA" strokeWidth={9 * line} strokeLinejoin="round" /><path d={d} fill={T} />{inner}</g>;
  if (L === "ink" || L === "toon") { const base = L === "toon" ? mix(c, "#4A1F5C", 0.3) : FIRE.includes(c) ? c : tone(L, mix(c, "#000000", 0.3)); return <g transform={tf}><path d={d} fill={base} stroke={L === "toon" ? PLUM : BLK} strokeWidth={13 * line} strokeLinejoin="round" /><clipPath id={id}><path d={d} /></clipPath><g clipPath={`url(#${id})`}><path d={d} fill={T} transform={`translate(${-16 * k} ${-9 * k})`} /></g>{inner}</g>; }
  return <g transform={tf}><radialGradient id={id} cx="0.36" cy="0.24" r="0.95"><stop offset="0" stopColor={lite(c, 0.17 * k)} /><stop offset="0.45" stopColor={c} /><stop offset="1" stopColor={mix(c, SH, 0.46 * k)} /></radialGradient><path d={d} fill={`url(#${id})`} />{inner}</g>;
};
export const Blob: React.FC<{ x: number; y: number; rx: number; ry: number; c: string; o?: number; all?: boolean }> = ({ x, y, rx, ry, c, o = 0.5, all }) => { // a soft patch of colour (soft look only, unless `all`)
  const L = useLook(), id = uid(); if (L !== "soft" && !all) return null;
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.5" stopColor={c} stopOpacity={o * 0.55} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>;
};
export const Tube: React.FC<{ p: [P, P, P]; w: number; c: string }> = ({ p: [a, b, e], w, c }) => { // a limb
  const L = useLook(), T = tone(L, c), d = (x = 0, y = 0) => `M${a[0] + x} ${a[1] + y}Q${b[0] + x} ${b[1] + y} ${e[0] + x} ${e[1] + y}`;
  if (L === "paper") return <g fill="none" strokeLinecap="round"><path d={d(7, 11)} stroke="#2B1B3A" strokeWidth={w + 9} opacity={0.2} /><path d={d()} stroke="#FFF8EA" strokeWidth={w + 9} /><path d={d()} stroke={T} strokeWidth={w} /></g>;
  if (L === "ink" || L === "toon") return <g fill="none" strokeLinecap="round"><path d={d()} stroke={L === "toon" ? PLUM : BLK} strokeWidth={w + 13} /><path d={d()} stroke={L === "toon" ? mix(c, "#4A1F5C", 0.3) : tone(L, mix(c, "#000000", 0.3))} strokeWidth={w} /><path d={d(-w * 0.09, -w * 0.09)} stroke={T} strokeWidth={w * 0.78} /></g>;
  return <g fill="none" strokeLinecap="round">{Array.from({ length: 16 }, (_, i) => i / 15).map((q) => <path key={q} d={d(-q * w * 0.1, -q * w * 0.13)} stroke={mix(mix(c, SH, 0.3), lite(c, 0.05), Math.sqrt(q))} strokeWidth={w * (1 - q * 0.66)} />)}</g>;
};
export const rr = (x: number, y: number, w: number, h: number, r = 20) => `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`;
export const el = (x: number, y: number, rx: number, ry = rx) => `M${x - rx} ${y}A${rx} ${ry} 0 1 0 ${x + rx} ${y}A${rx} ${ry} 0 1 0 ${x - rx} ${y}Z`;
export const FONT = "'Inter Display', Inter, sans-serif";
export const Txt: React.FC<{ x: number; y: number; s: number; c?: string; children: React.ReactNode; w?: number; a?: "start" | "middle"; r?: number }> = ({ x, y, s, c = "#2A1C33", children, w = 800, a = "middle", r = 0 }) => <text transform={`translate(${x} ${y}) rotate(${r})`} fontFamily={FONT} fontWeight={w} fontSize={s} textAnchor={a} fill={tone(useLook(), c)} letterSpacing={-s * 0.02}>{children}</text>;

// ---------- faces ----------
export type Lips = { vis: string; amt: string };
export type Face = { brow: number; ang: number; lid: number; smile: number; wide?: number; tear?: number; blush?: number }; // ang > 0 angry, < 0 sad; lid 0 open..1 shut
export const FACE = {
  calm: { brow: 0, ang: 0, lid: 0.14, smile: 0.15 }, joy: { brow: 16, ang: -0.1, lid: 0.3, smile: 1, blush: 1 }, love: { brow: 12, ang: -0.35, lid: 0.16, smile: 0.7, blush: 1 },
  smug: { brow: 5, ang: 0.3, lid: 0.4, smile: 0.8 }, fake: { brow: 14, ang: -0.4, lid: 0.2, smile: 0.3 }, angry: { brow: -13, ang: 0.85, lid: 0.2, smile: -0.75 },
  shock: { brow: 26, ang: -0.15, lid: -0.12, smile: -0.1, wide: 1 }, sad: { brow: 8, ang: -0.75, lid: 0.3, smile: -0.7, tear: 1 }, hurt: { brow: 6, ang: -0.6, lid: 0.28, smile: -0.6 },
  worry: { brow: 10, ang: -0.5, lid: 0.06, smile: -0.35 }, kiss: { brow: 6, ang: -0.3, lid: 1, smile: 0.55, blush: 1 }, doubt: { brow: -2, ang: 0.35, lid: 0.32, smile: -0.35 }, asleep: { brow: 0, ang: -0.2, lid: 1, smile: 0 },
} satisfies Record<string, Face>;
export type Mood = keyof typeof FACE;
type M = { w: number; o: number; r: number; t: number };
const SHAPES: Record<string, M> = { X: { w: 34, o: 0, r: 0, t: 0 }, A: { w: 31, o: 0, r: 0, t: 0 }, B: { w: 36, o: 13, r: 0, t: 1 }, C: { w: 38, o: 27, r: 0.1, t: 0.7 }, D: { w: 38, o: 45, r: 0.3, t: 0.55 }, E: { w: 25, o: 33, r: 0.8, t: 0.15 }, F: { w: 16, o: 17, r: 1, t: 0 }, G: { w: 33, o: 9, r: 0, t: 1 }, H: { w: 35, o: 24, r: 0.1, t: 0.6 } };
const mouthAt = (lips: Lips | undefined, t: number): M & { on: number } => {
  if (!lips) return { ...SHAPES.X, on: 0 };
  const at = (f: number) => { const v = lips.vis[f] ?? "X", s = SHAPES[v] ?? SHAPES.X, a = 0.5 + 0.5 * clamp(Number(lips.amt[f] ?? 0) / 8); return { ...s, o: s.o * a, on: v === "X" ? 0 : 1 }; };
  const f = Math.round(t * 30), v = lips.vis[f], W = v === "A" || v === "G" ? [0.06, 0.88, 0.06] : [0.24, 0.52, 0.24]; // lips really meet on m b p
  return [-1, 0, 1].reduce((s, d, i) => { const q = at(f + d), k = W[i]; return { w: s.w + q.w * k, o: s.o + q.o * k, r: s.r + q.r * k, t: s.t + q.t * k, on: s.on + q.on * k }; }, { w: 0, o: 0, r: 0, t: 0, on: 0 });
};
const Mouth: React.FC<{ x: number; y: number; f: Face; m: M & { on: number }; sq: number; skin: string }> = ({ x, y, f, m, sq, skin }) => {
  const L = useLook(), id = uid(), sm = f.smile * (1 - 0.5 * m.on), grin = !m.on && f.smile > 0.9 ? 24 : !m.on && f.wide ? 30 : 0, o = m.on ? m.o : grin, ink = L === "ink";
  const w = (m.w + (f.smile > 0 ? f.smile * 10 : 0) * (1 - m.r)) * (f.wide && !m.on ? 0.6 : 1), up = -sm * 11, W = w * sq;
  if (o < 2.2) return <path d={`M${x - W} ${y + up}Q${x} ${y - up * 1.1} ${x + W} ${y + up}`} fill="none" stroke={ink ? BLK : mix(skin, "#4B1428", 0.75)} strokeWidth={8} strokeLinecap="round" />;
  const top = y - o * 0.2 - up * 0.3, bot = y + o * 0.95 - up * 0.4, k = lerp(0.62, 0.9, m.r);
  const d = `M${x - W} ${y + up}C${x - W * k} ${top - o * 0.22 * m.r - 4} ${x + W * k} ${top - o * 0.22 * m.r - 4} ${x + W} ${y + up}C${x + W * 0.95} ${bot + 5} ${x - W * 0.95} ${bot + 5} ${x - W} ${y + up}Z`;
  return <g><clipPath id={id}><path d={d} /></clipPath><path d={d} fill={ink ? BLK : "#5A1830"} stroke={ink ? BLK : mix(skin, "#7C2438", 0.6)} strokeWidth={6} strokeLinejoin="round" />
    <g clipPath={`url(#${id})`}><ellipse cx={x} cy={bot + 2} rx={W * 0.72} ry={Math.max(4, o * 0.42)} fill={ink ? "#86838B" : "#D9697A"} /><rect x={x - W * 0.8} y={top - 16} width={W * 1.6} height={16 + Math.min(13, o * 0.42)} rx={7} fill="#FFF6EE" opacity={clamp((m.on ? m.t : 1) * 1.4)} /></g></g>;
};

// ---------- cast (misterwhatif only) ----------
type Hair = "pony" | "slick" | "tuft" | "beanie" | "puff" | "quiff" | "beard" | "bowl" | "mop" | "braid" | "curtain" | "bun" | "flat" | "bob" | "spiky" | "grey";
type Cast = { skin: string; hair: string; iris: string; jaw: number; chin: number; bw: number; style: Hair; lash?: boolean; glass?: string; hat?: string; freckle?: boolean; nose?: number };
export const CAST = {
  // dog1
  FINN: { skin: "#E9B48C", hair: "#8A4B2A", iris: "#4C7A4A", jaw: 90, chin: 8, bw: 14, style: "beanie", hat: "#2F8F83", freckle: true },
  MIA: { skin: "#A86B45", hair: "#33201F", iris: "#5A3520", jaw: 86, chin: 4, bw: 10, style: "puff", lash: true, hat: "#F2B632" },
  CHASE: { skin: "#F2C7A5", hair: "#26222E", iris: "#5B6F8C", jaw: 98, chin: 14, bw: 16, style: "quiff" },
  MDAD: { skin: "#9A5F3C", hair: "#2E2224", iris: "#4A2C1C", jaw: 106, chin: 14, bw: 19, style: "beard", nose: 1.5 },
  TOBY: { skin: "#B27549", hair: "#2B1B1C", iris: "#5A3520", jaw: 92, chin: -6, bw: 9, style: "bowl", glass: "#2F6FA8" },
  // scholar1
  ELI: { skin: "#C98B62", hair: "#3B2620", iris: "#5B3A22", jaw: 88, chin: 8, bw: 13, style: "mop", glass: "#3A3140" },
  ZOE: { skin: "#F6CDB2", hair: "#E3B65A", iris: "#3F7FB0", jaw: 84, chin: 6, bw: 10, style: "braid", lash: true, freckle: true },
  GRANT: { skin: "#EFC09B", hair: "#6E3B22", iris: "#6B8E5A", jaw: 98, chin: 14, bw: 15, style: "curtain" },
  CLERK: { skin: "#E6B796", hair: "#8D8791", iris: "#4F5A66", jaw: 92, chin: 6, bw: 10, style: "bun", lash: true, glass: "#7A3B52" },
  // fire1
  JAY: { skin: "#8E5B3C", hair: "#1F1A20", iris: "#3E2616", jaw: 92, chin: 8, bw: 15, style: "flat" },
  RUBY: { skin: "#F4D8C4", hair: "#9A3F2A", iris: "#3F7A5A", jaw: 84, chin: 6, bw: 10, style: "pony", hat: "#2FA79B", lash: true },
  KYLE: { skin: "#F2D2BC", hair: "#F2C551", iris: "#7A8C9C", jaw: 99, chin: 14, bw: 14, style: "spiky" },
  MAYOR: { skin: "#E9C3A6", hair: "#C9C6CC", iris: "#5C5560", jaw: 106, chin: 16, bw: 19, style: "grey", nose: 1.6 },
  // quiz1
  OTIS: { skin: "#D99A6C", hair: "#2C3A6B", iris: "#4A6B3A", jaw: 90, chin: 6, bw: 14, style: "tuft" },
  LUNA: { skin: "#F7D3B8", hair: "#D8503A", iris: "#3C8C7A", jaw: 84, chin: 6, bw: 10, style: "pony", lash: true, freckle: true, hat: "#FFD23F" },
  DREW: { skin: "#F3C39A", hair: "#E8B64C", iris: "#5A7FB8", jaw: 100, chin: 16, bw: 15, style: "slick" },
  HOST: { skin: "#7E4A32", hair: "#2A1D26", iris: "#3E2616", jaw: 104, chin: 14, bw: 18, style: "beard", nose: 1.4 },
  BOSS: { skin: "#E3B08C", hair: "#EDEAF2", iris: "#4F5A86", jaw: 90, chin: 8, bw: 10, style: "bun", lash: true, glass: "#E23B5A" },
} satisfies Record<string, Cast>;
export type Name = keyof typeof CAST;

const HairPiece: React.FC<{ D: Cast; t: number; back?: boolean; fx: number }> = ({ D, t, back, fx }) => {
  const L = useLook(), c = D.hair, s = noise(t * 0.8, 3) * 4, S = (ds: string[]) => ds.map((d) => <path key={d} d={d} fill="none" stroke={L === "ink" ? "#6A6770" : mix(c, lum(c) < 0.25 ? "#FFFFFF" : SH, 0.25)} strokeWidth={6} strokeLinecap="round" opacity={0.5} />);
  const balls = (q: number[][], cc = c) => q.map(([x, y, r], i) => <Vol key={i} c={cc} d={el(x, y, r)} line={0.8} />);
  if (back) switch (D.style) {
    case "puff": return <>{balls([[-128 + s, -122, 74], [128 + s, -122, 74]])}</>;
    case "braid": return <Vol c={mix(c, SH, 0.18)} d="M-116 -70C-144 10 -126 78 -70 104Q0 118 70 104C126 78 144 10 116 -70Z" />;
    case "bob": return <Vol c={mix(c, "#000000", 0.2)} d={`M-124 -80C-150 20 ${-150 + s} 100 ${-134 + s} 168Q0 200 ${134 + s} 168C${150 + s} 100 150 20 124 -80Z`} />;
    case "bun": return <>{balls([[10, -212, 56]])}</>;
    case "pony": return <Vol c={mix(c, SH, 0.12)} d={`M60 -190C190 -230 ${236 + s * 3} -90 ${206 + s * 5} 60C${196 + s * 5} 110 ${150 + s * 4} 130 ${150 + s * 4} 70C150 -20 120 -90 50 -130Z`} />;
    default: return null;
  }
  switch (D.style) {
    case "beanie": return <><Vol c={c} d="M-112 -20C-126 -60 -122 -90 -112 -104H112C124 -80 124 -50 112 -20C104 -50 96 -66 84 -78C40 -58 20 -84 -16 -72C-50 -56 -80 -78 -92 -70C-104 -54 -108 -40 -112 -20Z" /><Vol c={D.hat!} d="M-124 -92C-132 -190 -70 -236 0 -236C70 -236 132 -190 124 -92Q0 -122 -124 -92Z" /><Vol c={mix(D.hat!, "#FFFFFF", 0.18)} d="M-130 -76Q0 -112 130 -76V-122Q0 -160 -130 -122Z">{[-90, -54, -18, 18, 54, 90].map((x) => <path key={x} d={`M${x} -150V-80`} stroke={tone(L, mix(D.hat!, SH, 0.3))} strokeWidth={6} opacity={0.45} />)}</Vol><Vol c="#F4ECDD" d={el(s, -244, 30)} /></>;
    case "puff": return <><Vol c={c} d="M-116 -30C-130 -120 -80 -196 0 -196C80 -196 130 -120 116 -30C108 -70 92 -100 60 -112C20 -124 -20 -124 -60 -112C-92 -100 -108 -70 -116 -30Z" /><Vol c={D.hat!} d="M-120 -86C-96 -166 96 -166 120 -86L112 -62C84 -130 -84 -130 -112 -62Z" /></>;
    case "quiff": return <Vol c={c} d={`M-112 -26C-124 -80 -122 -120 -104 -140C-110 -196 -40 -236 30 -232C${84 + s} -236 ${136 + s} -212 126 -176C134 -130 126 -80 112 -26C106 -70 100 -96 86 -112C30 -104 -40 -110 -84 -120C-100 -96 -108 -66 -112 -26Z`}>{S(["M-84 -136C-50 -190 20 -214 90 -200", "M-50 -128C-10 -166 50 -184 110 -170", "M0 -122C30 -140 70 -150 108 -140"])}</Vol>;
    case "beard": return <Vol c={c} d="M-116 -30C-126 -100 -100 -186 0 -190C100 -186 126 -100 116 -30C110 -70 100 -104 76 -120C30 -136 -30 -136 -76 -120C-100 -104 -110 -70 -116 -30Z" />;
    case "bowl": return <Vol c={c} d="M-120 -6C-140 -110 -100 -200 0 -202C100 -200 140 -110 120 -6C114 -30 112 -48 108 -62Q0 -84 -108 -62C-112 -48 -114 -30 -120 -6Z">{S(["M-60 -80C-70 -130 -40 -170 0 -186", "M40 -80C50 -120 40 -160 10 -186"])}</Vol>;
    case "mop": return <>{balls([[-92, -118, 44], [-104, -70, 34], [92, -118, 44], [104, -70, 34], [-52, -164, 50], [52, -164, 50], [0, -178, 52]])}{balls([[-58, -112, 36], [-14, -122, 38], [32, -116, 38], [68, -108, 30]])}</>;
    case "braid": return <><Vol c={c} d="M-114 10C-140 -90 -110 -196 0 -200C110 -196 140 -90 114 10C108 -50 96 -86 66 -116C30 -84 -40 -66 -96 -72C-106 -46 -110 -20 -114 10Z">{S(["M60 -120C20 -100 -40 -84 -90 -84", "M50 -140C10 -130 -50 -120 -96 -106"])}</Vol>{[0, 1, 2, 3, 4].map((i) => <Vol key={i} c={c} d={el(112 + i * 5 + s * i * 0.5, 70 + i * 46, 32 - i * 2, 30)} line={0.8} />)}<Vol c="#E2574C" d={el(136 + s * 2.4, 292, 17, 13)} /></>;
    case "curtain": return <Vol c={c} d={`M-120 30C-140 -60 -126 -206 0 -204C126 -206 140 -60 ${120} 30C${112 + s} -20 100 -60 74 -88C46 -104 20 -124 4 -156C-14 -124 -44 -104 -74 -88C-100 -60 ${-112 + s} -20 -120 30Z`}>{S(["M4 -160C-30 -140 -80 -110 -100 -60", "M4 -160C40 -140 84 -110 104 -60"])}</Vol>;
    case "bun": return <Vol c={c} d="M-116 -20C-132 -110 -90 -192 0 -194C90 -192 132 -110 116 -20C108 -70 84 -108 40 -120C0 -96 -60 -88 -92 -92C-106 -70 -112 -46 -116 -20Z">{S(["M40 -124C0 -108 -50 -100 -92 -98"])}</Vol>;
    case "flat": return <Vol c={c} d="M-112 -40C-122 -90 -120 -170 -104 -196Q0 -220 104 -196C120 -170 122 -90 112 -40C108 -70 104 -92 94 -104Q0 -122 -94 -104C-104 -92 -108 -70 -112 -40Z" />;
    case "bob": return <Vol c={c} d={`M-126 60C-146 -40 -130 -200 0 -202C130 -200 146 -40 ${126 + s} 60C112 20 108 -20 104 -54Q0 -78 -104 -54C-108 -20 -112 20 -126 60Z`}>{S(["M-60 -70C-64 -110 -50 -150 -20 -176", "M50 -70C56 -110 50 -140 30 -170"])}</Vol>;
    case "spiky": return <Vol c={c} d="M-110 -34C-124 -84 -120 -120 -110 -146L-140 -176L-92 -176L-92 -224L-44 -196L-14 -244L22 -202L70 -232L76 -186L128 -190L108 -146C122 -120 122 -84 110 -34C106 -70 100 -92 88 -104L56 -84L34 -112L4 -86L-22 -112L-50 -84L-84 -106C-100 -90 -106 -70 -110 -34Z" />;
    case "pony": return <><Vol c={c} d="M-116 0C-138 -110 -96 -200 6 -202C104 -200 138 -110 116 0C110 -50 100 -84 72 -108C20 -92 -40 -100 -72 -122C-96 -90 -108 -50 -116 0Z">{S(["M-64 -128C-40 -160 0 -180 50 -184", "M70 -112C40 -140 20 -160 -10 -184"])}</Vol><Vol c={D.hat!} d={el(84, -178, 24, 20)} line={0.8} /></>;
    case "slick": return <Vol c={c} d="M-114 -24C-128 -110 -104 -206 10 -214C116 -214 136 -120 114 -24C110 -72 104 -104 84 -132C30 -152 -30 -152 -82 -130C-102 -104 -110 -72 -114 -24Z">{S(["M-70 -138C-50 -176 0 -196 50 -198", "M-30 -146C-10 -174 30 -188 74 -184", "M16 -148C36 -166 60 -174 90 -168"])}</Vol>;
    case "tuft": return <Vol c={c} d={`M-114 -20C-130 -100 -122 -170 -70 -186C-80 -210 ${-50 + s} -238 ${-14 + s} -226C${10 + s} -262 ${70 + s} -254 ${66 + s} -216C120 -206 136 -110 114 -20C108 -64 102 -86 88 -100L52 -78L30 -108L-4 -80L-30 -110L-62 -80L-88 -102C-102 -84 -108 -64 -114 -20Z`}>{S(["M-60 -170C-30 -190 10 -196 40 -186"])}</Vol>;
    case "grey": return <><Vol c={c} d="M-118 -20C-140 -100 -120 -180 -30 -196C60 -210 130 -170 122 -80C124 -56 122 -40 118 -20C112 -60 104 -90 80 -108C40 -130 -30 -110 -80 -104C-104 -86 -112 -56 -118 -20Z">{S(["M-80 -112C-40 -150 20 -170 80 -156"])}</Vol></>;
  }
  return fx ? null : null;
};

export const Head: React.FC<{ who: Name; t: number; mood: Keyed<Mood>; turn?: number; lips?: Lips; look?: P; soot?: boolean }> = ({ who, t, mood, turn = 0, lips, look = [0, 0], soot }) => {
  const L = useLook(), ink = L === "ink", D: Cast = CAST[who], seed = who.length + D.jaw, K = keyed(t, mood, 0.3), A: Face = FACE[K.a], B: Face = FACE[K.b], g = (k: keyof Face) => lerp(A[k] ?? 0, B[k] ?? 0, K.k);
  const f: Face = { brow: g("brow"), ang: g("ang"), lid: g("lid"), smile: g("smile"), wide: g("wide") > 0.5 ? 1 : 0, tear: g("tear"), blush: g("blush") }, m = mouthAt(lips, t);
  const bt = (t + seed * 1.7) % 3.7, blink = bt < 0.16 ? Math.sin((bt / 0.16) * Math.PI) : 0, lid = clamp(f.lid + blink * 1.1, -0.2, 1), T = turn + noise(t * 0.5, seed) * 0.06;
  const jaw = m.o * 0.42, fx = T * 34, e = (S: number) => ({ x: S * 50 + fx, k: 1 - Math.max(0, T * S) * 0.22 }), dart: P = [noise(Math.floor(t * 1.3), seed) * 3 + T * 7 + look[0] * 10, noise(Math.floor(t * 1.1), seed + 5) * 2 + look[1] * 9];
  const w = D.jaw, line = ink ? BLK : L === "toon" ? PLUM : "#4A2633", browC = tone(L, mix(D.hair, "#2A1822", 0.3)), skin = tone(L, D.skin);
  const face = `M0 -176C78 -176 114 -122 112 -50C111 0 ${w + 2} 34 ${w * 0.78} ${72 + jaw * 0.7}C${w * 0.5} ${102 + jaw + D.chin} ${w * 0.24} ${112 + jaw + D.chin} 0 ${112 + jaw + D.chin}C${-w * 0.24} ${112 + jaw + D.chin} ${-w * 0.5} ${102 + jaw + D.chin} ${-w * 0.78} ${72 + jaw * 0.7}C${-w - 2} 34 -111 0 -112 -50C-114 -122 -78 -176 0 -176Z`;
  return <g>
    <HairPiece D={D} t={t} back fx={fx} />
    {[-1, 1].map((S) => <Vol key={S} c={D.skin} tf={`translate(${S * 110 - fx * 0.45} -18)`} d="M0 -32C22 -34 26 4 12 28C2 40 -12 34 -14 20C-24 0 -20 -30 0 -32Z" line={0.7} />)}
    <Vol d={face} c={D.skin} k={0.8}>
      {!ink && [-1, 1].map((S) => <Blob key={S} all x={S * 62 + fx} y={34} rx={46} ry={32} c="#E0525A" o={0.14 + 0.36 * (f.blush ?? 0)} />)}
      {ink && !!f.blush && f.blush > 0.4 && [-1, 1].map((S) => [-14, 0, 14].map((q) => <path key={S + "" + q} d={`M${S * 66 + fx + q - 5} 46l10 -20`} stroke={BLK} strokeWidth={5} strokeLinecap="round" />))}
      <Blob x={0} y={-150} rx={150} ry={60} c={SH} o={0.4} /><Blob x={fx} y={104 + jaw} rx={60} ry={24} c={lite(D.skin, 0.2)} o={0.4} />
      {D.freckle && [-78, -60, -44, 44, 60, 78].map((x, i) => <circle key={x} cx={x + fx} cy={22 + (i % 2) * 12} r={4.5} fill={tone(L, mix(D.skin, "#8A3A20", 0.45))} />)}
      {D.style === "beard" && <path d={`M-130 -10C-104 20 -90 22 -66 26C-30 10 30 10 66 26C90 22 104 20 130 -10V200H-130Z`} fill={tone(L, D.hair)} />}
      {soot && <><path d="M-96 -60q40 -30 70 -6q-30 10 -70 6ZM40 60q40 -20 60 10q-34 16 -60 -10Z" fill={ink ? "#4A474F" : "#4A3A44"} opacity={0.7} /></>}
    </Vol>
    {[-1, 1].map((S) => { const q = e(S), R = 27, h = 31 * (f.wide ? 1.14 : 1), id = uid(), open = 1 - lid; return <g key={S} transform={`translate(${q.x} -24) scale(${q.k * 1.22} 1.22)`}>
      <Blob x={0} y={0} rx={50} ry={48} c={SH} o={0.2} /><clipPath id={id}><path d={`M${-R - 2} ${h * 0.12}C${-R} ${-h * open * 1.15} ${R} ${-h * open * 1.15} ${R + 2} ${h * 0.12}C${R * 0.8} ${h * lerp(0.95, 0.3, clamp(lid))} ${-R * 0.8} ${h * lerp(0.95, 0.3, clamp(lid))} ${-R - 2} ${h * 0.12}Z`} /></clipPath>
      {open > 0.1 && <g clipPath={`url(#${id})`}><rect x={-34} y={-44} width={68} height={88} fill="#FFFAF4" /><circle cx={dart[0]} cy={dart[1] + 1} r={f.wide ? 15 : 18} fill={tone(L, D.iris)} /><circle cx={dart[0]} cy={dart[1] + 1} r={f.wide ? 7 : 9.5} fill="#1E1218" /><circle cx={dart[0] - 6} cy={dart[1] - 6} r={4} fill="#FFF" opacity={0.85} /></g>}
      <path d={open > 0.1 ? `M${-R - 3} ${h * 0.12}C${-R} ${-h * open * 1.15} ${R} ${-h * open * 1.15} ${R + 3} ${h * 0.12}` : `M${-R} 4Q0 ${f.smile > 0 ? -8 : 14} ${R} 4`} fill="none" stroke={line} strokeWidth={D.lash ? 7.5 : 6} strokeLinecap="round" />
      {D.lash && <path d={`M${S * (R + 1)} 2l${S * 10} -9`} stroke={line} strokeWidth={5.5} strokeLinecap="round" />}
      {!!f.tear && f.tear > 0.3 && <path d={`M${S * 12} ${30 + ((t * 34 + S * 20 + 40) % 70)}q-9 15 0 22q10 -7 0 -22Z`} fill={ink ? "#FFFFFF" : "#BFE3F2"} stroke={ink ? BLK : "none"} strokeWidth={4} opacity={f.tear} />}
      <path d={`M${-S * 27} ${-45 - f.brow * 0.8 + f.ang * 15}Q${S * 2} ${-57 - f.brow * 0.8} ${S * 30} ${-45 - f.brow * 0.8 - f.ang * 9}`} fill="none" stroke={ink && lum(D.hair) > 0.5 ? BLK : browC} strokeWidth={D.bw * 0.85} strokeLinecap="round" />
    </g>; })}
    {D.glass && <g fill="none" stroke={tone(L, D.glass)} strokeWidth={8}>{[-1, 1].map((S) => <ellipse key={S} cx={S * 54 + fx} cy={-22} rx={45 * e(S).k} ry={43} />)}<path d={`M${-10 + fx} -26Q${fx} -34 ${10 + fx} -26M${-100 + fx} -26L-114 -32M${100 + fx} -26L114 -32`} /></g>}
    <Blob x={fx * 1.35 + 7} y={20} rx={26} ry={20} c={SH} o={0.42} />
    {L === "soft" ? <ellipse cx={fx * 1.35} cy={13} rx={13 * (D.nose ?? 1)} ry={10 * (D.nose ?? 1)} fill={lite(mix(D.skin, "#E0625A", 0.12), 0.05)} /> : <path d={`M${fx * 1.35 - 11 * (D.nose ?? 1)} 16Q${fx * 1.35} ${16 + 12 * (D.nose ?? 1)} ${fx * 1.35 + 11 * (D.nose ?? 1)} 14`} fill="none" stroke={ink ? BLK : mix(skin, "#4B1428", 0.45)} strokeWidth={7} strokeLinecap="round" />}
    <Mouth x={fx * 1.1} y={62} f={f} m={m} sq={1 - Math.abs(T) * 0.12} skin={skin} />
    {D.style === "grey" && <Vol c={D.hair} tf={`translate(${fx * 1.2} ${38 - m.o * 0.12})`} d={`M0 -10C22 -18 54 -6 ${66 + m.w * 0.1} 22C44 18 20 16 0 10C-20 16 -44 18 ${-66 - m.w * 0.1} 22C-54 -6 -22 -18 0 -10Z`} line={0.6} />}
    <HairPiece D={D} t={t} fx={fx} />
  </g>;
};

// ---------- bodies ----------
export type HandKind = "fist" | "open" | "point" | "thumb";
export const Hand: React.FC<{ x: number; y: number; r: number; c: string; s?: number; kind?: HandKind; burn?: boolean }> = ({ x, y, r, c, s = 1, kind = "fist", burn }) => { const L = useLook(); return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
  {kind === "open" ? [-24, -8, 8, 24].map((q, i) => <Tube key={q} c={c} w={19} p={[[q * 0.8, -16], [q, -42], [q * 1.3, -62 + Math.abs(i - 1.4) * 7]]} />) : kind === "point" ? <Tube c={c} w={24} p={[[-20, -14], [-22, -56], [-22, -100]]} /> : null}
  <Tube c={c} w={21} p={kind === "thumb" ? [[-24, 0], [-34, -30], [-30, -58]] : kind === "point" ? [[-30, 10], [-54, 0], [-62, -26]] : [[-24, 6], [-42, -6], [-44, -26]]} /><Vol c={c} d="M-32 -14C-32 -36 32 -36 34 -12C38 22 24 38 0 38C-26 38 -34 20 -32 -14Z" line={0.8}>{kind !== "open" && [-12, 4, 19].map((q) => <path key={q} d={`M${q} -30V2`} stroke={L === "ink" ? BLK : mix(c, SH, 0.4)} strokeWidth={4} opacity={0.6} strokeLinecap="round" />)}
    {burn && <><path d="M-20 -14q12 -10 22 0q10 12 -4 20q-18 4 -18 -20Z" fill="#E2470F" /><path d="M6 10q14 -4 16 8q-8 10 -18 2Z" fill="#FF7A1A" /></>}</Vol></g>; };
export type HandAt = [number, number, number, HandKind?];
export type Outfit = { top: string; sleeve?: string; kind: "rain" | "polo" | "suit" | "tee" | "apron" | "sweater" | "hoodie" | "puffer" | "blazer"; bare?: boolean; pants?: string; in?: string };
export const FIT: Record<Name, Outfit> = {
  FINN: { top: "#F0B429", kind: "rain", pants: "#3D4E7A" }, MIA: { top: "#C65BA0", kind: "sweater", pants: "#5B4A8C" }, CHASE: { top: "#4B3A78", kind: "puffer", sleeve: "#D9D4E8", pants: "#2E2A3E" }, MDAD: { top: "#27506B", kind: "suit", pants: "#27506B" }, TOBY: { top: "#5FB4D9", kind: "tee", bare: true, pants: "#3D4E7A" },
  ELI: { top: "#D9573F", kind: "apron", sleeve: "#F4ECDD", bare: true, pants: "#3A3F55" }, ZOE: { top: "#7FB28A", kind: "sweater", pants: "#4F6A94" }, GRANT: { top: "#2F3E63", kind: "blazer", pants: "#B7A78C" }, CLERK: { top: "#8E5A78", kind: "blazer", pants: "#4B3A4E" },
  OTIS: { top: "#2FA79B", kind: "hoodie", pants: "#3A2F5C" }, LUNA: { top: "#FFB43A", kind: "sweater", pants: "#5A3F8C" }, DREW: { top: "#E23B5A", kind: "blazer", pants: "#3A2F5C" }, HOST: { top: "#6B3FC4", kind: "suit", pants: "#6B3FC4" }, BOSS: { top: "#2D4A8C", kind: "blazer", pants: "#2D4A8C" },
  JAY: { top: "#3E6FA8", kind: "hoodie", pants: "#2C2A33" }, RUBY: { top: "#F4EBDD", kind: "sweater", pants: "#55515C" }, KYLE: { top: "#B8354C", kind: "polo", bare: true, pants: "#8B8892" }, MAYOR: { top: "#3B3842", kind: "suit", pants: "#3B3842" },
};
export type PersonProps = { who: Name; t: number; x: number; y: number; s?: number; mood: Keyed<Mood>; turn?: number; lips?: Lips; L?: Keyed<HandAt>; R?: Keyed<HandAt>; lean?: number; look?: P; legs?: "stand" | "run"; fit?: Partial<Outfit>; soot?: boolean; burn?: boolean; hold?: React.ReactNode; over?: React.ReactNode; flip?: boolean; bounce?: number };
export const Person: React.FC<PersonProps> = ({ who, t, x, y, s = 1, mood, turn = 0, lips, L = [-196, 600, 0], R = [196, 600, 0], lean = 0, look, legs, fit, soot, burn, hold, over, flip, bounce = 0 }) => {
  const LK = useLook(), F = { ...FIT[who], ...fit }, sk = CAST[who].skin, sl = F.sleeve ?? F.top, run = legs === "run", ph = t * 11, br = Math.sin(t * 1.9) * 4, hop = (run ? -Math.abs(Math.sin(ph)) * 40 : 0) - Math.abs(Math.sin(t * 5)) * bounce;
  const amt = lips ? [-3, -2, -1, 0, 1, 2, 3].reduce((q, d) => q + Number(lips.amt[Math.round(t * 30) + d] ?? 0), 0) / 63 : 0, nod = amt * 9, tilt = lean + noise(t * 0.6, 2) * 1.8 + amt * noise(t * 2.4, 6) * 6;
  const hand = (v: Keyed<HandAt>, S: number) => { if (run) return { x: S * 150 + Math.sin(ph + (S > 0 ? 0 : Math.PI)) * 130, y: 330 - Math.abs(Math.cos(ph)) * 60, r: S * 20, kind: "fist" as HandKind }; const k = keyed(t, v as any, 0.45) as any, q = clamp(k.since / 0.45), z = k.since > 100 ? 1 : spring(t, t - k.since, 0.5); const p = [0, 1, 2].map((i) => lerp(k.a[i], k.b[i], q <= 0 ? 0 : z)); return { x: p[0] + noise(t * 1.1, S + 8) * 6, y: p[1] + noise(t * 0.9, S + 12) * 7 - amt * 16, r: p[2], kind: (k.b[3] ?? "fist") as HandKind }; };
  const arm = (S: number, v: Keyed<HandAt>) => { const h = hand(v, S), sh: P = [S * 146, 104 + br], d = Math.hypot(h.x - sh[0], h.y - sh[1]), eb: P = [(sh[0] + h.x) / 2 + S * Math.max(34, 170 - d * 0.32), (sh[1] + h.y) / 2 + Math.max(20, 150 - d * 0.25)], mid: P = [lerp(sh[0], eb[0], 0.55), lerp(sh[1], eb[1], 0.55)];
    return <g key={S}><Tube c={F.bare ? sk : sl} w={F.bare ? 60 : 92} p={[sh, eb, [h.x, h.y]]} />{F.bare && <Tube c={sl} w={102} p={[sh, [lerp(sh[0], mid[0], 0.6), lerp(sh[1], mid[1], 0.6)], mid]} />}<Hand x={h.x} y={h.y} r={h.r} c={sk} s={1.25} kind={h.kind} burn={burn} /></g>; };
  const hem = legs ? 560 : 1500, leg = (S: number) => { const a = run ? Math.sin(ph + (S > 0 ? 0 : Math.PI)) : 0, foot: P = run ? [S * 40 + a * 190, 1010 - Math.max(0, Math.cos(ph + (S > 0 ? 0 : Math.PI))) * 130] : [S * 92, 1030]; const kn: P = run ? [S * 60 + a * 90 + 60, 760] : [S * 96, 780]; return <g key={S}><Tube c={F.pants ?? "#444"} w={118} p={[[S * 76, 530], kn, [foot[0], foot[1] - 30]]} /><Vol c="#F4EFE6" d={`M${foot[0] - 62} ${foot[1] + 34}C${foot[0] - 66} ${foot[1] - 28} ${foot[0] + 20} ${foot[1] - 44} ${foot[0] + 46} ${foot[1] - 14}C${foot[0] + 92} ${foot[1] - 8} ${foot[0] + 100} ${foot[1] + 34} ${foot[0] + 88} ${foot[1] + 34}Z`} /></g>; };
  const shade = tone(LK, mix(F.top, SH, 0.45)), pale = "#F6F0E6";
  return <g transform={`translate(${x} ${y + hop * s}) scale(${flip ? -s : s} ${s}) rotate(${lean * 0.4 + (run ? 7 : 0)})`}>
    {legs && [-1, 1].map(leg)}
    <Vol c={sk} d="M-46 -40H46L56 70H-56Z" line={0.7}><Blob x={0} y={-20} rx={80} ry={50} c={SH} o={0.6} />{LK !== "soft" && <path d="M-60 -50H60V6Q0 40 -60 6Z" fill={tone(LK, mix(sk, SH, 0.45))} />}</Vol>
    <Vol c={F.top} d={`M-52 ${26 + br}C-120 ${36 + br} -176 ${46 + br} -196 118C-214 300 -204 ${hem * 0.6} -200 ${hem}H200C204 ${hem * 0.6} 214 300 196 118C176 ${46 + br} 120 ${36 + br} 52 ${26 + br}C30 66 -30 66 -52 ${26 + br}Z`}>
      {(F.kind === "suit" || F.kind === "blazer") && <><path d="M-66 10L0 330L66 10Z" fill={tone(LK, F.in ?? pale)} />{F.kind === "suit" && <path d="M-20 56H20L26 96L16 300L0 330L-16 300L-26 96Z" fill={tone(LK, "#A93A45")} />}<path d="M-74 6L-120 120L-70 150L0 350L70 150L120 120L74 6L0 330Z" fill={shade} opacity={0.75} /><path d={`M0 340V${hem}`} stroke={shade} strokeWidth={8} /></>}
      {F.kind === "rain" && <><path d={`M0 40V${hem}`} stroke={shade} strokeWidth={12} />{[190, 330, 470].map((q) => <circle key={q} cx={30} cy={q} r={13} fill={tone(LK, pale)} />)}<path d="M-190 380H-70V470H-190ZM70 380H190V470H70Z" fill={shade} opacity={0.4} /></>}
      {F.kind === "puffer" && <>{[170, 290, 410, 530, 650].map((q) => <path key={q} d={`M-220 ${q}Q0 ${q + 34} 220 ${q}`} stroke={shade} strokeWidth={11} fill="none" opacity={0.7} />)}<path d={`M0 40V${hem}`} stroke={tone(LK, pale)} strokeWidth={10} /></>}
      {F.kind === "apron" && <><path d="M-200 100H200V1500H-200Z" fill={tone(LK, F.sleeve ?? pale)} /><path d={`M-90 150H90V340Q170 360 170 420V${hem}H-170V420Q-170 360 -90 340Z`} fill={tone(LK, F.top)} /><path d="M-90 160L-60 20M90 160L60 20" stroke={tone(LK, F.top)} strokeWidth={24} /></>}
      {F.kind === "polo" && <path d="M-70 14L0 190L70 14L20 60L0 200L-20 60Z" fill={tone(LK, pale)} />}
      {F.kind === "hoodie" && <><path d="M-24 60V210M24 60V196" stroke={tone(LK, pale)} strokeWidth={9} strokeLinecap="round" /><path d="M-120 480H120L150 620H-150Z" fill={shade} opacity={0.5} /></>}
      {F.kind === "sweater" && <>{[230, 300].map((q) => <path key={q} d={`M-220 ${q}H220`} stroke={tone(LK, pale)} strokeWidth={16} opacity={0.6} />)}</>}
      <Blob x={150} y={420} rx={150} ry={420} c={SH} o={0.4} /><Blob x={0} y={40} rx={120} ry={70} c={SH} o={0.4} />
    </Vol>
    {(F.kind === "sweater" || F.kind === "tee" || F.kind === "apron") && <path d={`M-60 ${30 + br}Q0 ${86 + br} 60 ${30 + br}`} fill="none" stroke={F.kind === "apron" ? tone(LK, mix(F.sleeve ?? pale, SH, 0.2)) : shade} strokeWidth={20} strokeLinecap="round" />}
    {(F.kind === "hoodie" || F.kind === "rain" || F.kind === "puffer") && <Vol c={mix(F.top, SH, 0.15)} d={`M-66 ${8 + br}C-120 ${20 + br} -126 ${70 + br} -84 ${84 + br}C-40 ${74 + br} -20 ${88 + br} 0 ${96 + br}C20 ${88 + br} 40 ${74 + br} 84 ${84 + br}C126 ${70 + br} 120 ${20 + br} 66 ${8 + br}Q0 ${70 + br} -66 ${8 + br}Z`} />}
    <g transform={`translate(0 ${-104 + br * 0.6 + nod * 0.6}) rotate(${tilt} 0 80)`}><Head who={who} t={t} mood={mood} turn={turn} lips={lips} look={look} soot={soot} /></g>
    {hold}{arm(-1, L)}{arm(1, R)}{over}
  </g>;
};

// ---------- stage ----------
export const Paper12 = (t: number, L: Look) => (L === "paper" ? Math.floor(t * 15) / 15 : t); // stop motion: figures move on twos
export const Shot: React.FC<{ t: number; a: number; b: number; from?: [number, number, number]; to?: [number, number, number]; back: React.ReactNode; children: React.ReactNode; front?: React.ReactNode; blur?: number; jolt?: number }> = ({ t, a, b, from = [540, 960, 1], to = [540, 940, 1.06], back, children, front, blur, jolt }) => {
  const L = useLook(), k = ease(t, a - 0.6, b + 0.6), j = jolt === undefined || t < jolt ? 0 : Math.exp(-(t - jolt) * 9) * Math.sin((t - jolt) * 50) * 22, [x, y, z] = [0, 1, 2].map((i) => lerp(from[i], to[i], k)), hx = noise(t * 0.5, 1) * 4 + j, hy = noise(t * 0.45, 2) * 5 + j * 0.6, bl = blur ?? (L === "soft" ? 8 : L === "paper" ? 0 : L === "toon" ? 4 : 3);
  const P = (d: number, c: React.ReactNode, q = 0) => <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", filter: q ? `blur(${q}px)` : undefined, transform: q ? "scale(1.03)" : undefined }}><g transform={`translate(540 960) scale(${1 + (z - 1) * d}) translate(${-540 - (x - 540 + hx) * d} ${-960 - (y - 960 + hy) * d})`}>{c}</g></svg>;
  return <AbsoluteFill style={{ overflow: "hidden", background: L === "ink" ? "#FFF" : "#C9B8B0" }}>{P(0.45, back, bl)}{P(1, children)}{front && P(1.3, front)}
    {L === "soft" && <AbsoluteFill style={{ background: "radial-gradient(ellipse at 40% 30%, rgba(255,226,180,0.20), transparent 55%), radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(60,28,60,0.34) 105%)" }} />}
    {L === "paper" && <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, transparent 60%, rgba(40,20,60,0.28) 110%)", mixBlendMode: "multiply" }} />}
    {L === "ink" && <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(20,18,26,0.5) 24%, transparent 26%)", backgroundSize: "13px 13px", WebkitMaskImage: "linear-gradient(200deg, transparent 45%, rgba(0,0,0,0.5) 105%)" }} />}</AbsoluteFill>;
};

// ---------- text: one thing at a time ----------
type Line = { start: number; end: number; text: string; who: string; id: string; at?: number[] };
export const Captions: React.FC<{ t: number; lines: Line[]; from?: number }> = ({ t, lines, from = 0 }) => { // plain, 2-4 words; hidden while the opening title is up
  const L = useLook(), l = [...lines].reverse().find((q) => t >= q.start && t < q.end + 0.12); if (!l || t < from) return null;
  const gs = captionGroups(l as any), g = [...gs].reverse().find((q: any) => t >= q[0].a - 1e-6) ?? gs[0]; if (!g) return null;
  const k = easeOut(t, Math.max(from, g[0].a) - 0.04, Math.max(from, g[0].a) + 0.12), txt = g.map((q: any) => q.w).join(" "), box: React.CSSProperties = L === "paper" ? { background: "#FFF8EA", color: "#2B1B3A", padding: "12px 30px 16px", boxShadow: "6px 9px 0 rgba(43,27,58,0.28)", transform: "rotate(-1.2deg)" } : L === "ink" ? { background: "#FFF", color: BLK, padding: "8px 28px 14px", border: `8px solid ${BLK}` } : L === "toon" ? { background: PLUM, color: "#FFFFFF", padding: "10px 32px 16px", borderRadius: 18, border: "6px solid #FFFFFF" } : { color: "#FFF9F0", background: "rgba(62,30,56,0.66)", borderRadius: 30, padding: "8px 32px 16px" };
  return <div style={{ position: "absolute", left: 60, right: 60, top: 1450, height: 170, display: "flex", alignItems: "center", justifyContent: "center", opacity: clamp(k * 2), transform: `translateY(${(1 - k) * 12}px)` }}><div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 72, lineHeight: 1.08, letterSpacing: -1, textAlign: "center", maxWidth: 900, ...box }}>{txt}</div></div>;
};
export const Title: React.FC<{ t: number; until: number; a: string; b: string; c: string; y?: number }> = ({ t, until, a, b, c, y = 150 }) => { // the promise, readable on frame 1
  const L = useLook(), out = ease(t, until - 0.2, until); if (t > until) return null;
  const row = (s: string, bg: string, fg: string, size: number, r: number) => <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: size, lineHeight: 1.02, letterSpacing: -2, color: fg, background: bg, padding: "10px 32px 16px", transform: `rotate(${r}deg)`, whiteSpace: "nowrap", borderRadius: L === "soft" ? 26 : L === "toon" ? 18 : 0, border: L === "ink" ? `8px solid ${BLK}` : L === "toon" ? `9px solid ${PLUM}` : undefined, boxShadow: L === "paper" ? "7px 11px 0 rgba(43,27,58,0.3)" : L === "soft" ? "0 12px 34px rgba(60,28,60,0.28)" : undefined }}>{s}</div>;
  return <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", flexDirection: "column", alignItems: "center", gap: 14, opacity: 1 - out, transform: `translateY(${-out * 60}px)` }}>{row(a, "#FFFAF0", "#2B1B3A", 82, L === "soft" ? 0 : -1.5)}{row(b, c, L === "ink" ? BLK : "#FFFFFF", L === "toon" ? 88 : 98, L === "soft" ? 0 : 1)}</div>;
};
export const Tag: React.FC<{ t: number; at: number; until: number; x: number; y: number; text: string; c: string }> = ({ t, at, until, x, y, text, c }) => { if (t < at || t > until) return null; const L = useLook(), k = spring(t, at, 0.35) * (1 - ease(t, until - 0.15, until)); return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${k}) rotate(-2deg)`, fontFamily: FONT, fontWeight: 900, fontSize: 64, whiteSpace: "nowrap", letterSpacing: -1, color: "#FFF", background: tone(L, c), padding: "4px 26px 10px", borderRadius: L === "soft" ? 22 : 0, border: L === "ink" ? `7px solid ${BLK}` : L === "paper" ? "7px solid #FFF8EA" : L === "toon" ? `7px solid ${PLUM}` : undefined }}>{text}</div>; };
export const Vote: React.FC<{ t: number; at: number; b2: number; a: [string, string]; b: [string, string]; ca: string; cb: string; follow: string; fat: number }> = ({ t, at, b2, a, b, ca, cb, follow, fat }) => {
  const L = useLook(), card = (T: [string, string], l: string, c: string, x: number, st: number, r: number) => { const k = spring(t, st, 0.45); return t < st ? null : <div key={l} style={{ position: "absolute", left: x, top: 210, width: 468, height: 330, transform: `scale(${k}) rotate(${r + noise(t * 0.7, x) * 0.7}deg)`, background: c, borderRadius: L === "soft" ? 40 : L === "toon" ? 28 : L === "ink" ? 0 : 8, border: L === "ink" ? `10px solid ${BLK}` : L === "toon" ? `11px solid ${PLUM}` : L === "paper" ? "10px solid #FFF8EA" : undefined, boxShadow: L === "paper" ? "9px 13px 0 rgba(43,27,58,0.3)" : L === "soft" ? "0 16px 40px rgba(50,20,50,0.35)" : undefined, boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: L === "ink" && c === "#FFFFFF" ? BLK : "#FFF", fontFamily: FONT, textAlign: "center", gap: 6 }}><div style={{ fontWeight: 900, fontSize: 92, lineHeight: 0.9 }}>{l}</div><div style={{ fontWeight: 900, fontSize: 58, lineHeight: 1, letterSpacing: -1.5, padding: "0 14px" }}>{T[0]}</div><div style={{ fontWeight: 700, fontSize: 38, opacity: 0.92 }}>{T[1]}</div></div>; };
  const k = easeOut(t, fat, fat + 0.3);
  return <>{card(a, "A", ca, 50, at, -1.6)}{card(b, "B", cb, 562, b2, 1.6)}{t > fat && <div style={{ position: "absolute", left: 0, right: 0, top: 575, textAlign: "center", opacity: k }}><span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 48, color: "#2B1B3A", background: "#FFFAF0", padding: "10px 30px 14px", borderRadius: L === "ink" ? 0 : 40, border: L === "ink" ? `6px solid ${BLK}` : L === "toon" ? `6px solid ${PLUM}` : undefined }}>{follow}</span></div>}</>;
};
