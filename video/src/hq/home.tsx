// Home locations of the HQ film: Bedroom, Hall, PayInsert, BillInsert.
// Rooms are laid out in centimetres and projected by one small camera (view), so everything shares one perspective.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Plane, clamp, dark, ease, easeOut, INK, lerp, lite, mix, noise, rnd, spring } from "./core";

type P2 = [number, number];
type V = (x: number, y: number, z: number) => P2;
type Map2 = (a: number, b: number) => P2;
const F1 = (n: number) => n.toFixed(1);
const pl = (p: P2[]) => "M" + p.map((q) => `${F1(q[0])} ${F1(q[1])}`).join("L") + "Z";
const ln = (p: P2[]) => "M" + p.map((q) => `${F1(q[0])} ${F1(q[1])}`).join("L");
// smooth curve through points
const sm = (p: P2[], close = true) => {
  const n = p.length, g = (i: number) => (close ? p[(i + n) % n] : p[clamp(i, 0, n - 1)]);
  let d = `M${F1(p[0][0])} ${F1(p[0][1])}`;
  for (let i = 0; i < (close ? n : n - 1); i++) {
    const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    d += `C${F1(b[0] + (c[0] - a[0]) / 6)} ${F1(b[1] + (c[1] - a[1]) / 6)} ${F1(c[0] - (e[0] - b[0]) / 6)} ${F1(c[1] - (e[1] - b[1]) / 6)} ${F1(c[0])} ${F1(c[1])}`;
  }
  return d + (close ? "Z" : "");
};
// Eye 140 cm high at the origin; an actor on the d=1 plane stands 220 cm away (6 px per cm). The room turns by yaw around the actor.
const view = (yaw: number): V => {
  const c = Math.cos((yaw * Math.PI) / 180), s = Math.sin((yaw * Math.PI) / 180);
  return (x, y, z) => { const xc = x * c - (z - 220) * s, zc = Math.max(40, 220 + x * s + (z - 220) * c); return [540 + (1320 * xc) / zc, 850 + (1320 * (140 - y)) / zc]; };
};
const nearZ = (yaw: number, x: number, zc = 80) => { const a = (yaw * Math.PI) / 180; return 220 + (zc - 220 - x * Math.sin(a)) / Math.cos(a); };
// matrix that lays flat art (cm, y down, origin = a,b) onto a wall or table
const on = (m: Map2, a: number, b: number) => {
  const o = m(a, b), h = 6, r = m(a + h, b), l = m(a - h, b), u = m(a, b + h), d = m(a, b - h);
  return `matrix(${[(r[0] - l[0]) / 12, (r[1] - l[1]) / 12, (d[0] - u[0]) / 12, (d[1] - u[1]) / 12, o[0], o[1]].map((n) => n.toFixed(3)).join(" ")})`;
};
type Tone = (c: string, n: "top" | "bottom" | "front" | "left" | "right") => string;
const Bx: React.FC<{ v: V; tone: Tone; at: [number, number, number]; s: [number, number, number]; c: string; lw?: number; ao?: string }> = ({ v, tone, at: [x, y, z], s: [w, h, d], c, lw = 2.2, ao }) => {
  const X = x + w, Y = y + h, Z = z + d;
  const faces: [Parameters<Tone>[1], P2[]][] = [
    ["left", [v(x, Y, Z), v(x, Y, z), v(x, y, z), v(x, y, Z)]], ["right", [v(X, Y, z), v(X, Y, Z), v(X, y, Z), v(X, y, z)]],
    ["bottom", [v(x, y, z), v(X, y, z), v(X, y, Z), v(x, y, Z)]], ["top", [v(x, Y, Z), v(X, Y, Z), v(X, Y, z), v(x, Y, z)]],
    ["front", [v(x, Y, z), v(X, Y, z), v(X, y, z), v(x, y, z)]],
  ];
  const area = (p: P2[]) => p.reduce((s, q, i) => { const r = p[(i + 1) % 4]; return s + q[0] * r[1] - r[0] * q[1]; }, 0);
  return <g strokeLinejoin="round">{faces.filter(([, p]) => area(p) > 1).map(([n, p]) => (
    <g key={n}><path d={pl(p)} fill={tone(c, n)} stroke={INK} strokeWidth={lw} />{ao && n !== "top" ? <path d={pl(p)} fill={`url(#${ao})`} /> : null}{n === "top" ? <path d={ln([p[3], p[2]])} stroke="#fff" strokeOpacity={0.28} strokeWidth={lw * 0.8} fill="none" /> : null}</g>
  ))}</g>;
};
const Stops: React.FC<{ s: [number, string, number][] }> = ({ s }) => <>{s.map(([o, c, a], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={a} />)}</>;
const LG: React.FC<{ id: string; s: [number, string, number][]; x1?: number; y1?: number; x2?: number; y2?: number }> = ({ id, s, x1 = 0, y1 = 0, x2 = 0, y2 = 1 }) => <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}><Stops s={s} /></linearGradient>;
const RG: React.FC<{ id: string; s: [number, string, number][] }> = ({ id, s }) => <radialGradient id={id}><Stops s={s} /></radialGradient>;
const Glow: React.FC<{ x: number; y: number; rx: number; ry?: number; f: string; o?: number }> = ({ x, y, rx, ry = rx, f, o = 1 }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${f})`} opacity={o} />;
const FONT = "'Inter Display', Inter, sans-serif";

// Shared gradients. The ids are constant on purpose: every copy on the page has the same content.
const Defs = React.memo(() => <defs>
  <LG id="hm-ao" s={[[0, "#0B0826", 0], [0.55, "#0B0826", 0.12], [1, "#0B0826", 0.55]]} />
  <LG id="hm-aoW" s={[[0, "#3A1440", 0], [0.55, "#3A1440", 0.08], [1, "#3A1440", 0.42]]} />
  <RG id="hm-warm" s={[[0, "#FFE2A0", 0.95], [0.18, "#FFB65C", 0.6], [0.5, "#FF7E3D", 0.2], [1, "#FF5A3C", 0]]} />
  <RG id="hm-cyan" s={[[0, "#CFF4FF", 0.9], [0.25, "#6CC8FF", 0.48], [0.6, "#4A7BFF", 0.16], [1, "#3C5BFF", 0]]} />
  <RG id="hm-violet" s={[[0, "#D58BFF", 0.7], [0.4, "#9A4DFF", 0.28], [1, "#6A2BFF", 0]]} />
  <RG id="hm-moon" s={[[0, "#F2F6FF", 0.95], [0.3, "#A9C0FF", 0.42], [1, "#6E8BFF", 0]]} />
  <RG id="hm-gold" s={[[0, "#FFF6C8", 0.95], [0.3, "#FFD45C", 0.5], [1, "#FF9A2E", 0]]} />
  <RG id="hm-cash" s={[[0, "#FFC05A", 0.75], [0.45, "#FF8A3C", 0.38], [1, "#FF5A4A", 0]]} />
  <RG id="hm-white" s={[[0, "#FFFFFF", 1], [0.35, "#FFFFFF", 0.55], [1, "#FFFFFF", 0]]} />
  <RG id="hm-dark" s={[[0, "#070518", 0.75], [0.6, "#070518", 0.4], [1, "#070518", 0]]} />
</defs>);

// ============================================================ BEDROOM
const BY = 18, b: V = view(BY), BZ = 400, BXr = 150, CEIL = 252;
const bw: Map2 = (x, y) => b(x, y, BZ), rw: Map2 = (z, y) => b(BXr, y, BZ + z); // right wall: a grows toward us as z = 400 + a (a < 0)
const rwF: Map2 = (a, y) => b(BXr, y, BZ - a); // a = cm from the corner toward the viewer, reads left to right
const bt: Tone = (c, n) => (n === "top" ? mix(c, "#5B58C8", 0.32) : n === "front" ? mix(c, "#1A1450", 0.5) : n === "left" ? mix(c, "#2A1E66", 0.34) : mix(c, "#0C0930", 0.66));
const WIN = { x0: -100, x1: 34, y0: 84, y1: 222 };
const winQ = [bw(WIN.x0, WIN.y1), bw(WIN.x1, WIN.y1), bw(WIN.x1, WIN.y0), bw(WIN.x0, WIN.y0)];

const LEAF = "M0 0C-9 -10 -17 -26 -13 -44C-9 -58 -3 -66 0 -74C4 -65 11 -56 14 -43C17 -26 9 -10 0 0Z";
const Leaf: React.FC<{ x: number; y: number; r: number; k: number; c: string; lw?: number }> = ({ x, y, r, k, c, lw = 2 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`}>
    <path d={LEAF} fill={c} stroke={INK} strokeWidth={lw / k} />
    <path d="M0 0C6 -14 13 -28 14 -43C11 -56 4 -65 0 -74Z" fill={dark(c, 0.32)} />
    <path d="M0 -2L0 -68M0 -18L-10 -30M0 -32L-10 -45M0 -18L10 -30M0 -32L10 -45" stroke={lite(c, 0.3)} strokeWidth={1.1} fill="none" opacity={0.6} />
  </g>
);
const Plant: React.FC<{ x: number; y: number; k: number; t: number; c: string; seed: number; n?: number }> = ({ x, y, k, t, c, seed, n = 9 }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>{Array.from({ length: n }, (_, i) => {
    const a = lerp(-78, 78, i / (n - 1)) + (rnd(seed + i) - 0.5) * 16, sway = noise(t * 0.5 + i * 0.7, seed + i) * 3, l = 55 + rnd(seed + i * 3) * 62, R = ((a + sway) * Math.PI) / 180, X = Math.sin(R) * l, Y = -Math.cos(R) * l;
    return <g key={i}><path d={`M0 0Q${F1(X * 0.2)} ${F1(Y * 0.7)} ${F1(X)} ${F1(Y)}`} stroke={dark(c, 0.45)} strokeWidth={3.4} fill="none" /><Leaf x={X} y={Y} r={a * 1.25 + sway * 2} k={0.62 + rnd(seed + i * 7) * 0.35} c={mix(c, i % 2 ? "#2B5BA8" : "#103A50", 0.22)} /></g>;
  })}</g>
);

const Skyline: React.FC<{ seed: number; y: number; c: string; top: string; hMin: number; hMax: number; w: number; lit: number }> = React.memo(({ seed, y, c, top, hMin, hMax, w, lit }) => {
  const out: React.ReactNode[] = []; let x = -420;
  for (let i = 0; x < 1300; i++) {
    const bwid = w * (0.6 + rnd(seed + i) * 0.8), h = lerp(hMin, hMax, rnd(seed + i * 3.1)), kind = Math.floor(rnd(seed + i * 5.3) * 4), ty = y - h;
    out.push(<g key={i}>
      <path d={kind === 0 ? `M${x} ${y + 500}V${ty}H${x + bwid}V${y + 500}Z` : kind === 1 ? `M${x} ${y + 500}V${ty + 22}H${x + bwid * 0.2}V${ty}H${x + bwid * 0.8}V${ty + 22}H${x + bwid}V${y + 500}Z` : kind === 2 ? `M${x} ${y + 500}V${ty + 26}L${x + bwid} ${ty}V${y + 500}Z` : `M${x} ${y + 500}V${ty + 8}H${x + bwid * 0.46}V${ty - 30}H${x + bwid * 0.52}V${ty + 8}H${x + bwid}V${y + 500}Z`} fill={c} />
      <path d={`M${x + bwid * 0.74} ${ty + 24}H${x + bwid}V${y + 500}H${x + bwid * 0.74}Z`} fill={top} opacity={0.35} />
      {kind === 3 ? <circle cx={x + bwid * 0.49} cy={ty - 32} r={2.6} fill="#FF5D73" /> : null}
      {Array.from({ length: Math.floor((h + 60) / 17) }, (_, r) => Array.from({ length: Math.floor(bwid / 13) }, (_, q) => rnd(seed + i * 41 + r * 7.7 + q * 3.3) < lit ? <rect key={`${r}-${q}`} x={x + 5 + q * 13} y={ty + 32 + r * 17} width={6.5} height={9} fill={["#FFD98A", "#FFB765", "#A9D4FF", "#F3E3FF"][Math.floor(rnd(i + r * 3 + q * 9) * 4)]} opacity={0.4 + rnd(i * 2 + r + q * 5) * 0.55} /> : null))}
    </g>);
    x += bwid + (rnd(seed + i * 9) < 0.3 ? 7 : 0);
  }
  return <g>{out}</g>;
});

/** 0..1 brightness of the lightning at t (rain mode): a double pulse about every 4.6 s. Use it to light actors too. */
export const lightning = (t: number) => { const p = 4.6, k = Math.floor(t / p), a = t - k * p - 1.1 - rnd(k + 5) * 1.6; return a < 0 ? 0 : clamp(Math.exp(-a * 13) + (a > 0.16 ? 0.8 * Math.exp(-(a - 0.16) * 7) : 0)); };

const cloud = (x: number, y: number, k: number): P2[] => ([[-130, 12], [-104, -14], [-66, -18], [-40, -48], [6, -56], [40, -34], [78, -36], [104, -10], [138, 6], [96, 20], [20, 16], [-60, 22]] as P2[]).map(([a, c]) => [x + a * k, y + c * k]);

const Outside: React.FC<{ t: number; rain: boolean; fl: number }> = ({ t, rain, fl }) => <>
  <Plane d={0.25}>
    <Defs />
    <defs><LG id="hb-shaft" s={[[0, "#A9BEFF", 0.75], [0.6, "#8FA8FF", 0.35], [1, "#8FA8FF", 0]]} /><LG id="hb-sky" s={rain ? [[0, "#141338", 1], [0.5, "#2C2F6E", 1], [0.8, "#56509A", 1], [1, "#7A5CA0", 1]] : [[0, "#0E1040", 1], [0.45, "#2A2C86", 1], [0.72, "#6A48B8", 1], [0.9, "#D0689E", 1], [1, "#FF9A7C", 1]]} /></defs>
    <rect x={-500} y={300} width={1800} height={820} fill="url(#hb-sky)" />
    {Array.from({ length: rain ? 0 : 46 }, (_, i) => <circle key={i} cx={-160 + rnd(i) * 900} cy={440 + rnd(i * 3) * 330} r={0.9 + rnd(i * 7) * 1.7} fill="#fff" opacity={0.35 + 0.5 * Math.abs(noise(t * 1.4 + i, i))} />)}
    <g transform="translate(120 -18)"><Glow x={236} y={672} rx={250} f="hm-moon" o={rain ? 0.5 : 1} />
    <circle cx={236} cy={672} r={54} fill={rain ? "#B9C6EC" : "#F6F3E4"} />
    <circle cx={252} cy={660} r={9} fill="#CFCDE6" opacity={0.8} /><circle cx={228} cy={686} r={6} fill="#CFCDE6" opacity={0.7} /><circle cx={262} cy={690} r={4} fill="#CFCDE6" opacity={0.7} /></g>
    {[[60, 790, 1, 7], [430, 540, 1.2, 10], [-60, 610, 1.1, 5], [300, 790, 1.5, 12], [30, 830, 1.6, 8]].map(([x, y, k, s], i) => <g key={i} opacity={rain ? 0.95 : 0.7}><path d={sm(cloud(x + Math.sin((t * s) / 60 + i) * 50, y, k * (rain ? 1.5 : 1)))} fill={mix(rain ? "#23234F" : "#4A3E9C", "#8FA8F0", i % 2 ? 0.1 : 0.22)} /><path d={sm(cloud(x + 8 + Math.sin((t * s) / 60 + i) * 50, y + 13 * k, k * (rain ? 1.36 : 0.88)))} fill={rain ? "#1B1B42" : "#3A3184"} opacity={0.75} /></g>)}
    {fl > 0.02 ? <g opacity={fl}><rect x={-500} y={300} width={1800} height={820} fill="#BFD0FF" opacity={0.55} /><path d="M352 480L330 590L356 584L318 706L350 698L306 860L380 672L346 680L384 574L356 580L386 480Z" fill="#fff" /><Glow x={345} y={660} rx={240} f="hm-white" /></g> : null}
    <Skyline seed={3} y={960} c={rain ? "#30316E" : "#4B3E9A"} top="#8C6BD0" hMin={90} hMax={250} w={50} lit={0.2} />
    <Glow x={260} y={980} rx={520} ry={150} f="hm-violet" o={0.8} />
  </Plane>
  <Plane d={0.45}>
    <Skyline seed={21} y={1040} c="#1C1A54" top="#4C3FA0" hMin={90} hMax={250} w={84} lit={0.34} />
    <Glow x={210} y={1090} rx={420} ry={130} f="hm-cyan" o={0.35} />
    {rain ? Array.from({ length: 70 }, (_, i) => { const y = 440 + ((rnd(i) * 700 + t * (900 + rnd(i * 3) * 500)) % 700), x = -80 + rnd(i * 5) * 700; return <path key={i} d={`M${F1(x)} ${F1(y)}l-7 ${F1(34 + rnd(i) * 40)}`} stroke="#B9CDFF" strokeWidth={1.2 + rnd(i * 9) * 1.4} opacity={0.2 + rnd(i * 2) * 0.35} />; }) : null}
  </Plane>
</>;

const Glass: React.FC<{ t: number; rain: boolean }> = ({ t, rain }) => <>
  <path d={pl(winQ)} fill="#6C86FF" opacity={0.09} />
  <path d={pl([bw(-84, 222), bw(-56, 222), bw(-88, 84), bw(-100, 84), bw(-100, 160)])} fill="#fff" opacity={0.07} /><path d={pl([bw(6, 222), bw(16, 222), bw(-14, 84), bw(-24, 84)])} fill="#fff" opacity={0.06} />
  {rain ? <g>
    {Array.from({ length: 90 }, (_, i) => { const [x, y] = bw(lerp(-98, 32, rnd(i * 2.3)), lerp(88, 220, rnd(i * 5.1))), r = 1.4 + rnd(i * 7) * 3.2; return <g key={i}><ellipse cx={x} cy={y} rx={r} ry={r * 1.2} fill="#0F1240" opacity={0.45} /><path d={`M${F1(x - r * 0.7)} ${F1(y + r * 0.4)}a${F1(r * 0.8)} ${F1(r * 0.8)} 0 0 0 ${F1(r * 1.4)} 0`} stroke="#DCE8FF" strokeWidth={1.1} fill="none" opacity={0.8} /><circle cx={x - r * 0.3} cy={y - r * 0.4} r={r * 0.28} fill="#fff" /></g>; })}
    {Array.from({ length: 17 }, (_, i) => { // drops that stick, then run
      const T = 2.4 + rnd(i) * 3, k = ((t + rnd(i * 3) * T) % T) / T, go = Math.pow(k, 2.2) + 0.03 * noise(k * 9, i), x0 = lerp(-96, 30, rnd(i * 9.7)), yy = lerp(222, 80, go), [x, y] = bw(x0 + noise(go * 7, i) * 1.8, yy), pts = Array.from({ length: 8 }, (_, j) => { const g = Math.max(0, go - (j / 7) * Math.min(go, 0.34)); return bw(x0 + noise(g * 7, i) * 1.8, lerp(222, 80, g)); });
      return yy < 86 ? null : <g key={i}><path d={sm(pts, false)} stroke="#C9DAFF" strokeWidth={3.2} strokeLinecap="round" fill="none" opacity={0.28} /><path d={`M${F1(x)} ${F1(y - 11)}C${F1(x + 5)} ${F1(y - 3)} ${F1(x + 5)} ${F1(y + 6)} ${F1(x)} ${F1(y + 6)}C${F1(x - 5)} ${F1(y + 6)} ${F1(x - 5)} ${F1(y - 3)} ${F1(x)} ${F1(y - 11)}Z`} fill="#8EA8F0" opacity={0.85} /><circle cx={x - 1.5} cy={y - 1} r={1.6} fill="#fff" /></g>;
    })}
  </g> : null}
</>;

