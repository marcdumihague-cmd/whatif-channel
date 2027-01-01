// "I Secretly Gave My Crush's Dad My Kidney", Part 2: same comic page as Part 1 (black and white, red the only colour).
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import tlIG from "../../public/kidney2/timeline.json";
import lipsIG from "../../public/kidney2/lips.json";
import tlYT from "../../public/kidney2yt/timeline.json";
import lipsYT from "../../public/kidney2yt/lips.json";
import { Stage, Plane, DAY, INK, clamp, ease, easeOut, lerp, lipAt } from "../hq/core";
import { Actor } from "../hq/body";
import { Ward, Corridor, FlatlineInsert, WARD_LIGHT, BED_X, BED_HIP_Y } from "../hq/hospital";
import * as FX from "../hq/fx";
import { Bean } from "./Film3";
import { Belly, C, Focus, Lot, P, Panel, RED, S, STAIN, Tag, Truck, drift, tall } from "./Film";

const YT = !!(globalThis as any).KD_YT, tl = YT ? tlYT : tlIG, lips = YT ? lipsYT : lipsIG; // YT = the TikTok/YouTube cut (kd/yt.ts): no "You said both"
type Line = { id: string; scene: string; who: string; text: string; start: number; end: number; at?: number[] };
const L = tl.lines as Line[];
const li = (id: string) => { const l = L.find((x) => x.id === id); if (!l) throw new Error(`no line "${id}"`); return l; };
const s = (id: string) => li(id).start, e = (id: string) => li(id).end, f = (id: string, k: number) => lerp(s(id), e(id), k);
const w = (id: string, i: number) => li(id).at?.[i] ?? f(id, i / li(id).text.split(" ").length); // the moment word i is said
const pre = (id: string) => { const i = L.indexOf(li(id)); return i ? (L[i - 1].end + L[i].start) / 2 : 0; };
const say = (t: number, who: string) => L.some((l) => l.who === who && t >= l.start && t <= l.end) ? { talk: true, lip: lipAt(lips, Math.round(t * 30)) } : { talk: false };
export const duration = e("vote") + 0.55;

const me = { who: "ME" as const, light: DAY }, sick = { who: "ME" as const, light: WARD_LIGHT, outfit: "gown" as const }, hale = { who: "HALE" as const, light: DAY, outfit: "home" as const }, brett = { who: "BRETT" as const, light: DAY }, ivy = { who: "IVY" as const, light: DAY };
const Yard: React.FC<{ t: number; cam: Parameters<typeof Stage>[0]["cam"]; sign?: boolean; children: React.ReactNode }> = ({ t, cam, sign, children }) => <Stage cam={cam}><Lot t={t} sign={sign}><Plane>{children}</Plane></Lot></Stage>;
const InBed: React.FC<{ t: number; emo: any; talk?: object; tears?: boolean }> = ({ t, emo, tears }) => <Actor {...sick} inBed t={t} x={BED_X} y={BED_HIP_Y} pose="bed" emo={emo} face={0.25} tears={tears} />;
const Bleed: React.FC<{ t: number; x: number; y: number; k: number }> = ({ x, y, k }) => <g transform={`translate(${x} ${y}) scale(${k})`}><path d={STAIN} transform="scale(1.16)" fill="#8C0014" /><path d={STAIN} fill={RED} /></g>;
const GREY = { filter: "grayscale(1) contrast(1.5) brightness(1.15)" };

