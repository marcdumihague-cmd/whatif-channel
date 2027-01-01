// "I Saved Her Dog. He Got $50,000", Part 1 (misterwhatif, HQ style): shots, cuts, acting, camera.
// Same pattern as ../mp/Film.tsx: lines are found by "id"; a shot = [start, component of time].
import React from "react";
import { AbsoluteFill, Audio, getInputProps, staticFile, useCurrentFrame } from "remotion";
import tlIg from "../../public/dog2/timeline.json";
import lipsIg from "../../public/dog2/lips.json";
import tlYt from "../../public/dog2yt/timeline.json";
import lipsYt from "../../public/dog2yt/lips.json";
import { Stage, Cam, camMove, clamp, ease, easeOut, lerp, lipAt } from "../hq/core";
import { Actor, TouchHand } from "../hq/body";
import * as FX from "../hq/fx";
import { Bucket, Cabin, Check, Cuffs, DECK, DUSK, Dog, Drip, Footage, Jetty, LAMP, Lake, Pour, Poster, Scrap, Splash, WL } from "./sets";
const YT = !!getInputProps().yt, tl = YT ? tlYt : tlIg, lips = YT ? lipsYt : lipsIg;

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
const CARRY = { lean: -2, sh: 8, head: 4, R: { x: 50, y: 300, h: 80, s: "chest" as const, z: 1 as const, touch: "arm" as const }, L: { x: -50, y: 366, h: -80, s: "chest" as const, z: 1 as const, touch: "arm" as const } };
const HOLD = { sh: 8, head: 2, R: { x: -235, y: 330, h: 60, s: "grip" as const, z: 1 as const, touch: "hand" as const }, L: { x: 235, y: 330, h: -60, s: "grip" as const, z: 1 as const, touch: "hand" as const } };
// somebody holding a thing: the body, the thing, then the arms or hands again on top of it
const Holding: React.FC<{ thing: React.ReactNode } & React.ComponentProps<typeof Actor>> = ({ thing, ...p }) => <g><Actor {...p} />{thing}<TouchHand {...p} /></g>;
// Noah in the lake up to his chest, the dog in his arms: y = how deep
const Swimmer: React.FC<{ t: number; x: number; y?: number; dog?: boolean } & Partial<React.ComponentProps<typeof Actor>>> = ({ t, x, y = 2230, dog = true, ...p }) => { const b = Math.sin(t * 2.6) * 12; return <g>
  <Holding thing={dog && <Dog t={t} x={x + 205} y={y - 755 + b} s={0.84} mood="sad" held wet tilt={-5} />} who="NOAH" t={t} x={x} y={y + b} pose={{ lean: 4, sh: 16, head: -4, R: { x: -190, y: 210, h: 40, s: "open" }, L: { x: 250, y: 300, h: 80, s: "chest", z: 1, ...(dog && { touch: "hand" as const }) } }} emo="scared" shadow={false} {...D} {...p} {...say(t, "YOU")} />
  <Drip x={x} y={y - 1130 + b} w={190} h={190} t={t} n={8} /></g>; };

