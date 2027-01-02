// "He Offered Me $50,000 to Delete This Video", Part 2 of the dog series (misterwhatif, HQ style). Same pattern as Film.tsx.
import React from "react";
import { AbsoluteFill, Audio, getInputProps, staticFile, useCurrentFrame } from "remotion";
import tlIg from "../../public/dog3/timeline.json";
import lipsIg from "../../public/dog3/lips.json";
import tlYt from "../../public/dog3yt/timeline.json";
import lipsYt from "../../public/dog3yt/lips.json";
import { Stage, Cam, camMove, clamp, ease, easeOut, lerp, lipAt } from "../hq/core";
import { Actor, TouchHand } from "../hq/body";
import { BigFaces, CopCap } from "../hq/head";
import * as FX from "../hq/fx";
import { Cabin, Check, Cuffs, Dog, LAMP } from "./sets";
import { BackCuffs, Feed, PlayPhone, Tv, TvRoom } from "./sets2";

const YT = !!getInputProps().yt, tl = YT ? tlYt : tlIg, lips = YT ? lipsYt : lipsIg;
type Line = { id: string; scene: string; who: string; text: string; start: number; end: number };
const L = tl.lines as Line[];
const li = (id: string) => { const l = L.find((x) => x.id === id); if (!l) throw new Error(`no line "${id}"`); return l; };
const s = (id: string) => li(id).start, e = (id: string) => li(id).end, f = (id: string, k: number) => lerp(s(id), e(id), k);
const pre = (id: string) => { const i = L.indexOf(li(id)); return i ? (L[i - 1].end + L[i].start) / 2 : 0; };
const say = (t: number, who: string) => L.some((l) => l.who === who && t >= l.start && t <= l.end) ? { talk: true, lip: lipAt(lips as any, Math.round(t * 30)) } : { talk: false };
const C = (x: number, y: number, z: number, r = 0): Cam => ({ x, y, z, r });
export const duration = e("vote") + 0.55;
const face = (x: number, y: number, z: number, r = 0) => C(x, y + 150 / z, z, r);
const cuts = (t: number, end: number, segs: [number, Cam, Cam?][], shake = 1): Cam => {
  let k = 0; segs.forEach((g, i) => { if (t >= g[0]) k = i; });
  const [a, A, B = { ...A, z: A.z * 1.07 }] = segs[k];
  return FX.handheld(t, camMove(t, a, k + 1 < segs.length ? segs[k + 1][0] : end, A, B, (x, p, q) => clamp((x - p) / Math.max(0.1, q - p))), shake, k);
};
type P = { t: number; a: number; b: number };
const N = { light: LAMP }, B = { light: { ...LAMP, key: "#CFE0FF", dim: 0 } }; // B = lit by the TV
const UP = { sh: 10, head: 2, R: { x: -196, y: -14, h: 186, s: "open" as const, z: 1 as const, u: 0.74 }, L: { x: 196, y: -14, h: -186, s: "open" as const, z: 1 as const, u: 0.74 } }; // elbows hang beside the ribs
const BACK = { lean: -3, sh: 4, head: -4, R: { x: -58, y: 428, h: -30, s: "none" as const, z: -1 as const }, L: { x: 58, y: 428, h: 30, s: "none" as const, z: -1 as const } }; // cuffed behind his back
const OFFER = { lean: 14, sh: 14, head: 7, hx: 14, R: { x: 84, y: 6, h: 160, s: "open" as const, z: 2 as const, u: 0.8, f: 1 }, L: { x: 214, y: 330, h: 70, s: "grip" as const, z: 1 as const, touch: "hand" as const } };
const Cop: React.FC<React.ComponentProps<typeof Actor>> = (p) => <CopCap.Provider value={true}><Actor {...p} /></CopCap.Provider>;
const Holding: React.FC<{ thing: React.ReactNode } & React.ComponentProps<typeof Actor>> = ({ thing, ...p }) => <g><Actor {...p} />{thing}<TouchHand {...p} /></g>;

