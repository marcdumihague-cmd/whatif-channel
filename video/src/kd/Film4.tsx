// "I Secretly Gave My Crush's Dad My Kidney", Part 4 = the end: neither kidney. Only posted if Part 3 flops (user, 2026-12-30). Red = your gifts: the kidney and the heart.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Plane, Stage, DAY, INK, clamp, ease, easeOut, lerp, noise, rnd } from "../hq/core";
import { Actor, POSES } from "../hq/body";
import { FlatlineInsert, WARD_LIGHT, BED_X, BED_HIP_Y, Ward } from "../hq/hospital";
import * as FX from "../hq/fx";
import { T, film, timing } from "../gk/page";
import { Air, Beam } from "../gk/light";
import { C, Focus, P, Panel, RED, S, Tag, drift } from "./Film";
import { Bean, Bed, Brett, Dad, Doc, GREY, Hall, Ivy, Pale, Room } from "./Film3";

const K = { stroke: INK, strokeWidth: 11, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const HEART = "M0 62 C-90 0 -84 -66 -40 -66 C-14 -66 0 -44 0 -30 C0 -44 14 -66 40 -66 C84 -66 90 0 0 62 Z";
const Heart: React.FC<{ t: number; x: number; y: number; s: number }> = ({ t, x, y, s }) => <path d={HEART} transform={`translate(${x} ${y}) scale(${s * (1 + 0.1 * Math.max(0, Math.sin(t * 6)))})`} fill={RED} stroke={INK} strokeWidth={11} strokeLinejoin="round" />;
const CLOUD = "M0 90Q-70 80 -50 26Q-30 -20 24 -4Q50 -70 122 -46Q180 -40 184 14Q250 10 244 60Q236 96 180 92Z";
const Park: React.FC<{ t: number; roll?: number; children?: React.ReactNode }> = ({ t, roll = 0, children }) => <>
  <Plane d={0.3}><rect x={-1500} y={-500} width={4200} height={3000} fill="#F6F6FA" /><circle cx={800} cy={330} r={120} fill="#FFF" {...K} strokeWidth={7} />{[[80, 330, 1.2], [620, 520, 0.9], [1250, 300, 1.4], [-500, 420, 1.3]].map(([x, y, z], i) => <path key={i} d={CLOUD} transform={`translate(${x + t * 10} ${y}) scale(${z})`} fill="#FFF" stroke={INK} strokeWidth={6} />)}</Plane>
  <Plane d={0.7}><g transform={`translate(${-roll} 0)`}><path d="M-1500 1130Q-900 960 -300 1100T900 1080T2100 1100T3600 1080V1700H-1500Z" fill="#DADAE2" {...K} strokeWidth={7} />
    {Array.from({ length: 11 }, (_, i) => <g key={i} transform={`translate(${-1250 + i * 430} ${1200 + rnd(i) * 40}) scale(${0.9 + rnd(i + 5) * 0.4}) rotate(${noise(t * 0.5, i) * 1.2})`} {...K}><path d="M-20 0V-240H20V0Z" fill="#77778A" /><path d="M0 -560C130 -560 170 -440 130 -390C190 -330 130 -210 0 -220C-130 -210 -190 -330 -130 -390C-170 -440 -130 -560 0 -560Z" fill={i % 2 ? "#B4B4C2" : "#C9C9D4"} /><path d="M-60 -420q30 -40 60 0M20 -330q30 -40 60 0" fill="none" strokeWidth={6} /></g>)}</g></Plane>
  <Plane><g transform={`translate(${-roll} 0)`}><rect x={-1500} y={1240} width={5600} height={1300} fill="#EDEDF2" /><path d="M-1500 1240H4100M-1500 1540H4100M-1500 1860H4100" {...K} strokeWidth={8} fill="none" /><rect x={-1500} y={1544} width={5600} height={312} fill="#C4C4CF" />{Array.from({ length: 40 }, (_, i) => <path key={i} d={`M${-1400 + i * 135} ${1300 + rnd(i) * 180}q8 -46 16 0q8 -36 16 0`} {...K} strokeWidth={5} fill="none" />)}</g></Plane>
  {children}</>;
// a life crossed out, drawn over the panel in two strokes
export const Cross: React.FC<{ t: number; at: number; x: number; y: number; s?: number }> = ({ t, at, x, y, s = 1 }) => { const a = ease(t, at, at + 0.14), b = ease(t, at + 0.16, at + 0.3); return t < at ? null : <S><g transform={`translate(${x} ${y}) scale(${s})`} stroke={RED} strokeWidth={46} strokeLinecap="round" opacity={0.92}><path d={`M-170 -200L${-170 + 340 * a} ${-200 + 400 * a}`} />{b > 0 && <path d={`M170 -200L${170 - 340 * b} ${-200 + 400 * b}`} />}</g></S>; };
// the third answer under Part 3: typed bubbles, no real names
export const Comments: React.FC<{ t: number; at: number }> = ({ t, at }) => <AbsoluteFill style={{ background: "#D5D5DE" }}><S>{["C. Neither.", "take NEITHER", "C!!!", "refuse BOTH"].map((x, i) => { const k = easeOut(t, at + i * 0.17, at + i * 0.17 + 0.16); return k > 0 && <g key={i} transform={`translate(${520 + (i % 2 ? 60 : -50)} ${600 + i * 130}) scale(${k * 0.64}) rotate(${i % 2 ? 1.5 : -1.5})`} {...K}><path d="M-370 -88H370Q400 -88 400 -58V58Q400 88 370 88H-290L-350 130L-340 88H-370Q-400 88 -400 58V-58Q-400 -88 -370 -88Z" fill="#FFF" /><circle cx={-310} cy={0} r={50} fill="#A9A9B8" /><T x={60} y={30} s={86}>{x}</T></g>; })}</S></AbsoluteFill>;
// the last paper: signed in the ward (title covered by the thumb), read in the park
const Form: React.FC<{ t: number; sign: number; open?: boolean }> = ({ t, sign, open }) => { const k = ease(t, sign, sign + 0.75), q = [[-250, 0], [-190, -70], [-150, 40], [-90, -60], [-40, 30], [30, -40], [90, 20], [170, -30], [250, 0]], n = k * 8, i = Math.min(7, Math.floor(n)), P = q.slice(0, i + 1).map((p) => p.join(" ")).concat([[lerp(q[i][0], q[i + 1][0], n - i), lerp(q[i][1], q[i + 1][1], n - i)].join(" ")]), [px, py] = P[P.length - 1].split(" ").map(Number);
  return <AbsoluteFill style={{ background: "#B9B9C6" }}><S><g transform={`translate(530 ${open ? 925 : 830} ) translate(0 ${ noise(t, 4) * 5}) rotate(-2)`} {...K}><path d="M-400 -330H400V400H-400Z" fill="#FFF" />{open ? <><Heart t={t} x={0} y={-190} s={1.1} /><T x={0} y={0} s={104}>HEART DONOR</T></> : [0, 1, 2, 3].map((r) => <path key={r} d={`M-320 ${-240 + r * 62}H${300 - rnd(r) * 160}`} stroke="#8E8E9C" strokeWidth={16} />)}
    <path d="M-320 210H320" strokeWidth={7} /><path d={`M${P.join("L")}`} transform="translate(0 150)" fill="none" stroke={RED} strokeWidth={17} opacity={k > 0 ? 1 : 0} />{!open && <g transform={`translate(${px} ${150 + py}) rotate(28)`}><path d="M0 0L-22 -52V-330H22V-52Z" fill="#3A3A48" /><path d="M0 0L-22 -52H22Z" fill="#F4E8D0" /></g>}</g></S></AbsoluteFill>; };
const WAVE = (t: number) => ({ ...POSES.stand, L: { ...POSES.cheer.L, x: POSES.cheer.L.x + 26 * Math.sin(t * 13) } });
export const CUFFED = { ...POSES.stand, R: { x: -46, y: 300, h: 40, s: "fist" as const, u: 0.86, f: 0.9 }, L: { x: 46, y: 300, h: -40, s: "fist" as const, u: 0.86, f: 0.9 } };
export const Cuffs: React.FC<{ x: number }> = ({ x }) => <g transform={`translate(${x} 1015)`} fill="none" stroke={INK}>{[-1, 1].map((k) => <g key={k}><circle cx={k * 84} r={36} strokeWidth={26} /><circle cx={k * 84} r={36} strokeWidth={13} stroke="#FFF" /></g>)}<path d="M-46 14Q0 34 46 14" strokeWidth={14} /></g>;

export const make = (tl: any, lips: any) => {
  const m = timing(tl, lips), { s, e, w, pre, say } = m, duration = e("end") + 0.9;
  const Hook: React.FC<P> = ({ t }) => { const c = w("hook", 4) - 0.06, j = w("hook", 2) - 0.06; return <>
    <Panel t={t} at={0} x={34} y={330} w={1012} h={820} r={-1} full={c} over={<S><Focus t={t} x={500} y={860} r={780} /></S>}><Room t={t} a={t < j ? -1 : j} y={t < j ? 610 : t < c ? 665 : 650} z={t < j ? [2.3, 2.45] : t < c ? [2.9, 3.1] : [1.85, 2]} r={t < j ? 2 : -2}><Ivy t={t} x={600} light={WARD_LIGHT} face={-0.2} pose="handOnChest" emo="shocked" tears {...say(t, "IVY")} /></Room></Panel>
    <Panel t={t} at={c} x={34} y={1180} w={1012} h={560} r={1} from={[1, 0]}><Bed t={t} a={c} emo="sad" z={[1.3, 1.42]} y={940} /></Panel><Tag t={t} at={c + 0.1} x={70} y={1640} text="YOU" bg="#FFF" c={INK} size={46} /></>; };
  const Said: React.FC<P> = ({ t, a }) => { const b = w("said", 5) - 0.06, c = w("said", 11) - 0.06; return <>
    <Panel t={t} at={a} x={34} y={330} w={490} h={c > t ? 1410 : 620} r={-1} full={b} from={[-1, 0]}><Bed t={t} a={a} who="IVY" emo="asleep" z={[1.5, 1.65]} y={t < c ? 860 : 770} /></Panel>
    <Panel t={t} at={b} x={556} y={330} w={490} h={c > t ? 1410 : 620} r={1} from={[1, 0]}><Bed t={t} a={b} who="HALE" emo="asleep" z={[1.5, 1.65]} y={t < c ? 860 : 770} /></Panel>
    <Panel t={t} at={c} x={34} y={980} w={1012} h={760} r={-0.8} from={[0, 1]}><Comments t={t} at={c - 0.1} /></Panel>
    {t < c && <><Cross t={t} at={w("said", 3) + 0.05} x={t < b ? 540 : 279} y={t < b ? 1010 : 960} s={t < b ? 1.5 : 1} /><Cross t={t} at={w("said", 8) + 0.05} x={801} y={960} /></>}
    {t < c && <><Tag t={t} at={a + 0.15} x={60} y={400} text="IVY MAY DIE" size={52} /><Tag t={t} at={b + 0.15} x={580} y={400} text="HER DAD DIES" size={52} /></>}</>; };
  const Beg: React.FC<P> = ({ t, a }) => { const c = w("beg", 3) - 0.05; return <>
    <Panel t={t} at={a} x={34} y={330} w={1012} h={880} r={1} full={c} over={<S><Focus t={t} x={500} y={840} r={820} /></S>}><Room t={t} a={a} y={680} z={[1.9, 2.3]}><Ivy t={t} x={600} light={WARD_LIGHT} face={-0.15} pose="handOnChest" emo="cry" tears {...say(t, "IVY")} /></Room></Panel>
    <Panel t={t} at={c} x={34} y={1240} w={1012} h={500} r={-1} from={[-1, 0]}><Bed t={t} a={c} emo="sad" tears z={[1.4, 1.55]} y={920} /></Panel></>; };
  const Shake: React.FC<P> = ({ t, a }) => { const c = w("shake", 5) - 0.08; return <>
    <Panel t={t} at={a} x={34} y={330} w={1012} h={c > t ? 1410 : 600} r={-1} full={t < c ? c : undefined}><Bed t={t} a={a} emo="determined" look={{ face: 0.3 * Math.sin((t - a) * 7) }} z={t < c ? [1.75, 1.95] : [1.35, 1.4]} y={t < c ? 830 : 800} /></Panel>
    <Panel t={t} at={c} x={34} y={960} w={1012} h={780} r={1} from={[1, 0]} color><Form t={t} sign={w("shake", 5) + 0.05} /></Panel></>; };
  // planted: the sick little girl who gets your heart waits in the hall behind him the whole time
  const Waiting: React.FC<{ t: number; x: number; y?: number; s?: number; face?: number }> = ({ t, x, y = 1500, s = 0.52, face = 0.3 }) => <Actor who="ZOE" outfit="gown" light={DAY} t={t} x={x} y={y} s={s} face={face} pose="handOnChest" emo="sad" seed={5} />;
  const Loser: React.FC<P> = ({ t, a }) => { const c = w("loser", 5) - 0.05; return <>
    <Panel t={t} at={a} x={34} y={330} w={620} h={1410} r={-1} full={c}><Hall t={t} a={a} y={660} z={[1.9, 2.15]} r={-3}><Brett t={t} x={540} face={0.2} pose="handsOnHips" emo="laugh" {...say(t, "BRETT")} /></Hall></Panel>
    <Panel t={t} at={c} x={686} y={330} w={360} h={1410} r={1} from={[1, 0]}><Room t={t} a={c} y={700} z={[1.9, 2.1]}><Ivy t={t} x={600} light={WARD_LIGHT} face={-0.3} pose="stand" emo="furious" tears /></Room></Panel></>; };
  const Faked: React.FC<P> = ({ t, a }) => { const c = w("faked", 5) - 0.06; return <>
    <Panel t={t} at={a} x={34} y={330} w={1012} h={760} r={1} full={c}><Hall t={t} a={a} y={720} z={[1.35, 1.5]}><Waiting t={t} x={583} s={0.5} y={1405} face={0} /><Dad t={t} x={360} face={0.4} pose="pointAt" emo="furious" {...say(t, "DAD")} /><Brett t={t} x={810} face={-0.4} emo="smug" pose="crossArms" /></Hall></Panel>
    <Panel t={t} at={c} x={34} y={1120} w={1012} h={620} r={-1} from={[0, 1]}><Hall t={t} a={c} y={790} z={[1.5, 1.65]}><Waiting t={t} x={800} s={0.56} y={1330} face={-0.4} /><Dad t={t} x={480} face={0.2} pose="fists" emo="furious" tears {...say(t, "DAD")} /></Hall></Panel></>; };
  const Click: React.FC<P> = ({ t, a }) => <Panel t={t} at={a} x={34} y={330} w={1012} h={1410} r={-0.8} from={[0, -1]} color over={<S><Focus t={t} x={500} y={860} r={900} /></S>}><AbsoluteFill style={GREY}><Hall t={t} a={a} y={lerp(1000, 860, ease(t, w("click", 1), w("click", 1) + 0.4))} z={[2.9, 1.5]}><Brett t={t} x={540} pose={CUFFED} emo="shocked" /><Cuffs x={540} /></Hall></AbsoluteFill><AbsoluteFill style={{ background: Math.sin(t * 13) > 0 ? RED : "#2F6BFF", opacity: 0.3, mixBlendMode: "multiply" }} /></Panel>;
  const Wait: React.FC<P> = ({ t, a }) => { const c = pre("late"), d = pre("back"); return <>
    {t < c + 0.4 && <Panel t={t} at={a} x={34} y={330} w={1012} h={860} r={1} full={c}><Hall t={t} a={a} y={700} z={[1.7, 1.95]} r={2}><Brett t={t} x={540} face={0.15} pose={CUFFED} emo="scared" tears {...say(t, "BRETT")} /><Cuffs x={540} /></Hall></Panel>}
    <Panel t={t} at={c} x={34} y={1220} w={1012} h={520} r={-1} from={[1, 0]} full={d}><Room t={t} a={c} y={700} z={[1.9, 2]}><Doc t={t} x={600} light={WARD_LIGHT} emo="angry" {...say(t, "DOCTOR")} /></Room></Panel></>; };
  const Back: React.FC<P> = ({ t, a }) => <>
    <Panel t={t} at={a} x={34} y={330} w={1012} h={700} r={-1} over={<S><Focus t={t} x={500} y={840} r={820} /></S>}><Room t={t} a={a} y={670} z={[1.8, 2]}><Ivy t={t} x={600} light={WARD_LIGHT} face={-0.15} pose="fists" emo="furious" tears {...say(t, "IVY")} /></Room></Panel>
    <Panel t={t} at={a + 0.04} x={34} y={1060} w={1012} h={680} r={1} from={[-1, 0]}><Hall t={t} a={a} y={850} z={[1.05, 1.1]}><Brett t={t} x={lerp(500, 900, ease(t, a + 0.2, e("back") + 0.3))} face={0.6} walk={0.7} pose={CUFFED} emo="cry" tears /></Hall></Panel></>;
  const Stops: React.FC<P> = ({ t, a }) => { const c = w("stops", 3) - 0.1; return <>
    <Panel t={t} at={a} x={34} y={330} w={1012} h={t < c ? 1410 : 480} r={-0.8} full={t < c ? c : undefined} color><AbsoluteFill style={{ transform: t < c ? "none" : "translateY(-330px)" }}><FlatlineInsert t={t} from={w("stops", 2) - 0.1} /></AbsoluteFill></Panel>
    <Panel t={t} at={c} x={34} y={840} w={1012} h={900} r={0.8} from={[0, 1]}><Stage cam={drift(t, c, C(520, 930, 1.25), C(520, 920, 1.38))}><Ward t={t} patient={<><Air k={0.72} c="#15151F" /><Beam t={t} x={500} w={460} /><Actor who="ME" outfit="gown" inBed t={t} x={BED_X} y={BED_HIP_Y} pose="bed" emo="asleep" face={0.25} light={WARD_LIGHT} /></>} /><Plane><g style={GREY}><Ivy t={t} x={800} s={0.92} face={-0.5} light={WARD_LIGHT} pose="reachOut" emo="cry" tears /></g></Plane></Stage></Panel></>; };
  const Year: React.FC<P> = ({ t, a }) => { const c = w("year", 7) - 0.1, cam = t < c ? C(540, 900, lerp(1.0, 1.08, ease(t, a, c))) : C(540, 950, lerp(1.45, 1.6, ease(t, c, e("year")))); return <>
    <Panel t={t} at={a} x={34} y={330} w={1012} h={1410} r={-0.6} from={[1, 0]} color><Stage cam={cam}><AbsoluteFill style={GREY}><Park t={t} roll={(t - a) * 420} /></AbsoluteFill><Plane><g style={GREY}><Dad t={t} x={540} face={0.6} run={1} pose="stand" emo="happy" /></g>{t >= c && <Bean t={t} x={505} y={1120 + Math.sin(t * 14) * 8} s={0.8} />}</Plane></Stage></Panel>
    <Tag t={t} at={a + 0.1} x={70} y={t < c ? 440 : 440} text={t < c ? "1 YEAR LATER" : "YOUR KIDNEY"} bg={t < c ? INK : RED} size={64} /></>; };
  const Girl = (q: { t: number; x: number; heart?: boolean; emo?: any; pose?: any; face?: number }) => <><g style={GREY}><Actor who="ZOE" light={DAY} t={q.t} x={q.x} s={0.66} face={q.face ?? 0} pose={q.pose ?? "stand"} emo={q.emo ?? "happy"} seed={5} /></g>{q.heart && <Heart t={q.t} x={q.x} y={1320} s={0.62} />}</>;
  const GirlP: React.FC<P> = ({ t, a }) => { const c = w("girl", 4) - 0.08, d = w("girl", 7) - 0.05, h = w("girl", 2) - 0.05; return t >= h && t < c // she stood in that hall while Brett laughed
    ? <Panel t={t} at={h} x={34} y={330} w={1012} h={1410} r={-0.8} from={[1, 0]} full={c}><Hall t={t} a={h} y={960} z={[2.1, 2.35]}><Waiting t={t} x={540} s={0.62} y={1500} face={0} /></Hall></Panel>
    : t < c || t >= d
    ? <Panel t={t} at={t < c ? a : d} x={34} y={330} w={1012} h={1410} r={0.8} full={t < c ? c : undefined} from={[-1, 0]} color><Stage cam={t < c ? drift(t, a, C(540, 1230, 1.25), C(540, 1220, 1.35)) : drift(t, d, C(540, 1240, 1.9), C(540, 1240, 2.15))}><AbsoluteFill style={GREY}><Park t={t} /></AbsoluteFill><Plane><Girl t={t} x={540} heart={t >= d} pose={t < c ? "cheer" : "handOnChest"} emo={t < c ? "laugh" : "happy"} /></Plane></Stage></Panel>
    : <Panel t={t} at={c} x={34} y={560} w={1012} h={860} r={-1} from={[0, 1]} color><Form t={t} sign={c - 3} open /></Panel>; };
  const End: React.FC<P> = ({ t, a }) => <>
    <Panel t={t} at={a} x={34} y={330} w={1012} h={1410} r={-0.6} color><Stage cam={drift(t, a, C(540, 1110, 1.16), C(560, 1060, 0.97))}><AbsoluteFill style={GREY}><Park t={t} /></AbsoluteFill><Plane><g style={GREY} opacity={0.6 * ease(t, w("end", 3), w("end", 4) + 0.2)}><Actor who="ME" light={DAY} t={t} x={925} y={1660 + Math.sin(t * 2) * 12} face={-0.3} pose="stand" emo="happy" /></g><g style={GREY}><Ivy t={t} x={690} face={0.2} pose="handsClasped" emo={[[0, "happy"], [w("end", 4), "love"]]} tears /><Dad t={t} x={215} face={0.3} pose="stand" emo="happy" /></g><Bean t={t} x={190} y={1120} s={0.75} /><Girl t={t} x={445} heart pose={t < w("end", 4) ? "cheer" : WAVE(t)} face={t < w("end", 4) ? 0 : 0.55} emo={t < w("end", 4) ? "laugh" : "happy"} /></Plane></Stage></Panel>
    <Tag t={t} at={w("end", 4) + 0.15} x={850} y={930} text="YOU" bg={RED} size={50} /><AbsoluteFill style={{ top: -1085 }}><FX.FollowPill t={t} at={w("end", 4)} text="Follow for the next story" /></AbsoluteFill></>;
  const Page = film({ ep: "kidney4", L: m.L, duration, accent: "#FF4B60", title: ["YOU SAID NEITHER", "NOW I'M DYING"], titleUntil: pre("said"), hit: [w("hook", 7), w("loser", 2), w("click", 0), w("back", 2)], part: [pre("beg"), pre("loser")], label: "PART 4, THE END",
    pages: [[0, Hook], [pre("said"), Said], [pre("beg"), Beg], [pre("shake"), Shake], [pre("loser"), Loser], [pre("faked"), Faked], [pre("click"), Click], [pre("wait"), Wait], [pre("back"), Back], [pre("stops"), Stops], [pre("year"), Year], [pre("girl"), GirlP], [pre("end"), End]] });
  void s; void clamp;
  return { duration, Film: (() => <Pale.Provider value={0.42}><Page /></Pale.Provider>) as React.FC };
};