const GRAB = (g: number) => ({ lean: 26, crouch: 310, hip: 20, sh: 12, head: -8, feet: [-120, 150] as [number, number], R: { x: -150, y: 300, h: 20, s: "fist" as const }, L: { x: 292, y: 505 + g, h: 10, s: "fist" as const, z: 1 as const, u: 1.2, f: 1.2, fl: true, touch: "arm" as const } });
const O1 = f("drown", 0.52);
const Drown: React.FC<P> = ({ t, b }) => { const g = Math.sin(t * 7) * 8, cole = { who: "COLE" as const, t, x: 810, y: DECK + 10, pose: GRAB(g), emo: "furious" as const, face: -0.35, turn: -0.45, look: { x: -0.7, y: 0.6 }, ...D, ...say(t, "COLE") }; return <>
  <Stage cam={FX.kick(t, cuts(t, b, [[0, C(545, 950, 1.06, -1), C(555, 950, 1.12, 0)], [O1, C(690, 620, 1.65, 3), C(680, 610, 1.9, 5)]], 1.4), [0.05, O1])}>
    <Lake t={t} inWater={<><Swimmer t={t} x={255} face={0.35} turn={0.45} look={{ x: 0.7, y: -0.6 }} /><TouchHand {...cole} /><Splash x={420} y={WL + 60} t={t} n={12} /></>}><Jetty /><Actor {...cole} /></Lake>
  </Stage>
  <FX.Grade mood="golden" o={0.3} />
  <AbsoluteFill style={{ transform: "scale(0.72)", transformOrigin: "50% 200px" }}><FX.HookTitle t={t} l1="I SAVED HER DOG" l2="HE GOT $50,000" until={b} y={235} /></AbsoluteFill>
</>; };
const D1 = f("dived", 0.44);
const Dived: React.FC<P> = ({ t, a, b }) => <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(760, 1330, 1.5, 2), C(790, 1400, 1.75, 0)], [D1, C(440, 1280, 1.35, -2), C(440, 1260, 1.6, 0)]]), [D1])}>
    <Lake t={t} wl={t < D1 ? WL + 180 : WL} inWater={t > D1 && <Swimmer t={t} x={390} emo={[[0, "scared"], [D1 + 0.9, "worried"]]} face={0.2} turn={0.25} look={{ x: 0.3, y: -0.5 }} />}><Jetty />{t < D1 && <Poster x={800} y={DECK + 130} s={1.05} />}</Lake>
  </Stage>
  <FX.Grade mood={t < D1 ? "golden" : "cold"} o={0.35} />
  <FX.NameTag t={t} at={D1 + 0.1} until={b - 0.25} text="YOU" x={470} y={300} c="#E8842E" />
</>;
const B1 = f("bucket", 0.36), B2 = f("bucket", 0.6);
const BucketShot: React.FC<P> = ({ t, a, b }) => { const p = easeOut(t, B2 - 0.15, B2 + 0.25); return <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(600, 950, 1.1, 1), C(640, 930, 1.22, 0)], [B1, C(700, 800, 1.12, -2), C(700, 780, 1.22, 0)]]), [a + 0.3, B2])}>
    <Lake t={t} inWater={t < B1 && <Swimmer t={t} x={275} face={0.35} turn={0.45} emo={[[0, "shocked"], [a + 0.45, "sad"]]} look={{ x: 0.7, y: -0.7 }} dog={false} pose={{ lean: 8, sh: 14, head: -6, R: { x: -190, y: 210, h: 40, s: "open" }, L: { x: 300, y: 40, h: 110, s: "open", z: 1, fl: true } }} />}>
      <Jetty /><Holding thing={t < B1 && <Dog t={t} x={lerp(748, 808, ease(t, a, B1))} y={690} s={0.72} mood="growl" held wet />} who="COLE" t={t} x={t < B1 ? lerp(760, 820, ease(t, a, B1)) : 700} y={DECK + 60} s={0.94} pose={t < B1 ? CARRY : { lean: -4, sh: 26, head: 5, feet: [-104, 100], R: { x: -104, y: -308, h: 150, s: "open", z: 2 }, L: { x: 104, y: -308, h: -150, s: "open", z: 2 } }} emo="smug" face={t < B1 ? -0.3 : 0.1} turn={t < B1 ? -0.35 : 0.1} {...D} />
      {t >= B1 && <><g transform={`translate(700 ${lerp(150, 180, p)}) rotate(${lerp(8, 172, p)}) scale(1.12)`}><Bucket /></g>{p > 0.45 && <Pour x={700} y={258} t={t} h={900} />}<Dog t={t} x={1000} y={DECK - 300} s={0.7} mood="growl" wet /></>}</Lake>
  </Stage>
  <FX.Grade mood="golden" o={0.3} />