// ---- flat art, centimetres, origin at its centre
const Poster: React.FC<{ kind: number; w: number; h: number }> = React.memo(({ kind, w, h }) => {
  const bg = ["#3B2A86", "#1E4A7A", "#7A2C5E", "#26355F"][kind];
  return <g strokeLinejoin="round">
    <rect x={-w / 2 + 1} y={-h / 2 + 1.4} width={w} height={h} fill="#0B0826" opacity={0.4} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={bg} stroke={INK} strokeWidth={0.7} />
    {kind === 0 ? <g><circle cx={3} cy={2} r={w * 0.3} fill="#C76BA8" /><path d={`M${3 + w * 0.05} ${2 - w * 0.3}A${w * 0.3} ${w * 0.3} 0 0 1 ${3 - w * 0.02} ${2 + w * 0.295}A${w * 0.42} ${w * 0.42} 0 0 0 ${3 + w * 0.05} ${2 - w * 0.3}Z`} fill="#7B3F9A" /><ellipse cx={3} cy={2} rx={w * 0.47} ry={w * 0.09} transform="rotate(-18 3 2)" fill="none" stroke="#F0B27A" strokeWidth={1.6} /><path d={`M${3 - w * 0.29} -1A${w * 0.3} ${w * 0.3} 0 0 1 ${3 + w * 0.26} -7`} stroke="#C76BA8" strokeWidth={4} fill="none" />{Array.from({ length: 16 }, (_, i) => <circle key={i} cx={(rnd(i) - 0.5) * w * 0.9} cy={(rnd(i * 3) - 0.5) * h * 0.85} r={0.35 + rnd(i * 5) * 0.4} fill="#E9D9FF" opacity={0.7} />)}<text y={h / 2 - 5} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={8.5} fill="#F0B27A" letterSpacing={1.2}>ORBIT 9</text></g>
      : kind === 1 ? <g><path d={`M${-w / 2} ${h * 0.2}L${-w * 0.2} ${-h * 0.12}L0 ${h * 0.12}L${w * 0.22} ${-h * 0.2}L${w / 2} ${h * 0.14}V${h / 2}H${-w / 2}Z`} fill="#123058" /><circle cx={w * 0.05} cy={-h * 0.2} r={w * 0.17} fill="#FFB06A" /><path d={`M${-w / 2} ${h * 0.3}Q0 ${h * 0.14} ${w / 2} ${h * 0.32}V${h / 2}H${-w / 2}Z`} fill="#0C1E40" /><text y={h / 2 - 3} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={5} fill="#BFE0FF" letterSpacing={0.8}>NORTH</text></g>
        : kind === 2 ? <g><path d={`M${-w * 0.3} ${h * 0.12}L${w * 0.08} ${-h * 0.4}L${w * 0.02} ${-h * 0.04}H${w * 0.3}L${-w * 0.08} ${h * 0.42}L${-w * 0.02} ${h * 0.12}Z`} fill="#FFD35C" stroke={INK} strokeWidth={0.6} /><text y={-h * 0.38} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={4.8} fill="#FFE9B8">LOUD!</text></g>
          : <g><text x={-w / 2 + 3} y={-h * 0.22} fontFamily="JetBrains Mono" fontWeight={800} fontSize={6} fill="#7FE3C4">while(awake)</text><text x={-w / 2 + 3} y={0} fontFamily="JetBrains Mono" fontWeight={800} fontSize={6} fill="#F0A6FF">  code();</text></g>}
    <path d={`M${-w / 2} ${-h / 2}H${w * 0.1}L${-w * 0.28} ${h / 2}H${-w / 2}Z`} fill="#fff" opacity={0.05} />
    {[-1, 1].map((s) => <rect key={s} x={s * (w / 2 - 3) - 2.4} y={-h / 2 - 1.3} width={4.8} height={2.4} transform={`rotate(${s * 30} ${s * (w / 2 - 3)} ${-h / 2})`} fill="#E8DCA8" opacity={0.7} />)}
  </g>;
});

// ---- static room
const Shell = React.memo(() => {
  const L = -420, near = nearZ(BY, BXr), cT = b(BXr, CEIL, BZ), cB = b(BXr, 0, BZ);
  return <g strokeLinejoin="round">
    <defs>
      <LG id="hb-wall" x2={1} y2={0.25} s={[[0, "#2B2468", 1], [0.45, "#3A2E7E", 1], [0.8, "#33276F", 1], [1, "#241B55", 1]]} />
      <LG id="hb-wallR" x2={1} y2={0} s={[[0, "#231A52", 1], [0.12, "#3A2868", 1], [0.4, "#6B3F6E", 1], [1, "#4A2C5E", 1]]} />
      <LG id="hb-ceil" s={[[0, "#0F0C30", 1], [1, "#2A2062", 1]]} />
      <LG id="hb-floor" s={[[0, "#241A4C", 1], [0.35, "#43305F", 1], [1, "#1D143C", 1]]} />
    </defs>
    <path d={pl([[-1400, -300], [2400, -300], b(BXr, CEIL, near), cT, bw(L, CEIL)])} fill="url(#hb-ceil)" />
    {/* glow stars stuck to the ceiling */}
    {Array.from({ length: 34 }, (_, i) => { const [x, y] = b(-120 + rnd(i * 3) * 260, CEIL, 170 + rnd(i * 7) * 215), k = 0.5 + rnd(i * 5) * 0.9; return <g key={i} transform={`translate(${F1(x)} ${F1(y)}) scale(${k.toFixed(2)} ${(k * 0.62).toFixed(2)}) rotate(${i * 31})`}><path d="M0 -13L4 -4L13 -3L6 3L8 13L0 7L-8 13L-6 3L-13 -3L-4 -4Z" fill="#B9FFD9" opacity={0.6} /></g>; })}
    {[-60, 20, 100].map((x) => <path key={x} d={pl([b(x, CEIL, BZ), b(x + 9, CEIL, BZ), b(x + 9, CEIL, nearZ(BY, x)), b(x, CEIL, nearZ(BY, x))])} fill="#181243" opacity={0.7} />)}
    <rect x={-700} y={1240} width={2480} height={1000} fill="url(#hb-floor)" />
    {Array.from({ length: 44 }, (_, i) => { const x = -300 + i * 13, z0 = nearZ(BY, x), p = b(x, 0, BZ), q = b(x, 0, z0), p2 = b(x + 13, 0, BZ), q2 = b(x + 13, 0, z0); return <g key={i}><path d={pl([p, p2, q2, q])} fill={["#6A4A78", "#3A2858", "#54386A"][i % 3]} opacity={0.28 + rnd(i) * 0.3} /><path d={ln([p, q])} stroke="#130D30" strokeWidth={2.2} opacity={0.75} />{[0.2, 0.5, 0.8].map((k, j) => { const z = lerp(BZ, z0, clamp(k + (rnd(i * 3 + j) - 0.5) * 0.3)); return <path key={j} d={ln([b(x, 0, z), b(x + 13, 0, z)])} stroke="#130D30" strokeWidth={2} opacity={0.7} />; })}</g>; })}
    <path fillRule="evenodd" d={pl([bw(L, CEIL), cT, cB, bw(L, 0)]) + pl(winQ)} fill="url(#hb-wall)" />
    {Array.from({ length: 30 }, (_, i) => -300 + i * 15).map((x) => x > WIN.x0 - 6 && x < WIN.x1 + 4 ? <path key={x} d={ln([bw(x, 80), bw(x, 12)]) + ln([bw(x, CEIL), bw(x, 226)])} stroke="#5A49A8" strokeWidth={2.4} opacity={0.3} /> : <path key={x} d={ln([bw(x, CEIL), bw(x, 12)])} stroke="#5A49A8" strokeWidth={2.4} opacity={0.3} />)}
    <path d={pl([cT, b(BXr, CEIL, near), b(BXr, 0, near), cB])} fill="url(#hb-wallR)" />
    <path d={pl([cT, b(BXr, CEIL, BZ - 26), b(BXr, 0, BZ - 26), cB])} fill="#110C34" opacity={0.35} />
    <path d={pl([bw(118, CEIL), cT, cB, bw(118, 0)])} fill="#110C34" opacity={0.28} />
    {/* skirting and cornice */}
    <path d={pl([bw(L, 11), bw(BXr, 11), cB, bw(L, 0)])} fill="#4B3E8E" stroke={INK} strokeWidth={2} /><path d={pl([b(BXr, 11, BZ), b(BXr, 11, near), b(BXr, 0, near), cB])} fill="#5A3A70" stroke={INK} strokeWidth={2} />
    <path d={pl([bw(L, CEIL), cT, bw(BXr, CEIL - 7), bw(L, CEIL - 7)])} fill="#4A3C96" stroke={INK} strokeWidth={1.6} /><path d={pl([cT, b(BXr, CEIL, near), b(BXr, CEIL - 7, near), b(BXr, CEIL - 7, BZ)])} fill="#4A3078" stroke={INK} strokeWidth={1.6} />
    <path d={ln([cT, cB])} stroke={INK} strokeWidth={2.4} opacity={0.8} />
    {/* window frame */}
    {(() => { const { x0, x1, y0, y1 } = WIN, bar = (a: number, c: number, e: number, f: number, col = "#6457B8", w = 2) => <path d={pl([bw(a, f), bw(e, f), bw(e, c), bw(a, c)])} fill={col} stroke={INK} strokeWidth={w} />; return <g>
      <path d={pl([b(x1, y1, BZ), b(x1, y1, BZ + 9), b(x1, y0, BZ + 9), b(x1, y0, BZ)])} fill="#8D9BEA" stroke={INK} strokeWidth={1.6} />
      {bar(x0 - 7, y1, x1 + 7, y1 + 7)}{bar(x1, y0, x1 + 7, y1)}{bar(-35, y0, -30, y1, "#453A94")}{bar(x0, 176, x1, 180, "#453A94")}
      <Bx v={b} tone={bt} at={[x0 - 11, y0 - 5, BZ - 14]} s={[x1 - x0 + 22, 5, 14]} c="#9C8CE6" />
    </g>; })()}
  </g>;
});

const Curtain: React.FC<{ t: number; x: number; w: number; s: number }> = ({ t, x, w, s }) => {
  const n = 5, top = (i: number) => b(x + (i / n) * w, 236, BZ - 6), bot = (i: number) => b(x + s * 2 + (i / n) * w * 1.15 + noise(t * 0.5 + i * 0.4, i) * 1.6, 60 + noise(t * 0.4, i + 9) * 1.2, BZ - 10);
  return <g strokeLinejoin="round">{Array.from({ length: n }, (_, i) => { const [a, c, e, f] = [top(i), top(i + 1), bot(i + 1), bot(i)], m = (p: P2, q: P2, k: number): P2 => [lerp(p[0], q[0], k) + (i % 2 ? 4 : -4), lerp(p[1], q[1], k)]; const c1 = m(c, e, 0.5), c2 = m(a, f, 0.5); return <g key={i}><path d={`M${a}L${c}Q${c1} ${e}Q${(e[0] + f[0]) / 2} ${e[1] + 9} ${f}Q${c2} ${a}Z`} fill={i % 2 ? "#3C2C86" : "#5B45B4"} stroke={INK} strokeWidth={1.8} /><path d={`M${a}Q${c2} ${f}`} stroke="#A99BFF" strokeWidth={2.4} opacity={0.35} fill="none" transform="translate(4 0)" /></g>; })}</g>;
};

const Bed = React.memo(() => {
  const q = (x: number, y: number, z: number) => b(x, y, z);
  return <g strokeLinejoin="round" strokeLinecap="round">
    <path d={pl([q(-230, 0, 292), q(-4, 0, 292), q(-4, 0, 400), q(-230, 0, 400)])} fill="#0A0724" opacity={0.6} />
    <Bx v={b} tone={bt} at={[-230, 14, 302]} s={[220, 14, 98]} c="#A5683F" ao="hm-ao" lw={2.6} />
    <Bx v={b} tone={bt} at={[-18, 0, 302]} s={[7, 28, 7]} c="#A5683F" /><Bx v={b} tone={bt} at={[-90, 0, 312]} s={[34, 12, 30]} c="#C97B4A" /><Bx v={b} tone={bt} at={[-52, 1, 306]} s={[26, 9, 18]} c="#4C8FA8" />
    <Bx v={b} tone={bt} at={[-230, 28, 304]} s={[218, 20, 94]} c="#C9C4F2" ao="hm-ao" lw={2.6} />
    {/* pillow */}
    {(() => { const P = (x: number, y: number, z: number) => q(x, y, z); return <g>
      <path d={sm([P(-18, 50, 318), P(-14, 60, 350), P(-18, 66, 388), P(-38, 70, 392), P(-56, 64, 384), P(-60, 58, 346), P(-54, 50, 320), P(-36, 47, 314)])} fill="#8E88DC" stroke={INK} strokeWidth={2.8} />
      <path d={sm([P(-24, 58, 330), P(-22, 64, 356), P(-26, 69, 384), P(-44, 69, 384), P(-54, 62, 350), P(-46, 57, 330)])} fill="#C4C2F8" />
      <path d={ln([P(-28, 60, 332), P(-36, 63, 350)]) + ln([P(-50, 60, 342), P(-42, 64, 356)]) + ln([P(-22, 62, 366), P(-30, 65, 362)])} stroke="#5A53A8" strokeWidth={2.4} fill="none" />
    </g>; })()}
    {/* thrown-back blanket: folds spill over the edge */}
    <path d={sm([q(-52, 50, 322), q(-60, 62, 344), q(-66, 66, 380), q(-100, 66, 398), q(-200, 58, 400), q(-220, 50, 310), q(-190, 20, 298), q(-128, 10, 297), q(-104, 22, 297), q(-88, 12, 296), q(-70, 6, 295), q(-58, 24, 297)])} fill="#2F5C96" stroke={INK} strokeWidth={3.2} />
    <path d={sm([q(-60, 60, 340), q(-70, 66, 372), q(-104, 65, 392), q(-190, 58, 392), q(-180, 52, 330), q(-120, 56, 318), q(-84, 52, 312)])} fill="#4C86C8" />
    <path d={sm([q(-66, 60, 344), q(-76, 65, 370), q(-112, 63, 386), q(-150, 58, 366), q(-108, 60, 342)])} fill="#7DB2EC" opacity={0.75} />
    {[[-72, 8, -66, 46], [-90, 14, -92, 50], [-106, 24, -100, 52], [-126, 12, -118, 54]].map(([x, y, x2, y2], i) => { const a = q(x, y, 296), c = q(x2, y2, 312); return <path key={i} d={`M${a}Q${a[0] - 10} ${(a[1] + c[1]) / 2} ${c}`} stroke="#173462" strokeWidth={5 - i * 0.7} fill="none" />; })}
    <path d={`M${q(-78, 60, 326)}Q${q(-98, 68, 350)} ${q(-120, 60, 376)}M${q(-66, 63, 352)}Q${q(-90, 70, 366)} ${q(-104, 64, 388)}`} stroke="#23497E" strokeWidth={3} fill="none" />
    {/* warm lining turned over */}
    <path d={sm([q(-52, 50, 322), q(-60, 62, 344), q(-66, 67, 380), q(-78, 67, 384), q(-76, 61, 346), q(-70, 50, 316), q(-66, 26, 297), q(-58, 24, 297)])} fill="#D9785E" stroke={INK} strokeWidth={2.6} />
    <path d={`M${q(-60, 40, 310)}Q${q(-64, 60, 338)} ${q(-71, 66, 376)}`} stroke="#FFB48E" strokeWidth={3.4} fill="none" opacity={0.7} />
    {/* game controller and open book on the bed */}
    <g transform={on((a, c) => b(a, 67, c), -92, 352)}><path d="M-9 -4Q0 -8 9 -4L12 5Q9 8 6 3H-6Q-9 8 -12 5Z" fill="#24204E" stroke={INK} strokeWidth={0.9} /><circle cx={-5} cy={-1} r={2} fill="#8F86E8" /><circle cx={6} cy={-2} r={1.2} fill="#FF7B8E" /></g>
  </g>;
});

const BOOKS = ["#D9573F", "#3E9C9C", "#E8B04A", "#6E5BD0", "#D47AA8", "#4C7FCB", "#E6DDC8", "#7DB06A"];
const Shelves = React.memo(() => {
  const sx = (y: number, z0: number, z1: number) => <Bx v={b} tone={bt} at={[126, y, z0]} s={[24, 3.4, z1 - z0]} c="#B8794C" lw={2.2} />;
  const row = (y: number, z0: number, n: number, seed: number) => { let z = z0; const out: React.ReactNode[] = []; for (let i = 0; i < n; i++) { const w = 3.4 + rnd(seed + i) * 3.4, h = 19 + rnd(seed + i * 3) * 9; out.unshift(<Bx key={i} v={b} tone={bt} at={[131, y, z]} s={[17, h, w]} c={BOOKS[Math.floor(rnd(seed + i * 7) * 8)]} lw={1.7} />, <path key={"s" + i} d={ln([b(131, y + h * 0.74, z + 0.9), b(131, y + h * 0.74, z + w - 0.9)])} stroke="#FFE7B0" strokeWidth={2} opacity={0.75} />); z += w; } return out; };
  return <g strokeLinejoin="round">
    <path d={pl([b(150, 160, 392), b(150, 160, 262), b(150, 140, 268), b(150, 142, 392)])} fill="#0B0826" opacity={0.35} />
    {sx(160, 264, 392)}{row(163.4, 330, 10, 3)}
    {/* trophies */}
    {[[300, 1.1], [318, 0.85]].map(([z, k], i) => { const [x, y] = b(138, 163.4, z); return <g key={i} transform={`translate(${x} ${y}) scale(${k * 3.6})`}><path d="M-6 0H6V-4H-6Z" fill="#3A2454" stroke={INK} strokeWidth={0.6} /><path d="M-2 -4L-1.2 -9H1.2L2 -4Z" fill="#C98A2E" stroke={INK} strokeWidth={0.6} /><path d="M-6 -22H6C6 -13 3 -9 0 -9S-6 -13 -6 -22Z" fill="#F2B84B" stroke={INK} strokeWidth={0.7} /><path d="M1 -22H6C6 -13 3 -9 0 -9Q3 -14 1 -22Z" fill="#B8702E" /><path d="M-6 -20C-10 -20 -10 -14 -5 -13M6 -20C10 -20 10 -14 5 -13" fill="none" stroke="#F2B84B" strokeWidth={1.3} /><path d="M-4 -20V-15" stroke="#FFF1C0" strokeWidth={1.2} /></g>; })}
    <path d={pl([b(150, 204, 392), b(150, 204, 292), b(150, 188, 298), b(150, 188, 392)])} fill="#0B0826" opacity={0.3} />
    {sx(204, 292, 392)}{row(207.4, 352, 7, 40)}
    {/* robot toy and camera on the top shelf */}
    {(() => { const [x, y] = b(136, 207.4, 326); return <g transform={`translate(${x} ${y}) scale(3.3)`} stroke={INK} strokeWidth={0.6}><path d="M-5 0V-3H-1V0ZM1 0V-3H5V0Z" fill="#5A6CC0" /><rect x={-6} y={-13} width={12} height={10} rx={1.5} fill="#7E93E6" /><rect x={-5} y={-21} width={10} height={7.4} rx={2} fill="#A9BBFF" /><circle cx={-2} cy={-17.4} r={1.3} fill="#5BF2E0" /><circle cx={2} cy={-17.4} r={1.3} fill="#5BF2E0" /><path d="M0 -21V-24" /><circle cx={0} cy={-24.6} r={1} fill="#FF6E7E" /></g>; })()}
    <Bx v={b} tone={bt} at={[130, 207.4, 296]} s={[16, 11, 15]} c="#E0A94E" />
  </g>;
});

const Desk = React.memo(() => <g strokeLinejoin="round" strokeLinecap="round">
  <path d={pl([b(78, 0, 238), b(150, 0, 238), b(150, 0, 398), b(78, 0, 398)])} fill="#0A0724" opacity={0.55} />
  <Bx v={b} tone={bt} at={[96, 0, 366]} s={[50, 71, 28]} c="#8C5436" ao="hm-ao" /><Bx v={b} tone={bt} at={[92, 0, 250]} s={[5, 71, 5]} c="#8C5436" /><Bx v={b} tone={bt} at={[143, 0, 250]} s={[5, 71, 5]} c="#8C5436" />
  {/* pc tower under the desk */}
  <Bx v={b} tone={bt} at={[104, 0, 300]} s={[22, 46, 44]} c="#3A3568" ao="hm-ao" /><path d={pl([b(104, 40, 338), b(104, 40, 306), b(104, 8, 306), b(104, 8, 338)])} fill="#1B1648" stroke={INK} strokeWidth={1.4} />
  {[30, 17].map((y, i) => { const [x, yy] = b(104, y, 322); return <g key={i}><ellipse cx={x} cy={yy} rx={15} ry={20} fill="none" stroke={i ? "#4FE3FF" : "#E070FF"} strokeWidth={4.4} /><ellipse cx={x} cy={yy} rx={15} ry={20} fill="none" stroke="#fff" strokeWidth={1.3} /></g>; })}
  <path d={`M${b(118, 44, 300)}C${b(118, 10, 270)} ${b(110, -6, 262)} ${b(80, 0, 250)}S${b(60, 0, 280)} ${b(40, 0, 262)}`} stroke="#0E0A2E" strokeWidth={5} fill="none" /><path d={`M${b(140, 60, 262)}C${b(120, 10, 262)} ${b(140, 0, 240)} ${b(108, 0, 236)}`} stroke="#0E0A2E" strokeWidth={4} fill="none" />
  <Bx v={b} tone={bt} at={[86, 71, 244]} s={[64, 4.5, 152]} c="#C98452" lw={2.8} />
  <path d={pl([b(100, 75.6, 300), b(122, 75.6, 300), b(122, 75.6, 366), b(100, 75.6, 366)])} fill="#2A2258" opacity={0.9} />
  {/* keyboard, mug, paper, cans */}
  <Bx v={b} tone={bt} at={[98, 75.6, 304]} s={[15, 2, 34]} c="#6E66C8" lw={1.8} />
  {[0, 1, 2].map((i) => <path key={i} d={ln([b(101 + i * 4.4, 77.8, 306), b(101 + i * 4.4, 77.8, 336)])} stroke={["#FF8AD8", "#8FD0FF", "#8AFFD6"][i]} strokeWidth={2.4} strokeDasharray="5 3" opacity={0.85} />)}
</g>);

