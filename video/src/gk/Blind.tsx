// "I Got Framed For Robbing A Blind Man", Part 1. An old brown photo without any colour, until Walt says "blue": from then on blue is real.
// Tests from research/mafia-boss-study-2026-12-29.md: camera locked in most shots, two pull-back reveals, the viewer knows who did it, a planted object (glasses), Walt.
import React from "react";
import { AbsoluteFill } from "remotion";
import tl from "../../public/blind1/timeline.json";
import lips from "../../public/blind1/lips.json";
import { Cam, DAY, INK, Plane, Stage, camMove, clamp, ease, easeOut, lerp, noise } from "../hq/core";
import { Actor, FIT, POSES } from "../hq/body";
import { BlindMan, CAST } from "../hq/head";
import * as FX from "../hq/fx";
import { C, P } from "../kd/Film";
import { Panel, T, film, svg, timing } from "./page";

// this film's own people, by recolouring; other films keep theirs
Object.assign(CAST.REED, { skin: "#F6D2B4", hair: "#B98A52", iris: "#4A6A9A", brow: "#7A5530" }); Object.assign(FIT.REED, { top: "#2F6BFF", sleeve: "#2F6BFF", rib: "#2456D6", under: "#2F6BFF" });
Object.assign(CAST.MIA, { skin: "#F3C8A8", hair: "#8E4A2C", brow: "#6E3A22", iris: "#5A7A4A" }); Object.assign(FIT.MIA, { top: "#F2E6D2", sleeve: "#F2E6D2", rib: "#D6C6AC", under: "#8A6A4E" });
Object.assign(CAST.COLT, { hair: "#221A1C", brow: "#1C1416", skin: "#F0C6A4" }); Object.assign(FIT.COLT, { kind: "cardigan", top: "#3A2E2A", sleeve: "#3A2E2A", rib: "#2A201C", under: "#FBF4E8", pants: "#5A4A3C" });
Object.assign(CAST.HALE, { hair: "#F4EFE6", brow: "#E6DECF", skin: "#EFC9A8" });

const { L, s, e, f, w, pre, say } = timing(tl, lips as never);
export const duration = e("vote") + 0.55;
const BLUE = w("blue", 0); // the moment colour comes back
type A = Partial<React.ComponentProps<typeof Actor>> & { t: number; x: number };
const You: React.FC<A> = (p) => <Actor who="REED" light={DAY} pose="slump" emo="scared" {...p} />, Nell: React.FC<A> = (p) => <Actor who="MIA" light={DAY} pose="handsClasped" emo="worried" {...p} />, Pres: React.FC<A> = (p) => <Actor who="COLT" s={1.05} light={DAY} pose="crossArms" emo="smug" {...p} />;
const K = { stroke: INK, strokeWidth: 7, strokeLinejoin: "round", strokeLinecap: "round" } as const;
const many = (n: number, g: (i: number) => React.ReactNode) => Array.from({ length: n }, (_, i) => g(i));

// ---------- the den ----------
const Den: React.FC<{ t: number; police?: boolean; children?: React.ReactNode }> = ({ t, police, children }) => <>
  <Plane d={0.8}><rect x={-700} y={-300} width={2500} height={2700} fill="#8A7460" />
    {[-190, 760].map((x) => <g key={x} {...K}><rect x={x - 230} y={330} width={500} height={1290} fill="#5A4636" />{many(5, (r) => <g key={r}><rect x={x - 200} y={360 + r * 250} width={440} height={220} fill="#33261E" strokeWidth={5} />{many(9, (i) => { const h = 130 + ((i * 37 + r * 53 + x) % 5) * 15; return <rect key={i} x={x - 192 + i * 47} y={578 + r * 250 - h} width={42} height={h} fill={["#D8C4A0", "#A07C58", "#F0E2C6", "#7E5E44", "#C09A6C"][(i * 3 + r * 2 + (x > 0 ? 1 : 0)) % 5]} strokeWidth={5} />; })}</g>)}</g>)}
    <g {...K}><rect x={130} y={420} width={340} height={760} fill="#F4E8D0" /><rect x={160} y={450} width={280} height={700} fill={police && Math.floor(t * 5) % 2 ? "#2F6BFF" : "#FFFDF4"} /><path d="M300 450V1150M160 800H440" strokeWidth={12} /><path d="M90 380Q160 800 100 1330H20V380ZM510 380Q440 800 500 1330H580V380Z" fill="#A88A68" /><path d="M0 372H600" strokeWidth={22} /></g></Plane>
  <Plane d={0.95}><g {...K}><path d="M-700 1600H1780V2300H-700Z" fill="#6A5444" /><path d="M-100 1700H1180L1340 2300H-260Z" fill="#B89670" /><path d="M-40 1740H1120L1240 2300H-160Z" fill="none" strokeWidth={5} /></g></Plane>
  <Plane>{children}</Plane></>;
