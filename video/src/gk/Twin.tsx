// "My Twin Stole My Crush With My Own Face", Part 1, comic page. Two brothers with one face: BLUE is you, RED is your twin. Nothing else has colour.
import React from "react";
import tl from "../../public/twinkd/timeline.json";
import lips from "../../public/twinkd/lips.json";
import { INK, Plane, lerp, easeOut } from "../hq/core";
import { Hallway, PromDoor } from "../lt/sets";
import * as FX from "../hq/fx";
import { AbsoluteFill } from "remotion";
import { C, Focus, P, S } from "../kd/Film";
import { BLACK, DIM, PARTY, Panel, Phone, Shot, Small, T, Tag, Who, film, svg, timing } from "./page";

const { L, s, e, f, w, pre, say } = timing(tl, lips as never), BLUE = "#2F6BFF", RED = "#F0202E";
export const duration = e("vote") + 0.55;
type A = Partial<React.ComponentProps<typeof Who>> & { t: number; x: number };
const Reed: React.FC<A> = (p) => <Who who="REED" ink="kBlue" pose="slump" emo="sad" {...p} />, Jace: React.FC<A> = (p) => <Who who="JACE" ink="kRed" pose="handsOnHips" emo="smug" {...p} />, Zoe: React.FC<A> = (p) => <Who who="ZOE" pose="handsClasped" emo="love" {...p} />;
const hall = (t: number) => <Hallway t={t} banner="DANCE · FRIDAY" />, prom = (t: number) => <PromDoor t={t} />;
// the lift: steel walls, a door seam, the floor number; it drops a few cm when it stops
const Lift: React.FC<{ t: number; stop?: number }> = ({ t, stop = 1e9 }) => <Plane d={0.8}><g stroke={INK} strokeWidth={8}>
  <rect x={-500} y={-400} width={2100} height={2900} fill="#8A8A98" /><path d="M120 300H960V1600H120Z" fill="#C6C6D0" /><path d="M540 300V1600" strokeWidth={12} />{[200, 290, 380, 700, 790, 880].map((x) => <path key={x} d={`M${x} 330V1570`} stroke="#A2A2B0" strokeWidth={10} />)}
  <path d="M120 300L-300 -100M960 300L1380 -100M120 1600L-300 2100M960 1600L1380 2100" /><path d="M-300 2100L120 1600H960L1380 2100V2500H-300Z" fill="#6A6A78" />
  <rect x={400} y={150} width={280} height={120} rx={16} fill="#17171F" /><T x={540} y={246} s={96} c="#FFF">{t < stop ? "7" : "--"}</T>
  {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={1040 + (i % 2) * 64} cy={820 + Math.floor(i / 2) * 78} r={24} fill="#F2F2F6" />)}<path d="M-300 1130H120M960 1130H1380" stroke="#F2F2F6" strokeWidth={26} /></g></Plane>;
const HandsDark: React.FC<{ t: number }> = ({ t }) => { const q = Math.sin(t * 2.2) * 6; return svg(<g stroke={INK} strokeWidth={14} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-300} width={1700} height={2600} fill="#0D0D14" stroke="none" /><circle cx={540} cy={960} r={560} fill="#24242F" stroke="none" /><circle cx={540} cy={960} r={400} fill="#33333F" stroke="none" />
  <g transform={`translate(0 ${q})`}><path d="M-300 1180L250 960L330 1130L-240 1440Z" fill={BLUE} /><path d="M250 960L330 1130M214 976L296 1148" stroke="#1A3FA8" /><path d="M1380 1180L830 950L750 1120L1320 1440Z" fill="#B9B9C6" /><path d="M830 950L750 1120" />
    <path d="M740 1106Q640 1130 560 1090Q500 1060 470 1010Q480 960 540 960Q640 900 720 910L812 968Z" fill="#F4F4F8" />
    <path d="M296 976Q400 880 500 890Q600 900 640 950Q660 990 620 1000Q560 1000 520 976Q600 1010 640 1040Q650 1080 606 1080Q560 1070 520 1046Q580 1080 600 1110Q596 1146 554 1140Q500 1126 470 1100Q520 1130 520 1156Q500 1184 462 1170Q400 1150 340 1116Z" fill="#B4B4C0" /><path d="M520 976Q490 966 470 970M520 1046Q486 1030 464 1032M470 1100Q450 1088 436 1090" strokeWidth={9} fill="none" /></g></g>); };
