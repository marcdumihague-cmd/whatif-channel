// Places of "He Pays Me $50 a Text" (misterwhatif, HQ style): School, HerRoom, Field, and the phone close-ups.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Plane, DAY, INK, Light, clamp, dark, easeOut, lerp, lite, mix, noise, rnd, spring } from "../hq/core";
import { Hand } from "../hq/body";
import { font } from "../hq/fx";

type P = [number, number];
const poly = (p: P[]) => "M" + p.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L") + "Z";
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const G: React.FC<{ id: string; s: [number, string, number?][]; x2?: number; y2?: number }> = ({ id, s, x2 = 0, y2 = 1 }) => <linearGradient id={id} x1={0} y1={0} x2={x2} y2={y2}>{s.map(([o, c, a = 1]) => <stop key={o} offset={o} stopColor={c} stopOpacity={a} />)}</linearGradient>;
const R: React.FC<{ id: string; c: string; o?: number }> = ({ id, c, o = 1 }) => <radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.35" stopColor={c} stopOpacity={o * 0.45} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient>;
const Motes: React.FC<{ t: number; n: number; c: string; r?: number }> = ({ t, n, c, r = 4 }) => <>{range(n).map((i) => <circle key={i} cx={rnd(i) * 1300 - 110 + noise(t * 0.3 + i, i) * 60} cy={((rnd(i + 50) * 1700 - t * (12 + rnd(i) * 20)) % 1700 + 1700) % 1700 + 60} r={r * (0.4 + rnd(i + 9))} fill={c} opacity={0.25 + 0.35 * Math.abs(Math.sin(t * 0.9 + i))} />)}</>;
type SetProps = { t: number; behind?: React.ReactNode; children?: React.ReactNode; front?: React.ReactNode };