const G1 = f("bribe", 0.5);
const PUSH = { lean: 0, sh: 6, head: 6, R: { x: -205, y: 330, h: 14, s: "grip", z: 2, u: 0.8, f: 0.86 }, L: { x: 205, y: 330, h: -14, s: "grip", z: 2, u: 0.8, f: 0.86 } } as const;
const Bribe: React.FC<P> = ({ t, b }) => <>
  <Stage cam={FX.kick(t, cuts(t, b, [[0, C(545, 840, 1.26, -1), C(545, 830, 1.34, 0)], [G1, C(540, 815, 1.56, 2), C(540, 815, 1.66, 0)]], 0.9), [G1])}><Cabin t={t} k={1} police>{t < G1 ? <>
    <Actor who="NOAH" t={t} x={755} pose="stand" emo={[[0, "worried"], [G1, "neutral"]]} face={-0.1} turn={-0.15} look={{ x: -0.7, y: 0.2 }} {...N} />
    <Holding thing={<g transform={`translate(${lerp(420, 560, easeOut(t, 0, 0.25))} 1062) rotate(${-5 + Math.sin(t * 4) * 1.5}) scale(0.64)`}><Check torn /></g>} who="COLE" t={t} x={385} pose={OFFER} emo="smug" face={0.45} turn={0.65} {...N} {...say(t, "COLE")} />
    <Dog t={t} x={870} y={1290} s={0.72} mood="growl" look={-1} wag={0} /></>
    : <Holding thing={<g transform={`translate(540 ${lerp(1130, 1060, easeOut(t, G1, G1 + 0.22))}) rotate(${4 + Math.sin(t * 5) * 1.5}) scale(${lerp(0.55, 0.92, easeOut(t, G1, G1 + 0.22))})`}><Check torn /></g>} who="COLE" t={t} x={540} pose={PUSH} emo="smug" face={0} turn={0} {...N} {...say(t, "COLE")} />}</Cabin></Stage>
  <FX.Grade mood="night" o={0.3} />
  <AbsoluteFill style={{ transform: "scale(0.74)", transformOrigin: "50% 200px" }}><FX.HookTitle t={t} l1="$50,000 TO DELETE" l2="THIS VIDEO" until={b + 0.5} y={235} /></AbsoluteFill>
</>;
const LD = f("louder", 0.5);
const Louder: React.FC<P> = ({ t, a, b }) => <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, face(540, 720, 1.75, 0), face(540, 715, 1.95, 0)], [LD, C(700, 1180, 1.9, -2), C(696, 1266, 4.2, 0)]], 0.7), [LD])}><Cabin t={t} k={1} police>
    {t < LD ? <><Actor who="NOAH" t={t} x={540} pose="stand" emo="smug" face={-0.1} turn={-0.15} {...N} {...say(t, "YOU")} /><Actor who="COLE" t={t} x={190} pose="stand" emo="worried" face={0.4} turn={0.6} {...N} /></> : <Dog t={t} x={700} y={1240} s={1.1} mood="alert" wag={0.3} tilt={6} />}</Cabin></Stage>
  <FX.Grade mood="cold" o={0.3} />
