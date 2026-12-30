// "I Saved Her Dog. He Got $50,000", Part 1 (misterwhatif, HQ style): shots, cuts, acting, camera.
// Same pattern as ../mp/Film.tsx: lines are found by "id"; a shot = [start, component of time].
import React from "react";
import { AbsoluteFill, Audio, getInputProps, staticFile, useCurrentFrame } from "remotion";
import tl from "../../public/dog2/timeline.json";
import lips from "../../public/dog2/lips.json";
import { Stage, Plane, Cam, camMove, clamp, ease, easeOut, lerp, lipAt } from "../hq/core";
import { Actor } from "../hq/body";
import * as FX from "../hq/fx";
import { Bucket, Cabin, Check, Cuffs, DECK, DUSK, Dog, Drip, Footage, Jetty, LAMP, Lake, Pour, Poster, Splash, WL } from "./sets";

type Line = { id: string; scene: string; who: string; text: string; start: number; end: number };
const L = tl.lines as Line[];
const li = (id: string) => { const l = L.find((x) => x.id === id); if (!l) throw new Error(`no line "${id}"`); return l; };
const s = (id: string) => li(id).start, e = (id: string) => li(id).end, f = (id: string, k: number) => lerp(s(id), e(id), k);
const pre = (id: string) => { const i = L.indexOf(li(id)); return i ? (L[i - 1].end + L[i].start) / 2 : 0; };
const say = (t: number, who: string) => L.some((l) => l.who === who && t >= l.start && t <= l.end) ? { talk: true, lip: lipAt(lips, Math.round(t * 30)) } : { talk: false };
const C = (x: number, y: number, z: number, r = 0): Cam => ({ x, y, z, r });
export const duration = e("vote") + 0.55;
const face = (x: number, y: number, z: number, r = 0) => C(x, y + 150 / z, z, r);
const cuts = (t: number, end: number, segs: [number, Cam, Cam?][], shake = 1): Cam => {
  let k = 0; segs.forEach((g, i) => { if (t >= g[0]) k = i; });
  const [a, A, B = { ...A, z: A.z * 1.07 }] = segs[k];
  return FX.handheld(t, camMove(t, a, k + 1 < segs.length ? segs[k + 1][0] : end, A, B, (x, p, q) => clamp((x - p) / Math.max(0.1, q - p))), shake, k);
};
type P = { t: number; a: number; b: number };
const D = { light: DUSK }, N = { light: LAMP };
const KNEEL = { lean: 14, crouch: 300, hip: -20, sh: 6, head: 6, feet: [-150, 120] as [number, number], R: { x: 60, y: 330, h: 20, s: "relaxed" as const, z: 1 as const }, L: { x: 190, y: 330, h: -10, s: "relaxed" as const, z: 1 as const } };
const CARRY = { lean: -2, sh: 8, head: 4, R: { x: -96, y: 300, h: 60, s: "chest" as const, z: -1 as const }, L: { x: 96, y: 300, h: -60, s: "chest" as const, z: -1 as const } };
// Noah in the lake up to his chest, the dog in his arms: y = how deep
const Swimmer: React.FC<{ t: number; x: number; y?: number; dog?: boolean } & Partial<React.ComponentProps<typeof Actor>>> = ({ t, x, y = 2230, dog = true, ...p }) => { const b = Math.sin(t * 2.6) * 12; return <g>
  <Actor who="NOAH" t={t} x={x} y={y + b} pose={{ lean: 4, sh: 16, head: -4, R: { x: -190, y: 210, h: 40, s: "open" }, L: { x: 190, y: 190, h: -40, s: "open" } }} emo="scared" shadow={false} {...D} {...p} {...say(t, "YOU")} />
  <Drip x={x} y={y - 1130 + b} w={190} h={190} t={t} n={8} />{dog && <Dog t={t} x={x + 200} y={y - 740 + b} s={0.86} mood="sad" held wet tilt={-5} />}</g>; };