// ============================================================ SCHOOL: a locker hall in one-point perspective, morning sun
export const SCHOOL_LIGHT: Light = { ...DAY, key: "#FFE0A8", amb: "#4F5A92" };
const VX = 540, VY = 800, WX = 640, FY = 860, CY = -900; // walls, floor and ceiling at depth 1
const p3 = (x: number, y: number, z: number): P => [VX + x / z, VY + y / z];
const Z0 = 0.62, Z1 = 7;
export const School: React.FC<SetProps & { banner?: boolean }> = ({ t, behind, children, front, banner = true }) => {
  const haze = (c: string, z: number) => mix(c, "#FFE3B0", clamp((z - 1) / 7.5) * 0.75), out: React.ReactNode[] = [];
  const q = (k: string, a: P[], c: string, w = 0, o = 1) => out.push(<path key={k} d={poly(a)} fill={c} opacity={o} stroke={w ? INK : "none"} strokeWidth={w} strokeLinejoin="round" />);
  q("ceil", [p3(-WX, CY, Z0), p3(WX, CY, Z0), p3(WX, CY, Z1), p3(-WX, CY, Z1)], "url(#sc-ceil)"); q("floor", [p3(-WX, FY, Z0), p3(WX, FY, Z0), p3(WX, FY, Z1), p3(-WX, FY, Z1)], "url(#sc-floor)");
  for (const s of [-1, 1]) q(`wall${s}`, [p3(s * WX, CY, Z0), p3(s * WX, CY, Z1), p3(s * WX, FY, Z1), p3(s * WX, FY, Z0)], s < 0 ? "url(#sc-wl)" : "url(#sc-wr)");
  // floor tiles and the shine of the end windows
  for (let i = 0; i < 9; i++) for (let j = 0; j < 8; j++) if ((i + j) % 2) { const za = Z0 + (Z1 - Z0) * (i / 9) ** 1.7, zb = Z0 + (Z1 - Z0) * ((i + 1) / 9) ** 1.7, xa = -WX + (j * WX) / 4, xb = xa + WX / 4; q(`t${i}-${j}`, [p3(xa, FY, za), p3(xb, FY, za), p3(xb, FY, zb), p3(xa, FY, zb)], "#A9744E", 0, 0.32); }
  q("shine", [p3(-250, FY, Z1), p3(250, FY, Z1), p3(330, FY, Z0), p3(-330, FY, Z0)], "url(#sc-shine)", 0, 0.8);
  // ceiling lights
  for (const z of [0.95, 1.7, 2.9, 4.8]) { q(`l${z}`, [p3(-210, CY, z), p3(210, CY, z), p3(210, CY, z * 1.22), p3(-210, CY, z * 1.22)], "#FFFBEA", 7 / z); }
  // lockers: far ones first
  const zs = range(15).map((i) => Z0 * 1.175 ** i);
  for (let i = zs.length - 2; i >= 0; i--) for (const s of [-1, 1]) {
    const a = zs[i], b = zs[i + 1], m = (a + b) / 2, door = i % 7 === 5, base = door ? "#C9814A" : ["#1F9C97", "#1B8E8E", "#24A79E"][(i + (s > 0 ? 1 : 0)) % 3], c = haze(s < 0 ? base : dark(base, 0.2), m), w = 5.5 / m, X = s * WX, top = door ? -520 : -420, k = `${s}${i}`;
    q("b" + k, [p3(X, top, a), p3(X, top, b), p3(X, FY - 34, b), p3(X, FY - 34, a)], c, w);
    const f = (u: number, y: number) => p3(X, y, lerp(a, b, u));
    if (door) { q("dg" + k, [f(0.25, top + 80), f(0.75, top + 80), f(0.75, top + 480), f(0.25, top + 480)], haze("#BFE9F2", m), w * 0.8); }
    else {
      q("hi" + k, [f(0.1, top + 20), f(0.2, top + 20), f(0.2, FY - 60), f(0.1, FY - 60)], lite(c, 0.3), 0, 0.7); q("sh" + k, [f(0.86, top + 4), f(0.98, top + 4), f(0.98, FY - 38), f(0.86, FY - 38)], dark(c, 0.35), 0, 0.6);
      for (const [g, y] of [0, 1, 2, 3].map((g) => [g, top + 70 + g * 34])) q(`v${g}` + k, [f(0.3, y), f(0.74, y), f(0.74, y + 13), f(0.3, y + 13)], dark(c, 0.55));
      q("n" + k, [f(0.36, top + 230), f(0.66, top + 230), f(0.66, top + 290), f(0.36, top + 290)], haze("#FFF2CF", m), w * 0.6); q("h" + k, [f(0.68, 120), f(0.82, 120), f(0.82, 230), f(0.68, 230)], haze("#E9EEF2", m), w * 0.7);
      if ((i * 3 + (s > 0 ? 2 : 0)) % 4 === 1) q("st" + k, [f(0.3, 20), f(0.62, 0), f(0.64, 90), f(0.32, 104)], haze(["#FF7A6B", "#FFD25A", "#B79BFF"][i % 3], m), w * 0.5);
    }
    q("sk" + k, [p3(X, FY - 34, a), p3(X, FY - 34, b), p3(X, FY, b), p3(X, FY, a)], haze("#2E3350", m)); q("tp" + k, [p3(X, top - 16, a), p3(X, top - 16, b), p3(X, top, b), p3(X, top, a)], haze(lite(base, 0.35), m));
    if (s > 0 && i % 2 === 0) q("sun" + k, [f(0, top + 330), f(1, top + 260), f(1, top + 640), f(0, top + 760)], "#FFC66B", 0, 0.38);
  }
  const E = (x: number, y: number) => p3(x, y, Z1), end = [E(-WX, CY), E(WX, FY)], ew = end[1][0] - end[0][0], eh = end[1][1] - end[0][1];
  return <>
    <Plane d={0.62} blur={5}>
      <defs><G id="sc-ceil" s={[[0, "#8C93B8"], [1, "#FFE9C2"]]} /><G id="sc-floor" s={[[0, "#FFD79A"], [0.25, "#D9A371"], [1, "#8A5C58"]]} /><G id="sc-wl" x2={1} y2={0} s={[[0, "#D8C3B4"], [1, "#FFE8BE"]]} /><G id="sc-wr" x2={1} y2={0} s={[[0, "#FFE8BE"], [1, "#B99FA6"]]} /><G id="sc-shine" s={[[0, "#FFFBE0", 0.95], [0.5, "#FFE3A0", 0.35], [1, "#FFD080", 0]]} /><R id="sc-glow" c="#FFF3C8" o={0.95} /></defs>
      <rect x={-700} y={-300} width={2500} height={2600} fill="#7A5360" />{out}
      {/* the end of the hall: glass doors full of light, two students walking away */}
      <rect x={end[0][0]} y={end[0][1]} width={ew} height={eh} fill="#FFF4CE" stroke={INK} strokeWidth={2} />
      {[-0.5, 0, 0.5].map((k) => <path key={k} d={`M${540 + k * ew * 0.66} ${end[0][1] + 40}V${end[1][1]}`} stroke="#B98A5E" strokeWidth={4} />)}<path d={`M${end[0][0]} ${end[0][1] + 78}H${end[1][0]}`} stroke="#B98A5E" strokeWidth={5} />
      <circle cx={540} cy={800} r={330} fill="url(#sc-glow)" />
      {[[470, 1.02, 0], [618, 0.9, 2]].map(([x, s, o], i) => <g key={i} transform={`translate(${x + Math.sin(t * 0.5 + i) * 6} ${970 + Math.abs(Math.sin(t * 5 + o)) * -4}) scale(${s})`} fill="#7D5A6A"><circle cy={-128} r={15} /><path d="M-17 -108Q0 -118 17 -108L15 -52H-15Z" /><path d={`M-10 -56L${-8 + Math.sin(t * 5 + o) * 9} 0M10 -56L${8 - Math.sin(t * 5 + o) * 9} 0`} stroke="#7D5A6A" strokeWidth={11} strokeLinecap="round" /></g>)}
    </Plane>
    <Plane d={0.74} blur={5}>{banner && <>
      {/* paper banner on two strings */}
      <g transform={`rotate(${noise(t * 0.5, 4) * 0.8} 540 100)`}><path d="M190 -200L214 214M890 -200L866 214" stroke={INK} strokeWidth={5} /><path d="M180 214Q540 268 900 214L894 396Q540 452 186 396Z" fill="#FFF6E0" stroke={INK} strokeWidth={8} strokeLinejoin="round" /><path d="M184 366Q540 420 896 366L894 396Q540 452 186 396Z" fill="#F0708F" />
        <path id="sc-arc" d="M200 336Q540 390 880 336" fill="none" /><text fontFamily={font} fontWeight={900} fontSize={76} fill="#1E5BB8" textAnchor="middle"><textPath href="#sc-arc" startOffset="50%">BIG GAME FRIDAY</textPath></text></g></>}
    </Plane>
    <Plane>{behind}{children}</Plane>
    <Plane d={0.9} blend="screen"><path d="M1180 -100L1420 200L620 1800L180 1800Z" fill="url(#sc-shine)" opacity={0.28 + 0.05 * noise(t * 0.7, 2)} /><Motes t={t} n={36} c="#FFF3C8" /></Plane>
    {front && <Plane d={1.25}>{front}</Plane>}
  </>;
};