const DeskTop: React.FC<{ t: number }> = ({ t }) => {
  // monitor stands turned toward the chair
  const m: Map2 = (a, y) => b(95 + a * 0.82, y, 376 - a * 0.5), Q = (a0: number, y0: number, a1: number, y1: number) => pl([m(a0, y1), m(a1, y1), m(a1, y0), m(a0, y0)]);
  const lines = 15, sc = (t * 0.9) % 1, k0 = Math.floor(t * 0.9), lx = b(126, 75.5, 260);
  return <g strokeLinejoin="round" strokeLinecap="round">
    <path d={pl([b(110, 76, 350), b(130, 76, 344), b(134, 76, 358), b(114, 76, 366)])} fill="#2B2560" stroke={INK} strokeWidth={2} /><path d={pl([b(117, 92, 361), b(123, 92, 361), b(124, 76, 359), b(116, 76, 359)])} fill="#4A418F" stroke={INK} strokeWidth={2} />
    <path d={Q(-3, 87, 63, 131)} fill="#17123E" stroke={INK} strokeWidth={3.4} /><path d={Q(0, 91, 60, 128)} fill="#142456" /><path d={Q(0, 124, 60, 128)} fill="#2C4A9C" /><path d={Q(0, 91, 9, 124)} fill="#1C326E" />
    {Array.from({ length: lines }, (_, i) => { const y = 121 - (i - sc) * 2.1, s = k0 + i; if (y < 92.5 || y > 122.5) return null; const ind = 12 + Math.floor(rnd(s) * 4) * 4; return <g key={s}><path d={ln([m(ind, y), m(ind + 5 + rnd(s * 3) * 10, y)])} stroke={["#FF8AD0", "#7FE8FF", "#FFD37A"][s % 3]} strokeWidth={3} /><path d={ln([m(ind + 18, y), m(Math.min(57, ind + 20 + rnd(s * 5) * 16), y)])} stroke={["#A7B8FF", "#8CF0C0"][s % 2]} strokeWidth={3} opacity={0.85} /></g>; })}
    <path d={pl([m(0, 128), m(24, 128), m(8, 91), m(0, 91)])} fill="#fff" opacity={0.07} />
    {/* headphones on the monitor corner */}
    {(() => { const p = m(3, 127), r = noise(t * 0.6, 3) * 2; return <g transform={`translate(${p[0]} ${p[1]}) rotate(${8 + r})`}><path d="M-25 34C-36 -14 34 -18 24 34" fill="none" stroke={INK} strokeWidth={12} /><path d="M-25 34C-36 -14 34 -18 24 34" fill="none" stroke="#B9B0F0" strokeWidth={6.5} /><rect x={-34} y={24} width={19} height={34} rx={9} fill="#FF6F8E" stroke={INK} strokeWidth={2.6} /><rect x={14} y={24} width={19} height={34} rx={9} fill="#B8456E" stroke={INK} strokeWidth={2.6} /><path d="M-29 31V47" stroke="#FFC2CC" strokeWidth={3} /></g>; })()}
    {/* mugs, sticky notes, pencils */}
    {[[104, 296, "#F2A65A"], [128, 300, "#5BC0BE"], [92, 340, "#E9E4FF"]].map(([x, z, c], i) => { const p = b(x as number, 75.6, z as number), k = 3.9; return <g key={i} transform={`translate(${p[0]} ${p[1]}) scale(${k})`}><path d="M4 -8C9 -8 9 -2 4 -2" fill="none" stroke={INK} strokeWidth={2.4} /><path d="M4 -8C9 -8 9 -2 4 -2" fill="none" stroke={c as string} strokeWidth={1.3} /><path d="M-4.4 -10H4.4V-1Q0 1.6 -4.4 -1Z" fill={bt(c as string, "left")} stroke={INK} strokeWidth={0.7} /><path d="M1.4 -10H4.4V-1Q3 0 1.4 .3Z" fill="#160F40" opacity={0.4} /><ellipse cx={0} cy={-10} rx={4.4} ry={1.5} fill="#2B1838" stroke={INK} strokeWidth={0.6} />{i === 2 ? <path d="M-2 -10L-4 -20M0 -10L1 -22M2 -10L5 -19" stroke="#FFC95C" strokeWidth={1.2} /> : null}</g>; })}
    <path d={pl([b(94, 75.7, 262), b(110, 75.7, 258), b(114, 75.7, 282), b(98, 75.7, 286)])} fill="#E6E2FF" stroke={INK} strokeWidth={1.8} /><path d={ln([b(99, 75.8, 266), b(108, 75.8, 264)]) + ln([b(100, 75.8, 271), b(109, 75.8, 269)]) + ln([b(101, 75.8, 276), b(107, 75.8, 274.6)])} stroke="#7A72C0" strokeWidth={2.2} />
    {/* desk lamp */}
    <g transform={`translate(${lx[0]} ${lx[1]})`}><ellipse cx={0} cy={0} rx={34} ry={11} fill="#C8553D" stroke={INK} strokeWidth={3} /><path d="M0 -4L22 -92L-34 -168" fill="none" stroke={INK} strokeWidth={13} /><path d="M0 -4L22 -92L-34 -168" fill="none" stroke="#E07A52" strokeWidth={7} /><circle cx={22} cy={-92} r={9} fill="#F6C06A" stroke={INK} strokeWidth={2.4} />
      <g transform="translate(-34 -168) rotate(24)"><path d="M-14 -22H14L46 34H-46Z" fill="#E2603F" stroke={INK} strokeWidth={3.4} /><path d="M4 -22H14L46 34H16Z" fill="#9C3440" /><path d="M-10 -16L-34 28" stroke="#FFC59A" strokeWidth={5} /><ellipse cx={0} cy={34} rx={46} ry={11} fill="#FFF3C4" stroke={INK} strokeWidth={2.6} /></g></g>
  </g>;
};

const Clutter = React.memo(() => <g strokeLinejoin="round" strokeLinecap="round">
  {/* rug */}
  {[[96, 74, "#1B1340"], [92, 70, "#7C3F78"], [78, 59, "#D07A62"], [66, 50, "#5B3580"], [44, 33, "#E2A35C"], [36, 27, "#7C3F78"]].map(([rx, rz, c], i) => <path key={i} d={sm(Array.from({ length: 22 }, (_, j) => { const a = (j / 22) * Math.PI * 2; return b(22 + Math.cos(a) * (rx as number), 0, 262 + Math.sin(a) * (rz as number)); }))} fill={mix(c as string, "#1C1450", i ? 0.34 : 0)} stroke={i === 1 ? INK : "none"} strokeWidth={2.6} />)}
  {Array.from({ length: 26 }, (_, j) => { const a = (j / 26) * Math.PI * 2, p = (r: number, s: number) => b(22 + Math.cos(a) * r, 0, 262 + Math.sin(a) * s); return <path key={j} d={ln([p(83, 63), p(71, 54)])} stroke="#F4C98A" strokeWidth={4} opacity={0.5} />; })}
  {/* low cabinet under the poster: plant, records, globe on top */}
  <path d={pl([b(36, 0, 360), b(98, 0, 360), b(98, 0, 398), b(36, 0, 398)])} fill="#0A0724" opacity={0.5} />
  <Bx v={b} tone={bt} at={[42, 4, 366]} s={[52, 58, 32]} c="#A5683F" ao="hm-ao" lw={2.4} />
  {[8, 27, 45].map((y, i) => <g key={i}><path d={pl([b(45, y + (i ? 15 : 17), 365.8), b(91, y + (i ? 15 : 17), 365.8), b(91, y, 365.8), b(45, y, 365.8)])} fill="#4A2F62" stroke={INK} strokeWidth={1.8} /><path d={ln([b(62, y + 9, 365), b(74, y + 9, 365)])} stroke="#E8B04A" strokeWidth={4} /></g>)}
  {/* sneakers, books, pizza box, cans */}
  <Bx v={b} tone={bt} at={[-30, 0, 268]} s={[24, 4, 18]} c="#3E9C9C" /><Bx v={b} tone={bt} at={[-28, 4, 270]} s={[22, 3.4, 16]} c="#E8B04A" /><Bx v={b} tone={bt} at={[-31, 7.4, 269]} s={[21, 4, 17]} c="#D9573F" />
  <Bx v={b} tone={bt} at={[56, 0, 196]} s={[36, 4, 34]} c="#E0C9A0" lw={3} /><g transform={on((x, z) => b(x, 4, z), 74, 213)}><circle r={12} fill="none" stroke="#B8564A" strokeWidth={1.8} opacity={0.8} /><text textAnchor="middle" y={3} fontFamily={FONT} fontWeight={900} fontSize={8} fill="#B8564A">PIZZA</text></g>
  {[[-44, 238, 20], [-58, 228, -14]].map(([x, z, r], i) => { const p = b(x, 0, z); return <g key={i} transform={`translate(${p[0]} ${p[1]}) rotate(${r}) scale(5.4)`}><path d="M-14 0Q-15 -7 -10 -10Q-6 -7 -3 -8Q3 -4 11 -4Q15 -2 14 1H-13Z" fill="#CFCBF6" stroke={INK} strokeWidth={0.6} /><path d="M-14 -1H14V1.6H-13Z" fill="#F4F2FF" stroke={INK} strokeWidth={0.5} /><path d="M-9 -2Q-4 -6 4 -3" stroke="#E0607A" strokeWidth={1.4} fill="none" /><path d="M-4 -8L-1 -5M-1 -7L2 -4.5" stroke="#5A53A8" strokeWidth={0.7} /></g>; })}
  {[[6, 356, 0], [16, 350, 0], [112, 226, 80]].map(([x, z, r], i) => { const p = b(x, 0, z); return <g key={i} transform={`translate(${p[0]} ${p[1]}) rotate(${r}) scale(3.8)`}><rect x={-3.2} y={-12} width={6.4} height={12} rx={1} fill={i % 2 ? "#36B59C" : "#D94F7C"} stroke={INK} strokeWidth={0.6} /><path d="M-2 -11V-1" stroke="#fff" strokeWidth={1} opacity={0.6} /><path d="M1 -12H3V0H1Z" fill="#160F40" opacity={0.4} /></g>; })}
</g>);

const Chair = React.memo(() => { const X = 48, Z = 262, q = (x: number, y: number, z: number) => b(X + x, y, Z + z); return <g strokeLinejoin="round" strokeLinecap="round">
  <path d={sm(Array.from({ length: 12 }, (_, j) => { const a = (j / 12) * Math.PI * 2; return q(Math.cos(a) * 34, 0, Math.sin(a) * 30); }))} fill="#0A0724" opacity={0.45} />
  {[0, 1, 2, 3, 4].map((i) => { const a = i * 1.257 + 0.3, p = q(Math.cos(a) * 27, 5, Math.sin(a) * 27); return <g key={i}><path d={ln([q(0, 10, 0), p])} stroke={INK} strokeWidth={13} /><path d={ln([q(0, 10, 0), p])} stroke="#4A418F" strokeWidth={7} /><circle cx={p[0]} cy={p[1] + 7} r={9} fill="#1B1648" stroke={INK} strokeWidth={2} /></g>; })}
  <path d={ln([q(0, 10, 0), q(0, 42, 0)])} stroke={INK} strokeWidth={17} /><path d={ln([q(0, 10, 0), q(0, 42, 0)])} stroke="#6D66B8" strokeWidth={10} />
  <path d={sm([q(-23, 47, -20), q(23, 47, -20), q(25, 48, 18), q(-20, 48, 22)])} fill="#4B3E9C" stroke={INK} strokeWidth={3} /><path d={sm([q(-23, 47, -20), q(23, 47, -20), q(24, 41, -20), q(-23, 41, -20)])} fill="#2A2264" stroke={INK} strokeWidth={2.4} />
  <path d={sm([q(20, 58, -20), q(24, 98, -20), q(25, 106, 0), q(24, 98, 18), q(21, 58, 18)])} fill="#5B4CB4" stroke={INK} strokeWidth={3.2} />
  {/* hoodie and jeans thrown over it */}
  <path d={sm([q(24, 108, -16), q(22, 110, 6), q(20, 100, 20), q(12, 72, 24), q(4, 50, 16), q(-4, 49, 0), q(8, 58, -14), q(14, 36, -24), q(22, 40, -25), q(24, 76, -24)])} fill="#D95F4C" stroke={INK} strokeWidth={3} />
  <path d={sm([q(24, 104, -16), q(20, 92, -8), q(18, 64, -14), q(18, 40, -24), q(22, 40, -25), q(24, 76, -24)])} fill="#8E2F4A" /><path d={`M${q(20, 104, 8)}Q${q(12, 84, 14)} ${q(8, 62, 12)}M${q(22, 100, -2)}Q${q(14, 76, 2)} ${q(4, 56, 4)}`} stroke="#FFA98C" strokeWidth={4} fill="none" opacity={0.75} />
  <path d={sm([q(24, 110, -12), q(12, 113, -4), q(4, 108, 6), q(8, 98, 12), q(18, 96, 4), q(24, 100, -8)])} fill="#B8443F" stroke={INK} strokeWidth={2.8} /><path d={sm([q(20, 108, -8), q(11, 109, 0), q(9, 103, 6), q(16, 100, 2)])} fill="#5E2040" />
  <path d={sm([q(12, 96, -8), q(18, 94, -16), q(14, 66, -24), q(10, 40, -26), q(1, 40, -25), q(4, 68, -18)])} fill="#E8735A" stroke={INK} strokeWidth={2.8} /><path d={pl([q(0, 42, -25), q(11, 42, -26), q(11, 35, -26), q(1, 35, -25)])} fill="#9C3440" stroke={INK} strokeWidth={2.4} /><path d={`M${q(8, 104, -4)}Q${q(4, 92, -4)} ${q(6, 84, -8)}M${q(14, 101, -8)}Q${q(13, 90, -14)} ${q(10, 82, -16)}`} stroke="#F4EFFF" strokeWidth={3} fill="none" />
  <path d={sm([q(-24, 50, -16), q(-6, 53, -10), q(4, 50, -20), q(-2, 22, -25), q(-10, 18, -25), q(-13, 38, -24), q(-20, 16, -25), q(-28, 20, -24)])} fill="#3D66A8" stroke={INK} strokeWidth={2.8} /><path d={`M${q(-14, 48, -20)}L${q(-13, 38, -24)}M${q(-4, 46, -22)}L${q(-6, 24, -25)}`} stroke="#8DB6EE" strokeWidth={2.6} fill="none" />
</g>; });

const Strings: React.FC<{ t: number; hot?: number }> = ({ t, hot = 0 }) => {
  const seg = (A: P2, B: P2, sag: number, n: number, s: number) => { const pts = Array.from({ length: n + 1 }, (_, i): P2 => { const k = i / n; return [lerp(A[0], B[0], k) + noise(t * 0.5 + k, s) * 2, lerp(A[1], B[1], k) + Math.sin(k * Math.PI) * sag]; }); return <g key={s}><path d={sm(pts, false)} fill="none" stroke="#0E0A2E" strokeWidth={2.6} />{pts.slice(1, -1).map(([x, y], i) => { const o = 0.75 + 0.25 * noise(t * 2 + i * 1.7, s + i); return <g key={i}><Glow x={x} y={y + 9} rx={34 + hot * 14} f="hm-warm" o={o * 0.6} /><path d={`M${F1(x - 3)} ${F1(y)}h6v5h-6Z`} fill="#17123E" /><ellipse cx={x} cy={y + 11} rx={5} ry={7} fill="#FFE7AE" stroke="#B8702E" strokeWidth={1.2} /><circle cx={x - 1.4} cy={y + 9} r={1.9} fill="#fff" /></g>; })}</g>; };
  return <>{[seg(bw(-125, 240), bw(-40, 243), 34, 7, 1), seg(bw(-40, 243), bw(48, 241), 36, 8, 2), seg(bw(48, 241), bw(150, 240), 30, 8, 3), seg(b(150, 240, 400), b(150, 236, 250), 34, 7, 4)]}</>;
};

// paper planets and a plane hanging from the ceiling, each on its own slow swing
const Mobile: React.FC<{ t: number }> = ({ t }) => <g strokeLinejoin="round" strokeLinecap="round">{([[-34, 262, 26, 0], [18, 300, 20, 1], [70, 250, 34, 2], [-86, 330, 22, 3], [118, 318, 16, 1]] as number[][]).map(([x, z, len, kind], i) => {
  const [X, Y] = b(x, CEIL, z), a = noise(t * 0.45 + i * 3, i + 60) * 5, L = len * (1320 / z), k = 300 / z;
  return <g key={i} transform={`translate(${F1(X)} ${F1(Y)}) rotate(${F1(a)})`}><path d={`M0 0V${F1(L)}`} stroke="#8C82D8" strokeWidth={1.8} /><g transform={`translate(0 ${F1(L)}) rotate(${F1(-a * 0.4 + noise(t * 0.3, i) * 8)}) scale(${k.toFixed(2)})`}>
    {kind === 0 ? <><circle cy={30} r={30} fill="#E08A5A" stroke={INK} strokeWidth={3} /><path d="M8 1A30 30 0 0 1 -14 56A34 34 0 0 0 8 1Z" fill="#7B3458" /><path d="M-27 20Q-8 30 14 20M-29 36Q-8 46 8 40" stroke="#FFC48A" strokeWidth={4} fill="none" opacity={0.7} /><ellipse cy={30} rx={48} ry={10} transform="rotate(-14 0 30)" fill="none" stroke={INK} strokeWidth={8} /><ellipse cy={30} rx={48} ry={10} transform="rotate(-14 0 30)" fill="none" stroke="#F6D08C" strokeWidth={4.4} /><path d="M-26 16A30 30 0 0 1 27 16L25 26Q0 32 -28 34Z" fill="#E08A5A" /></>
      : kind === 1 ? <><circle cy={20} r={20} fill="#5C8FE0" stroke={INK} strokeWidth={3} /><path d="M6 1A20 20 0 0 1 -8 38A24 24 0 0 0 6 1Z" fill="#2E3F8E" /><path d="M-14 12Q-6 6 -2 14Q-8 22 -14 20Z" fill="#7FE0B0" /></>
        : kind === 2 ? <><path d="M-62 22L44 0L6 40L-6 26L-20 44L-22 25Z" fill="#D9D3FF" stroke={INK} strokeWidth={3} /><path d="M44 0L-22 25L-20 44L-10 28Z" fill="#7A6FC4" stroke={INK} strokeWidth={2.4} /></>
          : <><path d="M0 0L7 14L23 16L11 27L15 43L0 34L-15 43L-11 27L-23 16L-7 14Z" fill="#FFD067" stroke={INK} strokeWidth={3} /><path d="M0 0L7 14L23 16L11 27L15 43L0 34Z" fill="#B8703C" opacity={0.7} /></>}
  </g></g>;
})}</g>;

