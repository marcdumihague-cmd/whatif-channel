// HQ hospital sets: Corridor, Gurney, Ward, FlatlineInsert. Vertices of the corridor and of the ward's floor/ceiling go
// through the same formula as `Plane` with d = Z0 / depth, so real perspective and the planes always agree.
import React, { ReactNode } from "react";
import { Cam, CamCtx, clamp, dark, INK, lerp, lite, mix, noise, Plane, rnd } from "./core";

type Pt = [number, number];
const FONT = "'Liberation Sans', Arial, Helvetica, sans-serif";
const f1 = (n: number) => n.toFixed(1);
const pts = (a: Pt[]) => a.map((p) => f1(p[0]) + "," + f1(p[1])).join(" ");
const useUid = () => React.useId().replace(/:/g, "");
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

// ---------- perspective ----------
// X, Y = px from the vanishing point (540, 960) as they measure at d = 1; z = metres from the lens (actors stand at Z0)
export const Z0 = 3.2;
const NEAR = 1.05, FY = 730, CY = -810, WX = 700;
const proj = (c: Cam) => (X: number, Y: number, z: number): Pt => {
  const d = Z0 / Math.max(z, NEAR), k = (1 + (c.z - 1) * d) * d;
  return [540 + k * (X - (c.x - 540)), 960 + k * (Y - (c.y - 960))];
};
const scaleAt = (c: Cam, z: number) => { const d = Z0 / Math.max(z, NEAR); return (1 + (c.z - 1) * d) * d; };

// ================================================================ CORRIDOR
const CELL = 5;
const PAPER = ["#FFF6DC", "#FFD9A8", "#BFE6E8", "#F7B9B0", "#FFFFFF", "#D9E8B4", "#CFC6F2"];