// Walt in his armchair; glasses = how far they have slid (100 = in his hand)
const SIT = 1900;
const LAP = { ...POSES.stand, R: { x: -70, y: 312, h: 58, s: "flat" as const, u: 0.86, f: 0.88 }, L: { x: 70, y: 318, h: -58, s: "flat" as const, u: 0.86, f: 0.88 } };
const Walt: React.FC<A & { glasses?: number; front?: React.ReactNode; hint?: boolean }> = ({ glasses = 0, front, hint, x, ...p }) => <g>
  <g {...K} transform={`translate(${x} 0)`}><path d="M-250 1560V960Q-250 780 0 780T250 960V1560Z" fill="#96714E" /><path d="M-190 1540V980Q-190 840 0 840T190 980V1540" fill="none" strokeWidth={4} />{[[-90, 960], [90, 960], [0, 1090]].map(([a, b]) => <circle key={`${a}${b}`} cx={a} cy={b} r={11} fill="#5A4030" />)}</g>
  <BlindMan.Provider value={glasses}><Actor who="HALE" outfit="home" light={DAY} pose={LAP} emo="neutral" y={SIT} shadow={false} x={x} {...p} /></BlindMan.Provider>{front}
  {hint && <g {...K} transform={`translate(${x + 205} 1290) rotate(14)`}><path d="M-52 -150H52V90H-52Z" fill="#FFFDF4" /><T x={0} y={-108} s={34}>NEWS</T><path d="M-32 -84H32M-32 -56H32M-32 -28H14" stroke="#8A7460" strokeWidth={6} /></g>}
  <g {...K} transform={`translate(${x} 0)`}><path d="M-190 1400Q0 1350 190 1400L230 1880H-230Z" fill="#C9AE86" />{many(5, (i) => <path key={i} d={`M${-150 + i * 75} 1385L${-180 + i * 90} 1880`} strokeWidth={4} />)}<path d="M-330 1300Q-330 1230 -260 1230T-190 1300V1900H-330ZM330 1300Q330 1230 260 1230T190 1300V1900H330Z" fill="#96714E" /><path d="M-300 1900h60v60h-60ZM240 1900h60v60h-60Z" fill="#3A2A20" /></g></g>;
const Watch: React.FC<{ s?: number; t: number }> = ({ s: z = 1, t }) => <g transform={`rotate(${Math.sin(t * 5) * 7}) scale(${z})`} {...K} strokeWidth={5}><path d="M0 0q-9 16 0 30t0 30" fill="none" stroke="#FFE08A" strokeWidth={9} /><circle cx={0} cy={100} r={42} fill="#FFD45E" /><circle cx={0} cy={100} r={31} fill="#FFFDF2" strokeWidth={4} /><path d="M0 100V80M0 100L14 108" strokeWidth={5} /></g>;