</>;
const What: React.FC<P> = ({ t, a, b }) => { const w = ease(t, a - 0.1, a + 0.35); return <>
  <Stage cam={cuts(t, b, [[a, C(560, 880, 1.16, 1), C(560, 870, 1.26, 0)]])}><Cabin t={t} k={1} police>
    <Actor who="NORA" t={t} x={lerp(40, 300, w)} pose={[[0, "stand"], [a + 0.35, "handsOnHips"]]} walk={w < 1 ? 1 : 0} emo={[[0, "worried"], [a + 0.3, "angry"]]} face={0.25} turn={0.35} {...N} {...say(t, "NORA")} />
    <Holding thing={<g transform={`translate(${lerp(590, 855, easeOut(t, a + 0.05, a + 0.3))} 1120) rotate(${lerp(-5, 62, easeOut(t, a + 0.05, a + 0.3))}) scale(0.5)`}><Check torn /></g>} who="COLE" t={t} x={690} pose={[[0, "stand"], [a + 0.05, { sh: 20, lean: -5, head: -3, L: { x: 190, y: 345, h: -20, s: "grip", z: 1, touch: "hand" }, move: "snap" }]]} emo={[[0, "shocked"], [a + 0.45, "scared"]]} face={0.1} turn={-0.3} {...N} /></Cabin></Stage>
  <FX.Grade mood="emergency" o={0.3} />
</>; };
const TAP = f("voted", 0.78);
const Voted: React.FC<P> = ({ t, a, b }) => <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(540, 960, 1, 0), C(540, 975, 1.1, 0)]], 0.6), [TAP])}><Cabin t={t} k={1} police behind={<PlayPhone t={t} tap={TAP} />}>{null}</Cabin></Stage>
  <FX.Grade mood="cold" o={0.25} />
  {!YT && <FX.Slam t={t} at={a + 0.25} until={TAP - 0.5} text="YOU VOTED A" c="#22D07E" y={340} />}
</>;
const WT = f("water", 0.16), WB = f("water", 0.86);
const Water: React.FC<P> = ({ t, a, b }) => t < WT ? <>
  <Stage cam={FX.kick(t, cuts(t, WT, [[a, C(540, 900, 1.0, 0), C(540, 880, 1.06, 0)]]), [a + 0.05])}><TvRoom t={t} tv={<Tv t={t} clip={2} k={0.1} cy={850} h={760} on={easeOut(t, a, a + 0.2)} />}><Actor who="NORA" t={t} x={300} y={2140} pose="stand" emo="worried" face={0.3} turn={0.6} look={{ x: 0.4, y: -0.9 }} {...B} {...say(t, "NORA")} /><Actor who="COLE" t={t} x={800} y={2140} pose="stand" emo="scared" face={-0.3} turn={-0.6} look={{ x: -0.4, y: -0.9 }} {...B} /></TvRoom></Stage>
  <FX.Grade mood="cold" o={0.3} /></>
  : t < WB ? <><Feed t={t} clip={2} k={clamp((t - WT) / (WB - WT))} pct={9} /><FX.NameTag t={t} at={WT + 0.1} until={WB - 0.25} text="YOU" x={600} y={420} c="#E8842E" /></>
  : <Poured t={t} a={WB} b={b} />;
const PC = f("poured", 0.56);
const Poured: React.FC<P> = ({ t, a, b }) => t < PC ? <Feed t={t} clip={0} k={clamp((t - a) / (PC - a)) * 0.8} pct={9} /> : <>
  <Stage cam={FX.kick(t, cuts(t, b, [[PC, C(560, 820, 1.3, -2), C(570, 800, 1.45, -1)]]), [PC])}><Cabin t={t} k={1} police><Actor who="NORA" t={t} x={330} pose="fists" emo="furious" face={0.35} turn={0.6} {...B} {...say(t, "NORA")} /><Actor who="COLE" t={t} x={790} pose={[[0, "stand"], [PC + 0.05, { ...UP, move: "snap" }]]} emo="scared" face={-0.2} turn={-0.4} {...B} /></Cabin></Stage>
  <FX.Grade mood="cold" o={0.3} />