</>; };
const WetCole: React.FC<{ t: number; x: number; dog?: boolean } & Partial<React.ComponentProps<typeof Actor>>> = ({ t, x, dog = true, ...p }) => <g><Holding thing={dog && <Dog t={t} x={x} y={1015} s={0.76} mood="growl" held wet look={-0.6} />} who="COLE" t={t} x={x} pose={CARRY} emo="smug" face={-0.2} turn={-0.2} {...D} {...p} {...say(t, "COLE")} /><Drip x={x} y={560} w={330} h={620} t={t} n={16} /></g>;
const ColeShot: React.FC<P> = ({ t, a, b }) => { const w = ease(t, a - 0.2, a + 0.55); return <>
  <Stage cam={cuts(t, b, [[a, C(560, 900, 1.08, 1), C(500, 880, 1.24, 0)]])}>
    <Lake t={t} view="bank" behind={<FX.HeartBits x={560} y={760} t={t} at={f("cole", 0.55)} n={12} />}><Actor who="NORA" t={t} x={lerp(-160, 300, w)} pose={[[0, "stand"], [a + 0.4, "handsClasped"]]} walk={w < 1 ? 1 : 0} emo={[[0, "worried"], [s("cole"), "shocked"], [f("cole", 0.45), "love"]]} tears={t > f("cole", 0.5)} face={0.3} turn={0.35} {...D} {...say(t, "NORA")} /><WetCole t={t} x={790} /></Lake>
  </Stage>
  <FX.Grade mood="golden" o={0.4} />
  <FX.NameTag t={t} at={a + 0.5} until={b - 0.25} text="NORA, YOUR CRUSH" x={420} y={330} c="#F0708F" />
</>; };
const ForYou: React.FC<P> = ({ t, a, b }) => <>
  <Stage cam={cuts(t, b, [[a, face(560, 610, 1.6, -2), face(560, 600, 1.85, 0)]])}><Lake t={t} view="bank"><WetCole t={t} x={560} dog={false} pose="handOnChest" emo={[[0, "sad"], [a + 0.35, "love"], [f("foryou", 0.75), "smug"]]} face={-0.15} turn={-0.25} /></Lake></Stage>
  <FX.Grade mood="golden" o={0.4} />
</>;
const M1 = f("money", 0.55), BITE = M1 + 0.62; // Biscuit bites the corner off the cheque he doesn't deserve
const Thief: React.FC<{ t: number }> = ({ t }) => { const u = clamp((t - M1 - 0.12) / (BITE - M1 - 0.12)), v = clamp((t - BITE) / 0.28), x = v ? lerp(560, 500, v) : lerp(330, 560, u), y = v ? lerp(1172, 1310, v * v) : lerp(1330, 1172, Math.sin(u * Math.PI / 2) ** 2); return <g><Dog t={t} x={x} y={y} s={0.78} mood={t > BITE + 0.5 ? "happy" : "growl"} look={1} r={v < 1 ? lerp(-4, 8, u) * (1 - v) : 0} tilt={v === 1 ? Math.sin(t * 17) * 12 * clamp(1 - (t - BITE - 0.28) / 0.6) : 0} wag={1.2} />{t >= BITE && <g transform={`translate(${x} ${y - 50}) rotate(${v === 1 ? Math.sin(t * 17) * 12 * clamp(1 - (t - BITE - 0.28) / 0.6) : 0}) scale(0.95)`}><Scrap /></g>}</g>; };
const Money: React.FC<P> = ({ t, a, b }) => <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(540, 900, 1.12, 1), C(540, 880, 1.22, 0)], [M1, C(540, 900, 1.02, -1), C(540, 885, 1.08, 0)]]), [a + 0.15, M1, BITE])}>
    <Lake t={t} view="bank">{t < M1 ? <Holding thing={<g transform={`translate(540 1040) rotate(-3) scale(${lerp(0.6, 0.86, easeOut(t, a, a + 0.3))})`}><Check /></g>} who="HALE" t={t} x={540} pose={HOLD} emo="happy" face={0.1} turn={0.1} {...D} {...say(t, "DAD")} />
      : <><Actor who="HALE" t={t} x={250} pose={[[0, "stand"], [M1 + 0.1, "cheer"]]} emo="happy" face={0.25} turn={0.3} {...D} {...say(t, "DAD")} /><Holding thing={<g transform="translate(780 1030) rotate(4) scale(0.8)"><Check torn={t >= BITE} /></g>} who="COLE" t={t} x={780} pose={HOLD} emo={[[0, "smug"], [BITE, "shocked"], [BITE + 0.45, "angry"]]} face={-0.2} turn={[[0, -0.2], [BITE, -0.35]]} {...(t > BITE && { look: { x: -0.6, y: 0.7 } })} {...D} />{t > M1 + 0.12 && <Thief t={t} />}</>}</Lake>
  </Stage>
  <FX.Grade mood="golden" o={0.45} />
  <FX.NameTag t={t} at={a + 0.15} until={M1 - 0.25} text="HER DAD" x={600} y={335} c="#4E8A5A" />