// ---------- the camera: locked. It only creeps; "back" pulls away for a reveal ----------
const Look: React.FC<{ t: number; children: React.ReactNode }> = ({ t, children }) => <AbsoluteFill style={{ filter: t < BLUE ? "url(#sepia)" : "url(#sepiaB)" }}>{children}</AbsoluteFill>;
const Shot: React.FC<{ t: number; a: number; at: [number, number, number]; police?: boolean; cam?: Cam; children: React.ReactNode }> = ({ t, a, at: [x, y, z], police, cam, children }) => <Look t={t}><Stage cam={cam ?? C(x, y, z * (1 + (t - a) * 0.012))}><Den t={t} police={police}>{children}</Den></Stage></Look>;
const Label: React.FC<{ t: number; at: number; y: number; text: string; c?: string; size?: number }> = ({ t, at, y, text, c = "#FFC23C", size = 78 }) => t < at ? null : <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center" }}><div style={{ background: c, color: INK, border: `7px solid ${INK}`, padding: "6px 30px", fontFamily: FX.font, fontWeight: 900, fontSize: size, letterSpacing: -1, transform: `rotate(-2deg) scale(${1 + 0.35 * (1 - easeOut(t, at, at + 0.16))})` }}>{text}</div></div>;

const ACCUSE = { ...POSES.pointAt, L: { ...POSES.pointAt.L, y: 205, x: 330 } };
const Hook: React.FC<P> = ({ t }) => { const n = w("thief", 1) - 0.12, c = w("thief", 3) + 0.1; return t >= n && t < c
  ? <Shot t={t} a={n} at={[0, 0, 1]} cam={camMove(t, n, n + 0.22, C(330, 830, 1.7), C(300, 740, 2.25))}><You t={t} x={270} face={0.4} emo="scared" /><Pres t={t} x={800} face={-0.45} pose={ACCUSE} emo="furious" /></Shot> : t < c
  ? <Shot t={t} a={0} at={[540, 860, 1.3]}><You t={t} x={270} face={0.4} /><Pres t={t} x={800} face={-0.45} pose={ACCUSE} emo="furious" {...say(t, "PRESTON")} /></Shot>
  : <Shot t={t} a={c} at={[540, 1130, 1.45]}><Walt t={t} x={540} emo="sad" /></Shot>; };
const PLANT = { lean: 6, hip: 10, crouch: 10, sh: 4, tilt: 2, head: -4, hx: 6, feet: [-90, 90] as [number, number], R: { x: -150, y: 438, h: -2, s: "relaxed" as const, w: 1 }, L: { x: 268, y: 262, h: 40, s: "grip" as const, z: 1 as const } };
const Hand: React.FC<P> = ({ t, a }) => { const c = w("hand", 2) - 0.05, near = C(375, 1130, 3.3), k = ease(t, a + 0.3, c - 0.02); return <>
  <Shot t={t} a={a} at={[0, 0, 1]} cam={t < c ? C(375, 1130, 3.4 - (t - a) * 0.1) : camMove(t, c, c + 1.0, near, C(560, 880, 1.32))}><You t={t} x={400} pose="slump" emo="worried" face={-0.4} look={{ x: -0.6, y: 0 }} />
    <clipPath id="pocket"><rect x={0} y={1042} width={1080} height={86} /></clipPath><g clipPath="url(#pocket)"><g transform={`translate(392 ${lerp(1008, 1090, k)})`}><path d="M0 -60V4" stroke={INK} strokeWidth={12} /><path d="M0 -60V4" stroke="#FFE08A" strokeWidth={6} /><Watch t={t} s={0.78} /></g></g><path d="M352 1128H446" {...K} strokeWidth={8} />
    <Pres t={t} x={760} face={-0.5} pose={PLANT} emo="smug" look={{ x: 0.5, y: 0 }} /></Shot><Label t={t} at={w("hand", 2) + 0.85} y={165} text="HER BOYFRIEND" /></>; };
