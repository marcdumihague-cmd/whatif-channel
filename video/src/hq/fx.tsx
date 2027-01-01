// Effects, compositing and motion graphics for the HQ style. Everything is a pure function of t.
// World-space parts return SVG (use inside <Plane>); screen-space parts return a full-screen absolutely positioned layer.
import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Cam, clamp, dark, ease, easeOut, H, INK, lerp, lite, mix, noise, rnd, spring, W } from "./core";

export const font = "'Inter Display', Inter, sans-serif";
type P = [number, number];
const TAU = Math.PI * 2, F = 1 / 30;
const n1 = (v: number) => v.toFixed(1), n3 = (v: number) => v.toFixed(3);
const twos = (t: number) => Math.floor(t * 15 + 1e-4); // drawings change every 2nd frame, like hand animation
const useId = () => React.useId().replace(/:/g, "") + "_";
const poly = (p: P[]) => "M" + p.map(([x, y]) => `${n1(x)} ${n1(y)}`).join("L") + "Z";
const smooth = (p: P[]) => { // closed soft curve through the midpoints
  const m = (a: P, b: P) => `${n1((a[0] + b[0]) / 2)} ${n1((a[1] + b[1]) / 2)}`;
  return `M${m(p[p.length - 1], p[0])}` + p.map((q, i) => `Q${n1(q[0])} ${n1(q[1])} ${m(q, p[(i + 1) % p.length])}`).join("") + "Z";
};
const wedge = (x: number, y: number, a: number, r0: number, r1: number, w: number) => { // needle: sharp at r0, w wide at r1
  const c = Math.cos(a), s = Math.sin(a), X = x + c * r1, Y = y + s * r1;
  return `M${n1(x + c * r0)} ${n1(y + s * r0)}L${n1(X - s * w)} ${n1(Y + c * w)}L${n1(X + s * w)} ${n1(Y - c * w)}Z`;
};
const splat = (x: number, y: number, r: number, seed: number, arms = 11, sy = 1) => { // ink splash: uneven arms, a few long thin ones with a drop at the end
  const p: P[] = [];
  for (let i = 0; i < arms; i++) {
    const a = ((i + (rnd(seed + i) - 0.5) * 0.75) / arms) * TAU, far = Math.pow(rnd(seed + i * 3 + 1), 2.2), L = r * (0.98 + far * 0.72), w = (TAU / arms) * (0.2 - far * 0.09), b = r * (0.76 + rnd(seed + i * 5) * 0.14);
    const q = (d: number, rr: number) => p.push([x + Math.cos(a + d) * rr, y + Math.sin(a + d) * rr * sy]);
    q(-w * 2.2, b); q(-w * 1.0, b * 1.03); q(-w * 0.45, lerp(b, L, 0.72)); q(-w * 0.85, L * 0.96); q(-w * 0.3, L * 1.05); q(w * 0.5, L * 1.04); q(w * 0.85, L * 0.95); q(w * 0.4, lerp(b, L, 0.7)); q(w * 1.1, b * 1.02); q(w * 2.2, b * 0.97);
  }
  return smooth(p);
};
// dry-brush stroke from x0 to x1 around y: fat body, tapered start, split bristles at the end. k = how much is drawn
const brush = (x0: number, x1: number, y: number, h: number, seed: number, k = 1) => {
  const L = (x1 - x0) * k, top: P[] = [], bot: P[] = [], N = 10, B = 11;
  for (let i = 0; i <= N; i++) {
    const u = i / N, body = 1 - 0.14 * u, bow = Math.sin(u * Math.PI) * h * -0.08;
    top.push([x0 + L * u, y + bow - h * 0.5 * body + (rnd(seed + i) - 0.5) * h * 0.07]);
    bot.unshift([x0 + L * u - h * 0.1, y + bow + h * 0.5 * body + (rnd(seed + i + 40) - 0.5) * h * 0.07]);
  }
  const tail = Array.from({ length: B }, (_, i): P => [x0 + L + (i % 2 ? -0.1 - rnd(seed + i) * 0.5 : 0.1 + rnd(seed + i + 9) * 0.75) * h, y - h * 0.43 + ((i + 0.5) / B) * h * 0.86]); // bristle ends
  const f = ([a, b]: P) => `${n1(a)} ${n1(b)}`, nose = `Q${n1(x0 - h * 0.42)} ${n1(y + h * 0.42)} ${n1(x0 - h * 0.34)} ${n1(y + h * 0.05)}T${f(top[0])}`;
  const soft = (p: P[]) => p.slice(0, -1).map((q, i) => `Q${f(q)} ${f([(q[0] + p[i + 1][0]) / 2, (q[1] + p[i + 1][1]) / 2])}`).join("") + `L${f(p[p.length - 1])}`;
  return `M${f(top[0])}${soft(top)}L${tail.map(f).join("L")}L${f(bot[0])}${soft(bot)}${nose}Z`;
};

// ---------- lettering ----------
let ctx: CanvasRenderingContext2D | null = null;
const measured: Record<string, number> = {};
const width = (s: string, size: number) => { // Inter Display Black advance width
  if (!(s in measured)) {
    ctx ??= document.createElement("canvas").getContext("2d")!;
    ctx.font = `900 100px ${font}`; measured[s] = ctx.measureText(s).width;
  }
  return (measured[s] / 100) * size;
};
const fit = (s: string, max: number, room: number) => Math.min(max, (room / width(s, 100)) * 100);
type Glyph = { ch: string; x: number; w: number };
const layout = (s: string, size: number, track = 0): Glyph[] => { // glyph centres around 0, kerning kept
  const tot = width(s, size) + track * (s.length - 1);
  return [...s].map((ch, i) => { const w = width(ch, size); return { ch, w, x: width(s.slice(0, i + 1), size) - w / 2 + track * i - tot / 2 }; });
};
// Drawn lettering: ink body with depth, cel-shaded face, bright top edge. tf = extra transform of glyph i (about its own middle)
const Letters: React.FC<{ g: Glyph[]; size: number; c: string; ink?: string; line?: number; depth?: number; keyline?: string; tf?: (i: number) => string; op?: (i: number) => number; shine?: number }> =
  ({ g, size, c, ink = INK, line = 0.17, depth = 0.07, keyline, tf, op, shine }) => {
    const id = useId(), cap = size * 0.73, tr = (q: Glyph, i: number) => `translate(${n1(q.x)} 0) ${tf ? tf(i) : ""}`;
    const pass = (key: string, p: React.SVGProps<SVGTextElement>, each?: (i: number) => React.SVGProps<SVGTextElement>) => (
      <g key={key}>{g.map((q, i) => q.ch !== " " && <text key={i} transform={tr(q, i)} y={cap / 2} opacity={op?.(i)} {...p} {...each?.(i)}>{q.ch}</text>)}</g>
    );
    const w = size * line, sh = c === "#FFFFFF" || /^#FFF/i.test(c) ? mix(c, "#5A3AA8", 0.3) : parseInt(c.slice(1, 3), 16) > 180 ? mix(c, "#E0205E", 0.42) : mix(c, "#0E1C6A", 0.4); // shade keeps the colour rich, never grey
    return (
      <g fontFamily={font} fontWeight={900} fontSize={size} textAnchor="middle" strokeLinejoin="round">
        <defs>
          <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={0} y1={-cap / 2} x2={-size * 0.09} y2={cap / 2}>
            <stop offset="0" stopColor={lite(c, 0.32)} /><stop offset="0.3" stopColor={lite(c, 0.12)} /><stop offset="0.62" stopColor={c} />
            <stop offset="0.625" stopColor={mix(c, sh, 0.8)} /><stop offset="1" stopColor={sh} />
          </linearGradient>
          {shine !== undefined && g.map((q, i) => (
            <linearGradient key={i} id={`${id}s${i}`} gradientUnits="userSpaceOnUse" x1={shine - q.x - size * 0.3} y1={0} x2={shine - q.x + size * 0.3} y2={size * 0.16}>
              {[[0, 0], [0.25, 0], [0.27, 1], [0.6, 1], [0.62, 0], [0.7, 0], [0.71, 0.85], [0.8, 0.85], [0.81, 0]].map(([o, a], j) => <stop key={j} offset={o} stopColor="#FFFFFF" stopOpacity={a} />)}
            </linearGradient>
          ))}
        </defs>
        {depth > 0 && pass("d", { fill: ink, stroke: ink, strokeWidth: w * (keyline ? 1.55 : 1), dy: size * depth })}
        {keyline && pass("k", { fill: ink, stroke: ink, strokeWidth: w * 1.55 })}
        {keyline && pass("w", { fill: keyline, stroke: keyline, strokeWidth: w * 0.95 })}
        {pass("o", { fill: ink, stroke: ink, strokeWidth: keyline ? w * 0.42 : w })}
        {pass("e", { fill: lite(c, 0.72) })}
        {pass("f", { fill: `url(#${id})`, dy: Math.max(1.5, size * 0.017) })}
        {shine !== undefined && pass("s", {}, (i) => ({ fill: `url(#${id}s${i})` }))}
      </g>
    );
  };
const Screen: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1080 1920" width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>{children}</svg>
);