// ============================================================ HER ROOM: pink dusk, fairy lights
export const HER_LIGHT: Light = { side: 1, key: "#FFC7A6", rim: "#FFB3D9", amb: "#5A3A86", dim: 0.05 };
const BOOKS = ["#F0708F", "#FFD25A", "#5CC8C0", "#8D7BE8", "#FF9A5C", "#F4EBDD"];
export const HerRoom: React.FC<SetProps> = ({ t, behind, children }) => <>
  <Plane d={0.72} blur={5}>
    <defs><G id="hr-wall" s={[[0, "#6B3E8E"], [0.55, "#C2609C"], [1, "#E98A98"]]} /><G id="hr-sky" s={[[0, "#2C2A78"], [0.6, "#A24C9E"], [1, "#FF9C86"]]} /><R id="hr-bulb" c="#FFE59A" /><R id="hr-lamp" c="#FFC777" o={0.8} /></defs>
    <rect x={-700} y={-300} width={2500} height={2600} fill="url(#hr-wall)" />{range(20).map((i) => <path key={i} d={`M${-640 + i * 124} -300V1500`} stroke="#FFD3E2" strokeWidth={26} opacity={0.09} />)}
    {/* window */}
    <g stroke={INK} strokeWidth={8} strokeLinejoin="round"><rect x={90} y={360} width={470} height={640} fill="#FFE9DC" /><rect x={122} y={392} width={406} height={576} fill="url(#hr-sky)" />
      <g stroke="none"><circle cx={400} cy={520} r={52} fill="#FFF6DA" /><circle cx={420} cy={508} r={46} fill="#5A3A94" />{range(16).map((i) => <circle key={i} cx={140 + rnd(i) * 370} cy={410 + rnd(i + 30) * 260} r={1.6 + rnd(i + 5) * 2.4} fill="#FFF" opacity={0.4 + 0.6 * Math.abs(Math.sin(t * 1.4 + i))} />)}
        {range(8).map((i) => { const h = 90 + rnd(i + 3) * 150; return <g key={i}><rect x={122 + i * 51} y={966 - h} width={52} height={h} fill="#3A2466" />{range(6).map((k) => rnd(i * 7 + k) > 0.5 && <rect key={k} x={132 + i * 51 + (k % 2) * 18} y={980 - h + Math.floor(k / 2) * 30} width={9} height={13} fill="#FFD98A" />)}</g>; })}</g>
      <path d="M325 392V968M122 680H528" fill="none" stroke="#FFE9DC" strokeWidth={18} /><path d="M325 392V968M122 680H528" fill="none" strokeWidth={3} opacity={0.5} />
      {[-1, 1].map((s) => <path key={s} d={s < 0 ? `M20 330H190Q${170 + noise(t * 0.6, 1) * 10} 640 120 1060H10Z` : `M640 330H466Q${486 + noise(t * 0.6, 2) * 10} 640 540 1060H652Z`} fill="#FFB2C6" />)}
      {[50, 86, 122].map((x, i) => <path key={x} d={`M${x} 336Q${x + 8} 700 ${x - 20 + i * 8} 1050M${660 - x} 336Q${652 - x} 700 ${680 - x - i * 8} 1050`} stroke="#D06A92" strokeWidth={8} fill="none" />)}<path d="M0 326H660" strokeWidth={22} /><path d="M0 326H660" stroke="#FFE59A" strokeWidth={10} /></g>
    {/* posters, shelf */}
    <g stroke={INK} strokeWidth={7} strokeLinejoin="round"><g transform="rotate(3 830 470)"><rect x={720} y={330} width={220} height={300} fill="#FFF1D8" /><circle cx={830} cy={450} r={64} fill="#F0708F" /><path d="M790 560H870M770 594H890" strokeWidth={12} /><path d="M810 470V410L858 400V458" fill="none" stroke="#FFF" strokeWidth={9} /></g><g transform="rotate(-4 1040 460)"><rect x={970} y={380} width={160} height={200} fill="#5CC8C0" /><path d="M1050 420L1070 470L1120 474L1080 506L1094 556L1050 528L1006 556L1020 506L980 474L1030 470Z" fill="#FFF1B8" /></g>
      <rect x={690} y={806} width={470} height={26} fill="#8A4A74" />{range(11).map((i) => <rect key={i} x={704 + i * 30} y={806 - 96 - rnd(i) * 44} width={28} height={96 + rnd(i) * 44} fill={BOOKS[i % 6]} strokeWidth={5} />)}<path d="M1070 804L1050 744H1130L1110 804Z" fill="#F4EBDD" /><path d="M1090 744Q1050 700 1066 660M1090 744Q1094 690 1090 640M1090 744Q1134 704 1120 660" stroke="#3FA57C" strokeWidth={13} fill="none" strokeLinecap="round" /></g>
    {/* fairy lights */}
    {[[-60, 250, 420, 300], [420, 300, 860, 220], [860, 220, 1240, 290]].map(([x, y, a, b], k) => <g key={k}><path d={`M${x} ${y}Q${(x + a) / 2} ${Math.max(y, b) + 90} ${a} ${b}`} fill="none" stroke={INK} strokeWidth={5} />{range(6).map((i) => { const u = (i + 0.5) / 6, m = [(x + a) / 2, Math.max(y, b) + 90], X = (1 - u) ** 2 * x + 2 * u * (1 - u) * m[0] + u * u * a, Y = (1 - u) ** 2 * y + 2 * u * (1 - u) * m[1] + u * u * b, g = 0.7 + 0.3 * Math.sin(t * 2.4 + i * 1.7 + k); return <g key={i}><circle cx={X} cy={Y + 16} r={62} fill="url(#hr-bulb)" opacity={g * 0.75} /><path d={`M${X} ${Y}q-13 14 0 32q13 -18 0 -32`} fill="#FFF1B8" stroke={INK} strokeWidth={3} /></g>; })}</g>)}
  </Plane>
  <Plane d={0.88}>
    {/* bed behind her */}
    <g stroke={INK} strokeWidth={9} strokeLinejoin="round"><path d="M560 1500V1010Q560 940 640 940H1500V1500Z" fill="#8D5BC0" /><path d="M612 1300V1044Q612 996 664 996H1500V1300Z" fill="#A778D8" /><path d="M470 1700V1330Q470 1260 560 1254H1600V1760H470Z" fill="#FFF1E6" /><path d="M470 1700V1420Q700 1370 940 1410T1600 1390V1760H470Z" fill="#FF8FA8" /><path d="M470 1560Q760 1500 1000 1560T1600 1530" fill="none" stroke="#D9597F" strokeWidth={9} /><path d="M700 1270Q690 1130 820 1140Q1010 1130 1010 1250Q1000 1300 860 1296Q720 1300 700 1270Z" fill="#FFF9F0" /><path d="M930 1286Q920 1170 1040 1176Q1200 1170 1190 1280Q1180 1320 1060 1316Q940 1320 930 1286Z" fill="#FFD25A" /></g>
    <rect x={-700} y={1560} width={2500} height={800} fill="#7A3F72" /><path d="M-700 1560H1800" stroke={INK} strokeWidth={8} /><ellipse cx={430} cy={1740} rx={620} ry={120} fill="#FFC9D4" stroke={INK} strokeWidth={8} /><ellipse cx={430} cy={1740} rx={520} ry={92} fill="none" stroke="#F0708F" strokeWidth={14} />
    <circle cx={60} cy={1080} r={420} fill="url(#hr-lamp)" opacity={0.8 + 0.06 * noise(t, 3)} /><g stroke={INK} strokeWidth={8} strokeLinejoin="round"><rect x={-60} y={1270} width={240} height={300} fill="#A778D8" /><path d="M-60 1400H180" /><path d="M60 1270V1150" strokeWidth={16} /><path d="M-24 1150L12 1010H108L144 1150Z" fill="#FFE59A" /></g>
  </Plane>
  <Plane>{behind}{children}</Plane>
  <Plane d={1.1} blend="screen"><Motes t={t} n={26} c="#FFD9A0" r={5} /></Plane>