const Read: React.FC<P> = ({ t, a }) => { const c = w("read", 7) - 0.08, d = w("read", 10) - 0.05; return t >= d
  ? <Shot t={t} a={d} at={[540, 800, 2.3]}><Nell t={t} x={540} face={-0.15} pose="handOnChest" emo="worried" tears {...say(t, "NELL")} /></Shot> : t < c
  ? <><Shot t={t} a={a} at={[540, 850, 1.75]}><Nell t={t} x={540} face={-0.25} pose="handOnChest" emo="worried" tears {...say(t, "NELL")} /></Shot><Label t={t} at={a + 0.12} y={330} text="YOUR CRUSH" /></>
  : <Shot t={t} a={c} at={[540, 860, 1.6]}><You t={t} x={540} face={0.2} pose="holdPhone" emo="shocked" look={{ x: 0, y: 0.7 }} holdR={<g transform="translate(0 -30)"><Watch t={t} s={1.1} /></g>} /></Shot>; };
const Poor: React.FC<P> = ({ t, a }) => { const c = w("poor", 3) - 0.06, d = w("poor", 6) - 0.04; return t >= d
  ? <Shot t={t} a={d} at={[590, 790, 2.2]}><You t={t} x={540} face={0.1} pose="slump" emo="sad" tears look={{ x: 0, y: 0.5 }} /></Shot> : t < c
  ? <Shot t={t} a={a} at={[540, 850, 1.4]}><Nell t={t} x={760} face={-0.2} emo="worried" tears /><Pres t={t} x={400} face={0.35} pose="armAround" emo="smug" {...say(t, "PRESTON")} /></Shot>
  : <Shot t={t} a={c} at={[470, 790, 2.1]}><Pres t={t} x={470} face={0.2} pose="crossArms" emo="smug" {...say(t, "PRESTON")} /></Shot>; };
const One: React.FC<P> = ({ t, a }) => { const c = w("walt", 7) - 0.1, d = w("walt", 8) - 0.05; return <>{t < d
  ? <Shot t={t} a={a} at={[540, 1180, 0.98]}><Walt t={t} x={540} emo="neutral" hint /></Shot>
  : <Shot t={t} a={d} at={[480, 1010, 1.4]}><Walt t={t} x={540} emo="neutral" hint /><Pres t={t} x={205} face={0.6} pose={{ ...POSES.stand, lean: 8, L: { x: 262 + Math.sin(t * 9) * 46, y: 130, h: 178, s: "open", z: 2 } }} emo="smug" /></Shot>}
  <Label t={t} at={c} y={1290} text="WALT" size={110} /></>; };
const Alone: React.FC<P> = ({ t, a }) => { const c = w("alone", 3) - 0.05; return t < c
  ? <Shot t={t} a={a} at={[540, 1090, 1.7]}><Walt t={t} x={540} hint emo="determined" face={0.1} {...say(t, "WALT")} /></Shot>
  : <Shot t={t} a={c} at={[540, 900, 1.25]}><Nell t={t} x={330} face={0.3} emo="shocked" /><Pres t={t} x={730} face={-0.25} emo={[[0, "smug"], [c + 0.35, "worried"]]} /></Shot>; };