</>;
const FK = f("fake", 0.36);
const Fake: React.FC<P> = ({ t, a, b }) => <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, face(540, 740, 1.5, -3), face(540, 735, 1.7, -4)], [FK, C(530, 800, 1.04, 2), C(530, 790, 1.12, 1)]], 1.3), [a + 0.05, FK])}><Cabin t={t} k={1} police>{t < FK ? <Actor who="COLE" t={t} x={540} pose="pointAt" emo="furious" face={-0.25} turn={-0.3} {...N} {...say(t, "COLE")} />
    : <><Actor who="COLE" t={t} x={850} pose="pointAt" emo="furious" face={-0.4} turn={-0.5} {...N} {...say(t, "COLE")} /><Actor who="NOAH" t={t} x={200} pose="holdPhone" emo="shocked" face={0.3} turn={0.4} {...N} /></>}</Cabin></Stage>
  <FX.Grade mood="emergency" o={0.35} />
  <FX.Slam t={t} at={f("fake", 0.22)} until={e("fake") + 1} text="A.I.?!" c="#FF4A5A" y={250} />
</>;
const Could: React.FC<P> = ({ t, a, b }) => { const c = f("could", 0.5); return <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(560, 860, 1.14, 1), C(560, 850, 1.22, 0)], [c, C(470, 860, 1.22, -2), C(470, 850, 1.34, -1)]]), [c])}><Cabin t={t} k={1} police front={t > c && <Cuffs x={lerp(1400, 740, easeOut(t, c, c + 0.25))} y={960} t={t} s={1.05} />}>
    {t < c ? <><Cop who="DEAN" t={t} x={650} pose="crossArms" emo="neutral" face={-0.25} turn={-0.3} {...N} {...say(t, "COP")} /><Actor who="NORA" t={t} x={230} pose="handsClasped" emo="worried" face={0.3} turn={0.5} {...N} /></> : <Actor who="NOAH" t={t} x={360} pose={[[0, "holdPhone"], [c + 0.1, { ...UP, move: "snap" }]]} emo="scared" face={0.25} turn={0.3} look={{ x: 0.6, y: 0.4 }} {...N} />}</Cabin></Stage>
  <FX.Grade mood="emergency" o={0.35} />
</>; };
const RW = f("rewind", 0.34);
const Rewind: React.FC<P> = ({ t, a, b }) => { const u = clamp((t - RW) / (b - RW)); return <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, face(540, 720, 1.7, 0), face(540, 715, 1.8, 0)], [RW, C(540, 900, 1.0, 0), C(540, 880, 1.08, 0)]], 0.7), [RW])}>{t < RW ? <Cabin t={t} k={1} police><Actor who="NOAH" t={t} x={540} pose={UP} emo="smug" face={0.1} turn={0.1} {...N} {...say(t, "YOU")} /></Cabin>
    : <TvRoom t={t} tv={<Tv t={t} clip={Math.floor(t * 12) % 2 ? 0 : 2} k={(t * 3) % 1} cy={Math.floor(t * 12) % 2 ? 660 : 850} h={Math.floor(t * 12) % 2 ? 690 : 760} bar={lerp(0.25, 0.97, ease(u, 0, 1))} pct={8} />}><Actor who="NOAH" t={t} x={320} y={2140} pose={{ R: { x: -62, y: 214, h: 164, s: "phone", z: 1, u: 0.84, f: 0.9 } }} emo="smug" face={0.2} turn={0.2} {...B} {...say(t, "YOU")} /><Actor who="COLE" t={t} x={800} y={2140} pose="stand" emo={[[0, "smug"], [RW + 0.5, "worried"]]} face={-0.2} turn={-0.3} {...B} /></TvRoom>}</Stage>
  <FX.Grade mood="cold" o={0.25} />