const Laptop: React.FC<{ t: number; x: number; y: number; k: number; gold?: number }> = ({ t, x, y, k, gold = 0 }) => <g transform={`translate(${x} ${y}) scale(${k})`} strokeLinejoin="round"> {/* seen from behind, open toward the actor */}
  <path d="M-160 26L146 40L190 -14L-110 -30Z" fill="#090620" opacity={0.5} />
  <path d="M-150 10L136 24L176 -20L-104 -34Z" fill="#6B6FA8" stroke={INK} strokeWidth={4} /><path d="M-150 10L136 24L136 32L-150 18Z" fill="#3A3A72" stroke={INK} strokeWidth={3} />
  <path d="M-150 8L-168 -176Q-168 -186 -158 -186L118 -174Q128 -173 129 -164L138 20Z" fill="#8D93CC" stroke={INK} strokeWidth={4.6} />
  <path d="M-150 8L-168 -176Q-168 -186 -158 -186L-120 -184L-40 14Z" fill="#B4BAF0" opacity={0.7} /><path d="M60 -176L118 -174Q128 -173 129 -164L138 20L96 18Z" fill="#4E5190" opacity={0.75} />
  <path d="M-160 -187L120 -175Q130 -173 130 -164" fill="none" stroke={gold ? "#FFE9A0" : "#D4F3FF"} strokeWidth={4.5} opacity={0.85 + 0.15 * noise(t * 6, 2)} />
  <g transform="translate(-16 -84) rotate(3)"><path d="M0 -24L7 -7L25 -6L11 5L16 23L0 13L-16 23L-11 5L-25 -6L-7 -7Z" fill="#FFD35C" stroke={INK} strokeWidth={2.6} /></g>
  <g transform="translate(74 -130) rotate(12)"><rect x={-28} y={-12} width={56} height={24} rx={6} fill="#FF6F8E" stroke={INK} strokeWidth={2.4} /><text y={7} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={800} fontSize={19} fill="#fff">{"</>"}</text></g>
  <g transform="translate(-104 -134) rotate(-10)"><circle r={22} fill="#5BD0C0" stroke={INK} strokeWidth={2.4} /><circle cx={-7} cy={-4} r={3} fill={INK} /><circle cx={7} cy={-4} r={3} fill={INK} /><path d="M-9 5Q0 14 9 5" stroke={INK} strokeWidth={2.8} fill="none" /></g>
  <g transform="translate(64 -36) rotate(-5)"><path d="M-26 8Q-28 -8 -12 -8Q-6 -20 6 -14Q18 -18 20 -4Q32 0 24 10Z" fill="#E8E9FF" stroke={INK} strokeWidth={2.4} /></g>
</g>;

const FrontDesk = React.memo(() => { const q = b, Y = 75, T = (x: number, z: number) => q(x, Y, z); return <g strokeLinejoin="round" strokeLinecap="round">
  <defs><LG id="hb-fd" s={[[0, "#8A5148", 1], [0.4, "#6A3A48", 1], [1, "#452542", 1]]} /><LG id="hb-led" s={[[0, "#C46BFF", 0.42], [0.4, "#8A3FFF", 0.14], [1, "#6A2BFF", 0]]} /><LG id="hb-ff" s={[[0, "#452746", 1], [0.4, "#2A1838", 1], [1, "#150C28", 1]]} /></defs>
  <path d={pl([T(-190, 206), T(150, 206), T(190, 158), T(-140, 158)])} fill="url(#hb-fd)" stroke={INK} strokeWidth={5} />
  {[165, 173, 184, 196].map((z, i) => <path key={i} d={`M${T(-160, z)}Q${T(-20, z + 3)} ${T(40, z)}T${T(170, z + 1)}`} stroke="#3A1E3A" strokeWidth={2.4} fill="none" opacity={0.55} />)}
  <path d={ln([T(-140, 158.6), T(190, 158.6)])} stroke="#F0A878" strokeWidth={4} opacity={0.75} />
  <path d={pl([T(-160, 158), T(190, 158), q(190, 69, 158), q(-160, 69, 158)])} fill="#6B3D50" stroke={INK} strokeWidth={4} />
  <path d={pl([q(-150, 69, 160), q(185, 69, 160), q(185, -20, 160), q(-150, -20, 160)])} fill="url(#hb-ff)" stroke={INK} strokeWidth={4} />
  {[[-44, 4], [8, 56]].map(([x0, x1], i) => <g key={i}><path d={pl([q(x0, 64, 159), q(x1, 64, 159), q(x1, 38, 159), q(x0, 38, 159)])} fill="#3A2244" stroke="#120A24" strokeWidth={4} /><path d={ln([q(x0 + 1, 63, 159), q(x1 - 1, 63, 159)])} stroke="#8A5468" strokeWidth={2.6} opacity={0.7} /><path d={ln([q((x0 + x1) / 2 - 8, 55, 158), q((x0 + x1) / 2 + 8, 55, 158)])} stroke="#120A24" strokeWidth={17} /><path d={ln([q((x0 + x1) / 2 - 8, 55.4, 158), q((x0 + x1) / 2 + 8, 55.4, 158)])} stroke="#D9924E" strokeWidth={9} /></g>)}
  <path d={ln([q(-150, 68, 159), q(185, 68, 159)])} stroke="#B14DFF" strokeWidth={13} opacity={0.4} /><path d={ln([q(-150, 68, 159), q(185, 68, 159)])} stroke="#EFC2FF" strokeWidth={4} />
  <path d={pl([q(-150, 68, 159), q(185, 68, 159), q(185, 34, 159), q(-150, 34, 159)])} fill="url(#hb-led)" />
  {/* stickers */}
  <g transform={`translate(${q(-34, 46, 158).join(" ")}) rotate(-12)`}><circle r={34} fill="#3E9C9C" stroke="#E9E4FF" strokeWidth={5} /><path d="M-15 10L0 -18L15 10Z" fill="#FFE9B8" stroke={INK} strokeWidth={3} /></g>
  <g transform={`translate(${q(46, 45, 158).join(" ")}) rotate(9)`}><rect x={-46} y={-19} width={92} height={38} rx={9} fill="#D94F7C" stroke="#E9E4FF" strokeWidth={5} /><text y={9} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={800} fontSize={25} fill="#fff">404</text></g>
</g>; });
const FrontDeskTop: React.FC<{ t: number; gold: number }> = ({ t, gold }) => { const T = (x: number, z: number) => b(x, 75, z), mug = T(-22, 178), can = T(-32, 196), glow = T(8, 200); return <g strokeLinejoin="round" strokeLinecap="round">
  <Glow x={glow[0]} y={glow[1]} rx={330} ry={90} f={gold ? "hm-gold" : "hm-cyan"} o={0.55 + 0.06 * noise(t * 5, 1)} />
  <path d={pl([T(-44, 172), T(-24, 168), T(-18, 188), T(-38, 192)])} fill="#D9D3F6" stroke={INK} strokeWidth={3} /><path d={ln([T(-39, 175), T(-27, 172.6)]) + ln([T(-38, 179), T(-25, 176.4)]) + ln([T(-37, 183), T(-29, 181.3)])} stroke="#6A62B0" strokeWidth={3.4} /><path d={ln([T(-30, 166), T(-16, 176)])} stroke={INK} strokeWidth={9} /><path d={ln([T(-30, 166), T(-16, 176)])} stroke="#FFC24E" strokeWidth={5} />
  <path d={`M${T(48, 190)}C${T(70, 176)} ${T(40, 168)} ${T(66, 163)}S${T(84, 170)} ${T(96, 164)}`} stroke="#0E0A2E" strokeWidth={8} fill="none" />
  <g transform={`translate(${can[0]} ${can[1]}) scale(7.2)`}><path d="M-3.4 -13L-2.8 -14.4H2.8L3.4 -13V-1L2.6 .6H-2.6L-3.4 -1Z" fill="#7A3BE0" stroke={INK} strokeWidth={0.6} /><path d="M1 -14.4H2.8L3.4 -13V-1L2.6 .6H.8Z" fill="#3A1A86" /><path d="M-1.6 -9L1 -12L.4 -8.4H2L-.8 -3.6L0 -7H-2Z" fill="#7CFFE0" /></g>
  <g transform={`translate(${mug[0]} ${mug[1]}) scale(7.6)`}><path d="M4.4 -8.6C10 -8.6 10 -2 4.2 -2.2" fill="none" stroke={INK} strokeWidth={2.6} /><path d="M4.4 -8.6C10 -8.6 10 -2 4.2 -2.2" fill="none" stroke="#F2A65A" strokeWidth={1.5} /><path d="M-4.8 -10.6H4.8V-1Q0 2 -4.8 -1Z" fill="#E08A48" stroke={INK} strokeWidth={0.65} /><path d="M-4.8 -10.6H-1.6V.2Q-3.6 0 -4.8 -1Z" fill="#8A4048" /><path d="M3 -9V-1.6" stroke="#FFE0AE" strokeWidth={1.1} /><ellipse cy={-10.6} rx={4.8} ry={1.5} fill="#2B1838" stroke={INK} strokeWidth={0.6} />{[0, 1].map((i) => <path key={i} d={`M${i * 2.4 - 1.2} -12Q${F1(i * 2.4 - 3 + noise(t * 1.3, i) * 1.6)} -16 ${F1(i * 2.4 - 0.6 + noise(t * 1.1, i + 4) * 1.5)} -19T${F1(i * 2.4 + noise(t, i + 8) * 2)} -25`} stroke="#fff" strokeWidth={0.9} fill="none" opacity={0.22} />)}</g>
</g>; };

// ---- money: a bendable note made of 4 shaded strips, rotated in 3D
const NW = 156, NH = 68;
const NoteStrip = React.memo<{ i: number }>(({ i }) => { const w = NW / 4; return <g>
  <rect x={0} y={-NH / 2} width={w + 0.8} height={NH} fill="#A6DFA6" />
  <path d={i === 0 ? `M${w + 1} ${-NH / 2 + 5}H6V${NH / 2 - 5}H${w + 1}` : i === 3 ? `M0 ${-NH / 2 + 5}H${w - 6}V${NH / 2 - 5}H0` : `M0 ${-NH / 2 + 5}H${w + 1}M0 ${NH / 2 - 5}H${w + 1}`} fill="none" stroke="#2F7A58" strokeWidth={3} />
  {i === 0 || i === 3 ? <><circle cx={w / 2} cy={0} r={12} fill="#CDEBC6" stroke="#2F7A58" strokeWidth={2} /><text x={w / 2} y={5} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={13} fill="#1F5A44">100</text><path d={i ? `M3 -14V14M7 -12V12` : `M${w - 3} -14V14M${w - 7} -12V12`} stroke="#5AA678" strokeWidth={1.6} /></>
    : <><path d={i === 1 ? `M${w + 0.8} -26C${w - 32} -26 ${w - 32} 26 ${w + 0.8} 26Z` : `M0 -26C32 -26 32 26 0 26Z`} fill="#DDF3D2" stroke="#2F7A58" strokeWidth={2} /><path d={i === 1 ? `M${w + 0.8} -14L${w - 5} -3L${w - 16} -2L${w - 7} 5L${w - 10} 16L${w + 0.8} 10Z` : `M0 -14L5 -3L16 -2L7 5L10 16L0 10Z`} fill="#3C8C64" /></>}
</g>; });
const Note: React.FC<{ x: number; y: number; k: number; a: number; bx: number; ry: number; bend: number; o?: number }> = ({ x, y, k, a, bx, ry, bend, o = 1 }) => { // a = roll, bx = tilt toward us, ry = turn (radians)
  const w = NW / 4; let px = 0, pz = 0; const seg: [number, number, number][] = [];
  for (let i = 0; i < 4; i++) { const th = ry + bend * (i - 1.5); seg.push([px, pz, th]); px += Math.cos(th) * w; pz += Math.sin(th) * w; }
  const cx = px / 2, sb = Math.sin(bx), cb = Math.cos(bx);
  return <g transform={`translate(${F1(x)} ${F1(y)}) rotate(${F1((a * 180) / Math.PI)}) scale(${k.toFixed(3)})`} opacity={o}>{seg.map(([sx, sz, th], i) => { const l = Math.cos(th) * cb, sh = clamp(0.5 - 0.5 * Math.sin(th + bx * 0.6)); return <g key={i} transform={`matrix(${Math.cos(th).toFixed(3)} ${(Math.sin(th) * sb).toFixed(3)} 0 ${cb.toFixed(3)} ${F1(sx - cx)} ${F1((sz - pz / 2) * sb)})`}><NoteStrip i={i} /><rect x={0} y={-NH / 2} width={w + 0.8} height={NH} fill={l < 0 ? "#1C6A58" : sh > 0.5 ? "#1B4A5E" : "#FFF6C0"} opacity={l < 0 ? 0.3 : sh > 0.5 ? (sh - 0.5) * 0.85 : 0.12 + (0.5 - sh) * 0.9} /><path d={`M0 ${-NH / 2}H${w + 0.8}M0 ${NH / 2}H${w + 0.8}${i === 0 ? `M0 ${-NH / 2}V${NH / 2}` : ""}${i === 3 ? `M${w} ${-NH / 2}V${NH / 2}` : ""}`} stroke={INK} strokeWidth={2.6 / Math.sqrt(k)} fill="none" vectorEffect="none" /></g>; })}</g>;
};
export const Money: React.FC<{ t: number; n: number; seed: number; k: [number, number]; speed: number; y0?: number; y1?: number; clear?: [number, number] }> = ({ t, n, seed, k, speed, y0 = -260, y1 = 2200, clear }) => <>{Array.from({ length: n }, (_, i) => {
  const s = seed + i * 1.37, sp = speed * (0.75 + rnd(s) * 0.6), H = y1 - y0, y = y0 + ((rnd(s * 3) * H + t * sp) % H), z = lerp(k[0], k[1], rnd(s * 5)), ph = rnd(s * 7) * 9, u = -160 + rnd(s * 9) * 1400, x = clear ? (i % 2 ? clear[1] + rnd(s * 9) * (1240 - clear[1]) : clear[0] - rnd(s * 9) * (clear[0] + 160)) : u; // clear = keep this x range free (the face)
  return <Note key={i} x={x + Math.sin(t * (1.1 + rnd(s)) + ph) * 60} y={y} k={z} a={Math.sin(t * (0.9 + rnd(s * 2)) + ph) * 0.9 + rnd(s * 11) * 3} bx={t * (1.6 + rnd(s * 4) * 2) + ph} ry={Math.sin(t * 1.3 + ph * 2) * 0.9} bend={0.24 + 0.2 * Math.sin(t * 3 + ph)} />;
})}</>;
const NotesOn: React.FC<{ y: number; spots: [number, number, number][]; k?: number }> = React.memo(({ y, spots, k = 0.11 }) => <>{spots.map(([x, z, r], i) => <g key={i} transform={`${on((a, c) => b(a, y, c), x, z)} rotate(${r}) scale(${k})`}><g transform={`translate(${-NW / 2} 0)`}>{[0, 1, 2, 3].map((j) => <g key={j} transform={`translate(${(j * NW) / 4} 0)`}><NoteStrip i={j} /></g>)}<rect x={0} y={-NH / 2} width={NW} height={NH} fill={i % 3 ? "#1A2A5C" : "#FFD98A"} opacity={0.24} stroke={INK} strokeWidth={5} /></g></g>)}</>);
export const Sparkles: React.FC<{ t: number; n: number; seed: number; c?: string }> = ({ t, n, seed, c = "#FFE9A0" }) => <>{Array.from({ length: n }, (_, i) => { const T = 1 + rnd(seed + i) * 1.4, u = t / T + rnd(seed + i * 3), k = u % 1, g = Math.floor(u), s = Math.sin(k * Math.PI) * (8 + rnd(seed + i * 5) * 20), x = rnd(seed + i * 7 + g * 13) * 1080, y = 200 + rnd(seed + i * 11 + g * 17) * 1500 - k * 40; return <path key={i} transform={`translate(${F1(x)} ${F1(y)}) rotate(${F1(k * 40)}) scale(${(s / 10).toFixed(2)})`} d="M0 -10Q1 -1 10 0Q1 1 0 10Q-1 1 -10 0Q-1 -1 0 -10Z" fill={c} />; })}</>;
const Dust: React.FC<{ t: number; n: number; seed: number; c: string; box: [number, number, number, number]; r?: number }> = ({ t, n, seed, c, box, r = 3 }) => <>{Array.from({ length: n }, (_, i) => <circle key={i} cx={F1(box[0] + ((rnd(seed + i) * box[2] + t * (6 + rnd(i) * 12) + noise(t * 0.4 + i, i) * 26) % box[2]))} cy={F1(box[1] + rnd(seed + i * 3) * box[3] + noise(t * 0.3 + i, i + 50) * 34)} r={F1(0.8 + rnd(seed + i * 5) * r)} fill={c} opacity={(0.25 + 0.55 * Math.abs(noise(t * 0.8 + i * 2, i + 9))).toFixed(2)} />)}</>;

/**
 * Teen coder's bedroom. behind / children / front are SVG content on the actor plane (d = 1): behind and children are drawn
 * before the front desk, front after it (hands on the desk). desk = the big desk in front of the actor (top edge about y 1270-1375).
 */
export const Bedroom: React.FC<{ t: number; mode: "night" | "rain" | "cash"; desk?: boolean; behind?: React.ReactNode; children?: React.ReactNode; front?: React.ReactNode }> = ({ t, mode, desk = false, behind, children, front }) => {
  const rain = mode === "rain", cash = mode === "cash", fl = rain ? lightning(t) : 0, wx = bw(-20, 0), lamp = b(118, 118, 262), scr = b(120, 110, 360), pl1 = b(60, 62, 376), flick = 0.92 + 0.08 * noise(t * 5, 4);
  return <>
    <Outside t={t} rain={rain} fl={fl} />
    <Plane d={0.8}>
      <Glass t={t} rain={rain} />
      <Shell />
      <g transform={on(bw, 78, 186)}><Poster kind={0} w={50} h={68} /></g><g transform={on(bw, 124, 196)}><Poster kind={2} w={27} h={36} /></g><g transform={on(bw, 124, 152)}><Poster kind={1} w={28} h={34} /></g>
      <g transform={on(rwF, 118, 218)}><Poster kind={3} w={44} h={30} /></g>
      {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`${on(bw, 50 + i * 13, 134 + (i % 2) * 3)} rotate(${(rnd(i) - 0.5) * 16})`}><rect x={-5} y={-6} width={10} height={12} fill="#CFC8F4" stroke={INK} strokeWidth={0.5} /><rect x={-4} y={-5} width={8} height={7.6} fill={["#4C7FCB", "#D9785E", "#3E9C9C", "#8E5AC8", "#E2A35C"][i]} /><circle cx={0} cy={-1.4} r={2} fill="#F3CFAE" /><path d="M-3.4 2.6Q0 -1 3.4 2.6Z" fill="#2A1E66" /></g>)}
      <Curtain t={t} x={26} w={24} s={1} /><Curtain t={t} x={-124} w={26} s={-1} />
      <path d={ln([b(-140, 237, BZ - 6), b(58, 237, BZ - 6)])} stroke={INK} strokeWidth={9} /><path d={ln([b(-140, 237, BZ - 6), b(58, 237, BZ - 6)])} stroke="#C99A5C" strokeWidth={5} />
      <Shelves />
      <Strings t={t} hot={cash ? 1 : 0} />
      <path d={ln([bw(-420, 244), bw(BXr, 244), b(BXr, 244, nearZ(BY, BXr))])} stroke="#C05BFF" strokeWidth={11} fill="none" opacity={0.35} /><path d={ln([bw(-420, 244), bw(BXr, 244), b(BXr, 244, nearZ(BY, BXr))])} stroke="#F3C9FF" strokeWidth={3.6} fill="none" />
      <Mobile t={t} />
      {/* light on the walls */}
      <Glow x={wx[0]} y={940} rx={520} ry={620} f="hm-moon" o={0.2 + fl * 0.6} />
      <Glow x={b(150, 118, 300)[0]} y={lamp[1] - 30} rx={430} ry={520} f="hm-warm" o={0.8} />
      <Glow x={scr[0] - 30} y={scr[1]} rx={280} ry={260} f="hm-cyan" o={0.5 * flick} />
      <Glow x={560} y={470} rx={620} ry={130} f="hm-violet" o={0.55} />
    </Plane>
    <Plane d={0.9}>
      <Clutter />
      {/* moonlight through the panes, across bed and floor */}
      {[[-96, -38], [-28, 30]].map(([a, c], i) => <path key={i} d={pl([b(a, 0, 330), b(c, 0, 330), b(c - 40, 0, 190), b(a - 60, 0, 190)])} fill="url(#hb-shaft)" opacity={0.24 + fl} />)}
      <Bed />
      {cash ? <><NotesOn y={67} spots={[[-70, 356, 20], [-96, 372, -30], [-112, 340, 70], [-84, 336, 8]]} /><NotesOn y={0.3} spots={[[-10, 330, 20], [14, 300, -40], [-20, 288, 80], [44, 318, 10], [0, 262, -15], [40, 262, 50], [70, 240, 15], [-60, 262, 30], [-30, 226, -20], [18, 224, 65], [92, 208, -30], [54, 288, -70], [-70, 214, 80], [30, 190, 10], [-8, 176, -50], [76, 180, 40]]} /></> : null}
      <Plant x={pl1[0]} y={pl1[1] - 34} k={0.92} t={t} c="#3E9C74" seed={5} />
      <g transform={`translate(${pl1[0]} ${pl1[1]})`}><path d="M-34 -40H34L26 4H-26Z" fill="#C8644A" stroke={INK} strokeWidth={2.8} /><path d="M8 -40H34L26 4H4Z" fill="#7C3150" /><path d="M-38 -46H38V-34H-38Z" fill="#E08058" stroke={INK} strokeWidth={2.6} /></g>
      <Desk /><DeskTop t={t} />
      {cash ? <NotesOn y={76} spots={[[100, 292, 30], [112, 258, -20], [96, 350, 60]]} /> : null}
      <Chair />
      <Glow x={lamp[0] - 26} y={lamp[1] + 50} rx={300} ry={300} f="hm-warm" o={0.72} /><Glow x={scr[0] - 40} y={scr[1] + 40} rx={230} ry={210} f="hm-cyan" o={0.55 * flick} />
      <path d={pl([[lamp[0] - 62, lamp[1] + 30], [lamp[0] + 34, lamp[1] + 40], [lamp[0] + 150, b(126, 75, 250)[1] + 40], [lamp[0] - 230, b(100, 75, 280)[1] + 10]])} fill="#FFD98A" opacity={0.13} />
      <Glow x={120} y={1150} rx={330} ry={280} f="hm-moon" o={0.16 + fl * 0.7} />
      {cash ? <><Glow x={540} y={900} rx={800} ry={900} f="hm-cash" o={0.62 + 0.05 * noise(t * 2, 7)} /><Money t={t} n={34} seed={3} k={[0.4, 0.75]} speed={210} /></> : null}
      <Dust t={t} n={22} seed={9} c={cash ? "#FFE9A0" : "#C9CCFF"} box={[0, 420, 1080, 1000]} r={2} />
    </Plane>
    <Plane>{behind}{children}</Plane>
    {desk ? <Plane><FrontDesk /><FrontDeskTop t={t} gold={cash ? 1 : 0} /><Laptop t={t} x={b(30, 75, 184)[0]} y={b(30, 75, 184)[1]} k={1.12} gold={cash ? 1 : 0} />{cash ? <NotesOn y={75.4} spots={[[-6, 170, 20], [-50, 180, -30], [70, 172, 12], [2, 190, -60]]} /> : null}</Plane> : null}
    {front || cash ? <Plane>{front}{cash ? <><Money t={t} n={13} seed={77} k={[0.85, 1.25]} speed={330} clear={[300, 790]} /><Sparkles t={t} n={16} seed={4} /></> : null}</Plane> : null}
    <Plane d={1.35} blur={5}>
      {desk ? null : <g><Plant x={-40} y={1960} k={3.2} t={t} c="#1D3A5C" seed={31} n={7} /></g>}
      {cash ? <Money t={t} n={4} seed={140} k={[2.3, 3.1]} speed={560} y0={-400} y1={2500} clear={[70, 1010]} /> : null}
      <Glow x={1040} y={1500} rx={420} ry={620} f="hm-warm" o={0.2} /><Glow x={-20} y={700} rx={420} ry={800} f={rain ? "hm-cyan" : "hm-violet"} o={0.22 + fl * 0.5} />
      {fl > 0.02 ? <rect x={-700} y={-300} width={2480} height={2520} fill="#B9CBFF" opacity={fl * 0.2} /> : null}
    </Plane>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 75% 62% at 50% 48%, rgba(8,5,30,0) 45%, rgba(8,5,30,.62) 100%)" }} />
  </>;
};