const Stake: React.FC<P> = ({ t }) => { const c = w("stake", 7), h = w("stake", 4) - 0.06; return <>
  <Panel t={t} at={0} x={34} y={330} w={1012} h={YT ? 700 : 820} r={-1} full={c} color><Yard t={t} sign={!YT} cam={drift(t, 0, C(540, 900, 1.35, -2), C(540, lerp(870, YT ? 830 : 800, easeOut(t, c - 0.1, c + 0.25)), YT ? 1.35 : 1.45, 1))}><g style={GREY}><Actor {...me} t={t} x={560} pose="slump" emo={[[0, "worried"], [1.2, "cry"]]} tears /></g><Bleed t={t} x={520} y={1050} k={0.7 + 0.4 * easeOut(t, 0, 2)} /></Yard></Panel>
  <Panel t={t} at={c} x={34} y={YT ? 1060 : 1180} w={1012} h={YT ? 680 : 560} r={1} from={[1, 0]}><Yard t={t} sign={!YT} cam={YT ? drift(t, c, C(540, 716, 1.24), C(540, 716, 1.3)) : drift(t, c, C(540, 640, 1.6), C(540, 620, 1.8))}><Actor {...hale} t={t} x={300} pose="reachOut" emo="happy" face={0.4} /><Actor {...brett} t={t} x={700} pose="thumbToSelf" emo="smug" face={-0.3} /></Yard></Panel>
  {YT && t >= h && t < c && <Panel t={t} at={h} x={34} y={330} w={1012} h={1410} r={1} from={[1, 0]} color><Yard t={t} sign={false} cam={drift(t, h, C(540, 890, 1.35, 2), C(540, 880, 1.6))}><g style={GREY}><Actor {...hale} t={t} x={540} pose="stand" emo="happy" /></g><Bean t={t} x={502} y={1010} s={1.05} /></Yard></Panel>}
  {!(YT && t >= h && t < c) && <Tag t={t} at={0} x={70} y={YT ? 890 : 1000} text="YOU" bg="#FFF" c={INK} />}{YT && t < c && <Tag t={t} at={h + 0.1} x={70} y={1000} text="HER DAD" bg="#FFF" c={INK} />}<Tag t={t} at={c + 0.15} x={640} y={1640} text="THE LIAR" bg={RED} /></>; };
const Both: React.FC<P> = ({ t, a }) => <>
  <Panel t={t} at={a} x={34} y={330} w={490} h={1410} r={-1} from={[-1, 0]} color><Belly t={t} scar z={0.74} dy={60} /></Panel>
  <Panel t={t} at={a + 0.12} x={556} y={330} w={490} h={1410} r={1} from={[1, 0]} color><Belly t={t} varsity z={0.74} dy={60} /></Panel>
  <Tag t={t} at={a + 0.1} x={70} y={1500} text="A" bg={INK} size={80} /><Tag t={t} at={a + 0.25} x={880} y={1500} text="B" bg={RED} size={80} r={3} />
  <AbsoluteFill style={{ transform: "translate(230px, 60px) scale(0.42)", transformOrigin: "50% 420px" }}><FX.Slam t={t} at={w("rip", 2) - 0.05} until={1e6} text="BOTH" c={RED} y={420} /></AbsoluteFill></>;
const Rip: React.FC<P> = ({ t, a }) => { const c = w("rip", YT ? 3 : 6); return <>
  <Panel t={t} at={a} x={34} y={330} w={1012} h={560} r={1} full={c}><Yard t={t} cam={drift(t, a, C(560, 760, 1.25, 2), C(570, 740, 1.45, -1))}><Actor {...brett} t={t} x={800} pose="handsOnHips" emo={[[0, "smug"], [a + 0.45, "shocked"]]} face={-0.35} /><Actor {...me} t={t} x={330} pose={[[0, "fists"], [a + 0.3, "reachOut"]]} emo="determined" face={0.4} /></Yard></Panel>
  <Panel t={t} at={c} x={34} y={920} w={1012} h={820} r={-1} from={[0, 1]} color tone={0.1}><Belly t={t} varsity dy={-60} peel={easeOut(t, c + 0.15, c + 0.6) * 1.25} /></Panel>
  </>; };