</>; };
const RP = f("replay", 0.42);
const Replay: React.FC<P> = ({ t, a, b }) => t < RP ? <Feed t={t} clip={3} k={1} pct={8} z={[540, 900, lerp(1, 1.1, clamp((t - a) / (RP - a)))]} lip={say(t, "COLE")} /> : <>
  <Stage cam={FX.kick(t, cuts(t, b, [[RP, C(540, 890, 1.0, 0), C(560, 930, 1.22, 2)]]), [RP])}><TvRoom t={t} tv={<Tv t={t} clip={3} cy={880} h={640} cx={470} pct={8} lip={say(t, "COLE")} />}><Actor who="COLE" t={t} x={560} y={2160} s={1.05} pose={[[0, "stand"], [RP + 0.1, { sh: 30, lean: -4, head: -4, R: { x: -116, y: -156, h: 152, s: "flat", z: 2, u: 0.9 }, L: { x: 116, y: -156, h: -152, s: "flat", z: 2, u: 0.9 }, move: "snap" }]]} emo="shocked" face={0} turn={0.05} look={{ x: 0, y: -0.3 }} {...B} /></TvRoom></Stage>
  <FX.Grade mood="cold" o={0.3} />
</>;
const CL = f("cuffs", 0.55);
const CuffsShot: React.FC<P> = ({ t, a, b }) => <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(560, 840, 1.06, -1), C(550, 830, 1.14, 0)], [CL - 0.2, C(540, 860, 1.0, 2), C(540, 930, 1.3, 0)]]), [a + 0.05, CL])}><Cabin t={t} k={1} police>{t < CL - 0.2 ? <>
    <Actor who="COLE" t={t} x={440} pose={UP} emo="scared" face={0.1} turn={0.15} {...N} />
    <Cop who="DEAN" t={t} x={830} pose="stand" emo="angry" face={-0.3} turn={-0.4} {...N} {...say(t, "COP")} />
    <Dog t={t} x={190} y={1290} s={0.74} mood="happy" look={0.7} wag={1.4} /><g transform={`translate(190 1232) rotate(${Math.sin(t * 13) * 9}) scale(0.4)`}><Check torn /></g></> : <BackCuffs t={t} shut={t < CL ? 0 : 1} />}</Cabin></Stage>
  <FX.Grade mood="emergency" o={0.35} />
  <FX.Slam t={t} at={CL} until={b + 1} text="CLICK!" c="#FFD23F" y={330} />
</>; // Biscuit has the rest of the cheque
const KI = f("kissed", 0.44);
const Kissed: React.FC<P> = ({ t, a, b }) => <>
  <Stage cam={cuts(t, b, [[a, C(540, 830, 1.34, 1), C(540, 820, 1.42, 0)], [KI, face(420, 745, 1.75, -1), face(420, 740, 1.95, 0)]], 0.7)}><Cabin t={t} k={1}>
    <Actor who="NOAH" t={t} x={750} pose="stand" emo={[[0, "worried"], [f("kissed", 0.3), "love"]]} face={-0.3} turn={-0.45} {...N} /><Actor who="NORA" t={t} x={370} pose={[[0, "handsClasped"], [KI + 0.15, { ...({ lean: 3, sh: 12, head: 6, R: { x: -30, y: 2, h: 120, s: "chest", z: 2 } } as const) }]]} emo={[[0, "sad"], [KI, "worried"]]} tears face={0.3} turn={0.5} {...N} {...say(t, "NORA")} /></Cabin></Stage>
  <FX.Grade mood="golden" o={0.45} />
</>;
const OF = f("off", 0.35);
const Off: React.FC<P> = ({ t, a, b }) => <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(540, 1060, 1.3, 0), C(540, 900, 1.06, 0)], [OF + 0.35, C(540, 820, 1.08, 0), C(540, 830, 1.16, 0)]]), [OF + 0.35])}><TvRoom t={t} tv={<Tv t={t} clip={1} k={ease(t, a, b) * 0.6} cy={820} h={680} pct={5} />}>
    <Actor who="NORA" t={t} x={330} y={2150} pose="stand" emo={[[0, "love"], [OF, "shocked"], [OF + 0.45, "worried"]]} face={0.3} turn={[[0, 0.5], [OF, 0.1]]} {...B} /><Actor who="NOAH" t={t} x={760} y={2150} pose="stand" emo={[[0, "love"], [OF, "shocked"], [OF + 0.45, "scared"]]} face={-0.3} turn={[[0, -0.5], [OF, -0.1]]} {...B} /></TvRoom></Stage>
  <FX.Grade mood="cold" o={0.3} />
  <FX.NameTag t={t} at={OF + 0.4} until={b - 0.2} text="TOBY, HER BROTHER" x={500} y={330} c="#8E6BD8" />
