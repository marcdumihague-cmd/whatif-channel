// "I Went To Jail For My Crush's Brother", Part 1, comic page. ORANGE is the only colour: the year you gave away (your prison hoodie, the letters, the video).
import React from "react";
import { AbsoluteFill } from "remotion";
import tl from "../../public/jail1/timeline.json";
import lips from "../../public/jail1/lips.json";
import { INK, Stage, ease, easeOut, lerp } from "../hq/core";
import { Confetti } from "../lt/sets";
import * as FX from "../hq/fx";
import { C, Focus, P, S, drift } from "../kd/Film";
import { DIM, GREY, PARTY, Panel, Phone, Shot, T, Tag, Who, film, timing } from "./page";
import { Barrel, Bars, Car, Cell, Mail, ORANGE, Porch } from "./sets";

const { L, s, e, f, w, pre, say } = timing(tl, lips as never);
export const duration = e("vote") + 0.55;
export type A = Partial<React.ComponentProps<typeof Who>> & { t: number; x: number };
export const Finn: React.FC<A> = (p) => <Who who="FINN" ink="kOrange" pose="slump" emo="sad" {...p} />, Dean: React.FC<A> = (p) => <Who who="DEAN" pose="crossArms" emo="smug" {...p} />, Lia: React.FC<A> = (p) => <Who who="LIA" pose="handsClasped" emo="worried" {...p} />, Mom: React.FC<A> = (p) => <Who who="GWEN" s={1.07} pose="pointAt" emo="furious" {...p} />;
export const Seat = 1800; // feet height of somebody sitting in the car
// the night of the crash: you were still in your grey clothes
export const Then: React.FC<A> = (p) => <g style={{ filter: "grayscale(1)" }}><Finn y={Seat} pose="stand" emo="scared" {...p} /></g>;
// Car is made of planes, so it brings its own stage
const FrameCam: React.FC<{ t: number; a: number; x: number; y: number; z: [number, number]; children: React.ReactNode }> = ({ t, a, x, y, z, children }) => <Stage cam={drift(t, a, C(x, y, z[0], -2), C(x, y - 10, z[1], 0))}>{children}</Stage>;
export const Ride: React.FC<{ t: number; a: number; z?: [number, number]; x?: number; y?: number; police?: boolean; crash?: boolean; back?: boolean; children: React.ReactNode }> = ({ t, a, z = [1, 1.1], x = 540, y = 900, police, crash, back, children }) => <FrameCam t={t} a={a} x={x} y={y} z={z}><Car t={t} police={police} crash={crash} back={back}>{children}</Car></FrameCam>;
export const home = (t: number, banner?: string) => <Porch t={t} banner={banner} />;
export const you = (t: number, at: number, x: number, y: number) => <Tag t={t} at={at} x={x} y={y} text="YOU" bg={ORANGE} c={INK} size={46} />;

const Hook: React.FC<P> = ({ t }) => { const c = w("get", 5) - 0.08; return <>
  <Panel t={t} at={0} x={34} y={330} w={1012} h={700} r={-1} full={c} color over={<S><Focus t={t} x={500} y={900} r={820} /></S>}><Shot t={t} a={-1} from={C(560, 830, 1.28, 2)} to={C(560, 790, 1.4, -1)} set={home(t)}><Finn t={t} x={300} face={0.4} emo="scared" /><Mom t={t} x={770} face={-0.45} {...say(t, "MOM")} /></Shot></Panel>
  <Panel t={t} at={c} x={34} y={1060} w={1012} h={680} r={1} from={[1, 0]} color><Shot t={t} a={c} from={C(540, 880, 1.2)} to={C(540, 860, 1.32)} set={home(t)}><Lia t={t} x={330} emo="worried" tears face={0.1} /><Dean t={t} x={760} face={-0.3} /></Shot></Panel>
  {t < c && you(t, 0, 90, 1300)}{t >= c + 0.15 && <><Tag t={t} at={c + 0.15} x={70} y={1640} text="YOUR CRUSH" bg="#FFF" c={INK} size={42} /><Tag t={t} at={c + 0.3} x={640} y={1640} text="HER BROTHER" size={42} r={3} /></>}</>; };