const corridorArt = (c: Cam, t: number, speed: number, emergency: boolean, id: string) => {
  const P = proj(c), S = (z: number) => scaleAt(c, z), dist = t * speed;
  const zEnd = 15 + 11 * Math.exp(-Math.abs(dist) / 30) * (speed ? 1 : 0.35);
  const cool = (col: string) => (emergency ? mix(col, "#0E1650", 0.42) : col);
  const FOG = emergency ? "#8FA4F0" : "#DCEBF0";
  const F = (col: string, z: number) => mix(cool(col), FOG, 0.62 * clamp((z - 3.4) / (zEnd - 2)) ** 0.8); // air between us and the thing
  const lw = (z: number) => Math.max(0.7, 4.2 * Math.min(1.5, S(z)));
  const out: ReactNode[] = []; let key = 0;
  const poly = (p: Pt[], fill: string, w = 0, o = 1, stroke?: string) => { out.push(<polygon key={key++} points={pts(p)} fill={fill} opacity={o === 1 ? undefined : o} stroke={w ? stroke ?? INK : undefined} strokeWidth={w || undefined} strokeLinejoin="round" />); };
  const line = (p: Pt[], w: number, col = INK, o = 1) => { out.push(<polyline key={key++} points={pts(p)} fill="none" stroke={col} strokeWidth={w} opacity={o === 1 ? undefined : o} strokeLinejoin="round" strokeLinecap="round" />); };
  // quad on a side wall (s = -1 left, 1 right), `out_` px in front of the wall
  const wall = (s: number, z1: number, z2: number, y1: number, y2: number, out_ = 0): Pt[] => { const X = s * (WX - out_); return [P(X, y1, z1), P(X, y1, z2), P(X, y2, z2), P(X, y2, z1)]; };
  const wq = (s: number, z1: number, z2: number, y1: number, y2: number, fill: string, ink = 0, o = 1, out_ = 0) => { if (z2 > NEAR && z1 < zEnd) poly(wall(s, z1, Math.min(z2, zEnd), y1, y2, out_), fill, ink ? lw((Math.max(z1, NEAR) + z2) / 2) * ink : 0, o); };
  const flat = (Y: number, x1: number, x2: number, z1: number, z2: number, fill: string, ink = 0, o = 1) => { if (z2 > NEAR && z1 < zEnd) { const b = Math.min(z2, zEnd); poly([P(x1, Y, z1), P(x1, Y, b), P(x2, Y, b), P(x2, Y, z1)], fill, ink ? lw((Math.max(z1, NEAR) + b) / 2) * ink : 0, o); } };
  const face = (x1: number, x2: number, y1: number, y2: number, z: number, fill: string, ink = 0, o = 1) => { if (z > NEAR && z < zEnd) poly([P(x1, y1, z), P(x2, y1, z), P(x2, y2, z), P(x1, y2, z)], fill, ink ? lw(z) * ink : 0, o); };
  const at = (X: number, Y: number, z: number, art: ReactNode, o = 1) => { if (z > NEAR + 0.25 && z < zEnd) { const [x, y] = P(X, Y, z); out.push(<g key={key++} transform={`translate(${f1(x)} ${f1(y)}) scale(${S(z).toFixed(4)})`} opacity={o}>{art}</g>); } };
  // a box standing in the corridor, seen from the axis: side facing us, front face, top
  const box = (x1: number, x2: number, y1: number, y2: number, z1: number, z2: number, col: string, ink = 1) => {
    const zm = (Math.max(z1, NEAR) + z2) / 2, xi = Math.abs(x1) < Math.abs(x2) ? x1 : x2;
    if (z2 <= NEAR || z1 >= zEnd) return;
    if (y1 > 0) flat(y1, x1, x2, z1, z2, F(lite(col, 0.34), zm), ink);
    if (y2 < 0) flat(y2, x1, x2, z1, z2, F(dark(col, 0.42), zm), ink);
    poly([P(xi, y1, z1), P(xi, y1, z2), P(xi, y2, z2), P(xi, y2, z1)], F(lite(col, 0.1), zm), lw(zm) * ink);
    face(x1, x2, y1, y2, z1, F(dark(col, 0.24), z1), ink);
  };
  const i0 = Math.floor((dist + NEAR) / CELL) - 1, i1 = Math.ceil((dist + zEnd) / CELL);

  // --- big surfaces ---
  const n = NEAR;
  const e = { l: P(-WX, 0, zEnd)[0], r: P(WX, 0, zEnd)[0], f: P(0, FY, zEnd)[1], c: P(0, CY, zEnd)[1], nl: P(-WX, 0, n)[0], nr: P(WX, 0, n)[0], nf: P(0, FY, n)[1], nc: P(0, CY, n)[1] };
  const g = (gid: string, x1: number, y1: number, x2: number, y2: number, st: [number, string][]) => <linearGradient key={gid} id={id + gid} gradientUnits="userSpaceOnUse" x1={x1} y1={y1} x2={x2} y2={y2}>{st.map(([o, col], i) => <stop key={i} offset={o} stopColor={cool(col)} />)}</linearGradient>;
  const X1 = (s: number, z: number) => P(s * WX, 0, z)[0];
  const defs = (
    <defs key="defs">
      {g("wl", X1(-1, zEnd), 0, X1(-1, 1.7), 0, [[0, "#E4EDEC"], [0.22, "#C9DADB"], [0.5, "#9DB4C2"], [1, "#566A8E"]])}
      {g("wr", X1(1, zEnd), 0, X1(1, 1.7), 0, [[0, "#EFEDE4"], [0.22, "#DAD8D0"], [0.5, "#B9B1BA"], [1, "#6E6890"]])}
      {g("ll", X1(-1, zEnd), 0, X1(-1, 1.7), 0, [[0, "#A9D0CE"], [0.25, "#6FAEB2"], [0.55, "#46878F"], [1, "#2B5470"]])}
      {g("lr", X1(1, zEnd), 0, X1(1, 1.7), 0, [[0, "#B7D6CF"], [0.25, "#7DB5B2"], [0.55, "#528E92"], [1, "#355A74"]])}
      {g("fl", 0, e.f, 0, P(0, FY, 2)[1], [[0, "#E3EDEB"], [0.12, "#C3D6DA"], [0.4, "#8FAEBB"], [0.75, "#5F7F98"], [1, "#46607F"]])}
      {g("cl", 0, e.c, 0, P(0, CY, 2)[1], [[0, "#E6EEEE"], [0.2, "#C6D3DA"], [0.55, "#93A4B8"], [1, "#5D6B8C"]])}
      <linearGradient id={id + "warm"} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE9B0" /><stop offset="0.55" stopColor="#FFC477" /><stop offset="1" stopColor="#F08F55" /></linearGradient>
      <linearGradient id={id + "glass"} x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#F3FFFF" /><stop offset="0.5" stopColor="#A9DDE6" /><stop offset="1" stopColor="#6FA9BE" /></linearGradient>
      <radialGradient id={id + "glow"}><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.95" /><stop offset="0.3" stopColor={emergency ? "#C9D6FF" : "#F4FBFF"} stopOpacity="0.45" /><stop offset="1" stopColor={emergency ? "#7F9BFF" : "#DDF2FF"} stopOpacity="0" /></radialGradient>
      <radialGradient id={id + "red"}><stop offset="0" stopColor="#FF6A5A" stopOpacity="0.95" /><stop offset="0.35" stopColor="#FF2B3E" stopOpacity="0.5" /><stop offset="1" stopColor="#FF1838" stopOpacity="0" /></radialGradient>
      <linearGradient id={id + "sheen"} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.5" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
      <clipPath id={id + "floor"}><polygon points={pts([P(-WX, FY, n), P(-WX, FY, zEnd), P(WX, FY, zEnd), P(WX, FY, n)])} /></clipPath>
    </defs>
  );
  const LOW = 150; // top of the coloured lower wall
  poly([P(-WX, CY, n), P(-WX, CY, zEnd), P(WX, CY, zEnd), P(WX, CY, n)], `url(#${id}cl)`);
  poly(wall(-1, n, zEnd, CY, LOW), `url(#${id}wl)`); poly(wall(1, n, zEnd, CY, LOW), `url(#${id}wr)`);
  poly(wall(-1, n, zEnd, LOW, FY), `url(#${id}ll)`); poly(wall(1, n, zEnd, LOW, FY), `url(#${id}lr)`);
  poly([P(-WX, FY, n), P(-WX, FY, zEnd), P(WX, FY, zEnd), P(WX, FY, n)], `url(#${id}fl)`);

  const lights: { z: number; on: number }[] = [];
  for (let i = i1; i >= i0; i--) { const z = i * CELL - dist + 2.6; if (z > -1 && z < zEnd - 1) lights.push({ z, on: emergency && ((i % 5) + 5) % 5 === 3 ? (noise(t * 13, i) > -0.1 ? 1 : 0.35) : 1 }); }

  // --- end wall: theatre doors ---
  const endArt = (mirror: boolean) => {
    const people = Math.sin(t * 0.9) * 26, dcol = F("#5E9AA8", zEnd * 0.8);
    return (
      <g>
        <rect x={-WX} y={CY} width={2 * WX} height={FY - CY} fill={F("#CFE0E2", zEnd * 0.8)} />
        <rect x={-WX} y={LOW} width={2 * WX} height={FY - LOW} fill={F("#8CC0C0", zEnd * 0.8)} />
        <rect x={-450} y={-470} width={900} height={1200} fill={F("#3E6C80", zEnd * 0.8)} />
        {[-1, 1].map((s) => (
          <g key={s}>
            <rect x={s < 0 ? -420 : 6} y={-440} width={414} height={1170} fill={dcol} stroke={F(INK, zEnd * 0.7)} strokeWidth={9} />
            <rect x={s < 0 ? -330 : 96} y={-330} width={234} height={430} rx={60} fill={emergency ? "#FFD9CC" : "#FFFDF0"} stroke={F("#2C5064", zEnd * 0.7)} strokeWidth={16} />
            <path d={`M${s * 212 + people * s - 60} 100 q4 -120 34 -150 q-22 -90 28 -96 q52 4 32 94 q34 30 40 152 Z`} fill={F("#7FB3BE", zEnd)} opacity={0.75} />
            <rect x={s < 0 ? -396 : 30} y={470} width={366} height={210} fill={F("#C4D3D8", zEnd * 0.8)} stroke={F(INK, zEnd)} strokeWidth={5} />
            <rect x={s < 0 ? -90 : 50} y={150} width={40} height={170} rx={14} fill={F("#E8F0F2", zEnd * 0.8)} stroke={F(INK, zEnd)} strokeWidth={5} />
          </g>
        ))}
        {!mirror && <><rect x={-470} y={-720} width={940} height={200} rx={24} fill={emergency ? "#E0283C" : "#D8434A"} stroke={F(INK, zEnd * 0.5)} strokeWidth={10} /><text y={-570} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={148} letterSpacing={14} fill="#FFF6EE">SURGERY</text></>}
        <rect x={-640} y={-260} width={120} height={300} rx={10} fill={F("#F7E7BE", zEnd * 0.8)} /><rect x={520} y={-300} width={130} height={190} rx={10} fill={F("#BFE6E8", zEnd * 0.8)} />
      </g>
    );
  };
  const [ex, ey] = P(0, 0, zEnd), es = S(zEnd);

  // --- floor: reflections first, then joints, stripes and light pools ---
  out.push(<g key={key++} clipPath={`url(#${id}floor)`}>{(() => {
    const keep = out.length; // collect into the same array, then lift the slice into this group
    const M = (y: number) => 2 * FY - y;
    out.push(<g key={key++} opacity={0.5} transform={`translate(${f1(ex)} ${f1(ey)}) scale(${es.toFixed(4)}) translate(0 ${2 * FY}) scale(1 -1)`}>{endArt(true)}</g>);
    for (let i = i1; i >= i0; i--) {
      const z = i * CELL - dist, v = ((i % 4) + 4) % 4;
      for (const s of [-1, 1]) wq(s, z, z + CELL, M(LOW), FY, F(s < 0 ? "#3F8790" : "#4D8C92", z + 2), 0, 0.42);
      wq(-1, z + 1.25, z + 2.55, M(-430), FY, F("#D8B48A", z + 2), 0, 0.5); wq(1, z + 3, z + 4.3, M(-430), FY, v % 2 === 0 ? "#FFC27A" : F("#D8B48A", z + 3), 0, v % 2 === 0 ? 0.75 : 0.5);
      face(-WX, -WX + 52, M(CY), FY, z, F("#E9F0F0", z), 0, 0.4); face(WX - 52, WX, M(CY), FY, z, F("#F3EEE2", z), 0, 0.4);
    }
    for (const l of lights) {
      flat(M(CY), -300, 300, l.z - 1.35, l.z + 1.35, "#FFFFFF", 0, 0.2 * l.on); flat(M(CY), -215, 215, l.z - 1, l.z + 1, "#FFFFFF", 0, 0.62 * l.on);
    }
    return out.splice(keep);
  })()}</g>);
  for (const [x, w, col] of [[-560, 34, "#E2574C"], [-510, 34, "#F2B544"], [-460, 34, "#3E8FD0"]] as const) flat(FY, x, x + w, n, zEnd, cool(col), 0, 0.85);
  for (const x of [-350, 0, 350]) line([P(x, FY, n), P(x, FY, zEnd)], 2, cool("#4F6C86"), 0.35);
  for (let q = Math.ceil((dist + n) / 1.25); q * 1.25 - dist < zEnd; q++) { const z = q * 1.25 - dist; line([P(-WX, FY, z), P(WX, FY, z)], lw(z) * 0.55, cool("#4F6C86"), 0.42); }
  // light streaks polished into the floor
  for (let i = i1; i >= i0; i--) {
    const z = i * CELL - dist, v = ((i % 4) + 4) % 4;
    flat(FY, 60, 400, z + 0.4, z + 0.62, "#FFFFFF", 0, 0.22); flat(FY, -300, 40, z + 3.7, z + 3.84, "#FFFFFF", 0, 0.2);
    if (v === 1) { flat(FY, 200, 310, z + 1.4, z + 2.5, cool("#E2574C"), 0, 0.8); flat(FY, 90, 420, z + 1.77, z + 2.13, cool("#E2574C"), 0, 0.8); }
    if (v === 3) { flat(FY, -140, 140, z + 1.5, z + 1.7, "#FFFFFF", 0, 0.7); if (z + 2.6 > NEAR) poly([P(-60, FY, z + 1.7), P(60, FY, z + 1.7), P(60, FY, z + 2.5), P(130, FY, z + 2.5), P(0, FY, z + 3.1), P(-130, FY, z + 2.5), P(-60, FY, z + 2.5)], "#FFFFFF", 0, 0.7); }
    // warm light falling out of the open door
    if (v % 2 === 0 && z + 4.4 > NEAR) { poly([P(WX, FY, z + 3), P(WX, FY, z + 4.3), P(-260, FY, z + 3.5), P(-260, FY, z + 1.7)], "#FF9E45", 0, 0.42); poly([P(WX, FY, z + 3.15), P(WX, FY, z + 4.15), P(140, FY, z + 3.75), P(140, FY, z + 2.5)], "#FFC266", 0, 0.6); }
  }
  flat(FY, -WX, -WX + 70, n, zEnd, "#0E1838", 0, 0.28); flat(FY, WX - 70, WX, n, zEnd, "#0E1838", 0, 0.28); // contact shadow

  // --- ceiling ---
  for (const x of [-440, -220, 0, 220, 440]) line([P(x, CY, n), P(x, CY, zEnd)], 2, cool("#6A7A98"), 0.5);
  for (let q = Math.ceil((dist + n) / 1.25); q * 1.25 - dist < zEnd; q++) { const z = q * 1.25 - dist; line([P(-WX, CY, z), P(WX, CY, z)], lw(z) * 0.5, cool("#6A7A98"), 0.5); }
  for (const s of [-1, 1]) { flat(CY, s * WX, s * 610, n, zEnd, cool("#55658A"), 0, 0.55); flat(CY + 2, s * 604, s * 584, n, zEnd, emergency ? "#FF7A72" : "#FFE7B8", 0, 0.85); } // cove light

  out.push(<g key={key++} transform={`translate(${f1(ex)} ${f1(ey)}) scale(${es.toFixed(4)})`}>{endArt(false)}</g>);
  out.push(<ellipse key={key++} cx={ex} cy={ey - 20} rx={es * 1700} ry={es * 1500} fill={`url(#${id}glow)`} opacity={0.62} />);

  // --- cells, far to near ---
  for (let i = i1; i >= i0; i--) {
    const z = i * CELL - dist, v = ((i % 4) + 4) % 4;
    if (z > zEnd || z + CELL < NEAR) continue;
    const L = lights.find((l) => Math.abs(l.z - z - 2.6) < 0.01);
    for (const s of [-1, 1]) {
      // scallops of light under the panel: cel-shaded, three steps
      for (const [half, deep, o] of [[2.4, 1.02, 0.26], [1.75, 0.74, 0.26], [1.05, 0.4, 0.3]] as const) {
        const a: Pt[] = []; for (let q = 0; q <= 14; q++) { const u = q / 7 - 1, zz = z + 2.6 + u * half; if (zz > zEnd) break; a.push(P(s * WX, CY + 1180 * deep * Math.sqrt(Math.max(0, 1 - u * u)) ** 1.3, zz)); }
        if (a.length > 3) poly(a, emergency ? "#A9BCFF" : s < 0 ? "#F2FBFF" : "#FFF6E0", 0, o * (L?.on ?? 1));
      }
      if (emergency && v % 2 === 1) { const a = Math.max(0, Math.sin(t * 7 + i * 1.7 + (s > 0 ? 1.4 : 0))) ** 1.5; for (const [half, deep] of [[2.2, 1.2], [1.2, 0.7]] as const) { const q = range(13).map((k): Pt => { const u = k / 6 - 1; return P(s * WX, CY + 1000 * deep * Math.sqrt(1 - u * u), Math.min(zEnd, z + 0.4 + u * half)); }); poly(q, "#FF2440", 0, 0.42 * a); } }
      for (const q of [1.25, 2.5, 3.75]) line([P(s * WX, LOW, z + q), P(s * WX, FY, z + q)], lw(Math.max(NEAR, z + q)) * 0.4, cool("#2F5E70"), 0.5);
      wq(s, z, z + CELL, 640, FY, F("#2B4260", z + 2.5)); wq(s, z, z + CELL, 640, 652, F("#7FA6B4", z + 2.5));
      wq(s, z, z + CELL, LOW - 12, LOW + 10, F("#F4F1E4", z + 2.5), 0.35);
    }
    // LEFT: room door, flag sign, notice board
    const door = (s: number, a: number, b: number, open: boolean, num: string) => {
      wq(s, a - 0.17, b + 0.17, -500, FY, F("#DDE5E6", a + 0.6), 0.9); wq(s, a - 0.17, b + 0.17, -500, -480, F("#FFFFFF", a + 0.6));
      if (open) {
        wq(s, a, b, -430, FY, `url(#${id}warm)`, 0.9);
        wq(s, a + 0.55, b - 0.1, -330, 60, "#FFF3CE", 0, 0.9); wq(s, a + 0.8, a + 0.87, -330, 60, "#E58F55"); wq(s, a + 0.55, b - 0.1, -140, -126, "#E58F55"); // window inside the room
        wq(s, a + 0.4, b, 330, 520, "#C4604C", 0, 0.75); wq(s, a + 0.5, b, 270, 340, "#FFF1D8", 0, 0.9); // a bed in there
        wq(s, a, a + 0.13, -430, FY, "#7C3F4C", 0, 0.65); wq(s, a, b, -430, -395, "#7C3F4C", 0, 0.4);
      } else {
        wq(s, a, b, -430, FY, F("#C98F62", a + 0.6), 1); wq(s, a, a + 0.12, -430, FY, F("#7E4B46", a), 0, 0.7); wq(s, a, b, -430, -400, F("#7E4B46", a), 0, 0.6);
        wq(s, a + 0.12, a + 0.5, -400, FY, F("#E2AE7C", a), 0, 0.55);
        wq(s, a + 0.72, a + 1.05, -290, 120, `url(#${id}glass)`, 0.9); wq(s, a + 0.78, a + 0.86, -270, 60, "#FFFFFF", 0, 0.75); wq(s, a + 0.72, a + 1.05, -100, -86, F("#F4FFFF", a + 1), 0, 0.6);
        wq(s, a + 0.05, b - 0.05, 520, 690, F("#C9D5DA", a + 0.6), 0.6); wq(s, a + 0.05, b - 0.05, 520, 536, F("#FFFFFF", a + 0.6), 0, 0.8);
        wq(s, a + 0.16, a + 0.3, 90, 270, F("#DCE6EA", a), 0.6); wq(s, a + 0.18, a + 0.52, 158, 184, F("#F6FBFC", a), 0.6, 1, 34);
      }
      wq(s, a + 0.45, a + 0.75, -590, -535, open ? "#FFCB5C" : emergency ? "#FF5A4E" : F("#FF8A5C", a), 0.7, 1, 12);
      at(s * WX, -500, a - 0.24, <g><rect x={s < 0 ? 0 : -190} y={-78} width={190} height={150} rx={12} fill={F("#23527A", a)} stroke={INK} strokeWidth={4.5} /><rect x={s < 0 ? 0 : -190} y={-78} width={190} height={26} rx={8} fill={F(open ? "#F2B544" : "#58B7C4", a)} /><text x={s < 0 ? 95 : -95} y={46} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={82} fill="#F4FBFF">{num}</text></g>);
    };
    const rail = (s: number, a: number, b: number) => {
      wq(s, a, b, 262, 300, "#0E1838", 0, 0.25); wq(s, a, b, 180, 236, F("#C27E4C", (a + b) / 2), 0.7, 1, 46); wq(s, a, b, 180, 194, F("#F6C48C", (a + b) / 2), 0, 0.95, 46);
      wq(s, a, b, 430, 505, F("#D7E2E4", (a + b) / 2), 0.7, 1, 22); wq(s, a, b, 430, 446, "#FFFFFF", 0, 0.7, 22); wq(s, a, b, 488, 505, F("#7D98A8", (a + b) / 2), 0, 0.8, 22);
    };
    const num = 200 + ((((i * 2) % 40) + 40) % 40);
    // right wall, far part of the cell first
    door(1, z + 3, z + 4.3, v % 2 === 0, String(num + 1));
    // LEFT far: notice board / poster / glass cabinet
    rail(-1, z + 2.85, z + CELL); rail(1, z + 0.1, z + 2.75);
    if (v % 2 === 0) {
      wq(-1, z + 3.2, z + 4.6, -340, 90, F("#8A5A3C", z + 3.9), 1, 1, 14); wq(-1, z + 3.25, z + 4.55, -322, 72, F("#D9A873", z + 3.9), 0, 1, 14);
      for (let k = 0; k < 9; k++) { const a = z + 3.32 + (k % 3) * 0.41 + rnd(k + i) * 0.05, y = -300 + Math.floor(k / 3) * 124 + rnd(k * 3 + i) * 14; wq(-1, a, a + 0.3, y, y + 98 - rnd(k) * 24, F(PAPER[(k + i + 70) % 7], z + 3.9), 0.4, 1, 14); wq(-1, a + 0.04, a + 0.22, y + 18, y + 26, F("#5C6C88", z + 3.9), 0, 0.8, 14); wq(-1, a + 0.04, a + 0.26, y + 38, y + 44, F("#5C6C88", z + 3.9), 0, 0.5, 14); wq(-1, a + 0.04, a + 0.18, y + 54, y + 60, F("#5C6C88", z + 3.9), 0, 0.5, 14); }
    } else {
      wq(-1, z + 3.25, z + 3.75, -250, 60, F("#D8404A", z + 3.5), 1, 1, 60); wq(-1, z + 3.32, z + 3.68, -190, 30, F("#FBEFE6", z + 3.5), 0.5, 1, 60); wq(-1, z + 3.46, z + 3.54, -160, 0, "#E2353F", 0, 1, 60); wq(-1, z + 3.38, z + 3.62, -100, -62, "#E2353F", 0, 1, 60); // AED cabinet
      face(-WX, -WX + 60, -250, 60, z + 3.25, F("#A32B40", z + 3.3), 0.9);
      wq(-1, z + 4.05, z + 4.75, -380, 60, F("#2F6E86", z + 4.4), 0.9, 1, 10); wq(-1, z + 4.1, z + 4.7, -360, -150, F("#F6D9A2", z + 4.4), 0, 1, 10); wq(-1, z + 4.14, z + 4.66, -120, -98, "#F4FBFF", 0, 0.9, 10); wq(-1, z + 4.14, z + 4.5, -70, -58, "#F4FBFF", 0, 0.6, 10); wq(-1, z + 4.14, z + 4.6, -40, -28, "#F4FBFF", 0, 0.6, 10);
    }
    // RIGHT near: framed picture and dispenser above the rail
    wq(1, z + 1.55, z + 2.45, -330, 40, F("#F5EFE2", z + 2), 1, 1, 14); wq(1, z + 1.63, z + 2.37, -300, 10, F(["#E79A62", "#5FA5B8", "#C9708A", "#7FAF78"][v], z + 2), 0.4, 1, 14); wq(1, z + 1.63, z + 2.37, -120, 10, F(["#8C4B5E", "#2F6480", "#6C4478", "#3F7462"][v], z + 2), 0, 1, 14); wq(1, z + 1.85, z + 2.05, -250, -170, "#FFF3CE", 0, 0.9, 14);
    wq(1, z + 0.95, z + 1.15, -120, 80, F("#F4FAFB", z + 1), 0.9, 1, 50); face(WX - 50, WX, -120, 80, z + 0.95, F("#B9CAD4", z + 1), 0.9); wq(1, z + 0.99, z + 1.11, -20, 60, F("#58B7C4", z + 1), 0, 1, 50);
    // props on the floor, always hugging a wall
    const sh = (s: number, a: number, b: number, w: number) => flat(FY, s * WX, s * (WX - w), a, b, "#0C1638", 0, 0.34);
    if (v === 0) { // supply trolley
      sh(1, z + 1, z + 2.6, 300);
      for (const y of [560, 330, 100]) { box(WX - 60, WX - 250, y, y + 22, z + 1.2, z + 2.4, "#C6D6DE", 0.8); for (let k = 2; k >= 0; k--) { const a = z + 1.28 + k * 0.38; box(WX - 80, WX - 235, y - [120, 86, 104][(k + y) % 3], y, a, a + 0.3, ["#E7A84E", "#5CA7C2", "#E9EEF0", "#D9675C", "#7DB78C"][(k + Math.round(y / 100)) % 5], 0.7); } }
      for (const zz of [2.4, 1.2]) for (const x of [WX - 60, WX - 250]) if (z + zz > NEAR) line([P(x, 60, z + zz), P(x, 690, z + zz)], lw(z + zz) * 2.2, F("#8FA6B4", z + zz));
      for (const x of [WX - 60, WX - 250]) at(x, FY - 22, z + 1.2, <g><circle r={26} fill={F("#2C3450", z + 1)} stroke={INK} strokeWidth={4} /><circle r={9} fill="#B9CAD4" /></g>);
    }
    if (v === 1) { sh(1, z + 0.9, z + 2.5, 330); at(WX - 215, FY, z + 1.6, <Wheelchair k={(c1) => F(c1, z + 1.6)} />); }
    if (v === 2) { // waiting chairs
      sh(1, z + 0.6, z + 2.8, 290);
      for (let k = 2; k >= 0; k--) { const a = z + 0.75 + k * 0.68, col = ["#E48A54", "#3F9AA6", "#E48A54"][k]; box(WX - 30, WX - 250, 380, 420, a, a + 0.56, col, 0.9); box(WX - 14, WX - 54, 70, 372, a + 0.02, a + 0.54, col, 0.9); if (a > NEAR) for (const x of [WX - 60, WX - 235]) line([P(x, 420, a + 0.1), P(x, FY, a + 0.1)], lw(a) * 2, F("#54688A", a)); }
      at(WX - 170, 380, z + 1.55, <g><path d="M-70 0 L-40 -16 L72 -10 L58 8 Z" fill="#FFF6DC" stroke={INK} strokeWidth={4} /><path d="M-52 -4 L-30 -13 L10 -10 L0 0 Z" fill="#D9675C" /></g>);
    }
    if (v === 3) { sh(1, z + 0.8, z + 2.2, 260); at(WX - 150, FY, z + 1.3, <Plant sway={noise(t * 0.8, i) * 3} k={(c1) => F(c1, z + 1.3)} />); }
    if (v === 1) { sh(-1, z + 3, z + 4.2, 260); at(-WX + 150, FY, z + 3.6, <DripStand t={t} seed={i} k={(c1) => F(c1, z + 3.6)} />); }
    if (v === 3) { // linen cart
      sh(-1, z + 3, z + 4.8, 330); box(-WX + 30, -WX + 260, 130, 660, z + 3.2, z + 4.5, "#4E7FA8"); box(-WX + 20, -WX + 272, 96, 136, z + 3.15, z + 4.55, "#DDE7EA");
      at(-WX + 148, 100, z + 3.4, <g><path d="M-112 0 Q-120 -46 -66 -50 Q-40 -84 8 -64 Q60 -84 84 -46 Q122 -36 112 0 Z" fill={F("#FBF7EE", z + 3.4)} stroke={INK} strokeWidth={5} /><path d="M-66 -50 Q-30 -30 -34 0 M8 -64 Q30 -36 20 -6 M84 -46 Q60 -30 62 -4" fill="none" stroke={F("#8FA0C0", z + 3)} strokeWidth={5} strokeLinecap="round" /></g>);
    }
    door(-1, z + 1.25, z + 2.55, false, String(num));
    rail(-1, z + 0.1, z + 1.05);

    // ceiling furniture
    at(330, CY, z + 1.2, <g><path d="M-34 0 h68 l-8 20 h-52 Z" fill="#E9F0F2" stroke={INK} strokeWidth={4} /><circle cy={22} r={9} fill={Math.sin(t * 5 + i) > 0.6 ? "#FF4A4A" : "#7A2A3C"} /></g>);
    flat(CY + 1, -520, -330, z + 0.5, z + 1.2, F("#5C6B8C", z + 1), 0.7); for (let k = 0; k < 4; k++) flat(CY + 1, -505, -345, z + 0.56 + k * 0.16, z + 0.64 + k * 0.16, F("#B7C5D2", z + 1));
    if (L) {
      const [gx, gy] = P(0, CY, L.z), gs = S(L.z);
      flat(CY + 2, -240, 240, L.z - 1.1, L.z + 1.1, F("#F4F7F8", L.z), 0.9); flat(CY + 3, -212, 212, L.z - 0.98, L.z + 0.98, mix(cool("#8FA0C8"), "#FFFFFF", L.on));
      for (const x of [-70, 70]) flat(CY + 4, x - 4, x + 4, L.z - 0.98, L.z + 0.98, "#C9DDEA"); flat(CY + 4, -212, 212, L.z - 0.03, L.z + 0.03, "#C9DDEA");
      if (L.z > NEAR) out.push(<ellipse key={key++} cx={gx} cy={gy + 30 * gs} rx={620 * gs} ry={300 * gs} fill={`url(#${id}glow)`} opacity={0.75 * L.on} />);
    }
    // hanging signs, facing us
    if (v === 2) at(-70, CY, z + 0.6, <HangSign rows={[["SURGERY", "#E0434C", "↑"], ["WARD B", "#2F7FA8", "←"], ["X-RAY", "#2F7FA8", "→"]]} />);
    if (v === 0) at(120, CY, z + 0.3, <g><path d="M-120 0 V70 M120 0 V70" stroke={F("#4A5878", z)} strokeWidth={8} /><rect x={-190} y={66} width={380} height={130} rx={12} fill="#1E9E68" stroke={INK} strokeWidth={6} /><rect x={-180} y={76} width={360} height={30} rx={8} fill="#56CF95" opacity={0.7} /><text x={42} y={166} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={92} letterSpacing={6} fill="#F2FFF6">EXIT</text><g transform="translate(-130 132)" stroke="#F2FFF6" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" fill="none"><circle cx={10} cy={-38} r={7} fill="#F2FFF6" /><path d="M4 -18 L-4 12 L16 26 L10 48 M-4 12 L-18 34 L-36 32 M4 -18 L-20 -8 M4 -18 L26 -4" /></g></g>);
    if (emergency && v % 2 === 1) { const a = Math.max(0, Math.sin(t * 7 + i * 1.7)); at(0, CY, z + 0.25, <g><ellipse cy={40} rx={420} ry={330} fill={`url(#${id}red)`} opacity={0.25 + a * 0.75} /><rect x={-46} width={92} height={18} fill="#3A3F5C" stroke={INK} strokeWidth={4} /><path d="M-36 18 V56 Q0 86 36 56 V18 Z" fill={mix("#8E1C2E", "#FF8A78", a)} stroke={INK} strokeWidth={5} /></g>); }
    // pilaster + beam: the rhythm that sells the speed
    for (const s of [-1, 1]) {
      const X = s * WX, Xi = s * (WX - 52); if (z + 0.34 < NEAR) continue;
      poly([P(Xi, CY, z), P(Xi, CY, z + 0.34), P(Xi, FY, z + 0.34), P(Xi, FY, z)], F(s < 0 ? "#E7EFEF" : "#F7F0E0", z), lw(Math.max(NEAR, z)) * 0.9);
      poly([P(Xi, LOW, z), P(Xi, LOW, z + 0.34), P(Xi, FY, z + 0.34), P(Xi, FY, z)], F(s < 0 ? "#5C9DA4" : "#6BA6A6", z));
      face(Math.min(X, Xi), Math.max(X, Xi), CY, FY, z, F(s < 0 ? "#8FA5B8" : "#A7A3B4", z), 0.9); face(Math.min(X, Xi), Math.max(X, Xi), LOW, FY, z, F("#34677A", z));
      poly([P(Xi, 40, z), P(Xi, 40, z + 0.34), P(Xi, 560, z + 0.34), P(Xi, 560, z)], F("#C9D6DB", z), lw(Math.max(NEAR, z)) * 0.4, 0.85);
    }
    face(-WX, WX, CY, CY + 46, z, F("#A9B8C8", z), 0.8); face(-WX, WX, CY + 38, CY + 46, z, F("#F4F8F8", z), 0, 0.8);
  }
  return { defs, out };
};

const HangSign: React.FC<{ rows: [string, string, string][] }> = ({ rows }) => (
  <g>
    <path d="M-250 0 V60 M250 0 V60" stroke="#4A5878" strokeWidth={8} />
    {rows.map(([label, col, arrow], i) => (
      <g key={label} transform={`translate(0 ${58 + i * 88})`}><rect x={-330} width={660} height={82} rx={8} fill={col} stroke={INK} strokeWidth={5} /><rect x={-324} y={5} width={648} height={14} rx={6} fill="#fff" opacity={0.25} />
        <text x={-296} y={63} fontFamily={FONT} fontWeight={700} fontSize={62} letterSpacing={3} fill="#FBFDFF">{label}</text><text x={296} y={63} textAnchor="end" fontFamily="'DejaVu Sans'" fontWeight={700} fontSize={64} fill="#FBFDFF">{arrow}</text></g>
    ))}
  </g>
);
type Tint = (c: string) => string;
const Wheelchair: React.FC<{ k: Tint }> = ({ k }) => (
  <g stroke={INK} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx={96} cy={-150} rx={44} ry={148} fill="none" stroke={k("#2C3450")} strokeWidth={18} /><ellipse cx={96} cy={-150} rx={30} ry={118} fill="none" stroke={k("#A9BCC8")} strokeWidth={6} />
    <path d="M-86 -560 L-118 -590 M96 -560 L70 -590" stroke={k("#2C3450")} strokeWidth={20} />
    <path d="M-88 -560 V-250 M96 -560 V-250" stroke={k("#8FA6B4")} strokeWidth={14} />
    <path d="M-92 -530 Q0 -510 98 -530 L94 -292 Q0 -272 -88 -292 Z" fill={k("#2F5F9A")} strokeWidth={6} /><path d="M-70 -508 Q0 -492 78 -508 L76 -440 Q0 -424 -70 -440 Z" fill={k("#5D92CC")} stroke="none" />
    <path d="M-104 -292 Q0 -268 104 -292 L76 -226 Q-20 -206 -140 -226 Z" fill={k("#24497C")} strokeWidth={6} /><path d="M-140 -226 Q-20 -206 76 -226 L76 -200 Q-20 -180 -140 -200 Z" fill={k("#173459")} strokeWidth={5} />
    <path d="M-150 -372 H-40 M60 -372 H128" stroke={k("#2C3450")} strokeWidth={24} /><path d="M-146 -372 V-206" stroke={k("#8FA6B4")} strokeWidth={12} />
    {[0, 30, 60, 90, 120, 150].map((a) => <path key={a} d={`M${-96 - 62 * Math.cos(a * 0.01745)} ${-152 - 130 * Math.sin(a * 0.01745)} L${-96 + 62 * Math.cos(a * 0.01745)} ${-152 + 130 * Math.sin(a * 0.01745)}`} stroke={k("#9FB4C0")} strokeWidth={3} />)}
    <ellipse cx={-96} cy={-152} rx={70} ry={150} fill="none" stroke={k("#2C3450")} strokeWidth={18} /><ellipse cx={-96} cy={-152} rx={54} ry={128} fill="none" stroke={k("#D3E0E6")} strokeWidth={7} /><ellipse cx={-96} cy={-152} rx={12} ry={18} fill={k("#D3E0E6")} strokeWidth={4} />
    <path d="M-150 -200 L-196 -54 L-236 -46 M20 -196 L-20 -50 L-62 -42" fill="none" stroke={k("#8FA6B4")} strokeWidth={13} /><path d="M-262 -50 L-186 -58 L-178 -38 L-252 -28 Z M-86 -46 L-10 -54 L-4 -34 L-78 -24 Z" fill={k("#2C3450")} strokeWidth={5} />
    <circle cx={-172} cy={-24} r={24} fill={k("#2C3450")} strokeWidth={5} /><circle cx={10} cy={-22} r={22} fill={k("#2C3450")} strokeWidth={5} />
  </g>
);
const Plant: React.FC<{ sway: number; k: Tint }> = ({ sway, k }) => (
  <g stroke={INK} strokeLinejoin="round">
    {range(11).map((i) => { const a = -78 + i * 15.6 + sway * (1 + (i % 3) * 0.4), l = 300 + rnd(i) * 150; return <g key={i} transform={`translate(0 -190) rotate(${a})`}><path d={`M0 0 Q-52 ${-l * 0.55} 0 ${-l} Q52 ${-l * 0.5} 0 0 Z`} fill={k(["#2F7A5C", "#4B9A6A", "#226650"][i % 3])} strokeWidth={5} /><path d={`M0 -10 L0 ${-l * 0.86}`} stroke={k("#A6D68C")} strokeWidth={5} fill="none" /></g>; })}
    <path d="M-104 -210 H104 L78 0 H-78 Z" fill={k("#E8E2D6")} strokeWidth={6} /><path d="M30 -200 H98 L74 -6 H20 Z" fill={k("#A39CB4")} stroke="none" /><path d="M-114 -232 H114 V-196 H-114 Z" fill={k("#F8F4EA")} strokeWidth={6} />
  </g>
);
const DripStand: React.FC<{ t: number; seed?: number; k: Tint }> = ({ t, seed = 0, k }) => {
  const a = noise(t * 1.3, seed) * 5;
  return (
    <g stroke={INK} strokeLinecap="round" strokeLinejoin="round">
      <path d="M0 -30 L-84 -14 M0 -30 L84 -14 M0 -30 L20 -2" stroke={k("#6F869A")} strokeWidth={14} /><circle cx={-84} cy={-12} r={13} fill={k("#2C3450")} strokeWidth={4} /><circle cx={84} cy={-12} r={13} fill={k("#2C3450")} strokeWidth={4} />
      <path d="M0 -30 V-960" stroke={INK} strokeWidth={20} /><path d="M0 -30 V-960" stroke={k("#B9CAD4")} strokeWidth={12} /><path d="M-3 -30 V-960" stroke={k("#F4FBFF")} strokeWidth={3} />
      <path d="M-74 -936 Q-70 -962 0 -962 Q70 -962 74 -936" fill="none" stroke={k("#8FA6B4")} strokeWidth={9} />
      <g transform={`translate(74 -938) rotate(${a})`}><path d="M-42 12 H42 L46 150 Q0 196 -46 150 Z" fill={k("#D5F0F4")} strokeWidth={5} /><path d="M-40 70 H42 L44 148 Q0 188 -44 148 Z" fill={k("#8FD0DE")} stroke="none" /><rect x={-26} y={34} width={52} height={40} fill={k("#FFFFFF")} stroke="none" /><path d={`M0 178 Q${-6 - a * 2} 330 -50 520`} fill="none" stroke={k("#A9DDE6")} strokeWidth={5} /></g>
      <rect x={-46} y={-560} width={92} height={130} rx={12} fill={k("#E9EFF1")} strokeWidth={5} /><rect x={-32} y={-544} width={64} height={44} rx={5} fill="#173A44" stroke="none" /><path d="M-26 -520 h16 l6 -12 l8 22 l6 -10 h12" stroke="#7DFFB0" strokeWidth={4} fill="none" />
    </g>
  );
};

/** What the light does over everybody in a corridor: panels sweeping past, speed lines, red alarm beat, vignette. */
const Mood: React.FC<{ t: number; speed: number; emergency: boolean; side?: boolean }> = ({ t, speed, emergency, side }) => {
  const id = useUid();
  const pass = (((t * speed - 2.6 + 3.2) / CELL) % 1 + 1) % 1; // 0 = a ceiling light is right above the actors
  const near = Math.max(0, 1 - Math.min(pass, 1 - pass) * 3.2) ** 1.5, y = lerp(-900, 1500, pass > 0.5 ? pass - 0.5 : pass + 0.5);
  const beat = (o: number) => Math.max(0, Math.sin(t * 7 + o)) ** 1.6;
  return (
    <>
      <Plane d={0}>
        <defs>
          <linearGradient id={id + "sw"} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#EAF6FF" stopOpacity="0" /><stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0.95" /><stop offset="1" stopColor="#EAF6FF" stopOpacity="0" /></linearGradient>
          <linearGradient id={id + "rl"}><stop offset="0" stopColor="#FF0A34" stopOpacity="1" /><stop offset="0.8" stopColor="#FF0A34" stopOpacity="0" /></linearGradient>
          <linearGradient id={id + "rr"} x1="1" x2="0"><stop offset="0" stopColor="#FF2A1C" stopOpacity="1" /><stop offset="0.8" stopColor="#FF3A2C" stopOpacity="0" /></linearGradient>
          <radialGradient id={id + "vg"} cx="0.5" cy="0.46" r="0.78"><stop offset="0.5" stopColor="#0C0E34" stopOpacity="0" /><stop offset="1" stopColor="#0C0E34" stopOpacity={emergency ? 0.72 : 0.5} /></radialGradient>
        </defs>
        {speed !== 0 && !side && <g opacity={clamp(Math.abs(speed) / 5)}>{range(26).map((i) => { const q = Math.floor(t * 15) + i * 31, a = rnd(i * 7 + 1) * 6.283, r0 = 640 + rnd(q) * 330, l = 260 + rnd(q + 5) * 500, w = 0.004 + rnd(q + 9) * 0.007, k = (r: number, b: number) => `${f1(540 + Math.cos(b) * r)},${f1(960 + Math.sin(b) * r)}`; return <polygon key={i} points={`${k(r0, a)} ${k(r0 + l, a - w)} ${k(r0 + l, a + w)}`} fill={i % 4 ? "#F2FAFF" : "#FFC9C0"} opacity={0.12 + rnd(q + 2) * 0.3} />; })}</g>}
        {speed !== 0 && side && <g opacity={clamp(Math.abs(speed) / 5)}>{range(16).map((i) => { const q = Math.floor(t * 15) + i * 31, y0 = i % 2 ? 60 + rnd(q) * 480 : 1420 + rnd(q) * 460, x = rnd(q + 3) * 1200 - 200, l = 300 + rnd(q + 5) * 600, w = 1.5 + rnd(q + 9) * 4; return <polygon key={i} points={`${f1(x)},${f1(y0)} ${f1(x + l)},${f1(y0 - w)} ${f1(x + l * 1.1)},${f1(y0)} ${f1(x + l)},${f1(y0 + w)}`} fill={i % 4 ? "#F2FAFF" : "#FFC9C0"} opacity={0.12 + rnd(q + 2) * 0.3} />; })}</g>}
        <rect width={1080} height={1920} fill={`url(#${id}vg)`} />
      </Plane>
      {(speed !== 0 || emergency) && <Plane d={0} blend="soft-light">
        {speed !== 0 && <polygon transform={side ? `rotate(90 540 540) translate(0 ${speed > 0 ? 0 : 900}) scale(1 ${speed > 0 ? 1 : -1})` : undefined} points={`${side ? -900 : -60},${f1(y)} 1140,${f1(y - 160)} 1140,${f1(y + 760)} ${side ? -900 : -60},${f1(y + 920)}`} fill={`url(#${id}sw)`} opacity={0.5 + near * 0.5} />}
        {emergency && <><rect width={1080} height={1920} fill={`url(#${id}rl)`} opacity={beat(0) * 0.85} /><rect width={1080} height={1920} fill={`url(#${id}rr)`} opacity={beat(3.14) * 0.85} /></>}
      </Plane>}
    </>
  );
};

/** One-point corridor. speed = metres per second we travel (0 = still, 4..6 = a run). `behind` = people farther down the hall:
 *  author them exactly like normal actors (feet at FLOOR), they are scaled onto the floor by themselves. */
export const Corridor: React.FC<{ t: number; speed?: number; emergency?: boolean; behind?: ReactNode; children?: ReactNode; front?: ReactNode }> = ({ t, speed = 0, emergency = false, behind, children, front }) => {
  const c = React.useContext(CamCtx), id = useUid();
  const { defs, out } = corridorArt(c, t, speed, emergency, id);
  const BD = 0.52;
  return (
    <>
      <Plane d={0}>{defs}<g transform={`rotate(${c.r ?? 0} 540 960)`}>{out}</g></Plane>
      {behind && <Plane d={BD}><g transform={`translate(540 960) scale(${BD}) translate(-540 -960)`}>{behind}</g></Plane>}
      <Plane>{children}</Plane>
      {front && <Plane d={1.3}>{front}</Plane>}
      <Mood t={t} speed={speed} emergency={emergency} />
    </>
  );
};

// ---------------- the same hall from the side: the camera runs alongside, the wall streams past
const SC = 3420; // one stretch of wall = 6 m
const SideWall: React.FC<{ i: number; k: Tint; id: string; emergency: boolean; t: number }> = ({ i, k, id, emergency, t }) => {
  const v = ((i % 3) + 3) % 3, ink = { stroke: INK, strokeWidth: 6, strokeLinejoin: "round" as const }, R = (x: number, y: number, w: number, h: number, c: string, o = 1, st = false) => <rect x={x} y={y} width={w} height={h} fill={c} opacity={o === 1 ? undefined : o} {...(st ? ink : {})} />;
  const rail = (a: number, b: number) => <>{R(a, 256, b - a, 40, "#0E1838", 0.25)}{R(a, 176, b - a, 62, k("#C27E4C"), 1, true)}{R(a + 3, 182, b - a - 6, 15, k("#F6C48C"))}{R(a, 430, b - a, 82, k("#D7E2E4"), 1, true)}{R(a + 3, 436, b - a - 6, 16, "#FFFFFF", 0.7)}{R(a + 3, 490, b - a - 6, 18, k("#7D98A8"))}{range(Math.floor((b - a) / 380) + 1).map((q) => <g key={q}>{R(a + 60 + q * 380, 236, 30, 26, k("#8FA6B4"), 1, true)}</g>)}</>;
  const beacon = Math.max(0, Math.sin(t * 7 + i * 1.9));
  return (
    <g>
      <clipPath id={`${id}w${i + 999}`}><path d="M0 -810 H3420 V730 H2700 V-560 H1830 V730 H0 Z" /></clipPath>
      <g clipPath={`url(#${id}w${i + 999})`}>
      {[820, 2530].map((x) => <g key={x} fill={emergency ? "#A9BCFF" : "#FFF9E8"}>{[[760, 1000, 0.2], [540, 740, 0.22], [320, 430, 0.26]].map(([w, h, o]) => <path key={w} d={`M${x - w} -810 Q${x - w * 0.9} ${-810 + h} ${x} ${-810 + h} Q${x + w * 0.9} ${-810 + h} ${x + w} -810 Z`} opacity={o} />)}</g>)}
      {emergency && <g fill="#FF2440" opacity={0.5 * beacon}><path d="M1080 -810 Q1100 330 1700 330 Q2300 330 2320 -810 Z" /><path d="M1360 -810 Q1380 -150 1700 -150 Q2020 -150 2040 -810 Z" /></g>}
      </g>
      {range(5).map((q) => <path key={q} d={`M${200 + q * 684} 150 V640`} stroke={k("#2F5E70")} strokeWidth={4} opacity={0.6} />)}
      {/* pillar */}
      {R(0, -810, 150, 1540, k("#E7EFEF"), 1, true)}{R(108, -806, 38, 1532, k("#93A9BA"))}{R(3, 150, 144, 577, k("#5C9DA4"))}{R(108, 150, 38, 577, k("#34677A"))}{R(20, 20, 110, 560, k("#C9D6DB"), 0.85)}
      {rail(150, 330)}{rail(1130, 1830)}{rail(2700, SC)}
      {/* room door */}
      {R(330, -500, 800, 1230, k("#DDE5E6"), 1, true)}{R(400, -430, 660, 1160, k("#C98F62"), 1, true)}{R(404, -426, 70, 1156, k("#7E4B46"), 0.6)}{R(404, -426, 652, 34, k("#7E4B46"), 0.6)}<path d="M560 -390 H820 L640 727 H474 V-390 Z" fill={k("#E2AE7C")} opacity={0.5} />
      {R(770, -300, 170, 430, `url(#${id}glass)`, 1, true)}{R(792, -280, 36, 330, "#FFFFFF", 0.75)}{R(770, -96, 170, 14, k("#F4FFFF"), 0.7)}<path d="M880 126 q-6 -130 24 -166 q-22 -80 32 -80 V126 Z" fill={k("#4E8FA4")} opacity={0.7} />
      {R(430, 520, 600, 170, k("#C9D5DA"), 1, true)}{R(436, 526, 588, 16, "#FFFFFF", 0.8)}{R(486, 80, 70, 200, k("#DCE6EA"), 1, true)}{R(500, 158, 170, 32, k("#F6FBFC"), 1, true)}
      {R(1160, -420, 190, 150, k("#23527A"), 1, true)}{R(1163, -417, 184, 28, k("#58B7C4"))}<text x={1255} y={-300} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={88} fill="#F4FBFF">{200 + ((((i * 2) % 40) + 40) % 40)}</text>
      {R(560, -620, 340, 74, emergency ? "#FF5A4E" : k("#58B7C4"), 1, true)}{R(568, -613, 324, 20, "#fff", 0.4)}
      {/* notice board or AED + poster */}
      {v !== 1 ? <g>{R(1230, -220, 540, 350, k("#8A5A3C"), 1, true)}{R(1250, -200, 500, 310, k("#D9A873"))}{range(10).map((q) => { const x = 1268 + (q % 5) * 97, y = -188 + Math.floor(q / 5) * 150 + rnd(q + i) * 16; return <g key={q}>{R(x, y, 82, 118 - rnd(q) * 26, k(PAPER[(q + i + 70) % 7]), 1, true)}{R(x + 12, y + 18, 50, 9, k("#5C6C88"))}{R(x + 12, y + 38, 58, 6, k("#5C6C88"), 0.6)}{R(x + 12, y + 54, 40, 6, k("#5C6C88"), 0.6)}<circle cx={x + 41} cy={y + 4} r={7} fill="#E2574C" /></g>; })}</g>
        : <g>{R(1250, -180, 200, 300, k("#D8404A"), 1, true)}{R(1280, -120, 140, 210, k("#FBEFE6"), 1, true)}{R(1336, -90, 28, 150, "#E2353F")}{R(1294, -30, 112, 30, "#E2353F")}{R(1520, -250, 250, 380, k("#2F6E86"), 1, true)}{R(1540, -230, 210, 180, k("#F6D9A2"))}{R(1540, -20, 190, 20, "#F4FBFF", 0.9)}{R(1540, 24, 130, 12, "#F4FBFF", 0.6)}{R(1540, 56, 170, 12, "#F4FBFF", 0.6)}</g>}
      {/* frame of the open bay (its inside is drawn behind) */}
      <path d="M1830 730 V-560 H2700 V730" fill="none" stroke={INK} strokeWidth={62} /><path d="M1830 730 V-560 H2700 V730" fill="none" stroke={k("#DDE5E6")} strokeWidth={50} /><path d="M1812 730 V-578 H2718" fill="none" stroke={k("#FFFFFF")} strokeWidth={10} />
      {R(1980, -760, 570, 140, ["#E0434C", "#2F7FA8", "#1E9E68"][v], 1, true)}{R(1988, -752, 554, 24, "#fff", 0.25)}<text x={2265} y={-658} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={96} letterSpacing={6} fill="#FBFDFF">{["SURGERY", "WARD B", "EXIT"][v]}</text>
      {/* picture and dispenser */}
      {R(2860, -260, 400, 320, k("#F5EFE2"), 1, true)}{R(2895, -225, 330, 250, k(["#E79A62", "#5FA5B8", "#C9708A"][v]))}<path d="M2895 25 V-60 L2980 -140 L3060 -50 L3120 -100 L3225 -20 V25 Z" fill={k(["#8C4B5E", "#2F6480", "#6C4478"][v])} /><circle cx={3140} cy={-160} r={30} fill="#FFF3CE" />
      {R(0, 640, SC, 90, k("#2B4260"))}{R(0, 640, SC, 12, k("#7FA6B4"))}
    </g>
  );
};
/** The hall seen from the side (camera running next to a gurney that heads right when speed > 0). Same props as Corridor. */
export const CorridorSide: typeof Corridor = ({ t, speed = 0, emergency = false, behind, children, front }) => {
  const c = React.useContext(CamCtx), id = useUid(), P = proj(c), ZW = 4.5, sw = scaleAt(c, ZW), px = t * speed * 570;
  const k = (h: string) => mix(emergency ? mix(h, "#0E1650", 0.42) : h, emergency ? "#8FA4F0" : "#DCEBF0", 0.08);
  const g = (n: string, y1: number, y2: number, st: [number, string][]) => <linearGradient id={id + n} gradientUnits="userSpaceOnUse" x1="0" y1={y1} x2="0" y2={y2}>{st.map(([o, h]) => <stop key={o} offset={o} stopColor={k(h)} />)}</linearGradient>;
  const cells = range(4).map((q) => Math.floor((px - 1500) / SC) + q), X = (i: number, x: number) => i * SC + x - px - 540;
  const Q = (Y: number, a: number, b: number, z1: number, z2: number) => pts([P(a, Y, z1), P(a, Y, z2), P(b, Y, z2), P(b, Y, z1)]);
  const F = (a: number, b: number, y1: number, y2: number, z: number) => pts([P(a, y1, z), P(b, y1, z), P(b, y2, z), P(a, y2, z)]);
  const [ox, oy] = P(0, 0, ZW), M = 2 * FY;
  return (
    <>
      <Plane d={0}>
        <defs>
          {g("u", P(0, CY, ZW)[1], P(0, 150, ZW)[1], [[0, "#9DB4C2"], [0.5, "#CBDADB"], [1, "#E6E6DC"]])}{g("l", P(0, 150, ZW)[1], P(0, FY, ZW)[1], [[0, "#7DB5B2"], [1, "#3F7F8C"]])}
          {g("f", P(0, FY, ZW)[1], P(0, FY, 2)[1], [[0, "#B9D0D6"], [0.35, "#86A7B6"], [1, "#46607F"]])}{g("c", P(0, CY, ZW)[1], P(0, CY, 2.2)[1], [[0, "#C6D3DA"], [1, "#6A7898"]])}
          <linearGradient id={id + "glass"} x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#F3FFFF" /><stop offset="0.5" stopColor="#A9DDE6" /><stop offset="1" stopColor="#6FA9BE" /></linearGradient>
          <linearGradient id={id + "warm"} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE9B0" /><stop offset="0.55" stopColor="#FFC477" /><stop offset="1" stopColor="#F08F55" /></linearGradient>
          <radialGradient id={id + "glow"}><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.9" /><stop offset="0.35" stopColor="#E4EEFF" stopOpacity="0.35" /><stop offset="1" stopColor="#BFD2FF" stopOpacity="0" /></radialGradient>
          <radialGradient id={id + "red"}><stop offset="0" stopColor="#FF6A5A" stopOpacity="0.95" /><stop offset="0.35" stopColor="#FF2B3E" stopOpacity="0.5" /><stop offset="1" stopColor="#FF1838" stopOpacity="0" /></radialGradient>
        </defs>
        <g transform={`rotate(${c.r ?? 0} 540 960)`} strokeLinejoin="round">
          <polygon points={Q(CY, -3000, 3000, 1.1, ZW)} fill={`url(#${id}c)`} /><polygon points={Q(FY, -3000, 3000, 1.1, ZW)} fill={`url(#${id}f)`} />
          {/* open bays: a room 2.6 m deep with its own window */}
          {cells.map((i) => { const a = X(i, 1830), b = X(i, 2700), z = ZW + 2.6, w = (x: number) => lerp(a - 260, b + 260, x); return (
            <g key={i}>
              <polygon points={F(a, b, -560, FY, ZW)} fill="#7A4452" /><polygon points={F(w(0), w(1), -600, FY, z)} fill={k("#E9A878")} /><polygon points={pts([P(a, FY, ZW), P(w(0), FY, z), P(w(1), FY, z), P(b, FY, ZW)])} fill="#B5695A" />
              <polygon points={F(w(0.22), w(0.78), -460, 200, z)} fill={`url(#${id}warm)`} stroke={INK} strokeWidth={3} /><polygon points={F(w(0.49), w(0.51), -460, 200, z)} fill="#A8604E" /><polygon points={F(w(0.22), w(0.78), -180, -160, z)} fill="#A8604E" /><polygon points={F(w(0.24), w(0.36), -460, 200, z)} fill="#FFF6D8" opacity={0.7} />
              {[0.14, 0.4, 0.66].map((x) => <g key={x}><polygon points={F(w(x), w(x + 0.2), 250, 420, z - 0.4)} fill="#3F7F96" stroke={INK} strokeWidth={3} /><polygon points={F(w(x) - 8, w(x + 0.2) + 8, 420, 470, z - 0.7)} fill="#5FA5B8" stroke={INK} strokeWidth={3} /><polygon points={F(w(x + 0.02), w(x + 0.04), 470, FY, z - 0.7)} fill={INK} /><polygon points={F(w(x + 0.16), w(x + 0.18), 470, FY, z - 0.7)} fill={INK} /></g>)}
              <polygon points={pts([P(a, -560, ZW), P(w(0), -600, z), P(w(0), FY, z), P(a, FY, ZW)])} fill="#96525C" /><polygon points={pts([P(b, -560, ZW), P(w(1), -600, z), P(w(1), FY, z), P(b, FY, ZW)])} fill="#D98A66" /><polygon points={pts([P(a, -560, ZW), P(w(0), -600, z), P(w(1), -600, z), P(b, -560, ZW)])} fill="#7E4B5E" />
            </g>); })}
          {/* wall, cut open at the bays, and its mirror image in the floor */}
          {cells.map((i) => { const a = X(i, 0), b = X(i, 1830), d = X(i, 2700), e = X(i, SC); return <g key={i}>{[[a, b], [d, e]].map(([p, q]) => <g key={p}><polygon points={F(p, q + 1, CY, 150, ZW)} fill={`url(#${id}u)`} /><polygon points={F(p, q + 1, 150, FY, ZW)} fill={`url(#${id}l)`} /><polygon points={F(p, q + 1, FY, M - 150, ZW)} fill={k("#3F8790")} opacity={0.4} /></g>)}<polygon points={F(b, d, CY, -560, ZW)} fill={`url(#${id}u)`} />
            <polygon points={F(a, a + 150, FY, M + 400, ZW)} fill={k("#E9F0F0")} opacity={0.35} /><polygon points={F(X(i, 400), X(i, 1060), FY, M + 430, ZW)} fill={k("#D8B48A")} opacity={0.42} /><polygon points={F(b, d, FY, M + 560, ZW)} fill="#FFC27A" opacity={0.5} />
            <polygon points={pts([P(b, FY, ZW), P(d, FY, ZW), P(d - 500, FY, 2.1), P(b - 760, FY, 2.1)])} fill="#FFB058" opacity={0.42} /></g>; })}
          <g transform={`translate(${f1(ox)} ${f1(oy)}) scale(${sw.toFixed(4)})`}>
            <rect x={-3200} y={CY} width={6400} height={44} fill={k("#55658A")} opacity={0.7} /><rect x={-3200} y={CY + 44} width={6400} height={16} fill={emergency ? "#FF7A72" : "#FFE7B8"} />
            {cells.map((i) => <g key={i} transform={`translate(${f1(X(i, 0))} 0)`}><SideWall i={i} k={k} id={id} emergency={emergency} t={t} /></g>)}
          </g>
          {/* ceiling and floor furniture */}
          {[3.9, 3.3, 2.7].map((z) => <polyline key={z} points={pts([P(-2500, CY, z), P(2500, CY, z)])} stroke={k("#6A7A98")} strokeWidth={2.4} opacity={0.6} fill="none" />)}{[3.7, 2.9, 2.2].map((z) => <polyline key={z} points={pts([P(-2500, FY, z), P(2500, FY, z)])} stroke={k("#4F6C86")} strokeWidth={2.4} opacity={0.45} fill="none" />)}
          {cells.flatMap((i) => range(6).map((q) => { const x = X(i, q * 570); return <g key={i * 6 + q} fill="none" strokeWidth={2.4}><polyline points={pts([P(x, CY, ZW), P(x, CY, 1.6)])} stroke={k("#6A7A98")} opacity={0.6} /><polyline points={pts([P(x, FY, ZW), P(x, FY, 1.6)])} stroke={k("#4F6C86")} opacity={0.4} /></g>; }))}
          {cells.flatMap((i) => [820, 2530].map((x0) => { const x = X(i, x0), [gx, gy] = P(x, CY, 3.3); return <g key={i + "_" + x0}><polygon points={Q(CY + 1, x - 430, x + 430, 2.85, 3.75)} fill={k("#F4F7F8")} stroke={INK} strokeWidth={4} /><polygon points={Q(CY + 2, x - 395, x + 395, 2.93, 3.67)} fill="#FFFFFF" /><polyline points={pts([P(x, CY, 2.93), P(x, CY, 3.67)])} stroke="#C9DDEA" strokeWidth={5} /><ellipse cx={gx} cy={gy} rx={620 * scaleAt(c, 3.3)} ry={250 * scaleAt(c, 3.3)} fill={`url(#${id}glow)`} opacity={0.8} />
            <polygon points={Q(FY, x - 420, x + 420, 2.3, 3)} fill="#fff" opacity={0.2} /><polygon points={Q(FY, x - 330, x + 330, 2.42, 2.86)} fill="#fff" opacity={0.5} /></g>; }))}
          {emergency && cells.map((i) => { const [x, y] = P(X(i, 1700), CY, 3.6), a = Math.max(0, Math.sin(t * 7 + i * 1.9)), s1 = scaleAt(c, 3.6); return <g key={i} transform={`translate(${f1(x)} ${f1(y)}) scale(${s1})`}><ellipse cy={40} rx={460} ry={360} fill={`url(#${id}red)`} opacity={0.25 + a * 0.75} /><rect x={-60} width={120} height={22} fill="#3A3F5C" stroke={INK} strokeWidth={5} /><path d="M-46 22 V70 Q0 108 46 70 V22 Z" fill={mix("#8E1C2E", "#FF8A78", a)} stroke={INK} strokeWidth={6} /></g>; })}
          {[[3.95, "#E2574C"], [3.8, "#F2B544"], [3.65, "#3E8FD0"]].map(([z, h]) => <polygon key={h} points={Q(FY, -2500, 2500, (z as number) - 0.09, z as number)} fill={k(h as string)} opacity={0.9} />)}
          {/* things parked along the wall */}
          {cells.map((i) => { const v = ((i % 3) + 3) % 3, z = ZW - 0.35, s1 = scaleAt(c, z), put = (x: number, art: ReactNode) => { const [a, b] = P(X(i, x), FY, z); return <g transform={`translate(${f1(a)} ${f1(b)}) scale(${s1})`}><ellipse rx={190} ry={22} fill="#0C1638" opacity={0.35} />{art}</g>; }; return <g key={i}>{put(1500, v === 0 ? <Wheelchair k={k} /> : v === 1 ? <Plant sway={noise(t * 0.8, i) * 3} k={k} /> : <DripStand t={t} seed={i} k={k} />)}{put(3060, v === 0 ? <Plant sway={noise(t * 0.7, i + 4) * 3} k={k} /> : v === 1 ? <Trolley k={k} /> : <Wheelchair k={k} />)}</g>; })}
        </g>
      </Plane>
      {behind && <Plane d={0.8}><g transform="translate(540 960) scale(0.8) translate(-540 -960)">{behind}</g></Plane>}
      <Plane>{children}</Plane>
      {/* something dark whips past close to the lens */}
      {speed !== 0 && <Plane d={0} blur={9}>{(() => { const L = 5200, x = (((-px * 1.7) % L) + L) % L - 1500; return <g transform={`translate(${f1(x)} 0)`} fill="#14143C"><path d="M-160 1960 Q-150 1730 60 1716 H620 Q820 1730 840 1960 Z" /><path d="M120 1720 Q130 1650 200 1650 H300 Q360 1650 372 1720 M450 1720 Q460 1680 520 1684 Q580 1690 590 1720" /><path d="M-60 1744 H720" stroke={emergency ? "#A8506C" : "#7F9BC0"} strokeWidth={12} /></g>; })()}</Plane>}
      {front && <Plane d={1.3}>{front}</Plane>}
      <Mood t={t} speed={speed} emergency={emergency} side />
    </>
  );
};
const Trolley: React.FC<{ k: Tint }> = ({ k }) => (
  <g stroke={INK} strokeWidth={6} strokeLinejoin="round">
    {[-190, 190].map((x) => <circle key={x} cx={x * 0.85} cy={-28} r={26} fill={k("#2C3450")} />)}
    {[-120, -350, -580].map((y, j) => <g key={y}>{range(3).map((q) => <g key={q}><rect x={-176 + q * 120} y={y - [120, 90, 130][(q + j) % 3]} width={108} height={[120, 90, 130][(q + j) % 3]} fill={k(["#E7A84E", "#5CA7C2", "#E9EEF0", "#D9675C", "#7DB78C"][(q + j * 2) % 5])} /><rect x={-150 + q * 120} y={y - 60} width={56} height={26} fill="#FFFDF4" strokeWidth={3} /></g>)}<rect x={-200} y={y} width={400} height={26} fill={k("#C6D6DE")} /></g>)}
    <path d="M-196 -50 V-760 H196 V-50" fill="none" stroke={INK} strokeWidth={24} /><path d="M-196 -50 V-760 H196 V-50" fill="none" stroke={k("#A9BCC8")} strokeWidth={13} />
  </g>
);

// ================================================================ GURNEY
// tapered fold: a sliver of shadow between two curves, from a to b, bulging by k, thickest (w) near the start
const fold = (ax: number, ay: number, bx: number, by: number, k: number, w: number) => { const mx = (ax + bx) / 2 + k, my = (ay + by) / 2; return `M${f1(ax)} ${f1(ay)} Q${f1(mx)} ${f1(my)} ${f1(bx)} ${f1(by)} Q${f1(mx + w)} ${f1(my + w * 0.3)} ${f1(ax)} ${f1(ay)} Z`; };
const tube = (d: string, w: number, col: string, key?: React.Key) => <g key={key} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={INK} strokeWidth={w + 8} /><path d={d} stroke={col} strokeWidth={w} /><path d={d} stroke={lite(col, 0.75)} strokeWidth={w * 0.3} transform={`translate(${-w * 0.16} ${-w * 0.2})`} /></g>;

const Caster: React.FC<{ x: number; t: number; far?: boolean; i: number }> = ({ x, t, far, i }) => {
  const a = t * 1150 + i * 47, sh = noise(t * 17, i) * 7, c = (h: string) => (far ? dark(h, 0.42) : h);
  return (
    <g transform={`translate(${x} ${-46 + Math.abs(noise(t * 21, i + 3)) * -5}) scale(${far ? 0.84 : 1})`} strokeLinejoin="round">
      <g transform={`rotate(${sh} 0 -70)`}>
        <path d="M-18 -112 H18 L22 -62 Q40 -30 14 6 L-14 6 Q-40 -30 -22 -62 Z" fill={c("#A9BAC6")} stroke={INK} strokeWidth={5} /><path d="M4 -106 H14 L18 -60 Q30 -34 12 0 H4 Z" fill={c("#6E849A")} />
        <circle r={46} fill={c("#252B45")} stroke={INK} strokeWidth={5.6} /><circle r={31} fill={c("#C3D0D8")} stroke={INK} strokeWidth={5} />
        <g transform={`rotate(${a})`}>{range(5).map((k) => <path key={k} d="M-4 -8 L-7 -28 H7 L4 -8 Z" transform={`rotate(${k * 72})`} fill={c("#5D7086")} />)}<path d="M-38 -16 A42 42 0 0 1 -4 -42" fill="none" stroke="#7C88B0" strokeWidth={6} strokeLinecap="round" /></g>
        <path d="M-24 10 A27 27 0 0 0 24 10" fill="none" stroke="#fff" strokeWidth={5} opacity={0.6} strokeLinecap="round" /><circle r={9} fill={c("#F2F7F9")} stroke={INK} strokeWidth={4} />
      </g>
    </g>
  );
};

// unconscious man in profile, drawn upright facing right; the bed turns him on his back. breath 0..1
const LyingHead: React.FC<{ breath: number; t: number; id: string }> = ({ breath, t, id }) => {
  const S = "#BC7C52", SH = "#8A4F42", HI = "#DB9F6E", H = "#A9ABB8", HD = "#6D6E86", HL = "#DCDDE6", W = noise(t * 2.4, 8) * 1.6;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M-66 70 Q-72 130 -84 178 L40 178 Q30 150 34 116 Z" fill={S} stroke={INK} strokeWidth={5.6} />
      <path d="M-66 80 Q-70 130 -82 174 L6 174 Q-14 150 30 128 Q-20 130 -34 92 Z" fill={SH} />
      <path d="M26 -100 C58 -92 74 -62 73 -34 Q75 -22 67 -10 Q84 6 105 28 Q113 42 92 47 L77 49 Q92 58 86 67 Q79 73 87 80 Q86 92 78 95 Q93 112 74 129 Q42 142 4 122 Q-34 98 -44 50 L-60 -40 Z" fill={S} stroke={INK} strokeWidth={6} />
      <path d="M-44 40 Q-30 98 4 121 Q42 141 73 129 Q50 122 34 104 Q4 96 -4 62 Q-10 30 -30 10 Z" fill={SH} />
      <path d="M34 -92 Q66 -78 67 -36 Q58 -58 30 -66 Z" fill={HI} /><path d="M66 -4 Q86 12 99 30 Q84 26 72 14 Z" fill={HI} /><path d="M22 28 Q44 20 58 34 Q46 50 26 44 Z" fill={HI} opacity={0.75} />
      <path d="M70 -8 Q62 14 74 38 Q82 46 92 46 Q80 34 78 22 Z" fill={SH} opacity={0.7} />
      {/* lines of the face */}
      <path d="M40 -80 Q52 -72 60 -60 M34 -68 Q48 -62 58 -50 M18 -10 Q8 -14 2 -10 M18 -2 Q8 0 4 6 M34 14 Q46 20 58 12 M56 34 Q40 48 40 70 M72 40 Q80 34 88 40" fill="none" stroke="#5E2F34" strokeWidth={3.4} />
      <path d="M24 -10 Q44 -22 63 -9 Q60 4 44 5 Q30 4 24 -10 Z" fill={HI} /><path d="M20 -10 Q42 8 66 -7 L66 1 Q42 18 20 -10 Z" fill={INK} /><path d="M60 0 l9 6 M50 6 l6 9 M40 7 l3 8" stroke={INK} strokeWidth={3.5} />
      <path d="M16 -30 Q34 -54 80 -38 Q82 -28 72 -28 Q46 -36 20 -20 Q12 -22 16 -30 Z" fill={HD} stroke={INK} strokeWidth={4.5} /><path d="M26 -34 l10 -6 M42 -40 l11 -3 M58 -40 l10 1" stroke={HL} strokeWidth={3.5} />
      {/* ear, hair */}
      <path d="M-36 -8 Q-24 -30 -6 -14 Q4 2 -8 26 Q-16 44 -28 36 Z" fill={S} stroke={INK} strokeWidth={5.5} /><path d="M-26 -6 Q-12 -12 -10 4 Q-14 16 -20 22 M-24 8 Q-18 6 -16 12" fill="none" stroke={SH} strokeWidth={5} />
      <path d="M40 -98 C24 -146 -58 -152 -98 -108 C-134 -64 -124 22 -92 78 Q-72 92 -56 72 Q-42 44 -40 18 Q-46 -12 -32 -24 L-20 4 Q-8 -8 -8 -34 Q0 -64 26 -76 Q36 -84 40 -98 Z" fill={H} stroke={INK} strokeWidth={6} />
      <path d="M-98 -108 C-134 -64 -124 22 -92 78 Q-72 92 -56 72 Q-46 52 -42 30 Q-82 40 -92 -14 Q-96 -66 -98 -108 Z" fill={HD} /><path d="M28 -106 Q-20 -138 -70 -116 Q-26 -124 18 -96 Z M12 -84 Q-36 -108 -78 -74 Q-36 -92 -2 -70 Z M-16 -52 Q-50 -66 -76 -34 Q-46 -50 -22 -38 Z" fill={HL} />
      <path d="M30 -92 Q-30 -124 -88 -86 M4 -72 Q-44 -96 -92 -48 M-14 -44 Q-54 -60 -86 -6 M-34 -10 Q-60 -14 -78 34" fill="none" stroke={INK} strokeWidth={3} opacity={0.55} />
      {/* moustache */}
      <path d="M70 42 Q100 44 110 60 Q114 84 94 86 Q74 88 58 110 Q46 126 26 124 Q22 82 44 58 Q56 46 70 42 Z" fill={H} stroke={INK} strokeWidth={5} /><path d="M74 50 Q100 52 102 66 Q80 62 62 76 Q48 88 42 104 Q42 74 60 58 Z" fill={HL} /><path d="M72 58 Q48 74 40 112 M88 62 Q64 76 54 100 M102 72 Q86 74 76 84" fill="none" stroke={HD} strokeWidth={4} />
      {/* oxygen mask */}
      <path d="M50 66 Q-10 34 -60 44 L-112 30" fill="none" stroke={INK} strokeWidth={13} /><path d="M50 66 Q-10 34 -60 44 L-112 30" fill="none" stroke="#5FC79A" strokeWidth={7} />
      <defs><clipPath id={id + "mask"}><path d="M62 -4 Q118 -4 142 40 Q150 64 130 86 Q108 118 58 112 Q40 54 62 -4 Z" /></clipPath></defs>
      <path d="M62 -4 Q118 -4 142 40 Q150 64 130 86 Q108 118 58 112 Q40 54 62 -4 Z" fill="#BDEBF2" opacity={0.34} />
      <g clipPath={`url(#${id}mask)`}>{[0, 1, 2, 3].map((k) => <ellipse key={k} cx={104 - k * 7 + W * 3} cy={62 + (k - 1.5) * 20} rx={34 - k * 3} ry={24} fill="#fff" opacity={breath * 0.42} />)}<path d="M70 -4 L98 0 L84 112 L62 112 Z" fill="#fff" opacity={0.28} /></g>
      <path d="M62 -4 Q118 -4 142 40 Q150 64 130 86 Q108 118 58 112 Q40 54 62 -4 Z" fill="none" stroke="#2C5E74" strokeWidth={6} /><path d="M58 4 Q42 54 60 106" fill="none" stroke="#E9FCFF" strokeWidth={8} opacity={0.9} /><path d="M112 12 Q128 24 134 42" fill="none" stroke="#fff" strokeWidth={6} />
      <path d="M138 42 L166 46 L166 80 L136 84 Z" fill="#5FC79A" stroke={INK} strokeWidth={5.5} /><path d="M150 46 v36" stroke="#2F8A68" strokeWidth={6} />
    </g>
  );
};