</>;

// ============================================================ FIELD: Friday night game, light towers, bleachers
export const FIELD_LIGHT: Light = { side: 1, key: "#FFF0C8", rim: "#CFE2FF", amb: "#2C2A6E", dim: 0.06 };
const Tower: React.FC<{ x: number; t: number; s?: number }> = ({ x, t, s = 1 }) => <g transform={`translate(${x} 1000) scale(${s})`}><path d="M-12 0L-7 -700H7L12 0Z" fill="#3D4478" stroke={INK} strokeWidth={5} /><rect x={-130} y={-850} width={260} height={170} rx={10} fill="#2A2F5C" stroke={INK} strokeWidth={7} />
  {range(8).map((i) => <circle key={i} cx={-90 + (i % 4) * 60} cy={-806 + Math.floor(i / 4) * 80} r={25} fill="#FFFDF0" stroke="#8E9BD0" strokeWidth={5} />)}<circle cy={-766} r={430} fill="url(#fd-glow)" opacity={0.9 + 0.08 * noise(t * 2, x)} /></g>;
export const Field: React.FC<SetProps & { bench?: React.ReactNode }> = ({ t, behind, children, front, bench }) => <>
  <Plane d={0.35} blur={5}>
    <defs><G id="fd-sky" s={[[0, "#0E1140"], [0.55, "#2A2C82"], [1, "#6B58B8"]]} /><G id="fd-grass" s={[[0, "#2F9A5E"], [0.5, "#1F7A50"], [1, "#0F4A3E"]]} /><G id="fd-beam" s={[[0, "#FFF6D0", 0.5], [1, "#FFF6D0", 0]]} /><R id="fd-glow" c="#FFF6D8" /></defs>
    <rect x={-700} y={-300} width={2500} height={2600} fill="url(#fd-sky)" />{range(60).map((i) => <circle key={i} cx={rnd(i) * 1900 - 400} cy={rnd(i + 80) * 700 - 100} r={1.5 + rnd(i + 3) * 2.6} fill="#FFF" opacity={0.3 + 0.6 * Math.abs(Math.sin(t + i))} />)}
  </Plane>
  <Plane d={0.55} blur={5}>
    <Tower x={110} t={t} s={0.95} /><Tower x={960} t={t} s={0.95} />
    <g>{[[110, 200], [960, 880]].map(([a, b], i) => <path key={i} d={`M${a - 60} 260L${a + 60} 260L${b + 430} 1500H${b - 430}Z`} fill="url(#fd-beam)" opacity={0.5} />)}</g>
    {/* scoreboard */}
    <g stroke={INK} strokeWidth={8} strokeLinejoin="round"><path d="M430 1000V800M650 1000V800" strokeWidth={18} /><rect x={330} y={560} width={420} height={260} fill="#1B1F4A" /><rect x={330} y={560} width={420} height={66} fill="#1E5BB8" /></g><g fontFamily={font} fontWeight={900} textAnchor="middle"><text x={540} y={610} fontSize={39} fill="#FFF">HOME OF THE KINGS</text><text x={430} y={744} fontSize={112} fill="#FFD23F">21</text><text x={650} y={744} fontSize={112} fill="#FF7A6B">17</text><text x={540} y={796} fontSize={36} fill="#BFD0FF">FINAL</text></g>
    {/* bleachers full of people */}
    {range(6).reverse().map((r) => <g key={r}><rect x={-700} y={1168 - r * 52} width={2500} height={54} fill={mix("#4A4F96", "#232659", r / 6)} stroke={INK} strokeWidth={4} />{range(38).map((i) => { const k = i + r * 41, hop = Math.max(0, Math.sin(t * (4 + rnd(k) * 3) + k)) * 9 * (rnd(k + 5) > 0.5 ? 1 : 0.2), c = ["#1E5BB8", "#FFD23F", "#F0708F", "#E9EDF8", "#5CC8C0", "#E0812B"][Math.floor(rnd(k + 2) * 6)]; return rnd(k + 8) > 0.12 && <g key={i} transform={`translate(${-640 + i * 62 + rnd(k) * 20} ${1172 - r * 52 - hop})`}><path d="M-21 6Q-22 -32 0 -34Q22 -32 21 6Z" fill={dark(c, 0.36)} /><circle cy={-46} r={14.5} fill={dark(["#F5C6A2", "#8A5638", "#D59C6E"][k % 3], 0.3)} /><path d="M-15 -46A15 15 0 0 1 15 -46Q0 -58 -15 -46Z" fill="#1C1636" /></g>; })}</g>)}
    <rect x={-700} y={1216} width={2500} height={70} fill="#E9EDF8" stroke={INK} strokeWidth={6} />{range(9).map((i) => <text key={i} x={-560 + i * 300} y={1268} fontFamily={font} fontWeight={900} fontSize={48} fill="#1E5BB8">GO KINGS</text>)}
  </Plane>
  <Plane d={0.85}>
    <rect x={-700} y={1290} width={2500} height={1100} fill="url(#fd-grass)" /><path d="M-700 1290H1800" stroke={INK} strokeWidth={7} />
    {range(9).map((i) => i % 2 === 0 && <path key={i} d={poly([[540 + (i - 4.5) * 190, 1290], [540 + (i - 3.5) * 190, 1290], [540 + (i - 3.5) * 560, 2300], [540 + (i - 4.5) * 560, 2300]])} fill="#3FB56E" opacity={0.2} />)}
    {range(7).map((i) => <path key={i} d={poly([[534 + (i - 3) * 260, 1294], [546 + (i - 3) * 260, 1294], [562 + (i - 3) * 760, 2300], [518 + (i - 3) * 760, 2300]])} fill="#F3FFF4" opacity={0.7} />)}<path d="M-700 1400H1800" stroke="#F3FFF4" strokeWidth={10} opacity={0.6} />
    <ellipse cx={540} cy={1600} rx={760} ry={210} fill="url(#fd-glow)" opacity={0.28} />
    {bench}
  </Plane>
  <Plane>{behind}{children}</Plane>
  {front && <Plane d={1.25}>{front}</Plane>}
  <Plane d={1.1} blend="screen"><Motes t={t} n={34} c="#E6EEFF" /></Plane>