// ---------- colour script ----------
type Mood = "sunset" | "night" | "emergency" | "golden" | "cold" | "flash";
const MOODS: Record<Mood, { tint: string; leak: string; hot: P; vig: string; v: number; g: number }> = {
  sunset: { tint: "linear-gradient(200deg,#FFB05C 0%,#F2708A 42%,#4B3A9C 100%)", leak: "255,150,70", hot: [88, 16], vig: "36,10,56", v: 0.62, g: 0.5 },
  night: { tint: "linear-gradient(165deg,#5A7CFF 0%,#3B3AA8 45%,#1B0F4A 100%)", leak: "110,130,255", hot: [14, 12], vig: "6,4,30", v: 0.78, g: 0.5 },
  emergency: { tint: "linear-gradient(180deg,#B8F0F4 0%,#5E86C8 45%,#5A1F5E 100%)", leak: "255,60,70", hot: [50, 4], vig: "20,4,34", v: 0.68, g: 0.42 },
  golden: { tint: "linear-gradient(155deg,#FFE08A 0%,#FFAE5E 48%,#8A4A86 100%)", leak: "255,196,96", hot: [12, 18], vig: "60,20,40", v: 0.5, g: 0.5 },
  cold: { tint: "linear-gradient(180deg,#CFEBFF 0%,#6C98D8 50%,#2A2E72 100%)", leak: "170,215,255", hot: [80, 8], vig: "8,14,44", v: 0.62, g: 0.42 },
  flash: { tint: "linear-gradient(170deg,#FFF0C2 0%,#FFC48A 50%,#B8709C 100%)", leak: "255,186,96", hot: [50, 6], vig: "120,50,70", v: 0, g: 0.5 }, // flashback: edges burn out to cream
};
const FILL: React.CSSProperties = { position: "absolute", inset: 0 };
export const Grade: React.FC<{ mood: Mood; o?: number }> = ({ mood, o = 1 }) => {
  const f = useCurrentFrame(), { fps } = useVideoConfig(), t = f / fps, m = MOODS[mood];
  const hx = n1(m.hot[0] + noise(t * 0.35, 3) * 6), hy = n1(m.hot[1] + noise(t * 0.3, 8) * 3), a = 0.34 + noise(t * 0.9, 5) * 0.05;
  const beat = (p: number) => n3(0.1 + 0.42 * Math.pow(Math.max(0, Math.sin(t * TAU * 0.8 + p)), 1.6)); // slow beacon, well under any flicker limit
  const leaks = mood === "emergency"
    ? `radial-gradient(75% 48% at 0% 22%, rgba(255,40,60,${beat(0)}), transparent 72%), radial-gradient(75% 48% at 100% 26%, rgba(70,110,255,${beat(Math.PI)}), transparent 72%)`
    : (mood === "flash" ? "radial-gradient(80% 64% at 50% 50%, transparent 50%, rgba(255,170,90,0.34) 88%, rgba(255,214,150,0.8) 118%), " : "") + `radial-gradient(38% 20% at ${hx}% ${hy}%, rgba(255,236,214,${n3(a * 0.75)}), transparent 75%), radial-gradient(95% 55% at ${hx}% ${hy}%, rgba(${m.leak},${n3(a)}), transparent 74%), linear-gradient(${n1(112 + noise(t * 0.2, 1) * 8)}deg, transparent 58%, rgba(${m.leak},0.13) 70%, transparent 83%)`;
  return ( // no wrapper: a parent with opacity would cut the blend modes off from the picture
    <>
      <div style={{ ...FILL, background: m.tint, mixBlendMode: "soft-light", opacity: m.g * o }} />
      <div style={{ ...FILL, background: leaks, mixBlendMode: "screen", opacity: o }} />
      <div style={{ ...FILL, background: `radial-gradient(78% 66% at 50% 47%, transparent 52%, rgba(${m.vig},${m.v * 0.5}) 84%, rgba(${m.vig},${m.v}) 112%)`, opacity: o }} />
      <div style={{ ...FILL, backgroundImage: `url(${staticFile("v2/grain.png")})`, backgroundPosition: `${(twos(t) * 173) % 512}px ${(twos(t) * 311) % 512}px`, mixBlendMode: "overlay", opacity: 0.1 * o }} />
    </>
  );
};

// ---------- transitions ----------
type T = { u: number; kin: number; kout: number; s: number; full: boolean; half: number; c: string };
const Whip = ({ u, half, c }: T) => {
  const PW = 1320, X = 540 - (u / half) * (PW + 960);
  const streak = (i: number, y: number, h: number, l: number, r: number) => { // one brush smear, pointed at both ends
    const a = X - l, b = X + r, w = (rnd(i + 5) - 0.5) * h * 0.5;
    return `M${n1(a)} ${n1(y + w)}Q${n1(a + 240)} ${n1(y - h * 0.62)} ${n1(a + 520)} ${n1(y - h * 0.6)}L${n1(b - 520)} ${n1(y - h * 0.6)}Q${n1(b - 240)} ${n1(y - h * 0.55)} ${n1(b)} ${n1(y - w)}Q${n1(b - 260)} ${n1(y + h * 0.62)} ${n1(b - 520)} ${n1(y + h * 0.6)}L${n1(a + 520)} ${n1(y + h * 0.6)}Q${n1(a + 200)} ${n1(y + h * 0.5)} ${n1(a)} ${n1(y + w)}Z`;
  };
  const tone = [dark(c, 0.55), dark(c, 0.32), c, dark(c, 0.15)];
  return (
    <>
      <rect x={X - 900} y={-10} width={1800} height={1940} fill={tone[0]} />
      {Array.from({ length: 23 }, (_, i) => <path key={i} d={streak(i, i * 88, 122, PW + rnd(i) * 340 - 60, PW + rnd(i + 30) * 340 - 60)} fill={tone[Math.floor(rnd(i + 60) * 4)]} />)}
      {Array.from({ length: 26 }, (_, i) => { const y = rnd(i + 90) * 1920, L = 500 + rnd(i + 12) * 900, o = (rnd(i + 44) - 0.5) * 2200; return <path key={i} d={`M${n1(X + o)} ${n1(y)}l${n1(L * 0.3)} ${n1(-4 - rnd(i) * 12)}l${n1(L * 0.7)} 6l${n1(-L * 0.7)} ${n1(4 + rnd(i) * 9)}Z`} fill={i % 5 === 0 ? "#FFFFFF" : i % 2 ? lite(c, 0.45) : INK} opacity={0.9} />; })}
    </>
  );
};
const InkSplash = ({ kin, kout, full, c }: T) => {
  if (kout <= 0) {
    const r = 1900 * (1 - Math.pow(1 - kin, 1.3)), deep = mix(INK, c, 0.2), glow = mix(INK, c, 0.42);
    return (
      <>
        <path d={splat(540, 900, r * 1.07, 11, 13)} fill={c} />
        <path d={splat(552, 890, r, 11, 13)} fill={INK} />
        {full && <rect width={W} height={H} fill={INK} />}
        {Array.from({ length: 16 }, (_, i) => { const a = rnd(i + 3) * TAU, q = r * (1.25 + rnd(i) * 0.9) + 60, z = (14 + rnd(i + 8) * 44) * (1 - kin * 0.4), x = n1(540 + Math.cos(a) * q), y = n1(900 + Math.sin(a) * q); return <ellipse key={i} cx={x} cy={y} rx={z * 1.5} ry={z * 0.8} transform={`rotate(${n1((a / TAU) * 360)} ${x} ${y})`} fill={i % 3 ? INK : c} />; })}
        <path d={splat(500, 860, r * 0.62, 31, 12)} fill={deep} /><path d={splat(560, 930, r * 0.34, 52, 11)} fill={glow} /><path d={splat(540, 900, r * 0.15, 5, 9)} fill={c} />
      </>
    );
  }
  // the ink runs off the picture; strands at the top lag behind
  const y0 = lerp(-160, 2500, Math.pow(kout, 1.2)), edge = (lag: number, down: number, sd: number) => {
    const y = y0 + down;
    const p: string[] = [`M-20 ${n1(y)}`], N = 9, w = 1120 / N;
    for (let i = 0; i < N; i++) {
      const x = -20 + i * w, tall = (120 + rnd(i + sd) * 560) * lag * (0.45 + kout), g = w * (0.2 + rnd(i + sd + 7) * 0.12), y1 = y + rnd(i + sd + 20) * 70;
      p.push(`C${n1(x + g)} ${n1(y1)} ${n1(x + w / 2 - g * 0.5)} ${n1(y1 - tall * 0.3)} ${n1(x + w / 2 - 9)} ${n1(y1 - tall)}`, `Q${n1(x + w / 2)} ${n1(y1 - tall - 26)} ${n1(x + w / 2 + 9)} ${n1(y1 - tall)}`, `C${n1(x + w / 2 + g * 0.5)} ${n1(y1 - tall * 0.3)} ${n1(x + w - g)} ${n1(y1)} ${n1(x + w)} ${n1(y + rnd(i + sd + 21) * 40)}`);
    }
    return p.join("") + `L1100 ${n1(y + 2900)}L-20 ${n1(y + 2900)}Z`;
  };
  return (
    <>
      <path d={edge(1.15, 0, 2)} fill={c} /><path d={edge(0.85, 26, 2)} fill={INK} /><path d={edge(0.8, 560, 13)} fill={mix(INK, c, 0.2)} /><path d={edge(0.7, 1080, 25)} fill={mix(INK, c, 0.42)} />
      {Array.from({ length: 14 }, (_, i) => { const z = (8 + rnd(i) * 22) * (1 - kout); return <ellipse key={i} cx={rnd(i + 70) * W} cy={y0 - 200 - rnd(i + 4) * 700} rx={z * 0.8} ry={z * 1.7} fill={i % 3 ? INK : c} />; })}
    </>
  );
};
const Flash = ({ kin, kout, s, full, c }: T) => {
  const star = (r: number, seed: number) => poly(Array.from({ length: 44 }, (_, i) => { const a = (i / 44) * TAU, q = r * (i % 2 ? 0.62 : 1.05 + rnd(i + seed) * 0.7); return [540 + Math.cos(a) * q, 880 + Math.sin(a) * q] as P; }));
  if (kout <= 0) { const r = 2050 * Math.pow(kin, 2.2); return <><path d={star(r * 1.2, s)} fill={c} /><path d={star(r, s + 5)} fill="#FFFDF4" />{full && <rect width={W} height={H} fill="#FFFDF4" />}</>; }
  return (
    <>
      <rect width={W} height={H} fill="#FFFDF4" opacity={Math.pow(1 - kout, 1.6) * 0.92} />
      {Array.from({ length: 34 }, (_, i) => { const a = ((i + rnd(i + s * 7)) / 34) * TAU; return <path key={i} d={wedge(540, 880, a, 260 + kout * 900 + rnd(i + s) * 260, 1500, (16 + rnd(i + s * 3) * 44) * (1 - kout * 0.7))} fill={i % 3 ? "#FFFDF4" : c} opacity={clamp(3 * (1 - kout))} />; })}
    </>
  );
};
const Iris = ({ kin, kout, s, full, c }: T) => {
  const k = kout > 0 ? Math.pow(kout, 1.7) : Math.pow(1 - kin, 1.5), r = 1420 * k;
  const ring = (q: number, seed: number, amp: number) => smooth(Array.from({ length: 26 }, (_, i) => { const a = (i / 26) * TAU + k * 1.4, z = Math.max(0, q) * (1 + (rnd(i + seed) - 0.5) * amp); return [540 + Math.cos(a) * z, 880 + Math.sin(a) * z] as P; }));
  if (full) return <><rect width={W} height={H} fill={INK} /><path d="M540 800Q546 874 620 880Q546 886 540 960Q534 886 460 880Q534 874 540 800Z" fill={lite(c, 0.6)} transform={`rotate(${s * 20} 540 880)`} /></>;
  const out = "M-9 -9H1089V1929H-9Z ";
  return <><path d={out + ring(r - 26, s % 4, 0.07)} fill={c} fillRule="evenodd" /><path d={out + ring(r + 22, (s % 4) + 30, 0.1)} fill={lite(c, 0.6)} fillRule="evenodd" /><path d={out + ring(r + 46, (s % 4) + 60, 0.08)} fill={INK} fillRule="evenodd" /></>;
};
const RINGS = [0, 170, 400, 760, 1500], SECT = 13;
const SHARDS = (() => { // glass broken around one point: 4 rings of cells that tile the whole picture
  const pt = (j: number, i: number): P => { const m = i % SECT, a = (m / SECT) * TAU + (rnd(m + 3) - 0.5) * 0.3 + (j === 0 ? 0 : (rnd(m * 7 + j) - 0.5) * 0.16), r = RINGS[j] * (j === 0 || j === 4 ? 1 : 0.84 + rnd(m + j * 31) * 0.32); return [540 + Math.cos(a) * r, 900 + Math.sin(a) * r]; };
  return RINGS.slice(1).flatMap((_, j) => Array.from({ length: SECT }, (_, i) => { const p = [pt(j, i), pt(j + 1, i), pt(j + 1, i + 1), pt(j, i + 1)]; return { p, j, i, cx: p.reduce((a, q) => a + q[0], 0) / 4, cy: p.reduce((a, q) => a + q[1], 0) / 4 }; }));
})();
const Shatter = ({ kin, kout: g, full, c }: T) => {
  const crack = clamp(kin / 0.45), tones = [dark(c, 0.5), dark(c, 0.3), c, lite(c, 0.35), dark(c, 0.62)];
  return (
    <>
      {full && <rect width={W} height={H} fill={dark(c, 0.4)} />}
      {SHARDS.map((q) => {
        const n = q.j * SECT + q.i, tone = tones[Math.floor(rnd(n + 2) * 5)], k = clamp((kin - 0.3 - q.j * 0.1) / 0.36); if (k <= 0) return null;
        const dx = (q.cx - 540) * g * (1.2 + rnd(n)), dy = (q.cy - 900) * g * 0.9 - 260 * g + 1500 * g * g * (0.5 + rnd(n + 9)), z = k * (1 - g * 0.55);
        return (
          <g key={n} transform={`translate(${n1(q.cx + dx)} ${n1(q.cy + dy)}) rotate(${n1((rnd(n + 4) - 0.5) * 500 * g)}) scale(${n3(z * (1 - Math.abs(Math.sin(g * 3 + rnd(n))) * 0.4 * g))} ${n3(z)}) translate(${n1(-q.cx)} ${n1(-q.cy)})`}>
            <path d={poly(q.p)} fill={tone} stroke={g > 0 ? INK : tone} strokeWidth={g > 0 ? 7 : 3} strokeLinejoin="round" />
            <path d={poly([q.p[0], q.p[1], [lerp(q.p[1][0], q.p[2][0], 0.3), lerp(q.p[1][1], q.p[2][1], 0.3)]])} fill="#FFFFFF" opacity={0.32} />
          </g>
        );
      })}
      {g <= 0 && <g stroke="#FFFFFF" fill="none" strokeLinejoin="round">{SHARDS.filter((q) => q.j * 0.25 < crack).map((q, n) => <path key={n} d={"M" + q.p.slice(0, 3).map((a) => a.map(n1).join(" ")).join("L")} strokeWidth={9 - q.j * 1.6} />)}</g>}
    </>
  );
};
const KINDS = { whip: [Whip, "#7B4DFF"], ink: [InkSplash, "#5B2BD9"], flash: [Flash, "#FFD84A"], iris: [Iris, "#FF5C8A"], shatter: [Shatter, "#5FA8FF"] } as const;
export const Transition: React.FC<{ t: number; at: number; kind: keyof typeof KINDS; c?: string }> = ({ t, at, kind, c }) => {
  const u = t - at, HOLD = 0.018, half = 0.23; // full cover for a bit more than one frame on each side of the cut
  if (Math.abs(u) >= half) return null;
  const [draw, c0] = KINDS[kind];
  return <Screen>{draw({ u, half, kin: clamp((u + half) / (half - HOLD)), kout: clamp((u - HOLD) / (half - HOLD)), s: twos(t), full: Math.abs(u) <= HOLD, c: c ?? c0 })}</Screen>;
};