</>;
const K1 = f("kiss", 0.42);
const Kiss: React.FC<P> = ({ t, a, b }) => t < K1 ? <>
  <Stage cam={cuts(t, b, [[a, C(560, 700, 1.5, 1), C(570, 680, 1.7, 0)]])}><Lake t={t} view="bank" behind={<FX.HeartBits x={560} y={520} t={t} at={a + 0.35} n={14} />}><Actor who="COLE" t={t} x={690} pose="handsPockets" emo="smug" face={0.1} turn={0.1} {...D} /><Drip x={690} y={560} w={330} h={620} t={t} n={14} /><Actor who="NORA" t={t} x={lerp(380, 480, easeOut(t, a, a + 0.4))} y={1640} pose="hug" emo="love" face={0.4} turn={0.8} {...D} />{t > a + 0.5 && <g transform={`translate(766 620) rotate(-18) scale(${0.62 * easeOut(t, a + 0.5, a + 0.7)})`}><path d="M-34 0Q-16 -22 0 -10Q16 -22 34 0Q0 8 -34 0ZM-30 7Q0 14 30 7Q0 34 -30 7Z" fill="#E8305E" /></g>}</Lake></Stage>
  <FX.Grade mood="golden" o={0.55} />
</> : <>
  <Stage cam={FX.kick(t, cuts(t, b, [[K1, C(470, 1290, 1.3, -2), C(470, 1260, 1.62, 0)]]), [K1])}><Lake t={t} inWater={<Swimmer t={t} x={430} y={2260} emo="sad" tears face={0.2} turn={0.25} dog={false} pose={{ lean: 6, sh: 20, head: 2, R: { x: -190, y: 210, h: 40, s: "open" }, L: { x: 240, y: 30, h: 100, s: "grip", z: 1, fl: true } }} />}><Jetty /></Lake></Stage>
  <FX.Grade mood="cold" o={0.75} />
</>;
const Scratch: React.FC<P> = ({ t, a, b }) => { const c = f("scratch", 0.6); return <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(520, 850, 1.02, 0), C(530, 850, 1.12, 0)], [c, C(575, 1230, 2.0, 2), C(575, 1240, 2.4, 0)]]), [c])}><Cabin t={t} paws>{t < c && <Actor who="NOAH" t={t} x={200} pose="slump" emo={[[0, "sad"], [c - 0.35, "shocked"]]} face={0.2} turn={[[0, -0.1], [c - 0.4, 0.45]]} {...N} />}</Cabin></Stage>
  <FX.Grade mood="night" o={0.45} />
  <FX.TimeCard t={t} at={a + 0.05} until={a + 1.25} text="2 A.M." y={290} />