// ============================================================ HALL
const HY = 8, h: V = view(HY), HZ = 480, HXl = -190, HXr = 112, HC = 268, SX = 34, STEPS = 12, SZ = 256, SD = 19, SH = 18;
const hw: Map2 = (x, y) => h(x, y, HZ), hr: Map2 = (a, y) => h(HXr, y, HZ - a); // right wall: a = cm from the corner toward the viewer
const ht: Tone = (c, n) => (n === "top" ? mix(c, "#FFD08A", 0.3) : n === "front" ? mix(c, "#5A2E66", 0.36) : n === "left" ? mix(c, "#FFAE62", 0.2) : mix(c, "#33184E", 0.6));
const DOOR = { x0: -134, x1: -26, y1: 212 };
const doorQ = [hw(DOOR.x0, DOOR.y1), hw(DOOR.x1, DOOR.y1), hw(DOOR.x1, 0), hw(DOOR.x0, 0)];
const TR = { y0: 222, y1: 250 }; // window over the door
const trQ = [hw(DOOR.x0, TR.y0), ...Array.from({ length: 9 }, (_, i): P2 => hw(lerp(DOOR.x0, DOOR.x1, i / 8), TR.y0 + 8 + Math.sin((i / 8) * Math.PI) * (TR.y1 - TR.y0 - 8))), hw(DOOR.x1, TR.y0)];

// leafy clump: scalloped outline around an ellipse sitting on y
const bush = (x: number, y: number, w: number, hh: number, seed: number, n = 15): string => { const c = y - hh * 0.42, P = Array.from({ length: n }, (_, i): P2 => { const a = (i / n) * Math.PI * 2 + rnd(seed + i) * 0.16, k = 0.9 + rnd(seed + i * 3) * 0.16; return [x + Math.cos(a) * w * 0.5 * k, c + Math.sin(a) * hh * 0.58 * k]; }); return `M${F1(P[0][0])} ${F1(P[0][1])}` + P.map((q, i) => { const e = P[(i + 1) % n], R = Math.hypot(e[0] - q[0], e[1] - q[1]) * 0.58; return `A${F1(R)} ${F1(R)} 0 0 1 ${F1(e[0])} ${F1(e[1])}`; }).join("") + "Z"; };
const Tree: React.FC<{ x: number; y: number; k: number; c: string; t: number; seed: number }> = ({ x, y, k, c, t, seed }) => { const a = noise(t * 0.4, seed) * 1.6; return <g transform={`translate(${x} ${y}) scale(${k})`}>
  <path d="M-9 0Q-5 -60 -12 -110L-34 -150L-26 -154L-4 -122L2 -170L12 -168L8 -118L34 -146L40 -140L12 -96Q8 -50 12 0Z" fill="#5C3446" stroke={INK} strokeWidth={2 / k} />
  <g transform={`rotate(${F1(a)} 0 -100)`}>{[[-46, -150, 116, 78, 0.42], [48, -146, 112, 74, 0.46], [2, -176, 150, 104, 0.18], [-26, -196, 86, 58, -0.2], [30, -214, 70, 44, -0.3]].map(([X, Y, w, hh, d], i) => <path key={i} d={bush(X, Y + 30, w, hh, seed + i * 9)} fill={d >= 0 ? mix(c, "#6A3A66", d) : lite(mix(c, "#FFD86A", 0.5), -d * 0.4)} stroke={i < 3 ? INK : "none"} strokeWidth={1.4 / k} strokeOpacity={0.5} />)}</g>
</g>; };
const Garden: React.FC<{ t: number }> = ({ t }) => <>
  <Plane d={0.3}>
    <Defs />
    <defs><LG id="hh-sky" s={[[0, "#8E9CD8", 1], [0.3, "#F2B49C", 1], [0.62, "#FFD08A", 1], [1, "#FFF0B8", 1]]} /><LG id="hh-grass" s={[[0, "#F2D06A", 1], [0.25, "#A9B94E", 1], [1, "#4E7A4C", 1]]} /></defs>
    <rect x={-500} y={250} width={1700} height={640} fill="url(#hh-sky)" />
    {[[90, 640, 0.8, 6], [330, 590, 0.7, 4], [230, 700, 0.55, 8]].map(([x, y, k, v], i) => <path key={i} d={sm(cloud(x + t * v, y, k))} fill="#FFE9CC" opacity={0.85} />)}
    <Glow x={262} y={760} rx={330} f="hm-gold" /><circle cx={262} cy={760} r={36} fill="#FFFBE0" />
    <path d={bush(40, 900, 420, 130, 5, 24)} fill="#C98F78" /><path d={bush(420, 900, 380, 110, 8, 22)} fill="#C08474" />
    {/* houses across the street */}
    {[[60, 1.1, "#D98C6A", "#7A3E5A"], [205, 0.9, "#E8C08A", "#A4506A"], [410, 1.15, "#C9A0A0", "#6A4470"]].map(([x, k, c, rf], i) => <g key={i} transform={`translate(${x} 884) scale(${k})`} stroke={INK} strokeWidth={1.6} strokeLinejoin="round"><path d="M-46 0V-52H46V0Z" fill={c as string} /><path d="M18 -52H46V0H18Z" fill="#6A3A66" opacity={0.35} stroke="none" /><path d="M-56 -50L-14 -92H26L58 -50Z" fill={rf as string} /><path d="M26 -84V-104H36V-74" fill={rf as string} /><rect x={-34} y={-40} width={18} height={16} fill="#FFF0B0" /><rect x={20} y={-40} width={16} height={16} fill="#FFE08A" /><path d="M-6 0V-32H8V0Z" fill="#5C3446" /></g>)}
    <rect x={-500} y={880} width={1700} height={360} fill="url(#hh-grass)" /><path d="M-500 890H1200V914H-500Z" fill="#8A6A86" /><path d="M-500 900H1200" stroke="#FFE6A8" strokeWidth={2.4} strokeDasharray="26 20" />
    <Glow x={318} y={850} rx={420} ry={150} f="hm-gold" o={0.75} />
  </Plane>
  <Plane d={0.5}>
    <path d="M-500 940Q200 926 1200 942V1400H-500Z" fill="#7FA050" /><path d="M-500 1010Q200 980 1200 1012V1400H-500Z" fill="#5E8A4E" />
    <path d="M286 930L324 930Q338 1010 470 1300H60Q236 1040 286 930Z" fill="#F0C896" stroke={INK} strokeWidth={1.8} />{[960, 998, 1050, 1118, 1200].map((y, i) => <path key={y} d={`M${290 - (y - 930) * 0.6} ${y}Q${305} ${y + 5 + i * 2} ${322 + (y - 930) * 0.42} ${y}`} stroke="#A8745E" strokeWidth={1.6 + i * 0.5} fill="none" />)}
    <Tree x={128} y={985} k={1.25} c="#D99A3C" t={t} seed={4} /><Tree x={452} y={950} k={0.95} c="#C7A544" t={t} seed={14} />
    {/* picket fence and mailbox */}
    {Array.from({ length: 34 }, (_, i) => { const x = -60 + i * 20; return x > 272 && x < 338 ? null : <path key={i} d={`M${x} 968V930L${x + 6} 922L${x + 12} 930V968Z`} fill="#FFF1D8" stroke={INK} strokeWidth={1.3} />; })}<path d="M-60 942H272M338 942H640M-60 956H272M338 956H640" stroke="#E4B89A" strokeWidth={4} />
    <path d="M352 1000V946H358V1000Z" fill="#6A3A4C" stroke={INK} strokeWidth={1.4} /><path d="M340 948V930Q340 920 352 920H374V948Z" fill="#D9573F" stroke={INK} strokeWidth={1.8} /><path d="M374 922V908H382V914H377" fill="#FFD35C" stroke={INK} strokeWidth={1.2} />
    {[[90, 1100, 190, 90, 2], [-10, 1180, 220, 130, 6], [500, 1090, 200, 100, 9], [540, 1190, 220, 130, 12]].map(([x, y, w, hh, sd], i) => <g key={i}><path d={bush(x, y, w, hh, sd)} fill={i % 2 ? "#3E6E4C" : "#4F8050"} stroke={INK} strokeWidth={2} /><path d={bush(x + 12, y - 16, w * 0.7, hh * 0.6, sd + 3)} fill="#A9B850" opacity={0.6} />{Array.from({ length: 11 }, (_, j) => <circle key={j} cx={x + (rnd(sd + j) - 0.5) * w * 0.8} cy={y - rnd(sd + j * 3) * hh * 0.7} r={4 + rnd(j) * 3} fill={["#FF8FA0", "#FFE2EC", "#FFC94E"][j % 3]} stroke={INK} strokeWidth={0.9} />)}</g>)}
    {Array.from({ length: 7 }, (_, i) => { const T = 5 + rnd(i) * 3, k = ((t + rnd(i * 5) * T) % T) / T; return <path key={i} transform={`translate(${F1(60 + rnd(i * 3) * 380 + k * 90 + noise(t + i, i) * 14)} ${F1(700 + k * 420)}) rotate(${F1(t * 90 + i * 50)})`} d="M-7 0Q0 -6 7 0Q0 6 -7 0Z" fill={i % 2 ? "#E8883C" : "#F4C24E"} />; })}
    <Glow x={318} y={900} rx={380} ry={330} f="hm-gold" o={0.24} />
  </Plane>
</>;

const Photo: React.FC<{ i: number; w: number; h: number }> = React.memo(({ i, w, h: H }) => { // framed family pictures, cm
  const sk = ["#D9A27C", "#C48A64", "#E8B890"], sky = ["#A8D0E0", "#F2C49A", "#B9C98A", "#D8B4D0", "#F0D49A"][i % 5];
  const head = (x: number, y: number, r: number, c: string, hair: string, top: string, long = false) => <g key={x + "" + y}><path d={`M${x - r * 1.9} ${H / 2 - 2.4}Q${x - r * 1.9} ${y + r * 1.1} ${x} ${y + r * 1.1}T${x + r * 1.9} ${H / 2 - 2.4}Z`} fill={top} />{long ? <path d={`M${x - r * 1.25} ${y + r * 1.8}Q${x - r * 1.5} ${y - r * 1.4} ${x} ${y - r * 1.4}T${x + r * 1.25} ${y + r * 1.8}Z`} fill={hair} /> : null}<circle cx={x} cy={y} r={r} fill={c} /><path d={`M${x - r * 1.08} ${y}Q${x - r * 1.1} ${y - r * 1.4} ${x} ${y - r * 1.35}T${x + r * 1.08} ${y}Q${x + r * 0.2} ${y - r * 0.9} ${x - r * 1.08} ${y}Z`} fill={hair} /><path d={`M${x - r * 0.4} ${y + r * 0.35}Q${x} ${y + r * 0.8} ${x + r * 0.4} ${y + r * 0.35}`} stroke="#7A2C3E" strokeWidth={0.5} fill="none" /></g>;
  return <g strokeLinejoin="round"><rect x={-w / 2 + 1.2} y={-H / 2 + 1.8} width={w} height={H} fill="#3A1440" opacity={0.4} /><rect x={-w / 2} y={-H / 2} width={w} height={H} fill={["#8A4B34", "#D9A441", "#5A3446", "#B8704A"][i % 4]} stroke={INK} strokeWidth={0.8} /><rect x={-w / 2 + 1.7} y={-H / 2 + 1.7} width={w - 3.4} height={H - 3.4} fill="#FFF3DC" /><rect x={-w / 2 + 2.6} y={-H / 2 + 2.6} width={w - 5.2} height={H - 5.2} fill={sky} />
    {i === 0 ? <>{head(-w * 0.16, -1, 4, sk[1], "#4A3A48", "#7E2F4A")}{head(w * 0.17, 1.6, 3, sk[2], "#A4452E", "#8A6AD0", true)}</> : i === 1 ? head(0, 0, 4, sk[2], "#A4452E", "#F2A0B4", true) : i === 2 ? <>{head(-w * 0.2, 0, 3.4, sk[1], "#4A3A48", "#3E6A8A")}{head(w * 0.2, -0.6, 3.4, sk[0], "#7A3A2A", "#E0A04A", true)}{head(0, 4, 2.3, sk[2], "#A4452E", "#F2A0B4", true)}</> : i === 3 ? <><path d={`M${-w / 2 + 2.6} ${H * 0.1}Q0 ${-H * 0.05} ${w / 2 - 2.6} ${H * 0.12}V${H / 2 - 2.6}H${-w / 2 + 2.6}Z`} fill="#5E9A8A" />{head(0, 1, 2.8, sk[1], "#4A3A48", "#7E2F4A")}</> : head(0, 1, 3.6, sk[1], "#4A3A48", "#3A4A7A")}
    <path d={`M${-w / 2 + 2.6} ${H / 2 - 2.6}V${-H / 2 + 2.6}H${w * 0.12}Z`} fill="#fff" opacity={0.18} /></g>;
});

const HallShell = React.memo(() => {
  const nr = nearZ(HY, HXr), nl = nearZ(HY, HXl), top = 460, tri = (x: number, w: number) => [hw(x, 78), hw(x + w, 78), hw(x + w, 20), hw(x, 20)];
  return <g strokeLinejoin="round" strokeLinecap="round">
    <defs>
      <LG id="hh-wall" s={[[0, "#6E6494", 1], [0.45, "#7C8A9E", 1], [1, "#B79C8E", 1]]} /><LG id="hh-wallR" x2={1} y2={0.2} s={[[0, "#6A6C92", 1], [0.4, "#8E8C98", 1], [1, "#6E5684", 1]]} />
      <LG id="hh-floor" s={[[0, "#F2B06A", 1], [0.22, "#C07A4E", 1], [0.6, "#8A4A4A", 1], [1, "#4A2A4A", 1]]} /><LG id="hh-ceil" s={[[0, "#4A3A66", 1], [1, "#B08A8A", 1]]} />
      <LG id="hh-panel" s={[[0, "#EBD3BC", 1], [1, "#C79C9A", 1]]} />
    </defs>
    <path d={pl([[-1400, 1200], hw(HXl, 0), hw(HXr, 0), h(HXr, 0, nr), [2600, 2700], [-1400, 2700]])} fill="url(#hh-floor)" />
    {Array.from({ length: 34 }, (_, i) => { const x = HXl - 40 + i * 12, z0 = nearZ(HY, x), a = [h(x, 0, HZ), h(x + 12, 0, HZ), h(x + 12, 0, z0), h(x, 0, z0)]; return x > HXr ? null : <g key={i}><path d={pl(a)} fill={["#FFCE8A", "#7A3E46", "#D98C5A"][i % 3]} opacity={0.1 + rnd(i) * 0.16} /><path d={ln([a[0], a[3]])} stroke="#5A2C40" strokeWidth={2} opacity={0.65} />{[0.16, 0.4, 0.62, 0.84].map((k, j) => { const z = lerp(HZ, z0, clamp(k + (rnd(i * 5 + j) - 0.5) * 0.2)); return <path key={j} d={ln([h(x, 0, z), h(x + 12, 0, z)])} stroke="#5A2C40" strokeWidth={1.9} opacity={0.6} />; })}</g>; })}
    {/* back wall, taller over the stairwell */}
    <path fillRule="evenodd" d={pl([hw(HXl, HC), hw(SX - 4, HC), hw(SX - 4, top), hw(HXr, top), hw(HXr, 0), hw(HXl, 0)]) + pl(doorQ) + pl(trQ)} fill="url(#hh-wall)" />
    <path d={pl([hw(HXr, top), h(HXr, top, nr), h(HXr, 0, nr), hw(HXr, 0)])} fill="url(#hh-wallR)" />
    {/* wallpaper: small sprigs */}
    {Array.from({ length: 84 }, (_, i) => { const a = (i % 12) * 17 + 8 + (Math.floor(i / 12) % 2) * 8, y = 110 + Math.floor(i / 12) * 34; return <g key={i} transform={on(hr, a, y)} opacity={0.32}><path d="M0 5Q-1 0 0 -5M0 1Q-4 0 -4 -4Q0 -3 0 1M0 -1Q4 -2 4 -6Q0 -5 0 -1" stroke="#E9DCC8" strokeWidth={0.9} fill="none" /></g>; })}
    {Array.from({ length: 45 }, (_, i) => { const x = -186 + (i % 15) * 21 + (Math.floor(i / 15) % 2) * 10, y = 110 + Math.floor(i / 15) * 40; return (x > DOOR.x0 - 16 && x < DOOR.x1 + 16) || x > HXr - 6 ? null : <g key={i} transform={on(hw, x, y)} opacity={0.32}><path d="M0 5Q-1 0 0 -5M0 1Q-4 0 -4 -4Q0 -3 0 1M0 -1Q4 -2 4 -6Q0 -5 0 -1" stroke="#E9DCC8" strokeWidth={0.9} fill="none" /></g>; })}
    <path d={ln([hw(HXr, top), hw(HXr, 0)])} stroke={INK} strokeWidth={2.4} opacity={0.7} />
    {/* wainscot */}
    {[[HXl, DOOR.x0 - 9], [DOOR.x1 + 9, HXr]].map(([a, c], i) => <g key={i}><path d={pl([hw(a, 92), hw(c, 92), hw(c, 0), hw(a, 0)])} fill="url(#hh-panel)" stroke={INK} strokeWidth={2} /><path d={pl([hw(a, 96), hw(c, 96), hw(c, 90), hw(a, 90)])} fill="#F2DCC4" stroke={INK} strokeWidth={1.8} /><path d={pl([hw(a, 12), hw(c, 12), hw(c, 0), hw(a, 0)])} fill="#E2C0AE" stroke={INK} strokeWidth={1.8} /></g>)}
    {[-10, 8].map((x) => <path key={x} d={pl(tri(x, 15))} fill="#D8B4A8" stroke="#8A5A6A" strokeWidth={2} />)}
    {/* ceiling with cornice, stops at the stairwell */}
    <path d={pl([hw(HXl, HC), hw(SX - 4, HC), h(SX - 4, HC, nearZ(HY, SX - 4)), h(HXl, HC, nl), [-1400, -900]])} fill="url(#hh-ceil)" />
    {[430, 372, 316, 262, 210].map((z) => <path key={z} d={pl([h(HXl, HC, z), h(SX - 4, HC, z), h(SX - 4, HC, z - 10), h(HXl, HC, z - 10)])} fill="#5C4470" stroke={INK} strokeWidth={1.8} opacity={0.75} />)}
    <path d={pl([hw(HXl, HC), hw(SX - 4, HC), hw(SX - 4, HC - 9), hw(HXl, HC - 9)])} fill="#F2DCC4" stroke={INK} strokeWidth={2} />
    <path d={pl([h(SX - 4, HC + 12, HZ), h(SX - 4, HC + 12, nearZ(HY, SX)), h(SX - 4, HC, nearZ(HY, SX)), h(SX - 4, HC, HZ)])} fill="#D8B4A8" stroke={INK} strokeWidth={2.4} />
    {/* door casing and fanlight bars */}
    {(() => { const { x0, x1, y1 } = DOOR, bar = (a: number, y: number, c: number, y2: number, k: number) => <path key={k} d={pl([hw(a, y2), hw(c, y2), hw(c, y), hw(a, y)])} fill="#FFF0D8" stroke={INK} strokeWidth={2.2} />; return <g>
      <path d={pl([h(x1, y1, HZ), h(x1, y1, HZ + 12), h(x1, 0, HZ + 12), h(x1, 0, HZ)])} fill="#FFE2AE" stroke={INK} strokeWidth={1.6} />
      <path d={sm(trQ.slice(1, -1), false)} fill="none" stroke={INK} strokeWidth={24} /><path d={sm(trQ.slice(1, -1), false)} fill="none" stroke="#FFF0D8" strokeWidth={19} />
      {bar(x0 - 10, 0, x0, 226, 1)}{bar(x1, 0, x1 + 10, 226, 2)}{bar(x0 - 12, y1, x1 + 12, y1 + 11, 3)}
      {[0.25, 0.5, 0.75].map((k) => <path key={k} d={ln([hw(-80, 222), hw(lerp(x0, x1, k), 230 + Math.sin(k * Math.PI) * 20)])} stroke="#FFF0D8" strokeWidth={6} />)}
    </g>; })()}
    {/* open door leaf, swung in to the left */}
    {(() => { const m: Map2 = (a, y) => h(DOOR.x0 - a * 0.16, y, HZ - a * 0.98), Q = (a0: number, y0: number, a1: number, y1: number) => pl([m(a0, y1), m(a1, y1), m(a1, y0), m(a0, y0)]); return <g>
      <path d={Q(0, 1, 104, 211)} fill="#B8483E" stroke={INK} strokeWidth={3.4} /><path d={Q(0, 1, 26, 211)} fill="#FFB25E" opacity={0.4} />
      {[[14, 120, 48, 196], [58, 120, 92, 196], [14, 18, 48, 100], [58, 18, 92, 100]].map((q, i) => <g key={i}><path d={Q(q[0], q[1], q[2], q[3])} fill={i < 2 ? "#FFE0A0" : "#8E3040"} stroke={INK} strokeWidth={2.6} />{i < 2 ? <path d={ln([m(q[0], 158), m(q[2], 158)]) + ln([m((q[0] + q[2]) / 2, 120), m((q[0] + q[2]) / 2, 196)])} stroke="#B8483E" strokeWidth={5} /> : <path d={Q(q[0] + 5, q[1] + 6, q[2] - 5, q[3] - 6)} fill="#A83E42" />}</g>)}
      <circle cx={m(97, 106)[0]} cy={m(97, 106)[1]} r={10} fill="#F2B84B" stroke={INK} strokeWidth={2.6} />
    </g>; })()}
  </g>;
});