</>;
const S1 = f("send", 0.2), S2 = f("send", 0.56);
const Send: React.FC<P> = ({ t, a, b }) => <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(580, 860, 1.12, 0), C(580, 850, 1.24, 0)], [S1 + 0.1, face(540, 1010, 1.7, 1), face(540, 1000, 1.9, 0)], [S2, face(640, 590, 1.4, -3), face(640, 580, 1.55, -4)]], 1.2), [a + 0.1, S2])}><Cabin t={t} k={1} police>
    {t >= S1 + 0.1 && t < S2 ? <Actor who="SAM" t={t} x={540} s={1.05} pose="handsClasped" emo={[[0, "scared"], [S1 + 0.5, "sad"]]} tears face={0.2} turn={0.2} look={{ x: 0.4, y: -0.7 }} {...N} /> : <Actor who="HALE" t={t} x={640} pose={[[0, "stand"], [a + 0.1, { ...({ lean: 8, hip: 16, sh: 12, head: 3, L: { x: 330, y: 150, h: 96, s: "point", z: 1, hs: 1.5, fl: true }, R: { x: -168, y: 384, h: 4, s: "fist" } } as const), move: "snap" }]]} emo={[[0, "angry"], [s("send"), "furious"]]} face={-0.3} turn={-0.35} {...N} {...say(t, "DAD")} />}</Cabin></Stage>
  <FX.Grade mood="emergency" o={0.35} />
  <FX.NameTag t={t} at={a + 0.05} until={S1 - 0.22} text="DAD" x={770} y={330} c="#4E8A5A" />
  <FX.Slam t={t} at={S2 + 0.05} until={b + 1} text="BOARDING SCHOOL" c="#FF4A5A" y={260} />
</>;
const R1 = f("runs", 0.5);
const Runs: React.FC<P> = ({ t, a, b }) => { const u = clamp((t - a - 0.1) / (R1 - a)), v = clamp((t - R1) / 1.25); return <>
  <Stage cam={cuts(t, b, [[a, C(540, 960, 1.05, 0), C(580, 980, 1.2, 0)], [R1, C(560, 1000, 1.1, 0), C(565, 1005, 1.2, 0)]], 1.2)}><Cabin t={t} k={1} behind={<>
      {u < 1 && <Actor who="SAM" t={t} x={lerp(860, 590, u)} y={lerp(1720, 1262, Math.sqrt(u))} s={lerp(1.1, 0.42, Math.sqrt(u))} pose="stand" run={1} emo="cry" tears face={-0.5} turn={-0.5} {...N} />}
      {v < 1 && <Dog t={t} x={t < R1 ? 300 : lerp(480, 720, easeOut(v, 0, 1))} y={lerp(1290, 1085, v) - Math.abs(Math.sin(v * 9)) * 60 * (1 - v)} s={lerp(0.8, 0.15, v)} mood={t < R1 ? "sad" : "alert"} look={0.8} wag={0.4} />}</>}>
    {t > R1 && <Actor who="NORA" t={t} x={150} y={1900} s={1.12} pose={[[0, "stand"], [R1 + 0.1, { ...({ lean: 9, hip: 16, sh: 6, head: 2, L: { x: 210, y: 100, h: 84, s: "open", z: 1, fl: true } } as const), move: "snap" }]]} emo="scared" face={0.4} turn={0.6} {...N} />}</Cabin></Stage>
  <FX.Grade mood="night" o={0.5} />
</>; };
const fill = (t: number) => clamp((t - s("made")) / (e("vote") - s("made"))); // the water in the boat never stops
const Made: React.FC<P> = ({ t, a, b }) => <><Feed t={t} clip={4} k={fill(t)} pct={3} live lip={say(t, "TOBY")} z={[540, 1030, lerp(1.04, 1.16, clamp((t - a) / (b - a)))]} /><FX.TimeCard t={t} at={a + 0.1} until={a + 1.1} text="10 MINUTES LATER" y={360} /></>;
const SW = f("swim", 0.5);
const Swim: React.FC<P> = ({ t, a, b }) => <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(560, 880, 1.02, 0), C(550, 860, 1.1, 0)], [SW, face(440, 745, 1.65, 2), face(440, 740, 1.9, 3)]], 1.3), [a + 0.05, SW])}>{t < SW ? <TvRoom t={t} tv={<Tv t={t} clip={4} k={fill(t)} cy={1070} h={1180} pct={3} live emo="scared" />}><Actor who="NORA" t={t} x={310} y={2150} pose={{ lean: 6, L: { x: 205, y: -60, h: 172, s: "point", z: 1, u: 0.8 } }} emo="scared" face={0.3} turn={0.45} {...B} {...say(t, "NORA")} /><Actor who="HALE" t={t} x={800} y={2150} pose="stand" emo="shocked" face={-0.3} turn={-0.3} {...B} /></TvRoom>
    : <Cabin t={t} k={1} police><Actor who="NORA" t={t} x={440} pose="stand" emo={[[0, "scared"], [SW, "scared"]]} tears face={0.25} turn={0.3} {...B} {...say(t, "NORA")} /></Cabin>}</Stage>
  <FX.Grade mood="cold" o={0.35} />