const Year: React.FC<P> = ({ t, a }) => { const c = w("year", 10) - 0.08; return <>
  <Panel t={t} at={a} x={34} y={330} w={1012} h={700} r={1} full={c} color><Shot t={t} a={a} from={C(540, 900, 1.05)} to={C(540, 850, 1.25)} set={<Cell />}><Finn t={t} x={560} pose="slump" emo="sad" /><g style={{ filter: GREY }}>{Bars}</g></Shot></Panel>
  <Panel t={t} at={c} x={34} y={1060} w={1012} h={680} r={-1} from={[0, 1]} color><Ride t={t} a={c} z={[0.98, 1.06]}><Then t={t} x={290} face={0.5} emo="shocked" /><g style={{ filter: "brightness(0)" }}><Dean t={t} x={790} y={Seat} pose="stand" /></g><T x={790} y={900} s={190} c="#FFF">?</T></Ride></Panel>
  <Tag t={t} at={a + 0.2} x={70} y={t < c ? 1290 : 930} text="1 YEAR" bg={ORANGE} c={INK} size={62} />{you(t, c + 0.15, 120, 1640)}</>; };
const Was: React.FC<P> = ({ t, a }) => <>
  <Panel t={t} at={a} x={34} y={330} w={1012} h={1410} r={-0.6} color over={<S><Focus t={t} x={490} y={860} r={760} /></S>}><Ride t={t} a={a} z={[1.35, 1.6]} x={720} y={890}><Then t={t} x={290} face={0.5} emo="scared" /><Dean t={t} x={790} y={Seat} pose="stand" emo="scared" face={-0.2} /></Ride></Panel>
  <Tag t={t} at={a + 0.12} x={120} y={1330} text="HER BROTHER" size={70} /></>;
const Beg: React.FC<P> = ({ t, a }) => { const c = w("beg", 7) - 0.08; return <>
  <Panel t={t} at={a} x={34} y={330} w={1012} h={700} r={1} full={c} color><Ride t={t} a={a} z={[1.4, 1.6]} x={740} y={850}><Then t={t} x={290} face={0.5} emo="scared" /><Dean t={t} x={770} y={Seat} pose="handsClasped" emo="cry" face={-0.5} {...say(t, "DEAN")} /></Ride></Panel>
  <Panel t={t} at={c} x={34} y={1060} w={1012} h={680} r={-1} from={[-1, 0]} color><Ride t={t} a={c} z={[1.35, 1.5]} x={330} y={995}><Then t={t} x={300} face={0.4} emo={[[0, "scared"], [e("beg") - 0.4, "sad"]]} /><Dean t={t} x={800} y={Seat} pose="handsClasped" emo="cry" face={-0.5} /></Ride></Panel>
  <Tag t={t} at={w("beg", 5)} x={600} y={920} text="10 YEARS" size={58} r={3} /><Tag t={t} at={w("beg", 9)} x={70} y={1610} text="16" bg={ORANGE} c={INK} size={62} /></>; };
const SeatP: React.FC<P> = ({ t, a }) => { const k = ease(t, w("seat", 1), w("seat", 4) + 0.2), c = w("seat", 5) + 0.05; return <>
  <Panel t={t} at={a} x={34} y={330} w={1012} h={700} r={-1} full={c} color><Ride t={t} a={a} police><Then t={t} x={lerp(290, 790, k)} y={Seat - Math.sin(k * Math.PI) * 70} face={k < 0.5 ? 0.6 : 0.1} emo={[[0, "worried"], [c, "determined"]]} /></Ride></Panel>
  <Panel t={t} at={c} x={34} y={1060} w={1012} h={680} r={1} from={[1, 0]} color><Ride t={t} a={c} z={[1.4, 1.55]} x={780} y={975} police><Then t={t} x={790} emo="determined" tears /></Ride></Panel></>; };