const Drown: React.FC<P> = ({ t, b }) => { const g = Math.sin(t * 7) * 8; return <>
  <Stage cam={FX.kick(t, cuts(t, b, [[0, C(545, 1000, 1.06, -1), C(560, 1000, 1.17, 0)]], 1.4), [0.05])}>
    <Lake t={t} inWater={<Swimmer t={t} x={225} face={0.35} turn={0.45} look={{ x: 0.7, y: -0.6 }} dog={false} />}>
      <Jetty /><Actor who="COLE" t={t} x={800} y={DECK + 10} pose={{ lean: 26, crouch: 290, hip: 20, sh: 12, head: -8, feet: [-120, 150], R: { x: -150, y: 300, h: 20, s: "fist" }, L: { x: 330, y: 380 + g, h: 20, s: "grip", z: 1, fl: true } }} emo="furious" face={-0.35} turn={-0.45} look={{ x: -0.7, y: 0.6 }} {...D} {...say(t, "COLE")} /></Lake>
    <Over><Dog t={t} x={468 + g * 0.6} y={1390 + Math.sin(t * 2.6) * 10} s={0.84} mood="sad" held wet tilt={6} r={4} /><Splash x={420} y={WL + 60} t={t} n={12} /></Over>
  </Stage>
  <FX.Grade mood="golden" o={0.3} />
  <AbsoluteFill style={{ transform: "scale(0.72)", transformOrigin: "50% 200px" }}><FX.HookTitle t={t} l1="I SAVED HER DOG" l2="HE GOT $50,000" until={b} y={270} /></AbsoluteFill>
</>; };
const Over: React.FC<{ children: React.ReactNode }> = ({ children }) => <Plane>{children}</Plane>;
const D1 = f("dived", 0.5);
const Dived: React.FC<P> = ({ t, a, b }) => <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(760, 1330, 1.5, 2), C(790, 1400, 1.75, 0)], [D1, C(440, 1280, 1.35, -2), C(440, 1260, 1.6, 0)]]), [D1])}>
    <Lake t={t} wl={t < D1 ? WL + 180 : WL} inWater={t > D1 && <Swimmer t={t} x={390} emo={[[0, "scared"], [D1 + 0.9, "worried"]]} face={0.2} turn={0.25} look={{ x: 0.3, y: -0.5 }} dog={false} />}><Jetty />{t < D1 && <Poster x={800} y={DECK + 130} s={1.05} />}</Lake>
    {t > D1 && <Over><Dog t={t} x={600} y={1500 + Math.sin(t * 2.6) * 12} s={0.8} mood="sad" held wet tilt={-6} /><Splash x={440} y={WL + 60} t={t} n={10} /></Over>}
  </Stage>
  <FX.Grade mood={t < D1 ? "golden" : "cold"} o={0.35} />
  <FX.NameTag t={t} at={D1 + 0.1} until={b - 0.25} text="YOU" x={470} y={300} c="#E8842E" />
</>;
const B1 = f("bucket", 0.36), B2 = f("bucket", 0.6);
const BucketShot: React.FC<P> = ({ t, a, b }) => { const p = easeOut(t, B2 - 0.15, B2 + 0.25); return <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(600, 950, 1.1, 1), C(640, 930, 1.22, 0)], [B1, C(700, 800, 1.12, -2), C(700, 780, 1.22, 0)]]), [a + 0.3, B2])}>
    <Lake t={t} inWater={t < B1 && <Swimmer t={t} x={210} face={0.35} turn={0.45} emo={[[0, "shocked"], [a + 0.45, "sad"]]} look={{ x: 0.7, y: -0.7 }} dog={false} pose={{ lean: 8, sh: 14, head: -6, R: { x: -190, y: 210, h: 40, s: "open" }, L: { x: 300, y: 40, h: 110, s: "open", z: 1, fl: true } }} />}>
      <Jetty /><Actor who="COLE" t={t} x={t < B1 ? lerp(760, 830, ease(t, a, B1)) : 700} y={DECK + 60} s={0.94} pose={t < B1 ? CARRY : { lean: -4, sh: 26, head: 5, feet: [-104, 100], R: { x: -80, y: -320, h: 185, s: "fist", z: 2 }, L: { x: 80, y: -320, h: -185, s: "fist", z: 2 } }} emo="smug" face={t < B1 ? -0.3 : 0.1} turn={t < B1 ? -0.35 : 0.1} {...D} />
      {t < B1 && <Dog t={t} x={lerp(745, 815, ease(t, a, B1))} y={730} s={0.74} mood="growl" held wet />}
      {t >= B1 && <><g transform={`translate(700 ${lerp(150, 180, p)}) rotate(${lerp(8, 172, p)})`}><Bucket /></g>{p > 0.45 && <Pour x={700} y={258} t={t} h={900} />}<Dog t={t} x={1000} y={DECK - 300} s={0.7} mood="growl" wet /></>}</Lake>
  </Stage>
  <FX.Grade mood="golden" o={0.3} />