// the door swings shut on the two of them
const DoorP: React.FC<P> = ({ t, a }) => { const c = w("door", 3) - 0.08, k = clamp((t - a) / (w("door", 2) + 0.12 - a)) ** 2, v = 1 - k; return t < c
  ? <Look t={t}>{svg(<g {...K}><rect x={-100} y={-100} width={1300} height={2200} fill="#8A7460" stroke="none" />{many(9, (i) => <path key={i} d={`M${-40 + i * 145} -100V2100`} stroke="#7A6450" strokeWidth={10} />)}<rect x={210} y={300} width={660} height={1500} fill="#F4E8D0" /><rect x={260} y={350} width={560} height={1450} fill="#FFFDF4" />
      <clipPath id="dr"><rect x={260} y={350} width={560} height={1450} /></clipPath><g clipPath="url(#dr)" stroke="none" strokeWidth={1} strokeLinejoin="miter" strokeLinecap="butt"><Pres t={t} x={640} y={1790} s={0.95} face={-0.2} emo="smug" /><Nell t={t} x={420} y={1790} s={0.95} face={0.1} emo="worried" tears /></g>
      <path d={`M260 350L${lerp(100, 820, k)} ${350 - 70 * v}V${1800 + 90 * v}L260 1800Z`} fill="#6A4C36" /><path d={`M${lerp(230, 340, k)} ${430 - 20 * v}L${lerp(130, 740, k)} ${430 - 55 * v}V${1000 - 10 * v}L${lerp(230, 340, k)} 1000ZM${lerp(230, 340, k)} 1090L${lerp(130, 740, k)} ${1090 + 10 * v}V${1710 + 60 * v}L${lerp(230, 340, k)} 1710Z`} fill="#7E5C42" strokeWidth={5} /><circle cx={lerp(125, 780, k)} cy={1060} r={24} fill="#FFD45E" /></g>)}</Look>
  : <Shot t={t} a={c} at={[540, 1060, 2.3]}><Walt t={t} x={540} emo={[[0, "neutral"], [w("door", 5), "smug"]]} glasses={100 * ease(t, w("door", 5) - 0.1, e("door") + 0.1)} /></Shot>; };
// he looks at you, and the picture gets its colour back while the camera pulls away
const Blue: React.FC<P> = ({ t, a }) => { const c = w("blue", 1) - 0.03; return t < c
  ? <Shot t={t} a={a} at={[540, 1010, 2.9]}><Walt t={t} x={540} emo="smug" glasses={100} {...say(t, "WALT")} /></Shot>
  : <Shot t={t} a={c} at={[0, 0, 1]} cam={camMove(t, c, c + 1.1, C(500, 1080, 3), C(540, 860, 1.32))}><You t={t} x={540} face={0.1} pose="stand" emo={[[0, "worried"], [c + 0.45, "shocked"]]} /></Shot>; };
const Paper: React.FC<{ t: number }> = ({ t }) => <g {...K} transform={`translate(540 ${1270 + noise(t, 3) * 6}) scale(0.95)`}><path d="M-250 -120L0 -90L250 -120V170L0 200L-250 170Z" fill="#FFFDF4" /><path d="M0 -90V200" strokeWidth={5} /><T x={-125} y={-20} s={46}>SPORTS</T><T x={128} y={-20} s={46}>MONEY</T>{many(4, (i) => <path key={i} d={`M-220 ${22 + i * 34}H-34M34 ${22 + i * 34}H220`} stroke="#8A7460" strokeWidth={8} />)}</g>;
// what he saw from his chair: the hand and the watch, through his two dark lenses
const Saw: React.FC<{ t: number; a: number; end: number }> = ({ t, a, end }) => <>
  <Shot t={t} a={a} at={[565, 880, 1.08]}><You t={t} x={400} pose="slump" emo="worried" face={-0.4} look={{ x: -0.6, y: 0 }} /><Pres t={t} x={760} face={-0.5} pose={PLANT} emo="smug" look={{ x: 0.5, y: 0 }} />
    <clipPath id="pocket2"><rect x={0} y={960} width={1080} height={168} /></clipPath><g clipPath="url(#pocket2)"><g transform={`translate(392 ${lerp(1000, 1090, ease(t, a + 0.25, end - 0.1))})`}><Watch t={t} s={0.95} /></g></g></Shot>
  {svg(<g><mask id="lens"><rect x={-200} y={-200} width={1500} height={2400} fill="#fff" />{[370, 710].map((x) => <circle key={x} cx={x} cy={900} r={410} fill="#000" />)}</mask>{[370, 710].map((x) => <circle key={x} cx={x} cy={900} r={410} fill="none" stroke="#5A4636" strokeWidth={44} mask="url(#lens)" />)}<rect x={-200} y={-200} width={1500} height={2400} fill="#120C0A" fillOpacity={0.93} mask="url(#lens)" />
    <path d="M70 760Q120 620 240 560M800 545Q930 590 990 710" fill="none" stroke="#FFFDF4" strokeOpacity={0.45} strokeWidth={16} strokeLinecap="round" /></g>)}</>;