const Badge: React.FC<{ t: number; at: number; x: number; y: number; c: string }> = ({ t, at, x, y, c }) => <Tag t={t} at={at} x={x} y={y} text="REED" bg={c} size={72} />;
const tag2 = (t: number, at: number, x: number, y: number, you: boolean, r = -3) => <Tag t={t} at={at} x={x} y={y} text={you ? "YOU" : "YOUR TWIN"} bg={you ? BLUE : RED} size={48} r={r} />;

const Hook: React.FC<P> = ({ t }) => { const c = w("face", 3) - 0.05; return <>
  <Panel t={t} at={0} x={34} y={330} w={1012} h={840} r={-1} full={c} color over={<S><Focus t={t} x={490} y={860} r={780} /></S>}><Shot t={t} a={-1} from={C(540, 800, 1.3, -3)} to={C(540, lerp(800, 720, easeOut(t, c - 0.04, c + 0.22)), 1.45, 1)} set={hall(t)}><Reed t={t} x={800} face={-0.4} emo="scared" /><Jace t={t} x={320} face={0.4} pose="pointAt" emo={[[0, "furious"], [c, "smug"]]} {...say(t, "JACE")} /></Shot></Panel>
  <Panel t={t} at={c} x={34} y={1200} w={1012} h={540} r={1} from={[1, 0]} color><Shot t={t} a={c} from={C(540, 770, 1.3)} to={C(540, 760, 1.42)} set={hall(t)}><Reed t={t} x={540} emo="worried" /></Shot></Panel>
  {tag2(t, 0, 640, t < c ? 1270 : 1050, true)}{tag2(t, 0.05, 70, t < c ? 1270 : 1050, false)}</>; };
const Open: React.FC<P> = ({ t, a }) => { const c = w("open", 6) - 0.08; return <>
  <Panel t={t} at={a} x={34} y={330} w={1012} h={860} r={1} full={c} color><Shot t={t} a={a} from={C(540, 820, 1.35)} to={C(540, 780, 1.5)} set={hall(t)}><Jace t={t} x={350} face={0.3} pose="armAround" /><Zoe t={t} x={640} face={-0.35} pose="handOnChest" /></Shot></Panel>
  <Panel t={t} at={c} x={34} y={1220} w={1012} h={520} r={-1} from={[-1, 0]} color><Shot t={t} a={c} from={C(540, 770, 1.3)} to={C(540, 760, 1.42)} set={hall(t)}><Reed t={t} x={540} emo="cry" tears /></Shot></Panel>
  <Tag t={t} at={a + 0.25} x={690} y={1080} text="YOUR CRUSH" bg="#FFF" c={INK} size={46} r={3} /></>; };
const STOP = w("lift", 2);
const LiftP: React.FC<P> = ({ t, a }) => { const c = w("lift", 3) - 0.08, sh = t > STOP ? Math.sin(t * 70) * 24 * Math.exp(-(t - STOP) * 5) : 0; return <>
  <Panel t={t} at={a} x={34} y={330} w={1012} h={560} r={-1} full={c} color><AbsoluteFill style={{ transform: `translateY(${sh}px)` }}><Shot t={t} a={a} from={C(540, 900, 1.05)} to={C(540, 880, 1.15)} set={<Lift t={t} stop={STOP} />} look={t > STOP ? DIM : undefined}><Reed t={t} x={290} face={-0.2} pose="handsPockets" emo={[[0, "neutral"], [STOP, "scared"]]} /><Zoe t={t} x={800} face={0.2} pose="holdPhone" emo={[[0, "neutral"], [STOP, "shocked"]]} /></Shot></AbsoluteFill></Panel>
  <Panel t={t} at={c} x={34} y={920} w={1012} h={820} r={1} color><Shot t={t} a={c} from={C(550, 860, 1.25)} to={C(550, 830, 1.4)} set={<Lift t={t} stop={0} />} look={BLACK}><Reed t={t} x={350} face={0.35} pose="stand" emo="worried" dark={0.5} /><Zoe t={t} x={730} face={-0.35} pose="handsClasped" emo="scared" dark={0.5} /></Shot></Panel>
  <Tag t={t} at={c + 0.1} x={70} y={1610} text="4 HOURS" bg="#FFF" c={INK} size={50} /></>; };