</>; };
const WetCole: React.FC<{ t: number; x: number; dog?: boolean } & Partial<React.ComponentProps<typeof Actor>>> = ({ t, x, dog = true, ...p }) => <g><Actor who="COLE" t={t} x={x} pose={CARRY} emo="smug" face={-0.2} turn={-0.2} {...D} {...p} {...say(t, "COLE")} /><Drip x={x} y={560} w={330} h={620} t={t} n={16} />{dog && <Dog t={t} x={x - 14} y={1090} s={0.78} mood="growl" held wet look={-0.6} />}</g>;
const ColeShot: React.FC<P> = ({ t, a, b }) => { const w = ease(t, a - 0.2, a + 0.55); return <>
  <Stage cam={cuts(t, b, [[a, C(560, 900, 1.08, 1), C(500, 880, 1.24, 0)]])}>
    <Lake t={t} view="bank" behind={<FX.HeartBits x={560} y={760} t={t} at={f("cole", 0.55)} n={12} />}><Actor who="NORA" t={t} x={lerp(-160, 300, w)} pose={[[0, "stand"], [a + 0.4, "handsClasped"]]} walk={w < 1 ? 1 : 0} emo={[[0, "worried"], [s("cole"), "shocked"], [f("cole", 0.45), "love"]]} tears={t > f("cole", 0.5)} face={0.3} turn={0.35} {...D} {...say(t, "NORA")} /><WetCole t={t} x={790} /></Lake>
  </Stage>
  <FX.Grade mood="golden" o={0.4} />
  <FX.NameTag t={t} at={a + 0.5} until={b - 0.25} text="NORA, YOUR CRUSH" x={420} y={330} c="#F0708F" />
</>; };
const ForYou: React.FC<P> = ({ t, a, b }) => <>
  <Stage cam={cuts(t, b, [[a, face(560, 610, 1.6, -2), face(560, 600, 1.85, 0)]])}><Lake t={t} view="bank"><WetCole t={t} x={560} emo={[[0, "sad"], [a + 0.35, "love"], [f("foryou", 0.75), "smug"]]} face={-0.15} turn={-0.25} /></Lake></Stage>
  <FX.Grade mood="golden" o={0.4} />
</>;
const M1 = f("money", 0.55);
const Money: React.FC<P> = ({ t, a, b }) => <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(540, 900, 1.12, 1), C(540, 880, 1.22, 0)], [M1, C(560, 900, 1.05, -1), C(560, 880, 1.15, 0)]]), [a + 0.15, M1])}>
    <Lake t={t} view="bank">{t < M1 ? <Actor who="HALE" t={t} x={540} pose={{ sh: 8, head: 2, R: { x: -150, y: 330, h: 60, s: "grip", z: 1 }, L: { x: 150, y: 330, h: -60, s: "grip", z: 1 } }} emo="happy" face={0.1} turn={0.1} {...D} {...say(t, "DAD")} />
      : <><Actor who="HALE" t={t} x={250} pose={[[0, "stand"], [M1 + 0.1, "cheer"]]} emo="happy" face={0.25} turn={0.3} {...D} {...say(t, "DAD")} /><Actor who="COLE" t={t} x={800} pose={{ lean: -3, sh: 8, R: { x: -120, y: 320, h: 60, s: "grip", z: 1 }, L: { x: 120, y: 320, h: -60, s: "grip", z: 1 } }} emo="smug" face={-0.2} turn={-0.2} {...D} /></>}
      <g transform={t < M1 ? `translate(540 1040) rotate(-3) scale(${lerp(0.4, 1.12, easeOut(t, a, a + 0.3))})` : "translate(800 1050) rotate(4) scale(0.82)"}><Check /></g></Lake>
  </Stage>
  <FX.Grade mood="golden" o={0.45} />