// ---------- world-space effects (SVG) ----------
export const ImpactLines: React.FC<{ x: number; y: number; t: number; at: number; c: string; dur?: number; r?: number }> = ({ x, y, t, at, c, dur = 0.5, r = 330 }) => {
  const u = (t - at) / dur; if (u < 0 || u >= 1) return null;
  const s = twos(t), grow = 1 - Math.pow(1 - clamp(u * 3 + 0.3), 2), N = 46;
  return (
    <g fill={c}>
      {Array.from({ length: N }, (_, i) => {
        const j = i + s * 53, big = rnd(j + 1) > 0.72, a = ((i + rnd(j) * 0.9) / N) * TAU, r0 = r * (0.9 + rnd(j + 2) * 0.75) + u * u * 1100;
        return <path key={i} d={wedge(x, y, a, r0, 1500, (big ? 30 : 9) * (0.5 + rnd(j + 3)) * grow * (1 - u * 0.55))} opacity={big ? 0.95 : 0.8} />;
      })}
    </g>
  );
};
export const Shockwave: React.FC<{ x: number; y: number; t: number; at: number; c?: string; r?: number; flat?: number; dur?: number }> = ({ x, y, t, at, c = "#FFFFFF", r = 520, flat = 1, dur = 0.5 }) => { // flat 0.25 = ring lying on the floor
  const u = (t - at) / dur; if (u < 0 || u >= 1) return null;
  const R = r * (1 - Math.pow(1 - u, 3)), th = r * 0.17 * Math.pow(1 - u, 1.5), s = twos(t);
  const ring = (q: number, amp: number, ox: number) => smooth(Array.from({ length: 22 }, (_, i) => { const a = (i / 22) * TAU, z = q * (1 + (rnd(i + s * 9) - 0.5) * amp); return [x + Math.cos(a) * z + ox, y + (Math.sin(a) * z + ox * 0.6) * flat] as P; }));
  return (
    <g fillRule="evenodd">
      <path d={ring(R + 6, 0.02, 0) + ring(Math.max(1, R - th * 1.5), 0.07, th * 0.3)} fill={mix(c, "#6A3BFF", 0.35)} opacity={0.55} />
      <path d={ring(R, 0.02, 0) + ring(Math.max(1, R - th), 0.05, th * 0.35)} fill={c} />
      {Array.from({ length: 12 }, (_, i) => { const a = ((i + rnd(i)) / 12) * TAU, q = R * 1.1 + 20, L = 70 * (1 - u) * (0.5 + rnd(i + 5)); return <path key={i} d={wedge(0, 0, a, q + L, q, 7 * (1 - u))} transform={`translate(${n1(x)} ${n1(y)}) scale(1 ${flat})`} fill={c} />; })}
    </g>
  );
};
export const Sparks: React.FC<{ x: number; y: number; t: number; at: number; c?: string; n?: number; dir?: number; spread?: number; power?: number }> = ({ x, y, t, at, c = "#FFD25A", n = 26, dir = -90, spread = 360, power = 1 }) => { // dir/spread in degrees
  const u = t - at; if (u < 0 || u > 1) return null;
  const pos = (i: number, q: number): P => { const a = ((dir + (rnd(i) - 0.5) * spread) * Math.PI) / 180, v = (500 + rnd(i + 20) * 1300) * power, d = (1 - Math.exp(-4.2 * q)) / 4.2; return [x + Math.cos(a) * v * d, y + Math.sin(a) * v * d + 700 * q * q]; };
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const life = 0.35 + rnd(i + 7) * 0.6, k = u / life; if (k >= 1) return null;
        const [ax, ay] = pos(i, u), [bx, by] = pos(i, Math.max(0, u - 0.055)), w = (5 + rnd(i + 3) * 9) * (1 - k), L = Math.hypot(ax - bx, ay - by) || 1, ux = (ax - bx) / L, uy = (ay - by) / L;
        const col = k < 0.25 ? "#FFFFFF" : k < 0.6 ? c : mix(c, "#FF4A3A", 0.55);
        if (i % 6 === 0) { const z = w * 3.4, q = z * 0.12; return <path key={i} transform={`translate(${n1(ax)} ${n1(ay)}) rotate(${n1(u * 300 + i * 40)})`} d={`M0 ${-z}Q${q} ${-q} ${z} 0Q${q} ${q} 0 ${z}Q${-q} ${q} ${-z} 0Q${-q} ${-q} 0 ${-z}Z`} fill={col} />; }
        return <path key={i} d={`M${n1(bx)} ${n1(by)}L${n1(ax - uy * w)} ${n1(ay + ux * w)}L${n1(ax + ux * w * 1.6)} ${n1(ay + uy * w * 1.6)}L${n1(ax + uy * w)} ${n1(ay - ux * w)}Z`} fill={col} />;
      })}
    </g>
  );
};
export const Dust: React.FC<{ x: number; y: number; t: number; at: number; c?: string; s?: number; dir?: -1 | 0 | 1; ink?: boolean }> = ({ x, y, t, at, c = "#D9CBE8", s = 1, dir = 0, ink = true }) => { // dir 0 = both sides
  const u = (t - at) / 0.75; if (u < 0 || u >= 1) return null;
  const e = 1 - Math.pow(1 - u, 3);
  const puffs = Array.from({ length: 14 }, (_, i) => {
    const side = dir || (i % 2 ? 1 : -1), far = 50 + rnd(i) * 300, px = x + side * far * e * s, py = y - (12 + rnd(i + 4) * 95) * e * s - 40 * u * u * s, r = (20 + rnd(i + 9) * 54) * s * Math.max(0, Math.sin(clamp(u * 1.0 + 0.12) * Math.PI)), seed = i * 11 + (Math.floor(twos(t) / 2) % 3), N = 7;
    const lump = (q: number, ox: number, oy: number) => { // cloud outline made of arcs
      const pt = (k: number): P => { const a = (k / N) * TAU + i, z = q * (0.86 + rnd(seed + (k % N)) * 0.22); return [px + ox + Math.cos(a) * z, py + oy + Math.sin(a) * z * 0.86]; };
      return `M${pt(0).map(n1).join(" ")}` + Array.from({ length: N }, (_, k) => { const a = pt(k), b = pt((k + 1) % N), R = n1(Math.hypot(a[0] - b[0], a[1] - b[1]) * 0.56); return `A${R} ${R} 0 0 1 ${n1(b[0])} ${n1(b[1])}`; }).join("") + "Z";
    };
    return { r, body: lump(r, 0, 0), light: lump(r * 0.68, -r * 0.18, -r * 0.24) };
  }).filter((p) => p.r > 2);
  return <g strokeLinejoin="round">{ink && puffs.map((p, i) => <path key={i} d={p.body} fill={INK} stroke={INK} strokeWidth={9 * s * (1 - u * 0.6)} />)}{puffs.map((p, i) => <path key={i} d={p.body} fill={mix(c, "#6A5A9C", 0.45)} />)}{puffs.map((p, i) => <path key={i} d={p.light} fill={c} />)}</g>;
};
export const LightShaft: React.FC<{ x: number; y: number; t: number; w?: number; len?: number; angle?: number; c?: string; o?: number; seed?: number }> = ({ x, y, t, w = 260, len = 1500, angle = 24, c = "#FFD79A", o = 0.5, seed = 0 }) => { // starts at x,y, falls towards the right for angle > 0; best on a Plane with blend="screen"
  const id = useId(), wob = noise(t * 0.5, seed) * 0.1, beam = (a: number, b: number, k: number, op: number) => <path d={poly([[w * a, 0], [w * b, 0], [w * b * k + 60 * k, len], [w * a * k - 60 * k, len]])} fill={`url(#${id})`} opacity={op} />;
  return (
    <g transform={`translate(${x} ${y}) rotate(${-angle})`} opacity={o}>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c} stopOpacity={0.85} /><stop offset="0.55" stopColor={c} stopOpacity={0.32} /><stop offset="1" stopColor={c} stopOpacity={0} /></linearGradient></defs>
      {beam(-0.5, 0.5, 1.7, 0.5)}{beam(-0.42 + wob, -0.1 + wob * 0.5, 1.7, 0.6)}{beam(0.04 - wob, 0.3 - wob * 0.6, 1.75, 0.75 + wob)}{beam(0.36, 0.44 + wob * 0.4, 1.8, 0.6)}
      {Array.from({ length: 16 }, (_, i) => { const k = (rnd(i + seed) + t * (0.025 + rnd(i + 5) * 0.03)) % 1, px = (rnd(i + 30) - 0.5) * w * 1.5 + noise(t * 0.6, i + 9) * 34; return <circle key={i} cx={px} cy={k * len * 0.85} r={2.5 + rnd(i + 2) * 5} fill={lite(c, 0.6)} opacity={Math.sin(k * Math.PI) * (0.55 + 0.4 * noise(t * 2.2, i))} />; })}
    </g>
  );
};
export const Embers: React.FC<{ t: number; n?: number; c?: string; x?: number; y?: number; w?: number; h?: number }> = ({ t, n = 34, c = "#FFC46B", x = 0, y = 0, w = W, h = H }) => (
  <g>{Array.from({ length: n }, (_, i) => {
    const k = (rnd(i) + t * (0.06 + rnd(i + 3) * 0.12)) % 1, r = 3 + rnd(i + 8) * 7, px = x + rnd(i + 40) * w + noise(t * 0.7, i) * 60 + k * 50, py = y + h * (1 - k), o = Math.sin(k * Math.PI) * (0.6 + 0.4 * noise(t * 3, i + 60));
    return <g key={i} opacity={clamp(o)}><circle cx={px} cy={py} r={r * 2.6} fill={c} opacity={0.2} /><ellipse cx={px} cy={py} rx={r} ry={r * (0.55 + 0.4 * Math.abs(noise(t * 2, i + 5)))} fill={lite(c, 0.45)} transform={`rotate(${n1(t * 60 + i * 50)} ${n1(px)} ${n1(py)})`} /></g>;
  })}</g>
);
const HEART = "M0 88C-34 58 -98 18 -98 -34C-98 -72 -70 -94 -44 -94C-22 -94 -6 -80 0 -62C6 -80 22 -94 44 -94C70 -94 98 -72 98 -34C98 18 34 58 0 88Z";
const HeartFace: React.FC<{ c: string }> = ({ c }) => ( // three tones and a painted highlight, inside the outline
  <><path d={HEART} fill={c} /><path d="M98 -34C98 18 34 58 0 88C-28 64 -76 34 -92 -4C-60 34 -18 46 10 36C52 20 74 -14 70 -78C88 -70 98 -54 98 -34Z" fill={mix(c, "#4A1470", 0.42)} /><path d="M-78 -40C-78 -62 -62 -76 -44 -74C-34 -73 -36 -64 -46 -60C-58 -55 -62 -44 -64 -32C-66 -22 -78 -26 -78 -40Z" fill="#FFFFFF" opacity={0.9} /><ellipse cx={-62} cy={-10} rx={6} ry={8} fill="#FFFFFF" opacity={0.8} /></>
);
export const HeartBits: React.FC<{ x: number; y: number; t: number; at: number; n?: number; c?: string; s?: number }> = ({ x, y, t, at, n = 12, c = "#FF5C8A", s = 1 }) => (
  <g>{Array.from({ length: n }, (_, i) => {
    const st = at + rnd(i + 6) * 0.25, u = (t - st) / (0.9 + rnd(i + 2) * 0.9); if (u <= 0 || u >= 1) return null;
    const e = 1 - Math.pow(1 - u, 2.4), a = -Math.PI / 2 + (rnd(i) - 0.5) * 2.6, d = (170 + rnd(i + 9) * 270) * s, z = (0.16 + rnd(i + 12) * 0.28) * s * spring(t, st, 0.4) * Math.min(1, (1 - u) / 0.3);
    return <g key={i} transform={`translate(${n1(x + Math.cos(a) * d * e + Math.sin(u * 7 + i) * 22 * u)} ${n1(y + Math.sin(a) * d * e - 130 * u * u * s)}) rotate(${n1((rnd(i + 3) - 0.5) * 50 + Math.sin(u * 6 + i) * 14)}) scale(${n3(Math.max(0, z))})`}><path d={HEART} fill={INK} stroke={INK} strokeWidth={26} strokeLinejoin="round" /><HeartFace c={i % 3 ? c : lite(c, 0.35)} /></g>;
  })}</g>
);
const CRACK: P[] = [[4, -120], [-14, -52], [16, -30], [-12, 0], [18, 24], [-8, 48], [2, 110]]; // main zigzag, top to bottom
const HALVES = [-1, 1].map((d) => ({ p: [...CRACK, [d * 130, 110], [d * 130, -120]] as P[], v: [0, 0] as P, r: 0, d: 0 }));
const PIECES: { p: P[]; v: P; r: number; d: number }[] = [ // v = push, r = spin, d = delay
  { p: [[-130, -120], CRACK[0], CRACK[1], CRACK[2], [-46, -20], [-130, -40]], v: [-190, -330], r: -70, d: 0.05 },
  { p: [[-130, -40], [-46, -20], CRACK[2], CRACK[3], CRACK[4], [-40, 40], [-130, 20]], v: [-250, -140], r: -120, d: 0 },
  { p: [[-130, 20], [-40, 40], CRACK[4], CRACK[5], CRACK[6], [-130, 110]], v: [-120, -40], r: -50, d: 0.02 },
  { p: [CRACK[0], [130, -120], [130, -50], [52, -34], CRACK[2], CRACK[1]], v: [210, -350], r: 80, d: 0.08 },
  { p: [CRACK[2], [52, -34], [130, -50], [130, 14], [46, 30], CRACK[4], CRACK[3]], v: [270, -170], r: 130, d: 0.03 },
  { p: [CRACK[4], [46, 30], [130, 14], [130, 110], CRACK[6], CRACK[5]], v: [120, -30], r: 60, d: 0 },
];
export const CrackedHeart: React.FC<{ x: number; y: number; t: number; at: number; s?: number; c?: string }> = ({ x, y, t, at, s = 1, c = "#FF4D78" }) => { // beats, cracks at `at`, falls apart 0.4 s later
  const id = useId(), u = t - at, fall = u - 0.4; if (fall > 1.6) return null;
  const beat = u < 0 ? 0.05 * Math.pow(Math.max(0, Math.sin(t * 7.2)), 4) : 0.14 * Math.exp(-u * 14), shake = u > 0 && fall < 0 ? noise(t * 28, 3) * 9 * (1 - u) : 0, gap = clamp(u / 0.1) * 5 + clamp((u - 0.2) / 0.08) * 7, col = mix(c, "#6B5B8C", clamp(u * 1.2) * 0.45);
  const seg = (k: number) => "M" + CRACK.slice(0, Math.max(2, Math.round(k * CRACK.length))).map((q) => q.join(" ")).join("L");
  return (
    <g transform={`translate(${n1(x + shake)} ${n1(y)}) scale(${n3(s * (1 + beat))}) rotate(${n1(u > 0 ? shake * 0.4 : noise(t, 4) * 3)})`} strokeLinejoin="round">
      <clipPath id={`${id}h`}><path d={HEART} /></clipPath>
      {u < 0 ? <><path d={HEART} fill={INK} stroke={INK} strokeWidth={17} /><HeartFace c={c} /></> : (fall < 0 ? HALVES : PIECES).map((q, i, all) => {
        const g = Math.max(0, fall - q.d), side = i < all.length / 2 ? -1 : 1, dx = side * gap * 0.5 + q.v[0] * g, dy = q.v[1] * g + 1150 * g * g, mx = q.p.reduce((a, b) => a + b[0], 0) / q.p.length, my = q.p.reduce((a, b) => a + b[1], 0) / q.p.length;
        return (
          <g key={i} transform={`translate(${n1(dx + mx)} ${n1(dy + my)}) rotate(${n1(q.r * g * 1.6 + side * gap * 0.35)}) translate(${n1(-mx)} ${n1(-my)})`}>
            <clipPath id={`${id}${i}`}><path d={poly(q.p)} /></clipPath>
            <g clipPath={`url(#${id}${i})`}><path d={HEART} fill={INK} stroke={INK} strokeWidth={17} /><HeartFace c={col} />{fall > 0 && <path d={poly(q.p)} clipPath={`url(#${id}h)`} fill="none" stroke={INK} strokeWidth={11} />}</g>
          </g>
        );
      })}
      {u >= 0 && fall < 0 && <><path d={seg(clamp(u / 0.12))} clipPath={`url(#${id}h)`} fill="none" stroke={INK} strokeWidth={11} /><path d="M-14 -52L-52 -66M16 -30L56 -44M-12 0L-50 14M18 24L52 38" fill="none" stroke={INK} strokeWidth={7} strokeDasharray={70} strokeDashoffset={70 * (1 - clamp((u - 0.18) / 0.1))} /></>}
      {fall > 0 && fall < 0.6 && Array.from({ length: 12 }, (_, i) => { const a = rnd(i + 2) * TAU, v = 150 + rnd(i) * 420, z = (7 + rnd(i + 5) * 12) * (1 - fall / 0.6); return <path key={i} transform={`translate(${n1(Math.cos(a) * v * fall)} ${n1(Math.sin(a) * v * fall + 900 * fall * fall)}) rotate(${n1(fall * 700 + i * 30)})`} d={`M0 ${n1(-z)}L${n1(z)} ${n1(z * 0.6)}L${n1(-z * 0.8)} ${n1(z * 0.5)}Z`} fill={i % 2 ? col : lite(c, 0.4)} stroke={INK} strokeWidth={4} />; })}
    </g>
  );
};
/** Pieces that come LATE: nothing at the hit itself, then they pop up `late` seconds after it, hang in the air and fall. `box` draws cardboard boxes instead of stones. */
export const LateDebris: React.FC<{ x: number; y: number; t: number; at: number; late?: number; n?: number; w?: number; up?: number; s?: number; c?: string; box?: boolean }> = ({ x, y, t, at, late = 0.15, n = 16, w = 620, up = 620, s = 1, c = "#8C7FA8", box }) => <g strokeLinejoin="round">{Array.from({ length: n }, (_, i) => {
  const u = t - at - late - rnd(i + 31) * 0.12, h = up * (0.35 + 0.65 * rnd(i)), T = 0.34 + 0.12 * rnd(i + 8); if (u < 0) return null;
  const hang = 0.45 + rnd(i + 3) * 0.3, e = u < T ? 1 - (1 - u / T) ** 3 : u < T + hang ? 1 : 1 - ((u - T - hang) / 0.34) ** 2, land = e <= 0, Y = y - h * Math.max(0, e) - (u >= T && u < T + hang ? Math.sin((u - T) / hang * Math.PI) * 14 : 0), X = x + (rnd(i + 12) - 0.5) * w * (0.5 + 0.5 * clamp(u / T)), z = (box ? 46 : 20) * s * (0.6 + rnd(i + 5)), a = rnd(i + 2) * 360 + Math.min(u, T + hang + 0.34) * (rnd(i + 6) - 0.5) * 190;
  return <g key={i} transform={`translate(${n1(X)} ${n1(land ? y - z * 0.5 : Y)}) rotate(${n1(land && box ? 0 : a)})`}>{box ? <><path d={`M${-z} ${-z * 0.8}H${z}V${z * 0.8}H${-z}Z`} fill={c} stroke={INK} strokeWidth={6 * s} /><path d={`M${-z * 0.18} ${-z * 0.8}H${z * 0.18}V${z * 0.8}H${-z * 0.18}Z`} fill={lite(c, 0.35)} /></> : <path d={poly(Array.from({ length: 6 }, (_, k): P => { const q = (k / 6) * TAU, r = z * (0.75 + rnd(i * 7 + k) * 0.5); return [Math.cos(q) * r, Math.sin(q) * r]; }))} fill={c} stroke={INK} strokeWidth={5 * s} />}</g>; })}</g>;