const HandP: React.FC<P> = ({ t, a }) => { const c = w("hand", 6) - 0.1; return <>
  <Panel t={t} at={a} x={34} y={330} w={1012} h={800} r={1} full={c} color><Shot t={t} a={a} from={C(540, 800, 1.6)} to={C(540, 770, 1.9)} set={<Lift t={t} stop={0} />} look={BLACK}><Zoe t={t} x={540} face={-0.2} pose="handOnChest" emo={[[0, "sad"], [c, "worried"]]} tears dark={0.62} {...say(t, "ZOE")} /></Shot></Panel>
  <Panel t={t} at={c} x={34} y={1160} w={1012} h={580} r={-1} from={[0, 1]} color><HandsDark t={t} /></Panel></>; };
const Name: React.FC<P> = ({ t, a }) => { const c = w("name", 5) - 0.08, d = w("name", 10) - 0.05; return <>
  <Panel t={t} at={a} x={34} y={330} w={1012} h={600} r={-1} full={c} color><Shot t={t} a={a} from={C(540, 830, 1.5)} to={C(540, 810, 1.7)} set={hall(t)}><Zoe t={t} x={540} pose="handOnChest" emo="worried" turn={Math.sin((t - a) * 2.6) * 0.7} /></Shot></Panel>
  <Panel t={t} at={c} x={34} y={960} w={490} h={780} r={1} from={[-1, 0]} color><Shot t={t} a={c} from={C(540, 800, 1.45)} to={C(540, 790, 1.6)} set={hall(t)}><Reed t={t} x={540} pose="stand" emo="neutral" /></Shot></Panel>
  <Panel t={t} at={c + 0.15} x={556} y={960} w={490} h={780} r={-1} from={[1, 0]} color><Shot t={t} a={c} from={C(540, 800, 1.45)} to={C(540, 790, 1.6)} set={hall(t)}><Jace t={t} x={540} pose="stand" emo="neutral" /></Shot></Panel>
  <Badge t={t} at={d} x={150} y={1590} c={BLUE} /><Badge t={t} at={d + 0.12} x={680} y={1590} c={RED} /></>; };
const Was: React.FC<P> = ({ t, a }) => { const c = w("was", 4) - 0.05; return <>
  <Panel t={t} at={a} x={34} y={330} w={1012} h={860} r={1} full={c} color over={<S><Focus t={t} x={490} y={760} r={820} /></S>}><Shot t={t} a={a} from={C(540, 810, 1.6, -2)} to={C(540, 780, 1.85, 1)} set={hall(t)}><Zoe t={t} x={540} face={0.25} pose="handsClasped" emo={[[0, "happy"], [c, "love"]]} {...say(t, "ZOE")} /></Shot></Panel>
  <Panel t={t} at={c} x={34} y={1220} w={1012} h={520} r={-1} from={[1, 0]} color><Shot t={t} a={c} from={C(540, 770, 1.3)} to={C(540, 760, 1.42)} set={hall(t)}><Jace t={t} x={540} face={-0.25} emo={[[0, "neutral"], [c + 0.5, "smug"]]} pose="crossArms" /></Shot></Panel></>; };
const LIAR = w("me", 4) + 0.1;
const Me: React.FC<P> = ({ t, a }) => { const c = w("me", 4) + 0.05; return <>
  <Panel t={t} at={a} x={34} y={330} w={1012} h={860} r={-1} full={c} color><Shot t={t} a={a} from={C(540, 800, 1.6, 2)} to={C(540, 770, 1.95)} set={hall(t)}><Jace t={t} x={540} face={-0.2} pose="handOnChest" {...say(t, "JACE")} /></Shot></Panel>
  <Panel t={t} at={c} x={34} y={1220} w={1012} h={520} r={1} from={[-1, 0]} color><Shot t={t} a={c} from={C(530, 740, 1.2)} to={C(530, 730, 1.3)} set={hall(t)}><Zoe t={t} x={760} face={-0.35} pose="handOnChest" emo="love" /><Reed t={t} x={300} face={0.35} pose="stand" emo="shocked" /></Shot></Panel>
  <Small t={t} at={LIAR} text="LIAR" c="#FF3048" x={270} y={510} /></>; };