</>;
const K1 = f("kiss", 0.42);
const Kiss: React.FC<P> = ({ t, a, b }) => t < K1 ? <>
  <Stage cam={cuts(t, b, [[a, C(560, 700, 1.5, 1), C(570, 680, 1.7, 0)]])}><Lake t={t} view="bank" behind={<FX.HeartBits x={560} y={520} t={t} at={a + 0.35} n={14} />}><Actor who="COLE" t={t} x={690} pose="handsPockets" emo="smug" face={0.1} turn={0.1} {...D} /><Drip x={690} y={560} w={330} h={620} t={t} n={14} /><Actor who="NORA" t={t} x={lerp(380, 480, easeOut(t, a, a + 0.4))} y={1640} pose="hug" emo="love" face={0.4} turn={0.8} {...D} /></Lake></Stage>
  <FX.Grade mood="golden" o={0.55} />
</> : <>
  <Stage cam={FX.kick(t, cuts(t, b, [[K1, C(470, 1290, 1.3, -2), C(470, 1260, 1.62, 0)]]), [K1])}><Lake t={t} inWater={<Swimmer t={t} x={430} y={2260} emo="sad" tears face={0.2} turn={0.25} dog={false} pose={{ lean: 6, sh: 20, head: 2, R: { x: -190, y: 210, h: 40, s: "open" }, L: { x: 240, y: 30, h: 100, s: "grip", z: 1, fl: true } }} />}><Jetty /></Lake></Stage>
  <FX.Grade mood="cold" o={0.75} />
</>;
const Scratch: React.FC<P> = ({ t, a, b }) => { const c = f("scratch", 0.6); return <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(540, 940, 1.02, 0), C(550, 960, 1.14, 0)], [c, C(575, 1200, 1.9, 2), C(575, 1210, 2.3, 0)]]), [c])}><Cabin t={t} paws>{t < c && <Actor who="NOAH" t={t} x={200} pose="slump" emo={[[0, "sad"], [c - 0.35, "shocked"]]} face={0.2} turn={[[0, -0.1], [c - 0.4, 0.45]]} {...N} />}</Cabin></Stage>
  <FX.Grade mood="night" o={0.45} />
  <FX.TimeCard t={t} at={a + 0.05} until={a + 1.25} text="2 A.M." y={250} />
</>; };
const Found: React.FC<P> = ({ t, a, b }) => <>
  <Stage cam={cuts(t, b, [[a, C(530, 1190, 1.3, 1), C(520, 1170, 1.5, 0)]])}><Cabin t={t} k={ease(t, a - 0.3, a + 0.15)} behind={<FX.HeartBits x={520} y={1000} t={t} at={f("found", 0.5)} n={10} />}><Actor who="NOAH" t={t} x={310} pose={KNEEL} emo={[[0, "shocked"], [f("found", 0.35), "love"]]} face={0.3} turn={0.45} {...N} {...say(t, "YOU")} /><Dog t={t} x={690} y={1270 - Math.abs(Math.sin(t * 8)) * 20} s={0.86} mood="happy" tilt={-8} look={-0.8} /></Cabin></Stage>
  <FX.Grade mood="golden" o={0.45} />
</>;
const Why: React.FC<P> = ({ t, a, b }) => <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(560, 840, 1.15, -1), C(560, 800, 1.4, 0)]]), [a + 0.05])}><Cabin t={t} k={1} police><Actor who="COLE" t={t} x={860} pose="crossArms" emo="smug" face={-0.2} turn={-0.25} {...N} /><Actor who="NORA" t={t} x={500} pose={[[0, "stand"], [f("why", 0.3), "handsOnHips"]]} emo={[[0, "worried"], [s("why"), "angry"]]} face={-0.2} turn={-0.2} {...N} {...say(t, "NORA")} /></Cabin></Stage>
  <FX.Grade mood="emergency" o={0.35} />
</>;
const Stole: React.FC<P> = ({ t, a, b }) => { const c = f("stole", 0.6); return <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(560, 800, 1.2, 2), C(540, 780, 1.32, 0)], [c, face(700, 600, 1.75, -4), face(700, 595, 2.0, -5)]], 1.4), [c])}><Cabin t={t} k={1} police><Actor who="COLE" t={t} x={700} pose="pointAt" emo={[[0, "angry"], [s("stole") + 0.1, "furious"]]} face={-0.3} turn={-0.35} {...N} {...say(t, "COLE")} /></Cabin></Stage>
  <FX.Grade mood="emergency" o={0.4} />
