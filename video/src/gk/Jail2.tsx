// "I Went To Jail For My Crush's Brother", Part 2: the vote was "show her". ORANGE is still the year in jail: now it moves from you to Dean.
import React from "react";
import { AbsoluteFill } from "remotion";
import tl from "../../public/jail2/timeline.json";
import lips from "../../public/jail2/lips.json";
import { INK, Plane, clamp, ease, easeOut, lerp } from "../hq/core";
import { FIT } from "../hq/body";
import { BigFaces, CAST } from "../hq/head";
import * as FX from "../hq/fx";
import { C, Focus, P, S } from "../kd/Film";
import { DIM, GREY, Panel, Phone, Shot, T, Tag, Who, film, timing } from "./page";
import { Bars as NarrowBars, FaceBars as Bars, Cell, ORANGE } from "./sets";
import { A, Dean, Finn, Lia, Mom, Ride, Seat, Then, Video, home, you } from "./Jail";

// Dean in the prison hoodie: BRETT is not in this film and has the same hair shape
Object.assign(CAST.BRETT, CAST.DEAN); Object.assign(FIT.BRETT, FIT.FINN);
const Inmate: React.FC<A> = (p) => <Who who="BRETT" ink="kOrange" pose="slump" emo="cry" {...p} />;
const { L, e, s, f, w, pre, say } = timing(tl, lips as never);
export const duration = e("vote") + 0.55;
const K = { stroke: INK, strokeWidth: 7, strokeLinejoin: "round" } as const;
const Bills: React.FC<{ n?: number }> = ({ n = 3 }) => <g {...K} strokeWidth={5} transform="translate(-30 -40) scale(1.35)">{Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${i % 2 * 12} ${-i * 34}) rotate(-6)`}><rect x={-105} y={-30} width={210} height={60} rx={5} fill="#F4F4F8" /><rect x={-26} y={-30} width={52} height={60} fill="#8A8A98" /><T x={-66} y={14} s={40}>$</T><T x={66} y={14} s={40}>$</T></g>)}</g>;
// police lights without colour: two white lamps behind the people take turns
const Lamps: React.FC<{ t: number }> = ({ t }) => <Plane d={0.9}>{[0, 1].map((i) => <circle key={i} cx={i ? 960 : 60} cy={620} r={330} fill="#FFF" opacity={Math.floor(t * 5) % 2 === i ? 0.5 : 0.05} />)}</Plane>;
const slide = (t: number, at: number) => 1500 * (1 - easeOut(t, at - 0.22, at));

// the cage between the front and the back of a police car
const Mesh = <g stroke="#E8E8F0" strokeWidth={7} opacity={0.75}>{Array.from({ length: 22 }, (_, i) => <path key={i} d={`M${-400 + i * 90} 500L${200 + i * 90} 1300M${200 + i * 90} 500L${-400 + i * 90} 1300`} />)}</g>;
const Hook: React.FC<P> = ({ t }) => { const c = w("for", 4) - 0.06; return <>
  <Panel t={t} at={-1} x={34} y={330} w={1012} h={700} r={-1} full={c} color over={<S><Focus t={t} x={440} y={860} r={840} /></S>}><Shot t={t} a={-1} from={t < c ? C(545, 800, 1.5, 2) : C(520, 700, 1.38, 0)} to={t < c ? C(500, 770, 1.8, 0) : C(510, 690, 1.45, -1)} set={home(t)}><Dean t={t} x={772} face={-0.35} pose="stand" emo="scared" /><Lia t={t} x={330} face={0.4} pose="pointAt" emo="furious" tears {...say(t, "LIA")} /></Shot></Panel>
  <Panel t={t} at={c} x={34} y={1060} w={1012} h={680} r={1} from={[1, 0]} color><Shot t={t} a={c} from={C(540, 870, 1.3)} to={C(540, 850, 1.42)} set={home(t)}><Finn t={t} x={540} pose="stand" face={-0.2} emo="sad" /></Shot></Panel>
  {t >= c && <><Tag t={t} at={c + 0.1} x={70} y={930} text="YOUR CRUSH" bg="#FFF" c={INK} size={42} /><Tag t={t} at={c + 0.2} x={680} y={930} text="HER BROTHER" size={42} r={3} />{you(t, c + 0.1, 90, 1630)}</>}</>; };
const Seen: React.FC<P> = ({ t, a }) => { const c = w("seen", 9) - 0.08, k = w("seen", 6) - 0.05; if (t < c && t >= k) return <>
  <Panel t={t} at={a} x={34} y={330} w={1012} h={700} r={1} color><Shot t={t} a={a} from={C(640, 900, 1.05)} to={C(640, 850, 1.3)} set={<Cell />}><Finn t={t} x={622} emo="sad" /><g style={{ filter: GREY }}>{Bars}</g></Shot></Panel>
  <Panel t={t} at={k} x={34} y={1060} w={1012} h={680} r={-1} from={[1, 0]} color over={<S><Focus t={t} x={490} y={360} r={620} /></S>}><Ride t={t} a={k} z={[1.2, 1.36]} x={740} y={925}><Dean t={t} x={790} y={Seat} pose="stand" emo="shocked" /></Ride></Panel></>; return <>
  <Panel t={t} at={a} x={34} y={330} w={1012} h={560} r={1} full={t < k ? c : undefined} color><Shot t={t} a={a} from={C(640, 900, 1.05)} to={C(640, 850, 1.3)} set={<Cell />}><Finn t={t} x={622} emo="sad" /><g style={{ filter: GREY }}>{Bars}</g></Shot></Panel>
  <Panel t={t} at={c} x={34} y={920} w={490} h={820} r={-1} from={[-1, 0]} color><Phone t={t} r={-3} z={0.6}><Video t={t} /></Phone></Panel>
  <Panel t={t} at={c + 0.14} x={556} y={920} w={490} h={820} r={1} from={[1, 0]} color><Shot t={t} a={c} from={C(540, 800, 1.6)} to={C(540, 780, 1.8)} set={home(t)}><Lia t={t} x={540} face={-0.25} pose="handOnChest" emo="shocked" tears /></Shot></Panel>
  {t < c && <Tag t={t} at={a + 0.2} x={70} y={1290} text="1 YEAR" bg={ORANGE} c={INK} size={62} />}<Tag t={t} at={c + 0.3} x={70} y={790} text="YOU VOTED: SHOW HER" bg="#FFF" c={INK} size={46} /></>; };
// he runs, she calls the police, and the car already has a driver
const Runs: React.FC<P> = ({ t, a }) => { const c = w("runs", 8) - 0.1, stop = t > c + 0.15, d = w("runs", 5) - 0.1; return <>
  <Panel t={t} at={a} x={34} y={330} w={1012} h={700} r={-1} full={d} color><Shot t={t} a={a} from={C(480, 850, 1.2)} to={C(620, 765, 1.25)} set={home(t)}><Lia t={t} x={235} face={0.35} pose="phoneToEar" emo="angry" /><Dean t={t} x={lerp(600, 850, clamp((t - a) / (c - a)))} face={0.8} run={stop ? 0 : 1} pose="stand" emo={[[0, "scared"], [c + 0.15, "shocked"]]} /></Shot></Panel>
  <Panel t={t} at={d} x={34} y={1060} w={1012} h={680} r={1} from={[1, 0]} color><Ride t={t} a={d} z={[1.2, 1.5]} x={740} y={975} crash={false}><g style={{ filter: t < c ? "brightness(0)" : undefined }}><Finn t={t} x={790} y={Seat} pose="stand" emo="smug" face={-0.25} /></g></Ride></Panel>
  {t >= c && you(t, c + 0.15, 110, 1630)}</>; };
const Please: React.FC<P> = ({ t, a }) => <Panel t={t} at={a} x={34} y={330} w={1012} h={1410} r={-0.6} color><Shot t={t} a={a} from={C(530, 820, 1.25, -2)} to={C(510, 800, 1.42, 1)} set={<>{home(t)}<Lamps t={t} /></>} look={DIM}><Finn t={t} x={790} face={-0.4} pose="stand" emo="determined" /><Dean t={t} x={360} face={0.35} pose="handsClasped" emo="cry" tears {...say(t, "DEAN")} /></Shot></Panel>;
// the payoff: the bars open for you and slam shut on him; the orange hoodie is his now
const Ten: React.FC<P> = ({ t, a }) => { const c = w("ten", 6) - 0.1, g = w("ten", 9), o = w("ten", 4) - 0.1; return t < c
  ? <><Panel t={t} at={a} x={34} y={330} w={1012} h={1410} r={1} color><Shot t={t} a={a} from={C(640, 830, 1.3)} to={C(640, 800, 1.5)} set={<Cell />}><Finn t={t} x={643} pose="stand" emo={[[0, "sad"], [o, "worried"]]} /><g style={{ filter: GREY }} transform={`translate(${-1700 * ease(t, o, c)} 0)`}>{Bars}</g></Shot></Panel><Tag t={t} at={a + 0.1} x={70} y={1290} text="1 YEAR" bg={ORANGE} c={INK} size={62} /></>
  : <><Panel t={t} at={c - 1} x={34} y={330} w={1012} h={1410} r={-1} color over={t > g ? <S><Focus t={t} x={540} y={860} r={880} /></S> : undefined}><Shot t={t} a={c} from={C(640, 800, 1.3)} to={C(640, 770, 1.7)} set={<Cell />}><Inmate t={t} x={643} pose={[[0, "slump"], [g, "handsClasped"]]} emo={[[0, "scared"], [g, "cry"]]} tears={t > g} /><g style={{ filter: GREY }} transform={`translate(${slide(t, g)} 0)`}>{Bars}</g></Shot></Panel><Tag t={t} at={g} x={90} y={1270} text="10 YEARS" bg={ORANGE} c={INK} size={96} /></>; };
const Lost: React.FC<P> = ({ t, a }) => { const c = w("lost", 5) - 0.15; return <>
  <Panel t={t} at={a} x={34} y={330} w={1012} h={700} r={1} full={c} color><Shot t={t} a={a} from={C(540, 780, 1.6)} to={C(540, 755, 1.9)} set={home(t)}><Lia t={t} x={540} face={0.25} pose="handOnChest" emo="sad" tears {...say(t, "LIA")} /></Shot></Panel>
  <Panel t={t} at={c} x={34} y={1060} w={1012} h={680} r={-1} from={[0, 1]} color><Shot t={t} a={c} from={C(540, 870, 1.35)} to={C(540, 845, 1.5)} set={home(t)}><Mom t={t} x={735} s={0.8} y={1610} dark={0.42} pose="crossArms" emo="angry" face={-0.3} /><Finn t={t} x={440} face={-0.3} pose="stand" emo="worried" tears /></Shot></Panel></>; }; // her mom is already listening in the doorway
const Hug: React.FC<P> = ({ t, a }) => { const c = w("hug", 4) - 0.08, d = w("hug", 8) - 0.1; return t < c
  ? <Panel t={t} at={a} x={34} y={330} w={1012} h={1410} r={-1} color><Shot t={t} a={a} from={C(540, 830, 1.35)} to={C(540, 800, 1.55)} set={home(t)}><Finn t={t} x={705} face={-0.4} pose="stand" emo={[[0, "shocked"], [a + 0.5, "love"]]} /><Lia t={t} x={395} face={0.5} pose="hug" emo="love" tears /></Shot></Panel>
  : <Panel t={t} at={c - 1} x={34} y={330} w={1012} h={1410} r={1} color><Phone t={t} r={-4} z={0.78 + (t - c) * 0.05}><Video t={t} pose={[[0, "stand"], [d, "phoneToEar"]]} emo={[[0, "laugh"], [d - 0.1, "scared"]]} /></Phone></Panel>; };
const Call: React.FC<P> = ({ t, a }) => { const c = w("call", 6) - 0.08; return <>
  <Panel t={t} at={a} x={34} y={330} w={1012} h={700} r={-1} full={c} color><Ride t={t} a={a} z={[1.2, 1.35]} x={540} y={900} police crash={false} back><Then t={t} x={540} emo="sad" tears />{Mesh}</Ride></Panel>
  <Panel t={t} at={c} x={34} y={1060} w={1012} h={680} r={1} from={[1, 0]} color><Ride t={t} a={c} z={[1.2, 1.32]} x={740} y={925}><Dean t={t} x={790} y={Seat} pose="phoneToEar" emo="scared" /></Ride></Panel>
  <Tag t={t} at={a + 0.1} x={70} y={t < c ? 1290 : 930} text="THAT NIGHT" size={52} /></>; };
const Loser: React.FC<P> = ({ t, a }) => { const c = w("loser", 7) - 0.08; return <>
  <Panel t={t} at={a} x={34} y={330} w={1012} h={700} r={1} full={c} color over={<S><Focus t={t} x={540} y={840} r={860} /></S>}><Shot t={t} a={a} from={C(540, 780, 1.5, -2)} to={C(540, 750, 1.9, 1)} set={home(t)} look={DIM}><Mom t={t} x={540} face={0.6} pose="phoneToEar" emo="smug" {...say(t, "MOM")} /></Shot></Panel>
  <Panel t={t} at={c} x={34} y={1060} w={1012} h={680} r={-1} from={[-1, 0]} color><Shot t={t} a={c} from={C(640, 900, 0.95)} to={C(640, 910, 0.85)} set={<Cell />}><Finn t={t} x={630} emo="sad" tears /><g style={{ filter: GREY }}>{Bars}</g></Shot></Panel>
  {t < c && <Tag t={t} at={a + 0.1} x={680} y={1290} text="HER MOM" size={52} r={3} />}</>; };
const Money: React.FC<P> = ({ t, a }) => { const c = w("money", 1) - 0.08; return <>
  <Panel t={t} at={a} x={34} y={330} w={1012} h={700} r={-1} full={c} color><Shot t={t} a={a} from={C(560, 810, 1.35)} to={C(580, 785, 1.55)} set={home(t)} look={DIM}><Mom t={t} x={735} face={-0.35} pose="holdPhone" emo="smug" holdR={<Bills n={1 + Math.min(5, Math.max(0, Math.floor((t - a - 0.3) / 0.22)))} />} {...say(t, "MOM")} /><Finn t={t} x={320} face={0.35} pose="stand" emo={[[0, "shocked"], [c + 0.25, "angry"]]} /></Shot></Panel>
  <Panel t={t} at={c} x={34} y={1060} w={1012} h={680} r={1} from={[1, 0]} color><Shot t={t} a={c} from={C(540, 870, 1.3)} to={C(540, 850, 1.42)} set={home(t)}><Lia t={t} x={540} face={-0.2} emo="love" /></Shot></Panel>
  <Tag t={t} at={c} x={90} y={880} text="$300,000" size={72} /></>; };
const Vote: React.FC<P> = ({ t, a }) => { const b = w("vote", 6) - 0.05; return <>
  <Panel t={t} at={a} x={34} y={330} w={490} h={700} r={-1} from={[-1, 0]} color><Shot t={t} a={a} from={C(640, 440, 1.3)} to={C(640, 455, 1.4)} set={<Cell />}><Mom t={t} x={643} pose="stand" emo="scared" /><g style={{ filter: GREY }}>{NarrowBars}</g></Shot></Panel>
  <Panel t={t} at={a + 0.12} x={556} y={330} w={490} h={700} r={1} from={[1, 0]} color><Shot t={t} a={a} from={C(540, 440, 1.3)} to={C(540, 455, 1.4)} set={home(t)}><Mom t={t} x={540} pose="stand" emo="smug" /></Shot></Panel>
  <Panel t={t} at={a + 0.22} x={34} y={1060} w={1012} h={680} r={-0.6} color><Shot t={t} a={a} from={C(540, 915, 1.12)} to={C(540, 905, 1.2)} set={home(t)}>{t < b ? <Lia t={t} x={540} pose="handsClasped" emo="sad" tears /> : <><Finn t={t} x={680} face={-0.3} pose="holdPhone" emo="worried" look={{ x: 0.5, y: 0 }} holdR={<Bills n={5} />} /><Lia t={t} x={330} face={0.4} emo="love" /></>}</Shot></Panel>
  <FX.VoteCards t={t} at={s("vote") + 0.1} a={["LOCK MOM UP", "Lia loses everyone"]} b={["$300,000", "and lie to Lia"]} />
  <AbsoluteFill style={{ top: -318 }}><FX.FollowPill t={t} at={f("vote", 0.62)} text="Follow for Part 3" /></AbsoluteFill></>; };

const Page = film({ ep: "jail2", L, duration, accent: "#FF9A3C", titleC: ORANGE, title: ["MY CRUSH KNOWS", "THE TRUTH"], titleUntil: pre("seen"), hit: [w("ten", 9), w("loser", 7)], part: [pre("seen"), pre("please")], label: "PART 2",
  pages: [[0, Hook], [pre("seen"), Seen], [pre("runs"), Runs], [pre("please"), Please], [pre("ten"), Ten], [pre("lost"), Lost], [pre("hug"), Hug], [pre("call"), Call], [pre("loser"), Loser], [pre("money"), Money], [pre("vote"), Vote]] });
export const Film: React.FC = () => <BigFaces.Provider value={true}><Page /></BigFaces.Provider>;