const Heal: React.FC<P> = ({ t, a }) => { const c = f("heal", 0.55); return <>
  <Panel t={t} at={a} x={34} y={330} w={1012} h={YT ? 700 : 880} r={-1} full={c} over={<S><Focus t={t} x={490} y={760} r={820} /></S>}><Yard t={t} cam={drift(t, a, C(540, 640, 1.8, -2), C(540, 620, 2.1, 2))}><Actor {...brett} t={t} x={540} pose="handOnChest" emo="scared" {...say(t, "BRETT")} /></Yard></Panel>
  <Panel t={t} at={c} x={34} y={YT ? 1060 : 1240} w={1012} h={YT ? 680 : 500} r={1} from={[1, 0]}><Yard t={t} sign={!YT} cam={YT ? drift(t, c, C(540, 765, 1.35), C(540, 765, 1.42)) : drift(t, c, C(540, 680, 1.75), C(540, 670, 1.9))}><Actor {...ivy} t={t} x={740} pose="crossArms" emo="angry" face={-0.3} /><Actor {...hale} t={t} x={340} pose="stand" emo="angry" face={0.3} /></Yard></Panel></>; };
const Lift: React.FC<P> = ({ t, a }) => <>
  <Panel t={t} at={a} x={34} y={330} w={1012} h={1410} tone={0.1} color over={<S><Focus t={t} x={400} y={830} r={560} c={RED} /></S>}><div style={{ position: "absolute", inset: 0, transform: `scale(${1.15 + ease(t, a, a + 2) * 0.2})` }}><Belly t={t} scar /></div></Panel>
  </>;
const You: React.FC<P> = ({ t, a }) => { const c = w("you", 4); return <>
  <Panel t={t} at={a} x={34} y={330} w={1012} h={860} r={-1} full={c}><Yard t={t} cam={drift(t, a, C(540, 640, 1.7), C(540, 610, 2.2, 1))}><Actor {...hale} t={t} x={540} pose="stand" emo={[[0, "shocked"], [c, "worried"]]} {...say(t, "DAD")} /></Yard></Panel>
  <Panel t={t} at={c} x={34} y={1220} w={1012} h={520} r={1} from={[-1, 0]}><Yard t={t} cam={drift(t, c, C(540, 800, 1.7), C(540, 780, 1.95))}><Actor {...me} t={t} x={540} pose="slump" emo="worried" /></Yard></Panel></>; };
const Ivy: React.FC<P> = ({ t, a }) => { const c = w("ivy", 5); return <>
  <Panel t={t} at={a} x={34} y={330} w={1012} h={820} r={1} full={c}><Yard t={t} cam={drift(t, a, C(540, 740, 1.8), C(540, 720, 2.2, -1))}><Actor {...ivy} t={t} x={540} pose="handOnChest" emo={[[0, "shocked"], [c - 0.3, "cry"]]} tears {...say(t, "IVY")} /></Yard></Panel>
  <Panel t={t} at={c} x={34} y={1180} w={1012} h={560} r={-1} from={[1, 0]}><Yard t={t} cam={drift(t, c, C(550, 865, 1.3), C(550, 860, 1.4))}><Actor {...me} t={t} x={350} pose="slump" emo="worried" face={0.35} /><Actor {...ivy} t={t} x={730} pose="reachOut" emo="cry" tears face={-0.4} {...say(t, "IVY")} /></Yard></Panel></>; };
const Keys: React.FC<P> = ({ t, a }) => { const c = w("keys", 1), d = w("keys", 5); return <>
  <Panel t={t} at={a} x={34} y={330} w={1012} h={820} r={-1} full={c + 0.7} over={<S><Focus t={t} x={490} y={760} r={820} /></S>}><Yard t={t} cam={drift(t, a, C(470, 830, 1.35, -3), C(480, 800, 1.65, 1))}><Actor {...hale} t={t} x={400} pose="pointAt" emo="furious" face={0.4} {...say(t, "DAD")} /></Yard></Panel>
  <Panel t={t} at={c + 0.7} x={34} y={1180} w={1012} h={560} r={1} from={[1, 0]} color><Stage cam={drift(t, c, C(540, 915, 0.93), C(540, 908, 0.96))}><Lot t={t}><Plane><Truck x={YT ? 330 - 1500 * ease(t, d - 0.15, d + 0.95) : 330} y={1180} s={0.62} /><g style={GREY}><Actor {...brett} t={t} x={850} pose={YT ? [[0, "slump"], [d, "reachOut"]] : "slump"} emo="scared" face={-0.3} /></g></Plane></Lot></Stage></Panel>
  <Tag t={t} at={d - 0.5} x={70} y={1650} text="- $500,000" bg={RED} size={46} /></>; };