const See: React.FC<P> = ({ t, a }) => { const c = w("see", 3) - 0.08; return t < c ? <Saw t={t} a={a} end={c} />
  : <><Shot t={t} a={c} at={[540, 1130, 1.45]}><Walt t={t} x={540} emo="smug" glasses={40} look={{ x: Math.sin(t * 3) * 0.6, y: 0.6 }} front={<Paper t={t} />} /></Shot><Label t={t} at={w("see", 8) - 0.05} y={120} text="1 YEAR" size={110} /></>; };
const Safe: React.FC<{ t: number; a: number }> = ({ t, a }) => <Look t={t}><AbsoluteFill style={{ transform: `scale(${1 + (t - a) * 0.015})` }}>{svg(<g {...K}><rect x={-100} y={-100} width={1300} height={2200} fill="#8A7460" stroke="none" />{many(9, (i) => <path key={i} d={`M${-40 + i * 145} -100V2100`} stroke="#7A6450" strokeWidth={10} />)}<rect x={300} y={560} width={680} height={760} rx={26} fill="#5A4E46" /><rect x={360} y={620} width={560} height={640} fill="#1E1612" /><path d="M360 940H920" strokeWidth={16} /><path d="M360 620L430 690V1200L360 1260M920 620L850 690V1200L920 1260M430 690H850M430 1200H850" fill="none" stroke="#4A3C32" strokeWidth={6} />
    <path d="M300 560L60 470V1410L300 1320Z" fill="#7A6C60" /><g transform="translate(176 940)"><ellipse rx={58} ry={78} fill="#C9AE86" /><path d="M0 -78V78M-58 0H58" strokeWidth={12} /></g>{t < a + 0.95 && <g stroke="none"><Actor who="COLT" s={1.5} light={DAY} t={t} x={lerp(1320, 1850, ease(t, a + 0.3, a + 0.85))} y={2150} face={-0.6} pose={{ ...POSES.stand, L: { x: 420, y: 230, h: 84, s: "grip", z: 1 } }} emo="neutral" holdL={<g {...K} strokeWidth={5}><rect x={-80} y={-20} width={160} height={74} rx={6} fill="#F0E2C6" /><path d="M-20 -20V54M20 -20V54" stroke="#8A7460" /></g>} /></g>}<path d="M560 1200l70 -26 60 30ZM700 906l64 -20 40 34Z" fill="#E8DCC0" strokeWidth={5} /></g>)}</AbsoluteFill></Look>;
const Money: React.FC<P> = ({ t, a }) => { const c = w("money", 4) - 0.08, d = w("money", 10) - 0.05; return t < c
  ? <Shot t={t} a={a} at={[540, 1070, 1.95]}><Walt t={t} x={540} emo="determined" glasses={100} face={0.1} {...say(t, "WALT")} /></Shot>
  : t < d ? <><Safe t={t} a={c} /><Label t={t} at={w("money", 5) - 0.05} y={330} text="-$3,000,000" size={110} /></>
  : <Shot t={t} a={d} at={[540, 1050, 2.35]}><Walt t={t} x={540} emo="angry" glasses={100} {...say(t, "WALT")} /></Shot>; };