export const SpeedLines: React.FC<{ t: number; c?: string; o?: number; n?: number; dir?: -1 | 1; speed?: number; x?: number; y?: number; w?: number; h?: number }> = ({ t, c = "#FFFFFF", o = 0.8, n = 46, dir = -1, speed = 5200, x = -300, y = 0, w = 1680, h = H }) => ( // dir = where the lines go: -1 left (we run right)
  <g opacity={o}>{Array.from({ length: n }, (_, i) => {
    const near = rnd(i + 3), v = speed * (0.55 + near * 0.8), L = 260 + near * 760, span = w + L * 2, run = rnd(i) * span + t * v, lap = Math.floor(run / span), px = run - lap * span - L, X = dir > 0 ? x + px : x + w - px;
    const q = rnd(i + lap * 17 + 9), yy = y + (q < 0.5 ? q * q * 1.7 : 1 - (1 - q) * (1 - q) * 1.7) * h, th = 2.5 + near * near * 15; // fewer lines across the faces in the middle
    return <path key={i} d={`M${n1(X)} ${n1(yy)}Q${n1(X - dir * L * 0.12)} ${n1(yy - th)} ${n1(X - dir * L * 0.35)} ${n1(yy - th * 0.7)}L${n1(X - dir * L)} ${n1(yy)}L${n1(X - dir * L * 0.35)} ${n1(yy + th * 0.6)}Z`} fill={i % 4 ? c : lite(c, 0.7)} opacity={0.45 + near * 0.55} />;
  })}</g>
);