const Fall: React.FC<P> = ({ t, a }) => { const c = w("fall", 2) - 0.1, d = w("fall", 5); const k = ease(t, d - 0.1, d + 0.5); if (YT && t >= d + 0.1) return <Down t={t} a={a} b={0} d={d + 0.1} />; return <>
  <Panel t={t} at={a} x={34} y={330} w={1012} h={560} r={1} full={c}><Yard t={t} cam={drift(t, a, C(550, 760, 1.4), C(550, 750, 1.5))}><Actor {...ivy} t={t} x={740} pose="cheer" emo="happy" face={-0.3} /><Actor {...me} t={t} x={360} pose="fists" emo="happy" face={0.35} /></Yard></Panel>
  <Panel t={t} at={c} x={34} y={920} w={1012} h={820} r={-1.4} from={[0, 1]} color><Yard t={t} cam={drift(t, c, C(540, 980, 1.25, 4), C(540, 1040, 1.4, -7))}><g transform={`rotate(${k * 24} 540 1500) translate(${-k * 230} ${k * 60})`}><g style={GREY}><Actor {...me} t={t} x={540} pose={{ lean: 16, crouch: 60 + 60 * k, sh: 14, head: 14, feet: [-120, 96], R: { x: 30, y: 300, h: 100, s: "chest" } } as any} emo={[[0, "worried"], [d, "scared"]]} face={0.2} /></g></g></Yard></Panel></>; };
// from the ground: the two of them bend over you, and the picture goes dark
const Down: React.FC<P & { d: number }> = ({ t, d }) => <Panel t={t} at={d} x={34} y={330} w={1012} h={1410} r={-1}><Stage cam={drift(t, d, C(540, 960, 1.05, -5), C(540, 960, 1.2, 6))}><Plane><rect x={-900} y={-900} width={3000} height={3800} fill="#EDEDF2" /><g transform="translate(150 380) scale(1.6)"><path d="M0 90Q-70 80 -50 26Q-30 -20 24 -4Q50 -70 122 -46Q180 -40 184 14Q250 10 244 60Q236 96 180 92Z" fill="#FFF" stroke={INK} strokeWidth={6} /></g>
  <g transform="rotate(9 40 1950)"><Actor {...ivy} t={t} x={40} y={1950} s={1.35} pose="reachOut" emo="shocked" face={0.3} /></g><g transform="rotate(-7 960 1950)"><Actor {...hale} t={t} x={960} y={1950} s={1.35} pose="stand" emo="shocked" face={-0.3} /></g></Plane></Stage><AbsoluteFill style={{ background: "#000", opacity: 0.9 * ease(t, e("fall") - 0.15, e("fall") + 0.15) }} /></Panel>;
const Doc: React.FC<P> = ({ t, a }) => { const c = f("doc", 0.5); return <>
  <Panel t={t} at={a} x={34} y={330} w={1012} h={820} r={-1} full={c}><Stage cam={drift(t, a, C(600, 700, 1.6, 1), C(600, 680, 1.8))}><Ward t={t} showBed={false} behind={<Actor who="DOCTOR" t={t} x={600} pose="holdPhone" emo="worried" face={-0.2} light={WARD_LIGHT} {...say(t, "DOCTOR")} />} /></Stage></Panel>
  <Panel t={t} at={c} x={34} y={1180} w={lerp(1012, 490, easeOut(t, c + 0.6, c + 0.85))} h={560} r={1} from={[-1, 0]}><Stage cam={drift(t, c, C(430, 890, 1.6), C(430, 885, 1.75))}><Ward t={t} patient={<InBed t={t} emo="scared" />} /></Stage></Panel>
  <Panel t={t} at={c + 0.64} x={556} y={1180} w={490} h={560} r={-1} from={[1, 0]}><Stage cam={drift(t, c, C(540, 850, 1.75), C(540, 845, 1.9))}><Corridor t={t}><Actor {...ivy} t={t} x={540} pose="wipeTears" emo="cry" tears /></Corridor></Stage></Panel>
  <Tag t={t} at={w("doc", 10)} x={70} y={1080} text="UNTIL MIDNIGHT" bg={RED} size={44} /></>; };