/** Goes INSIDE a Plane (e.g. Corridor's children). (x, y) = floor point under the middle of the bed, about 960 long at s = 1, head on
 *  the left, feet first to the right; mattress top 440 above the floor, side rail top 600, face of the lying man near (x-300, y-620). */
export const Gurney: React.FC<{ t: number; x: number; y: number; s?: number; patient?: ReactNode; front?: ReactNode; lying?: "HALE"; still?: boolean }> = ({ t, x, y, s = 1, patient, front, lying, still }) => {
  const id = useUid(), q = still ? 0 : 1, wt = still ? 0 : t;
  const jy = q * (noise(t * 16, 1) * 4 + Math.max(0, noise(t * 5, 2)) * -5), jr = q * noise(t * 9, 3) * 0.55;
  const br = 0.5 + 0.5 * Math.sin(t * 2.5 + 0.4 * Math.sin(t * 1.1)), up = br * 7;
  const bag = noise(t * (still ? 0.7 : 2.6), 4) * (still ? 3 : 15), bag2 = noise(t * (still ? 0.7 : 2.6) - 0.35, 4) * (still ? 3 : 15);
  const hem = (i: number) => q * noise(t * 4.2 - i * 0.35, 5) * 11 + noise(t * 0.9 + i, 6) * 2, head = q * noise(t * 7, 7) * 2.2;
  const HX = 9; // degrees the head section is raised
  const steel = "#B4C4CF";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cy={6} rx={520} ry={34} fill="#0A1030" opacity={0.4} /><ellipse cx={20} cy={2} rx={380} ry={20} fill="#0A1030" opacity={0.35} />
      {[-300, 380].map((w, i) => <Caster key={w} x={w} t={wt} far i={i + 2} />)}
      <g transform={`translate(0 ${jy}) rotate(${jr})`}>
        {/* drip pole behind the bed */}
        {tube("M-392 -190 V-1090", 11, "#C9D6DE")}{tube("M-450 -1062 Q-448 -1090 -392 -1090 Q-336 -1090 -334 -1062", 7, "#C9D6DE")}
        <g strokeLinejoin="round" strokeLinecap="round"><g transform={`translate(-334 -1064) rotate(${bag})`}><path d="M-6 0 v18" stroke={INK} strokeWidth={5} /><path d="M-46 16 Q0 6 46 16 L52 158 Q46 196 0 206 Q-46 196 -52 158 Z" fill="#DDF4F6" stroke={INK} strokeWidth={5.4} /><path d={`M-49 ${84 - bag * 0.8} Q0 ${92} 50 ${84 + bag * 0.8} L51 158 Q44 192 0 201 Q-44 192 -50 158 Z`} fill="#8ED3E0" /><path d="M22 20 L42 20 L47 156 Q42 180 26 190 Z" fill="#5FA9C2" opacity={0.55} /><rect x={-28} y={42} width={56} height={62} rx={5} fill="#FBFDFF" /><path d="M-20 56 h40 M-20 70 h28 M-20 84 h34" stroke="#5C7A98" strokeWidth={5} /><path d="M-36 26 L-40 130" stroke="#fff" strokeWidth={8} opacity={0.85} /><rect x={-9} y={204} width={18} height={40} rx={8} fill="#E9FBFF" stroke={INK} strokeWidth={4} /><circle cy={210 + ((t * 2.2) % 1) * 24} r={4} fill="#5FA9C2" /></g>
          <g transform={`translate(-450 -1064) rotate(${bag2 * 0.8})`}><path d="M-34 14 Q0 6 34 14 L36 110 Q30 136 0 142 Q-30 136 -36 110 Z" fill="#D9555C" stroke={INK} strokeWidth={5} /><path d="M10 14 L30 16 L32 108 Q28 128 12 134 Z" fill="#8E2844" /><rect x={-22} y={34} width={36} height={44} rx={4} fill="#FFF3E8" /><path d="M-26 24 L-27 100" stroke="#FFB4AC" strokeWidth={6} /></g>
          <path d={`M${-334 + -bag * 4} -820 Q${-352 - bag2 * 4} -720 -318 -600`} fill="none" stroke={INK} strokeWidth={8} /><path d={`M${-334 + -bag * 4} -820 Q${-352 - bag2 * 4} -720 -318 -600`} fill="none" stroke="#C6EEF4" strokeWidth={4.5} /></g>
        {/* far rail */}
        {tube("M-150 -470 V-612 Q-150 -632 -130 -632 H330 Q350 -632 350 -612 V-470", 12, dark(steel, 0.35))}{[-60, 30, 120, 210, 290].map((a) => tube(`M${a} -628 V-470`, 7, dark(steel, 0.35), a))}
        {/* chassis */}
        <g strokeLinejoin="round">
          <path d="M-398 -150 L-352 -196 H424 L398 -150 Z" fill="#8398AA" stroke={INK} strokeWidth={5} /><path d="M-398 -150 H398 V-112 H-398 Z" fill="#5A6F88" stroke={INK} strokeWidth={5.4} /><path d="M-392 -145 H392 V-136 H-392 Z" fill="#C6D6E0" />
          {[-220, 200].map((a) => <g key={a}><path d={`M${a - 34} -400 H${a + 34} V-280 H${a - 34} Z`} fill="#8398AA" stroke={INK} strokeWidth={5} /><path d={`M${a + 8} -397 H${a + 31} V-283 H${a + 8} Z`} fill="#54687F" /><path d={`M${a - 22} -280 H${a + 22} V-190 H${a - 22} Z`} fill="#DCE7EC" stroke={INK} strokeWidth={5} /><path d={`M${a + 6} -277 H${a + 19} V-193 H${a + 6} Z`} fill="#93A8B8" /></g>)}
          {tube("M-180 -170 L150 -372", 13, "#8FA3B3")}
          {/* oxygen bottle and kit bag on the tray */}
          <g transform={`translate(-60 -196) rotate(${q * noise(t * 12, 9) * 1.4})`}><path d="M-150 -86 H60 Q104 -84 104 -44 Q104 -4 60 -2 H-150 Q-168 -4 -168 -44 Q-168 -84 -150 -86 Z" fill="#3FA97C" stroke={INK} strokeWidth={5.4} /><path d="M-160 -26 H98 Q92 -4 60 -4 H-150 Q-160 -6 -160 -26 Z" fill="#1F6B60" /><path d="M-140 -74 H52" stroke="#A6F0CB" strokeWidth={9} strokeLinecap="round" /><rect x={-92} y={-84} width={86} height={81} fill="#F4FAF7" /><text x={-49} y={-28} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={46} fill="#1F6B60">O₂</text><rect x={104} y={-60} width={34} height={32} fill="#D8B45C" stroke={INK} strokeWidth={5} /><circle cx={152} cy={-70} r={22} fill="#FBFDFF" stroke={INK} strokeWidth={5.5} /><path d={`M152 -70 l${f1(12 * Math.cos(t * 9 * q * 0.1 - 2))} -11`} stroke="#E0434C" strokeWidth={4.5} strokeLinecap="round" /></g>
          <g transform="translate(262 -196)"><path d="M-86 0 L-78 -92 Q0 -112 82 -92 L92 0 Z" fill="#E0623F" stroke={INK} strokeWidth={5.4} /><path d="M20 -100 Q60 -98 80 -90 L88 -3 H30 Z" fill="#A23A3E" /><path d="M-40 -98 Q-36 -132 4 -132 Q42 -132 44 -98" fill="none" stroke={INK} strokeWidth={11} /><path d="M-82 -52 H88" stroke="#F8D77A" strokeWidth={11} /><path d="M-22 -40 h16 v-16 h16 v16 h16 v16 h-16 v16 h-16 v-16 h-16 Z" transform="translate(-4 4)" fill="#fff" /></g>
        </g>
        {/* bed frame + mattress */}
        <g strokeLinejoin="round">
          <path d="M-150 -400 H446 V-352 H-150 Z" fill="#8DA1B2" stroke={INK} strokeWidth={5.4} /><path d="M-146 -396 H442 V-386 H-146 Z" fill="#DCE8EE" /><path d="M-146 -372 H442 V-356 H-146 Z" fill="#5D7189" />
          <g transform={`rotate(${HX} -150 -376)`}><path d="M-462 -400 H-140 V-352 H-462 Z" fill="#8DA1B2" stroke={INK} strokeWidth={5.4} /><path d="M-458 -396 H-144 V-386 H-458 Z" fill="#DCE8EE" />
            <path d="M-462 -484 Q-468 -520 -430 -522 H-140 V-400 H-440 Q-470 -402 -470 -436 Z" fill="#3E5F92" stroke={INK} strokeWidth={5.6} /><path d="M-428 -540 H-130 L-140 -470 H-466 Q-466 -520 -428 -540 Z" fill="#E6EEF2" stroke={INK} strokeWidth={5} /><path d="M-464 -474 H-140 V-458 H-466 Z" fill="#7D9BC4" /></g>
          <path d="M-160 -478 H440 Q466 -476 466 -438 Q466 -402 440 -400 H-160 Z" fill="#3E5F92" stroke={INK} strokeWidth={5.6} /><path d="M-160 -530 H410 Q444 -528 458 -474 H-160 Z" fill="#E6EEF2" stroke={INK} strokeWidth={5} /><path d="M-160 -470 H456 V-456 H-160 Z" fill="#7D9BC4" /><path d="M-160 -424 H462 Q458 -404 440 -403 H-160 Z" fill="#26406F" />
        </g>
        {tube("M452 -376 H494 V-560 Q494 -580 476 -580 H466", 14, steel)}{tube(`M-440 -430 L-500 -452 V-640`, 14, steel)}<path d="M-500 -640 V-560" stroke="#2C3450" strokeWidth={26} strokeLinecap="round" />
        {patient}
        {lying === "HALE" && (
          <g transform={`rotate(${HX} -150 -480)`} strokeLinejoin="round" strokeLinecap="round">
            {/* pillow, chest, head */}
            <path d={`M-476 -536 Q-490 -606 -440 -612 Q-340 -632 -232 -604 Q-196 -590 -206 -528 Q-330 -500 -476 -536 Z`} fill="#F6F7F4" stroke={INK} strokeWidth={5.4} /><path d="M-472 -546 Q-340 -510 -208 -536 Q-206 -528 -206 -526 Q-340 -500 -474 -534 Z" fill="#9FB2D2" /><path d={fold(-440, -600, -380, -548, -14, 14) + fold(-230, -596, -262, -548, 12, 14) + fold(-250, -604, -300, -560, 10, 10)} fill="#B9C8DE" />
            <g transform={`translate(-322 ${-618 + head}) rotate(${-90 + head * 0.8}) scale(0.92)`}><LyingHead breath={br} t={t} id={id} /></g>
            <path d={`M-226 -${512} Q-240 -${600 + up} -200 -${660 + up} Q-176 -${640 + up} -140 -${648 + up} Q-80 -${672 + up} 40 -${640 + up} V-480 H-210 Z`} fill="#A9CFE6" stroke={INK} strokeWidth={5.6} /><path d={`M-222 -520 Q-160 -${566} -60 -556 Q0 -550 40 -556 V-484 H-208 Z`} fill="#6E97C4" /><path d={`M-196 -${620 + up} Q-160 -${590 + up} -170 -${556}`} stroke="#F4FBFF" strokeWidth={9} fill="none" /><path d={`M-150 -${640 + up} Q-120 -${600 + up} -130 -566`} stroke="#5E86B4" strokeWidth={4} fill="none" />
            {range(9).map((i) => <circle key={i} cx={-120 + (i % 5) * 34} cy={-620 - up + Math.floor(i / 5) * 32 + (i % 2) * 9} r={4.5} fill="#5E86B4" />)}
          </g>
        )}
        {lying && <g fill="none" strokeLinecap="round">{[[INK, 9], ["#BFEFF6", 4.5]].map(([c, w]) => <path key={c} d={`M-158 -${640 + up} Q-120 -${690 + up} -84 -${650 + up} Q-66 -${624 + up} -70 -590`} stroke={c as string} strokeWidth={w as number} />)}</g>}
        {/* mask hose down to the bottle */}
        {lying && <g fill="none" strokeLinecap="round">{[[INK, 14], ["#BFEFE0", 8]].map(([c, w]) => <path key={c} d={`M-219 -782 Q${-196 + bag2} -838 ${-160 + bag2 * 0.6} -750 Q-150 -640 ${-190 + bag * 0.4} -500 Q-226 -340 -30 -262`} stroke={c as string} strokeWidth={w as number} strokeDasharray={w === 8 ? "9 3" : undefined} />)}</g>}
        {/* blanket over the legs */}
        {(lying || patient) && <g strokeLinejoin="round" strokeLinecap="round">
          <path d={`M-96 -${618 + up} Q-20 -${652 + up} 60 -${622 + up * 0.6} Q130 -590 190 -600 Q250 -612 296 -572 Q330 -566 352 -626 Q376 -664 408 -636 Q440 -590 454 -500 L${462 + hem(7)} ${-392} Q${430 + hem(6)} -352 ${388 + hem(6)} -378 Q${340 + hem(5)} -340 ${290 + hem(5)} -372 Q${230 + hem(4)} -330 ${180 + hem(4)} -366 Q${110 + hem(3)} -326 ${64 + hem(3)} -364 Q${10 + hem(2)} -330 ${-40 + hem(2)} -368 Q${-80 + hem(1)} -342 ${-128 + hem(1)} -376 Q-140 -520 -96 -${618 + up} Z`} fill="#F1F0EA" stroke={INK} strokeWidth={6} />
          <path d={`M-118 -500 Q60 -470 240 -486 Q380 -496 452 -510 L${460 + hem(7)} -394 Q${430 + hem(6)} -354 ${388 + hem(6)} -381 Q${340 + hem(5)} -343 ${290 + hem(5)} -375 Q${230 + hem(4)} -333 ${180 + hem(4)} -369 Q${110 + hem(3)} -329 ${64 + hem(3)} -367 Q${10 + hem(2)} -333 ${-40 + hem(2)} -371 Q${-80 + hem(1)} -345 ${-125 + hem(1)} -379 Z`} fill="#B6C2DC" />
          <path d={[fold(-60, -500, -66 + hem(1), -374, -10, 24), fold(40, -492, 34 + hem(3), -366, 14, 26), fold(150, -494, 160 + hem(4), -366, -16, 24), fold(262, -496, 268 + hem(5), -370, 12, 28), fold(372, -506, 366 + hem(6), -376, -10, 22), fold(300, -566, 210, -520, 6, 16), fold(332, -560, 420, -520, -10, 18), fold(60, -612, 150, -540, -20, 16), fold(-30, -630, 30, -546, -12, 14), fold(180, -596, 250, -540, 14, 14)].join("")} fill="#8495BE" />
          <path d={`M-84 -${608 + up} Q-20 -${638 + up} 48 -${612 + up * 0.6} Q0 -${612 + up} -64 -590 Z M356 -616 Q378 -648 402 -624 Q412 -608 418 -588 Q386 -626 356 -604 Z M180 -590 Q246 -602 284 -566 Q230 -582 180 -578 Z`} fill="#FFFFFF" />
          {/* turned-down sheet with a stripe, like every hospital's */}
          <path d={`M-140 -${612 + up} Q-104 -${640 + up} -60 -${640 + up} Q-52 -560 -66 -500 Q-78 -430 ${-84 + hem(1)} -366 Q-118 -372 ${-136 + hem(1)} -384 Q-158 -520 -140 -${612 + up} Z`} fill="#DDEFF4" stroke={INK} strokeWidth={5} /><path d={`M-122 -${622 + up} Q-132 -510 ${-116 + hem(1)} -376`} stroke="#4FA0B8" strokeWidth={11} fill="none" /><path d={`M-96 -${634 + up} Q-104 -510 ${-96 + hem(1)} -370`} stroke="#4FA0B8" strokeWidth={5} fill="none" />
          <path d={`M-140 -500 Q-100 -496 -66 -498 Q-78 -430 ${-84 + hem(1)} -368 Q-118 -374 ${-134 + hem(1)} -386 Z`} fill="#6F86B8" opacity={0.42} />
        </g>}
        {/* arm lying on the blanket, with the drip in it */}
        {lying === "HALE" && <g transform={`translate(0 ${-up * 0.8}) rotate(${q * noise(t * 6, 11) * 1.2} -170 -560)`} strokeLinejoin="round" strokeLinecap="round">
          <path d="M-60 -600 Q20 -596 84 -574 Q112 -580 140 -566 Q176 -556 178 -542 Q170 -534 146 -538 Q168 -526 160 -516 Q148 -512 124 -524 Q110 -510 78 -526 Q10 -536 -70 -536 Z" fill="#BC7C52" stroke={INK} strokeWidth={5.4} /><path d="M-66 -552 Q10 -556 80 -540 Q110 -536 124 -526 Q110 -512 78 -528 Q10 -538 -70 -538 Z" fill="#8A4F42" /><path d="M104 -566 Q132 -560 146 -540 M112 -548 Q128 -540 126 -526" fill="none" stroke="#5E2F34" strokeWidth={3.5} /><path d="M-40 -592 Q20 -588 70 -572" stroke="#DB9F6E" strokeWidth={8} fill="none" />
          <path d="M-214 -606 Q-150 -634 -60 -612 Q-40 -570 -58 -528 Q-140 -520 -206 -540 Q-226 -570 -214 -606 Z" fill="#B4D8EC" stroke={INK} strokeWidth={5.4} /><path d="M-210 -556 Q-130 -544 -50 -558 Q-50 -540 -58 -531 Q-140 -523 -205 -543 Z" fill="#6E97C4" /><path d={fold(-90, -616, -120, -560, 10, 12) + fold(-64, -606, -76, -548, 10, 10)} fill="#6E97C4" />
          <path d="M44 -588 L74 -578 L66 -524 L34 -532 Z" fill="#FBFDFF" stroke={INK} strokeWidth={4} /><path d="M52 -572 Q10 -594 -52 -592" stroke={INK} strokeWidth={9} fill="none" /><path d="M52 -572 Q10 -594 -52 -592" stroke="#BFEFF6" strokeWidth={4.5} fill="none" /><rect x={74} y={-576} width={16} height={50} rx={5} fill="#F2B544" stroke={INK} strokeWidth={3.5} transform="rotate(8 82 -550)" />
        </g>}
        {/* straps and near rail */}
        {(lying || patient) && <g><path d="M206 -604 Q232 -500 222 -372" fill="none" stroke={INK} strokeWidth={38} /><path d="M206 -602 Q232 -500 222 -374" fill="none" stroke="#E07A3C" strokeWidth={28} /><path d="M213 -600 Q239 -500 230 -376" fill="none" stroke="#A3483C" strokeWidth={8} /><rect x={204} y={-496} width={48} height={42} rx={7} fill="#D6E2E8" stroke={INK} strokeWidth={5} /><rect x={216} y={-484} width={24} height={18} fill="#5A6F88" /></g>}
        {tube("M-70 -372 V-534 Q-70 -556 -48 -556 H300 Q322 -556 322 -534 V-372", 14, steel)}{tube("M-66 -470 H318", 9, steel)}{[24, 126, 228].map((a) => tube(`M${a} -552 V-380`, 8, steel, a))}
        <rect x={96} y={-398} width={60} height={34} rx={8} fill="#E0434C" stroke={INK} strokeWidth={5} />
        {front}
      </g>
      {[-350, 330].map((w, i) => <Caster key={w} x={w} t={wt} i={i} />)}
    </g>
  );
};