// ---------- screen-space hit ----------
export const ImpactFrame: React.FC<{ t: number; at: number; x?: number; y?: number }> = ({ t, at, x = 540, y = 860 }) => { // 3 drawings: negative, positive, red; the real picture is turned into ink
  const f = Math.floor((t - at) / F + 1e-3); if (f < 0 || f > 2) return null;
  const line = (n: number, r: number, w: number, c: string) => Array.from({ length: n }, (_, i) => <path key={c + i} d={wedge(x, y, ((i + rnd(i + f * 40)) / n) * TAU, r * (0.8 + rnd(i + f * 9) * 0.9), 1700, w * (0.3 + rnd(i + f * 21)))} fill={c} />);
  return (
    <>
      <div style={{ ...FILL, backdropFilter: `grayscale(1) contrast(${f === 2 ? 3 : 9})${f === 0 ? " invert(1)" : ""}` }} />
      {f === 2 && <div style={{ ...FILL, background: "#FF2B4E", mixBlendMode: "multiply" }} />}
      <Screen>{f === 0 ? line(52, 430, 44, "#FFFFFF") : line(44, f === 1 ? 480 : 640, 40, "#07040F")}{f === 0 && line(20, 560, 22, "#07040F")}</Screen>
    </>
  );
};

// ---------- camera ----------
export const handheld = (t: number, cam: Cam, amount = 1, seed = 0): Cam => ({ // amount 1 = a calm operator, 3 = running
  x: cam.x + (noise(t * 0.9, seed) * 9 + noise(t * 2.7, seed + 1) * 3.5) * amount, y: cam.y + (noise(t * 1.1, seed + 2) * 8 + noise(t * 3.1, seed + 3) * 3.5) * amount,
  z: cam.z * (1 + noise(t * 0.6, seed + 4) * 0.004 * amount), r: (cam.r ?? 0) + (noise(t * 0.8, seed + 5) * 0.35 + noise(t * 2.3, seed + 6) * 0.12) * amount,
});
export const kick = (t: number, cam: Cam, times: number[]): Cam => times.reduce((c, at, i) => {
  const u = t - at; if (u < 0 || u > 0.7) return c;
  const s = Math.exp(-u * 7) * (1 - u / 0.7), j = (k: number) => noise(u * 26 + 3.5, i * 7 + k) * s;
  return { x: c.x + (j(1) * 46) / c.z, y: c.y + (j(2) * 46) / c.z, z: c.z * (1 + 0.11 * Math.exp(-u * 8) * (1 - u / 0.7)), r: (c.r ?? 0) + j(3) * 2.4 };
}, cam);
export const whip = (t: number, cam: Cam, at: number, dx: number): Cam => { // rushes dx away until `at`, arrives from the other side after it; keep |dx| <= 650 at zoom 1
  const u = t - at, k = clamp(1 - Math.abs(u) / 0.26); if (k <= 0) return cam;
  return { ...cam, x: cam.x + (u < 0 ? dx : -dx) * k * k * k, r: (cam.r ?? 0) + Math.sign(dx) * (u < 0 ? 1 : -1) * k * k * 1.6 };
};