</>;
const Far: React.FC<P> = ({ t, a, b }) => <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(560, 740, 1.2, -1), C(560, 740, 1.3, 0)]]), [f("far", 0.5)])}><Cabin t={t} k={1} police><Cop who="DEAN" t={t} x={560} pose={{ sh: 6, head: -6, R: { x: -124, y: 34, h: 172, s: "phone", z: 2, u: 0.66, f: 1 } }} emo="worried" face={0.15} turn={0.2} {...N} {...say(t, "COP")} /></Cabin></Stage>
  <FX.Grade mood="emergency" o={0.35} />
  <FX.Slam t={t} at={f("far", 0.5)} until={b + 1} text="40 MINUTES" c="#FF4A5A" y={260} />
</>;
const M2 = f("mine", 0.36), M3 = f("mine", 0.62);
const Mine: React.FC<P> = ({ t, a, b }) => <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(540, 880, 1.0, 0), C(560, 930, 1.16, 1)], [M2, C(540, 1000, 1.15, 0), C(540, 1020, 1.3, 2)], [M3, face(540, 740, 1.6, -2), face(540, 735, 1.9, -3)]], 0.8), [a + 0.05, M2, M3])}>{t < M2 ? <TvRoom t={t} tv={<Tv t={t} clip={4} k={fill(t)} cy={1070} h={1180} pct={2} live emo="scared" />}><Actor who="COLE" t={t} x={560} y={2150} s={1.04} pose={BACK} emo="smug" face={0.1} turn={0.1} {...B} {...say(t, "COLE")} /></TvRoom>
    : t < M3 ? <Cabin t={t} k={1} police><BackCuffs t={t} shut={1} /></Cabin> : <Cabin t={t} k={1} police><Actor who="COLE" t={t} x={540} pose={{ ...BACK, lean: 5 }} emo="smug" face={-0.1} turn={-0.15} {...N} {...say(t, "COLE")} /></Cabin>}</Stage>
  <FX.Grade mood="emergency" o={0.3} />