// everybody in the city: crossed out one after the other until one head is left
const HEAD = "M-52 60C-60 20 -44 0 -22 -6C-46 -20 -52 -44 -46 -66C-40 -96 -20 -108 0 -108C24 -108 44 -94 46 -66C52 -44 46 -20 22 -6C44 0 60 20 52 60Z", QUIFF = "M-50 -62C-60 -100 -34 -120 -6 -118C20 -146 62 -128 58 -104C62 -90 54 -72 48 -62C30 -84 -20 -88 -50 -62Z";
const LONG = "M-48 -60C-52 -110 52 -112 48 -60C56 -20 62 10 54 34L30 30C40 -10 38 -40 30 -66C10 -76 -12 -76 -30 -66C-38 -40 -40 -10 -30 30L-54 34C-62 10 -56 -20 -48 -60Z";
const City: React.FC<{ t: number; a: number; hit: number }> = ({ t, a, hit }) => { const N = 48, him = 26, z = lerp(1.2, 3.1, ease(t, hit - 0.05, hit + 0.75)), px = 190 + (him % 6) * 140, py = 470 + Math.floor(him / 6) * 178;
  const q = ease(t, hit - 0.05, hit + 0.75);
  return <AbsoluteFill style={{ background: "#1B1B26" }}><S><g transform={`translate(540 960) scale(${z}) translate(${-lerp(540, px, q)} ${-lerp(1049, py - 40, q)})`}>
    {Array.from({ length: N }, (_, i) => { const x = 190 + (i % 6) * 140, y = 470 + Math.floor(i / 6) * 178, me_ = i === him, at = a + 0.12 + ((i * 29) % N) / N * (hit - a - 0.3), k = me_ ? 0 : clamp((t - at) / 0.1), on = me_ && t >= hit; return <g key={i} transform={`translate(${x} ${y})`}>
      <rect x={-62} y={-128} width={124} height={164} rx={8} fill={on ? RED : k >= 1 ? "#5A5A68" : "#F4F4F8"} stroke={INK} strokeWidth={6} /><g transform="translate(0 4) scale(0.92)"><path d={HEAD} transform="translate(0 -30)" fill={k >= 1 ? "#34343F" : "#7C7C8A"} />{(me_ || i % 3 !== 1) && <path d={me_ ? QUIFF : i % 3 ? LONG : "M-48 -66C-50 -118 50 -118 48 -66C30 -80 -30 -80 -48 -66Z"} transform="translate(0 -24)" fill={me_ ? (on ? "#FFF" : "#C9C9D2") : INK} stroke={INK} strokeWidth={me_ ? 6 : 0} />}</g>
      {k > 0 && <path d={`M-48 -112L${-48 + 96 * Math.min(1, k * 2)} ${-112 + 130 * Math.min(1, k * 2)}${k > 0.5 ? `M48 -112L${48 - 96 * (k * 2 - 1)} ${-112 + 130 * (k * 2 - 1)}` : ""}`} stroke={RED} strokeWidth={15} strokeLinecap="round" />}</g>; })}</g></S></AbsoluteFill>; };
const Match: React.FC<P> = ({ t, a }) => { const d = w("match", 8); return <>
  <Panel t={t} at={a} x={34} y={330} w={1012} h={tall(t, d - 0.1)} r={-0.8} color full={d - 0.1}>{YT ? <City t={t} a={a} hit={w("match", 6)} /> : <FlatlineInsert t={t} from={e("match") + 9} />}</Panel>
  {YT && <Tag t={t} at={w("match", 6) + 0.1} x={70} y={400} text="1 MATCH" bg={RED} size={84} />}
  <Panel t={t} at={d - 0.1} x={34} y={1080} w={1012} h={660} r={1} from={[1, 0]} over={<S><Focus t={t} x={490} y={620} r={800} /></S>}><Stage cam={drift(t, d, C(560, 720, 1.2), C(560, 640, 1.8, 2))}><Corridor t={t}><Actor {...brett} t={t} x={560} pose="handsOnHips" emo="smug" /></Corridor></Stage></Panel>
  </>; };