</>; };
const Found: React.FC<P> = ({ t, a, b }) => <>
  <Stage cam={cuts(t, b, [[a, C(530, 1190, 1.3, 1), C(520, 1170, 1.5, 0)]])}><Cabin t={t} k={ease(t, a - 0.3, a + 0.15)} behind={<FX.HeartBits x={520} y={1000} t={t} at={f("found", 0.5)} n={10} />}><Actor who="NOAH" t={t} x={310} pose={KNEEL} emo={[[0, "shocked"], [f("found", 0.35), "love"]]} face={0.3} turn={0.45} {...N} {...say(t, "YOU")} /><Dog t={t} x={690} y={1270 - Math.abs(Math.sin(t * 8)) * 20} s={0.86} mood="happy" tilt={-8} look={-0.8} /></Cabin></Stage>
  <FX.Grade mood="golden" o={0.45} />
</>;
const Why: React.FC<P> = ({ t, a, b }) => { const w = ease(t, a - 0.1, a + 0.45), gr = f("why", 0.42), bk = easeOut(t, gr + 0.1, gr + 0.35); return <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(560, 850, 1.08, -1), C(575, 880, 1.22, 0)]]), [a + 0.05, gr + 0.05])}><Cabin t={t} k={1} police>
    <Actor who="COLE" t={t} x={850 + 40 * bk} pose={[[0, "crossArms"], [gr + 0.1, UP]]} emo={[[0, "smug"], [gr + 0.05, "scared"]]} face={-0.2} turn={-0.25} {...(t > gr && { look: { x: -0.7, y: 0.8 } })} {...N} />
    <Actor who="NORA" t={t} x={lerp(60, 330, w)} pose={[[0, "stand"], [a + 0.45, "handsOnHips"]]} walk={w < 1 ? 1 : 0} emo={[[0, "worried"], [s("why"), "angry"]]} face={-0.2} turn={-0.2} {...N} {...say(t, "NORA")} />
    <Dog t={t} x={620 + 30 * bk} y={1290 - Math.sin(bk * Math.PI) * 50} s={0.78} mood={t > gr ? "growl" : "alert"} look={t > gr ? 1 : -0.7} wag={t > gr ? 0 : 0.6} />
  </Cabin></Stage>
  <FX.Grade mood="emergency" o={0.35} />
</>; }; // Biscuit knows who tried to drown him
const Stole: React.FC<P> = ({ t, a, b }) => { const c = f("stole", 0.6); return <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(480, 850, 1.06, 2), C(480, 835, 1.14, 0)], [c, face(700, 600, 1.75, -4), face(700, 595, 2.0, -5)]], 1.4), [c])}><Cabin t={t} k={1} police><Actor who="COLE" t={t} x={700} seed={4} pose="pointAt" emo={[[0, "angry"], [s("stole") + 0.1, "furious"]]} face={-0.3} turn={-0.35} {...N} {...say(t, "COLE")} /></Cabin></Stage>
  <FX.Grade mood="emergency" o={0.4} />
</>; };
const Pulled: React.FC<P> = ({ t, a, b }) => <>
  <Stage cam={cuts(t, b, [[a, C(515, 915, 1.22, 1), C(520, 905, 1.34, 0)]])}><Cabin t={t} k={1} police><Actor who="NOAH" t={t} x={400} pose={[[0, "stand"], [a + 0.1, "handOnChest"]]} emo="worried" face={0.25} turn={0.3} {...N} {...say(t, "YOU")} /><Dog t={t} x={720} y={1290} s={0.8} mood="sad" wag={0.2} look={-0.8} /></Cabin></Stage>
  <FX.Grade mood="cold" o={0.4} />
</>;
const W1 = f("wet", 0.12), W2 = f("wet", 0.6); // what she remembers: him, dripping, with her dog in his arms
const Wet: React.FC<P> = ({ t, a, b }) => t >= W1 && t < W2 ? <>
  <Stage cam={cuts(t, W2, [[W1, C(560, 760, 1.32, -2), C(560, 740, 1.5, -1)]])}><Lake t={t} view="bank" behind={<FX.HeartBits x={560} y={520} t={t} at={W1 - 0.4} n={10} />}><WetCole t={t} x={560} /></Lake></Stage>
  <FX.Grade mood="golden" o={0.6} />
  <AbsoluteFill style={{ boxShadow: "inset 0 0 220px 90px #FFF6E4" }} />