</>;
const V1 = f("vote", YT ? 0.3 : 0.5), V2 = f("vote", YT ? 0.6 : 0.78);
const Vote: React.FC<P> = ({ t, a, b }) => { const dead = t > V2 + 0.35; return <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(540, 960, 1.0, 0), C(540, 965, 1.04, 0)]], 0.6), [V1, V2 + 0.35])}><TvRoom t={t} glow={dead ? "#4A3A6A" : undefined} tv={<Tv t={t} y={860} s={0.84} clip={4} k={fill(t)} cy={1070} h={1180} pct={1} live emo="scared" dead={dead} />}>
    <Actor who="COLE" t={t} x={195} y={2260} pose={BACK} emo="smug" face={0.3} turn={[[0, 0.35], [V1, 0.1]]} {...B} /><Actor who="NOAH" t={t} x={560} y={2270} pose={[[0, "stand"], [V1, { ...({ lean: 6, sh: 10, feet: [-96, 92], R: { x: -152, y: 412, h: 2, s: "fist" }, L: { x: 152, y: 412, h: -2, s: "fist" } } as const), move: "snap" }]]} emo={[[0, "worried"], [V1, "determined"], [V2 + 0.35, "shocked"]]} face={0.05} turn={[[0, -0.45], [V1, 0.45], [V2, 0]]} {...B} /><Actor who="NORA" t={t} x={905} y={2260} pose="handsClasped" emo="scared" tears face={-0.3} turn={-0.4} {...B} /></TvRoom></Stage>
  <FX.Grade mood="cold" o={0.3} />
  {YT ? <FX.Slam t={t} at={V2} until={b + 1} text="WHAT WOULD YOU DO?" c="#FFD23F" y={350} /> : <FX.VoteCards t={t} at={a - 0.3} a={["UNCUFF COLE", "he can find him"]} b={["SWIM ALONE", "in the dark"]} />}
  <AbsoluteFill style={{ transform: "translateY(-320px)" }}><FX.FollowPill t={t} at={V2 - 0.15} text={YT ? "Subscribe for Part 3" : "Follow for Part 3"} /></AbsoluteFill>
</>; };
const LIST: [number, React.FC<P>][] = [[0, Bribe], [pre("louder"), Louder], [pre("what"), What], [pre("voted"), Voted], [pre("water"), Water], [pre("poured"), Poured], [pre("fake"), Fake], [pre("could"), Could], [pre("rewind"), Rewind], [s("replay") - 0.12, Replay], [pre("cuffs"), CuffsShot], [pre("kissed"), Kissed], [pre("off"), Off], [pre("send"), Send], [pre("runs"), Runs], [pre("made"), Made], [pre("swim"), Swim], [pre("far"), Far], [pre("mine"), Mine], [pre("vote"), Vote]];
const CUTS: [string, "whip" | "ink" | "flash" | "iris" | "shatter"][] = [["what", "whip"], ["rewind", "whip"], ["send", "shatter"], ["made", "ink"], ["vote", "flash"]];
const COLORS = { NARRATOR: "#FFFFFF", NORA: "#FFC2D6", COLE: "#A9CCFF", YOU: "#FFD9A8", DAD: "#BFEBD2", COP: "#D5D9E8", TOBY: "#D9C6FF" };
export const Film: React.FC = () => {
  const t = useCurrentFrame() / 30;
  let k = 0; LIST.forEach((l, i) => { if (t >= l[0]) k = i; });
  const Shot = LIST[k][1], b = k + 1 < LIST.length ? LIST[k + 1][0] : duration;
  return (
    <BigFaces.Provider value={true}><AbsoluteFill style={{ background: "#0B0918" }}>
      <Shot t={t} a={LIST[k][0]} b={b} />
      <FX.Captions t={t} lines={L} colors={COLORS} />
      {CUTS.map(([id, kind]) => <FX.Transition key={id} t={t} at={pre(id)} kind={kind} c={kind === "flash" ? "#FFE7B0" : undefined} />)}
      <Audio src={staticFile(YT ? "dog3yt/mix.wav" : "dog3/mix.wav")} />
    </AbsoluteFill></BigFaces.Provider>
  );
};