// ================================================================ MONITOR TRACES
const gauss = (x: number, m: number, w: number) => Math.exp(-(((x - m) / w) ** 2));
const beatShape = (x: number) => 0.13 * gauss(x, -0.17, 0.035) - 0.14 * gauss(x, -0.035, 0.012) + 1 * gauss(x, 0, 0.014) - 0.3 * gauss(x, 0.035, 0.014) + 0.26 * gauss(x, 0.23, 0.05); // P QRS T, x = seconds from the beat
const regular = (t: number, period = 0.82) => { const x = (((t + 0.3) % period) + period) % period - 0.3; return beatShape(x); };
// a monitor sweeps left to right and overwrites itself: each x shows the value from the last time the pen was there
const sweep = (t: number, w: number, secs: number, amp: number, fn: (t: number) => number, step = 3) => {
  const pen = ((t / secs) % 1) * w, gap = w * 0.05; let a = "", b = "";
  for (let x = 0; x <= w; x += step) { const back = pen - x, tt = t - ((back >= 0 ? back : back + w) / w) * secs, p = `${f1(x)} ${f1(-amp * fn(tt))} `; if (x <= pen) a += p; else if (x > pen + gap) b += p; }
  return { d: "M" + a + (b ? "M" + b : ""), pen, y: -amp * fn(t) };
};