const Stairs = React.memo(() => <g strokeLinejoin="round" strokeLinecap="round">
  {Array.from({ length: STEPS }, (_, k) => STEPS - 1 - k).map((i) => { const z = SZ + i * SD, y = (i + 1) * SH; return <g key={i}>
    <Bx v={h} tone={ht} at={[SX, 0, z]} s={[HXr - SX, y - 3, SD + 0.4]} c="#EAD2BE" lw={i ? 1.6 : 2.4} />
    <Bx v={h} tone={ht} at={[SX - 2, y - 3, z - 2.5]} s={[HXr - SX + 2, 3, SD + 3]} c="#B06A42" lw={2} />
    <path d={pl([h(SX + 17, y - 3, z - 0.4), h(HXr - 15, y - 3, z - 0.4), h(HXr - 15, y - SH, z - 0.4), h(SX + 17, y - SH, z - 0.4)])} fill={i % 2 ? "#8E3448" : "#9C3C4C"} stroke="#4A1A38" strokeWidth={1.6} />
    <path d={pl([h(SX + 17, y + 0.3, z - 2.8), h(HXr - 15, y + 0.3, z - 2.8), h(HXr - 15, y + 0.3, z + SD), h(SX + 17, y + 0.3, z + SD)])} fill="#C4584E" stroke="#4A1A38" strokeWidth={1.4} />
    {[SX + 20, HXr - 18].map((x) => <path key={x} d={ln([h(x, y - 4, z - 0.6), h(x, y - SH, z - 0.6)])} stroke="#F2BE6A" strokeWidth={3} />)}
  </g>; })}
  {/* panel under the stairs with a little cupboard door */}
  <path d={pl([h(SX - 0.5, 88, SZ + 5.4 * SD), h(SX - 0.5, 88, SZ + 9 * SD), h(SX - 0.5, 8, SZ + 9 * SD), h(SX - 0.5, 8, SZ + 5.4 * SD)])} fill="#D8AE98" stroke="#7A4A5A" strokeWidth={2} /><path d={pl([h(SX - 0.5, 58, SZ + 3.6 * SD), h(SX - 0.5, 58, SZ + 5 * SD), h(SX - 0.5, 8, SZ + 5 * SD), h(SX - 0.5, 8, SZ + 1.6 * SD), h(SX - 0.5, 22, SZ + 1.6 * SD)])} fill="#D8AE98" stroke="#7A4A5A" strokeWidth={2} />
</g>);
const Rail = React.memo(() => { const X = SX + 1, H0 = 84, rail = (o: number) => ln([h(X, SH + H0 + o, SZ + 2), h(X, STEPS * SH + H0 + o, SZ + 2 + (STEPS - 1) * SD)]); return <g strokeLinejoin="round" strokeLinecap="round">
  {Array.from({ length: STEPS * 2 }, (_, j) => STEPS * 2 - 1 - j).map((j) => { const i = Math.floor(j / 2), z = SZ + i * SD + (j % 2) * 9 + 2, y = (i + 1) * SH, yt = SH + H0 + ((z - SZ - 2) / SD) * SH, a = h(X, y, z), c = h(X, yt, z), W0 = 1050 / z; return <g key={j}><path d={ln([a, c])} stroke={INK} strokeWidth={W0 * 3.2} /><path d={ln([a, c])} stroke="#FFF0DA" strokeWidth={W0 * 1.7} />{[0.24, 0.72].map((k) => <circle key={k} cx={lerp(a[0], c[0], k)} cy={lerp(a[1], c[1], k)} r={W0 * 1.9} fill="#E2BCA6" stroke={INK} strokeWidth={1.4} />)}</g>; })}
  <path d={rail(0)} stroke={INK} strokeWidth={24} fill="none" /><path d={rail(0)} stroke="#8A4630" strokeWidth={17} fill="none" /><path d={rail(1.1)} stroke="#F0A860" strokeWidth={4.5} fill="none" />
  <Bx v={h} tone={ht} at={[SX - 4, 0, SZ - 12]} s={[11, 108, 11]} c="#A85C3C" lw={3} /><Bx v={h} tone={ht} at={[SX - 6, 106, SZ - 14]} s={[15, 5, 15]} c="#C87A4A" lw={3} />
  {(() => { const [x, y] = h(SX + 1.5, 119, SZ - 6); return <g><circle cx={x} cy={y} r={36} fill="#A85C3C" stroke={INK} strokeWidth={3.4} /><path d={`M${x - 24} ${y - 14}A28 28 0 0 1 ${x - 2} ${y - 28}`} stroke="#FFD69A" strokeWidth={8} fill="none" /><path d={`M${x + 14} ${y - 33}A36 36 0 0 1 ${x - 4} ${y + 36}A44 44 0 0 0 ${x + 14} ${y - 33}Z`} fill="#5A2440" opacity={0.7} /></g>; })()}
</g>; });

const HallProps: React.FC<{ t: number }> = ({ t }) => {
  const hook = (x: number) => hw(x, 176), con = h(18, 78, 392), sway = (i: number) => noise(t * 0.5 + i, i + 30) * 0.8;
  return <g strokeLinejoin="round" strokeLinecap="round">
    {/* runner rug */}
    {[[0, "#4A2048"], [3, "#C25A4A"], [10, "#33507A"], [16, "#C25A4A"], [20, "#E8B66A"], [23, "#8E3448"]].map(([m, c], i) => { const k = m as number, X = (x: number, z: number) => h(x, 0.2, z); return <path key={i} d={pl([X(-122 + k, 456 - k), X(-16 - k, 456 - k), X(22 - k, 150 + k), X(-110 + k, 150 + k)])} fill={c as string} stroke={i === 1 ? INK : "none"} strokeWidth={2.4} />; })}
    {Array.from({ length: 6 }, (_, i) => { const z = 424 - i * 47, k = (456 - z) / 306, x = lerp(-69, -44, k), P = (a: number, c: number) => h(x + a, 0.3, z + c); return <g key={i}><path d={pl([P(0, 21), P(24, 0), P(0, -21), P(-24, 0)])} fill={i % 2 ? "#33507A" : "#E8B66A"} /><path d={pl([P(0, 13), P(15, 0), P(0, -13), P(-15, 0)])} fill={i % 2 ? "#F2CE8E" : "#8E3448"} /><path d={pl([P(0, 6), P(7, 0), P(0, -6), P(-7, 0)])} fill="#33507A" /></g>; })}
    {Array.from({ length: 30 }, (_, i) => { const a = h(lerp(-110, 22, i / 29), 0, 150), c = h(lerp(-111, 23, i / 29), 0, 144); return <path key={i} d={ln([a, c])} stroke="#F2D8A8" strokeWidth={5} />; })}
    {/* coat rail */}
    <path d={pl([hw(-17, 181), hw(30, 181), hw(30, 172), hw(-17, 172)])} fill="#8A4630" stroke={INK} strokeWidth={2} />
    {[[-10, "#D9A23C", "#8A5030"], [6, "#3E6A8A", "#233A66"], [21, "#B8504E", "#6E2A48"]].map(([x, c, d], i) => { const [X, Y] = hook(x as number); return <g key={i} transform={`translate(${F1(X)} ${F1(Y)}) rotate(${F1(sway(i))}) scale(2.75)`}><path d="M-3 0Q0 -5 3 0" stroke="#F2B84B" strokeWidth={1.6} fill="none" /><path d={i === 1 ? "M-4 1Q0 4 4 1Q10 6 11 18L10 62Q4 66 0 63Q-6 66 -10 61L-11 18Q-10 6 -4 1Z" : "M-4 1Q0 4 4 1Q9 5 10 16L12 46Q6 50 0 47Q-7 50 -12 45L-10 16Q-9 5 -4 1Z"} fill={c as string} stroke={INK} strokeWidth={0.9} /><path d={i === 1 ? "M2 4Q9 8 11 18L10 62Q6 64 3 63Q6 30 2 4Z" : "M3 4Q9 7 10 16L12 46Q8 48 4 47Q7 24 3 4Z"} fill={d as string} opacity={0.8} /><path d="M0 5Q-1 26 0 46M-6 14Q-8 26 -7 40" stroke={d as string} strokeWidth={1} fill="none" />{i === 2 ? <path d="M-5 2Q0 12 5 2L8 5Q9 20 5 30L2 29Q4 16 0 11Q-6 18 -5 34L-9 33Q-10 12 -5 2Z" fill="#E8E0F0" stroke={INK} strokeWidth={0.7} /> : null}</g>; })}
    {/* bench with shoes, umbrella stand */}
    <Bx v={h} tone={ht} at={[-14, 34, 448]} s={[44, 5, 26]} c="#A85C3C" /><Bx v={h} tone={ht} at={[-13, 0, 450]} s={[4, 34, 4]} c="#A85C3C" /><Bx v={h} tone={ht} at={[25, 0, 450]} s={[4, 34, 4]} c="#A85C3C" /><Bx v={h} tone={ht} at={[-10, 39, 450]} s={[36, 6, 22]} c="#5E8E92" />
    {[[-4, 452, "#F4EDE4", "#D9573F"], [10, 450, "#4A5AA0", "#fff"], [-4, 418, "#F2C84E", "#E08A2E"], [-1, 402, "#F2C84E", "#E08A2E"], [-152, 350, "#8A4630", "#E8B66A"]].map(([x, z, c, d], i) => { const p = h(x as number, 0, z as number), k = 1320 / (z as number); return <g key={i} transform={`translate(${F1(p[0])} ${F1(p[1])}) rotate(${i % 2 ? -5 : 8}) scale(${k.toFixed(2)})`}><path d={i > 1 && i < 4 ? "M-5 0V-24H4V-9Q12 -8 12 0Z" : "M-9 0Q-10 -8 -5 -10Q-2 -7 1 -8Q4 -3 10 -3Q13 -1 12 0Z"} fill={c as string} stroke={INK} strokeWidth={0.8} /><path d="M-9 0H12V1.8H-9Z" fill={d as string} stroke={INK} strokeWidth={0.6} /></g>; })}
    {/* console by the stairs: lamp, key bowl, letters */}
    <path d={pl([h(4, 0, 350), h(34, 0, 350), h(34, 0, 420), h(4, 0, 420)])} fill="#4A1A38" opacity={0.35} />
    {[[6, 352], [6, 414], [29, 352]].map(([x, z], i) => <Bx key={i} v={h} tone={ht} at={[x, 0, z]} s={[4, 72, 4]} c="#8A4630" />)}<Bx v={h} tone={ht} at={[5, 60, 351]} s={[28, 13, 68]} c="#A85C3C" /><Bx v={h} tone={ht} at={[3, 73, 348]} s={[32, 4, 74]} c="#C87A4A" />
    <g transform={`translate(${con[0]} ${con[1]}) scale(3.3)`}><path d="M-6 0H6Q5 -4 3 -6Q8 -14 3 -22H-3Q-8 -14 -3 -6Q-5 -4 -6 0Z" fill="#3E8E96" stroke={INK} strokeWidth={0.9} /><path d="M1 -22H3Q8 -14 3 -6Q5 -4 6 0H2Q4 -12 1 -22Z" fill="#1F4A6A" /><path d="M-3.6 -18Q-5.4 -13 -3.4 -8" stroke="#BDF0EA" strokeWidth={1.3} fill="none" /><path d="M-9 -46H9L15 -23H-15Z" fill="#FFE3A4" stroke={INK} strokeWidth={0.9} /><path d="M3 -46H9L15 -23H5Z" fill="#F0A35C" opacity={0.8} /></g>
    <Glow x={con[0]} y={con[1] - 110} rx={170} f="hm-warm" o={0.7} />
    {(() => { const p = h(16, 77, 358); return <g transform={`translate(${p[0]} ${p[1]}) scale(3.7)`}><path d="M-9 -7H9Q8 0 3 0H-3Q-8 0 -9 -7Z" fill="#D9573F" stroke={INK} strokeWidth={0.8} /><path d="M-3 -7Q-2 -11 1 -8L5 -10L4 -7" fill="none" stroke="#F2B84B" strokeWidth={1.5} /></g>; })()}
    {/* pendant lantern */}
    {(() => { const [X, Y] = h(-70, HC, 330), a = noise(t * 0.35, 77) * 1.6; return <g transform={`translate(${X} ${Y}) rotate(${F1(a)}) scale(3.6)`}><path d="M0 0V22" stroke={INK} strokeWidth={1.8} /><path d="M-4 0H4V3H-4Z" fill="#8A5A3C" stroke={INK} strokeWidth={0.7} /><path d="M-10 27L0 20L10 27Z" fill="#6A3A4C" stroke={INK} strokeWidth={0.9} /><path d="M-9 27H9L7 47H-7Z" fill="#FFE6A0" stroke={INK} strokeWidth={0.9} /><path d="M3 27H9L7 47H2.4Z" fill="#F0A35C" opacity={0.7} /><path d="M-3 27L-2.4 47M3 27L2.4 47" stroke={INK} strokeWidth={0.8} /><path d="M-8 47H8L5 50H-5Z" fill="#6A3A4C" stroke={INK} strokeWidth={0.8} /><ellipse cx={0} cy={37} rx={2} ry={4} fill="#fff" /></g>; })()}
    <Glow x={h(-70, 0, 330)[0]} y={490} rx={200} f="hm-warm" o={0.55} />
  </g>;
};

/** Front hall at golden hour: open door left of centre, stairs rising on the right. behind / children / front = SVG content on the actor plane (d = 1). */
export const Hall: React.FC<{ t: number; behind?: React.ReactNode; children?: React.ReactNode; front?: React.ReactNode }> = ({ t, behind, children, front }) => {
  const pulse = 0.93 + 0.07 * noise(t * 0.7, 6), leafSh = (a: number, y: number, i: number) => <g key={i} transform={`${on(hr, a, y)} rotate(${F1(-50 + i * 27 + noise(t * 0.5 + i, i) * 5)}) scale(${0.36 + rnd(i) * 0.18})`}><path d={LEAF} fill="#5A3A70" /></g>;
  return <>
    <Garden t={t} />
    <Plane d={0.78}>
      <HallShell />
      {/* sun on the right wall, with plant shadows */}
      {[[8, 60], [66, 104], [112, 150]].map(([a, c], i) => <path key={i} d={pl([hr(a, 262 - i * 12), hr(c, 250 - i * 12), hr(c + 8, 120 - i * 26), hr(a + 8, 130 - i * 24)])} fill="#FFB04E" opacity={0.68 * pulse} />)}
      <g opacity={0.42}>{[[30, 150], [44, 166], [56, 150], [70, 176], [84, 150], [40, 190], [96, 166], [122, 130], [128, 160]].map(([a, y], i) => leafSh(a, y, i))}</g>
      {[[26, 262, 38, 46, 0], [70, 232, 40, 48, 2], [116, 198, 40, 48, 3], [160, 158, 40, 46, 1], [30, 318, 34, 38, 4], [76, 290, 34, 42, 1], [122, 256, 36, 40, 0], [168, 214, 38, 42, 4], [40, 366, 34, 38, 3], [92, 346, 36, 40, 2], [146, 310, 38, 42, 1]].map(([a, y, w, hh, i], k) => <g key={k} transform={`${on(hr, a, y)} rotate(${(rnd(k) - 0.5) * 3})`}><Photo i={i} w={w} h={hh} /></g>)}
      {[[58, 276, 30, 38, 1], [90, 268, 24, 28, 3], [62, 322, 26, 30, 2], [92, 312, 26, 34, 0], [82, 360, 24, 32, 4], [104, 356, 14, 20, 1]].map(([x, y, w, hh, i], k) => <g key={k} transform={`${on(hw, x, y)} rotate(${(rnd(k + 20) - 0.5) * 4})`}><Photo i={i} w={w} h={hh} /></g>)}
      <Glow x={325} y={880} rx={560} ry={560} f="hm-gold" o={0.4 * pulse} />
    </Plane>
    <Plane d={0.88}>
      {/* long sun patch on the floor */}
      <defs><LG id="hh-patch" s={[[0, "#FFF2B0", 0.95], [0.4, "#FFCB6E", 0.55], [1, "#FF9A4E", 0]]} /><LG id="hh-shaft" x1={0.25} x2={0.75} s={[[0, "#FFF0B4", 0.6], [0.5, "#FFCB6E", 0.24], [1, "#FF9A4E", 0]]} /></defs>
      <Stairs />
      <HallProps t={t} />
      <path d={pl([h(-132, 0.4, 478), h(-28, 0.4, 478), h(96, 0.4, 150), h(-70, 0.4, 150)])} fill="url(#hh-patch)" opacity={0.75 * pulse} />
      <Rail />
      {[[0, 0.55], [0.6, 1]].map(([a, c], i) => <path key={i} d={pl([hw(lerp(DOOR.x0, DOOR.x1, a), 208), hw(lerp(DOOR.x0, DOOR.x1, c), 208), [640 + c * 520, 1720], [250 + a * 560, 1720]])} fill="url(#hh-shaft)" opacity={(0.5 + 0.1 * noise(t * 0.6 + i, i)) * pulse} />)}
      <Dust t={t} n={46} seed={3} c="#FFF4C8" box={[60, 520, 960, 1050]} r={2.8} />
    </Plane>
    <Plane>{behind}{children}{front}</Plane>
    <Plane d={1.35} blur={5}>
      <Plant x={1120} y={1990} k={3} t={t} c="#3E5A4C" seed={51} n={7} />
      <Glow x={300} y={900} rx={620} ry={760} f="hm-gold" o={0.2 * pulse} />
      <Dust t={t * 1.4} n={9} seed={40} c="#FFE9A8" box={[-100, 500, 1280, 1100]} r={9} />
    </Plane>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 78% 66% at 42% 48%, rgba(50,14,50,0) 50%, rgba(50,14,50,.55) 100%)" }} />
  </>;
};