</>;
// a team bench with Cole's jacket-blue bag and his phone, lit when `on`
export const Bench: React.FC<{ t: number; x: number; y: number; on: number }> = ({ t, x, y, on }) => { const b = Math.max(0, t - on), buzz = b > 0 && b < 1.2 ? Math.sin(b * 70) * 3 : 0; return (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={8} strokeLinejoin="round"><path d="M-300 0V170M300 0V170" strokeWidth={26} /><rect x={-380} y={-26} width={760} height={48} rx={8} fill="#C98A52" /><path d="M-376 -14H376" stroke="#F0BC84" strokeWidth={8} />
    <path d="M-330 -30Q-340 -170 -240 -176H-90Q0 -170 -6 -30Z" fill="#1E5BB8" /><path d="M-250 -176Q-170 -260 -84 -176" fill="none" strokeWidth={16} /><text x={-168} y={-72} textAnchor="middle" stroke="none" fontFamily={font} fontWeight={900} fontSize={62} fill="#FFF">COLE</text>
    <g transform={`translate(${170 + buzz} -34)`}>{b > 0 && <circle cy={-60} r={240} fill="url(#fd-glow)" stroke="none" />}<path d="M-38 2L-28 -122Q-27 -134 -15 -134H37Q49 -134 48 -122L38 2Z" fill={b > 0 ? "#DFF3FF" : "#23264A"} strokeWidth={10} />{b > 0 && <path d="M-10 -98H30M-12 -74H18" stroke="#C2283F" strokeWidth={12} strokeLinecap="round" />}</g></g>); };