</>; };
const Pulled: React.FC<P> = ({ t, a, b }) => <>
  <Stage cam={cuts(t, b, [[a, C(420, 830, 1.3, 1), C(420, 800, 1.5, 0)]])}><Cabin t={t} k={1} police><Actor who="NOAH" t={t} x={400} pose={[[0, "stand"], [a + 0.1, "handOnChest"]]} emo="worried" face={0.25} turn={0.3} {...N} {...say(t, "YOU")} /><Dog t={t} x={800} y={1270} s={0.86} mood="sad" wag={0.2} look={-0.8} /></Cabin></Stage>
  <FX.Grade mood="cold" o={0.4} />
</>;
const Wet: React.FC<P> = ({ t, a, b }) => <>
  <Stage cam={cuts(t, b, [[a, face(500, 740, 1.6, 1), face(500, 735, 1.85, 0)]])}><Cabin t={t} k={1} police><Actor who="NORA" t={t} x={500} pose="stand" emo="sad" tears face={-0.2} turn={[[0, -0.2], [f("wet", 0.6), -0.05]]} {...N} {...say(t, "NORA")} /></Cabin></Stage>
  <FX.Grade mood="cold" o={0.5} />
</>;
const UP = { sh: 26, head: 2, R: { x: -210, y: -60, h: 190, s: "open" as const, z: 1 as const }, L: { x: 210, y: -60, h: -190, s: "open" as const, z: 1 as const } };
const Hands: React.FC<P> = ({ t, a, b }) => { const sl = e("hands") + 0.1; return <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(560, 900, 1.08, -1), C(540, 880, 1.2, 0)], [sl, C(540, 1130, 1.3, 0), C(540, 1160, 1.7, 0)]]), [a + 0.1])}><Cabin t={t} k={1} police front={t < sl && <Cuffs x={lerp(1400, 860, easeOut(t, a, a + 0.3))} y={1060} t={t} s={0.9} />}>{t < sl ? <Actor who="NOAH" t={t} x={360} pose={[[0, "stand"], [a + 0.1, UP]]} emo="scared" face={0.25} turn={0.3} look={{ x: 0.6, y: 0.4 }} {...N} /> : <Dog t={t} x={540} y={1240} s={1.1} mood="alert" wag={0.3} />}</Cabin></Stage>
  <FX.Grade mood={t < sl ? "emergency" : "cold"} o={0.4} />
</>; };
const Q1 = f("cam", 0.45);
const CamShot: React.FC<P> = ({ t, a, b }) => <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(545, 1130, 1.35, 1), C(545, 1110, 1.5, 0)], [Q1, C(540, 1230, 1.9, -2), C(535, 1262, 3.4, 0)]]), [a + 0.1, Q1])}><Cabin t={t} k={1} police>{t < Q1 ? <><Actor who="SAM" t={t} x={400} s={1.05} pose={{ lean: 6, sh: 14, head: 4, L: { x: 200, y: 160, h: 60, s: "open", z: 1 } }} emo="worried" face={0.2} turn={0.3} {...N} /><Dog t={t} x={730} y={1270} s={0.82} mood="alert" look={-0.7} wag={0.6} /></> : <Dog t={t} x={540} y={1240} s={1.1} mood="alert" wag={0.3} />}</Cabin></Stage>
  <FX.Grade mood="cold" o={0.3} />
  <FX.NameTag t={t} at={a + 0.12} until={Q1 - 0.02} text="TOBY, HER BROTHER" x={440} y={430} c="#8E6BD8" />
</>;
const F1 = f("filmed", 0.38);
const Filmed: React.FC<P> = ({ t, a, b }) => t < F1 ? <Footage t={t} clip={0} k={clamp((t - a) / (F1 - a))} /> : <Footage t={t} clip={1} k={clamp((t - F1) / (b - F1))} />;
const Please: React.FC<P> = ({ t, a, b }) => <>
  <Stage cam={cuts(t, b, [[a, face(540, 1000, 1.7, 1), face(540, 990, 2.05, 0)]], 0.7)}><Cabin t={t} k={1} police><Actor who="SAM" t={t} x={540} s={1.05} pose="handsClasped" emo="sad" tears face={-0.1} turn={-0.12} look={{ x: -0.3, y: -0.5 }} {...N} {...say(t, "TOBY")} /></Cabin></Stage>
  <FX.Grade mood="cold" o={0.5} />
