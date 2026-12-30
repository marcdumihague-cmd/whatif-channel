// The 3 YouTube thumbnails of the own long video, in the HQ style (own entry: ENTRY=src/owl/thumb.tsx). Research: research/thumbnails-own-2026-12-29.md
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { INK, Light } from "../hq/core";
import { CAST } from "../hq/head";
import { Actor, FIT } from "../hq/body";
import { font } from "../hq/fx";
// this story's own people on the kit's bodies: Ella's hair and jacket, her dad's green work jacket (only inside this entry)
Object.assign(CAST.IVY, { skin: "#D69A70", hair: "#33211C", brow: "#2A1A16", iris: "#7A4E2C" });
Object.assign(FIT.IVY, { top: "#F2B33D", sleeve: "#F2B33D", rib: "#CC9024", under: "#FFFFFF" });
Object.assign(CAST.HALE, { skin: "#EDB48E", hair: "#6A4A30", brow: "#4A3222", iris: "#4F86C6" });
Object.assign(FIT.HALE, { kind: "jacket", top: "#4F7F55", sleeve: "#4F7F55", rib: "#3C6442", under: "#F1E9D6", pants: "#3A3F52", short: false });
Object.assign(FIT.ME, { top: "#2F6BE0", sleeve: "#2F6BE0", rib: "#2354B8", under: "#2F6BE0" });
const WARM: Light = { side: -1, key: "#FFE2B0", rim: "#FFFFFF", amb: "#6A4E9C" };
const COOL: Light = { side: 1, key: "#FFE7C4", rim: "#CFE4FF", amb: "#4A4E94" };

const Frame: React.FC<{ bg: React.ReactNode; blur?: number; children: React.ReactNode }> = ({ bg, blur = 2.5, children }) => (
  <AbsoluteFill style={{ background: "#26305C" }}>
    <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute", filter: `blur(${blur}px)` }}>{bg}</svg>
    <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
      <defs><radialGradient id="v" cx="0.5" cy="0.45" r="0.75"><stop offset="0.6" stopColor="#150A33" stopOpacity="0" /><stop offset="1" stopColor="#150A33" stopOpacity="0.55" /></radialGradient></defs>
      <rect width={1280} height={720} fill="url(#v)" />{children}
    </svg>
  </AbsoluteFill>
);
const Bubble: React.FC<{ x: number; y: number; w: number; h: number; tail: string; children: React.ReactNode }> = ({ x, y, w, h, tail, children }) => (
  <g strokeLinejoin="round" stroke={INK}><path d={tail} fill="#FFFFFF" strokeWidth={18} /><ellipse cx={x} cy={y} rx={w / 2} ry={h / 2} fill="#FFFFFF" strokeWidth={18} />
    <path d={tail} fill="#FFFFFF" stroke="none" /><ellipse cx={x} cy={y} rx={w / 2} ry={h / 2} fill="#FFFFFF" stroke="none" />{children}</g>
);
const Say: React.FC<{ x: number; y: number; s: number; rot?: number; children: React.ReactNode }> = ({ x, y, s, rot = 0, children }) => <text x={x} y={y} transform={`rotate(${rot} ${x} ${y})`} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={s} letterSpacing={-1} fill={INK} stroke="none">{children}</text>;
const RED = "#E8203C";
// a net-worth tag over your head, only the viewer sees it
const Worth: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`} strokeLinejoin="round"><path d="M-262 -52H262Q286 -52 286 -28V28Q286 52 262 52H34L0 92L-34 52H-262Q-286 52 -286 28V-28Q-286 -52 -262 -52Z" fill="#0E1512" stroke="#2BE36B" strokeWidth={9} />
    <text y={22} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={62} letterSpacing={-1} fill="#2BE36B">$2,400,000,000</text></g>
);

// ---------- places ----------
const PorchBg = (
  <g><rect width={1280} height={720} fill="#8CC6F2" /><rect y={0} width={1280} height={720} fill="#F0DDC0" />
    {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M0 ${i * 58}H1280`} stroke="#D6BD98" strokeWidth={6} />)}
    <rect x={300} y={-20} width={430} height={760} fill="#FFFFFF" stroke={INK} strokeWidth={8} /><rect x={334} y={10} width={362} height={730} fill="#C8483F" stroke={INK} strokeWidth={7} />
    {[0, 1].map((i) => <rect key={i} x={372 + i * 152} y={50} width={132} height={250} fill="#A83730" stroke={INK} strokeWidth={5} />)}<circle cx={664} cy={410} r={20} fill="#FFD66B" stroke={INK} strokeWidth={5} />
    <rect x={880} y={70} width={320} height={330} fill="#FFE9A8" stroke="#FFFFFF" strokeWidth={22} /><path d="M1040 70V400M880 235H1200" stroke="#FFFFFF" strokeWidth={14} />
    <path d="M-40 -20H420L160 740H-40Z" fill="#FFF6D0" opacity={0.3} /></g>
);
const OfficeBg: React.FC<{ warm?: boolean }> = ({ warm }) => (
  <g><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={warm ? "#F58A4B" : "#5AA2F0"} /><stop offset="1" stopColor={warm ? "#FFD98A" : "#D6EEFF"} /></linearGradient></defs>
    <rect width={1280} height={720} fill="url(#sky)" />
    {Array.from({ length: 13 }, (_, i) => { const h = 200 + ((i * 97) % 230); return <g key={i}><rect x={i * 104 - 30} y={720 - h} width={92} height={h} fill={warm ? "#A8527A" : "#5B7FC0"} />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={i * 104 - 16 + (k % 2) * 34} y={740 - h + Math.floor(k / 2) * 44} width={20} height={24} fill="#FFE9A8" opacity={0.75} />)}</g>; })}
    {[0, 320, 640, 960, 1280].map((x) => <rect key={x} x={x - 9} width={18} height={720} fill="#22305A" />)}<rect y={0} width={1280} height={22} fill="#22305A" /></g>
);