// ============================================================ PHONE CLOSE-UP: a chat, big enough to read in half a second
export type Bub = { at: number; me?: boolean; rows: string[]; c?: string; typing?: number }; // typing = seconds it takes to type itself in the box first
export const Chat: React.FC<{ t: number; from: number; title: string; sub: string; bubs: Bub[]; draft?: { from: number; to: number; rows: string[] }; tap?: number; head?: string; bg?: string; size?: number; scroll?: number }> = ({ t, from, title, sub, bubs, draft, tap, head = "#F0708F", bg = "#FFF6EC", size = 74, scroll = 0 }) => {
  const rise = easeOut(t, from, from + 0.35), px = 70, pw = 940, py = 340, drop = tap === undefined ? 0 : easeOut(t, tap + 0.02, tap + 0.3) * 1100, ph = 1800, fs = size, lh = fs * 1.14; let y = py + 330 - scroll;
  const shown = draft ? draft.rows.join("\n").slice(0, Math.floor(clamp((t - draft.from) / (draft.to - draft.from)) * draft.rows.join("\n").length)) : "", sent = tap !== undefined && t >= tap, inkd = !sent && shown;
  return <AbsoluteFill style={{ background: "#1B1440", overflow: "hidden" }}><svg viewBox="0 0 1080 1920" width={1080} height={1920}>
    <defs><G id="ch-bg" s={[[0, mix(head, "#2A1B66", 0.55)], [1, "#120C34"]]} /><G id="ch-hd" s={[[0, lite(head, 0.15)], [1, dark(head, 0.18)]]} /><R id="ch-glow" c={lite(head, 0.4)} o={0.7} /><clipPath id="ch-scr"><rect x={px + 26} y={py + 26} width={pw - 52} height={ph} rx={84} /></clipPath></defs>
    <rect width={1080} height={1920} fill="url(#ch-bg)" />{range(22).map((i) => <circle key={i} cx={rnd(i) * 1080 + noise(t * 0.4 + i, i) * 30} cy={rnd(i + 40) * 1920} r={20 + rnd(i + 7) * 60} fill={lite(head, 0.4)} opacity={0.1 + rnd(i + 2) * 0.12} />)}<circle cx={540} cy={900} r={900} fill="url(#ch-glow)" />
    <g transform={`translate(${noise(t * 0.6, 3) * 6} ${(1 - rise) * 900 + noise(t * 0.5, 8) * 6}) rotate(${-2 + noise(t * 0.4, 2) * 0.8 + (1 - rise) * 8} 540 1000)`} strokeLinejoin="round">
      <rect x={px + 12} y={py + 18} width={pw} height={ph} rx={108} fill="#07051C" opacity={0.5} /><rect x={px} y={py} width={pw} height={ph} rx={106} fill="#2C2850" stroke={INK} strokeWidth={10} /><path d={`M${px + 10} ${py + 700}V${py + 106}Q${px + 14} ${py + 12} ${px + 110} ${py + 10}H${px + 560}`} fill="none" stroke="#C9C6F2" strokeWidth={6} opacity={0.8} />
      <g clipPath="url(#ch-scr)"><rect x={px} y={py} width={pw} height={ph} fill={bg} />
        {bubs.map((b, i) => { const h = b.rows.length * lh + 60, w = Math.max(...b.rows.map((r) => r.length)) * fs * 0.545 + 90, yy = y; y += h + 34; if (t < b.at) return null; const k = spring(t, b.at, 0.4), c = b.c ?? (b.me ? head : "#E3E1F0"), x = b.me ? px + pw - 60 - w : px + 60; return (
          <g key={i} transform={`translate(${b.me ? x + w : x} ${yy + h}) scale(${Math.max(0.01, k)}) translate(${b.me ? -w : 0} ${-h})`}><rect y={9} width={w} height={h} rx={52} fill={INK} opacity={0.22} /><path d={b.me ? `M${w - 60} ${h - 30}Q${w - 8} ${h + 22} ${w + 24} ${h + 16}Q${w - 4} ${h - 16} ${w - 4} ${h - 70}Z` : `M60 ${h - 30}Q8 ${h + 22} -24 ${h + 16}Q4 ${h - 16} 4 ${h - 70}Z`} fill={c} stroke={INK} strokeWidth={7} /><rect width={w} height={h} rx={52} fill={c} stroke={INK} strokeWidth={7} /><path d={b.me ? `M${w - 60} ${h - 32}Q${w - 30} ${h + 4} ${w - 7} ${h - 62}V${h - 90}H${w - 90}Z` : `M60 ${h - 32}Q30 ${h + 4} 7 ${h - 62}V${h - 90}H90Z`} fill={c} />
            {b.rows.map((r, j) => <text key={j} x={45} y={30 + lh * (j + 0.8)} fontFamily={font} fontWeight={800} fontSize={fs} letterSpacing={-1.5} fill={b.me || b.c ? "#FFF" : INK}>{r}</text>)}</g>); })}
        <rect x={px} y={py} width={pw} height={270} fill="url(#ch-hd)" /><path d={`M${px} ${py + 270}H${px + pw}`} stroke={INK} strokeWidth={8} /><rect x={440} y={py + 46} width={200} height={40} rx={20} fill="#07051C" /><circle cx={px + 146} cy={py + 178} r={62} fill="#FFF6EC" stroke={INK} strokeWidth={7} /><path d={`M${px + 146} ${py + 186}m-30 26q30 -40 60 0M${px + 146} ${py + 164}m-20 0a20 20 0 1 0 40 0a20 20 0 1 0 -40 0`} fill={head} stroke={head} strokeWidth={10} strokeLinecap="round" />
        <text x={px + 236} y={py + 178} fontFamily={font} fontWeight={900} fontSize={70} fill="#FFF" letterSpacing={-1}>{title}</text><text x={px + 238} y={py + 236} fontFamily={font} fontWeight={700} fontSize={42} fill="#FFF" opacity={0.9}>{sub}</text>
        {draft && <g transform={`translate(0 ${90 + drop})`}><rect x={px} y={1010} width={pw} height={900} fill="#D9D4EC" /><path d={`M${px} 1010H${px + pw}`} stroke={INK} strokeWidth={7} /><rect x={px + 50} y={1040} width={690} height={draft.rows.length * lh + 54} rx={50} fill="#FFF" stroke={INK} strokeWidth={7} />
          {(inkd ? shown.split("\n") : [""]).map((r, j, A) => <g key={j}><text x={px + 90} y={1062 + lh * (j + 0.8)} fontFamily={font} fontWeight={800} fontSize={fs * 0.92} letterSpacing={-1.5} fill={INK}>{r}{j === A.length - 1 && Math.floor(t * 3) % 2 === 0 ? "|" : ""}</text></g>)}
          <g transform={`translate(${px + pw - 110} ${1110}) scale(${1 + 0.05 * Math.sin(t * 6)})`}><circle r={66} fill={head} stroke={INK} strokeWidth={8} /><path d="M-26 -30L36 0L-26 30L-14 0Z" fill="#FFF" /></g></g>}
      </g>
      {tap !== undefined && (() => { const k = easeOut(t, tap - 0.45, tap - 0.05), o = easeOut(t, tap + 0.12, tap + 0.5), d = Math.abs(t - tap) < 0.09 ? 16 : 0; return <g transform={`translate(${lerp(1260, 1055, k) + o * 160} ${lerp(1940, 1125 + d, k) + o * 260}) rotate(-24)`}>
        <path d="M-140 560Q0 510 140 560L230 1300H-230Z" fill="#E0812B" stroke={INK} strokeWidth={12} /><path d="M-150 545Q0 490 152 545L160 640Q0 590 -156 640Z" fill="#B9611A" stroke={INK} strokeWidth={12} /><g transform="translate(-68 560)"><Hand at={[0, 0]} h={180} s="point" k={4.6} c="@NOAH" lit={{ dx: -0.8, dy: -0.5, l: DAY } as any} side={1} mirror={1} /></g></g>; })()}
    </g></svg>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 85% 75% at 50% 48%, rgba(8,5,30,0) 55%, rgba(8,5,30,.6) 100%)" }} />
  </AbsoluteFill>;
};
// a fan of bills for the hand of an Actor (holdL / holdR)
export const Cash: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">{[-34, -12, 10, 32].map((a, i) => <g key={a} transform={`rotate(${a})`}><rect x={-34} y={0} width={68} height={136} rx={5} fill={i % 2 ? "#6FCB7E" : "#8FE09A"} /><rect x={-24} y={10} width={48} height={116} fill="none" stroke="#2F8A4C" strokeWidth={3} /><text x={0} y={104} transform="rotate(180 0 90)" textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={36} fill="#1F6B3A" stroke="none">50</text></g>)}</g>;