</>;
const Cut: React.FC<P> = ({ t, a, b }) => { const c = f("cut", 0.58); return <>
  <Stage cam={cuts(t, b, [[a, C(530, 1120, 1.2, -1), C(530, 1110, 1.32, 0)], [c, C(420, 1100, 1.55, 1), C(420, 1090, 1.75, 0)]], 0.8)}><Cabin t={t} k={1} police><Actor who="NOAH" t={t} x={330} pose={{ ...KNEEL, L: { x: 300, y: 130, h: 80, s: "open", z: 1 } }} emo={[[0, "determined"], [c, "worried"]]} face={0.35} turn={[[0, 0.45], [c, 0.1]]} {...N} {...say(t, "YOU")} /><Actor who="SAM" t={t} x={760} s={1.05} pose="handsClasped" emo="sad" tears face={-0.3} turn={-0.4} {...N} /></Cabin></Stage>
  <FX.Grade mood="cold" o={0.35} />
</>; };
const Vote: React.FC<P> = ({ t, a, b }) => { const q = f("vote", 0.22), r = f("vote", 0.78); return <>
  <Stage cam={cuts(t, b, [[a, C(540, 800, 1.04, 0), C(545, 790, 1.08, 0)], [q, C(560, 800, 1.06, 1), C(560, 795, 1.1, 0)], [r, C(545, 800, 1.04, 0), C(545, 795, 1.07, 0)]], 0.7)}>
    <Cabin t={t} k={1} police front={t > q && t < r && <Cuffs x={lerp(1400, 900, easeOut(t, q, q + 0.3))} y={1250} t={t} s={0.8} />}>
      <Actor who="COLE" t={t} x={880} pose="crossArms" emo={[[0, "worried"], [q, "smug"]]} face={-0.25} turn={-0.3} {...N} /><Actor who="NOAH" t={t} x={470} pose={[[0, "fists"], [q, UP], [r, "stand"]]} emo={[[0, "determined"], [q, "worried"], [r, "determined"]]} face={0.1} turn={[[0, 0.2], [r, 0]]} {...N} /><Dog t={t} x={170} y={1270} s={0.72} mood="alert" look={0.5} />
    </Cabin>
  </Stage>
  <FX.Grade mood="golden" o={0.3} />
  <FX.VoteCards t={t} at={s("vote") + 0.02} a={["PLAY IT NOW", "her brother is caught too"]} b={["GO TO JAIL", "cut him out, show it Saturday"]} />
  <FX.FollowPill t={t} at={r - 0.1} text={getInputProps().yt ? "Subscribe for Part 2" : "Follow for Part 2"} />
</>; };
const LIST: [number, React.FC<P>][] = [[0, Drown], [pre("dived"), Dived], [pre("bucket"), BucketShot], [pre("cole"), ColeShot], [pre("foryou"), ForYou], [pre("money"), Money], [pre("kiss"), Kiss], [pre("scratch"), Scratch], [pre("found"), Found], [pre("why"), Why], [pre("stole"), Stole], [pre("pulled"), Pulled], [pre("wet"), Wet], [pre("hands"), Hands], [s("cam") - 0.04, CamShot], [pre("filmed"), Filmed], [pre("please"), Please], [pre("cut"), Cut], [pre("vote"), Vote]];
const CUTS: [string, "whip" | "ink" | "flash" | "iris" | "shatter"][] = [["cole", "whip"], ["scratch", "ink"], ["filmed", "flash"], ["please", "whip"], ["vote", "flash"]];
const COLORS = { NARRATOR: "#FFFFFF", NORA: "#FFC2D6", COLE: "#A9CCFF", YOU: "#FFD9A8", DAD: "#BFEBD2", COP: "#D5D9E8", TOBY: "#D9C6FF" };
export const Film: React.FC = () => {
  const t = useCurrentFrame() / 30;
  let k = 0; LIST.forEach((l, i) => { if (t >= l[0]) k = i; });
  const Shot = LIST[k][1], b = k + 1 < LIST.length ? LIST[k + 1][0] : duration;
  return (
    <AbsoluteFill style={{ background: "#0B0918" }}>
      <Shot t={t} a={LIST[k][0]} b={b} />
      <FX.Captions t={t} lines={L} colors={COLORS} />
      {CUTS.map(([id, kind]) => <FX.Transition key={id} t={t} at={pre(id)} kind={kind} c={kind === "flash" ? "#FFE7B0" : undefined} />)}
      <Audio src={staticFile("dog2/mix.wav")} />
    </AbsoluteFill>
  );
};