const Party: React.FC<P> = ({ t, a }) => { const c = w("party", 5) - 0.08; return <>
  <Panel t={t} at={a} x={34} y={330} w={490} h={1410} r={-1} from={[-1, 0]} full={c} color><Shot t={t} a={a} from={C(540, 860, 1.1)} to={C(540, 830, 1.2)} set={home(t, "OUR HERO")} look={PARTY}><Mom t={t} x={175} pose="handsClasped" emo="love" face={0.4} /><Dean t={t} x={630} pose="cheer" emo="laugh" /><g style={{ filter: "grayscale(1)" }}><Confetti t={t} at={a} n={60} /></g></Shot></Panel>
  <Panel t={t} at={c} x={556} y={330} w={490} h={1410} r={1} from={[1, 0]} color><Shot t={t} a={c} from={C(540, 860, 1.2)} to={C(540, 830, 1.35)} set={<Cell />} look={DIM}><Finn t={t} x={540} emo={[[0, "sad"], [c + 0.6, "cry"]]} tears /><g style={{ filter: GREY }}>{Bars}</g></Shot></Panel></>; };
const Wrote: React.FC<P> = ({ t, a }) => { const c = w("wrote", 6) - 0.08; return <>
  <Panel t={t} at={a} x={34} y={330} w={1012} h={700} r={1} full={c} color><Shot t={t} a={a} from={C(540, 780, 1.55)} to={C(540, 750, 1.8)} set={home(t)}><Lia t={t} x={540} face={-0.3} pose="handOnChest" emo="worried" tears {...say(t, "LIA")} /></Shot></Panel>
  <Panel t={t} at={c} x={34} y={1060} w={1012} h={680} r={-1} from={[-1, 0]} color><Shot t={t} a={c} from={C(540, 870, 1.3)} to={C(540, 850, 1.45)} set={home(t)}><Finn t={t} x={540} face={0.3} pose="stand" emo="shocked" /></Shot></Panel></>; };
const Burn: React.FC<P> = ({ t, a }) => { const c = w("burn", 4) - 0.08, n = Math.round(lerp(4, 26, easeOut(t, a, w("burn", 3) + 0.3))); return <>
  <Panel t={t} at={a} x={34} y={330} w={1012} h={560} r={-1} full={c} color><Mail n={n} /></Panel>
  <Panel t={t} at={c} x={34} y={920} w={600} h={820} r={1} from={[0, 1]} color><Barrel t={t} a={c - 1} /></Panel>
  <Panel t={t} at={c + 0.14} x={664} y={920} w={382} h={820} r={-1} from={[1, 0]} color><Shot t={t} a={c} from={C(540, 780, 1.5)} to={C(540, 770, 1.65)} set={home(t)} look={DIM}><Dean t={t} x={540} face={-0.4} emo="laugh" /></Shot></Panel>
  <Tag t={t} at={w("burn", 2)} x={620} y={t < c ? 480 : 790} text="52 LETTERS" bg={ORANGE} c={INK} size={56} r={3} /></>; };
const WhoP: React.FC<P> = ({ t, a }) => { const c = w("who", 7) - 0.06; return <>
  <Panel t={t} at={a} x={34} y={330} w={1012} h={700} r={1} full={c} color over={<S><Focus t={t} x={490} y={820} r={860} /></S>}><Shot t={t} a={a} from={C(560, 790, 1.45, -3)} to={C(540, 760, 1.7, 1)} set={home(t)}><Finn t={t} x={790} face={-0.3} emo="angry" pose="stand" /><Dean t={t} x={400} face={0.35} pose="armAround" emo="smug" {...say(t, "DEAN")} /></Shot></Panel>
  <Panel t={t} at={c} x={34} y={1060} w={1012} h={680} r={-1} from={[1, 0]} color><Shot t={t} a={c} from={C(540, 875, 1.35)} to={C(540, 845, 1.5)} set={home(t)}><Finn t={t} x={540} pose="fists" emo="furious" /></Shot></Panel></>; };