const Deal: React.FC<P> = ({ t, a }) => { const c = w("deal", 5), d = w("deal", 9); return <>
  <Panel t={t} at={a} x={34} y={330} w={1012} h={880} r={-1} full={c}><Stage cam={drift(t, a, C(600, 650, 1.6, 2), C(600, 620, 2.0))}><Ward t={t} showBed={false} behind={<Actor who="BRETT" t={t} x={600} pose={[[0, "crossArms"], [c, "thumbToSelf"]]} emo="smug" face={-0.2} light={WARD_LIGHT} {...say(t, "BRETT")} />} /></Stage></Panel>
  <Panel t={t} at={c} x={34} y={1240} w={lerp(1012, 490, easeOut(t, d - 0.04, d + 0.2))} h={500} r={1} from={[-1, 0]}><Stage cam={drift(t, c, C(430, 880, 1.7), C(430, 875, 1.85))}><Ward t={t} patient={<InBed t={t} emo={[[0, "scared"], [d, "angry"]]} />} /></Stage></Panel>
  <Panel t={t} at={d} x={556} y={1240} w={490} h={500} r={-1} from={[1, 0]} color={YT}>{YT ? <Stage cam={drift(t, d, C(540, 900, 0.78), C(540, 895, 0.84))}><Lot t={t} sign={false}><Plane><Truck x={530} y={990} s={0.5} /></Plane></Lot></Stage> : <Stage cam={drift(t, d, C(540, 850, 1.75), C(540, 845, 1.9))}><Corridor t={t}><Actor {...ivy} t={t} x={540} pose="handsClasped" emo="love" tears /></Corridor></Stage>}</Panel>
  {YT && <Tag t={t} at={d + 0.15} x={590} y={1270} text="$500,000" bg={RED} size={64} r={3} />}
  </>; };
const Vote: React.FC<P> = ({ t, a }) => { const b = f("vote", 0.42), A = w("vote", 2) - 0.05, B = w("vote", 6) - 0.05, Q = w("vote", 12) - 0.05; // the TikTok/YouTube cut shows what each choice costs while it is said
  const off = (side: 0 | 1) => { const k = side ? ease(t, a + 0.35, a + 0.6) * (1 - ease(t, B, B + 0.2)) : ease(t, B, B + 0.2) * (1 - ease(t, Q, Q + 0.2)); return YT && k > 0 ? <div style={{ position: "absolute", left: side ? 543 : 20, top: 30, width: 517, height: 1118, background: "#FFF", opacity: 0.62 * k }} /> : null; };
  return <>
  <Panel t={t} at={a} x={34} y={330} w={490} h={850} r={-1} from={[-1, 0]}><Stage cam={drift(t, a, C(560, 500, 1.35), C(560, 490, 1.45))}><Corridor t={t}><Actor {...brett} t={t} x={560} pose="slump" emo="scared" /></Corridor></Stage></Panel>
  <Panel t={t} at={a + 0.12} x={556} y={330} w={490} h={850} r={1} from={[1, 0]}><Stage cam={drift(t, a, C(540, 620, 1.35), C(540, 610, 1.45))}><Corridor t={t}><Actor {...ivy} t={t} x={540} pose="wipeTears" emo="cry" tears /></Corridor></Stage></Panel>
  <Panel t={t} at={a + 0.22} x={34} y={1210} w={1012} h={530} r={-0.6}><Stage cam={drift(t, a, C(430, 900, 1.35), C(430, 890, 1.5))}><Ward t={t} patient={<InBed t={t} emo={[[0, "determined"], [b, "cry"]]} tears={t > b} />} /></Stage></Panel>
  {YT && t >= A && t < B && <Panel t={t} at={A} x={34} y={1210} w={1012} h={530} r={0.6} from={[-1, 0]} color><AbsoluteFill style={{ transform: "translateY(-80px)" }}><FlatlineInsert t={t} from={w("vote", 3) + 0.1} /></AbsoluteFill></Panel>}
  {YT && t >= B && t < Q && <Panel t={t} at={B} x={34} y={1210} w={1012} h={530} r={-0.6} from={[1, 0]}><Stage cam={drift(t, B, C(550, 775, 1.2), C(550, 770, 1.3))}><Corridor t={t}><Actor {...ivy} t={t} x={740} y={1595} pose="handsClasped" emo="love" face={-0.4} /><Actor {...brett} t={t} x={370} pose="thumbToSelf" emo="smug" face={0.3} /></Corridor></Stage></Panel>}
  <FX.VoteCards t={t} at={s("vote") + 0.1} a={["EXPOSE HIM", "lose the kidney"]} b={["LIE TO IVY", "and live"]} />{off(0)}{off(1)}
  <AbsoluteFill style={{ top: -215 }}><FX.FollowPill t={t} at={f("vote", 0.62)} text="Follow for Part 3" /></AbsoluteFill></>; };