const Cops: React.FC<P> = ({ t, a }) => { const c = w("cops", 3) - 0.05; return t < c
  ? <Shot t={t} a={a} at={[540, 930, 1.45]} police><Pres t={t} x={540} face={-0.2} pose="pointAt" emo="laugh" {...say(t, "PRESTON")} /><clipPath id="hem"><rect x={0} y={1148} width={1080} height={900} /></clipPath><g clipPath="url(#hem)">{many(2, (i) => { const u = t - a - 0.05 - i * 0.35; return u < 0 ? null : <g key={i} {...K} strokeWidth={5} transform={`translate(${455 + i * 105 + Math.sin(u * 5 + i) * 26} ${1112 + u * 300}) rotate(${Math.sin(u * 5 + i) * 22})`}><rect x={-62} y={-32} width={124} height={64} rx={5} fill="#F0E2C6" /><circle r={21} fill="#C9AE86" strokeWidth={4} /><T x={0} y={11} s={32}>$</T></g>; })}</g></Shot>
  : <Shot t={t} a={c} at={[540, 1060, 2.2]} police><Walt t={t} x={540} emo="scared" glasses={100 * (1 - easeOut(t, c + 0.1, c + 0.35))} /></Shot>; };
const CUFFED = { ...POSES.stand, R: { x: -46, y: 300, h: 40, s: "fist" as const, u: 0.86, f: 0.9 }, L: { x: 46, y: 300, h: -40, s: "fist" as const, u: 0.86, f: 0.9 } };
const Cuffs = <g transform="translate(540 1135)" fill="none" stroke={INK}>{[-1, 1].map((k) => <g key={k}><circle cx={k * 58} r={42} strokeWidth={26} /><circle cx={k * 58} r={42} strokeWidth={13} stroke="#F4EFE6" /></g>)}<path d="M-18 0H18" strokeWidth={14} /></g>;
const Vote: React.FC<P> = ({ t, a }) => { const b = w("vote", 12), k = w("vote", 15), g = w("vote", 23) - 0.15; return <>
  <Panel t={t} at={a} x={34} y={330} w={490} h={700} r={-1} from={[-1, 0]} color><Shot t={t} a={a} at={[540, 730, 1.4]}><Walt t={t} x={540} emo={[[0, "determined"], [g, "smug"]]} glasses={100 * (1 - ease(t, g, g + 0.5))} /></Shot></Panel>
  <Panel t={t} at={a} x={556} y={330} w={490} h={700} r={1} from={[1, 0]} color><Shot t={t} a={a} at={[540, 500, 1.4]} police><You t={t} x={540} pose="stand" emo={[[0, "worried"], [b, "determined"]]} /></Shot></Panel>
  <Panel t={t} at={a} x={34} y={1060} w={1012} h={680} r={-0.6} from={[0, 1]} color><Shot t={t} a={a} at={[540, 868, 0.86]} police><Nell t={t} x={210} face={0.3} emo="worried" tears /><Pres t={t} x={880} face={-0.25} emo={[[0, "smug"], [b, "worried"]]} /><You t={t} x={540} pose={[[0, "slump"], [k - 0.35, CUFFED]]} emo={[[0, "worried"], [k, "scared"]]} />{t > k - 0.12 && <g transform={`translate(0 ${-260 * (1 - easeOut(t, k - 0.12, k + 0.08))})`}>{Cuffs}</g>}</Shot></Panel>
  <FX.VoteCards t={t} at={s("vote") + 0.1} a={["TELL THEM", "lose $3,000,000"]} b={["HANDCUFFS", "catch the thief"]} />
  <AbsoluteFill style={{ top: -318 }}><FX.FollowPill t={t} at={f("vote", 0.62)} text="Follow for Part 2" /></AbsoluteFill></>; };

export const Film = film({ ep: "blind1", L, duration, accent: "#FFC23C", titleC: "#2FC4FF", title: ["FRAMED FOR ROBBING", "A BLIND MAN"], titleUntil: e("thief"), hit: [w("cops", 1)], part: [pre("read"), pre("poor")],
  pages: [[0, Hook], [pre("hand"), Hand], [pre("read"), Read], [pre("poor"), Poor], [pre("walt"), One], [pre("alone"), Alone], [pre("door"), DoorP], [pre("blue"), Blue], [pre("see"), See], [pre("money"), Money], [pre("cops"), Cops], [pre("vote"), Vote]] });