</> : <>
  <Stage cam={cuts(t, b, [[a, face(500, 740, 1.6, 1), face(500, 735, 1.85, 0)]])}><Cabin t={t} k={1} police><Actor who="NORA" t={t} x={500} pose="stand" emo="sad" tears face={-0.2} turn={[[0, -0.2], [f("wet", 0.6), -0.05]]} {...N} {...say(t, "NORA")} /></Cabin></Stage>
  <FX.Grade mood="cold" o={0.5} />
</>;
const UP = { sh: 26, head: 2, R: { x: -210, y: -60, h: 190, s: "open" as const, z: 1 as const }, L: { x: 210, y: -60, h: -190, s: "open" as const, z: 1 as const } };
const Hands: React.FC<P> = ({ t, a, b }) => { const sl = e("hands") + 0.1, gd = a + 0.42, g = easeOut(t, gd, gd + 0.22); return <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(560, 900, 1.08, -1), C(540, 880, 1.2, 0)], [sl, C(540, 1130, 1.3, 0), C(540, 1160, 1.7, 0)]]), [a + 0.1, gd + 0.15])}><Cabin t={t} k={1} police front={t < sl && <Cuffs x={lerp(1400, 800, easeOut(t, a, a + 0.3)) + 150 * easeOut(t, gd + 0.1, gd + 0.3)} y={960 - 60 * easeOut(t, gd + 0.1, gd + 0.3)} t={t} s={1.15} />}>{t < sl ? <><Actor who="NOAH" t={t} x={360} pose={[[0, "stand"], [a + 0.1, UP]]} emo="scared" face={0.25} turn={0.3} look={{ x: 0.6, y: 0.4 }} {...N} />{t > gd && <Dog t={t} x={lerp(180, 560, g)} y={1262 - Math.sin(g * Math.PI) * 130} s={0.86} mood="growl" look={1} wag={0} />}</> : <Dog t={t} x={540} y={1240} s={1.1} mood="alert" wag={0.3} />}</Cabin></Stage>
  <FX.Grade mood={t < sl ? "emergency" : "cold"} o={0.4} />
</>; };
const Q1 = f("cam", 0.45);
const CamShot: React.FC<P> = ({ t, a, b }) => <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(545, 1130, 1.35, 1), C(545, 1110, 1.5, 0)], [Q1, C(540, 1230, 1.9, -2), C(535, 1262, 3.4, 0)]]), [a + 0.1, Q1])}><Cabin t={t} k={1} police>{t < Q1 ? <><Actor who="SAM" t={t} x={400} s={1.05} pose={{ lean: 6, sh: 14, head: 4, L: { x: 200, y: 160, h: 60, s: "open", z: 1 } }} emo="worried" face={0.2} turn={0.3} {...N} /><Dog t={t} x={730} y={1270} s={0.82} mood="alert" look={-0.7} wag={0.6} /></> : <Dog t={t} x={540} y={1240} s={1.1} mood="alert" wag={0.3} />}</Cabin></Stage>
  <FX.Grade mood="cold" o={0.3} />
  <FX.NameTag t={t} at={a + 0.05} until={Q1 - 0.3} text="TOBY, HER BROTHER" x={440} y={430} c="#8E6BD8" />
</>;
const F1 = f("filmed", 0.45);
const Filmed: React.FC<P> = ({ t, a, b }) => t < F1 ? <Footage t={t} clip={0} k={clamp((t - a) / (F1 - a))} /> : <Footage t={t} clip={1} k={clamp((t - F1) / (b - F1))} />;
const Please: React.FC<P> = ({ t, a, b }) => <>
  <Stage cam={cuts(t, b, [[a, face(540, 1000, 1.7, 1), face(540, 990, 2.05, 0)]], 0.7)}><Cabin t={t} k={1} police><Actor who="SAM" t={t} x={540} s={1.05} pose="handsClasped" emo="sad" tears face={-0.1} turn={-0.12} look={{ x: -0.3, y: -0.5 }} {...N} {...say(t, "TOBY")} /></Cabin></Stage>
  <FX.Grade mood="cold" o={0.5} />