const Truth: React.FC<P> = ({ t, a }) => { const c = a + 0.12; return <>
  <Panel t={t} at={a} x={34} y={330} w={620} h={1410} r={-1} from={[-1, 0]} full={c} color><Shot t={t} a={a} from={C(540, 850, 1.5)} to={C(540, 830, 1.65)} set={hall(t)}><Reed t={t} x={540} face={0.3} pose="fists" emo="angry" {...say(t, "YOU")} /></Shot></Panel>
  <Panel t={t} at={c} x={684} y={330} w={362} h={1410} r={1} from={[1, 0]} color><Shot t={t} a={a} from={C(540, 780, 2)} to={C(540, 770, 2.2)} set={hall(t)}><Jace t={t} x={540} pose="crossArms" /></Shot></Panel></>; };
const Mom: React.FC<P> = ({ t, a }) => { const c = w("mom", 6) - 0.05; return <>
  <Panel t={t} at={a} x={34} y={330} w={1012} h={840} r={1} full={c} color><Shot t={t} a={a} from={C(540, 790, 1.55, -2)} to={C(540, 760, 2, 1)} set={hall(t)}><Jace t={t} x={540} face={-0.2} pose={[[0, "shrug"], [c, "thumbToSelf"]]} emo={[[0, "smug"], [e("mom") - 0.1, "laugh"]]} {...say(t, "JACE")} /></Shot></Panel>
  <Panel t={t} at={c} x={34} y={1200} w={1012} h={540} r={-1} from={[-1, 0]} color><Shot t={t} a={c} from={C(540, 770, 1.3)} to={C(540, 755, 1.5)} set={hall(t)}><Reed t={t} x={540} emo={[[0, "sad"], [w("mom", 9), "cry"]]} tears={t > w("mom", 9)} /></Shot></Panel></>; };
const Bet: React.FC<P> = ({ t, a }) => { const c = w("bet", 6) - 0.05, m = w("bet", 4); return <>
  <Panel t={t} at={a} x={34} y={330} w={1012} h={840} r={-1} full={c} color><Phone t={t} z={0.94} bg="#F4F4F8">
    <path d="M-350 -602A58 58 0 0 1 -292 -660H292A58 58 0 0 1 350 -602V-500H-350Z" fill={INK} /><T x={0} y={-550} s={72} c="#FFF">THE BET</T>
    <rect x={-310} y={-440} width={430} height={150} rx={40} fill="#DADAE2" /><T x={-95} y={-342} s={62} w={800}>no way, bro</T>
    <g opacity={easeOut(t, m - 0.3, m - 0.1)} transform={`translate(0 ${60 * (1 - easeOut(t, m - 0.3, m))})`}><rect x={-250} y={-230} width={560} height={430} rx={50} fill={RED} /><T x={30} y={-70} s={140} c="#FFF">$5,000</T><T x={30} y={30} s={66} c="#FFF" w={800}>she falls for me</T><T x={30} y={120} s={66} c="#FFF" w={800}>by Friday</T></g></Phone></Panel>
  <Panel t={t} at={c} x={34} y={1200} w={1012} h={540} r={1} from={[1, 0]} color><Shot t={t} a={c} from={C(540, 740, 1.2)} to={C(540, 730, 1.3)} set={hall(t)}><Jace t={t} x={330} face={0.3} pose="handsOnHips" /><Zoe t={t} x={740} face={-0.3} /></Shot></Panel></>; };
const Dance: React.FC<P> = ({ t, a }) => { const c = w("dance", 4) - 0.08, d = w("dance", 6) - 0.05; return <>
  {t < c + 0.4 && <Panel t={t} at={a} x={34} y={330} w={1012} h={1410} r={-0.6} color><Shot t={t} a={a} from={C(540, 900, 1.05)} to={C(540, 880, 1.15)} set={prom(t)} look={PARTY}><Reed t={t} x={540} outfit="prom" pose="stand" emo="determined" /></Shot></Panel>}
  <Panel t={t} at={c} x={34} y={330} w={490} h={1410} r={-1} from={[-1, 0]} color><Shot t={t} a={c} from={C(540, 900, 1.15)} to={C(540, lerp(870, 980, easeOut(t, d - 0.1, d + 0.4)), 1.3)} set={prom(t)} look={PARTY}><Reed t={t} x={540} outfit="prom" face={0.35} pose="stand" emo="angry" /></Shot></Panel>
  <Panel t={t} at={c + 0.12} x={556} y={330} w={490} h={1410} r={1} from={[1, 0]} color><Shot t={t} a={c} from={C(540, 900, 1.15)} to={C(540, lerp(870, 980, easeOut(t, d - 0.1, d + 0.4)), 1.3)} set={prom(t)} look={PARTY}><Jace t={t} x={540} outfit="prom" face={-0.35} pose="stand" emo="smug" /></Shot></Panel></>; };
