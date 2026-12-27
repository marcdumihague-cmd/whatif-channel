// YouTube thumbnails in the HQ style, own entry (ENTRY=src/hq/thumb.tsx): Zoe is Ivy's drawing recoloured, which must not leak into the film
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { INK, Light, mix, rnd } from "./core";
import { CAST } from "./head";
import { Actor, FIT } from "./body";
import { font } from "./fx";
Object.assign(CAST.IVY, { hair: "#EDB73E", brow: "#A8741E", iris: "#2F86E8" });
Object.assign(FIT.IVY, { top: "#FF5FA2", sleeve: "#FF5FA2", rib: "#D93E82", under: "#FFFFFF" });
Object.assign(FIT.ME, { top: "#2F6BE0", sleeve: "#2F6BE0", rib: "#2354B8", under: "#2F6BE0" });
const LIT: Light = { side: -1, key: "#FFE2B0", rim: "#FFFFFF", amb: "#6A4E9C" };

const Mask: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`} stroke={INK} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-92 -30Q-150 -60 -190 -20M92 -30Q150 -60 184 -6" fill="none" strokeWidth={9} />
    <path d="M0 -132C66 -132 102 -84 100 -20C98 54 54 128 0 134C-54 128 -98 54 -100 -20C-102 -84 -66 -132 0 -132Z" fill="#FFFFFF" strokeWidth={11} />
    <path d="M40 -120C92 -92 98 -40 92 6C84 66 50 116 4 126C52 70 74 -40 40 -120Z" fill="#C9C6E6" stroke="none" />
    <path d="M-74 -46L-18 -20Q-26 8 -50 2Q-72 -6 -74 -46ZM74 -46L18 -20Q26 8 50 2Q72 -6 74 -46Z" fill={INK} strokeWidth={5} />
    <path d="M-40 62Q0 92 42 58" fill="none" strokeWidth={10} /><path d="M-62 -92Q-40 -112 -10 -114" fill="none" stroke="#FFFFFF" strokeWidth={9} />
  </g>
);
const Phone: React.FC = () => (
  <g strokeLinejoin="round"><rect x={-88} y={-170} width={176} height={312} rx={26} fill="#2B2F48" stroke={INK} strokeWidth={11} /><rect x={-72} y={-152} width={144} height={276} rx={14} fill="#FF2E4D" />
    <g transform="translate(0 -40)"><Mask s={0.62} /></g><text y={92} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={36} fill="#FFFFFF">GHOST</text></g>
);
const Lockers: React.FC = () => (
  <g>
    <rect width={1280} height={720} fill="#2BB3C0" />
    {Array.from({ length: 9 }, (_, i) => { const x = i * 156 - 60, c = i % 2 ? "#25A5B4" : "#33BECB"; return <g key={i} stroke={INK} strokeWidth={6}>
      <rect x={x} y={-10} width={156} height={760} fill={c} /><path d={`M${x + 10} 0V720`} stroke="#8FF0F0" strokeWidth={6} opacity={0.6} />
      {[0, 1, 2, 3].map((k) => <path key={k} d={`M${x + 42} ${84 + k * 22}h72`} strokeWidth={8} opacity={0.75} />)}
      <rect x={x + 116} y={330} width={18} height={62} rx={6} fill="#E8EDF5" strokeWidth={5} />
    </g>; })}
    <path d="M-20 -20L420 -20L120 740H-20Z" fill="#FFF3C4" opacity={0.28} /><path d="M560 -20L760 -20L460 740H260Z" fill="#FFF3C4" opacity={0.16} />
  </g>
);
const Bubble: React.FC<{ x: number; y: number; w: number; h: number; tail: string; children: React.ReactNode }> = ({ x, y, w, h, tail, children }) => (
  <g strokeLinejoin="round" stroke={INK}><path d={tail} fill="#FFFFFF" strokeWidth={20} /><ellipse cx={x} cy={y} rx={w / 2} ry={h / 2} fill="#FFFFFF" strokeWidth={20} />
    <path d={tail} fill="#FFFFFF" stroke="none" /><ellipse cx={x} cy={y} rx={w / 2} ry={h / 2} fill="#FFFFFF" stroke="none" />{children}</g>
);
const Ghost: React.FC = () => (
  <AbsoluteFill style={{ background: "#2BB3C0" }}>
    <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute", filter: "blur(2px)" }}><Lockers /></svg>
    <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
      <defs><radialGradient id="v" cx="0.5" cy="0.5" r="0.75"><stop offset="0.6" stopColor="#150A33" stopOpacity="0" /><stop offset="1" stopColor="#150A33" stopOpacity="0.6" /></radialGradient></defs>
      <rect width={1280} height={720} fill="url(#v)" />
      <Actor who="ME" t={3} x={830} y={1720} s={1.36} face={-0.25} turn={-0.1} pose={{ sh: 26, lean: 3, R: { x: -236, y: 96, h: 160, s: "grip", z: 1 } }} emo="scared" look={{ x: -0.8, y: 0 }} light={LIT} shadow={false} holdR={<g transform="rotate(180) translate(-26 -122) rotate(14)"><Mask s={1} /></g>} />
      <Actor who="IVY" t={2.2} x={250} y={1610} s={1.34} face={0.3} turn={0.25} pose={{ lean: 3, L: { x: 200, y: 190, h: 180, s: "grip", z: 2 } }} emo="love" lip={{ o: 0.9, v: "D" }} light={LIT} shadow={false} holdL={<g transform="rotate(180) translate(0 -110) scale(0.86)"><Phone /></g>} />
      <Bubble x={500} y={80} w={720} h={132} tail="M400 110L352 212L510 124Z">
        <text x={500} y={110} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={80} letterSpacing={-2} fill={INK} stroke="none">I'LL MARRY <tspan fill="#E8203C">HIM!</tspan></text>
      </Bubble>
    </svg>
  </AbsoluteFill>
);
registerRoot(() => <Composition id="GhostThumb3" component={Ghost} durationInFrames={1} fps={30} width={1280} height={720} />);