// ================================================================ WARD
export const BED_HIP_Y = 1240, BED_X = 400; // default hip point of the patient; the bed runs from there to the lower right
export const WARD_WINDOW = { x1: 560, x2: 1230, y1: 300, y2: 1150 }; // on the back wall, plane d = 0.8
export const WARD_SUN = { x: 890, y: 742 };
export const WARD_LIGHT = { side: 1 as const, key: "#FFC98A", rim: "#FFE2A8", amb: "#584C92" }; // light for actors in this room

const Buildings: React.FC<{ seed: number; n: number; x0: number; step: number; w: [number, number]; y: [number, number]; col: string; edge: string; win: string; lit: number }> = ({ seed, n, x0, step, w, y, col, edge, win, lit }) => (
  <>{range(n).map((i) => {
    const r = (k: number) => rnd(seed * 91 + i * 13 + k), x = x0 + i * step + r(1) * step * 0.4, ww = lerp(w[0], w[1], r(2)), top = lerp(y[0], y[1], r(3)), k = Math.floor(r(4) * 5), toSun = x + ww / 2 < WARD_SUN.x, cols = Math.max(2, Math.floor(ww / 15)), rows = Math.floor(Math.min(320, 1240 - top) / 19);
    return (
      <g key={i}>
        {k === 0 && <path d={`M${x + ww * 0.45} ${top} V${top - 90} h4 V${top} Z M${x + ww * 0.36} ${top - 34} h${ww * 0.22} v34 h${-ww * 0.22} Z`} fill={col} />}
        {k === 1 && <path d={`M${x} ${top + 2} L${x + ww} ${top - ww * 0.5} V${top + 2} Z`} fill={col} />}
        {k === 2 && <path d={`M${x + ww * 0.15} ${top} v-24 h${ww * 0.3} v24 Z M${x + ww * 0.6} ${top} v-14 h${ww * 0.25} v14 Z`} fill={col} />}
        {k === 3 && <path d={`M${x + ww * 0.2} ${top} q${ww * 0.3} -${ww * 0.7} ${ww * 0.6} 0 Z`} fill={col} />}
        <rect x={x} y={top} width={ww} height={1500 - top} fill={col} />
        <rect x={toSun ? x : x + ww * 0.68} y={top} width={ww * 0.32} height={1500 - top} fill={dark(col, 0.16)} />
        <path d={toSun ? `M${x + ww - 2} ${top} V1400 M${x} ${top} H${x + ww}` : `M${x + 2} ${top} V1400 M${x} ${top} H${x + ww}`} stroke={edge} strokeWidth={3.4} fill="none" />
        {win && range(rows * cols).map((q) => { const cx = q % cols, cy = Math.floor(q / cols), on = rnd(seed + i * 77 + q * 3.1); return on < 0.72 ? <rect key={q} x={f1(x + 6 + (cx * (ww - 10)) / cols)} y={f1(top + 14 + cy * 19)} width={f1((ww - 10) / cols - 5)} height={10} fill={on < lit ? win : dark(col, 0.3)} opacity={on < lit ? 0.95 : 0.55} /> : null; })}
      </g>
    );
  })}</>
);
const CITY_FAR = <Buildings seed={3} n={26} x0={-80} step={62} w={[44, 84]} y={[800, 930]} col="#E59A8C" edge="#FFD9A0" win="" lit={0} />;
const CITY_MID = <Buildings seed={9} n={19} x0={-60} step={82} w={[62, 104]} y={[850, 1000]} col="#A8638C" edge="#FFB98A" win="#FFD98A" lit={0.12} />;
const CITY_NEAR = <Buildings seed={16} n={13} x0={-40} step={122} w={[96, 142]} y={[960, 1090]} col="#573B78" edge="#F58F86" win="#FFD071" lit={0.32} />;
const Cloud: React.FC<{ x: number; y: number; s: number; top: string; low: string }> = ({ x, y, s, top, low }) => (
  <g transform={`translate(${f1(x)} ${y}) scale(${s})`}>
    <path d="M-190 24 Q-214 -8 -170 -18 Q-160 -58 -112 -46 Q-86 -96 -28 -74 Q14 -112 62 -70 Q112 -84 126 -36 Q186 -40 192 4 Q236 10 214 30 Q100 44 -40 36 Q-140 42 -190 24 Z" fill={top} />
    <path d="M-190 24 Q-150 4 -96 14 Q-60 -14 -10 6 Q40 -18 92 8 Q150 -4 214 30 Q100 44 -40 36 Q-140 42 -190 24 Z" fill={low} /><path d="M-128 -42 Q-96 -30 -92 -8 M-10 -78 Q30 -62 30 -34 M100 -66 Q118 -48 112 -26" stroke={low} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.7} />
    <path d="M-168 44 Q-90 54 0 48 Q90 58 170 46 Q90 66 0 60 Q-90 66 -168 44 Z" fill={low} opacity={0.6} />
  </g>
);