const Two: React.FC<P> = ({ t, a }) => { const c = w("two", 3); return <>
  <Panel t={t} at={a} x={34} y={330} w={1012} h={800} r={1} full={c} color over={<S><Focus t={t} x={490} y={760} r={820} /></S>}><Shot t={t} a={a} from={C(540, 810, 1.6)} to={C(540, 780, 2)} set={prom(t)} look={PARTY}><Zoe t={t} x={540} outfit="prom" pose="handOnChest" emo="shocked" turn={Math.sin((t - a) * 4) * 0.6} {...say(t, "ZOE")} /></Shot></Panel>
  <Panel t={t} at={c} x={34} y={1160} w={1012} h={580} r={-1} from={[0, 1]} color><Shot t={t} a={c} from={C(540, 720, 1.2)} to={C(540, 710, 1.3)} set={prom(t)} look={PARTY}><Reed t={t} x={310} outfit="prom" face={0.4} pose="fists" emo="angry" /><Jace t={t} x={770} outfit="prom" face={-0.4} pose="fists" emo="shocked" /></Shot></Panel></>; };
const Vote: React.FC<P> = ({ t, a }) => { const b = w("vote", 7); return <>
  <Panel t={t} at={a} x={34} y={330} w={490} h={850} r={-1} from={[-1, 0]} color><Shot t={t} a={a} from={C(540, 640, 1.35)} to={C(540, 630, 1.45)} set={prom(t)} look={PARTY}><Zoe t={t} x={540} outfit="prom" pose="wipeTears" emo="cry" tears /></Shot></Panel>
  <Panel t={t} at={a + 0.12} x={556} y={330} w={490} h={850} r={1} from={[1, 0]} color><AbsoluteFill style={{ transform: "translateY(190px) scale(0.72)" }}><HandsDark t={t} /></AbsoluteFill></Panel>
  <Panel t={t} at={a + 0.22} x={34} y={1210} w={1012} h={530} r={-0.6} color><Shot t={t} a={a} from={C(540, 740, 1.1)} to={C(540, 735, 1.16)} set={prom(t)} look={t > b + 1.4 ? DIM : PARTY}><Zoe t={t} x={540} outfit="prom" pose="handOnChest" emo="worried" turn={t < b ? 0.5 : -0.5} /><Reed t={t} x={230} outfit="prom" face={0.4} pose="fists" emo="determined" /><Jace t={t} x={850} outfit="prom" face={-0.4} emo={[[0, "smug"], [a + 1, "scared"]]} pose="stand" /></Shot></Panel>
  <FX.VoteCards t={t} at={s("vote") + 0.1} a={["EXPOSE THE BET", "break her heart"]} b={["LIGHTS OFF", "take her hand"]} />
  <AbsoluteFill style={{ top: -215 }}><FX.FollowPill t={t} at={f("vote", 0.62)} text="Follow for Part 2" /></AbsoluteFill></>; };

const N = [w("lift", 3) - 0.08, pre("name")];
export const Film = film({ ep: "twinkd", L, duration, accent: "#FF4B60", title: ["SAME FACE", "HE STOLE MY CRUSH"], titleUntil: pre("open") - 0.4, hit: [LIAR, STOP], part: [pre("open"), pre("lift")],
  night: (t) => (t > N[0] && t < N[1] ? 1 : 0),
  pages: [[0, Hook], [pre("open"), Open], [pre("lift"), LiftP], [pre("hand"), HandP], [pre("name"), Name], [pre("was"), Was], [pre("me"), Me], [pre("truth"), Truth], [pre("mom"), Mom], [pre("bet"), Bet], [pre("dance"), Dance], [pre("two"), Two], [pre("vote"), Vote]] });