// ============================================================ INSERTS
// One finger of light and three tones on every form; drawn pointing up, rotated into place.
const SKIN = { l: "#FFD9B8", m: "#EDB08C", s: "#A9647E", d: "#6E3A66" };
const Hand: React.FC<{ rim: string; curl: number }> = ({ rim, curl }) => { // back of a right hand, index tip at 0,0
  const c = curl * 6;
  return <g strokeLinejoin="round" strokeLinecap="round">
    {/* sleeve */}
    <path d="M-58 640C-86 760 -120 980 -132 1300H330C322 1040 290 800 252 640Q96 596 -58 640Z" fill="#26397A" stroke={INK} strokeWidth={9} />
    <path d="M150 622Q210 626 252 640C290 800 322 1040 330 1300H170C190 1040 186 800 150 622Z" fill="#141E4C" /><path d="M-50 676C-76 800 -104 1000 -114 1300H-84C-72 1000 -46 820 -20 690Z" fill={rim} opacity={0.55} />
    <path d="M30 720Q10 860 34 1010M108 730Q140 850 104 960M-30 800Q20 850 70 836M196 790Q150 850 190 930" stroke="#111A44" strokeWidth={7} fill="none" />
    {/* wrist and back of the hand */}
    <path d="M-34 640C-40 560 -62 520 -64 452C-66 392 -50 340 -42 292L70 268L214 330C250 392 246 470 232 530C226 570 228 600 232 640Z" fill={SKIN.m} stroke={INK} strokeWidth={8} />
    <path d="M150 318L214 330C250 392 246 470 232 530C226 570 228 600 232 640H150C172 540 184 420 150 318Z" fill={SKIN.s} />
    <path d="M-34 640C-40 560 -62 520 -64 452C-66 392 -50 340 -42 292L-8 288C-22 350 -30 400 -26 450C-22 520 -2 570 0 640Z" fill={SKIN.l} />
    <path d="M26 336Q20 400 34 470M100 350Q98 410 104 470M164 372Q160 420 158 470" stroke={SKIN.s} strokeWidth={5} fill="none" opacity={0.65} />
    {/* curled little, ring, middle finger: far one first */}
    {([[196, 330, 66, 20, 0.86], [136, 296, 76, 12, 0.96], [72, 270, 82, 5, 1]] as number[][]).map(([x, y, w, r, k], i) => <g key={i} transform={`translate(${x} ${y + c}) rotate(${r}) scale(${k})`}>
      <path d={`M${-w / 2} 46C${-w / 2 - 6} 0 ${-w / 2 - 2} -60 ${-w / 2 + 6} -92Q${-w / 2 + 12} -122 0 -124Q${w / 2 - 10} -122 ${w / 2 - 4} -92C${w / 2 + 4} -60 ${w / 2 + 6} 0 ${w / 2} 46Z`} fill={SKIN.m} stroke={INK} strokeWidth={8} />
      <path d={`M8 46C22 0 20 -70 0 -122Q${w / 2 - 10} -122 ${w / 2 - 4} -92C${w / 2 + 4} -60 ${w / 2 + 6} 0 ${w / 2} 46Z`} fill={SKIN.s} />
      <path d={`M${-w / 2 + 8} -84Q${-w / 2 + 16} -112 -4 -113Q-22 -98 -20 -70Z`} fill={SKIN.l} />
      <path d={`M${-w / 2 + 14} -72Q-2 -82 ${w / 2 - 18} -68M${-w / 2 + 14} 22Q-4 4 ${w / 2 - 14} 20`} stroke={SKIN.d} strokeWidth={5} fill="none" opacity={0.7} />
    </g>)}
    {/* index finger */}
    <path d={`M-52 330C-56 250 -44 190 -44 ${136 + c}C-44 90 -36 60 -32 26Q-28 -4 0 -5Q29 -4 32 26C36 70 40 100 42 ${140 + c}C44 200 56 250 48 330Z`} fill={SKIN.m} stroke={INK} strokeWidth={8} />
    <path d="M-46 332C-50 250 -40 190 -40 136C-40 90 -32 60 -28 26Q-24 0 -2 0Q-20 14 -18 60C-16 120 -24 190 -18 332Z" fill={SKIN.l} /><path d="M12 332C24 240 14 180 16 130C17 80 22 30 8 0Q26 2 28 26C32 70 36 100 38 140C40 200 52 250 45 332Z" fill={SKIN.s} />
    <path d="M-46 326H46L40 352H-44Z" fill={SKIN.m} />
    <path d="M-19 48C-21 20 -14 7 0 7S21 20 19 48Q0 60 -19 48Z" fill="#FFE9DC" stroke={SKIN.d} strokeWidth={4} /><path d="M-11 42C-12 22 -8 14 -1 13" stroke="#fff" strokeWidth={5} fill="none" />
    <path d={`M-26 ${132 + c}Q0 ${120 + c} 24 ${132 + c}M-24 ${148 + c}Q0 ${140 + c} 22 ${148 + c}M-22 ${262 + c}Q0 ${246 + c} 26 ${260 + c}M-20 ${280 + c}Q2 ${270 + c} 24 ${278 + c}`} stroke={SKIN.d} strokeWidth={5} fill="none" opacity={0.75} />
    {/* thumb, tucked along the side */}
    <path d={`M-40 560C-84 528 -112 470 -114 410C-116 360 -110 318 -88 ${282 + c}Q-70 ${262 + c} -52 ${276 + c}Q-34 ${292 + c} -44 330C-54 372 -36 410 -8 452Z`} fill={SKIN.m} /><path d={`M-40 560C-84 528 -112 470 -114 410C-116 360 -110 318 -88 ${282 + c}Q-70 ${262 + c} -52 ${276 + c}Q-34 ${292 + c} -44 330C-54 372 -36 410 -8 452`} fill="none" stroke={INK} strokeWidth={8} /><path d={`M-58 540C-92 506 -106 460 -107 410C-109 362 -102 324 -84 ${290 + c}Q-74 ${276 + c} -66 ${276 + c}Q-88 330 -84 390C-80 450 -62 490 -44 520Z`} fill={SKIN.l} /><path d={`M-88 ${330 + c}Q-92 ${298 + c} -76 ${284 + c}Q-60 ${290 + c} -62 ${326 + c}Q-74 ${338 + c} -88 ${330 + c}Z`} fill="#FFE9DC" stroke={SKIN.d} strokeWidth={3.6} />
    <path d="M-10 458Q-30 500 -26 552" stroke={SKIN.d} strokeWidth={6} fill="none" opacity={0.7} />
    <path d="M-28 20Q-27 -2 -6 -3M-41 200C-44 160 -38 110 -36 80M-112 430C-114 380 -108 330 -92 296M-62 470C-60 540 -38 580 -34 636" stroke={rim} strokeWidth={6} fill="none" opacity={0.95} />
    {/* ribbed cuff */}
    <path d="M-62 610Q94 560 250 608Q268 660 256 706Q96 658 -70 708Q-78 656 -62 610Z" fill="#30469A" stroke={INK} strokeWidth={9} /><path d="M176 590Q226 598 250 608Q268 660 256 706Q222 694 184 688Z" fill="#182358" />
    {Array.from({ length: 15 }, (_, i) => { const k = i / 14, x = -48 + k * 290, y = 604 - Math.sin(k * Math.PI) * 24; return <path key={i} d={`M${F1(x)} ${F1(y + 8)}Q${F1(x + 4)} ${F1(y + 40)} ${F1(x + 2)} ${F1(y + 84)}`} stroke="#141E4C" strokeWidth={5} fill="none" opacity={0.75} />; })}
    <path d="M-56 618Q90 572 170 588" stroke={rim} strokeWidth={6} fill="none" opacity={0.8} />
  </g>;
};
const Bokeh: React.FC<{ t: number; n: number; seed: number; cols: string[]; box: [number, number, number, number]; r: [number, number] }> = ({ t, n, seed, cols, box, r }) => <>{Array.from({ length: n }, (_, i) => { const R = lerp(r[0], r[1], rnd(seed + i * 5)), x = box[0] + rnd(seed + i) * box[2] + noise(t * 0.25 + i, i) * 18, y = box[1] + rnd(seed + i * 3) * box[3] + noise(t * 0.2 + i, i + 9) * 18, o = 0.16 + rnd(seed + i * 7) * 0.26; return <g key={i} opacity={o * (0.85 + 0.15 * noise(t + i, i))}><circle cx={F1(x)} cy={F1(y)} r={F1(R)} fill={cols[i % cols.length]} opacity={0.6} /><circle cx={F1(x)} cy={F1(y)} r={F1(R * 0.94)} fill="none" stroke={cols[i % cols.length]} strokeWidth={R * 0.1} /></g>; })}</>;
const usd = (n: number) => "$" + Math.round(n).toLocaleString("en-US");

/** Paying: from = first frame of the shot, press = the moment the finger lands. Works with any press >= from + 0.9 (ideal from + 1.6). */
export const PayInsert: React.FC<{ t: number; from: number; press: number }> = ({ t, from, press }) => {
  const u = t - from, p = t - press, down = p < 0 ? ease(p, -0.07, 0) : 1 - easeOut(p, 0.12, 0.3), paid = easeOut(p, 0.16, 0.42), donor = spring(t, Math.min(from + 0.45, press - 0.6), 0.45);
  const BXc = 540, BYc = 1235, reach = p < 0 ? ease(p, -0.75, -0.1) : 1 - ease(p, 0.35, 1.1), hover = p < -0.07 ? 26 * ease(p, -0.75, -0.3) + noise(t * 2, 5) * 4 : 0, back = p > 0.14 ? 34 * easeOut(p, 0.14, 0.34) : 0;
  const zoom = 1 + 0.045 * ease(u, 0, press - from) + 0.03 * easeOut(p, 0, 0.12) - 0.03 * easeOut(p, 0.12, 0.6), shake = p > 0 && p < 0.35 ? Math.sin(p * 70) * 7 * (1 - p / 0.35) : 0;
  const tilt = noise(t * 0.35, 8) * 1.2, ck = ease(p, 0.27, 0.58), sweep = ((t * 0.32) % 1.6) - 0.3;
  const row = (y: number, a: string, v: string, d: number) => { const k = easeOut(u, d, d + 0.35); return <g opacity={k} transform={`translate(${F1((1 - k) * 60)} 0)`}><text x={110} y={y} fontSize={40} fontWeight={700} fill="#6B7A9C" letterSpacing={1}>{a}</text><text x={970} y={y} textAnchor="end" fontSize={54} fontWeight={900} fill="#1B2550">{v}</text></g>; };
  return <AbsoluteFill style={{ background: "#0B0A2A", overflow: "hidden" }}>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute" }}>
      <Defs /><defs><LG id="hp-room" s={[[0, "#241B5C", 1], [0.4, "#1A1448", 1], [1, "#0B0826", 1]]} /></defs>
      <rect width={1080} height={1920} fill="url(#hp-room)" /><Glow x={980} y={160} rx={620} ry={420} f="hm-warm" o={0.75} /><Glow x={120} y={120} rx={560} ry={380} f="hm-violet" o={0.8} />
      <Bokeh t={t} n={26} seed={2} cols={["#FFC46A", "#B98CFF", "#7CC8FF", "#FF8FB0"]} box={[-40, -20, 1160, 330]} r={[16, 62]} />
    </svg>
    <AbsoluteFill style={{ perspective: 2200, perspectiveOrigin: "50% 45%", transform: `scale(${zoom}) translate(${shake}px, ${shake * 0.5}px)` }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} overflow="visible" style={{ position: "absolute", overflow: "visible", transformOrigin: `${BXc}px ${BYc}px`, transform: `rotateY(${-6 + tilt}deg) rotateX(5deg)` }}>
        <defs>
          <LG id="hp-scr" s={[[0, "#FFFFFF", 1], [0.6, "#EEF4FF", 1], [1, "#D9E6FF", 1]]} /><LG id="hp-head" x2={1} y2={0} s={[[0, "#0E8C94", 1], [1, "#1D5FB8", 1]]} /><LG id="hp-btn" s={[[0, "#3FE09A", 1], [0.55, "#18B878", 1], [1, "#0C8A66", 1]]} /><LG id="hp-ok" s={[[0, "#22C98A", 1], [1, "#0B7F74", 1]]} /><LG id="hp-key" s={[[0, "#5A62B4", 1], [1, "#2A2C6C", 1]]} /><LG id="hp-deck" s={[[0, "#8990D8", 1], [0.25, "#5A5FA8", 1], [1, "#22204E", 1]]} />
          <clipPath id="hp-clip"><rect x={24} y={316} width={1032} height={1040} rx={14} /></clipPath>
        </defs>
        {/* lid and screen */}
        <rect x={-26} y={250} width={1132} height={1180} rx={46} fill="#0D0C28" stroke={INK} strokeWidth={8} /><path d="M-18 300Q-18 258 24 258H1060Q1098 260 1098 300" stroke="#9FA8FF" strokeWidth={5} fill="none" opacity={0.8} /><circle cx={540} cy={284} r={9} fill="#2B2F6E" /><circle cx={537} cy={281} r={3} fill="#9FD0FF" />
        <g clipPath="url(#hp-clip)" fontFamily={FONT}>
          <rect x={24} y={316} width={1032} height={1040} fill="url(#hp-scr)" />
          <rect x={24} y={316} width={1032} height={150} fill="url(#hp-head)" /><path d="M24 466H1056" stroke="#0A3E6E" strokeWidth={5} /><path d="M700 316L1056 316V466H600Z" fill="#fff" opacity={0.09} />
          <rect x={74} y={350} width={82} height={82} rx={20} fill="#fff" /><path d="M105 364H125V381H142V401H125V418H105V401H88V381H105Z" fill="#E5484D" /><text x={184} y={410} fontSize={62} fontWeight={900} fill="#fff" letterSpacing={1}>CITY HOSPITAL</text>
          <path d="M916 384V372A19 19 0 0 1 954 372V384" fill="none" stroke="#DDF5FF" strokeWidth={8} /><rect x={906} y={384} width={58} height={42} rx={8} fill="#DDF5FF" />
          {row(556, "PATIENT", "MR. HALE", 0.08)}
          <path d="M100 590H980" stroke="#C9D6EE" strokeWidth={4} />
          <text x={110} y={652} fontSize={56} fontWeight={900} fill="#5B2FD0" letterSpacing={0}>PAYMENT 1 OF 2</text>
          <rect x={84} y={676} width={912} height={236} rx={34} fill="#E2ECFF" stroke="#A9C0EE" strokeWidth={5} /><rect x={84} y={676} width={912} height={60} rx={30} fill="#fff" opacity={0.5} />
          <text x={540} y={860} textAnchor="middle" fontSize={184} fontWeight={900} fill="#141C48" letterSpacing={-7} transform={`translate(540 800) scale(${(0.9 + 0.1 * spring(t, from + 0.1, 0.5)).toFixed(3)}) translate(-540 -800)`}>{usd(200000 * easeOut(u, 0.02, 0.5))}</text>
          {/* donor */}
          <text x={110} y={1016} fontSize={40} fontWeight={700} fill="#6B7A9C" letterSpacing={1}>DONOR</text><text x={290} y={1022} fontSize={62} fontWeight={900} fill={mix("#9AA6C4", "#5B2FD0", donor)}>ANONYMOUS</text>
          <rect x={818} y={958} width={156} height={84} rx={42} fill={mix("#B9C4DC", "#7A3FF2", donor)} stroke="#1B2550" strokeWidth={5} /><circle cx={860 + 72 * donor} cy={1000} r={33} fill="#fff" stroke="#1B2550" strokeWidth={4} /><path d={`M${F1(844 + 72 * donor)} 1002l11 11l20 -24`} stroke="#7A3FF2" strokeWidth={8} fill="none" opacity={clamp(donor)} strokeLinecap="round" />
          <path d="M100 1082H980" stroke="#C9D6EE" strokeWidth={4} />
          {/* button */}
          <g transform={`translate(${BXc} ${BYc}) scale(${(1 - 0.045 * down + (p < -0.75 ? 0.012 * Math.sin(t * 5) : 0)).toFixed(3)})`}>
            <rect x={-440} y={-88} width={880} height={200} rx={60} fill="#0A5E4C" /><g transform={`translate(0 ${F1(22 * down)})`}><rect x={-440} y={-104} width={880} height={192} rx={60} fill="url(#hp-btn)" stroke={INK} strokeWidth={7} /><path d="M-392 -78Q-380 -90 -350 -90H350" stroke="#D2FFE6" strokeWidth={11} strokeLinecap="round" fill="none" opacity={0.8} />
              <text y={42} textAnchor="middle" fontSize={142} fontWeight={900} fill="#fff" stroke="#0A5E4C" strokeWidth={10} paintOrder="stroke" letterSpacing={6}>PAY</text></g>
          </g>
          {p > 0 ? <g>{[0, 0.1, 0.2].map((d) => { const k = easeOut(p, d, d + 0.6); return <circle key={d} cx={BXc} cy={BYc} r={40 + k * 760} fill="none" stroke="#9BFFD6" strokeWidth={34 * (1 - k)} opacity={(1 - k) * 0.8} />; })}</g> : null}
          {/* paid screen wipes out from the button */}
          {paid > 0 ? <g><circle cx={BXc} cy={BYc} r={paid * 1250} fill="url(#hp-ok)" /><g opacity={ease(p, 0.26, 0.42)}>
            <circle cx={540} cy={560} r={132 * spring(t, press + 0.24, 0.5)} fill="#fff" stroke={INK} strokeWidth={6} /><path d="M474 562L522 612L612 506" fill="none" stroke="#12A874" strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ck} opacity={ck > 0.02 ? 1 : 0} />
            <g transform={`translate(540 850) scale(${(0.7 + 0.3 * spring(t, press + 0.3, 0.5)).toFixed(3)})`}><text y={0} textAnchor="middle" fontSize={150} fontWeight={900} fill="#fff" letterSpacing={14}>PAID</text><text y={208} textAnchor="middle" fontSize={186} fontWeight={900} fill="#FFF2A8" stroke="#07514C" strokeWidth={16} paintOrder="stroke" letterSpacing={-7}>$200,000</text><text y={318} textAnchor="middle" fontSize={66} fontWeight={900} fill="#D8FFF0" letterSpacing={1}>PAYMENT 1 OF 2</text></g>
            <g opacity={ease(p, 0.6, 0.85)}><rect x={190} y={1194} width={700} height={92} rx={46} fill="#07514C" opacity={0.65} /><text x={540} y={1259} textAnchor="middle" fontSize={54} fontWeight={800} fill="#D8FFF0">DONOR: ANONYMOUS</text></g>
          </g></g> : null}
          <path d={`M${F1(sweep * 1400)} 316h170l-420 1040h-170Z`} fill="#fff" opacity={0.13} /><path d="M24 316H330L24 900Z" fill="#fff" opacity={0.1} />
          {p > 0 && p < 0.4 ? <Glow x={BXc} y={BYc} rx={900 * easeOut(p, 0, 0.18)} f="hm-white" o={1 - easeOut(p, 0.08, 0.4)} /> : null}
        </g>
        {/* hinge and keyboard deck */}
        <path d="M60 1430H1020L1010 1472H70Z" fill="#15143A" stroke={INK} strokeWidth={6} />
        <path d="M10 1470H1070L1290 2300H-210Z" fill="url(#hp-deck)" stroke={INK} strokeWidth={8} /><path d="M10 1473H1070" stroke={paid > 0.5 ? "#9BFFD6" : "#CFE4FF"} strokeWidth={8} opacity={0.9} />
        {Array.from({ length: 5 }, (_, r) => { const y0 = 1500 + r * 92 + r * r * 4, h0 = 74 + r * 5, L = 34 - (y0 - 1470) * 0.24, R = 1046 + (y0 - 1470) * 0.24, n = 11, w = (R - L) / n; return Array.from({ length: n }, (_, c) => { const x = L + c * w + (r % 2 ? w * 0.16 : 0), lit = 0.35 + 0.3 * noise(t * 0.8 + c * 0.4 + r, 6); return <g key={`${r}-${c}`}><path d={`M${F1(x + 4)} ${y0 + 9}H${F1(x + w - 6)}L${F1(x + w - 4)} ${y0 + h0}H${F1(x + 2)}Z`} fill={["#B14DFF", "#6A7BFF", "#4FC3FF"][(c + r) % 3]} opacity={lit} /><rect x={F1(x + 7)} y={y0} width={F1(w - 15)} height={h0 - 8} rx={12} fill="url(#hp-key)" stroke={INK} strokeWidth={4} /><path d={`M${F1(x + 18)} ${y0 + 8}H${F1(x + w - 22)}`} stroke={paid > 0.5 ? "#9BFFD6" : "#CFE0FF"} strokeWidth={5} strokeLinecap="round" opacity={0.75 - r * 0.12} /></g>; }); })}
      </svg>
    </AbsoluteFill>
    {/* screen light spilling into the room */}
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute" }}>
      <Glow x={540} y={1420} rx={760} ry={330} f={paid > 0.5 ? "hm-white" : "hm-cyan"} o={paid > 0.5 ? 0.16 : 0.34} />
      <g transform={`translate(${F1(lerp(1150, 560, reach) + back)} ${F1(lerp(2130, 1262, reach) + hover * 1.1 + back * 1.3 + 14 * down + shake)}) rotate(${F1(-27 - 9 * (1 - reach) + 2.4 * down + noise(t * 0.8, 12) * 0.8)}) scale(${(1.02 - 0.03 * down).toFixed(3)})`}>
        <g transform="translate(-26 30)" opacity={0.3 * reach}><path d="M-40 340C-46 200 -40 60 -30 30Q0 -10 30 30L60 260L240 330L250 700H-60Z" fill="#0B0A2A" /></g>
        <Hand rim={paid > 0.4 ? "#A6FFDC" : "#D9F0FF"} curl={down} />
      </g>
      {p > 0 && p < 0.5 ? Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2 + rnd(i), k = easeOut(p, 0, 0.5), R = 60 + k * (240 + rnd(i * 3) * 260), x = BXc + Math.cos(a) * R, y = BYc + Math.sin(a) * R * 0.7; return <path key={i} d={`M${F1(x)} ${F1(y)}L${F1(x + Math.cos(a) * 60 * (1 - k))} ${F1(y + Math.sin(a) * 44 * (1 - k))}`} stroke={i % 2 ? "#FFF2A8" : "#fff"} strokeWidth={13 * (1 - k) + 1} strokeLinecap="round" />; }) : null}
      {p > 0.3 ? <g opacity={ease(p, 0.3, 0.5) * (1 - ease(p, 2.2, 3))}><Sparkles t={t} n={12} seed={60} c="#FFF6C8" /></g> : null}
      <Bokeh t={t} n={8} seed={70} cols={["#FFC46A", "#B98CFF"]} box={[-40, 1500, 1160, 460]} r={[40, 110]} />
    </svg>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 70% at 50% 48%, rgba(8,5,30,0) 55%, rgba(8,5,30,.7) 100%)" }} />
  </AbsoluteFill>;
};