const Drape: React.FC<{ x: number; w: number; top: number; bot: number; t: number; n: number; seed: number; cols: [string, string, string]; flip?: boolean }> = ({ x, w, top, bot, t, n, seed, cols, flip }) => {
  const at = (i: number, k: number) => x + (w * i) / n + (noise(t * 0.55 - k * 0.9 + i * 0.13, seed) * 26 + noise(t * 0.9 - k * 1.3 + i * 0.4, seed + 1) * 8) * k * k; // sway grows downwards and travels down the cloth
  const edge = (i: number) => [0, 0.25, 0.5, 0.75, 1].map((k): Pt => [at(i, k), lerp(top, bot, k) + (k === 1 ? (i % 2 ? 10 : -4) : 0)]);
  const side = (p: Pt[], back = false) => { const q = back ? [...p].reverse() : p; return q.map(([a, b], j) => (j === 0 ? `${f1(a)} ${f1(b)}` : `S${f1(a)} ${f1(b - (back ? -1 : 1) * (bot - top) * 0.09)} ${f1(a)} ${f1(b)}`)).join(" "); };
  return (
    <g strokeLinejoin="round">
      {range(n).map((i) => <path key={i} d={`M${side(edge(i))} Q${f1((at(i, 1) + at(i + 1, 1)) / 2)} ${bot + 16} ${side(edge(i + 1), true)} Z`} fill={cols[(i * 2 + (flip ? 1 : 0)) % 3]} />)}
      {range(n - 1).map((i) => <path key={i} d={`M${side(edge(i + 1))}`} fill="none" stroke={dark(cols[2], 0.35)} strokeWidth={i % 2 ? 2 : 3.4} opacity={0.6} />)}
      <path d={`M${side(edge(0))}`} fill="none" stroke={INK} strokeWidth={5} /><path d={`M${side(edge(n))}`} fill="none" stroke={INK} strokeWidth={5} /><path d={`M${range(n + 1).map((i) => `${f1(at(i, 1))} ${bot + (i % 2 ? 10 : -4)}`).join(" L")}`} fill="none" stroke={INK} strokeWidth={5} />
    </g>
  );
};

const BedBack: React.FC = () => (
  <g strokeLinejoin="round" strokeLinecap="round">
    {/* headboard */}
    <path d="M-262 60 V-404 Q-258 -452 -206 -456 H206 Q258 -452 262 -404 V60 Z" fill="#C4CDD8" stroke={INK} strokeWidth={5.6} /><path d="M-248 50 V-400 Q-244 -440 -204 -443 H204 Q240 -441 247 -410 Q200 -424 100 -424 H-150 Q-222 -420 -226 -370 V50 Z" fill="#EEF1F2" /><path d="M196 -424 Q240 -424 247 -396 V50 H214 V-380 Q212 -412 196 -424 Z" fill="#FFD9A6" /><path d="M-214 40 V-376 Q-210 -406 -180 -408 H176 Q202 -406 206 -376 V40 Z" fill="#A9755C" stroke={INK} strokeWidth={5} /><path d="M-206 -330 Q-60 -346 200 -326 M-206 -270 Q20 -290 200 -262" stroke="#8A5748" strokeWidth={4} fill="none" />
    <path d="M-60 -436 H60" stroke="#7E8AA2" strokeWidth={12} />
    {/* raised back of the mattress: navy side, white sheet */}
    <path d="M-262 70 Q-268 40 -250 -40 L-218 -360 Q-212 -392 -178 -394 H176 Q208 -392 212 -362 L240 60 Z" fill="#3D5488" stroke={INK} strokeWidth={5.6} />
    <path d="M-222 70 L-188 -366 Q-184 -390 -160 -391 H176 Q204 -390 209 -362 L238 66 Z" fill="#DDE3EE" /><path d="M-222 70 L-188 -366 Q-184 -390 -160 -391 H-90 L-110 70 Z" fill="#A9B4D2" /><path d="M150 -390 H176 Q204 -390 209 -362 L238 66 H196 Z" fill="#FFF3DC" />
    <path d={fold(-140, -160, -200, -40, 12, 18) + fold(150, -150, 214, -50, -10, 16) + fold(-120, -60, -210, 30, 10, 18) + fold(140, -70, 216, 14, -14, 18)} fill="#8E9CC4" />
    {/* two pillows */}
    <path d="M-206 -250 Q-240 -330 -196 -368 Q-20 -404 188 -372 Q236 -330 206 -246 Q20 -214 -206 -250 Z" fill="#C6D0E6" stroke={INK} strokeWidth={5} />
    <g transform="translate(0 -44)">
    <path d="M-212 -350 Q-246 -400 -222 -500 Q-206 -548 -150 -540 Q0 -566 148 -544 Q206 -548 220 -500 Q240 -408 208 -350 Q196 -318 146 -326 Q0 -304 -146 -324 Q-196 -316 -212 -350 Z" fill="#F4F3F0" stroke={INK} strokeWidth={5.6} />
    <path d="M-208 -352 Q-240 -400 -219 -498 Q-206 -540 -160 -537 Q-196 -470 -160 -400 Q-60 -344 140 -352 Q180 -352 206 -352 Q194 -324 146 -331 Q0 -309 -146 -329 Q-194 -322 -208 -352 Z" fill="#B4BFDC" /><path d="M150 -539 Q203 -543 216 -498 Q234 -410 206 -360 Q206 -470 150 -539 Z" fill="#FFE7BE" />
    <path d={fold(-196, -520, -130, -470, -12, 16) + fold(190, -520, 128, -474, 12, 14) + fold(-196, -340, -120, -384, 16, 16) + fold(188, -342, 124, -388, -14, 14) + fold(-90, -546, -80, -500, 8, 10)} fill="#8E9CC4" />
    </g>
  </g>
);
const BLK = { hi: "#A6DCD2", mid: "#6DB4B4", lo: "#437E98", dk: "#30577F" };
const BedFront: React.FC<{ t: number }> = ({ t }) => {
  const b = Math.sin(t * 1.7) * 2.2, h = (i: number) => noise(t * 0.6 + i * 0.5, 21) * 3, ft = noise(t * 0.7, 22) * 5;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M-300 330 Q-260 300 -150 300 L360 380 Q470 420 380 462 Q180 520 -60 520 Q-240 440 -300 330 Z" fill="#1B1444" opacity={0.42} />
      {/* wheels, column, chassis */}
      {([[-236, 330, 0.72], [-92, 474, 1], [338, 408, 0.9]] as const).map(([x, y, k]) => <g key={x} transform={`translate(${x} ${y}) scale(${k})`}><path d="M-15 -96 H15 L18 -46 H-18 Z" fill="#8493AC" stroke={INK} strokeWidth={5} /><circle cy={-28} r={34} fill="#2A2C4C" stroke={INK} strokeWidth={5} /><circle cy={-28} r={16} fill="#B9C4D2" stroke={INK} strokeWidth={4} /><path d="M12 -60 A34 34 0 0 1 32 -30" stroke="#FFC98A" strokeWidth={5} fill="none" /></g>)}
      <path d="M-250 170 L-112 344 V398 L-250 226 Z" fill="#6B7A98" stroke={INK} strokeWidth={5} /><path d="M-112 344 L350 268 V318 L-112 398 Z" fill="#4C5880" stroke={INK} strokeWidth={5} /><path d="M-106 350 L346 275 V286 L-106 362 Z" fill="#93A2BC" />
      <path d="M-206 226 L-150 296 V330 L-206 262 Z" fill="#F2B544" stroke={INK} strokeWidth={4} />
      {/* far rail */}
      <path d="M226 -20 V-96 Q228 -122 254 -116 L330 -70 Q350 -56 350 -32 V80 L226 10 Z" fill="#D9E1E8" stroke={INK} strokeWidth={5.4} /><path d="M250 -30 V-84 L326 -38 V20 Z" fill="#7C87B0" stroke={INK} strokeWidth={5} /><path d="M232 -96 Q234 -114 254 -108 L328 -64 Q342 -56 343 -40" fill="none" stroke="#FFE2AE" strokeWidth={6} />
      {/* blanket: side drape */}
      <path d={`M-262 -8 Q-276 90 ${-268 + h(1)} 170 Q${-250 + h(1)} 196 ${-232 + h(1)} 186 Q${-214 + h(2)} 236 ${-190 + h(2)} 226 Q${-172 + h(3)} 284 ${-146 + h(3)} 270 Q${-128 + h(4)} 322 ${-100 + h(4)} 312 L-60 150 L-200 -20 Z`} fill={BLK.lo} stroke={INK} strokeWidth={5.6} />
      <path d={fold(-250, 30, -254 + h(1), 168, -10, 26) + fold(-210, 60, -210 + h(2), 212, 14, 26) + fold(-168, 100, -166 + h(3), 262, -10, 28) + fold(-126, 150, -118 + h(4), 304, 12, 24)} fill={BLK.dk} /><path d={`M-240 40 Q-246 110 ${-238 + h(1)} 176 M-190 90 Q-196 160 ${-186 + h(2)} 218 M-146 130 Q-150 200 ${-140 + h(3)} 262`} stroke={BLK.mid} strokeWidth={9} fill="none" />
      {/* top: hips, two legs, feet standing up at the end */}
      <path d={`M-266 -6 Q-250 ${-44 + b} -150 ${-52 + b} Q0 ${-70 + b} 130 ${-50 + b} Q214 -42 236 -16 Q300 20 356 72 Q372 96 362 126 L350 196 L-112 262 Q-160 210 -192 130 Q-236 60 -266 -6 Z`} fill={BLK.mid} stroke={INK} strokeWidth={5.6} />
      <path d={`M-256 -4 Q-190 ${-34 + b} -120 ${-30 + b} Q-150 20 -118 90 Q-90 150 -96 256 L-112 260 Q-160 210 -190 130 Q-234 60 -256 -4 Z`} fill={BLK.lo} />
      {/* near leg */}
      <path d={`M-96 ${4 + b} Q-40 -30 14 6 Q40 50 62 ${92 + ft * 0.3} Q84 ${64 + ft} 104 ${96 + ft} Q118 150 108 226 L-60 250 Q-76 200 -70 150 Q-110 70 -96 ${4 + b} Z`} fill={BLK.mid} /><path d={`M-40 -14 Q-2 -18 16 14 Q40 56 60 ${98 + ft * 0.3} Q84 ${70 + ft} 98 ${98 + ft} Q70 ${98 + ft} 58 128 Q10 90 -8 40 Q-20 6 -40 -14 Z`} fill={BLK.hi} />
      <path d={`M-70 150 Q-20 178 40 168 Q74 190 60 234 L-60 250 Q-76 200 -70 150 Z`} fill={BLK.lo} />
      {/* far leg */}
      <path d={`M66 ${-14 + b} Q130 -34 174 -2 Q220 36 244 ${66 - ft * 0.3} Q268 ${38 - ft} 292 ${66 - ft} Q312 110 306 200 L140 224 Q150 160 132 120 Q84 60 66 ${-14 + b} Z`} fill={BLK.mid} /><path d={`M112 -24 Q156 -24 180 8 Q220 44 242 ${74 - ft * 0.3} Q266 ${44 - ft} 286 ${70 - ft} Q262 ${74 - ft} 248 108 Q200 74 170 34 Q146 -2 112 -24 Z`} fill={BLK.hi} />
      <path d={fold(58, -30, 128, 150, 14, 30)} fill={BLK.lo} />
      <path d={fold(-30, 40, 0, 120, 10, 14) + fold(150, 20, 200, 100, 8, 14) + fold(190, 120, 250, 190, -8, 18) + fold(20, 140, 80, 200, -8, 16) + fold(-130, 20, -150, 120, -10, 16) + fold(210, -20, 300, 60, 12, 14) + fold(286, 110, 330, 180, 8, 14)} fill={BLK.dk} opacity={0.75} />
      <path d={`M130 ${-46 + b} Q206 -38 230 -12 Q296 26 348 74`} fill="none" stroke="#FFE0A6" strokeWidth={7} />
      {([[70, 118, ft], [262, 84, -ft]] as const).map(([x, y, a]) => <g key={x} transform={`translate(${x} ${y}) rotate(${a * 0.7} 0 60)`}>
        <path d="M-62 74 Q-54 -20 -24 -58 Q10 -92 40 -56 Q60 -18 58 66 L20 110 H-50 Z" fill={BLK.mid} /><path d="M-62 74 Q-54 -20 -24 -58 Q-30 0 -16 84 L-50 110 Z" fill={BLK.lo} /><path d="M-24 -58 Q10 -92 40 -56 Q50 -36 54 -8 Q36 -40 8 -36 Q-14 -34 -22 -20 Q-28 -40 -24 -58 Z" fill={BLK.hi} />
        <path d="M-66 80 Q-54 -20 -24 -58 Q10 -92 40 -56 Q60 -18 58 60" fill="none" stroke={INK} strokeWidth={5} /><path d="M12 -70 Q30 -68 42 -46 Q54 -20 54 24" fill="none" stroke="#FFE3AE" strokeWidth={6} /><path d={fold(-8, -20, 4, 70, -10, 14) + fold(26, -26, 34, 60, 8, 12)} fill={BLK.dk} opacity={0.6} /></g>)}
      {/* folded-down sheet */}
      <path d={`M-270 14 Q-286 -30 -258 -52 Q-150 ${-88 + b} 0 ${-90 + b} Q140 ${-88 + b} 230 -52 Q252 -34 240 2 Q180 ${-28 + b} 90 ${-26 + b} Q30 ${-40 + b} -40 ${-24 + b} Q-160 ${-22 + b} -270 14 Z`} fill="#F7F5F0" stroke={INK} strokeWidth={5.6} />
      <path d={`M-268 8 Q-280 -26 -256 -46 Q-240 -20 -180 -30 Q-60 ${-52 + b} 20 ${-46 + b} Q130 ${-46 + b} 238 -8 Q180 ${-34 + b} 90 ${-32 + b} Q30 ${-46 + b} -40 ${-30 + b} Q-160 ${-28 + b} -268 8 Z`} fill="#AFBBDC" /><path d={fold(-190, -66, -210, -16, -8, 14) + fold(-90, -80, -70, -30, 8, 14) + fold(40, -84, 30, -36, -8, 12) + fold(140, -76, 170, -28, 8, 14)} fill="#8794C0" /><path d={`M20 ${-86 + b} Q140 ${-84 + b} 226 -50`} stroke="#FFE9BE" strokeWidth={6} fill="none" />
      {/* footboard */}
      <path d="M-122 176 Q-124 148 -96 144 L334 88 Q364 86 366 112 V262 Q364 284 340 288 L-92 350 Q-120 352 -122 326 Z" fill="#C7D0DC" stroke={INK} strokeWidth={6} /><path d="M-114 178 Q-114 156 -94 153 L334 97 Q356 95 358 114 L-114 178 Z" fill="#FFF0D2" /><path d="M-88 204 Q-88 192 -76 190 L318 138 Q334 136 334 150 V240 Q334 252 322 254 L-72 310 Q-88 312 -88 298 Z" fill="#B27A5E" stroke={INK} strokeWidth={5} /><path d="M-82 296 Q-84 304 -72 304 L322 248 Q329 247 329 238 V216 Q120 262 -82 272 Z" fill="#7C4A54" />
      <path d="M60 158 L172 143 V160 L60 176 Z" fill="#59668E" stroke={INK} strokeWidth={5} />
      {/* chart on a clip, bed control */}
      <g transform="translate(222 196) skewY(-7.5)"><path d="M-44 -34 H44 V92 H-44 Z" fill="#345E90" stroke={INK} strokeWidth={5} /><path d="M-35 -20 H35 V84 H-35 Z" fill="#FFF9EC" /><path d="M-26 0 l10 0 l6 -12 l8 22 l7 -12 h18 M-26 26 H26 M-26 42 H16 M-26 58 H22" stroke="#C2495A" strokeWidth={4} fill="none" /><rect x={-16} y={-44} width={32} height={20} rx={5} fill="#D9E1E8" stroke={INK} strokeWidth={4} /></g>
      {/* near rail */}
      <path d="M-280 40 V-52 Q-280 -84 -252 -66 L-176 34 Q-160 58 -160 84 V200 L-280 76 Z" fill="#DCE3EA" stroke={INK} strokeWidth={5.6} /><path d="M-258 36 V-34 L-182 62 V128 Z" fill="#59668E" stroke={INK} strokeWidth={5} /><path d="M-274 34 V-50 Q-272 -72 -254 -58 L-181 40" fill="none" stroke="#FFFFFF" strokeWidth={6} /><path d="M-274 44 V68 L-166 180 V160 Z" fill="#93A0C0" />
      <circle cx={-232} cy={86} r={7} fill="#5FC79A" stroke={INK} strokeWidth={3} /><circle cx={-206} cy={114} r={7} fill="#F2B544" stroke={INK} strokeWidth={3} />
    </g>
  );
};

const Flowers: React.FC<{ t: number }> = ({ t }) => {
  const F2: [number, number, number, string][] = [[-46, -150, -26, "#F2788C"], [44, -168, 22, "#FFC24F"], [0, -206, -3, "#F4F0FF"], [-74, -96, -44, "#FFC24F"], [74, -108, 40, "#F2788C"], [-14, -128, 6, "#C58BE8"], [28, -100, 16, "#F4F0FF"]];
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {[-58, -30, 12, 36, 62].map((a, i) => <path key={a} d="M0 0 Q-22 -70 0 -130 Q22 -66 0 0 Z" transform={`translate(0 -70) rotate(${a + noise(t * 0.7 + i, 31) * 3})`} fill={i % 2 ? "#3C8A68" : "#2A6A60"} stroke={INK} strokeWidth={4} />)}
      {F2.map(([x, y, a, c], i) => <g key={i} transform={`rotate(${noise(t * 0.6 + i * 0.7, 30) * 3} 0 -60)`}><path d={`M${x * 0.15} -50 Q${x * 0.4} ${y * 0.6} ${x} ${y}`} stroke="#2A6A60" strokeWidth={6} fill="none" /><g transform={`translate(${x} ${y}) rotate(${a})`}>{range(6).map((k) => <ellipse key={k} cy={-19} rx={13} ry={18} transform={`rotate(${k * 60})`} fill={k < 3 ? lite(c, 0.25) : c} stroke={INK} strokeWidth={3.4} />)}<circle r={11} fill="#8A4A3C" stroke={INK} strokeWidth={3} /></g></g>)}
      <path d="M-34 -84 H34 Q28 -60 40 -30 Q42 0 20 2 H-20 Q-42 0 -40 -30 Q-28 -60 -34 -84 Z" fill="#8ED3E0" stroke={INK} strokeWidth={5.5} /><path d="M10 -80 H30 Q24 -58 36 -30 Q38 -4 18 -2 H4 Q22 -40 10 -80 Z" fill="#FFD9A6" opacity={0.8} /><path d="M-26 -72 Q-22 -52 -32 -30" stroke="#fff" strokeWidth={6} fill="none" />
    </g>
  );
};

