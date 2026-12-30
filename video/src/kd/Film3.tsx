// "I Secretly Gave My Crush's Dad My Kidney", Part 3 (vote: expose Brett). Two trial versions: a = white page, opens on Brett; b = black page at night, opens on the doctor.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Stage, Plane, DAY, INK, NIGHT, clamp, ease, easeOut, lerp, noise } from "../hq/core";
import { Actor } from "../hq/body";
import { Ward, Corridor, FlatlineInsert, WARD_LIGHT, BED_X, BED_HIP_Y } from "../hq/hospital";
import * as FX from "../hq/fx";
import { T, film, timing } from "../gk/page";
import { Air, Beam, Cast } from "../gk/light";
import { C, Focus, Lot, P, Panel, Paper, RED, S, Tag, Truck, drift } from "./Film";

type Tm = ReturnType<typeof timing>;
export const GREY = { filter: "grayscale(1) contrast(1.5) brightness(1.15)" }, NIGHTG = { filter: "grayscale(1) contrast(1.35) brightness(0.62)" };
type A = Partial<React.ComponentProps<typeof Actor>> & { t: number; x: number };
export const Ivy: React.FC<A> = (p) => <Actor who="IVY" light={DAY} pose="handsClasped" emo="worried" {...p} />, Dad: React.FC<A> = (p) => <Actor who="HALE" outfit="home" light={DAY} pose="stand" emo="worried" {...p} />, Brett: React.FC<A> = (p) => <Actor who="BRETT" light={DAY} pose="crossArms" emo="smug" {...p} />, Doc: React.FC<A> = (p) => <Actor who="DOCTOR" light={DAY} pose="holdPhone" emo="worried" {...p} />;
export const Pale = React.createContext(0); // how much the sets step back behind the people (Air); the profile cut uses it
export const Hall: React.FC<{ t: number; a: number; y?: number; z?: [number, number]; x?: number; r?: number; children: React.ReactNode }> = ({ t, a, x = 540, y = 760, z = [1.5, 1.7], r = 0, children }) => <Stage cam={drift(t, a, C(x, y, z[0], r), C(x, y - 20, z[1]))}><Corridor t={t}><Air k={React.useContext(Pale)} />{children}</Corridor></Stage>;
export const Room: React.FC<{ t: number; a: number; x?: number; y?: number; z?: [number, number]; r?: number; children: React.ReactNode }> = ({ t, a, x = 600, y = 690, z = [1.6, 1.85], r = 0, children }) => <Stage cam={drift(t, a, C(x, y, z[0], r), C(x, y - 20, z[1]))}><Ward t={t} showBed={false} behind={<><Air k={React.useContext(Pale)} />{children}</>} /></Stage>;
export const Bed: React.FC<{ t: number; a: number; who?: "ME" | "IVY" | "HALE"; emo: any; tears?: boolean; z?: [number, number]; pose?: any; look?: object; y?: number }> = ({ t, a, who = "ME", emo, tears, z = [1.6, 1.8], pose = "bed", look = {}, y = 890 }) => <Stage cam={drift(t, a, C(430, y, z[0]), C(430, y - 10, z[1]))}><Ward t={t} patient={<Actor who={who} outfit="gown" inBed t={t} x={BED_X} y={BED_HIP_Y} pose={pose} emo={emo} face={0.25} tears={tears} light={WARD_LIGHT} {...look} />} /></Stage>;
// your kidney, glowing red inside her dad
export const Bean: React.FC<{ t: number; x: number; y: number; s: number }> = ({ t, x, y, s }) => <g transform={`translate(${x} ${y}) scale(${s * (1 + 0.09 * Math.max(0, Math.sin(t * 6)))}) rotate(-14)`} stroke={INK} strokeWidth={11} strokeLinejoin="round"><path d="M-20 -78C44 -96 74 -34 62 18C52 70 10 92 -28 74C-62 58 -48 26 -28 8C-14 -6 -14 -14 -30 -26C-58 -44 -52 -70 -20 -78Z" fill={RED} /><path d="M20 -52Q44 -30 36 8" stroke="#FFF" strokeWidth={12} strokeLinecap="round" fill="none" /></g>;
// the blood sample on the lab bench: the name on the label gets crossed out
const Tube: React.FC<{ t: number; cross: number; who?: string; at?: number; z?: number; dy?: number }> = ({ t, cross, who, at = 1e9, z = 1, dy = 0 }) => { const k = easeOut(t, cross, cross + 0.25), q = easeOut(t, at, at + 0.25); return <S><g transform={`translate(540 ${960 + dy}) scale(${z}) translate(-540 -960)`}><rect x={-300} y={-900} width={1700} height={3200} fill="#8C8C9A" />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-300 + i * 220} -900V2300`} stroke="#7C7C8A" strokeWidth={9} />)}<path d="M-300 1420H1400V2300H-300Z" fill="#E6E6EC" stroke={INK} strokeWidth={9} />
  <g transform={`translate(540 940) rotate(${7 + noise(t * 0.8, 2) * 2})`} stroke={INK} strokeWidth={13} strokeLinejoin="round"><path d="M-150 -480H150V380Q150 540 0 540T-150 380Z" fill="#FFF" /><path d={`M-138 -${180 + Math.sin(t * 3) * 8}Q0 -${150 - Math.sin(t * 3) * 14} 138 -${190 - Math.sin(t * 3) * 8}V380Q138 528 0 528T-138 380Z`} fill={RED} stroke="none" /><path d="M-190 -590H190V-460H-190Z" fill="#3A3A48" /><path d="M-96 -400V340" stroke="#FFF" strokeWidth={26} strokeLinecap="round" opacity={0.8} />
    <path d="M-250 -60H250V210H-250Z" fill="#FFF" /><T x={0} y={24} s={52}>BLOOD TEST</T><T x={0} y={152} s={118}>BRETT</T><path d={`M-215 112L${-215 + 430 * k} ${112 - 16 * k}`} stroke={RED} strokeWidth={30} strokeLinecap="round" opacity={k ? 1 : 0} />
    {who && q > 0 && <g transform={`translate(0 330) rotate(-6) scale(${q})`}><path d="M-190 -90H190V90H-190Z" fill={RED} /><T x={0} y={50} s={140} c="#FFF">{who}</T></g>}</g></g></S>; };
const mk = (m: Tm) => { const { s, e, f, w, say } = m;
  const Recap = (id: string, who: string, liar: number, last: number): React.FC<P> => ({ t, a }) => { void who; const c = w(id, last) - 0.08, d = w(id, liar) - 0.08; return <>
    <Panel t={t} at={a} x={34} y={330} w={490} h={700} r={-1} from={[-1, 0]} full={c} color><Stage cam={drift(t, a, C(540, 870, 1.35), C(540, 850, 1.5))}><Lot t={t}><Plane><g style={GREY}><Dad t={t} x={540} s={0.88} pose="handOnChest" emo="happy" /></g><Bean t={t} x={487} y={1175} s={0.8} /></Plane></Lot></Stage></Panel>
    <Panel t={t} at={c} x={556} y={330} w={490} h={700} r={1} from={[1, 0]}><Bed t={t} a={c} emo="scared" /></Panel>
    {d - c > 0.9 && <Panel t={t} at={c + 0.1} x={34} y={1060} w={1012} h={680} r={-0.8} from={[0, 1]} color><FlatlineInsert t={t} from={e(id) + 99} /></Panel>}
    <Panel t={t} at={d} x={34} y={1060} w={1012} h={680} r={-0.8} from={[0, 1]}><Hall t={t} a={d} z={[1.35, 1.5]}><Brett t={t} x={540} pose="handsOnHips" /></Hall></Panel>
    <Tag t={t} at={a + 0.15} x={60} y={930} text="YOUR KIDNEY" bg={RED} size={42} />{t > c && <Tag t={t} at={c + 0.1} x={820} y={930} text="YOU" bg="#FFF" c={INK} size={42} />}</>; };
  const Vote: React.FC<P> = ({ t, a }) => { const b = w("vote", id3 ? 7 : 8); return <>
    <Panel t={t} at={a} x={34} y={330} w={490} h={700} r={-1} from={[-1, 0]}><AbsoluteFill style={{ transform: "translateY(275px)" }}><Bed t={t} a={a} who="IVY" emo="asleep" z={[1.25, 1.35]} /></AbsoluteFill></Panel>
    <Panel t={t} at={a} x={556} y={330} w={490} h={700} r={1} from={[1, 0]} color><AbsoluteFill style={GREY}><AbsoluteFill style={{ transform: "translateY(275px)" }}><Bed t={t} a={a} who="HALE" emo="asleep" z={[1.25, 1.35]} /></AbsoluteFill></AbsoluteFill><S><Bean t={t} x={560} y={1290} s={0.8} /></S></Panel>
    <Panel t={t} at={a} x={34} y={1060} w={1012} h={680} r={-0.6}><AbsoluteFill style={{ transform: "translateY(-55px)" }}><Bed t={t} a={a} emo={[[0, "scared"], [b, "worried"]]} tears={t > b} z={[1.35, 1.5]} /></AbsoluteFill></Panel>
    <FX.VoteCards t={t} at={s("vote") + 0.1} a={["IVY'S KIDNEY", "she may not wake up"]} b={["YOUR KIDNEY", "her dad dies"]} />
    <AbsoluteFill style={{ top: -318 }}><FX.FollowPill t={t} at={f("vote", 0.66)} text="Follow for Part 4" /></AbsoluteFill></>; };
  const id3 = !m.L.some((l) => l.id === "die"); void e; void say;
  return { Recap, Vote }; };

// ---------- version a ----------
export const FilmA = (tl: any, lips: any, live = false) => { // live = the profile cut (kidney3): new lines, new title, cartoon light
  const m = timing(tl, lips), { s, e, w, pre, say } = m, K = mk(m), duration = e("vote") + 0.55;
  const Die: React.FC<P> = ({ t }) => { const c = w("die", 2) - 0.06; return <>
    <Panel t={t} at={0} x={34} y={330} w={1012} h={840} r={-1} full={c} over={<S><Focus t={t} x={500} y={860} r={780} /></S>}><Room t={t} a={-1} y={640} z={[1.5, 1.72]} r={2}><Brett t={t} x={600} seed={live ? 31 : undefined} pose="pointAt" face={-0.25} emo="furious" {...say(t, "BRETT")} /></Room></Panel>
    <Panel t={t} at={c} x={34} y={1200} w={1012} h={540} r={1} from={[1, 0]}><Bed t={t} a={c} emo="shocked" z={[1.25, 1.35]} y={940} /></Panel><Tag t={t} at={c + 0.1} x={70} y={1640} text="YOU" bg="#FFF" c={INK} size={46} /></>; };
  const Told: React.FC<P> = ({ t, a }) => { const c = w("told", 5) - 0.06; return <>
    <Panel t={t} at={a} x={34} y={330} w={1012} h={live ? 560 : 800} r={1} full={c}><Bed t={t} a={a} pose="pointAt" emo="furious" z={[1.35, 1.6]} /></Panel>
    <Panel t={t} at={c} x={34} y={live ? 920 : 1160} w={1012} h={live ? 820 : 580} r={-1} from={[-1, 0]}>{live ? <Hall t={t} a={c} y={640} z={[1, 1.1]}><Cast x={400} dx={330} s={1.17} o={0.6}><Brett t={t} x={400} pose="fists" emo="furious" /></Cast><Brett t={t} x={400} pose="fists" emo="furious" /></Hall> : <Hall t={t} a={c} y={820} z={[1.15, 1.22]}><Dad t={t} x={320} face={0.3} emo="angry" /><Ivy t={t} x={740} face={-0.3} pose="crossArms" emo="angry" /></Hall>}</Panel></>; };
  const Pay: React.FC<P> = ({ t, a }) => { const c = w("pay", 6) - 0.06; return <>
    <Panel t={t} at={a} x={34} y={330} w={1012} h={840} r={-1} full={c}><Hall t={t} a={a} y={700} z={[1.6, 1.9]}><Dad t={t} x={540} face={0.3} pose="handsClasped" emo="cry" tears {...say(t, "DAD")} /></Hall></Panel>
    <Panel t={t} at={c} x={34} y={1200} w={1012} h={540} r={1} from={[1, 0]}><Hall t={t} a={c} y={820} z={[1.1, 1.18]}><Dad t={t} x={300} face={0.4} pose="reachOut" emo="cry" tears {...say(t, "DAD")} /><Brett t={t} x={800} face={-0.35} /></Hall></Panel></>; };
  const Keep: React.FC<P> = ({ t, a }) => { const c = w("keep", 5) - 0.06; return <>
    <Panel t={t} at={a} x={34} y={330} w={1012} h={880} r={1} full={c} over={<S><Focus t={t} x={500} y={820} r={820} /></S>}><Hall t={t} a={a} y={680} z={[1.7, 2.1]} r={-2}><Brett t={t} x={540} face={-0.2} pose="shrug" emo="smug" {...say(t, "BRETT")} /></Hall></Panel>
    <Panel t={t} at={c} x={34} y={1240} w={1012} h={500} r={-1} from={[0, 1]}><Hall t={t} a={c} y={815} z={[1.2, 1.3]}><Dad t={t} x={540} emo="shocked" tears /></Hall></Panel></>; };
  const Walk: React.FC<P> = ({ t, a }) => { const c = w("walk", 8) - 0.06; return <>
    <Panel t={t} at={a} x={34} y={330} w={1012} h={760} r={-1} full={c}><Hall t={t} a={a} y={860} z={[1.05, 1.1]}><Ivy t={t} x={300} face={0.5} pose="reachOut" emo="worried" tears /><Brett t={t} x={lerp(560, 1080, ease(t, a, c + 0.4))} face={0.7} walk={1} pose="stand" /></Hall></Panel>
    <Panel t={t} at={c} x={34} y={1120} w={1012} h={620} r={1} from={[1, 0]} color><FlatlineInsert t={t} from={e("walk") + 9} /></Panel><Tag t={t} at={c + 0.1} x={70} y={1010} text="1 HOUR LEFT" bg={RED} size={60} /></>; };
  const Blood: React.FC<P> = ({ t, a }) => { const c = w("blood", 1) - 0.05; return <>
    <Panel t={t} at={a} x={34} y={330} w={490} h={1410} r={-1} from={[-1, 0]} full={c}><Room t={t} a={a} y={760}><Doc t={t} x={600} light={WARD_LIGHT} emo="shocked" {...say(t, "DOCTOR")} /></Room></Panel>
    <Panel t={t} at={c} x={556} y={330} w={490} h={1410} r={1} from={[1, 0]} color><Tube t={t} cross={w("blood", 3)} z={0.86} /></Panel></>; };
  const Fake: React.FC<P> = ({ t, a }) => { const c = w("fake", live ? 6 : 5) - 0.06; return <>
    <Panel t={t} at={a} x={34} y={330} w={1012} h={760} r={1} full={c}><Hall t={t} a={a} z={[1.4, 1.6]}><Brett t={t} x={540} face={0.2} emo="scared" pose="slump" /></Hall></Panel>
    <Panel t={t} at={c} x={34} y={1120} w={1012} h={620} r={-1} from={[0, 1]} color><Tube t={t} cross={0} who="?" at={c + 0.2} z={0.62} dy={-190} /></Panel></>; };
  const IvyP: React.FC<P> = ({ t, a }) => { const c = w("ivy", live ? 11 : 9) - 0.06; return <>
    <Panel t={t} at={a} x={34} y={330} w={1012} h={840} r={-1} full={c}><Room t={t} a={a} z={[1.7, 2.05]} y={720}><Ivy t={t} x={600} face={-0.15} light={WARD_LIGHT} pose={[[0, "handOnChest"], [c - 0.3, "thumbToSelf"]]} emo={[[0, "sad"], [c - 0.2, "determined"]]} tears {...say(t, "IVY")} /></Room></Panel>
    <Panel t={t} at={c} x={34} y={1200} w={1012} h={540} r={1} from={[1, 0]}><Bed t={t} a={c} emo="shocked" tears z={[1.25, 1.35]} y={940} /></Panel><Tag t={t} at={w("ivy", 0) + 0.1} x={70} y={t < c ? (live ? 1290 : 1400) : 1040} text="IVY'S BLOOD" bg={RED} size={54} /></>; };
  const No: React.FC<P> = ({ t, a }) => { const c = w("no", live ? 9 : 4) - 0.08; return <>
    <Panel t={t} at={a} x={34} y={330} w={1012} h={560} r={1} full={c}><Room t={t} a={a} y={740} x={560} z={[1.3, 1.45]}><Ivy t={t} x={790} face={-0.35} light={WARD_LIGHT} emo="worried" tears /><Dad t={t} x={400} face={0.35} light={WARD_LIGHT} pose="reachOut" emo="scared" {...say(t, "DAD")} /></Room></Panel>
    <Panel t={t} at={c} x={34} y={920} w={1012} h={820} r={-1} from={[0, 1]} color over={<S><Focus t={t} x={490} y={620} r={820} c={RED} /></S>}><Stage cam={drift(t, c, C(600, 820, 1.35), C(600, 800, 1.6))}><AbsoluteFill style={GREY}><Ward t={t} showBed={false} /></AbsoluteFill><Plane><g style={GREY}><Dad t={t} x={600} light={WARD_LIGHT} pose="handOnChest" emo="determined" tears {...say(t, "DAD")} /></g><Bean t={t} x={545} y={1110} s={0.95} /></Plane></Stage></Panel>
    <Tag t={t} at={w("no", live ? 10 : 5)} x={600} y={1640} text="YOUR KIDNEY" bg={RED} size={48} r={3} /></>; };
  const Now: React.FC<P> = ({ t, a }) => { const c = w("now", 2) - 0.06; return <>
    <Panel t={t} at={a} x={34} y={330} w={1012} h={800} r={-1} full={c}><Room t={t} a={a} y={720} z={[1.6, 1.85]}><Doc t={t} x={600} light={WARD_LIGHT} pose="pointAt" emo="worried" {...say(t, "DOCTOR")} /></Room></Panel>
    <Panel t={t} at={c} x={34} y={1160} w={1012} h={580} r={1} from={[1, 0]} color><FlatlineInsert t={t} from={w("now", 5)} /></Panel></>; };
  // the profile cut's own first 22 seconds: the trial's shots looked too much alike (2026-12-30)
  const DieL: React.FC<P> = ({ t }) => { const c = w("die", 1) - 0.06; return <>
    <Panel t={t} at={0} x={34} y={330} w={560} h={1410} r={1} full={c} over={<S><Focus t={t} x={540} y={860} r={780} /></S>}><Room t={t} a={-1} x={600} y={620} z={[2, 2.25]} r={-3}><Brett t={t} x={600} pose="fists" face={0.3} emo="furious" {...say(t, "BRETT")} /></Room></Panel>
    <Panel t={t} at={c} x={626} y={330} w={420} h={1410} r={-1} from={[1, 0]}><Bed t={t} a={c} emo="shocked" z={[1.7, 1.95]} y={880} /></Panel><Tag t={t} at={c + 0.1} x={690} y={1330} text="YOU" bg="#FFF" c={INK} size={46} /></>; };
  const RecapL: React.FC<P> = ({ t, a }) => { const c = w("recap", 7) - 0.08, d = w("recap", 11) - 0.08; return <>
    <Panel t={t} at={a} x={34} y={330} w={1012} h={700} r={-1} from={[0, -1]} full={c} color><Stage cam={C(540, lerp(880, 768, ease(t, c - 0.05, c + 0.25)), lerp(1.22, 1.32, clamp((t - a) / 5)))}><AbsoluteFill style={GREY}><Corridor t={t}><Air k={0.42} /></Corridor></AbsoluteFill><Plane><g style={GREY}><Ivy t={t} x={760} s={0.94} face={-0.4} pose="handsClasped" emo="happy" /><Dad t={t} x={430} face={0.3} pose="handOnChest" emo="happy" /></g><Bean t={t} x={370} y={1130} s={0.95} /></Plane></Stage></Panel>
    <Panel t={t} at={c} x={34} y={1060} w={490} h={680} r={1} from={[-1, 0]}><Bed t={t} a={c} emo="scared" z={[1.4, 1.55]} y={930} /></Panel>
    <Panel t={t} at={c + 0.12} x={556} y={1060} w={490} h={680} r={-1} from={[1, 0]} color={t < d}>{t < d ? <AbsoluteFill style={{ background: "#0E2A33" }}><AbsoluteFill style={{ transform: "scale(0.5)" }}><FlatlineInsert t={t} from={e("recap") + 99} /></AbsoluteFill></AbsoluteFill> : <Hall t={t} a={d} y={790} z={[1.3, 1.5]}><Brett t={t} x={540} face={-0.2} /></Hall>}</Panel>
    {(t < c - 0.05 || t > c + 0.25) && <Tag t={t} at={t < c ? a + 0.15 : c + 0.25} x={t < c ? 70 : 610} y={920} text="YOUR KIDNEY" bg={RED} size={52} />}</>; };
  const PayL: React.FC<P> = ({ t, a }) => { const c = w("pay", 6) - 0.06; return <>
    <Panel t={t} at={a} x={34} y={330} w={1012} h={680} r={1} full={c} from={[1, 0]}><Hall t={t} a={a} y={725} z={[1.2, 1.32]}><Dad t={t} x={770} face={-0.4} pose="reachOut" emo="cry" tears {...say(t, "DAD")} /><Brett t={t} x={300} face={-0.5} emo="smug" /></Hall></Panel>
    <Panel t={t} at={c} x={34} y={1040} w={1012} h={700} r={-1} from={[-1, 0]}><Hall t={t} a={c} y={760} z={[1.6, 1.8]}><Dad t={t} x={540} face={-0.25} pose="handsClasped" emo="cry" tears {...say(t, "DAD")} /></Hall></Panel></>; };
  const KeepL: React.FC<P> = ({ t, a }) => { const c = w("keep", 5) - 0.06; return <>
    <Panel t={t} at={a} x={456} y={330} w={590} h={1410} r={-1} full={c} from={[0, -1]} over={<S><Focus t={t} x={560} y={820} r={820} /></S>}><Hall t={t} a={a} y={650} z={[1.95, 2.3]} r={3}><Brett t={t} x={540} face={0.25} pose="crossArms" emo="smug" {...say(t, "BRETT")} /></Hall></Panel>
    <Panel t={t} at={c} x={34} y={330} w={390} h={1410} r={1} from={[-1, 0]}><Hall t={t} a={c} y={740} z={[1.5, 1.65]}><Dad t={t} x={540} emo="worried" tears /></Hall></Panel></>; };
  const WalkL: React.FC<P> = ({ t, a }) => { const c = w("walk", 5) - 0.06; return <>
    <Panel t={t} at={a} x={34} y={330} w={1012} h={700} r={1} full={c} from={[-1, 0]}><Hall t={t} a={a} y={790} z={[1.1, 1.2]}><Ivy t={t} x={760} face={-0.5} pose="reachOut" emo="worried" tears /><Brett t={t} x={lerp(500, -40, ease(t, a, c + 0.4))} face={-0.7} walk={1} pose="stand" /></Hall></Panel>
    <Panel t={t} at={c} x={34} y={1060} w={1012} h={680} r={-1} from={[0, 1]}><Hall t={t} a={c} y={910} z={[1.1, 1.2]}><Air k={0.82} c="#15151F" /><Beam t={t} x={540} /><Ivy t={t} x={540} emo="worried" tears /></Hall></Panel><Tag t={t} at={c + 0.1} x={600} y={915} text="1 HOUR LEFT" bg={RED} size={60} /></>; };
  const Page = film({ ep: live ? "kidney3" : "kidney3a", L: m.L, duration, accent: "#FF4B60", title: live ? ["ONLY HE CAN SAVE ME", "HE SAID NO"] : ["I GAVE HIM MY KIDNEY", "NOW I NEED ONE"], titleUntil: pre("recap"), hit: [w("keep", 9), w("blood", 3)], part: [pre("told"), live ? w("pay", 6) - 0.1 : pre("keep")], label: "PART 3",
    pages: [[0, live ? DieL : Die], [pre("recap"), live ? RecapL : K.Recap("recap", "", 13, 7)], [pre("told"), Told], [pre("pay"), live ? PayL : Pay], [pre("keep"), live ? KeepL : Keep], [pre("walk"), live ? WalkL : Walk], [pre("blood"), Blood], [pre("fake"), Fake], [pre("ivy"), IvyP], [pre("no"), No], ...(live ? [[pre("now"), Now] as [number, React.FC<P>]] : []), [pre("vote"), K.Vote]] });
  return { duration, Film: (() => <Pale.Provider value={live ? 0.42 : 0}><Page /></Pale.Provider>) as React.FC }; void s; };

// ---------- version b ----------
export const FilmB = (tl: any, lips: any) => { const m = timing(tl, lips), { e, w, pre, say } = m, K = mk(m), duration = e("vote") + 0.55;
  const Where: React.FC<P> = ({ t }) => { const c = w("where", 4) - 0.06; return <>
    <Panel t={t} at={0} x={34} y={330} w={1012} h={800} r={-1} full={c} color><AbsoluteFill style={{ transform: `scale(${1.1 + t * 0.06})` }}><FlatlineInsert t={t} from={c - 0.2} /></AbsoluteFill></Panel>
    <Panel t={t} at={c} x={34} y={1160} w={1012} h={580} r={1} from={[0, 1]} over={<S><Focus t={t} x={490} y={560} r={760} /></S>}><Hall t={t} a={c} y={815} z={[1.2, 1.35]}><Doc t={t} x={540} pose="shrug" emo="shocked" {...say(t, "DOCTOR")} /></Hall></Panel></>; };
  const Ran: React.FC<P> = ({ t, a }) => { const c = w("ran", 7) - 0.08; return <>
    <Panel t={t} at={a} x={34} y={330} w={1012} h={660} r={1} full={c}><Hall t={t} a={a} y={690} z={[1.6, 1.9]}><Brett t={t} x={540} pose="handsOnHips" /></Hall></Panel>
    <Panel t={t} at={c} x={34} y={1020} w={1012} h={720} r={-1.4} from={[1, 0]}><Hall t={t} a={c} y={960} z={[0.95, 1]}><Brett t={t} x={lerp(160, 940, ease(t, c, e("ran") + 0.2))} face={0.8} run={1} pose="stand" emo="laugh" /></Hall></Panel><Tag t={t} at={a + 0.3} x={70} y={t < c ? 1290 : 900} text="THE DONOR" bg={RED} size={50} /></>; };
  const Deal: React.FC<P> = ({ t, a }) => { const c = w("deal", 5) - 0.06; return <>
    <Panel t={t} at={a} x={34} y={330} w={1012} h={640} r={-1} full={c}><Bed t={t} a={a} pose="pointAt" emo="angry" z={[1.35, 1.55]} /></Panel>
    <Panel t={t} at={c} x={34} y={1000} w={1012} h={740} r={1} from={[1, 0]}><Hall t={t} a={c} y={800} z={[1.2, 1.35]}><Dad t={t} x={280} face={0.4} emo="worried" pose="handsClasped" /><Brett t={t} x={780} face={-0.35} pose="reachOut" emo="smug" /></Hall></Panel><Tag t={t} at={w("deal", 10)} x={330} y={880} text="$500,000" bg={RED} size={76} /></>; };
  const Thanks: React.FC<P> = ({ t, a }) => { const c = w("thanks", 5) - 0.06; return <>
    <Panel t={t} at={a} x={34} y={330} w={1012} h={900} r={-1} full={c} color><Stage cam={drift(t, a, C(540, 900, 0.95), C(540, 880, 1.05))}><AbsoluteFill style={NIGHTG}><Lot t={t} /></AbsoluteFill><Plane><Truck x={330} y={1230} s={0.62} /><g style={GREY}><Brett t={t} x={820} s={0.88} pose="cheer" emo="laugh" face={-0.2} {...say(t, "BRETT")} /></g></Plane></Stage></Panel>
    <Panel t={t} at={c} x={34} y={1260} w={1012} h={480} r={1} from={[-1, 0]}><Bed t={t} a={c} emo="scared" tears z={[1.2, 1.3]} y={940} /></Panel></>; };
  const Coward: React.FC<P> = ({ t, a }) => { const c = w("coward", 6) - 0.05; return <>
    <Panel t={t} at={a} x={34} y={330} w={1012} h={860} r={1} full={c} over={<S><Focus t={t} x={490} y={820} r={820} /></S>}><Hall t={t} a={a} y={700} z={[1.55, 1.95]} r={-2}><Dad t={t} x={540} face={0.25} pose={[[0, "phoneToEar"], [c, "fists"]]} emo="furious" {...say(t, "DAD")} /></Hall></Panel>
    <Panel t={t} at={c} x={34} y={1220} w={1012} h={520} r={-1} from={[1, 0]}><Hall t={t} a={c} y={830} z={[1.2, 1.3]}><Ivy t={t} x={540} emo="shocked" tears /></Hall></Panel></>; };
  const Ten: React.FC<P> = ({ t, a }) => { const c = w("ten", 5) - 0.08; return <>
    <Panel t={t} at={a} x={34} y={330} w={1012} h={640} r={-1} full={c} color><FlatlineInsert t={t} from={e("vote") + 9} /></Panel>
    <Panel t={t} at={c} x={34} y={1000} w={1012} h={740} r={1} from={[0, 1]}><Room t={t} a={c} y={760} z={[1.4, 1.6]}><Ivy t={t} x={600} light={WARD_LIGHT} pose={[[0, "stand"], [c + 0.3, "wipeTears"]]} emo="determined" tears /></Room></Panel><Tag t={t} at={a + 0.1} x={70} y={t < c ? 760 : 480} text="10 MINUTES" bg={RED} size={60} /></>; };
  const Test: React.FC<P> = ({ t, a }) => { const c = w("test", 2) - 0.06; return <>
    <Panel t={t} at={a} x={34} y={330} w={1012} h={860} r={1} full={c}><Room t={t} a={a} y={710} z={[1.7, 2.05]}><Ivy t={t} x={600} light={WARD_LIGHT} face={-0.15} pose="handOnChest" emo="determined" tears {...say(t, "IVY")} /></Room></Panel>
    <Panel t={t} at={c} x={34} y={1220} w={1012} h={520} r={-1} from={[-1, 0]}><Bed t={t} a={c} emo={[[0, "shocked"], [c + 0.6, "cry"]]} tears z={[1.25, 1.35]} y={940} /></Panel></>; };
  const Match: React.FC<P> = ({ t, a }) => { const c = w("match", 3) - 0.06; return <>
    <Panel t={t} at={a} x={34} y={330} w={490} h={1410} r={-1} from={[-1, 0]} full={c}><Room t={t} a={a} y={760}><Doc t={t} x={600} light={WARD_LIGHT} emo={[[0, "happy"], [c, "worried"]]} {...say(t, "DOCTOR")} /></Room></Panel>
    <Panel t={t} at={c} x={556} y={330} w={490} h={1410} r={1} from={[1, 0]} color><AbsoluteFill style={{ background: "#17171F" }}><S><FX.CrackedHeart x={540} y={900} t={t} at={w("match", 11)} s={2.1 * (1 + 0.05 * Math.sin(t * 7))} c={RED} /></S></AbsoluteFill></Panel></>; };
  const No: React.FC<P> = ({ t, a }) => { const c = w("no", 1) - 0.06; return <>
    <Panel t={t} at={a} x={34} y={330} w={1012} h={1410} r={-0.6} color over={<S><Focus t={t} x={490} y={860} r={860} c={RED} /></S>}><Stage cam={drift(t, a, C(600, 850, 1.3), C(600, 820, 1.55))}><AbsoluteFill style={GREY}><Ward t={t} showBed={false} /></AbsoluteFill><Plane><g style={GREY}><Dad t={t} x={600} light={WARD_LIGHT} pose="handOnChest" emo="determined" tears {...say(t, "DAD")} /></g>{t > c && <Bean t={t} x={545} y={1110} s={0.95} />}</Plane></Stage></Panel>
    <Tag t={t} at={w("no", 4)} x={600} y={1400} text="YOUR KIDNEY" bg={RED} size={52} r={3} /></>; };
  const Page = film({ ep: "kidney3b", L: m.L, duration, accent: "#FF4B60", title: ["MY LAST KIDNEY", "JUST FAILED"], titleUntil: pre("ran") - 0.25, hit: [w("where", 4), w("ran", 11), w("no", 5)], part: [pre("deal"), pre("coward")], label: "PART 3", night: () => 1,
    pages: [[0, Where], [pre("ran"), Ran], [pre("recap"), K.Recap("recap", "", 12, 11)], [pre("deal"), Deal], [pre("thanks"), Thanks], [pre("coward"), Coward], [pre("ten"), Ten], [pre("test"), Test], [pre("match"), Match], [pre("no"), No], [pre("vote"), K.Vote]] });
  return { duration, Film: (() => <Paper.Provider value={{ line: "#FFFFFF", fill: "#0D0D14", drop: "#00000088", dots: "radial-gradient(circle, #000 32%, transparent 36%)" }}><Page /></Paper.Provider>) as React.FC }; };
void NIGHT;