/** The hospital calls (from .. from + notice), then the notice card drops in. notice = seconds after `from` (default 1.7). */
export const BillInsert: React.FC<{ t: number; from: number; notice?: number }> = ({ t, from, notice = 1.7 }) => {
  const u = t - from, n = u - notice, card = spring(u, notice, 0.5), ring = n < 0 ? 1 : 0, buzz = ring * Math.max(0, Math.sin(u * 5.2)) * Math.sin(t * 95) * 5, rise = easeOut(u, 0, 0.55), hit = n > 0 && n < 0.4 ? Math.sin(n * 60) * 10 * (1 - n / 0.4) : 0, fl = lightning(t);
  const PX = 176, PY = 330, PW = 728, PH = 1330, glow = n > 0 ? "hm-warm" : "hm-cyan", rim = n > 0 ? "#FFB0A0" : "#BFE6FF";
  const tip = (x: number, y: number, w: number, L: number, r: number, i: number) => <g key={i} transform={`translate(${x} ${F1(y + noise(t * 0.9 + i, i) * 2.5)}) rotate(${F1(r + noise(t * 0.7 + i * 2, i + 4) * 1)})`}>
    <path d={`M${L - 34} ${-w / 2 - 5}C${L * 0.5} ${-w / 2 - 12} ${L * 0.3} ${-w / 2} 14 ${-w / 2 + 4}Q-26 ${-w / 2 + 10} -28 2Q-26 ${w / 2 - 6} 16 ${w / 2 - 2}C${L * 0.4} ${w / 2 + 4} ${L * 0.6} ${w / 2 + 6} ${L - 34} ${w / 2 + 4}Q${L + 2} ${w / 2 - 6} ${L} 0Q${L} ${-w / 2 + 2} ${L - 34} ${-w / 2 - 5}Z`} fill={SKIN.m} stroke={INK} strokeWidth={8} />
    <path d={`M${L - 4} 0C${L * 0.6} 18 30 14 -22 14Q-18 ${w / 2 - 7} 16 ${w / 2 - 5}C${L * 0.4} ${w / 2} ${L * 0.6} ${w / 2 + 2} ${L - 36} ${w / 2}Q${L - 4} ${w / 2 - 8} ${L - 4} 0Z`} fill={SKIN.s} /><path d={`M${L - 40} ${-w / 2}Q${L - 8} ${-w / 2 + 6} ${L - 5} 6L${L - 30} 12Q${L - 22} ${-w / 2 + 20} ${L - 40} ${-w / 2}Z`} fill={SKIN.s} opacity={0.75} /><path d={`M12 ${-w / 2 + 9}Q-20 ${-w / 2 + 14} -22 2Q-12 -8 16 ${-w / 2 + 24}Q50 ${-w / 2 + 14} 70 ${-w / 2 + 8}Z`} fill={SKIN.l} />
    <path d={`M${L * 0.56} ${-w / 2 + 8}Q${L * 0.5} 0 ${L * 0.56} ${w / 2 - 14}`} stroke={SKIN.d} strokeWidth={5} fill="none" opacity={0.7} /><path d={`M-23 6Q-24 ${-w / 2 + 14} 14 ${-w / 2 + 9}`} stroke={rim} strokeWidth={6} fill="none" /></g>;
  return <AbsoluteFill style={{ background: "#0E0D30", overflow: "hidden" }}>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute" }}>
      <Defs /><defs><LG id="hc-bg" s={[[0, "#222566", 1], [0.5, "#2C2878", 1], [1, "#120E38", 1]]} /><LG id="hc-scr" s={[[0, "#16356E", 1], [0.5, "#0F5C78", 1], [1, "#0A2246", 1]]} /><LG id="hc-red" s={[[0, "#FF5A5F", 1], [1, "#C2203E", 1]]} /><LG id="hc-body" x2={1} y2={0.3} s={[[0, "#8790DC", 1], [0.2, "#2A2A5C", 1], [0.8, "#1A183E", 1], [1, "#6A62B0", 1]]} /><LG id="hc-slv" x2={1} y2={0} s={[[0, "#5068C8", 1], [0.25, "#2B3F88", 1], [1, "#111A44", 1]]} />
        <clipPath id="hc-clip"><rect x={PX + 24} y={PY + 24} width={PW - 48} height={PH - 48} rx={62} /></clipPath></defs>
      {/* wet window behind, out of focus */}
      <rect width={1080} height={1920} fill="url(#hc-bg)" />{fl > 0.02 ? <rect width={1080} height={1920} fill="#C9D8FF" opacity={fl * 0.5} /> : null}
      <Glow x={900} y={620} rx={560} f="hm-violet" /><Glow x={120} y={1000} rx={520} f="hm-cyan" o={0.6} /><Glow x={980} y={1500} rx={440} f="hm-warm" o={0.7} />
      <Bokeh t={t} n={40} seed={12} cols={["#FFC46A", "#7CC8FF", "#B98CFF", "#FF8FA8"]} box={[-60, 60, 1200, 1500]} r={[20, 74]} />
      <path d="M700 -20L690 1940H738L744 -20Z" fill="#120E38" opacity={0.6} /><path d="M-20 560H1100V604H-20Z" fill="#120E38" opacity={0.6} />
      {Array.from({ length: 34 }, (_, i) => { const T = 1.6 + rnd(i) * 3, k = ((t + rnd(i * 3) * T) % T) / T, x = rnd(i * 7) * 1080 + noise(k * 6, i) * 12, y = -100 + Math.pow(k, 1.5) * 2100, L = 60 + rnd(i * 5) * 190; return <g key={i} opacity={0.75}><path d={`M${F1(x)} ${F1(y - L)}Q${F1(x + 8)} ${F1(y - L / 2)} ${F1(x)} ${F1(y)}`} stroke="#B9D4FF" strokeWidth={5} opacity={0.3} fill="none" strokeLinecap="round" /><ellipse cx={F1(x)} cy={F1(y)} rx={8} ry={12} fill="#9DBBF6" opacity={0.7} /><circle cx={F1(x - 2)} cy={F1(y - 4)} r={3} fill="#fff" /></g>; })}
      {Array.from({ length: 70 }, (_, i) => { const x = rnd(i * 2.1) * 1080, y = rnd(i * 4.7) * 1900, r = 3 + rnd(i * 6) * 8; return <g key={i}><circle cx={x} cy={y} r={r} fill="#0E0D30" opacity={0.35} /><path d={`M${F1(x - r * 0.7)} ${F1(y + r * 0.4)}Q${F1(x)} ${F1(y + r * 1.2)} ${F1(x + r * 0.7)} ${F1(y + r * 0.3)}`} stroke="#CFE0FF" strokeWidth={2} fill="none" opacity={0.7} /><circle cx={x - r * 0.3} cy={y - r * 0.35} r={r * 0.24} fill="#fff" /></g>; })}
    </svg>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute" }}>
      <g transform={`translate(${F1(buzz + hit)} ${F1((1 - rise) * 900 + noise(t * 0.6, 3) * 7)}) rotate(${F1(-3.5 + noise(t * 0.45, 9) * 0.9 + (1 - rise) * 12 + buzz * 0.08)} 540 1300)`} strokeLinejoin="round" strokeLinecap="round">
        <Glow x={540} y={940} rx={760} ry={980} f={glow} o={0.5} />
        {/* sleeve, palm and the fingers' roots behind the phone */}
        <path d="M150 1650C170 1800 200 1900 190 2300H800C810 2000 850 1800 900 1640Z" fill={SKIN.s} stroke={INK} strokeWidth={9} />
        <path d="M108 1240C70 1330 60 1470 110 1590C150 1690 260 1760 420 1770L820 1740C940 1690 1000 1560 990 1420L968 860L880 830V1660H200Z" fill={SKIN.m} stroke={INK} strokeWidth={9} /><path d="M420 1770L820 1740C940 1690 1000 1560 990 1420L970 1000L905 1000V1640L380 1690Z" fill={SKIN.s} />
        <path d="M96 1830Q500 1720 920 1822L1010 2400H20Z" fill="url(#hc-slv)" stroke={INK} strokeWidth={9} /><path d="M92 1806Q500 1690 924 1796Q946 1856 932 1912Q500 1806 84 1922Q74 1860 92 1806Z" fill="#3B52AE" stroke={INK} strokeWidth={9} />{Array.from({ length: 24 }, (_, i) => <path key={i} d={`M${116 + i * 34.4} ${F1(1806 - Math.sin((i / 23) * Math.PI) * 56)}q5 50 0 94`} stroke="#182358" strokeWidth={6} fill="none" opacity={0.8} />)}
        {/* phone */}
        <rect x={PX + 14} y={PY + 16} width={PW} height={PH} rx={92} fill="#070518" opacity={0.55} /><rect x={PX} y={PY} width={PW} height={PH} rx={90} fill="url(#hc-body)" stroke={INK} strokeWidth={9} /><rect x={PX + 13} y={PY + 13} width={PW - 26} height={PH - 26} rx={76} fill="#070518" /><path d={`M${PX + 7} ${PY + 420}V${PY + 92}Q${PX + 9} ${PY + 8} ${PX + 92} ${PY + 7}H${PX + 430}`} stroke="#D9DEFF" strokeWidth={6} fill="none" opacity={0.85} />
        <rect x={PX + PW + 1} y={PY + 230} width={10} height={120} rx={4} fill="#4A4688" stroke={INK} strokeWidth={4} />
        <g clipPath="url(#hc-clip)" fontFamily={FONT}>
          <rect x={PX} y={PY} width={PW} height={PH} fill="url(#hc-scr)" /><Glow x={540} y={760} rx={520} f="hm-cyan" o={0.7} />
          <g opacity={1 - 0.75 * clamp(card)} transform={`translate(0 ${F1(-26 * clamp(card))})`}>
            <text x={540} y={480} textAnchor="middle" fontSize={42} fontWeight={700} fill="#BFE6FF" letterSpacing={3}>INCOMING CALL</text>
            {[0, 0.33, 0.66].map((d) => { const k = (u * 0.8 + d) % 1; return <circle key={d} cx={540} cy={680} r={118 + k * 190} fill="none" stroke="#8FE6FF" strokeWidth={10 * (1 - k)} opacity={(1 - k) * 0.8} />; })}
            <g transform={`rotate(${F1(ring * Math.sin(u * 26) * 5 * Math.max(0, Math.sin(u * 5.2)))} 540 680)`}><circle cx={540} cy={680} r={120} fill="#F4F9FF" stroke={INK} strokeWidth={7} /><path d="M540 560A120 120 0 0 1 540 800A150 150 0 0 0 540 560Z" fill="#B4CDEE" /><path d="M514 606H566V654H614V706H566V754H514V706H466V654H514Z" fill="url(#hc-red)" stroke={INK} strokeWidth={6} /></g>
            <text x={540} y={934} textAnchor="middle" fontSize={112} fontWeight={900} fill="#fff" letterSpacing={2}>CITY</text><text x={540} y={1050} textAnchor="middle" fontSize={106} fontWeight={900} fill="#fff" letterSpacing={-1}>HOSPITAL</text>
            {[[356, "#E5384F", 135], [724, "#1FC27A", 0]].map(([x, c, r], i) => { const k = i ? 1 + 0.07 * Math.max(0, Math.sin(u * 5.2 + 0.6)) : 1; return <g key={i} transform={`translate(${x} 1300) scale(${k.toFixed(3)})`}><circle r={92} fill="#06142E" opacity={0.5} cy={10} /><circle r={90} fill={c as string} stroke={INK} strokeWidth={7} /><path d="M-52 -46A72 72 0 0 1 10 -72" stroke="#fff" strokeWidth={10} opacity={0.55} fill="none" /><g transform={`rotate(${(r as number) + (i ? ring * Math.sin(u * 30) * 8 : 0)}) scale(1.15)`}><path d="M-34 -26Q-28 -38 -16 -34L-4 -16Q-4 -8 -12 -2Q-4 14 12 20Q18 12 26 14L38 26Q42 36 30 40Q-6 44 -26 14Q-38 -8 -34 -26Z" fill="#fff" /></g></g>; })}
          </g>
          {/* notice */}
          {n > 0 ? <g transform={`translate(0 ${F1((1 - card) * -760)})`}>
            <rect x={PX + 46} y={512} width={PW - 92} height={786} rx={52} fill="#06142E" opacity={0.6} /><rect x={PX + 42} y={494} width={PW - 84} height={786} rx={52} fill="#FFF6F0" stroke={INK} strokeWidth={8} />
            <path d={`M${PX + 42} 640V546Q${PX + 42} 494 ${PX + 94} 494H${PX + PW - 94}Q${PX + PW - 42} 494 ${PX + PW - 42} 546V640Z`} fill="url(#hc-red)" stroke={INK} strokeWidth={8} /><path d={`M${PX + 88} 516H${PX + 440}`} stroke="#FFC9C4" strokeWidth={8} />
            <g transform={`translate(${PX + 106} 574) scale(0.86) rotate(${F1(Math.sin(n * 16) * 12 * Math.exp(-n * 1.6))})`}><path d="M0 -42L44 36H-44Z" fill="#FFE08A" stroke={INK} strokeWidth={7} /><path d="M0 -14V10" stroke={INK} strokeWidth={10} /><circle cy={24} r={5.5} fill={INK} /></g>
            <text x={PX + 154} y={595} fontSize={64} fontWeight={900} fill="#fff" letterSpacing={-1}>PAYMENT 2 OF 2</text>
            <text x={540} y={810} textAnchor="middle" fontSize={140} fontWeight={900} fill="#B3163A" letterSpacing={-6} transform={`translate(540 760) scale(${(1 + 0.1 * Math.exp(-n * 5) + 0.01 * Math.sin(t * 6)).toFixed(3)}) translate(-540 -760)`}>$100,000</text>
            <rect x={PX + 82} y={868} width={PW - 164} height={134} rx={36} fill="#2A1840" stroke={INK} strokeWidth={6} /><text x={540} y={964} textAnchor="middle" fontSize={84} fontWeight={900} fill="#FFE08A">DUE FRIDAY</text>
            {/* what happens otherwise: lands a beat later, starts clear of the thumb */}
            {(() => { const k = spring(n, 0.3, 0.45); return k > 0 ? <g transform={`translate(556 1138) scale(${(0.8 + 0.2 * k).toFixed(3)})`} opacity={clamp(k * 2)} fontSize={68} fontWeight={900} fill="#D4142E" textAnchor="middle" letterSpacing={-1}><text y={-14}>OR TREATMENT</text><text y={76} fontSize={98}>STOPS</text></g> : null; })()}
          </g> : null}
          <path d={`M${PX} ${PY}H${PX + 360}L${PX} ${PY + 860}Z`} fill="#fff" opacity={0.08} /><path d={`M${PX + 470} ${PY}h70L${PX + 40} ${PY + PH}h-70Z`} fill="#fff" opacity={0.05} /><rect x={452} y={PY + 44} width={176} height={42} rx={21} fill="#05040F" />
        </g>
        {/* fingertips over the right edge, thumb along the left */}
        {tip(906, 846, 96, 130, -4, 0)}{tip(894, 962, 104, 150, 0, 1)}{tip(898, 1082, 102, 146, 4, 2)}{tip(912, 1194, 88, 124, 9, 3)}
        <g transform="translate(-20 74)">
        <path d="M70 1500C52 1400 70 1290 104 1200C128 1130 140 1070 160 1010Q178 958 222 968Q268 984 262 1046C256 1130 240 1210 232 1290C224 1390 214 1490 230 1600Q150 1640 70 1500Z" fill={SKIN.m} stroke={INK} strokeWidth={9} />
        <path d="M84 1490C68 1400 86 1290 116 1210C140 1140 152 1074 170 1016Q182 978 206 974Q190 1050 176 1130C160 1220 132 1290 130 1390Q130 1470 150 1560Q106 1540 84 1490Z" fill={SKIN.s} /><path d="M252 1040C246 1130 230 1210 222 1290C214 1390 204 1490 220 1590L196 1600C180 1480 196 1380 204 1290C212 1200 236 1110 252 1040Z" fill={SKIN.l} />
        <path d="M190 1052C188 1010 200 984 222 984Q248 994 244 1046Q222 1070 190 1052Z" fill="#FFE9DC" stroke={SKIN.d} strokeWidth={4} /><path d="M206 1040Q206 1010 220 1000" stroke="#fff" strokeWidth={7} fill="none" /><path d="M170 1160Q200 1146 232 1166M164 1184Q196 1172 228 1188" stroke={SKIN.d} strokeWidth={5} fill="none" opacity={0.75} />
        <path d="M258 1056C250 1140 236 1210 228 1300C220 1390 212 1480 224 1590" stroke={rim} strokeWidth={7} fill="none" />
        </g>
      </g>
      {n > 0 && n < 0.5 ? <Glow x={540} y={900} rx={900} f="hm-warm" o={0.6 * (1 - n / 0.5)} /> : null}
    </svg>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 70% at 50% 50%, rgba(8,5,30,0) 55%, rgba(8,5,30,.7) 100%)" }} />
  </AbsoluteFill>;
};