const MotesArt: React.FC<{ t: number; n: number; seed: number }> = ({ t, n, seed }) => <>{range(n).map((i) => { const x = rnd(i + seed) * 1100 + noise(t * 0.22 + i, seed) * 60 - t * 5, y = 420 + ((rnd(i * 3 + seed) * 1200 + t * (6 + rnd(i) * 12)) % 1200) + noise(t * 0.3 + i * 2, seed + 1) * 30, r = 1.2 + rnd(i * 5 + seed) ** 2 * 3; return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(r)} fill="#FFF0C4" opacity={(0.35 + 0.5 * Math.abs(noise(t * 0.8 + i * 1.7, seed + 2))).toFixed(2)} />; })}</>;

/** Private room at sunset. patient = actor from the waist up with the hips at (bedX, BED_HIP_Y). Keep bedX in about 330..480. */
export const Ward: React.FC<{ t: number; bedX?: number; showBed?: boolean; patient?: ReactNode; behind?: ReactNode; children?: ReactNode; front?: ReactNode }> = ({ t, bedX = BED_X, showBed = true, patient, behind, children, front }) => {
  const c = React.useContext(CamCtx), id = useUid(), P = proj(c), bx = bedX - BED_X, ZW = Z0 / 0.8, CE = -1000;
  const { x1: wx1, x2: wx2, y1: wy1, y2: wy2 } = WARD_WINDOW, u = (n: string) => `url(#${id}${n})`;
  const q = (Y: number, a: number, b: number, z1: number, z2: number): string => pts([P(a, Y, z1), P(a, Y, z2), P(b, Y, z2), P(b, Y, z1)]);
  const ecg = sweep(t, 196, 2.4, 34, regular, 2), sp = sweep(t + 0.3, 196, 2.4, 15, (v) => { const x = (((v % 0.82) + 0.82) % 0.82) / 0.82; return gauss(x, 0.28, 0.13) + 0.42 * gauss(x, 0.58, 0.11); }, 3), rs = sweep(t + 0.7, 196, 6, 11, (v) => Math.sin(v * 1.7), 4);
  const lean = noise(t * 0.12, 40) * 14;
  return (
    <>
      <Plane d={0.25}>
        <defs>
          <linearGradient id={id + "sky"} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4C4A9C" /><stop offset="0.3" stopColor="#8A5FB4" /><stop offset="0.52" stopColor="#EE8284" /><stop offset="0.72" stopColor="#FFB868" /><stop offset="1" stopColor="#FFE7A0" /></linearGradient>
          <radialGradient id={id + "sun"}><stop offset="0" stopColor="#FFFBE0" /><stop offset="0.16" stopColor="#FFF0B0" stopOpacity="0.95" /><stop offset="0.4" stopColor="#FFCB70" stopOpacity="0.5" /><stop offset="1" stopColor="#FF9A5C" stopOpacity="0" /></radialGradient>
        </defs>
        <rect x={-300} y={-300} width={1900} height={502} fill="#4C4A9C" /><rect x={-300} y={200} width={1900} height={760} fill={u("sky")} /><rect x={-300} y={955} width={1900} height={400} fill="#FFE0A0" />
        <Cloud x={((560 + t * 9 + 300) % 1700) - 200} y={400} s={1.15} top="#F9A08E" low="#A66AAE" /><Cloud x={((980 + t * 6 + 300) % 1700) - 200} y={520} s={0.95} top="#FFC48E" low="#D97A92" /><Cloud x={((220 + t * 7 + 300) % 1700) - 200} y={600} s={0.8} top="#FFD39A" low="#E88A88" /><Cloud x={((1240 + t * 9 + 300) % 1700) - 200} y={350} s={0.9} top="#E98F9E" low="#8D62AE" />
        <circle cx={WARD_SUN.x} cy={WARD_SUN.y + 20} r={360} fill={u("sun")} /><circle cx={WARD_SUN.x} cy={WARD_SUN.y + 20} r={54} fill="#FFFDEB" />
        <Cloud x={((700 + t * 11 + 300) % 1700) - 200} y={760} s={0.62} top="#FFE2A4" low="#F59C7C" />
        {range(6).map((i) => { const x = 1180 - ((t * 34 + i * 22) % 760), y = 560 + i * 9 + noise(t * 0.4, i) * 14 + (i % 2) * 14, w = 5 + Math.abs(Math.sin(t * 7 + i * 1.3)) * 6; return <path key={i} d={`M${x - 13} ${y - w} Q${x - 5} ${y - w} ${x} ${y} Q${x + 5} ${y - w} ${x + 13} ${y - w}`} stroke="#5A3A6E" strokeWidth={3.5} fill="none" strokeLinecap="round" />; })}
      </Plane>
      <Plane d={0.32}>{CITY_FAR}<rect x={-300} y={930} width={1900} height={400} fill="#FFC58E" opacity={0.4} /></Plane>
      <Plane d={0.42}>{CITY_MID}<rect x={-300} y={1040} width={1900} height={300} fill="#F58F86" opacity={0.3} /></Plane>
      <Plane d={0.54}>{CITY_NEAR}<path d="M1010 990 V840 M996 850 H1130 M1010 840 L1060 850 M1010 840 L990 850" stroke="#3E2A62" strokeWidth={6} /><circle cx={1010} cy={836} r={6} fill="#FF5A5A" opacity={0.4 + 0.6 * Math.abs(Math.sin(t * 2))} /></Plane>
      {/* floor and ceiling in real perspective */}
      <Plane d={0}>
        <defs>
          <linearGradient id={id + "fl"} gradientUnits="userSpaceOnUse" x1="0" y1={P(0, FY, ZW)[1]} x2="0" y2={P(0, FY, 2.4)[1]}><stop offset="0" stopColor="#B08BA0" /><stop offset="0.3" stopColor="#7F76A4" /><stop offset="1" stopColor="#3E3C78" /></linearGradient>
          <linearGradient id={id + "ce"} gradientUnits="userSpaceOnUse" x1="0" y1={P(0, CE, ZW)[1]} x2="0" y2={P(0, CE, 2.6)[1]}><stop offset="0" stopColor="#C79AA0" /><stop offset="1" stopColor="#4D4682" /></linearGradient>
          <linearGradient id={id + "pt"} x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFC45E" stopOpacity="1" /><stop offset="1" stopColor="#FF7A5C" stopOpacity="0.5" /></linearGradient>
        </defs>
        <g transform={`rotate(${c.r ?? 0} 540 960)`}>
          <polygon points={q(FY, -2600, 2600, 1.2, ZW)} fill={u("fl")} /><polygon points={q(CE, -2600, 2600, 1.2, ZW)} fill={u("ce")} />
          {/* window mirrored in the polish, then the panes of light thrown on the floor */}
          {[[40, 420], [450, 840]].map(([a, b]) => <polygon key={a} points={pts([P(a, FY + 20, ZW), P(b, FY + 20, ZW), P(b, 2 * FY - 420, ZW), P(a, 2 * FY - 420, ZW)])} fill="#FFC07E" opacity={0.26} />)}
          {range(4).map((i) => { const a = 40 + i * 205, b = a + 185, sh = (z: number) => -(ZW - z) * 330; return <g key={i}>{[[3.72, 3.12], [3.04, 2.42], [2.36, 1.8]].map(([z1, z2]) => <polygon key={z1} points={pts([P(a + sh(z1), FY, z1), P(b + sh(z1), FY, z1), P(b + sh(z2), FY, z2), P(a + sh(z2), FY, z2)])} fill={u("pt")} opacity={0.8 + noise(t * 0.4 + i, 41) * 0.06} />)}</g>; })}
          {range(9).map((i) => <polyline key={i} points={pts([P(-1600 + i * 400, FY, ZW), P(-1600 + i * 400, FY, 1.3)])} stroke="#3A3470" strokeWidth={2.4} opacity={0.45} fill="none" />)}{[3.4, 2.8, 2.2, 1.7].map((z) => <polyline key={z} points={pts([P(-2000, FY, z), P(2000, FY, z)])} stroke="#3A3470" strokeWidth={2.4} opacity={0.4} fill="none" />)}
          {range(9).map((i) => <polyline key={i} points={pts([P(-1600 + i * 400, CE, ZW), P(-1600 + i * 400, CE, 1.3)])} stroke="#4A3F7E" strokeWidth={2} opacity={0.5} fill="none" />)}{[3.5, 3, 2.5].map((z) => <polyline key={z} points={pts([P(-2000, CE, z), P(2000, CE, z)])} stroke="#4A3F7E" strokeWidth={2} opacity={0.5} fill="none" />)}
          <polygon points={q(CE + 2, -250, 160, 2.9, 3.6)} fill="#E8D9DE" stroke={INK} strokeWidth={4} /><polygon points={q(CE + 3, -225, 135, 2.95, 3.55)} fill="#FFF1D8" opacity={0.85} />
        </g>
      </Plane>
      {/* back wall with the window cut out */}
      <Plane d={0.8}>
        <defs>
          <linearGradient id={id + "wa"} gradientUnits="userSpaceOnUse" x1="-300" y1="0" x2="1400" y2="0"><stop offset="0" stopColor="#5A5C90" /><stop offset="0.32" stopColor="#8E88B4" /><stop offset="0.5" stopColor="#C79FAE" /><stop offset="0.9" stopColor="#BE94A8" /><stop offset="1" stopColor="#8A78A4" /></linearGradient>
          <linearGradient id={id + "hw"} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#44628A" /><stop offset="0.6" stopColor="#6289A4" /><stop offset="1" stopColor="#8FA9AE" /></linearGradient>
          <radialGradient id={id + "lamp"}><stop offset="0" stopColor="#FFF3D0" stopOpacity="0.85" /><stop offset="0.5" stopColor="#FFDFA8" stopOpacity="0.3" /><stop offset="1" stopColor="#FFD08A" stopOpacity="0" /></radialGradient>
        </defs>
        <path fillRule="evenodd" d={`M-900 158 H2000 V1546 H-900 Z M${wx1} ${wy1} V${wy2} H${wx2} V${wy1} Z`} fill={u("wa")} />
        <path d="M-900 158 H2000 V186 H-900 Z" fill="#E7C6C0" /><path d="M-900 186 H2000" stroke={INK} strokeWidth={3} opacity={0.7} />
        <path d="M-900 1488 H2000 V1546 H-900 Z" fill="#4B4880" /><path d="M-900 1488 H2000" stroke="#E0A9A8" strokeWidth={5} /><path d="M-900 1546 H2000" stroke={INK} strokeWidth={4} />
        <path d="M-900 1180 H540 M1260 1180 H2000" stroke="#6F6A9E" strokeWidth={5} opacity={0.7} /><path d="M-900 1184 H540 V1486 H-900 Z M1250 1184 H2000 V1486 H1250 Z" fill="#5C5E96" opacity={0.32} />
        {/* radiator under the window */}
        <g strokeLinejoin="round"><path d="M640 1240 H1180 V1452 H640 Z" fill="#8C7FA8" stroke={INK} strokeWidth={4} />{range(18).map((i) => <path key={i} d={`M${648 + i * 30} 1248 h18 v196 h-18 Z`} fill={i % 2 ? "#C6A6B4" : "#D8B6BC"} />)}</g>
        {/* window frame, mullions, sill */}
        <g strokeLinejoin="round">
          <path fillRule="evenodd" d={`M${wx1 - 26} ${wy1 - 26} H${wx2 + 26} V${wy2 + 10} H${wx1 - 26} Z M${wx1} ${wy1} V${wy2} H${wx2} V${wy1} Z`} fill="#F1D9CE" stroke={INK} strokeWidth={5} /><path d={`M${wx1} ${wy1} V${wy2} h12 V${wy1 + 12} H${wx2} V${wy1} Z`} fill="#A5789A" />
          {[wx1 + 322].map((x) => <g key={x}><path d={`M${x} ${wy1} h22 V${wy2} h-22 Z`} fill="#D9B2B2" stroke={INK} strokeWidth={4} /><path d={`M${x + 15} ${wy1} V${wy2}`} stroke="#FFF0D0" strokeWidth={5} /></g>)}<path d={`M${wx1} 470 H${wx2} v16 H${wx1} Z`} fill="#C79CA8" stroke={INK} strokeWidth={4} /><path d={`M${wx1} 473 H${wx2}`} stroke="#FFF0D0" strokeWidth={4} />
          <path d={`M${wx1 + 40} ${wy2} L${wx1 + 210} ${wy1} h70 L${wx1 + 110} ${wy2} Z M${wx1 + 400} ${wy2} L${wx1 + 570} ${wy1} h34 L${wx1 + 434} ${wy2} Z`} fill="#fff" opacity={0.13} /><rect x={wx1 + 296} y={760} width={14} height={80} rx={6} fill="#EEDFE0" stroke={INK} strokeWidth={3.5} />
          <path d={`M${wx1 - 50} ${wy2} H${wx2 + 50} V${wy2 + 34} H${wx1 - 50} Z`} fill="#FBE3CC" stroke={INK} strokeWidth={5} /><path d={`M${wx1 - 50} ${wy2 + 22} H${wx2 + 50} V${wy2 + 34} H${wx1 - 50} Z`} fill="#A5789A" />
          {/* sill: succulents, books */}
          <g transform={`translate(1010 ${wy2})`}>{[-50, -25, 0, 25, 50].map((a, i) => <path key={a} d="M0 0 Q-18 -44 0 -84 Q18 -44 0 0 Z" transform={`translate(0 -52) rotate(${a + noise(t * 0.5 + i, 50) * 2})`} fill={i % 2 ? "#4B7F72" : "#2F5F64"} stroke={INK} strokeWidth={3.4} />)}<path d="M-34 -56 H34 L26 0 H-26 Z" fill="#C2605C" stroke={INK} strokeWidth={4} /><path d="M10 -54 H30 L24 -2 H12 Z" fill="#FFB27A" /></g>
          <g transform={`translate(1130 ${wy2})`}><path d="M-46 0 v-20 h100 v20 Z" fill="#3F6C9C" stroke={INK} strokeWidth={3.5} /><path d="M-38 -20 v-18 h84 v18 Z" fill="#E0A04E" stroke={INK} strokeWidth={3.5} /><path d="M-42 -38 v-16 h92 v16 Z" fill="#A84F66" stroke={INK} strokeWidth={3.5} /></g>
        </g>
        {/* bed-head panel */}
        <g transform={`translate(${bx} 0)`} strokeLinejoin="round" strokeLinecap="round">
          <path d="M-60 470 H486 V1486 H-60 Z" fill={u("hw")} stroke={INK} strokeWidth={5} /><path d="M-60 470 H486 V500 H-60 Z" fill="#A9755C" stroke={INK} strokeWidth={4} /><path d="M-60 494 H486" stroke="#E7AE84" strokeWidth={4} /><path d="M474 500 V1486" stroke="#FFD9A6" strokeWidth={7} />
          <path d="M126 500 V1486 M304 500 V1486" stroke="#38557C" strokeWidth={3} opacity={0.6} />
          <rect x={250} y={520} width={210} height={26} rx={10} fill="#FFF6DE" stroke={INK} strokeWidth={4.5} /><ellipse cx={370} cy={640} rx={260} ry={260} fill={u("lamp")} />
          {/* service rail: gauges, sockets, call button */}
          <path d="M-60 960 H486 V1090 H-60 Z" fill="#C9CEDC" stroke={INK} strokeWidth={5} /><path d="M-60 964 H486 V976 H-60 Z" fill="#FFF3E0" /><path d="M-60 1066 H486 V1088 H-60 Z" fill="#8488AC" />
          {[0, 1].map((i) => <g key={i} transform={`translate(${222 + i * 238} 0)`}><rect x={-13} y={926} width={26} height={54} fill="#8FA0BC" stroke={INK} strokeWidth={4} /><circle cy={908} r={30} fill="#FFFBF0" stroke={INK} strokeWidth={5} /><path d={`M0 908 L${f1(17 * Math.cos(-2.2 + i + noise(t * 3, i) * 0.14))} ${f1(908 + 17 * Math.sin(-2.2 + i + noise(t * 3, i) * 0.14))}`} stroke="#D8434A" strokeWidth={5} /><rect x={-16} y={992} width={32} height={62} rx={9} fill={i ? "#F4F6FA" : "#5FC79A"} stroke={INK} strokeWidth={4} /><rect x={-7} y={f1(1006 + noise(t * 4, i + 5) * 5)} width={14} height={14} rx={7} fill={i ? "#D8434A" : "#fff"} /></g>)}
          {[0, 1].map((i) => <g key={i} transform={`translate(${86 + i * 62} 1022)`}><rect x={-24} y={-26} width={48} height={48} rx={7} fill="#F6F4F2" stroke={INK} strokeWidth={4} /><circle cx={-8} cy={-2} r={4} fill={INK} /><circle cx={8} cy={-2} r={4} fill={INK} /></g>)}
          <path d="M148 1040 Q160 1130 110 1190 Q70 1240 80 1330" stroke="#2E3560" strokeWidth={7} fill="none" />
          {/* whiteboard above */}
          <path d="M150 236 H410 V420 H150 Z" fill="#F4EFEF" stroke={INK} strokeWidth={5} /><path d="M160 246 H400 V262 H160 Z" fill="#fff" /><text x={280} y={300} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={36} fill="#3B4C8E">ROOM 214</text><path d="M176 330 h124 M176 356 h170 M176 382 h96" stroke="#7C86B8" strokeWidth={6} /><path d="M352 384 q-22 -18 -11 -30 q10 -6 11 6 q3 -12 13 -5 q10 12 -13 29 Z" fill="#E0586A" /><path d="M150 420 H410 V430 H150 Z" fill="#8488AC" stroke={INK} strokeWidth={3} />
        </g>
        {/* curtains */}
        <path d="M500 262 H1420" stroke={INK} strokeWidth={18} strokeLinecap="round" /><path d="M500 260 H1420" stroke="#D9A982" strokeWidth={9} strokeLinecap="round" />
        <Drape x={514} w={112} top={268} bot={1420} t={t} n={6} seed={61} cols={["#E88A72", "#C9627A", "#A24A7A"]} /><Drape x={1096} w={250} top={268} bot={1420} t={t + 4} n={9} seed={63} cols={["#FFB07C", "#E88A72", "#BC5A78"]} flip />
      </Plane>
      {/* light shafts, behind the bed */}
      <Plane d={0.85} blend="screen">
        <defs><linearGradient id={id + "sh"} gradientUnits="userSpaceOnUse" x1="860" y1="560" x2="300" y2="1640"><stop offset="0" stopColor="#FFCB78" stopOpacity="0" /><stop offset="0.12" stopColor="#FFCB78" stopOpacity="0.62" /><stop offset="0.6" stopColor="#FF9A5E" stopOpacity="0.2" /><stop offset="1" stopColor="#FF8A5E" stopOpacity="0" /></linearGradient></defs>
        {[[570, 700, 0.8], [730, 868, 1], [916, 1010, 0.9], [1040, 1200, 0.7]].map(([a, b, o], i) => <polygon key={a} points={`${a},310 ${b},310 ${b - 540 + lean},1700 ${a - 700 + lean},1700`} fill={u("sh")} opacity={o * (0.55 + noise(t * 0.35 + i * 2, 42) * 0.12)} />)}
      </Plane>
      {/* furniture beside the bed */}
      <Plane d={0.9}>
        <g transform={`translate(${bx} 0)`} strokeLinejoin="round" strokeLinecap="round">
          {/* balloon */}
          <path d={`M${40 + noise(t * 0.5, 71) * 16} 430 Q${-10 + noise(t * 0.5 - 0.6, 71) * 22} 760 -44 1186`} stroke="#5A4A7E" strokeWidth={3.4} fill="none" /><g transform={`translate(${40 + noise(t * 0.5, 71) * 16} ${430 + noise(t * 0.4, 72) * 8}) rotate(${noise(t * 0.5, 71) * 7}) scale(0.8)`}><path d="M0 0 Q-96 -70 -98 -146 Q-92 -214 -34 -208 Q-6 -202 0 -174 Q8 -204 38 -208 Q96 -210 98 -146 Q94 -70 0 0 Z" fill="#E0586A" stroke={INK} strokeWidth={5.4} /><path d="M0 -10 Q80 -70 92 -146 Q90 -190 60 -200 Q78 -120 0 -10 Z" fill="#FFA07C" /><path d="M-78 -150 Q-74 -186 -46 -190" stroke="#FFD9D4" strokeWidth={11} fill="none" /><path d="M-9 0 h18 l-4 12 h-10 Z" fill="#A23A5A" stroke={INK} strokeWidth={4} /><text y={-122} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={34} fill="#FFF3EA">GET</text><text y={-86} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={34} fill="#FFF3EA">WELL</text></g>
          {/* monitor on its arm */}
          {tube("M-120 640 L-40 598 L110 632", 20, "#8E99B8")}<circle cx={-40} cy={598} r={17} fill="#C9D0DE" stroke={INK} strokeWidth={5} />
          <g transform="translate(116 584) rotate(-1.5)">
            <path d="M-132 -112 Q-132 -126 -118 -126 H118 Q132 -126 132 -112 V104 Q132 120 116 120 H-116 Q-132 120 -132 104 Z" fill="#D3D9E4" stroke={INK} strokeWidth={5.4} /><path d="M112 -122 Q128 -122 128 -110 V102 Q128 116 112 116 Z" fill="#FFD6A2" /><rect x={-118} y={-112} width={228} height={192} rx={8} fill="#0B1E30" stroke={INK} strokeWidth={5} />
            <path d="M-118 -52 H110 M-118 14 H110 M40 -112 V80" stroke="#17405A" strokeWidth={2} />
            <g transform="translate(-112 -58) scale(0.76 1)"><path d={ecg.d} fill="none" stroke="#5CFFA0" strokeWidth={4.5} strokeLinejoin="round" /><circle cx={ecg.pen} cy={ecg.y} r={5} fill="#EFFFF4" /></g><g transform="translate(-112 6) scale(0.76 1)"><path d={sp.d} fill="none" stroke="#6FDCFF" strokeWidth={3.6} /></g><g transform="translate(-112 50) scale(0.6 1)"><path d={rs.d} fill="none" stroke="#FFD75C" strokeWidth={3.6} /></g>
            <text x={106} y={-62} textAnchor="end" fontFamily={FONT} fontWeight={700} fontSize={48} fill="#5CFFA0">{73 + Math.round(noise(Math.floor(t * 1.2) * 0.7, 80) * 2)}</text><text x={106} y={4} textAnchor="end" fontFamily={FONT} fontWeight={700} fontSize={40} fill="#6FDCFF">97</text><text x={106} y={58} textAnchor="end" fontFamily={FONT} fontWeight={700} fontSize={27} fill="#FFD75C">118/76</text>
            <path d="M22 -84 q-10 -9 -5 -15 q5 -3 5 3 q1 -6 6 -3 q5 6 -6 15 Z" fill="#FF6A7A" opacity={regular(t) > 0.3 ? 1 : 0.35} /><path d="M-112 -108 L-40 -108 L-96 76 H-112 Z" fill="#fff" opacity={0.08} />
            {[-90, -62, -34].map((x) => <rect key={x} x={x} y={92} width={18} height={14} rx={4} fill="#7E8AAC" />)}<circle cx={92} cy={100} r={7} fill="#5CFFA0" />
          </g>
          <path d="M160 702 Q196 860 214 1000 Q230 1090 270 1130" stroke={INK} strokeWidth={9} fill="none" /><path d="M160 702 Q196 860 214 1000 Q230 1090 270 1130" stroke="#7FA6D8" strokeWidth={4.5} fill="none" /><path d="M130 704 Q150 900 178 1050 Q190 1120 250 1160" stroke="#3E4270" strokeWidth={6} fill="none" />
          {/* bedside cabinet */}
          <path d="M-100 1616 Q0 1650 200 1620 L190 1580 H-90 Z" fill="#1B1444" opacity={0.4} />
          <path d="M-86 1216 H168 V1602 H-86 Z" fill="#9C6A62" stroke={INK} strokeWidth={5} /><path d="M126 1220 H165 V1598 H126 Z" fill="#E8A878" /><path d="M-74 1236 H116 V1350 H-74 Z M-74 1366 H116 V1588 H-74 Z" fill="#7E5260" stroke={INK} strokeWidth={4} /><path d="M-6 1284 h54 M-6 1410 h54" stroke="#E9DCE0" strokeWidth={10} /><path d="M-104 1186 H186 V1218 H-104 Z" fill="#E9C6B8" stroke={INK} strokeWidth={5} /><path d="M-100 1206 H182 V1215 H-100 Z" fill="#A5789A" />
          <g transform="translate(-2 1186)"><Flowers t={t} /></g>
          <g transform="translate(-84 1186)"><path d="M-14 0 L-4 -96 H60 L52 0 Z" fill="#FFF3DE" stroke={INK} strokeWidth={4.5} /><path d="M26 -44 q-22 -18 -10 -30 q9 -6 11 5 q4 -11 13 -4 q8 12 -14 29 Z" fill="#E0586A" /><path d="M6 -22 h34" stroke="#8488AC" strokeWidth={4.5} /></g>
          <g transform="translate(96 1186)"><path d="M-10 0 L-24 -80 H34 L42 0 Z" fill="#BFE0EE" stroke={INK} strokeWidth={4.5} /><text x={9} y={-46} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={21} fill="#345E90">GET</text><text x={12} y={-22} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={21} fill="#345E90">WELL!</text></g>
          <g transform="translate(154 1186)"><path d="M-22 -72 H22 L18 0 H-18 Z" fill="#DDF4F8" opacity={0.65} /><path d="M-20 -46 H20 L17 -3 H-17 Z" fill="#8ED3E0" opacity={0.85} /><path d="M-22 -72 H22 L18 0 H-18 Z" fill="none" stroke={INK} strokeWidth={4.5} /><path d="M12 -64 L9 -8" stroke="#FFF3D0" strokeWidth={5} /></g>
          {/* drip stand on the window side */}
          <g transform="translate(700 1634) scale(-1.14 1.14)"><DripStand t={t * 0.45} seed={5} k={(q1) => mix(q1, "#B07A9A", 0.2)} /></g><circle cx={616} cy={f1(770 + ((t * 0.9) % 1) ** 2 * 34)} r={4.6} fill="#EFFFFF" stroke={INK} strokeWidth={2} />
        </g>
        {/* visitor armchair by the window */}
        <g transform="translate(930 1600)" strokeLinejoin="round" strokeLinecap="round"><ellipse cx={-10} cy={6} rx={190} ry={26} fill="#1B1444" opacity={0.42} /><path d="M-116 -40 l-10 44 M120 -40 l12 44 M-70 -40 l-4 30 M76 -40 l4 30" stroke={INK} strokeWidth={17} /><path d="M-122 -470 Q-120 -520 -60 -524 H70 Q126 -520 126 -468 L134 -170 H-130 Z" fill="#3E6C93" stroke={INK} strokeWidth={5.4} /><path d="M30 -520 H70 Q122 -516 122 -468 L129 -176 H70 Q90 -380 30 -520 Z" fill="#D98A7C" /><path d="M-60 -500 Q-90 -330 -72 -180 M20 -508 Q34 -340 24 -180" stroke="#274B74" strokeWidth={5} fill="none" /><path d="M-116 -206 Q0 -230 122 -206 L128 -120 H-122 Z" fill="#4F86A8" stroke={INK} strokeWidth={5} /><path d="M40 -218 Q90 -216 118 -204 L123 -126 H60 Z" fill="#F0A584" /><path d="M-122 -124 H128 V-40 H-122 Z" fill="#2E5179" stroke={INK} strokeWidth={5} />{[-1, 1].map((s) => <path key={s} d={`M${s * 100} -290 Q${s * 108} -322 ${s * 146} -318 Q${s * 178} -312 ${s * 174} -276 L${s * 166} -36 H${s * 112} Z`} fill={s > 0 ? "#C77F7E" : "#38628A"} stroke={INK} strokeWidth={5.4} />)}<path d="M-168 -286 Q-164 -308 -142 -308 Q-118 -308 -110 -288" stroke="#8FC2D4" strokeWidth={8} fill="none" />
          <path d="M-96 -516 Q-60 -540 -14 -526 Q6 -430 -10 -330 Q-50 -300 -104 -326 Q-124 -430 -96 -516 Z" fill="#8A6CC0" stroke={INK} strokeWidth={5.5} /><path d={fold(-80, -500, -86, -340, -10, 18) + fold(-40, -510, -44, -334, 10, 18)} fill="#5E4698" /></g>
      </Plane>
      {behind && <Plane d={0.94}>{behind}</Plane>}
      <Plane>
        {showBed && <g transform={`translate(${bedX} ${BED_HIP_Y})`}><path d="M-290 300 L-250 60 H260 L330 360 Q100 460 -80 460 Z" fill="#1B1444" opacity={0.4} /><BedBack /></g>}
        {patient}
        {showBed && <g transform={`translate(${bedX} ${BED_HIP_Y})`}><BedFront t={t} /></g>}
        {children}
      </Plane>
      {/* haze and dust between us and them */}
      <Plane d={1.1} blend="screen">
        <defs><linearGradient id={id + "s2"} gradientUnits="userSpaceOnUse" x1="980" y1="420" x2="260" y2="1700"><stop offset="0" stopColor="#FFC070" stopOpacity="0" /><stop offset="0.22" stopColor="#FFC070" stopOpacity="0.24" /><stop offset="1" stopColor="#FF8A5E" stopOpacity="0" /></linearGradient></defs>
        {[[760, 900], [1000, 1130]].map(([a, b], i) => <polygon key={a} points={`${a},200 ${b},200 ${b - 560 + lean * 2},1900 ${a - 760 + lean * 2},1900`} fill={u("s2")} opacity={0.6 + noise(t * 0.3 + i * 3, 44) * 0.2} />)}
        <MotesArt t={t} n={46} seed={90} />
      </Plane>
      {front && <Plane d={1.3}>{front}</Plane>}
      <Plane d={0}>
        <defs><radialGradient id={id + "vg"} cx="0.56" cy="0.42" r="0.8"><stop offset="0.5" stopColor="#1A1048" stopOpacity="0" /><stop offset="1" stopColor="#1A1048" stopOpacity="0.62" /></radialGradient></defs>
        <rect width={1080} height={1920} fill={u("vg")} />
      </Plane>
    </>
  );
};