// A: the insult at the door; only you (and the viewer) know the number
const A: React.FC = () => (
  <Frame bg={PorchBg}>
    <Actor who="IVY" t={2} x={655} y={1250} s={0.96} face={0} pose="handsClasped" emo="worried" look={{ x: 0.5, y: 0 }} light={WARM} shadow={false} />
    <Actor who="HALE" t={2.2} x={270} y={1690} s={1.3} face={0.3} turn={0.32} pose={{ lean: 2, sh: 10, L: { x: 196, y: 92, h: 98, s: "point", z: 2, u: 0.7, f: 0.72, hs: 1.45, fl: true } }} emo="laugh" light={WARM} shadow={false} />
    <Actor who="ME" t={3} x={1000} y={1690} s={1.32} face={-0.15} turn={-0.12} pose="handsPockets" emo="smug" look={{ x: 0, y: 0 }} light={WARM} shadow={false} />
    <Bubble x={300} y={74} w={540} h={124} tail="M250 110L262 178L350 118Z"><Say x={300} y={101} s={76}>TOO <tspan fill={RED}>BROKE!</tspan></Say></Bubble>
    <Worth x={970} y={68} />
  </Frame>
);
// B: he begs the chair; you are in it
const B: React.FC = () => (
  <Frame bg={<OfficeBg warm />}>
    <Actor who="HALE" t={2.4} x={1010} y={1560} s={1.12} face={-0.35} turn={-0.4} pose={{ lean: 12, sh: 14, head: 4, R: { x: -20, y: 130, h: 160, s: "clasp", z: 2, u: 0.8, f: 0.9 }, L: { x: 60, y: 138, h: -160, s: "none", u: 0.8, f: 0.9 } }} emo="cry" tears lip={{ o: 0.8, v: "D" }} light={COOL} shadow={false} />
    <g stroke={INK} strokeLinejoin="round"><path d="M560 60Q640 20 690 70Q738 330 700 760H500Q600 420 560 60Z" fill="#7A1F2C" strokeWidth={12} /><path d="M588 92Q636 62 664 96Q700 360 672 760H570Q636 420 588 92Z" fill="#A83246" stroke="none" />{[190, 330, 470, 610].map((y, i) => <circle key={y} cx={646 + (i === 0 ? -4 : i === 3 ? -2 : 4)} cy={y} r={9} fill="#7A1F2C" strokeWidth={4} />)}<path d="M-20 640H560" strokeWidth={0} /></g>
    <Actor who="ME" t={3} x={330} y={1700} s={1.4} face={-0.1} turn={0.1} pose={{ lean: -3, sh: 6, R: { x: 14, y: 34, h: 176, s: "point", z: 2, u: 0.8, f: 1.1 } }} emo="smug" look={{ x: 0.7, y: 0 }} light={COOL} shadow={false} />
    <g stroke={INK} strokeLinejoin="round" strokeWidth={12}><path d="M600 596H250Q206 596 206 632Q206 668 250 668H600Z" fill="#A83246" /><path d="M300 668H560V760H300Z" fill="#7A1F2C" /><path d="M250 616H590" stroke="#D0586A" strokeWidth={10} strokeLinecap="round" /></g>
    <Bubble x={960} y={86} w={560} h={136} tail="M930 120L960 214L1040 132Z"><Say x={960} y={115} s={80}>PLEASE, <tspan fill={RED}>SIR!</tspan></Say></Bubble>
  </Frame>
);
// C: the chair turns
const Cc: React.FC = () => (
  <Frame bg={<OfficeBg />}>
    <g stroke={INK} strokeLinejoin="round"><path d="M730 760V250Q740 110 900 100H1060Q1220 110 1230 250V760Z" fill="#7A1F2C" strokeWidth={12} /><path d="M768 760V270Q780 146 910 140H1050Q1180 146 1192 270V760Z" fill="#A83246" stroke="none" /></g>
    <Actor who="ME" t={3} x={980} y={1640} s={1.26} face={-0.15} turn={-0.15} pose={{ lean: -3, sh: 6, hip: 10, head: -4, R: { x: 52, y: 226, h: 90, s: "none", u: 0.95, f: 1.08 }, L: { x: -48, y: 214, h: -112, s: "chest", z: 2, u: 0.95, f: 1.08 } }} emo="smug" look={{ x: -0.6, y: 0 }} light={COOL} shadow={false} />
    <Actor who="HALE" t={2.4} x={330} y={1790} s={1.52} face={0.25} turn={0.3} pose={{ lean: -4, sh: 26, R: { x: -128, y: -120, h: 168, s: "flat", z: 2, u: 0.9, f: 1 }, L: { x: 132, y: -120, h: -168, s: "flat", z: 2, u: 0.9, f: 1 } }} emo="shocked" light={COOL} shadow={false} />
    <g transform="rotate(-4 640 90)"><text x={850} y={136} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={98} letterSpacing={-2} fill="#FFFFFF" stroke={INK} strokeWidth={26} strokeLinejoin="round" paintOrder="stroke fill">HE'S MY <tspan fill="#FF3B52">BOSS?!</tspan></text></g>
  </Frame>
);
const All: React.FC = () => { const f = require("remotion").useCurrentFrame(); return f < 1 ? <A /> : f < 2 ? <B /> : <Cc />; };
registerRoot(() => <Composition id="OwnThumb" component={All} durationInFrames={3} fps={30} width={1280} height={720} />);