// ---------- titles ----------
export const Hud: React.FC<{ t: number; amount: number; label: string; paidAt?: number; c?: string }> = ({ t, amount, label, paidAt, c = "#FFD23F" }) => {
  const u = paidAt === undefined ? -1 : t - paidAt, hot = u >= 0 ? Math.exp(-u * 4.5) : 0, a = Math.max(0, amount), n = String(Math.floor(a + 1e-6)).length;
  const size = 138, dw = width("0", size) * 0.98, cw = width(",", size) * 0.98, gw = width("$", size) * 1.02;
  const cells: { x: number; k: number; ch?: string }[] = [{ x: gw / 2, k: -1, ch: "$" }]; let X = gw;
  for (let k = n - 1; k >= 0; k--) { cells.push({ x: X + dw / 2, k }); X += dw; if (k % 3 === 0 && k > 0) { cells.push({ x: X + cw / 2, k: -1, ch: "," }); X += cw; } }
  const g: Glyph[] = [], tf: string[] = [];
  cells.forEach((q, i) => {
    const x = q.x - X / 2, hop = (u >= 0 && u < 0.9 ? -20 * Math.sin(clamp((u - i * 0.035) / 0.3) * Math.PI) * (1 - u) : 0) + Math.sin(t * 2.1 - i * 0.55) * 2.2;
    if (q.ch) { g.push({ ch: q.ch, x, w: 0 }); tf.push(`translate(0 ${n1(hop - (q.ch === "," ? 9 : 0))})`); return; } // the comma tail must clear the label
    const low = a / 10 ** q.k; let pos = q.k === 0 ? a : Math.floor(low + 1e-9) + clamp(((low % 1) - 0.9) * 10);
    const stop = 0.3 + (n - 1 - q.k) * 0.09; // after a payment the drums spin and stop one by one, left to right
    if (u >= 0 && u < stop + 0.25) pos += u < stop ? -(stop - u) * 15 - 0.22 : -0.22 * Math.cos((u - stop) * 2 * Math.PI) * Math.cos((u - stop) * 22);
    const lo = Math.floor(pos), fr = pos - lo;
    ([[lo, -fr], [lo + 1, 1 - fr]] as P[]).forEach(([d, off]) => { // digits sit on a drum: they flatten as they turn away
      const an = (off * Math.PI) / 2, sy = Math.cos(an); if (sy < 0.06) return;
      g.push({ ch: String(((d % 10) + 10) % 10), x, w: 0 }); tf.push(`translate(0 ${n1(hop + Math.sin(an) * size * 0.52)}) scale(1 ${n3(sy)})`);
    });
  });
  const sweep = u >= 0 && u < 1.6 ? lerp(-X * 0.75, X * 0.75, clamp((u - 0.55) / 0.55)) : lerp(-X * 0.9, X * 0.9, clamp(((t + 1.3) % 4.2) / 0.7));
  const ls = fit(label, 50, 620), lg = layout(label, ls, 5), lw = width(label, ls) + 5 * label.length, s2 = twos(t) >> 1;
  return (
    <Screen>
      <g transform={`translate(540 ${n1(172 + noise(t * 0.8, 2) * 2)}) scale(${n3(1 + 0.13 * hot * Math.cos(u * 20))}) rotate(${n1(-1.6 + noise(t * 0.6, 7) * 0.5 - hot * 2)})`}>
        {u >= 0 && u < 0.7 && Array.from({ length: 18 }, (_, i) => { const an = ((i + rnd(i + s2)) / 18) * TAU, e = easeOut(u, 0, 0.5); return <path key={i} d={wedge(0, 0, an, 250 + e * 330, 190 + e * 270, 11 * (1 - u / 0.7))} transform="scale(1.25 .62)" fill={i % 2 ? "#FFFFFF" : c} />; })}
        <Letters g={g} tf={(i) => tf[i]} size={size} c={mix(c, "#FFFFFF", hot * 0.5)} shine={sweep} depth={0.075} />
        <g transform="translate(0 108)">
          <path d={brush(-lw / 2 - 26, lw / 2 + 14, 2, 70, 3 + (s2 % 2))} fill={INK} />
          <path d={brush(-lw / 2 + 10, lw / 2 - 20, 38, 7, 21)} fill={c} />
          <g fontFamily={font} fontWeight={900} fontSize={ls} textAnchor="middle" fill="#FFFFFF">{lg.map((q, i) => <text key={i} x={q.x} y={ls * 0.36}>{q.ch}</text>)}</g>
        </g>
      </g>
      {u >= 0 && u < 1.2 && <g transform="translate(540 168)">{Array.from({ length: 10 }, (_, i) => { // coins jump off the counter
        const z = 24 + rnd(i + 7) * 14, px = (rnd(i + 2) - 0.5) * X * 0.8 + (rnd(i) - 0.5) * 1100 * u, py = (-260 - rnd(i + 4) * 420) * u + 1700 * u * u;
        return <g key={i} transform={`translate(${n1(px)} ${n1(py)}) rotate(${n1(u * 200 * (rnd(i) - 0.5))}) scale(${n3(Math.max(0.16, Math.abs(Math.cos(u * (9 + rnd(i) * 8) + i))))} 1)`} opacity={clamp((1.2 - u) * 5)}><circle r={z + 5} fill={INK} /><circle r={z} fill="#E8952A" /><circle r={z * 0.88} cx={-2} cy={-2} fill="#FFD23F" /><path d={`M${-z * 0.5} ${-z * 0.3}Q${-z * 0.3} ${-z * 0.65} ${z * 0.15} ${-z * 0.62}`} stroke="#FFF6CF" strokeWidth={5} strokeLinecap="round" fill="none" /></g>;
      })}</g>}
    </Screen>
  );
};
export const PartBadge: React.FC<{ t: number; text: string; at?: number; until?: number; x?: number; y?: number; c?: string }> = ({ t, text, at = -1, until = 1e9, x = 60, y = 400, c = "#FF4D78" }) => { // x = left edge
  if (t < at || t > until + 0.3) return null;
  const k = spring(t, at, 0.5), out = ease(t, until, until + 0.3), sz = 46, w = width(text, sz) + 3 * text.length, s = (twos(t) >> 2) % 2;
  return (
    <Screen><g transform={`translate(${n1(x - 460 * (1 - k) - 520 * out)} ${n1(y + noise(t * 0.7, 3) * 3)}) rotate(${n1(-4 + noise(t * 0.9, 12) * 1.2)})`}>
      <path d={brush(0, w + 70, 6, 92, 5 + s)} fill={INK} /><path d={brush(8, w + 56, 0, 76, 5 + s)} fill={c} />
      <path d={brush(24, w * 0.8, -26, 9, 60)} fill={lite(c, 0.45)} />
      <g transform={`translate(${n1(w / 2 + 34)} 0)`}><Letters g={layout(text, sz, 3)} size={sz} c="#FFFFFF" line={0.16} depth={0.05} /></g>
    </g></Screen>
  );
};
const rowsOf = (s: string, size: number, room: number): string[] => { // splits on the most even word break when one row is too wide
  const w = s.split(" "); if (w.length < 2 || width(s, size) <= room) return [s];
  let best = [s], bw = 1e9;
  for (let i = 1; i < w.length; i++) { const r = [w.slice(0, i).join(" "), w.slice(i).join(" ")], m = Math.max(width(r[0], size), width(r[1], size)); if (m < bw) { bw = m; best = r; } }
  return best;
};
export const HookTitle: React.FC<{ t: number; l1: string; l2: string; until: number; c?: string; y?: number }> = ({ t, l1, l2, until, c = "#FFD23F", y = 1300 }) => { // readable from frame 0; every row in ONE vibrant colour, never white (user, 2026-12-30: white on a white page gets missed)
  if (t > until + 0.4) return null;
  const rows = [...rowsOf(l1, 74, 900).map((s) => ({ s, max: 104, c })), ...rowsOf(l2, 96, 900).map((s) => ({ s, max: 142, c }))].map((r) => ({ ...r, size: fit(r.s, r.max, 900) }));
  const tot = rows.reduce((a, r) => a + r.size * 1.06, 0); let Y = y - tot / 2, n = 0;
  const last = rows[rows.length - 1], lw = width(last.s, last.size), s = (twos(t) >> 2) % 2, under = easeOut(t, 0.25, 0.6) * (1 - ease(t, until, until + 0.2));
  return (
    <Screen>
      {under > 0.02 && <><path d={brush(540 - lw * 0.47, 540 + lw * 0.45, y + tot / 2 + 14, 30, 8 + s, under)} fill={INK} /><path d={brush(540 - lw * 0.45, 540 + lw * 0.43, y + tot / 2 + 12, 15, 8 + s, under)} fill={mix(c, "#FF4D78", c === "#38B6FF" ? 0 : 0.75)} /></>}
      {rows.map((r, ri) => {
        const g = layout(r.s, r.size, -r.size * 0.012), base = n, cy = Y + r.size * 0.53; n += g.length; Y += r.size * 1.06;
        return (
          <g key={ri} transform={`translate(540 ${n1(cy)}) rotate(-1.5)`}>
            <Letters g={g} size={r.size} c={r.c} line={0.2} depth={0.085} shine={r.c === c ? lerp(-700, 900, clamp((t - 0.45) / 0.55)) : undefined}
              tf={(i) => { const j = base + i, land = 1 - spring(t + 0.24, j * 0.01, 0.42), o = clamp((t - until - j * 0.007) / 0.24); return `translate(${n1((rnd(j) - 0.5) * 90 * o)} ${n1(land * 26 + Math.sin(t * 3.1 - j * 0.42) * 3.2 - 48 * Math.sin(o * Math.PI) + 520 * o * o)}) rotate(${n1(land * -7 + Math.sin(t * 2.3 - j * 0.6) * 0.9 + (rnd(j + 4) - 0.5) * 130 * o)}) scale(${n3(1 + land * 0.05)})`; }}
              op={(i) => 1 - clamp((t - until - (base + i) * 0.007 - 0.12) / 0.12)} />
          </g>
        );
      })}
    </Screen>
  );
};
export const Slam: React.FC<{ t: number; at: number; until: number; text: string; c: string; y?: number; pop?: boolean }> = ({ t, at, until, text, c, y = 640, pop }) => { // hits exactly at `at` (starts flying in 0.12 s before; `pop` = no flight, for quick counters)
  const u = t - at; if (u < (pop ? 0 : -0.13) || t > until + 0.45) return null;
  const size = fit(text, 330, 900), g = layout(text, size, -size * 0.005), tw = width(text, size), fly = clamp(-u / 0.12), z = 1 + 2.4 * fly * fly, out = Math.max(0, t - until);
  const sq = u >= 0 ? Math.exp(-u * 11) * Math.cos(u * 30) : -0.25 * fly, ink = u < 0 ? 0 : easeOut(u, -0.03, 0.13), gone = clamp(out / 0.3), s = twos(t) >> 1, burst = easeOut(u, 0, 0.5);
  const sway = u > 0 ? noise(t * 1.3, 5) * 1.1 : 0, R = Math.min(400, tw * 0.45);
  return (
    <Screen>
      {ink > 0 && <g transform={`translate(540 ${y}) scale(${n3((1 + 0.05 * Math.exp(-u * 8)) * (1 - gone * gone))}) rotate(-4)`}>
        <path d={splat(0, 0, R * ink * 1.06, 21, 17, 0.6)} fill={mix(c, "#4A1470", 0.45)} transform="translate(8 14)" />
        <path d={splat(0, 0, R * ink, 21, 17, 0.6)} fill={INK} />
        {[-0.52, -0.16, 0.3, 0.55].map((q, i) => { const L = (90 + rnd(i + 4) * 170) * easeOut(u, 0.12, 0.9), w = 9 + rnd(i) * 9, X = q * R; return <path key={i} d={`M${n1(X - w * 3.4)} ${n1(R * 0.22)}Q${n1(X - w * 0.7)} ${n1(R * 0.36)} ${n1(X - w * 0.6)} ${n1(R * 0.42 + L)}a${n1(w * 0.8)} ${n1(w * 0.95)} 0 0 0 ${n1(w * 1.6)} 0Q${n1(X + w * 0.8)} ${n1(R * 0.36)} ${n1(X + w * 3.4)} ${n1(R * 0.22)}Z`} fill={INK} transform="rotate(4)" />; })}
      </g>}
      {u >= 0 && u < 0.55 && <g>{Array.from({ length: 30 }, (_, i) => <path key={i} d={wedge(540, y, ((i + rnd(i + s * 31)) / 30) * TAU, R * 1.5 + burst * 500, R * 1.2 + burst * 240, (4 + rnd(i + s) * 15) * (1 - u / 0.55))} fill={i % 3 ? "#FFFFFF" : c} />)}</g>}
      {u < 0 && [2, 1].map((k) => <g key={k} transform={`translate(540 ${n1(y - fly * 150)}) scale(${n3(z + k * 0.42)}) rotate(${n1(-5 - fly * 9)})`} opacity={0.22}><Letters g={g} size={size} c={c} depth={0} line={0.05} ink={c} /></g>)}
      <g transform={`translate(540 ${n1(y - fly * 150 + sq * 16)}) rotate(${n1(-5 - fly * 9 + sway)}) scale(${n3(z * (1 + sq * 0.17))} ${n3(z * (1 - sq * 0.26))})`}>
        <Letters g={g} size={size} c={c} keyline="#FFFFFF" line={0.2} depth={0.085} shine={u > 0.2 && u < 0.8 ? lerp(-tw * 0.8, tw * 0.8, (u - 0.2) / 0.6) : undefined}
          tf={(i) => { const o = clamp((out - i * 0.025) / 0.32), bob = u > 0 ? Math.sin(t * 3 - i * 0.8) * 3 : 0, hop = u > 0 ? -34 * Math.exp(-u * 6) * Math.abs(Math.sin(u * 13 - i * 0.7)) : 0; return `translate(${n1((i - (g.length - 1) / 2) * 60 * o)} ${n1((i % 2 ? 7 : -7) + bob + hop - 130 * Math.sin(o * Math.PI) + 1300 * o * o)}) rotate(${n1((rnd(i + text.length) - 0.5) * 9 + bob * 0.5 + (rnd(i + 8) - 0.5) * 220 * o)})`; }}
          op={(i) => 1 - clamp((out - i * 0.025 - 0.22) / 0.1)} />
      </g>
      {u >= 0 && u < 1 && Array.from({ length: 26 }, (_, i) => { // chips of ink, letter and paper
        const a = rnd(i + 2) * TAU, v = 500 + rnd(i) * 1100, d = (1 - Math.exp(-3.5 * u)) / 3.5, q = (10 + rnd(i + 5) * 24) * (1 - u), px = 540 + Math.cos(a) * (R * 0.7 + v * d), py = y + Math.sin(a) * (R * 0.35 + v * d * 0.8) + 1100 * u * u;
        return i % 3 === 0 ? <circle key={i} cx={px} cy={py} r={q * 0.7} fill={INK} /> : <path key={i} transform={`translate(${n1(px)} ${n1(py)}) rotate(${n1(u * 900 * (rnd(i) - 0.5) + i * 30)})`} d={`M0 ${n1(-q)}L${n1(q)} ${n1(q * 0.4)}L${n1(-q * 0.3)} ${n1(q * 0.8)}L${n1(-q)} ${n1(-q * 0.2)}Z`} fill={i % 2 ? c : "#FFFFFF"} stroke={INK} strokeWidth={5} strokeLinejoin="round" />;
      })}
    </Screen>
  );
};
export const TimeCard: React.FC<{ t: number; at: number; until: number; text: string; c?: string; y?: number }> = ({ t, at, until, text, c = "#FFD98A", y = 960 }) => { // ink band and a clock running backwards
  if (t < at || t > until + 0.35) return null;
  const k = easeOut(t, at, at + 0.28), o = ease(t, until, until + 0.35), size = fit(text, 150, 900), g = layout(text, size, size * 0.02), s = (twos(t) >> 2) % 2, spin = -(t - at) * 420 - 500 * easeOut(t, at, at + 0.6);
  const band = (dy: number, h: number, f: string, sd: number) => <path d={brush(-260, 1240, y + dy, h, sd + s, Math.max(0.02, k))} fill={f} />;
  return (
    <>
      <div style={{ ...FILL, background: "#140C2E", opacity: 0.25 * k * (1 - o) }} />
      <Screen><g transform={`translate(${n1(1500 * o * o)} 0) rotate(-6 540 ${y})`}>
        {band(-18, 440, mix(c, "#E0568A", 0.7), 31)}{band(6, 392, INK, 14)}{band(172, 12, c, 50)}{band(-172, 7, c, 70)}
        <g transform={`translate(540 ${n1(y - 205)}) scale(${n3(spring(t, at + 0.12, 0.5))}) rotate(${n1(6 + noise(t, 3) * 4)})`}>
          <circle r={116} fill={INK} /><circle r={102} fill={c} /><path d="M0 102A102 102 0 0 0 102 0A102 102 0 0 0 72 -72A112 112 0 0 1 -72 72A102 102 0 0 0 0 102Z" fill={mix(c, "#B8447A", 0.5)} /><circle r={80} fill="#FFF8E6" /><path d="M56 -56A80 80 0 0 1 -56 56A92 92 0 0 0 56 -56Z" fill="#E9D3D8" />
          {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M0 -72V${i % 3 ? -64 : -56}`} transform={`rotate(${i * 30})`} stroke={INK} strokeWidth={i % 3 ? 5 : 9} strokeLinecap="round" />)}
          {[52, 26, 0].map((q) => <path key={q} d="M-5 8L-3 -56L0 -62L3 -56L5 8Z" transform={`rotate(${n1(spin + q)})`} fill={INK} opacity={q ? 0.28 - q * 0.003 : 1} />)}
          <path d="M-7 8L-4 -36L0 -42L4 -36L7 8Z" transform={`rotate(${n1(spin / 12 + 60)})`} fill="#E0406E" stroke={INK} strokeWidth={4} /><circle r={9} fill={INK} />
        </g>
        <g transform={`translate(540 ${y + 28})`}><Letters g={g} size={size} c="#FFF6E2" depth={0.05} line={0.1} shine={lerp(-700, 800, clamp((t - at - 0.45) / 0.6))}
          tf={(i) => { const q = 1 - spring(t, at + 0.12 + (g.length - i) * 0.018, 0.45); return `translate(${n1(q * 260)} ${n1(Math.sin(t * 2.6 - i * 0.5) * 3)}) skewX(${n1(-q * 34)})`; }} op={(i) => clamp((t - at - 0.1 - (g.length - i) * 0.018) / 0.06)} /></g>
      </g></Screen>
    </>
  );
};
export const NameTag: React.FC<{ t: number; at: number; until: number; text: string; x: number; y: number; c: string }> = ({ t, at, until, text, x, y, c }) => { // x,y = middle of the name on the screen; the tick points down at the person
  if (t < at || t > until + 0.25) return null;
  const size = fit(text, 104, 640), w = width(text, size), X = clamp(x, w / 2 + 60, W - w / 2 - 60), k = easeOut(t, at, at + 0.22), o = ease(t, until, until + 0.25), s = (twos(t) >> 2) % 2;
  return (
    <Screen><g transform={`translate(${n1(X)} ${n1(y + noise(t * 0.9, 6) * 4 - o * 40)}) rotate(${n1(-5 + noise(t * 0.7, 2) * 1.2)}) scale(${n3(1 - o * 0.4)})`} opacity={1 - o}>
      <path d={`M${n1(x - X - 26)} 44Q${n1(x - X + 2)} 84 ${n1(x - X + 14)} ${n1(60 + 82 * k)}Q${n1(x - X + 22)} 88 ${n1(x - X + 30)} 44Z`} fill={c} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <path d={brush(-w / 2 - 44, w / 2 + 26, 14, size * 1.26, 7 + s, k)} fill={INK} /><path d={brush(-w / 2 - 34, w / 2 + 14, 8, size * 1.08, 7 + s, k)} fill={c} /><path d={brush(-w / 2, w / 2 - 40, size * 0.5, 9, 33, k)} fill={mix(c, "#4A1470", 0.4)} />
      <Letters g={layout(text, size, 1)} size={size} c="#FFFFFF" line={0.14} depth={0.05} tf={(i) => { const q = 1 - spring(t, at + 0.05 + i * 0.03, 0.4); return `translate(0 ${n1(q * 70 + Math.sin(t * 3.2 - i * 0.7) * 2.5)}) rotate(${n1(q * 24)}) scale(${n3(Math.max(0.01, 1 - q * 0.8))})`; }} />
    </g></Screen>
  );
};

// ---------- captions ----------
type Line = { start: number; end: number; text: string; who: string; at?: number[] };
type Word = { w: string; a: number; b: number };
const STOP = /[.!?…]["”']?$/, PAUSE = /[.!?,:;…]["”']?$/;
export const captionGroups = (l: Line): Word[][] => { // 2-4 words at a time, never across a full stop; each word lasts its share of the characters
  const ws = l.text.split(/\s+/).filter(Boolean), cost = (w: string) => w.length + (PAUSE.test(w) ? 2 : 0), tot = ws.reduce((a, w) => a + cost(w), 0) || 1;
  let at = l.start; const all = ws.map((w) => { const a = at; at += ((l.end - l.start) * cost(w)) / tot; return { w, a, b: at }; });
  if (l.at) all.forEach((w, i) => { w.a = l.at![i]; w.b = l.at![i + 1] ?? l.end; }); // real word times from tts/wordtimes.py
  const out: Word[][] = []; let g: Word[] = [];
  all.forEach((w, i) => {
    const chars = g.reduce((a, q) => a + q.w.length + 1, 0), prev = g[g.length - 1];
    if (prev && (g.length >= 4 || (g.length >= 2 && chars + w.w.length > 21) || STOP.test(prev.w) || (g.length >= 2 && PAUSE.test(prev.w) && i < all.length - 1))) g = [];
    if (!g.length) out.push(g);
    g.push(w);
  });
  for (let i = 1; i < out.length; i++) { const p = out[i - 1]; if (out[i].length === 1 && p.length > 2 && !STOP.test(p[p.length - 1].w)) out[i].unshift(p.pop()!); } // no lonely last word
  return out;
};
export const Captions: React.FC<{ t: number; lines: Line[]; colors: Record<string, string> }> = ({ t, lines, colors }) => {
  const l = [...lines].reverse().find((q) => t >= q.start && t < q.end + 0.12); if (!l) return null;
  const gs = captionGroups(l), g = [...gs].reverse().find((q) => t >= q[0].a - 1e-6) ?? gs[0]; if (!g) return null;
  const c = colors[l.who] ?? "#FFD23F", ROOM = 800, rows = rowsOf(g.map((q) => q.w).join(" "), 88, ROOM), size = Math.min(...rows.map((r) => fit(r, 88, ROOM))), pop = spring(t, g[0].a - 0.05, 0.3), sp = size * 0.3;
  let n = 0;
  return (
    <Screen>
      <g transform={`translate(540 1560) scale(${n3(0.84 + 0.16 * pop)})`}>
        {rows.map((r, ri) => {
          const ws = r.split(" "), wd = ws.map((w) => width(w, size)); let X = -(wd.reduce((a, b) => a + b, 0) + sp * (ws.length - 1)) / 2;
          const items = ws.map((w, i) => { const q = g[n++], x = X + wd[i] / 2; X += wd[i] + sp; return { w, x, on: t >= q.a && (t < q.b || q === g[g.length - 1]), k: spring(t, q.a, 0.28) }; });
          const Y = (ri - (rows.length - 1)) * size * 1.08; // the last row always sits at 1560, a second row goes above it: nothing falls under Instagram's bar
          return <g key={ri} transform={`translate(0 ${n1(Y)})`}>{items.sort((a, b) => Number(a.on) - Number(b.on)).map((q) => (
            <g key={q.x} transform={`translate(${n1(q.x)} ${n1(q.on ? -5 * q.k : 0)}) scale(${n3(q.on ? 1 + Math.min(0.1, sp / width(q.w, size)) * q.k : 1)}) rotate(${n1(q.on ? -2.2 * q.k : 0)})`}><Letters g={layout(q.w, size)} size={size} c={q.on ? c : "#FFFFFF"} line={0.23} depth={0.06} /></g>
          ))}</g>;
        })}
      </g>
    </Screen>
  );
};

// ---------- end card ----------
export const VoteCards: React.FC<{ t: number; at: number; a: [string, string]; b: [string, string]; plain?: boolean }> = ({ t, at, a, b, plain }) => ( // [big words, small line under them]; plain = no letters A and B (YouTube has no vote)
  <Screen>{([[a, "A", "#22B573", 278], [b, "B", "#F0384F", 802]] as [[string, string], string, string, number][]).map(([txt, L, c, cx], n) => {
    const st = at + n * 0.32, u = t - st; if (u < 0) return null;
    const e = 1 - Math.pow(1 - clamp(u / 0.42), 2.2), ang = Math.PI * (1 - e) * 1.5, sx = u < 0.42 ? Math.cos(ang) : 1 + 0.06 * Math.exp(-(u - 0.42) * 9) * Math.cos((u - 0.42) * 24), back = sx < 0;
    const turn = Math.pow(Math.max(0, Math.sin(t * 2.6 + n * Math.PI)), 3), y = 385 - 260 * (1 - e) * (1 - e) + noise(t * 0.9, n * 5) * 6 - turn * 9, rot = (n ? 2.2 : -2.2) + noise(t * 0.7, n * 5 + 2) * 0.9;
    const rows = rowsOf(txt[0], 62, 400), sz = Math.min(...rows.map((r) => fit(r, 74, rows.length > 1 ? 340 : 385))), sub = fit(txt[1] || " ", 58, 385), top = -8 - ((rows.length - 1) * sz) / 2 + (txt[1] ? 0 : 22);
    const card: P[] = n ? [[-232, -138], [236, -144], [228, 140], [-238, 134]] : [[-236, -144], [230, -136], [238, 136], [-230, 142]], id = `vote${L}`;
    return (
      <g key={L} transform={`translate(${cx} ${n1(y)}) rotate(${n1(rot)}) skewY(${n1(u < 0.42 ? Math.sin(ang) * 9 : 0)}) scale(${n3((Math.abs(sx) < 0.03 ? 0.03 : sx) * (0.96 + turn * 0.025))} ${n3(1 + turn * 0.025)})`} strokeLinejoin="round">
        <path d={poly(card)} transform="translate(0 16)" fill={INK} stroke={INK} strokeWidth={24} /><path d={poly(card)} fill={INK} stroke={INK} strokeWidth={24} />
        <clipPath id={id}><path d={poly(card)} /></clipPath>
        <g clipPath={`url(#${id})`}>
          <path d={poly(card)} fill={back ? dark(c, 0.35) : c} />
          {back ? Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-320 + i * 80} 160L${-240 + i * 80} -160h34L${-286 + i * 80} 160Z`} fill={dark(c, 0.5)} />) : <>
            {Array.from({ length: 14 }, (_, i) => <path key={i} d={wedge(-150, -70, (i / 14) * TAU + t * 0.22, 0, 620, 62)} fill={lite(c, 0.16)} />)}
            <text x={150} y={150} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={420} fill={dark(c, 0.16)} transform="rotate(8)">{plain ? "?" : L}</text>
            <path d="M-260 92Q-60 40 90 74T260 40V160H-260Z" fill={mix(c, "#2A0F5C", 0.38)} /><path d="M-224 -128L190 -128Q40 -112 -100 -108Q-196 -100 -204 -40L-224 -20Z" fill={lite(c, 0.5)} />
            <path d="M0 -180h54L-46 180h-54ZM78 -180h16L-6 180h-16Z" transform={`translate(${n1(lerp(-420, 460, clamp(((t + n * 1.1) % 2.6) / 0.6)))} 0)`} fill="#FFFFFF" opacity={0.38} />
          </>}
        </g>
        {!back && <>
          <g transform={`translate(8 ${n1(top)})`}>{rows.map((r, i) => <g key={i} transform={`translate(${rows.length > 1 && !i ? 34 : 0} ${n1(i * sz * 1.04)})`}><Letters g={layout(r, sz)} size={sz} c="#FFFFFF" line={0.2} depth={0.07} /></g>)}</g>
          {txt[1] && <g transform="translate(8 100)"><Letters g={layout(txt[1], sub, 0.5)} size={sub} c="#FFF1B8" line={0.22} depth={0.04} /></g>}
          {!plain && <g transform={`translate(-196 -118) rotate(${n1(-10 + noise(t * 1.2, n + 9) * 5)}) scale(${n3(spring(t, st + 0.36, 0.4) * (1 + turn * 0.14))})`}><circle r={65} fill={INK} /><circle cy={9} r={65} fill={INK} /><circle r={52} fill="#FFFFFF" /><path d="M-36 38A52 52 0 0 0 38 -36A62 62 0 0 1 -36 38Z" fill={lite(c, 0.6)} /><Letters g={layout(L, 84)} size={84} c={c} line={0.12} depth={0} /></g>}
        </>}
      </g>
    );
  })}</Screen>
);
export const FollowPill: React.FC<{ t: number; at: number; text: string; c?: string }> = ({ t, at, text, c = "#FF3D6E" }) => { // the plus turns into a tick 0.98 s in
  const id = useId(), u = t - at; if (u < 0) return null;
  const sz = fit(text, 50, 560), w = width(text, sz), hw = (w + 128) / 2, R = 48, cx = 940 - hw, tap = clamp(1 - Math.abs(u - 0.95) / 0.12), on = u >= 0.98, k = spring(t, at, 0.5), beat = 0.025 * Math.pow(Math.max(0, Math.sin(t * 5)), 6);
  const pill = `M${n1(-hw + R)} ${-R}H${n1(hw - R)}A${R} ${R} 0 0 1 ${n1(hw - R)} ${R}H${n1(-hw + R)}A${R} ${R} 0 0 1 ${n1(-hw + R)} ${-R}Z`;
  return (
    <Screen><g transform={`translate(${n1(cx + (1 - k) * 700)} ${n1(1350 + noise(t, 4) * 3)}) rotate(${n1(-2 + noise(t * 0.8, 9))}) scale(${n3((1 - tap * 0.09) * (1 + beat))})`}>
      {on && u < 1.5 && Array.from({ length: 14 }, (_, i) => { const e = easeOut(u, 0.98, 1.5); return <path key={i} d={wedge(0, 0, ((i + rnd(i)) / 14) * TAU, 110 + e * 130, 80 + e * 100, 9 * (1 - e))} transform={`scale(${n1(hw / 95)} 1)`} fill={i % 2 ? "#FFFFFF" : "#FFD23F"} />; })}
      <path d={pill} transform={`translate(0 ${n1(10 * (1 - tap))})`} fill={INK} stroke={INK} strokeWidth={18} /><path d={pill} fill={INK} stroke={INK} strokeWidth={18} />
      <clipPath id={id}><path d={pill} /></clipPath>
      <g clipPath={`url(#${id})`}><path d={pill} fill={c} /><path d={`M${n1(-hw)} 18Q0 34 ${n1(hw)} 8V60H${n1(-hw)}Z`} fill={mix(c, "#4A1470", 0.4)} /><path d={`M${n1(-hw + 34)} -30H${n1(hw - 60)}`} stroke={lite(c, 0.6)} strokeWidth={9} strokeLinecap="round" /><path d="M0 -60h40L10 60h-40Z" transform={`translate(${n1(lerp(-hw - 60, hw + 60, clamp(((u + 0.6) % 2.4) / 0.5)))} 0)`} fill="#FFFFFF" opacity={0.45} /></g>
      <g transform={`translate(${n1(-hw + 52)} 0) scale(${n3(on ? 1 + 0.18 * Math.exp(-(u - 0.98) * 5) : 1)})`}><circle r={33} fill={INK} /><circle r={27} fill="#FFFFFF" /><path d={on ? "M-13 1L-4 11L14 -10" : "M0 -15V15M-15 0H15"} fill="none" stroke={on ? "#16A066" : c} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={60} strokeDashoffset={on ? 60 * (1 - easeOut(u, 0.96, 1.15)) : 0} /></g>
      <g transform="translate(40 0)"><Letters g={layout(text, sz)} size={sz} c="#FFFFFF" line={0.18} depth={0.05} /></g>
    </g></Screen>
  );
};