// what your old phone filmed from the dashboard
export const Video: React.FC<{ t: number } & Pick<Partial<A>, "pose" | "emo">> = ({ t, pose = "stand", emo = "laugh" }) => <><clipPath id="jvid"><rect x={-350} y={-660} width={700} height={1320} rx={58} /></clipPath><g clipPath="url(#jvid)"><rect x={-350} y={-660} width={700} height={1320} fill="#3E3E4A" /><path d="M-350 -360H350M-350 -330H350" stroke={INK} strokeWidth={10} /><rect x={150} y={-560} width={260} height={190} fill="#FFF" stroke={INK} strokeWidth={8} />
  <g transform={`translate(${Math.sin(t * 31) * 7 - 540} ${Math.cos(t * 27) * 7 - 1010})`}><Dean t={t} x={540} y={2190} s={1.5} pose={pose} emo={emo} face={-0.35} /></g>
  <g transform="translate(0 420)"><circle r={220} fill="none" stroke={INK} strokeWidth={70} /><circle r={220} fill="none" stroke="#C9C9D4" strokeWidth={46} /></g></g>
  <rect x={-310} y={-600} width={210} height={92} rx={20} fill={ORANGE} /><T x={-205} y={-532} s={64}>PLAY</T><path d="M-300 590H300" stroke="#FFF" strokeWidth={16} strokeLinecap="round" /><path d={`M-300 590H${-300 + ((t * 90) % 600)}`} stroke={ORANGE} strokeWidth={16} strokeLinecap="round" /></>;
const PhoneP: React.FC<P> = ({ t, a }) => { const c = w("phone", 6) - 0.08; return <>
  <Panel t={t} at={a} x={34} y={330} w={400} h={1410} r={-1} from={[-1, 0]} full={c} color><Shot t={t} a={a} from={C(540, 850, 1.35)} to={C(540, 820, 1.5)} set={home(t)} look={DIM}><Finn t={t} x={540} pose="holdPhone" emo={[[0, "worried"], [w("phone", 4), "shocked"]]} look={{ x: -0.2, y: 0.5 }} /></Shot></Panel>
  <Panel t={t} at={c} x={464} y={330} w={582} h={1410} r={1} from={[1, 0]} color><Phone t={t} r={-3} z={0.74}><Video t={t} /></Phone></Panel></>; };
const Vote: React.FC<P> = ({ t, a }) => { const b = w("vote", 8); return <>
  <Panel t={t} at={a} x={34} y={330} w={490} h={700} r={-1} from={[-1, 0]} color><Shot t={t} a={a} from={C(540, 440, 1.3)} to={C(540, 455, 1.4)} set={<Cell />}><Dean t={t} x={540} pose="cheer" emo="scared" tears /><g style={{ filter: GREY }}>{Bars}</g></Shot></Panel>
  <Panel t={t} at={a + 0.12} x={556} y={330} w={490} h={700} r={1} from={[1, 0]} color><Shot t={t} a={a} from={C(540, 440, 1.3)} to={C(540, 455, 1.4)} set={home(t)}><Dean t={t} x={540} pose="handsClasped" emo="scared" /></Shot></Panel>
  <Panel t={t} at={a + 0.22} x={34} y={1060} w={1012} h={680} r={-0.6} color><Shot t={t} a={a} from={C(540, 925, 1.1)} to={C(540, 915, 1.16)} set={home(t)}><Lia t={t} x={260} face={0.35} emo="worried" /><Finn t={t} x={640} pose="holdPhone" face={-0.1} emo={[[0, "sad"], [b, "smug"]]} turn={t < b ? -0.5 : 0.4} /></Shot></Panel>
  <FX.VoteCards t={t} at={s("vote") + 0.1} a={["SHOW HER", "he goes to prison"]} b={["KEEP IT", "now you own him"]} />
  <AbsoluteFill style={{ top: -318 }}><FX.FollowPill t={t} at={f("vote", 0.62)} text="Follow for Part 2" /></AbsoluteFill></>; };

export const Film = film({ ep: "jail1", L, duration, accent: "#FF9A3C", title: ["I WENT TO JAIL", "FOR HER BROTHER"], titleUntil: w("get", 5) - 0.08, hit: [pre("dean"), w("who", 7)], part: [pre("year"), pre("beg")],
  pages: [[0, Hook], [pre("year"), Year], [pre("dean"), Was], [pre("beg"), Beg], [pre("seat"), SeatP], [pre("party"), Party], [pre("wrote"), Wrote], [pre("burn"), Burn], [pre("who"), WhoP], [pre("phone"), PhoneP], [pre("vote"), Vote]] });