</>;
const Cut: React.FC<P> = ({ t, a, b }) => { const c = f("cut", 0.58); return <>
  <Stage cam={cuts(t, b, [[a, C(530, 1120, 1.2, -1), C(530, 1110, 1.32, 0)], [c, C(550, 1100, 1.28, 1), C(555, 1090, 1.36, 0)]], 0.8)}><Cabin t={t} k={1} police><Actor who="SAM" t={t} x={860} s={1.05} pose="handsClasped" emo={[[0, "sad"], [f("cut", 0.35), "worried"]]} tears face={-0.3} turn={-0.4} {...N} />
    <Holding thing={<Dog t={t} x={590} y={1270} s={0.8} mood="alert" look={t > c ? -0.8 : 0.6} wag={0.5} />} who="NOAH" t={t} x={270} pose={{ ...KNEEL, L: { x: 262, y: 175, h: 80, s: "open", z: 1, touch: "hand" as const } }} emo={[[0, "worried"], [c, "sad"]]} face={0.35} turn={[[0, 0.45], [c, 0.1]]} {...N} {...say(t, "YOU")} /></Cabin></Stage>
  <FX.Grade mood="cold" o={0.35} />
</>; }; // his hand is on the camera, so you see WHAT gets cut
const Vote: React.FC<P> = ({ t, a, b }) => { const q = f("vote", 0.22), r = f("vote", 0.78), see = r + 0.4; return <>
  <Stage cam={cuts(t, b, [[a, C(540, 800, 1.04, 0), C(545, 790, 1.08, 0)], [q, C(560, 800, 1.06, 1), C(560, 795, 1.1, 0)], [r, C(545, 800, 1.04, 0), C(545, 795, 1.07, 0)]], 0.7)}>
    <Cabin t={t} k={1} police front={t > q && t < r && <Cuffs x={lerp(1400, 900, easeOut(t, q, q + 0.3))} y={1100} t={t} s={0.8} />}>
      <Actor who="COLE" t={t} x={880} seed={3} pose="crossArms" emo={[[0, "worried"], [q, "smug"], [see, "shocked"], [see + 0.5, "scared"]]} face={-0.25} turn={[[0, -0.3], [see, -0.4]]} {...(t > see && { look: { x: -0.7, y: 0.9 } })} {...N} /><Actor who="NOAH" t={t} x={510} pose={[[0, "fists"], [q, UP], [r, "stand"]]} emo={[[0, "determined"], [q, "worried"], [r, "determined"]]} face={0.1} turn={[[0, 0.2], [r, 0]]} {...N} /><Actor who="SAM" t={t} x={165} s={0.98} pose="handsClasped" emo="worried" tears={t < q} face={0.25} turn={0.35} {...N} /><Dog t={t} x={690} y={1215} s={0.68} mood={t > q && t < r ? "growl" : "alert"} look={t > q ? 1 : 0} wag={0.5} />
    </Cabin>
  </Stage>
  <FX.Grade mood="golden" o={0.3} />
  {YT ? <FX.Slam t={t} at={f("vote", 0.72)} until={b + 1} text="WHAT WOULD YOU DO?" c="#FFD23F" y={235} /> : <FX.VoteCards t={t} at={a - 0.45} a={["PLAY IT NOW", "her brother is caught"]} b={["GO TO JAIL", "her brother is safe"]} />}
  <AbsoluteFill style={{ transform: "translateY(-290px)" }}><FX.FollowPill t={t} at={r - 0.1} text={YT ? "Subscribe for Part 2" : "Follow for Part 2"} /></AbsoluteFill>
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
      <Audio src={staticFile(YT ? "dog2yt/mix.wav" : "dog2/mix.wav")} />
    </AbsoluteFill>
  );
};
