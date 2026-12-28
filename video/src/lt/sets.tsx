// Sets of "He Paid Me to Text My Crush": school hallway, courtyard, rainy street, prom stage, prom door, phone close-up.
// Same camera as hq/home.tsx: eye 140 cm high, actors stand 220 cm away (6 px per cm). Actors go in as children on the d = 1 plane.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Plane, INK, clamp, dark, easeOut, lerp, lite, mix, noise, rnd, spring } from "../hq/core";

type P2 = [number, number];
type Set = React.FC<{ t: number; children?: React.ReactNode; behind?: React.ReactNode; front?: React.ReactNode }>;
const n1 = (n: number) => n.toFixed(1), FONT = "'Inter Display', Inter, sans-serif";
const v = (x: number, y: number, z: number): P2 => [540 + (1320 * x) / z, 850 + (1320 * (140 - y)) / z];
const pl = (...p: P2[]) => "M" + p.map((q) => `${n1(q[0])} ${n1(q[1])}`).join("L") + "Z";
const ln = (...p: P2[]) => "M" + p.map((q) => `${n1(q[0])} ${n1(q[1])}`).join("L");
const Grad: React.FC<{ id: string; s: [number, string, number?][]; r?: boolean; h?: boolean }> = ({ id, s, r, h }) => { const st = s.map(([o, c, a = 1], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={a} />); return r ? <radialGradient id={id}>{st}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{st}</linearGradient>; };
const Glow: React.FC<{ x: number; y: number; rx: number; ry?: number; c: string; o?: number }> = ({ x, y, rx, ry = rx, c, o = 1 }) => { const id = "lg" + c.slice(1); return <g opacity={o}><Grad id={id} r s={[[0, c, 0.9], [0.35, c, 0.4], [1, c, 0]]} /><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></g>; };
const Motes: React.FC<{ t: number; n: number; c: string; seed?: number; r?: number }> = ({ t, n, c, seed = 0, r = 3 }) => <>{Array.from({ length: n }, (_, i) => <circle key={i} cx={n1(((rnd(seed + i) * 1300 + t * (6 + rnd(i) * 14)) % 1300) - 110)} cy={n1(300 + rnd(seed + i * 3) * 1300 + noise(t * 0.4 + i, i) * 40)} r={n1(r * (0.4 + rnd(seed + i * 7)))} fill={c} opacity={0.25 + 0.4 * Math.abs(noise(t * 0.8 + i, i + 3))} />)}</>;
const Vig: React.FC<{ c: string; o: number }> = ({ c, o }) => <AbsoluteFill style={{ background: `radial-gradient(ellipse 78% 66% at 50% 47%, transparent 48%, ${c} 108%)`, opacity: o }} />;

// ============================================================ HALLWAY: coral lockers, prom banner, daylight from the doors at the end
const HW = 178, HH = 292, HZ = 1080;
export const Hallway: React.FC<React.ComponentProps<Set> & { banner?: string }> = ({ t, children, behind, front, banner = "PROM · SATURDAY" }) => {
  const wall = (s: 1 | -1, y: number, z: number) => v(s * HW, y, z), zs = Array.from({ length: 26 }, (_, i) => 96 + i * 38);
  return <>
    <Plane d={0.8}>
      <defs><Grad id="hwC" s={[[0, "#B9B2D8"], [1, "#F4E9DC"]]} /><Grad id="hwF" s={[[0, "#FFF0D0"], [0.2, "#A9C2CC"], [1, "#4E6E8C"]]} /><Grad id="hwA" s={[[0, "#2A1540", 0], [1, "#2A1540", 0.6]]} h /><Grad id="hwB" s={[[0, "#2A1540", 0.6], [1, "#2A1540", 0]]} h /></defs>
      <rect x={-700} y={-300} width={2480} height={2520} fill="#F1E4D4" />
      <path d={pl(v(-HW, HH, 60), v(HW, HH, 60), v(HW, HH, HZ), v(-HW, HH, HZ))} fill="url(#hwC)" />
      <path d={pl(v(-HW, 0, 60), v(HW, 0, 60), v(HW, 0, HZ), v(-HW, 0, HZ))} fill="url(#hwF)" />
      {/* floor tiles and the light strip down the middle */}
      {Array.from({ length: 15 }, (_, i) => 130 + i * i * 4 + i * 26).map((z) => <path key={z} d={ln(v(-HW, 0, z), v(HW, 0, z))} stroke="#3E5A78" strokeWidth={2.2} opacity={0.4} />)}
      {[-120, -60, 0, 60, 120].map((x) => <path key={x} d={ln(v(x, 0, 60), v(x, 0, HZ))} stroke="#3E5A78" strokeWidth={2.2} opacity={0.35} />)}
      <path d={pl(v(-44, 0, HZ), v(44, 0, HZ), v(70, 0, 90), v(-70, 0, 90))} fill="#FFF3D4" opacity={0.4} />
      {/* ceiling lights */}
      {[170, 300, 460, 660, 900].map((z, i) => <g key={z}><path d={pl(v(-52, HH, z), v(52, HH, z), v(52, HH, z + 50), v(-52, HH, z + 50))} fill="#FFFDF2" stroke={INK} strokeWidth={4 - i * 0.6} /><path d={ln(v(0, HH, z), v(0, HH, z + 50))} stroke="#D8D2E8" strokeWidth={3} /></g>)}
      {[1, -1].map((s) => <g key={s}>
        <path d={pl(wall(s as 1, HH, 60), wall(s as 1, HH, HZ), wall(s as 1, 0, HZ), wall(s as 1, 0, 60))} fill={s > 0 ? "#E8D3C6" : "#FBEBD8"} />
        <path d={pl(wall(s as 1, 262, 60), wall(s as 1, 262, HZ), wall(s as 1, 252, HZ), wall(s as 1, 252, 60))} fill="#3F7F86" />
        {zs.slice().reverse().map((z, k) => { const i = zs.length - 1 - k, c = i % 7 === 3 ? "#E8A23E" : s > 0 ? "#C9543F" : "#E26A50", a = (yy: number, q: number) => wall(s as 1, yy, z + 38 * q), w = clamp(240 / z, 0.5, 3.4); return <g key={z} strokeLinejoin="round">
          <path d={pl(a(204, 0), a(204, 1), a(8, 1), a(8, 0))} fill={c} stroke={INK} strokeWidth={w * 1.5} />
          <path d={pl(a(200, 0.62), a(200, 0.94), a(12, 0.94), a(12, 0.62))} fill={dark(c, 0.16)} opacity={0.55} /><path d={ln(a(198, 0.1), a(14, 0.1))} stroke={lite(c, 0.45)} strokeWidth={w * 1.3} />
          <path d={[188, 181, 174, 167].map((y) => ln(a(y, 0.28), a(y, 0.74))).join("") + [46, 39, 32].map((y) => ln(a(y, 0.28), a(y, 0.74))).join("")} stroke={dark(c, 0.55)} strokeWidth={w * 1.4} />
          <path d={pl(a(118, 0.7), a(118, 0.84), a(98, 0.84), a(98, 0.7))} fill="#D7DCE8" stroke={INK} strokeWidth={w} /><path d={pl(a(151, 0.4), a(151, 0.62), a(143, 0.62), a(143, 0.4))} fill="#FFF7E4" stroke={INK} strokeWidth={w * 0.6} />
          {i % 5 === 1 && <path d={pl(a(136, 0.18), a(138, 0.5), a(116, 0.52), a(114, 0.2))} fill={["#7FD0E8", "#FFE27A", "#C6A2F2"][i % 3]} stroke={INK} strokeWidth={w * 0.7} />}
        </g>; })}
        <path d={pl(wall(s as 1, 8, 60), wall(s as 1, 8, HZ), wall(s as 1, 0, HZ), wall(s as 1, 0, 60))} fill="#33435E" />
        <path d={pl(wall(s as 1, HH, 60), wall(s as 1, HH, 420), wall(s as 1, 0, 420), wall(s as 1, 0, 60))} fill={`url(#${s > 0 ? "hwA" : "hwB"})`} />
      </g>)}
      {/* far doors with the sun behind them */}
      <path d={pl(v(-HW, HH, HZ), v(HW, HH, HZ), v(HW, 0, HZ), v(-HW, 0, HZ))} fill="#F6DDBE" stroke={INK} strokeWidth={2} />
      {[-1, 1].map((s) => <g key={s}><path d={pl(v(s * 4, 214, HZ), v(s * 92, 214, HZ), v(s * 92, 0, HZ), v(s * 4, 0, HZ))} fill="#2F7A80" stroke={INK} strokeWidth={2.4} /><path d={pl(v(s * 18, 196, HZ), v(s * 78, 196, HZ), v(s * 78, 90, HZ), v(s * 18, 90, HZ))} fill="#FFF8D8" stroke={INK} strokeWidth={1.6} /></g>)}
      <Glow x={540} y={840} rx={330} c="#FFE9A8" o={0.95} />
      {/* banner across the hall */}
      {banner && (() => { const z = 470, sag = (u: number) => 262 - Math.sin(u * Math.PI) * 16 + noise(t * 0.6, 3) * 1.2, N = 12, top = Array.from({ length: N + 1 }, (_, i) => v(lerp(-150, 150, i / N), sag(i / N), z)), bot = Array.from({ length: N + 1 }, (_, i) => v(lerp(-150, 150, i / N), sag(i / N) - 50, z)).reverse(), m = v(0, 214, z);
        return <g><path d={pl(...top, ...bot)} fill="#5B3FA8" stroke={INK} strokeWidth={5} /><path d={ln(...Array.from({ length: N + 1 }, (_, i) => v(lerp(-146, 146, i / N), sag(i / N) - 5, z)))} stroke="#FFD75E" strokeWidth={5} fill="none" /><text x={m[0]} y={m[1] + 26} fontFamily={FONT} fontWeight={900} fontSize={70} textAnchor="middle" fill="#FFF" stroke={INK} strokeWidth={8} paintOrder="stroke">{banner}</text></g>; })()}
      <Motes t={t} n={26} c="#FFF6D8" />
    </Plane>
    <Plane>{behind}{children}{front}</Plane>
    <Vig c="rgba(48,18,58,.62)" o={1} />
  </>;
};

// ============================================================ COURTYARD at golden hour
const clump = (x: number, y: number, w: number, h: number, seed: number, n = 18) => { const P = Array.from({ length: n }, (_, i): P2 => { const a = (i / n) * Math.PI * 2 + rnd(seed + i) * 0.2, k = 0.88 + rnd(seed + i * 3) * 0.2; return [x + Math.cos(a) * w * 0.5 * k, y + Math.sin(a) * h * 0.5 * k]; }); return `M${n1(P[0][0])} ${n1(P[0][1])}` + P.map((q, i) => { const e = P[(i + 1) % n], r = Math.hypot(e[0] - q[0], e[1] - q[1]) * 0.62; return `A${n1(r)} ${n1(r)} 0 0 1 ${n1(e[0])} ${n1(e[1])}`; }).join("") + "Z"; };
export const Courtyard: Set = ({ t, children, behind, front }) => <>
  <Plane d={0.3}>
    <defs><Grad id="cyS" s={[[0, "#6C7FD0"], [0.45, "#F29BA6"], [0.75, "#FFC27A"], [1, "#FFE9A8"]]} /><Grad id="cyG" s={[[0, "#D9B65A"], [0.25, "#7FA04E"], [1, "#3E6A4C"]]} /></defs>
    <rect x={-700} y={-300} width={2480} height={1700} fill="url(#cyS)" />
    <Glow x={820} y={900} rx={560} c="#FFF0B0" /><circle cx={820} cy={900} r={64} fill="#FFFBE2" />
    {[[120, 420, 1.3], [700, 300, 1], [980, 560, 0.8], [360, 640, 0.7]].map(([x, y, k], i) => <path key={i} d={clump(x + t * (4 + i), y, 380 * k, 84 * k, i * 9, 14)} fill="#FFE4D2" opacity={0.75} />)}
  </Plane>
  <Plane d={0.55}>
    {/* the school */}
    <path d="M-700 640H470V1260H-700Z" fill="#C8705A" stroke={INK} strokeWidth={5} /><path d="M-700 600H490V650H-700Z" fill="#F2D9B8" stroke={INK} strokeWidth={5} /><path d="M330 650H470V1260H330Z" fill="#6E3558" opacity={0.4} />
    {[0, 1].map((r) => [-560, -400, -240, -80, 80, 240].map((x, i) => <g key={`${r}${i}`}><path d={`M${x} ${710 + r * 250}h110v150h-110Z`} fill={(i + r) % 3 ? "#FFD98C" : "#7E8FD0"} stroke={INK} strokeWidth={4.5} /><path d={`M${x + 55} ${710 + r * 250}v150M${x} ${785 + r * 250}h110`} stroke={INK} strokeWidth={3.5} /><path d={`M${x + 8} ${800 + r * 250}l40 -76`} stroke="#fff" strokeWidth={8} opacity={0.45} /></g>))}
    {Array.from({ length: 34 }, (_, i) => <path key={i} d={`M${-680 + rnd(i) * 1120} ${660 + rnd(i + 50) * 560}h34`} stroke="#8E4450" strokeWidth={6} opacity={0.5} />)}
    <text x={150} y={640} fontFamily={FONT} fontWeight={900} fontSize={38} letterSpacing={6} textAnchor="middle" fill="#6E3558">LINCOLN HIGH</text>
    <path d="M-700 1230Q540 1180 1800 1236V2300H-700Z" fill="url(#cyG)" />
    <path d="M640 1212Q700 1212 760 1214Q820 1420 1500 2200H300Q640 1500 640 1212Z" fill="#F0CDA0" stroke={INK} strokeWidth={4} />
    {[1260, 1330, 1430, 1560].map((y, i) => <path key={y} d={`M${640 - (y - 1212) * 0.34} ${y}Q${700} ${y + 10} ${764 + (y - 1212) * 0.7} ${y}`} stroke="#B98660" strokeWidth={3 + i} fill="none" />)}
    {[[560, 1235, 160, 90, 3], [930, 1240, 240, 120, 9], [1140, 1260, 260, 170, 14]].map(([x, y, w, h, s], i) => <g key={i}><path d={clump(x, y, w, h, s)} fill="#4C7A4E" stroke={INK} strokeWidth={4} /><path d={clump(x + 14, y - 18, w * 0.7, h * 0.55, s + 2)} fill="#A9B850" opacity={0.7} /></g>)}
  </Plane>
  <Plane d={0.8}>
    {/* the big tree */}
    <path d="M-60 1700Q20 1300 -10 900L-150 700L-120 680L10 800L40 560L90 560L80 820L230 660L262 690L110 900Q100 1300 190 1700Z" fill="#6A3A48" stroke={INK} strokeWidth={7} /><path d="M100 900Q92 1300 182 1700H110Q60 1300 66 900Z" fill="#E08A5A" opacity={0.55} />
    <g transform={`rotate(${n1(noise(t * 0.4, 2) * 0.9)} 40 700)`}>{[[-150, 560, 460, 330, 1, 0.42], [210, 540, 440, 320, 6, 0.3], [30, 420, 560, 360, 11, 0.12], [-90, 330, 360, 230, 16, -0.15], [180, 340, 330, 210, 21, -0.3]].map(([x, y, w, h, s, d], i) => <path key={i} d={clump(x, y, w, h, s, 22)} fill={d > 0 ? mix("#E39A3C", "#7A3658", d) : lite("#F0B04E", -d)} stroke={i < 3 ? INK : "none"} strokeWidth={6} />)}</g>
    {/* bench */}
    <g strokeLinejoin="round" stroke={INK} strokeWidth={6}><path d="M760 1560V1690M1120 1560V1690" stroke="#33243E" strokeWidth={20} />{[1380, 1430, 1480].map((y) => <path key={y} d={`M730 ${y}H1160V${y + 34}H730Z`} fill="#C9824A" />)}<path d="M715 1540H1180V1574H715Z" fill="#E0A060" /></g>
    <Glow x={900} y={1000} rx={620} ry={760} c="#FFD98C" o={0.5} />
    {Array.from({ length: 13 }, (_, i) => { const T = 5 + rnd(i) * 3, k = ((t + rnd(i * 5) * T) % T) / T; return <path key={i} transform={`translate(${n1(-60 + rnd(i * 3) * 1050 + k * 170 + noise(t + i, i) * 26)} ${n1(480 + k * 1250)}) rotate(${n1(t * 90 + i * 50)}) scale(1.9)`} d="M-9 0Q0 -8 9 0Q0 8 -9 0Z" fill={i % 2 ? "#E8883C" : "#F4C24E"} stroke={INK} strokeWidth={1.4} />; })}
  </Plane>
  <Plane>{behind}{children}{front}</Plane>
  <Vig c="rgba(70,20,60,.55)" o={1} />
</>;

// ============================================================ UMBRELLA. open 0..1; the tip of the handle is at 0,0
export const Umbrella: React.FC<{ x: number; y: number; s?: number; r?: number; open?: number }> = ({ x, y, s = 1, r = 0, open = 1 }) => {
  const w = lerp(34, 330, open), top = -560, rim = lerp(-190, -400, open), n = 6, pt = (i: number): P2 => [lerp(-w, w, i / n), rim + (i === 0 || i === n ? 12 * open : 0)];
  const d = `M${-w} ${pt(0)[1]}Q${-w * 0.95} ${top + 6} 0 ${top}Q${w * 0.95} ${top + 6} ${w} ${pt(n)[1]}` + Array.from({ length: n }, (_, i) => { const a = pt(n - i), b = pt(n - i - 1); return `Q${n1((a[0] + b[0]) / 2)} ${n1((a[1] + b[1]) / 2 - 34 * open)} ${n1(b[0])} ${n1(b[1])}`; }).join("") + "Z";
  return <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(r)}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    {[[INK, 20], ["#C9CEDD", 9]].map(([c, q]) => <path key={q} d={`M0 ${top - 26}V-60`} stroke={c as string} strokeWidth={q as number} />)}
    {[[INK, 27], ["#8A5230", 15]].map(([c, q]) => <path key={q} d="M0 -80V0Q0 34 -28 34Q-54 34 -54 6" fill="none" stroke={c as string} strokeWidth={q as number} />)}
    <path d={d} fill="#2F62DB" stroke={INK} strokeWidth={9} />
    {open > 0.3 && <g><path d={`M${w * 0.36} ${rim - 20}Q${w * 0.34} ${top + 60} 0 ${top + 6}Q${w * 0.92} ${top + 12} ${w * 0.97} ${rim}Q${w * 0.66} ${rim - 34} ${w * 0.36} ${rim - 20}Z`} fill="#1C3C9E" opacity={0.75} /><path d={`M${-w * 0.86} ${rim - 26}Q${-w * 0.78} ${top + 60} ${-w * 0.24} ${top + 22}`} fill="none" stroke="#8FB4FF" strokeWidth={13} opacity={0.85} />
      {[1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${n1(pt(i)[0])} ${pt(i)[1]}Q${n1(pt(i)[0] * 0.86)} ${top + 50} 0 ${top}`} fill="none" stroke={INK} strokeWidth={4} opacity={0.7} />)}</g>}
    <circle cx={0} cy={top - 26} r={9} fill="#FFD75E" stroke={INK} strokeWidth={5} />
  </g>;
};

// ============================================================ RAINY STREET, years ago
export const Rain: React.FC<{ t: number; n: number; seed: number; len: number; w: number; o: number; sp?: number }> = ({ t, n, seed, len, w, o, sp = 2300 }) => <path d={Array.from({ length: n }, (_, i) => { const y = ((rnd(seed + i) * 2600 + t * sp * (0.85 + rnd(i) * 0.3)) % 2600) - 350, x = rnd(seed + i * 3) * 1700 - 250 - y * 0.12; return `M${n1(x)} ${n1(y)}l${n1(-len * 0.12)} ${len}`; }).join("")} stroke="#D6E6FF" strokeWidth={w} strokeLinecap="round" opacity={o} />;
export const RainStreet: Set = ({ t, children, behind, front }) => <>
  <Plane d={0.35}>
    <defs><Grad id="rsS" s={[[0, "#2E3A6A"], [0.6, "#7C86B4"], [1, "#C2B6CC"]]} /><Grad id="rsR" s={[[0, "#8C93B8"], [0.3, "#4C5680"], [1, "#262C52"]]} /></defs>
    <rect x={-700} y={-300} width={2480} height={2520} fill="url(#rsS)" />
    {[[200, 330, 620, 170, 2], [820, 240, 700, 190, 7], [500, 470, 520, 120, 12]].map(([x, y, w, h, s], i) => <path key={i} d={clump(x - t * 8, y, w, h, s, 20)} fill={["#46517F", "#3B4574", "#5E6892"][i]} />)}
    {[[-60, 700, 260], [220, 620, 220], [470, 720, 250], [740, 600, 230], [990, 690, 260]].map(([x, y, w], i) => <g key={i}><path d={`M${x} 1260V${y}h${w}V1260Z`} fill={["#4A5486", "#566092", "#434C7C"][i % 3]} stroke={INK} strokeWidth={4} />{Array.from({ length: 9 }, (_, j) => <rect key={j} x={x + 26 + (j % 3) * (w - 90) / 2} y={y + 40 + Math.floor(j / 3) * 130} width={42} height={64} fill={rnd(i * 9 + j) > 0.45 ? "#FFD78A" : "#2F3866"} stroke={INK} strokeWidth={3} />)}</g>)}
  </Plane>
  <Plane d={0.65}>
    <path d="M-700 1250H1800V2300H-700Z" fill="url(#rsR)" /><path d="M-700 1250H1800" stroke={INK} strokeWidth={5} />
    {/* school bus leaving */}
    <g transform={`translate(${n1(720 + t * 0)} 1010)`} stroke={INK} strokeWidth={6} strokeLinejoin="round"><path d="M0 20Q0 -20 40 -20H620V250H0Z" fill="#F2B22E" /><path d="M0 130H620V160H0Z" fill="#2A2440" />{[40, 170, 300, 430].map((x) => <path key={x} d={`M${x} 14h100v84h-100Z`} fill="#BFD4F2" />)}<circle cx={130} cy={256} r={50} fill="#2A2440" /><circle cx={130} cy={256} r={20} fill="#8E96B4" /><rect x={-6} y={180} width={24} height={36} fill="#FF4D4D" /></g>
    <Glow x={722} y={1208} rx={190} c="#FF5A5A" o={0.8} />
    {/* bus stop */}
    <path d="M190 1420V700" stroke={INK} strokeWidth={24} /><path d="M190 1420V700" stroke="#8E9AC0" strokeWidth={13} /><g stroke={INK} strokeWidth={7}><rect x={100} y={640} width={180} height={180} rx={18} fill="#2F7ED8" /><rect x={116} y={656} width={148} height={148} rx={10} fill="none" stroke="#fff" strokeWidth={5} /></g><text x={190} y={724} fontFamily={FONT} fontWeight={900} fontSize={46} textAnchor="middle" fill="#fff">BUS</text><text x={190} y={776} fontFamily={FONT} fontWeight={900} fontSize={42} textAnchor="middle" fill="#fff">STOP</text>
    {/* puddles with ripples */}
    {[[240, 1540, 260, 34], [820, 1480, 330, 38], [560, 1700, 420, 52]].map(([x, y, w, h], i) => <g key={i}><ellipse cx={x} cy={y} rx={w} ry={h} fill="#A9BCE8" opacity={0.6} /><ellipse cx={x - 30} cy={y - 6} rx={w * 0.6} ry={h * 0.45} fill="#E6EEFF" opacity={0.45} />{[0, 1, 2].map((j) => { const k = (t * 1.6 + j / 3 + i * 0.2) % 1; return <ellipse key={j} cx={x + (rnd(j + i * 4 + Math.floor(t * 1.6 + j / 3 + i * 0.2)) - 0.5) * w} cy={y} rx={k * 60} ry={k * 14} fill="none" stroke="#fff" strokeWidth={4 * (1 - k)} opacity={1 - k} />; })}</g>)}
    <Rain t={t} n={70} seed={3} len={70} w={2.5} o={0.4} />
  </Plane>
  <Plane>{behind}{children}{front}</Plane>
  <Plane d={1.25}><Rain t={t} n={46} seed={60} len={150} w={4.5} o={0.5} sp={3100} /></Plane>
  <Vig c="rgba(12,14,46,.7)" o={1} />
</>;

// ============================================================ PROM
const Balloon: React.FC<{ x: number; y: number; r: number; c: string }> = ({ x, y, r, c }) => <g><path d={`M${n1(x)} ${n1(y + r * 1.12)}q${n1(-r * 0.2)} ${n1(r)} 0 ${n1(r * 2)}`} stroke="#E9DDF8" strokeWidth={3} fill="none" opacity={0.6} /><path d={`M${n1(x)} ${n1(y - r * 1.15)}C${n1(x + r * 1.15)} ${n1(y - r * 1.15)} ${n1(x + r * 1.05)} ${n1(y + r * 0.4)} ${n1(x)} ${n1(y + r * 1.12)}C${n1(x - r * 1.05)} ${n1(y + r * 0.4)} ${n1(x - r * 1.15)} ${n1(y - r * 1.15)} ${n1(x)} ${n1(y - r * 1.15)}Z`} fill={c} stroke={INK} strokeWidth={5} /><path d={`M${n1(x + r * 0.5)} ${n1(y - r * 0.8)}Q${n1(x + r * 0.95)} ${n1(y)} ${n1(x + r * 0.2)} ${n1(y + r * 0.8)}Q${n1(x + r * 0.55)} ${n1(y)} ${n1(x + r * 0.5)} ${n1(y - r * 0.8)}Z`} fill="#1A0838" opacity={0.3} /><ellipse cx={x - r * 0.4} cy={y - r * 0.5} rx={r * 0.17} ry={r * 0.3} transform={`rotate(24 ${n1(x - r * 0.4)} ${n1(y - r * 0.5)})`} fill="#fff" opacity={0.75} /></g>;
const BC = ["#F25C8A", "#FFC93C", "#6F6BF2", "#3FC6C0", "#FF8A4C"];
const Bulbs: React.FC<{ t: number; a: P2; b: P2; sag: number; n: number; seed: number }> = ({ t, a, b, sag, n, seed }) => { const p = (u: number): P2 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) + Math.sin(u * Math.PI) * sag]; return <g><path d={ln(...Array.from({ length: 21 }, (_, i) => p(i / 20)))} stroke={INK} strokeWidth={5} fill="none" />{Array.from({ length: n }, (_, i) => { const [x, y] = p((i + 0.5) / n), k = 0.7 + 0.3 * Math.sin(t * 3 + i * 1.7 + seed); return <g key={i}><circle cx={x} cy={y + 16} r={34} fill="#FFD98C" opacity={0.22 * k} /><path d={`M${n1(x)} ${n1(y)}v8`} stroke={INK} strokeWidth={7} /><circle cx={x} cy={y + 18} r={11} fill={mix("#FFB84D", "#FFF6D0", k)} stroke={INK} strokeWidth={3} /></g>; })}</g>; };
// people seen from behind, against the light of the stage
const Crowd: React.FC<{ t: number; y: number; k: number; seed: number; n: number; c: string; rim: string; gasp?: number; gap?: [number, number]; phones?: boolean }> = ({ t, y, k, seed, n, c, rim, gasp = 0, gap, phones }) => <>{Array.from({ length: n }, (_, i) => {
  const x = -120 + ((i + 0.5) / n) * 1320 + (rnd(seed + i) - 0.5) * 60; if (gap && x > gap[0] && x < gap[1]) return null;
  const Y = y + (rnd(seed + i * 3) - 0.5) * 70 * k + Math.sin(t * 5.2 + i * 2.1) * 7 * k * (1 - gasp) - gasp * 16 * k, r = 62 * k, h = Math.floor(rnd(seed + i * 7) * 4), up = phones && rnd(seed + i * 11) > 0.6;
  const hair = [`M${-r * 1.05} 10Q${-r * 1.2} ${-r * 1.35} 0 ${-r * 1.4}Q${r * 1.2} ${-r * 1.35} ${r * 1.05} 10Q0 ${r * 0.8} ${-r * 1.05} 10Z`, `M${-r * 1.1} ${r * 1.7}Q${-r * 1.5} ${-r * 1.4} 0 ${-r * 1.4}Q${r * 1.5} ${-r * 1.4} ${r * 1.1} ${r * 1.7}Q0 ${r * 2} ${-r * 1.1} ${r * 1.7}Z`, `M${-r} 6Q${-r * 1.15} ${-r * 1.2} 0 ${-r * 1.25}Q${r * 1.15} ${-r * 1.2} ${r} 6Q0 ${r * 0.7} ${-r} 6ZM${-r * 0.5} ${-r * 1.5}a${r * 0.5} ${r * 0.46} 0 1 0 ${r} 0a${r * 0.5} ${r * 0.46} 0 1 0 ${-r} 0Z`, `M${-r * 1.02} 6Q${-r * 1.1} ${-r * 1.2} ${-r * 0.3} ${-r * 1.25}L${r * 0.1} ${-r * 1.6}L${r * 0.4} ${-r * 1.2}Q${r * 1.15} ${-r} ${r} 6Q0 ${r * 0.7} ${-r * 1.02} 6Z`][h];
  return <g key={i} transform={`translate(${n1(x)} ${n1(Y)})`}><path d={`M${-r * 2} ${r * 12}Q${-r * 2.1} ${r * 1.5} ${-r * 0.5} ${r * 1.15}L${-r * 0.4} ${r * 0.4}H${r * 0.4}L${r * 0.5} ${r * 1.15}Q${r * 2.1} ${r * 1.5} ${r * 2} ${r * 12}Z`} fill={mix(c, "#3A1E68", rnd(seed + i * 5) * 0.5)} stroke={INK} strokeWidth={5} /><path d={hair} fill={mix(c, "#1A0C36", 0.5)} stroke={INK} strokeWidth={5} />
    <path d={`M${-r * 0.95} ${-r * 0.3}Q${-r} ${-r * 1.2} 0 ${-r * 1.28}Q${r} ${-r * 1.2} ${r * 0.95} ${-r * 0.3}`} fill="none" stroke={rim} strokeWidth={3.5} opacity={0.4} strokeLinecap="round" />
    {up && <g transform={`translate(${r * 1.3} ${-r * 1.7}) rotate(${n1(noise(t + i, i) * 6)})`}><path d={`M0 ${r * 3}L6 ${r * 0.6}`} stroke={INK} strokeWidth={r * 0.62} strokeLinecap="round" /><path d={`M0 ${r * 3}L6 ${r * 0.6}`} stroke={mix(c, "#7A4A5A", 0.5)} strokeWidth={r * 0.45} strokeLinecap="round" /><rect x={-r * 0.36} y={-r * 0.6} width={r * 0.72} height={r * 1.3} rx={8} fill="#141026" stroke={INK} strokeWidth={5} /><rect x={-r * 0.27} y={-r * 0.48} width={r * 0.54} height={r * 1.05} fill="#A9E4FF" /></g>}
  </g>; })}</>;
const PromDefs = <defs><Grad id="pmW" s={[[0, "#241150"], [0.5, "#4A2384"], [1, "#7A3A9C"]]} /><Grad id="pmF" s={[[0, "#C98AD8"], [0.3, "#6A3A94"], [1, "#2A1450"]]} /><Grad id="pmC" h s={[[0, "#7E1440"], [0.35, "#E03A62"], [0.6, "#B4204E"], [1, "#6A1038"]]} /><Grad id="pmB" s={[[0, "#FFF6D0", 0.85], [1, "#FFE6A0", 0.06]]} /></defs>;
const Dots: React.FC<{ t: number; n: number }> = ({ t, n }) => <>{Array.from({ length: n }, (_, i) => { const x = ((rnd(i) * 1700 + t * 55) % 1700) - 300, y = 260 + rnd(i * 3) * 1250; return <ellipse key={i} cx={n1(x)} cy={n1(y)} rx={15 + rnd(i * 5) * 12} ry={10 + rnd(i * 5) * 8} fill={["#FFE9B8", "#FFB8E0", "#B8E4FF"][i % 3]} opacity={0.3} />; })}</>;

/** On the stage: curtain, star, string lights, spotlight on spot; the audience in front, seen from behind. gasp 0..1 = they jump. */
export const Stage2: React.FC<{ t: number; spot?: number; gasp?: number; crowd?: boolean; children?: React.ReactNode }> = ({ t, spot = 540, gasp = 0, crowd = true, children }) => <>
  <Plane d={0.75}>{PromDefs}
    <rect x={-700} y={-300} width={2480} height={2520} fill="url(#pmW)" />
    {/* curtain folds */}
    {Array.from({ length: 13 }, (_, i) => { const x = -420 + i * 150, sway = noise(t * 0.5 + i, i) * 7; return <path key={i} d={`M${x} 90H${x + 156}Q${x + 146 + sway} 900 ${x + 160 + sway} 1580H${x + 4 + sway}Q${x - 8 + sway} 900 ${x} 90Z`} fill="url(#pmC)" stroke={INK} strokeWidth={5} />; })}
    <path d={"M-450 60H1600V210" + Array.from({ length: 9 }, (_, i) => `Q${1600 - i * 228 - 114} ${372 + noise(t * 0.7, i) * 6} ${1600 - (i + 1) * 228} 210`).join("") + "Z"} fill="#8E1846" stroke={INK} strokeWidth={8} /><path d={"M1600 212" + Array.from({ length: 9 }, (_, i) => `Q${1600 - i * 228 - 114} ${374 + noise(t * 0.7, i) * 6} ${1600 - (i + 1) * 228} 212`).join("")} fill="none" stroke="#FFC93C" strokeWidth={13} />
    {/* moon and stars on the curtain */}
    <Glow x={540} y={760} rx={520} c="#FFB8D8" o={0.5} />
    {Array.from({ length: 12 }, (_, i) => { const x = 40 + rnd(i * 3) * 1000, y = 420 + rnd(i * 7) * 720, r = 12 + rnd(i) * 22, k = 0.8 + 0.2 * Math.sin(t * 2.6 + i * 2); return <g key={i} transform={`translate(${n1(x)} ${n1(y)}) scale(${n1(k)})`}><path d={`M0 -${r * 1.6}Q${r * 0.2} -${r * 0.2} ${r * 1.6} 0Q${r * 0.2} ${r * 0.2} 0 ${r * 1.6}Q-${r * 0.2} ${r * 0.2} -${r * 1.6} 0Q-${r * 0.2} -${r * 0.2} 0 -${r * 1.6}Z`} fill="#FFDF86" stroke={INK} strokeWidth={4} /></g>; })}
    <Bulbs t={t} a={[-300, 330]} b={[560, 300]} sag={150} n={11} seed={0} /><Bulbs t={t} a={[540, 300]} b={[1400, 330]} sag={150} n={11} seed={4} />
    {/* stage floor */}
    <path d="M-700 1560H1800V2300H-700Z" fill="url(#pmF)" /><path d={"M-700 1560H1800" + [1620, 1700, 1810, 1950].map((y) => `M-700 ${y}H1800`).join("")} stroke={INK} strokeWidth={4} opacity={0.55} />
    {[[-10, 1580, 78, 0], [60, 1500, 66, 2], [-70, 1470, 70, 3], [10, 1410, 56, 1], [1090, 1580, 78, 4], [1010, 1500, 64, 1], [1140, 1470, 72, 0], [1070, 1400, 58, 2]].map(([x, y, r, c], i) => <Balloon key={i} x={x} y={y + noise(t * 0.6 + i, i) * 8} r={r} c={BC[c]} />)}
  </Plane>
  <Plane d={0.95} blend="screen"><path d={`M${spot - 60 + noise(t * 0.4, 1) * 14} -340L${spot + 60} -340L${spot + 330} 1700H${spot - 330}Z`} fill="url(#pmB)" opacity={0.42} /><ellipse cx={spot} cy={1700} rx={340} ry={56} fill="#FFF3C8" opacity={0.6} /><Dots t={t} n={22} /></Plane>
  <Plane>{children}</Plane>
  <Plane><Motes t={t} n={20} c="#FFE9B8" seed={30} /></Plane>
  {crowd && <Plane d={1.2}><Crowd t={t} y={1660} k={1} seed={4} n={9} c="#2E1A5C" rim="#FFB8D8" gasp={gasp} phones /><Crowd t={t} y={1840} k={1.35} seed={24} n={7} c="#1C0F40" rim="#C88AF2" gasp={gasp} /></Plane>}
  <Vig c="rgba(14,4,40,.72)" o={1} />
</>;
export const MicStand: React.FC<{ x: number; y?: number; h?: number }> = ({ x, y = 1700, h = 760 }) => <g transform={`translate(${x} ${y})`} strokeLinecap="round"><path d="M-70 0H70" stroke={INK} strokeWidth={30} /><path d="M-66 -2H66" stroke="#5A5478" strokeWidth={16} />{[[INK, 20], ["#C9CEDD", 9]].map(([c, w]) => <path key={w} d={`M0 0V${-h}`} stroke={c as string} strokeWidth={w as number} />)}<g transform={`translate(0 ${-h}) rotate(-24)`}><path d="M-15 0L-20 -66H20L15 0Z" fill="#2A2440" stroke={INK} strokeWidth={6} /><circle cx={0} cy={-92} r={36} fill="#AEB4CC" stroke={INK} strokeWidth={6} /><path d="M-32 -104Q0 -92 32 -104M-35 -88Q0 -74 35 -88M-14 -124Q-6 -92 -12 -60M14 -124Q6 -92 12 -60" stroke="#5A5478" strokeWidth={4} fill="none" /><path d="M-22 -110Q-16 -122 -4 -124" stroke="#fff" strokeWidth={6} fill="none" /></g></g>;

/** The other end of the gym: double doors with an EXIT sign, punch table, balloons, party light from the stage. */
export const PromDoor: Set = ({ t, children, behind, front }) => <>
  <Plane d={0.8}>{PromDefs}
    <rect x={-700} y={-300} width={2480} height={2520} fill="url(#pmW)" />
    {Array.from({ length: 9 }, (_, r) => <path key={r} d={`M-700 ${430 + r * 124}H1800` + Array.from({ length: 13 }, (_, i) => `M${-660 + i * 200 + (r % 2) * 100} ${430 + r * 124}v124`).join("")} stroke="#1E0C46" strokeWidth={4} opacity={0.5} fill="none" />)}
    {/* doors */}
    <path d="M250 520H850V1580H250Z" fill="#1C0E40" stroke={INK} strokeWidth={9} />{[[270, 546, 264], [546, 546, 284]].map(([x, y, w], i) => <g key={i} strokeLinejoin="round"><path d={`M${x} ${y}h${w}V1580h${-w}Z`} fill={i ? "#2C7C86" : "#379099"} stroke={INK} strokeWidth={7} /><path d={`M${x + 50} ${y + 70}h${w - 100}v330h${-(w - 100)}Z`} fill="#15224E" stroke={INK} strokeWidth={6} /><path d={`M${x + 70} ${y + 370}L${x + w - 90} ${y + 90}`} stroke="#7FA4FF" strokeWidth={14} opacity={0.4} /><path d={`M${x + 24} ${y + 560}h${w - 48}v36h${-(w - 48)}Z`} fill="#D7DCE8" stroke={INK} strokeWidth={6} /></g>)}
    <Glow x={550} y={440} rx={300} ry={190} c="#FF5A5A" o={0.9} /><rect x={430} y={386} width={240} height={104} rx={14} fill="#D92B3C" stroke={INK} strokeWidth={8} /><text x={550} y={462} fontFamily={FONT} fontWeight={900} fontSize={74} textAnchor="middle" fill="#FFF3E0">EXIT</text>
    <Bulbs t={t} a={[-300, 250]} b={[560, 250]} sag={110} n={11} seed={2} /><Bulbs t={t} a={[540, 250]} b={[1400, 250]} sag={110} n={11} seed={6} />
    <path d="M-700 1580H1800V2300H-700Z" fill="url(#pmF)" /><path d="M-700 1580H1800" stroke={INK} strokeWidth={7} />
    {/* punch table */}
    <g strokeLinejoin="round" stroke={INK} strokeWidth={6}><path d="M860 1330H1400V1640Q1360 1600 1320 1640T1240 1640T1160 1640T1080 1640T1000 1640T920 1640L860 1640Z" fill="#F7EFFF" /><path d="M860 1330H1400V1370H860Z" fill="#E4D2F6" /><path d="M960 1230H1200Q1200 1332 1080 1332T960 1230Z" fill="#FF7FA6" /><path d="M948 1212H1212V1236H948Z" fill="#FFD0E0" />{[890, 1230].map((x) => <path key={x} d={`M${x} 1262h50l-8 68h-34Z`} fill="#FF9DBC" />)}</g>
    {[[80, 1180, 84, 0], [160, 1040, 78, 1], [20, 1000, 82, 2], [100, 890, 66, 3], [190, 1230, 60, 4], [960, 840, 74, 3], [1040, 740, 70, 0], [900, 730, 62, 1], [990, 940, 58, 2]].map(([x, y, r, c], i) => <Balloon key={i} x={x} y={y + noise(t * 0.6 + i, i) * 9} r={r} c={BC[c]} />)}
  </Plane>
  <Plane d={0.95} blend="screen"><Dots t={t} n={26} /></Plane>
  <Plane>{behind}{children}{front}</Plane>
  <Vig c="rgba(14,4,40,.68)" o={1} />
</>;

// ============================================================ PHONE close-up. msgs = [side, text, time it lands]; "me" = right, blue; typing = [from, to] shows it being typed in the box
export type Msg = { me?: boolean; text: string[]; at: number; seen?: number };
export const Phone: React.FC<{ t: number; from: number; name: string; sub: string; msgs: Msg[]; typing?: { text: string; a: number; b: number }; tag?: string; skin?: string; sleeve?: string; bg?: [string, string]; caseC?: string }> = ({ t, from, name, sub, msgs, typing, tag, skin = "#B47A50", sleeve = "#E39A2B", bg = ["#3A2C7E", "#140C38"], caseC = "#2A2440" }) => {
  const u = t - from, R = noise(t * 0.5, 4) * 0.8 - 2.5, bob = noise(t * 0.7, 9) * 7 + (1 - easeOut(u, 0, 0.35)) * 90, sk = { m: mix(skin, "#7A2F4A", 0.22), l: lite(skin, 0.16), s: dark(skin, 0.34) };
  let y = 560; const shown = typing && t < typing.b ? typing.text.slice(0, Math.max(0, Math.floor(((t - typing.a) / (typing.b - typing.a)) * typing.text.length))) : "";
  const tap = typing && t > typing.a && t < typing.b ? Math.abs(Math.sin(t * 17)) * 16 : 0;
  return <>
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 42%, ${bg[0]}, ${bg[1]})` }} />
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      {Array.from({ length: 16 }, (_, i) => <circle key={i} cx={n1(rnd(i) * 1080 + noise(t * 0.3 + i, i) * 20)} cy={n1(rnd(i * 3) * 1920)} r={n1(26 + rnd(i * 5) * 60)} fill={["#FFB86B", "#8F7BFF", "#5BC8FF"][i % 3]} opacity={0.13} />)}
      <g transform={`translate(540 ${n1(960 + bob)}) rotate(${n1(R)}) scale(${n1(1 + clamp(u / 4) * 0.05)}) translate(-540 -960)`} strokeLinejoin="round">
        {/* fingers behind the edge, palm below */}
        <path d="M300 2100Q250 1800 170 1560L930 1500Q960 1800 880 2100Z" fill={sk.m} stroke={INK} strokeWidth={9} /><path d="M250 2300L268 1890Q560 1960 900 1880L940 2300Z" fill={sleeve} stroke={INK} strokeWidth={10} />
        {[900, 1050, 1200, 1346].map((yy, i) => <g key={yy}><path d={`M850 ${yy}Q960 ${yy - 26} 986 ${yy + 34}Q990 ${yy + 104} 900 ${yy + 112}H840Z`} fill={sk.m} stroke={INK} strokeWidth={8} /><path d={`M880 ${yy + 8}Q950 ${yy - 4} 966 ${yy + 36}`} stroke={sk.l} strokeWidth={12} fill="none" strokeLinecap="round" /><path d={`M905 ${yy + 98}Q966 ${yy + 88} 974 ${yy + 52}`} stroke={sk.s} strokeWidth={8} fill="none" opacity={i ? 0.6 : 0.4} strokeLinecap="round" /></g>)}
        <rect x={164} y={250} width={752} height={1430} rx={92} fill={caseC} stroke={INK} strokeWidth={11} /><rect x={176} y={262} width={728} height={1406} rx={82} fill="none" stroke={lite(caseC, 0.4)} strokeWidth={6} opacity={0.8} />
        <rect x={192} y={278} width={696} height={1374} rx={70} fill="#F5F3FB" stroke={INK} strokeWidth={7} />
        <path d="M192 480V348Q192 278 262 278H818Q888 278 888 348V480Z" fill="#E6E1F5" /><path d="M192 480H888" stroke="#C6BEE0" strokeWidth={4} /><rect x={450} y={300} width={180} height={34} rx={17} fill="#141026" />
        <circle cx={278} cy={414} r={42} fill="#8F7BFF" stroke={INK} strokeWidth={5} /><text x={278} y={430} fontFamily={FONT} fontWeight={900} fontSize={44} textAnchor="middle" fill="#fff">{name[0]}</text><text x={342} y={412} fontFamily={FONT} fontWeight={900} fontSize={48} fill="#1A1428">{name}</text><text x={342} y={454} fontFamily={FONT} fontWeight={700} fontSize={29} fill="#7A7296">{sub}</text>
        {msgs.map((m, i) => { const h = m.text.length * 62 + 46, w = Math.max(...m.text.map((s) => s.length * 23.6 + (s.match(/[A-Z$!0-9]/g) ?? []).length * 7)) + 76, x = m.me ? 862 - w : 218, k = m.at < from ? 1 : spring(t, m.at, 0.4), Y = y; y += h + 26 + (m.seen ? 34 : 0); if (t < m.at) return null;
          return <g key={i} transform={`translate(${m.me ? 862 : 218} ${Y + h}) scale(${n1(k)}) translate(${m.me ? -862 : -218} ${-Y - h})`}><path d={m.me ? `M846 ${Y + h - 34}Q852 ${Y + h - 4} 880 ${Y + h}Q848 ${Y + h + 8} 816 ${Y + h - 8}Z` : `M234 ${Y + h - 34}Q228 ${Y + h - 4} 200 ${Y + h}Q232 ${Y + h + 8} 264 ${Y + h - 8}Z`} fill={m.me ? "#2F7BF6" : "#DAD4EC"} /><rect x={x} y={Y} width={w} height={h} rx={40} fill={m.me ? "#2F7BF6" : "#DAD4EC"} />{m.text.map((s, j) => <text key={j} x={x + 38} y={Y + 70 + j * 62} fontFamily={FONT} fontWeight={700} fontSize={47} fill={m.me ? "#fff" : "#1A1428"}>{s}</text>)}{m.seen && t > m.seen && <text x={858} y={Y + h + 38} textAnchor="end" fontFamily={FONT} fontWeight={800} fontSize={30} fill="#7A7296">Seen 11:42 PM</text>}</g>; })}
        <rect x={216} y={1290} width={536} height={86} rx={43} fill="#fff" stroke="#C6BEE0" strokeWidth={5} /><text x={250} y={1348} fontFamily={FONT} fontWeight={600} fontSize={38} fill={shown ? "#1A1428" : "#A79FC2"}>{shown ? shown.slice(-24) : "Message"}{typing && t < typing.b && Math.floor(t * 3) % 2 ? "|" : ""}</text>
        <circle cx={818} cy={1333} r={44} fill="#2F7BF6" stroke={INK} strokeWidth={5} /><path d="M818 1356V1312M800 1328L818 1310L836 1328" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" />
        {[0, 1, 2].map((r) => Array.from({ length: 10 - r }, (_, i) => <rect key={`${r}${i}`} x={218 + r * 32 + i * 65} y={1400 + r * 76} width={54} height={62} rx={10} fill={typing && tap > 8 && (Math.floor(t * 9) * 7 + r * 3) % 10 === i ? "#8F7BFF" : "#fff"} stroke="#C6BEE0" strokeWidth={4} />))}
        <path d="M206 300Q230 292 250 1640H230Q196 1640 196 1560Z" fill="#fff" opacity={0.25} />
        {/* thumb */}
        <g transform={`translate(0 ${n1(tap)})`}><path d="M176 1900Q120 1720 190 1610Q300 1470 384 1440Q452 1424 456 1482Q452 1540 372 1600Q330 1700 350 1900Z" fill={sk.m} stroke={INK} strokeWidth={9} /><path d="M186 1700Q200 1610 330 1510Q380 1470 420 1464" stroke={sk.l} strokeWidth={20} fill="none" strokeLinecap="round" /><path d="M392 1456Q444 1440 440 1484Q420 1512 388 1504Q376 1480 392 1456Z" fill="#FFE2D0" stroke={sk.s} strokeWidth={4} /></g>
        {tag && <g transform="translate(540 214) rotate(-2)"><rect x={-tag.length * 17 - 34} y={-46} width={tag.length * 34 + 68} height={84} rx={18} fill="#FFC93C" stroke={INK} strokeWidth={8} /><text y={14} fontFamily={FONT} fontWeight={900} fontSize={50} textAnchor="middle" fill={INK}>{tag}</text></g>}
      </g>
    </svg>
    <Vig c="rgba(8,4,28,.6)" o={1} />
  </>;
};

// ============================================================ RENT: a final notice taped to the front door
export const RentNote: React.FC<{ t: number; from: number }> = ({ t, from }) => { const u = t - from, st = spring(t, from + 0.42, 0.3), z = 1.04 + u * 0.05;
  return <><svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><g transform={`translate(540 960) scale(${z.toFixed(3)}) rotate(-1.5) translate(-540 -960)`} strokeLinejoin="round">
    <defs><Grad id="rnD" h s={[[0, "#3E5E78"], [0.6, "#4E7690"], [1, "#24384E"]]} /></defs>
    <rect x={-100} y={-100} width={1280} height={2120} fill="url(#rnD)" />{[[60, 40, 960, 420], [60, 1480, 960, 560]].map(([x, y, w, h]) => <g key={y}><rect x={x} y={y} width={w} height={h} rx={10} fill="none" stroke={INK} strokeWidth={10} /><path d={`M${x + 16} ${y + h - 16}V${y + 16}H${x + w - 16}`} stroke="#7FA8C2" strokeWidth={9} fill="none" /></g>)}
    <text x={540} y={390} fontFamily={FONT} fontWeight={900} fontSize={170} textAnchor="middle" fill="#F2C85A" stroke={INK} strokeWidth={16} paintOrder="stroke">4B</text>
    <path d="M190 560L872 536L900 1420L214 1444Z" fill="#160E30" opacity={0.4} /><path d="M176 540L862 520L886 1396L200 1420Z" fill="#FFF8E6" stroke={INK} strokeWidth={9} /><path d="M700 526L862 520L886 1396L790 1399Z" fill="#E4CFB8" opacity={0.6} />
    <path d="M430 486L620 480L624 556L434 562Z" fill="#CFE0EE" stroke={INK} strokeWidth={6} opacity={0.92} />
    <g transform="rotate(-1.6 530 900)" fontFamily={FONT} textAnchor="middle" fill="#1A1428"><text x={530} y={700} fontWeight={900} fontSize={96}>RENT</text><path d="M250 734H812" stroke={INK} strokeWidth={7} />{[790, 836, 882].map((y, i) => <path key={y} d={`M270 ${y}H${790 - i * 70}`} stroke="#A99CB8" strokeWidth={13} strokeLinecap="round" />)}<text x={530} y={1030} fontWeight={900} fontSize={150} fill="#C42B45">$1,000</text><text x={530} y={1100} fontWeight={800} fontSize={48}>due 2 weeks ago</text></g>
    {u > 0.42 && <g transform={`translate(560 1262) rotate(-11) scale(${(2 - st).toFixed(3)})`} opacity={clamp(st * 2)}><rect x={-270} y={-74} width={540} height={138} rx={16} fill="none" stroke="#D92B3C" strokeWidth={15} /><text y={33} fontFamily={FONT} fontWeight={900} fontSize={100} textAnchor="middle" fill="#D92B3C">OVERDUE</text></g>}
  </g></svg><Vig c="rgba(10,8,34,.65)" o={1} /></>;
};
// a paper-strip label over the picture, for what a silent viewer must know
export const Note: React.FC<{ t: number; at: number; until: number; text: string; y?: number; c?: string }> = ({ t, at, until, text, y = 300, c = "#FFFFFF" }) => { if (t < at || t > until + 0.2) return null; const k = spring(t, at, 0.35) * (1 - easeOut(t, until, until + 0.2)), w = text.length * 31 + 90;
  return <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><g transform={`translate(540 ${y}) rotate(-2) scale(${Math.max(0, k).toFixed(3)})`}><rect x={-w / 2} y={-52} width={w} height={104} rx={20} fill={c} stroke={INK} strokeWidth={9} /><text y={20} fontFamily={FONT} fontWeight={900} fontSize={54} textAnchor="middle" fill={INK}>{text}</text></g></svg>; };
export const Confetti: React.FC<{ t: number; at: number; n: number }> = ({ t, at, n }) => t < at ? null : <>{Array.from({ length: n }, (_, i) => { const u = t - at, y = -200 - rnd(i) * 1500 + u * (420 + rnd(i * 3) * 260), Y = ((y + 200) % 2300) - 200, x = rnd(i * 5) * 1080 + Math.sin(t * 2 + i) * 40; return y < -200 ? null : <rect key={i} x={-9} y={-15} width={18} height={30} transform={`translate(${n1(x)} ${n1(Y)}) rotate(${n1(t * 160 + i * 47)}) scale(${n1(Math.cos(t * 6 + i))} 1)`} fill={BC[i % 5]} stroke={INK} strokeWidth={2.5} />; })}</>;