// ================================================================ FLATLINE
const BEATS = (() => { const pre: [number, number][] = [], post: [number, number][] = []; let x = -0.12; for (let i = 0; i < 60; i++) { pre.push([x, 0.55 + rnd(i * 3) * 0.7]); x -= 0.26 + rnd(i * 7 + 2) * 0.34; } let y = 0.16, a = 0.62; for (let i = 0; i < 4; i++) { post.push([y, a]); y += 0.32 + i * 0.12; a *= 0.45; } return [...pre, ...post]; })();
const dying = (t: number) => { const alive = 1 - clamp((t + 0.1) / 1.6), fib = (noise(t * 13, 101) * 0.09 + noise(t * 27, 102) * 0.05) * (0.25 + 0.75 * alive); let v = fib; for (const [b, a] of BEATS) { const x = t - b; if (x > -0.25 && x < 0.45) v += a * beatShape(x); } return v; };

/** Full-frame close-up of the monitor. `from` = the moment the heart gives in: erratic before, near flat and full alarm after. */
export const FlatlineInsert: React.FC<{ t: number; from: number }> = ({ t, from }) => {
  const id = useUid(), u = t - from, bad = u > 0.12, on = bad && (u * 3.4) % 1 < 0.6, k = clamp(u / 0.7), hr = Math.round(u < 0 ? 148 + noise(t * 4, 110) * 16 : lerp(148, 0, k ** 0.7)), G = bad ? "#FF4A55" : "#58FF9C";
  const e = sweep(u + 40 * 1.6, 940, 1.6, 235, (v) => dying(v - 40 * 1.6), 4), pl = sweep(u + 76, 640, 2.2, 70, (v) => { const w = v - 76, x = (((w % 0.5) + 0.5) % 0.5) / 0.5; return (gauss(x, 0.3, 0.13) + 0.35 * gauss(x, 0.62, 0.1)) * (1 - clamp((w + 0.05) / 0.9)) * 1 + noise(w * 9, 111) * 0.05; }, 5), rs = sweep(u + 80, 640, 4, 42, (v) => Math.sin((v - 80) * 3.4) * (1 - clamp((v - 80) / 1.4)), 6);
  const z = 1 + clamp((t - from + 2) / 6) * 0.07, shx = bad ? noise(t * 14, 112) * 5 * (1 - clamp(u / 2)) : 0;
  const breathe = noise(t * 0.8, 113) * 22;
  return (
    <>
      <Plane>
        <defs>
          <radialGradient id={id + "bg"} cx="0.45" cy="0.42" r="0.75"><stop offset="0" stopColor={bad ? "#3A0F2C" : "#0E3140"} /><stop offset="1" stopColor={bad ? "#12061E" : "#050F20"} /></radialGradient>
          <linearGradient id={id + "bz"} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8B94B4" /><stop offset="0.5" stopColor="#4B5278" /><stop offset="1" stopColor="#23264A" /></linearGradient>
          <pattern id={id + "sc"} width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="2.4" fill="#000" opacity="0.34" /></pattern>
          <pattern id={id + "gr"} width="72" height="72" patternUnits="userSpaceOnUse"><path d="M0 0 H72 M0 0 V72" stroke={bad ? "#FF6A7A" : "#5CE0D0"} strokeWidth="2" opacity="0.17" /></pattern>
        </defs>
        <rect x={-700} y={-300} width={2500} height={2520} fill="#0A0A22" />
        <g transform={`translate(${540 + shx} 960) rotate(-3.2) scale(${z}) translate(-540 -960)`} strokeLinejoin="round" strokeLinecap="round">
          <rect x={-90} y={60} width={1260} height={1800} rx={90} fill={`url(#${id}bz)`} stroke={INK} strokeWidth={12} /><rect x={-74} y={76} width={1228} height={1768} rx={78} fill="none" stroke="#C9D3EE" strokeWidth={7} opacity={0.5} />
          <rect x={-20} y={150} width={1120} height={1440} rx={34} fill={`url(#${id}bg)`} stroke="#05040F" strokeWidth={18} /><rect x={-10} y={160} width={1100} height={1420} rx={26} fill={`url(#${id}gr)`} />
          {/* alarm bar */}
          <rect x={10} y={182} width={1060} height={168} rx={18} fill={bad ? (on ? "#FF2F42" : "#6E1230") : "#123F4C"} stroke={bad ? "#FFB0A8" : "#2C7C84"} strokeWidth={5} />
          <path d="M96 318 L150 216 L204 318 Z" fill={bad ? "#FFE45C" : "#2C7C84"} stroke={INK} strokeWidth={6} /><path d="M150 250 v32 M150 301 v2" stroke={INK} strokeWidth={14} /><text x={620} y={300} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={bad ? 98 : 80} letterSpacing={bad ? 5 : 2} fill={bad ? "#FFF6EE" : "#7FD8D0"}>{bad ? "NO PULSE" : "HEART MONITOR"}</text>
          {/* the big trace */}
          <text x={84} y={440} fontFamily={FONT} fontWeight={700} fontSize={56} fill={G}>ECG</text>
          <g transform="translate(70 760)"><path d={e.d} fill="none" stroke={G} strokeWidth={34} opacity={0.16} /><path d={e.d} fill="none" stroke={G} strokeWidth={17} opacity={0.4} /><path d={e.d} fill="none" stroke={lite(G, 0.55)} strokeWidth={8} /><circle cx={e.pen} cy={e.y} r={30} fill={G} opacity={0.4} /><circle cx={e.pen} cy={e.y} r={13} fill="#fff" /></g>
          <path d="M10 930 H1070 M700 930 V1560 M10 1250 H700" stroke={bad ? "#8C3350" : "#1F5F6C"} strokeWidth={5} />
          {/* heart rate */}
          <g transform={`translate(890 1010) scale(${1 + (dying(u) > 0.3 ? 0.18 : 0)})`}><path d="M0 62 Q-84 4 -64 -40 Q-36 -70 0 -28 Q36 -70 64 -40 Q84 4 0 62 Z" fill={on || !bad ? "#FF4A55" : "#7A1C38"} stroke={INK} strokeWidth={6} /></g>
          <text x={885} y={1346} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={hr > 99 ? 172 : 260} fill={G} opacity={bad && !on ? 0.55 : 1}>{hr}</text><text x={885} y={1420} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={54} fill={G} opacity={0.8}>BPM</text>
          <rect x={740} y={1452} width={300} height={82} rx={14} fill={on ? "#FF2F42" : "#2A1036"} opacity={bad ? 1 : 0} /><text x={890} y={1514} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={56} fill="#FFF6EE" opacity={bad ? 1 : 0}>ALARM</text>
          <text x={46} y={1000} fontFamily={FONT} fontWeight={700} fontSize={46} fill="#6FDCFF">SpO₂  {bad ? Math.round(lerp(88, 61, k)) : 93}%</text><g transform="translate(36 1190)"><path d={pl.d} fill="none" stroke="#6FDCFF" strokeWidth={18} opacity={0.22} /><path d={pl.d} fill="none" stroke="#A9ECFF" strokeWidth={7} /></g>
          <text x={46} y={1320} fontFamily={FONT} fontWeight={700} fontSize={46} fill="#FFD75C">BP  {bad ? `${Math.round(lerp(88, 41, k))}/${Math.round(lerp(52, 20, k))}` : "94/58"}</text><g transform="translate(36 1450)"><path d={rs.d} fill="none" stroke="#FFD75C" strokeWidth={16} opacity={0.2} /><path d={rs.d} fill="none" stroke="#FFE9A0" strokeWidth={7} /></g>
          <rect x={-10} y={160} width={1100} height={1420} rx={26} fill={`url(#${id}sc)`} /><rect x={-10} y={160 + ((t * 620) % 1420)} width={1100} height={90} fill="#fff" opacity={0.045} />
          {/* bezel: keys, alarm lamp, screws */}
          {range(5).map((i) => <g key={i} transform={`translate(${130 + i * 150} 1716)`}><rect x={-54} y={-40} width={108} height={80} rx={18} fill="#5C648C" stroke={INK} strokeWidth={7} /><rect x={-47} y={-34} width={94} height={30} rx={12} fill="#98A3C8" opacity={0.7} /><path d={["M-16 4 h32 M0 -12 v32", "M-16 4 h32", "M-14 16 l14 -26 l14 26 Z", "M-18 4 l10 0 l6 -16 l8 28 l6 -12 h8", "M0 -14 a18 18 0 1 0 1 0"][i]} stroke="#E9EEFF" strokeWidth={7} fill="none" /></g>)}
          <circle cx={960} cy={1716} r={56} fill="#5C648C" stroke={INK} strokeWidth={8} /><circle cx={960} cy={1716} r={38} fill={on ? "#FF5A5A" : "#7A2438"} stroke={INK} strokeWidth={6} /><path d="M936 1702 a28 28 0 0 1 22 -16" stroke="#FFD9D0" strokeWidth={7} fill="none" />
          <text x={540} y={128} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={36} letterSpacing={10} fill="#D3DBF2" opacity={0.7}>PATIENT MONITOR</text>
        </g>
      </Plane>
      {/* reflection in the glass: someone with both hands on their head, and the ceiling lights */}
      <Plane d={1.04} blur={10} o={0.24} blend="screen">
        <g transform={`translate(${430 + breathe} 0)`} fill={bad ? "#C08AD0" : "#7FB4CC"}><path d="M-420 1640 Q-410 1330 -230 1270 L-86 1220 V1120 H96 V1220 L240 1270 Q420 1330 430 1640 Z" /><path d="M-160 960 Q-190 820 -110 760 Q-130 720 -60 720 Q20 670 90 726 Q170 740 168 840 Q190 890 160 960 Q160 1070 80 1140 Q0 1190 -76 1140 Q-156 1070 -160 960 Z" /></g>
      </Plane>
      <Plane d={1.08}>
        <g fill="#fff"><polygon points={`${620 + breathe},120 ${860 + breathe},100 ${240 + breathe},1600 ${20 + breathe},1600`} opacity={0.055} /><polygon points={`${920 + breathe},100 ${980 + breathe},100 ${360 + breathe},1600 ${300 + breathe},1600`} opacity={0.08} /></g>
        <rect x={-700} y={-300} width={2500} height={2520} fill="#FF1030" opacity={on ? 0.13 : 0} />
        <defs><radialGradient id={id + "vg"} gradientUnits="userSpaceOnUse" cx="540" cy="860" r="1150"><stop offset="0.45" stopColor="#05030F" stopOpacity="0" /><stop offset="1" stopColor="#05030F" stopOpacity="0.85" /></radialGradient></defs><rect x={-700} y={-300} width={2500} height={2520} fill={`url(#${id}vg)`} />
      </Plane>
    </>
  );
};