const RIP = YT ? pre("rip") : w("rip", 3) - 0.08; // "You said both" plays over the 2 options, then the rip starts
const LIST: [number, React.FC<P>][] = ([[0, Stake], ...([["heal", Heal], ["lift", Lift], ["you", You], ["ivy", Ivy], ["keys", Keys], ["fall", Fall], ["doc", Doc], ["match", Match], ["deal", Deal], ["vote", Vote]] as [string, React.FC<P>][]).map(([id, c]): [number, React.FC<P>] => [pre(id), c]), ...(YT ? [] : [[pre("rip"), Both]]), [RIP, Rip]] as [number, React.FC<P>][]).sort((x, y) => x[0] - y[0]);
export const Film: React.FC = () => {
  const t = useCurrentFrame() / 30; let k = 0; LIST.forEach(([a], i) => { if (t >= a) k = i; });
  const [a, Page] = LIST[k], b = k + 1 < LIST.length ? LIST[k + 1][0] : duration, slam = [YT ? -9 : w("rip", 2), a].reduce((q, x) => (t >= x && t < x + 0.35 ? q + Math.exp(-(t - x) * 12) * (x === a ? 6 : 24) : q), 0);
  return (
    <AbsoluteFill style={{ background: "#FFFFFF" }}>
      <Audio src={staticFile(YT ? "kidney2yt/mix.wav" : "kidney2/mix.wav")} />
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(circle, #D5D5DE 22%, transparent 26%)", backgroundSize: "22px 22px" }} />
      <AbsoluteFill style={{ transform: `translate(${Math.sin(t * 90) * slam}px, ${Math.cos(t * 77) * slam}px) scale(${1 + ease(t, a, b) * 0.025})` }}><Page t={t} a={a} b={b} /></AbsoluteFill>
      {t < pre("rip") - 0.05 && <AbsoluteFill style={{ transform: "scale(0.72)", transformOrigin: "50% 200px" }}><FX.HookTitle t={t} l1="I GAVE HIM MY KIDNEY" l2="HE STOLE THE CREDIT" until={w("stake", 7) - (YT ? 0.42 : 0.1)} y={300} c="#FF3048" /></AbsoluteFill>}
      {t >= RIP && t < pre("heal") && <div style={{ position: "absolute", left: 60, top: 226, fontFamily: FX.font, fontWeight: 900, fontSize: 46, color: "#FFF", background: INK, padding: "8px 22px", transform: "rotate(-2deg)" }}>PART 2</div>}
      <FX.Captions t={t} lines={L} colors={{ NARRATOR: "#FF4B60", YOU: "#FF4B60", IVY: "#FF4B60", DAD: "#FF4B60", BRETT: "#FF4B60", DOCTOR: "#FF4B60" }} />
    </AbsoluteFill>
  );
};
