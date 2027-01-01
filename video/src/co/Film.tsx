// "My Bully Doesn't Know I'm His Coach", Part 1 (misterwhatif, HQ style): shots, cuts, acting, camera. Same pattern as ../pt/Film.tsx; the stop is hq/catchtest.tsx.
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import tl from "../../public/coach1/timeline.json";
import lips from "../../public/coach1/lips.json";
import { Actor, FIT, Hand, PUNCH_LANDS, Pose } from "../hq/body";
import { Cam, INK, Plane, Stage, camMove, clamp, dark, ease, easeOut, lerp, lipAt } from "../hq/core";
import { Blow, Gust, Smear, braced, calm, flurry, guard, punch, shove, skid, sunk, sway, trunk, twist, yanked } from "../hq/fight";
import * as FX from "../hq/fx";
import { BigFaces, SKIN } from "../hq/head";
import { Brock, GOLD, Leo, VIOLET, You, gl } from "./cast";
import { Bag, Belt, Bucket, Cash, Changer, Contract, DEN, Dad, Den, Fight, GYM, Gym, LAMP, Mic, Puddle, Ring2, Room, Splash, T, Towel, Wall } from "./sets";

type Line = { id: string; scene: string; who: string; text: string; start: number; end: number };
const L = tl.lines as Line[];
const li = (id: string) => { const l = L.find((x) => x.id === id); if (!l) throw new Error(`no line "${id}"`); return l; };
const s = (id: string) => li(id).start, e = (id: string) => li(id).end, f = (id: string, k: number) => lerp(s(id), e(id), k);
const pre = (id: string) => { const i = L.indexOf(li(id)); return i ? (L[i - 1].end + L[i].start) / 2 : 0; };
const say = (t: number, who: string) => L.some((l) => l.who === who && t >= l.start && t <= l.end) ? { talk: true, lip: lipAt(lips, Math.round(t * 30)) } : { talk: false };
const C = (x: number, y: number, z: number, r = 0): Cam => ({ x, y, z, r });
const face = (x: number, y: number, z: number, r = 0) => C(x, y + 150 / z, z, r);
const cuts = (t: number, end: number, segs: [number, Cam, Cam?][], shake = 1): Cam => {
  let k = 0; segs.forEach((g, i) => { if (t >= g[0]) k = i; });
  const [a, A, B = { ...A, z: A.z * 1.07 }] = segs[k];
  return FX.handheld(t, camMove(t, a, k + 1 < segs.length ? segs[k + 1][0] : end, A, B, (x, p, q) => clamp((x - p) / Math.max(0.1, q - p))), shake, k);
};
type P = { t: number; a: number; b: number };
export const duration = e("vote") + 1.2;
const G = { light: GYM }, N = { light: LAMP };
// ---------- key seconds ----------
export const K1 = f("punch", 0.55), HIT1 = e("secret") + 0.2; // he shows the glove; the punch lands
const GO = s("foot") - 0.06, CUT = e("foot") - 0.24; // your face, then the whole fight from the side
const HA = e("foot") + 0.14, HB = e("hook") + 0.14, HC = e("over") + 0.14, HD = HC + 0.46, HE = HD + 0.46; // he lands nothing: you call each blow, then he goes wild
const BAG = HE + 0.24, BACK = BAG + 1.0, HF = BACK + 0.55, NEAR = HF + 0.24, WIDE = NEAR + 0.75, SWING = WIDE + 0.45, FLICK = SWING + 0.55, SLIDE = FLICK + 0.25, DROP = SLIDE + 0.78; // the bag pays; the new punch; caught; his other fist; away; the bucket
export const KEYS = { HIT1, GO, HA, HB, HC, HD, HE, BAG, HF, FLICK, SLIDE, DROP, BUZZ: f("calls", 0.52) };

const TowelOn: React.FC<{ t: number; at: number; x: number; y: number; from: [number, number]; r?: number; s?: number }> = ({ t, at, x, y, from, r = 0, s: z = 1 }) => { const k = clamp((t - at) / 0.26); return <g transform={`translate(${lerp(from[0], x, k)} ${lerp(from[1], y, k) - Math.sin(k * Math.PI) * 130})`}><Towel s={z} r={r + (1 - k) * -200} /></g>; };
const Title: React.FC<{ t: number }> = ({ t }) => <AbsoluteFill style={{ transform: "scale(0.8)", transformOrigin: "50% 200px" }}><FX.HookTitle t={t} l1="MY BULLY DOESN'T KNOW" l2="I'M HIS COACH" until={HIT1 - 0.1} y={250} c="#FFD21F" /></AbsoluteFill>;
// 1. the jab flies and stops at your nose, and you look bored
const J = 0.42;
const air = (t: number) => (t < J ? 0 : Math.exp(-5 * (t - J)) * Math.cos((t - J) * 16)); // its wind moves you a little
const UP = 105, gk = (k: ReturnType<typeof flurry>): ReturnType<typeof flurry> => k.map(([at, p]) => [at, gl(p)]);
const jab = gk(flurry([[J, "straight"]], undefined, UP)), cocked: Partial<Pose> = { lean: -5, hip: 14, sh: 10, head: -5, feet: [-110, 96], R: { x: -150, y: 410, h: 0, s: "glove" }, L: { x: 62, y: 235, h: 0, s: "glove", z: 1 }, move: "snap" };
const Punch: React.FC<P> = ({ t, a, b }) => <><Stage cam={FX.kick(t, cuts(t, b, [[a, C(590, 830, 1.0, -2), C(600, 825, 1.06, -1)], [K1, face(275, 625, 1.55, 3), face(280, 620, 1.68, 1)]]), [J])}>
  <Gym t={t} sign={false}><g transform={`rotate(${air(t) * 2.4} 1010 1690)`}><You t={t} x={1010} face={-0.4} turn={-0.35} look={{ x: -0.7, y: 0.2 }} pose="handsPockets" emo="neutral" {...G} /></g>
    <Smear on={t > J - 0.16 && t < J + 0.04} draw={(q) => <Brock t={t - q} shadow={!q} x={t < K1 ? 105 : 210} s={1.04} face={t < K1 ? trunk(t - q, [[J, "straight"]]) : 0.35} turn={0.5} pose={t < K1 ? jab : cocked} emo="smug" {...G} {...say(t, "BROCK")} />} /><Gust t={t} at={J} x={900} y={720} s={1.1} /></Gym></Stage><FX.Grade mood="golden" o={0.3} /><Title t={t} /></>;
// 2. story time stands still: the glove grows, you don't even blink; then it lands
const Glove: React.FC<{ x: number; y: number; z: number; r?: number }> = ({ x, y, z, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${z})`} stroke={INK} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round">
  <path d="M-150 150L-420 560H-60L60 190Z" fill={"#E09B74"} /><path d="M-190 90L-70 205L-120 275L-250 160Z" fill="#FFFFFF" /><path d="M-196 96C-250 -40 -190 -190 -40 -214C90 -234 190 -150 196 -20C200 90 130 190 10 212C-80 228 -160 180 -196 96Z" fill={GOLD} />
  <path d="M-120 -130Q-30 -196 80 -160" fill="none" stroke="#FFF3B8" strokeWidth={28} /><path d="M196 -20C200 90 130 190 10 212C-80 228 -160 180 -196 96C-90 150 110 130 196 -20Z" fill={dark(GOLD, 0.28)} stroke="none" /><path d="M-130 60C-60 -10 40 0 70 50C90 96 20 130 -40 128C-90 126 -140 110 -130 60Z" fill={GOLD} /><path d="M-90 52Q-30 16 30 46" fill="none" stroke="#FFF3B8" strokeWidth={14} /></g>;
const Secret: React.FC<P> = ({ t, a, b }) => { const c = HIT1 - 0.1, u = clamp((t - a) / (c - a)), k = u < 0.86 ? 0.5 * u : 0.43 + 0.57 * ((u - 0.86) / 0.14) ** 2, wet = ease(t, HIT1 + 0.22, HIT1 + 0.75), px = shove(t, HIT1, 60);
  if (t < c) return <><Stage cam={cuts(t, c, [[a, C(560, 745, 1.75, 1), C(555, 735, 2.05, 0)]], 0.5)}><Gym t={a + (t - a) * 0.15} sign={false} front={<Glove x={lerp(110, 520, k)} y={lerp(1060, 720, k)} z={lerp(0.42, 1.25, k)} r={lerp(-8, 4, k)} />}>
    <You t={t} x={575} face={-0.2} turn={-0.28} look={{ x: -0.5, y: 0.25 }} pose="handsPockets" emo={[[0, "neutral"], [f("secret", 0.55), "smug"]]} {...G} /></Gym></Stage><FX.Grade mood="cold" o={0.28} /><Title t={t} /></>;
  const reel: [number, Partial<Pose> | "handsPockets"][] = [[-9, "handsPockets"], [HIT1, { lean: -20, hip: 20, crouch: 16, head: -26, hx: -22, feet: [-150, 60], R: { x: -250, y: 200, h: -60, s: "open" }, L: { x: 250, y: 190, h: 60, s: "open", z: 1 }, move: "hit" }], [HIT1 + 0.5, { lean: 2, sh: 2 }]];
  return <><Stage cam={FX.kick(t, cuts(t, b, [[c, C(630, 960, 1.05, 0), C(680, 950, 1.1, 0)]]), [HIT1])}><Gym t={t} sign={false}>
    <Puddle x={930} y={1735} k={wet} /><Bucket x={1040} y={1700} tip={-1 * ease(t, HIT1 + 0.16, HIT1 + 0.36)} s={0.95} /><Splash x={1040} y={1640} t={t} at={HIT1 + 0.26} n={12} p={0.7} />
    <You t={t} x={885 + px} face={-0.5} turn={-0.45} pose={reel} emo={[[0, "smug"], [HIT1, "worried"], [HIT1 + 0.45, "neutral"]]} {...G} />
    <Brock t={t} x={225} s={1.04} face={twist(t, HIT1)} turn={0.5} pose={punch(HIT1, [372, -190])} emo={[[0, "furious"], [HIT1 + 0.35, "laugh"]]} {...G} /></Gym></Stage><FX.ImpactFrame t={t} at={HIT1} x={840} y={640} /><FX.Grade mood="golden" o={0.3} /></>; };
// 3. his towel lands on your head; under it you are smiling
const Clean: React.FC<P> = ({ t, a, b }) => { const c = f("clean", 0.62), up = ease(t, c + 0.55, c + 0.8); return <><Stage cam={FX.kick(t, cuts(t, b, [[a, C(520, 850, 1.14, 1), C(530, 840, 1.22, 0)], [c, C(800, 800, 1.5, -1), C(800, 790, 1.66, 0)]]), [c + 0.24])}><Gym t={t} sign={false}>
  <Puddle x={930} y={1735} k={1} /><Bucket x={1000} y={1700} tip={-1} s={0.95} />
  <You t={t} x={840} face={-0.3} turn={-0.3} pose="handsPockets" emo={[[0, "neutral"], [c + 0.3, "smug"]]} {...G} />
  {t < c && <Brock t={t} x={300} s={1.04} face={0.45} turn={0.4} pose={[[0, { lean: -3, sh: 6, feet: [-110, 100], R: { x: -160, y: 322, h: 38, s: "glove" }, L: { x: 190, y: 60, h: 130, s: "glove", z: 1, hs: 1.2 } }], [c - 0.12, { lean: 10, sh: 8, feet: [-110, 100], R: { x: -160, y: 322, h: 38, s: "glove" }, L: { x: 370, y: -10, h: 96, s: "glove", z: 1, hs: 1.3 }, move: "snap" }]]} emo="smug" {...G} {...say(t, "BROCK")} />}
  {t > a && t < c && <g transform={`translate(${lerp(650, 760, ease(t, c - 0.12, c))} ${lerp(800, 770, ease(t, c - 0.12, c))})`}><Towel s={0.7} r={Math.sin(t * 7) * 6} /></g>}
  {t >= c && <TowelOn t={t} at={c} x={832} y={lerp(590, 548, up)} from={[700, 790]} s={1.02} />}</Gym></Stage><FX.Grade mood="golden" o={0.3} />
  <FX.NameTag t={t} at={a + 0.05} until={c - 0.05} text="BROCK" x={350} y={280} c={VIOLET} /><FX.NameTag t={t} at={c + 0.3} until={b} text="YOU" x={540} y={250} c="#E8842E" /></>; };
// 4. the same bully at night, polite
const PhoneStand: React.FC<{ t: number; loud?: number }> = ({ t, loud = 0 }) => <g><path d="M-330 380H330V900H-330Z" fill="#2A1658" stroke={INK} strokeWidth={8} /><g transform="translate(0 130) scale(0.82)"><Ring2 t={loud ? t : 0} text="COACH" c="#1F7A4D" /></g></g>;
const Night: React.FC<P> = ({ t, a, b }) => { const c = f("night", 0.5); return <><Stage cam={cuts(t, b, [[a, C(560, 930, 1.04, 1), C(540, 900, 1.16, 0)], [c, C(610, 880, 1.5, -2), C(600, 870, 1.66, 0)]])}><Den t={t}>
  <Brock t={t} x={350} s={1.04} face={0.45} turn={0.4} look={{ x: 0.7, y: 0.5 }} pose={[[0, guard], [a + 0.5, { ...guard, lean: 14, crouch: 40 }]]} emo="determined" light={DEN} /><g transform="translate(830 1000)"><PhoneStand t={t} loud={1} /></g></Den></Stage>
  <FX.NameTag t={t} at={a + 0.1} until={c - 0.05} text="BROCK'S ROOM" x={540} y={300} c="#C83FA8" /></>; };
const Left: React.FC<P> = ({ t, a, b }) => <><Stage cam={cuts(t, b, [[a, C(540, 950, 1.12, -1), C(540, 920, 1.24, 0)]], 0.7)}><Room t={t} front={<><g transform="translate(395 1150) scale(1.0)"><Changer t={t} loud={t > s("left") && t < e("left") ? 1 : 0.1} /></g><g transform="translate(850 1130) scale(1.1)"><Mic /></g></>}>
  <You t={t} x={690} y={1800} face={-0.1} turn={0.12} look={{ x: -0.1, y: 0.5 }} pose="handsPockets" emo={[[0, "smug"], [f("left", 0.6), "determined"]]} {...N} {...say(t, "COACH")} /></Room></Stage>
  <FX.NameTag t={t} at={a + 0.05} until={b} text="YOU, IN HIS EAR" x={540} y={225} c="#E8842E" /></>;
const Yes: React.FC<P> = ({ t, a, b }) => { const nod = Math.sin((t - a) * 15) * 9; return <Stage cam={cuts(t, b, [[a, C(590, 850, 1.17, 2), C(590, 830, 1.27, 0)]])}><Den t={t}>
  <Brock t={t} x={430} s={1.04} face={0.35} turn={0.35} look={{ x: 0.5, y: 0.5 }} pose={{ lean: 12 + nod * 0.4, sh: 14, head: 6 + nod, hip: -8, feet: [-60, 56], R: { x: -40, y: 170, h: 150, s: "glove", z: 1, hs: 1.15 }, L: { x: 60, y: 176, h: 200, s: "glove", z: 1, hs: 1.15 } }} emo="happy" light={DEN} {...say(t, "BROCK")} /><g transform="translate(905 1060) scale(0.9)"><PhoneStand t={t} loud={1} /></g></Den></Stage>; };
// 5. Leo knows
const Why: React.FC<P> = ({ t, a, b }) => <><Stage cam={cuts(t, b, [[a, C(560, 1010, 1.18, 1), C(540, 990, 1.26, 0)], [f("why", 0.45), C(430, 1090, 1.62, -1), C(430, 1080, 1.76, 0)]])}><Room t={t}>
  <You t={t} x={800} face={-0.35} turn={-0.4} look={{ x: -0.6, y: 0.5 }} pose="handsPockets" emo="neutral" {...N} />
  <Leo t={t} x={350} s={1.02} face={0.45} turn={0.45} look={{ x: 0.5, y: -0.5 }} pose={[[0, "fists"], [f("why", 0.45), { ...(({ lean: 6, sh: 20, head: -6, R: { x: -140, y: 400, h: -4, s: "fist" }, L: { x: 262, y: 215, h: 96, s: "open", z: 1 }, move: "snap" }) as Partial<Pose>) }]]} emo="angry" {...N} {...say(t, "LEO")} /></Room></Stage>
  <FX.NameTag t={t} at={a + 0.1} until={f("why", 0.45) - 0.3} text="YOUR BROTHER" x={350} y={505} c="#E2574C" /></>;
const H1 = f("half", 0.3);
const Half: React.FC<P> = ({ t, a, b }) => t > f("half", 0.74) ? <Stage cam={cuts(t, b, [[f("half", 0.74), face(700, 670, 1.6, 2), face(700, 665, 1.74, 0)]])}><Room t={t}><You t={t} x={700} face={-0.2} turn={-0.2} look={{ x: -0.3, y: 0 }} pose="handsPockets" emo="smug" {...N} {...say(t, "YOU")} /></Room></Stage> : <Stage cam={cuts(t, b, [[a, C(540, 930, 1, -2), C(540, 950, 1.12, 0)]], 0.6)}><Room t={t}><g transform={`translate(${lerp(1500, 540, easeOut(t, a, a + 0.28))} 900) rotate(-3) scale(1.1)`}><Contract t={t} at={H1 + 0.15} /></g></Room></Stage>;
const PA = f("pays", 0.5);
const Pays: React.FC<P> = ({ t, a, b }) => t < PA ? <><Stage cam={cuts(t, b, [[a, face(700, 600, 1.42, -2), face(690, 590, 1.55, 0)]])}><Room t={t}><You t={t} x={700} face={-0.3} turn={-0.3} pose="handsPockets" emo="determined" {...N} {...say(t, "YOU")} /></Room></Stage>
  <FX.Slam t={t} at={f("pays", 0.24)} until={PA} text="$200,000" c="#3DDC84" y={290} /></>
  : <><Stage cam={cuts(t, b, [[PA, C(540, 960, 1.0, 1), C(540, 860, 1.25, 0)]], 0.6)}><Plane><rect x={-800} y={-400} width={2700} height={2900} fill="#D98F4E" />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M-800 ${-100 + i * 280}H1900`} stroke="#B8703A" strokeWidth={9} />)}<g transform="translate(540 770) rotate(-3) scale(3.1)"><rect x={-146} y={-166} width={292} height={330} fill="#FFFBEE" stroke={INK} strokeWidth={4} /><Dad /></g>{t > f("pays", 0.58) && <g transform={`translate(560 1225) rotate(-7) scale(${lerp(1.7, 1, easeOut(t, f("pays", 0.58), f("pays", 0.58) + 0.16))})`} stroke={INK} strokeWidth={9} strokeLinejoin="round"><path d="M-330 -75H250L340 0L250 75H-330Z" fill={GOLD} /><circle cx={264} r={18} fill="#D98F4E" /><T x={-50} y={42} s={116}>$100,000</T></g>}</Plane></Stage></>;
const Finds: React.FC<P> = ({ t, a, b }) => <Stage cam={cuts(t, b, [[a, C(430, 1120, 1.75, 2), C(430, 1110, 1.95, 0)]])}><Room t={t}><Leo t={t} x={430} s={1.02} face={0.35} turn={0.35} look={{ x: 0.5, y: -0.6 }} pose="handsClasped" emo="worried" {...N} {...say(t, "LEO")} /></Room></Stage>;
const Q1 = f("quits", 0.42);
const Quits: React.FC<P> = ({ t, a, b }) => t < Q1 ? <Stage cam={cuts(t, b, [[a, face(700, 680, 1.55, 1), face(700, 675, 1.7, 0)]])}><Room t={t}><You t={t} x={700} face={-0.25} turn={-0.25} pose="slump" emo="worried" {...N} {...say(t, "YOU")} /></Room></Stage>
  : <Stage cam={FX.kick(t, cuts(t, b, [[Q1, C(540, 660, 1.0, 0), C(540, 640, 1.14, 0)]], 0.5), [Q1 + 0.3])}><Gym t={t}><Leo t={t} x={330} face={0.1} pose="slump" emo="sad" look={{ x: 0.2, y: -0.9 }} {...G} /><You t={t} x={725} face={-0.1} pose="slump" emo="sad" look={{ x: -0.1, y: -0.9 }} {...G} /></Gym></Stage>;
// 6. the gym again, now it is Leo's turn
const lean2: Partial<Pose> = { lean: 20, hip: -20, crouch: 34, sh: 6, head: 2, feet: [-120, 110], R: { x: -160, y: 322, h: 38, s: "glove" }, L: { x: 150, y: 120, h: 190, s: "glove", z: 1, hs: 1.25 } };
const S1 = e("kid") + 0.3;
const Kid: React.FC<P> = ({ t, a, b }) => <><Stage cam={cuts(t, b, [[a, C(540, 1020, 1.12, 1), C(560, 1010, 1.22, 0)], [S1, C(540, 960, 0.98, 0), C(540, 965, 1.03, 0)]])}><Gym t={t} sign={false}>
  <Leo t={t} x={lerp(800, 985, ease(t, S1 - 0.35, S1 + 0.1))} face={-0.45} turn={-0.45} look={{ x: -0.6, y: -0.6 }} pose={[[0, { R: { x: -60, y: 200, h: 120, s: "chest" }, L: { x: 60, y: 200, h: -120, s: "chest" } }], [S1 - 0.35, { lean: -12, sh: 24, head: -8, R: { x: -60, y: 110, h: 150, s: "open", z: 1 }, L: { x: 60, y: 225, h: -110, s: "chest", z: 1 }, move: "snap" }]]} emo={[[0, "worried"], [S1 - 0.35, "scared"]]} {...G} />
  {t > S1 && <You t={t} x={lerp(1290, 790, easeOut(t, S1, S1 + 0.42))} face={-0.55} turn={-0.5} pose={t < S1 + 0.42 ? "stand" : "handsPockets"} walk={t < S1 + 0.4 ? 1.3 : 0} emo="neutral" {...G} />}
  <Brock t={t} x={lerp(285, 140, ease(t, S1 - 0.3, S1 + 0.05))} s={1.04} face={0.55} turn={0.5} look={{ x: 0.5, y: 0.6 }} pose={[[0, lean2], [S1 - 0.1, { ...gl(sunk), move: "snap" }]]} emo={[[0, "smug"], [S1 - 0.1, "furious"]]} {...G} {...say(t, "BROCK")} /></Gym></Stage><FX.Grade mood={t < S1 ? "golden" : "emergency"} o={0.3} /></>;
// 7. you taught him every one of these: you call them, he misses them (fight kit: hq/calmtest.tsx, research/calm-fighter-study-2027-01-01.md)
const BL: Blow[] = [[HA, "straight"], [HB, "hook"], [HC, "over"], [HD, "hook"], [HE, "straight"]];
const near = (t: number, hits: number[]) => hits.some((h) => t > h - 0.16 && t < h + 0.04);
const walkIn = (t: number) => BL.reduce((v, [h]) => v + 16 * easeOut(t, h - 0.2, h), 0);
const Foot: React.FC<P> = ({ t, a, b }) => <Stage cam={cuts(t, CUT, [[a, face(700, 660, 1.6, 1), face(695, 655, 1.72, 0)]], 0.5)}><Gym t={t} sign={false}><You t={t} x={730} face={-0.35} turn={-0.38} look={{ x: -0.7, y: 0.1 }} pose={calm} emo="neutral" {...G} {...say(t, "YOU")} /></Gym></Stage>;
// after a blow nobody leaves the arm out: both go back to their own way of standing before the next one
const rest = (keys: ReturnType<typeof flurry>, to: Partial<Pose>) => [...keys, ...BL.flatMap(([h], i) => i < BL.length - 1 && BL[i + 1][0] - h > 0.8 ? [[h + 0.3, { ...to, move: "snap" }] as (typeof keys)[0]] : [])].sort((a, b) => a[0] - b[0]);
const Duel: React.FC<P> = ({ t }) => { const st = walkIn(t); return <Stage cam={{ x: 490 + st, y: 930, z: 0.86 + 0.05 * ease(t, HC, HE) }}><Gym t={t} sign={false}>
  <Leo t={t} x={1075 + st * 0.5} y={1660} s={0.95} face={-0.4} turn={-0.4} pose={{ lean: -6, sh: 14, R: { x: -40, y: 200, h: 120, s: "chest" }, L: { x: 60, y: 200, h: -120, s: "chest" } }} emo={[[0, "scared"], [HB, "worried"], [HC + 0.1, "happy"]]} {...G} />
  <You t={t} x={885 + st} face={-0.55} turn={-0.45} pose={rest(sway(BL), calm)} emo="neutral" {...G} {...say(t, "YOU")} />
  <Smear on={near(t, BL.map((q) => q[0]))} draw={(q) => <Brock t={t - q} shadow={!q} x={-25 + st} s={1.04} face={trunk(t - q, BL)} turn={0.6} pose={gk(rest(flurry(BL, undefined, UP), guard))} emo="angry" {...G} />} />
  {BL.map(([h, k]) => k === "over" ? null : <Gust key={h} t={t} at={h} x={745 + st} y={720} s={1.15} />)}{BL.map(([h]) => <FX.Dust key={h} x={60 + st} y={1700} t={t} at={h - 0.08} s={0.55} dir={-1} c="#F0D3AE" />)}</Gym></Stage>; };
// he hits the bag behind you: so that is what the punch can do
const BH = BAG + 0.14;
const BagHit: React.FC<{ t: number }> = ({ t }) => { const u = Math.max(0, t - BH), sw = u ? 25 * Math.sin(Math.min(u * 3.1, 2.4)) * Math.exp(-0.5 * u) : 0; return <Stage cam={FX.kick(t, { x: 660, y: 860, z: 0.94 + 0.04 * u }, [BH])}><Gym t={t} sign={false}>
  <g transform="translate(0 0)"><Bag x={930} t={0} s={1.05} push={-sw} /></g>
  {u > 0.05 && Array.from({ length: 46 }, (_, i) => { const v = u - 0.05 - (i % 23) * 0.026, d = i % 2 ? 1 : -1; return v < 0 ? null : <circle key={i} cx={930 + sw * 14 - 90 + d * (i % 7) * 7 - v * 190 * (1 + (i % 3) * 0.5)} cy={Math.min(1700 - (i % 5) * 8, 790 - sw * 4 + 1500 * v * v)} r={9 + (i % 4) * 4} fill="#E9C98A" stroke={INK} strokeWidth={4} />; })}
  <Smear on={near(t, [BH])} draw={(q) => <Brock t={t - q} shadow={!q} x={75} s={1.04} face={trunk(t - q, [[BH, "straight"]])} turn={0.6} pose={gk(flurry([[BH, "straight"]], BH + 0.42, UP - 60))} emo="angry" {...G} />} />
  <FX.Shockwave x={850} y={800} t={t} at={BH} r={420} dur={0.35} />
  <You t={t} x={690} face={-0.2} turn={t < BH + 0.4 ? -0.3 : 0.35} look={t < BH + 0.4 ? undefined : { x: 0.7, y: -0.9 }} pose={sway([[BH, "kick"]])} emo="neutral" {...G} /></Gym>
</Stage>; };
// the new punch, and one bare hand
const palm: Partial<Pose> = { ...calm, lean: -3, L: { x: 205, y: 20, h: 172, s: "grip", z: 1, hs: 1.55 } }, down: Partial<Pose> = { ...calm, lean: 8, L: { x: 300, y: 330, h: 60, s: "open", z: 1, hs: 1.3 } };
const LH = { x: 385, y: -235, h: 110, s: "glove" as const, z: 1 as const }; // his left stays where you hold it
const STEP = 210, other: ReturnType<typeof flurry> = [[SWING - PUNCH_LANDS - 0.16, { ...braced, lean: 24, hip: 30, crouch: 46, head: 4, feet: [-190, 135], L: LH, R: { x: -230, y: -60, h: 200, s: "glove", z: -1 }, move: "snap" }], [SWING - PUNCH_LANDS, { ...braced, lean: 34, hip: 52, crouch: 60, head: 6, feet: [-230, 135], heel: [38, 0], L: { ...LH, x: 250, y: -235 }, R: { x: 350, y: -300, h: 95, s: "glove", z: 2 }, move: "punch" }]];
const under: Partial<Pose> = { ...palm, lean: -12, crouch: 190, hip: 26, head: 8, feet: [-120, 120], L: { ...palm.L!, x: 225, y: -165 }, move: "snap" };
const Catch: React.FC<{ t: number }> = ({ t }) => { const held = t > NEAR, strain = held && t < FLICK ? Math.sin(t * 46) * 4 : 0, fly = t > FLICK + 0.17 ? (t - FLICK - 0.17) * 4200 : 0;
  const cam = t > WIDE ? { x: 480, y: 930, z: 0.9 } : held ? { x: 790, y: 720, z: 2.0 + 0.22 * (t - NEAR) } : { x: 480, y: 930, z: 0.86 + 0.04 * ease(t, BACK, HF) };
  return <Stage cam={FX.kick(t, cam, [HF])}><Gym t={t} sign={false}>
    <Leo t={t} x={1085} y={1660} s={0.95} face={-0.4} turn={-0.4} pose={{ lean: -8, sh: 20, R: { x: -40, y: 200, h: 120, s: "chest" }, L: { x: 60, y: 200, h: -120, s: "chest" } }} emo={[[0, "scared"], [WIDE, "happy"]]} {...G} />
    <Smear on={near(t, [HF, SWING]) || fly > 0} draw={(q) => <Brock t={t - q} shadow={!q} x={-60 + STEP * (ease(t - q, SWING - 0.16, SWING) - ease(t - q, FLICK, FLICK + 0.14)) + strain - Math.max(0, fly - q * 4200)} s={1.04} face={trunk(t - q, [[HF, "straight"]])} turn={0.6} pose={gk([...flurry([[HF, "straight"]], undefined, 70), ...other, ...yanked(FLICK)])} emo={[[0, "angry"], [NEAR + 0.3, "shocked"], [SWING - 0.3, "angry"], [SWING + 0.25, "shocked"]]} {...G} />} />
    <Smear on={t > FLICK && t < FLICK + 0.2} draw={(q) => <You t={t - q} shadow={!q} x={905} face={-0.55} turn={-0.45} look={{ x: -0.6, y: 0 }} pose={[[-9, calm], [HF - 0.16, { ...palm, move: "snap" }], [SWING - 0.2, under], [SWING + 0.26, { ...palm, move: "snap" }], [FLICK, { ...down, move: "snap" }]]} emo="neutral" {...G} />} />
    <Gust t={t} at={HF} x={735} y={760} s={1.5} /><Gust t={t} at={SWING} x={800} y={640} s={1.2} /><FX.Shockwave x={700} y={1700} t={t} at={HF + 0.03} r={900} flat={0.16} dur={0.5} /></Gym></Stage>; };
// away over the floor; the tower of buckets answers last
const low: Partial<Pose> = { ...gl(braced), lean: 24, crouch: 285, head: -14, feet: [-235, 165], R: { x: -70, y: 430, h: 0, s: "glove", z: -1 }, L: { x: 150, y: 350, h: 0, s: "glove", z: 1 } };
const Away: React.FC<{ t: number }> = ({ t }) => { const v = Math.exp(-5.3 * (t - SLIDE)), q = clamp((t - DROP) / 0.3), bonk = t < DROP + 0.3 ? 0 : Math.exp(-7 * (t - DROP - 0.3)) * Math.cos(22 * (t - DROP - 0.3)), wob = Math.sin(Math.max(0, t - SLIDE - 0.45) * 30) * 5 * clamp((t - SLIDE - 0.45) * 5) * (1 - q);
  return <Stage cam={FX.kick(t, { x: 520 + 50 * v, y: 1010, z: 1.02 + 0.22 * v }, [DROP + 0.3])}><Gym t={t} sign={false} dx={(skid(t, SLIDE, 1900) % 380)}>
    <g transform={`translate(${-1900 * v} 0)`}><Shelf x={205} />{q <= 0 && <g transform={`translate(205 810) rotate(${wob})`}><Bucket x={0} y={0} s={1.15} /></g>}</g>
    {Array.from({ length: 7 }, (_, i) => <FX.Dust key={i} t={t} at={SLIDE + i * 0.055} x={690 + 190 * v + i * 58} y={1700} s={0.95 - i * 0.09} dir={1} c="#F0D3AE" />)}
    <Puddle x={470} y={1735} k={easeOut(t, DROP + 0.3, DROP + 0.8)} w={420} />
    <Brock t={t} x={470 - 45 * (1 - v)} y={1690 + 14 * bonk} s={1.04} face={0.55} turn={0.5} pose={[[-9, { ...gl(braced), R: { x: -165, y: 465, h: 0, s: "glove", z: -1 } }], [DROP - 0.3, { ...low, move: "hit" }]]} emo={[[0, "shocked"], [DROP + 0.3, "scared"]]} {...G} />
    {q > 0 && <g transform={`translate(${lerp(205, HX - 88, q)} ${lerp(810, HY - 95, q * q) - 260 * Math.sin(Math.PI * q) + 14 * bonk}) rotate(${lerp(0, 184, q)})`}><g transform="translate(0 70)"><Bucket x={0} y={0} s={lerp(1.15, 1.38, q)} /></g></g>}<Splash x={HX - 20} y={HY} t={t} at={DROP + 0.28} n={26} p={1.1} />
  </Gym></Stage>; };
const HX = 590, HY = 890; // his head when he is down
const Shelf: React.FC<{ x: number }> = ({ x }) => <g stroke={INK} strokeWidth={8} strokeLinejoin="round"><path d={`M${x - 120} 810V1690M${x + 120} 810V1690`} strokeWidth={22} /><path d={`M${x - 120} 810V1690M${x + 120} 810V1690`} stroke="#8A97A8" strokeWidth={9} />{[810, 1110, 1410].map((y) => <rect key={y} x={x - 145} y={y} width={290} height={24} fill="#A9B5C4" />)}<g transform={`translate(${x} 1068)`}><Towel s={0.9} /></g><Bucket x={x} y={1408} /></g>;
const Fighting: React.FC<P> = (p) => p.t < BAG ? <Duel {...p} /> : p.t < BACK ? <BagHit t={p.t} /> : p.t < SLIDE ? <Catch t={p.t} /> : <Away t={p.t} />;
// 8. his own words come back with his own towel
const Down: React.FC<{ t: number; x?: number; y?: number; talk?: boolean; emo?: any; light?: any; face?: number }> = ({ t, x = 500, y = 1690, talk, emo = "worried", light = GYM, face: fc = 0.5 }) => <Brock t={t} x={x} y={y} s={1.04} face={fc} turn={0.45} pose={low} emo={emo} light={light} {...(talk ? say(t, "BROCK") : {})} />;
// out cold, joint by joint (fight-guide part 5): head, knees, hips, the hand that wants to stop it, shoulder, and the head last
export const fall = (at: number): [number, Partial<Pose>][] => [[-9, gl(guard)],
  [at, { lean: -14, hip: 20, crouch: 24, sh: 6, head: -26, hx: -14, feet: [-130, 90], R: { x: -185, y: 365, h: 0, s: "glove" }, L: { x: 235, y: 330, h: 0, s: "glove", z: 1 }, move: "hit" }],
  [at + 0.24, { lean: 6, hip: -6, crouch: 270, sh: -14, head: 20, hx: 10, feet: [-235, 130], R: { x: -170, y: 400, h: 0, s: "glove" }, L: { x: 175, y: 400, h: 0, s: "glove", z: 1 }, move: "snap" }],
  [at + 0.5, { lean: 56, hip: 20, crouch: 350, sh: 4, head: 14, hx: 10, feet: [-330, -60], R: { x: 20, y: 350, h: 0, s: "glove", z: 1 }, L: { x: 250, y: 20, h: 0, s: "glove", z: -1 }, move: "snap" }],
  [at + 0.72, { lean: 108, hip: 60, crouch: 446, sh: -6, head: 2, feet: [-430, -290], heel: [60, 40], R: { x: 120, y: 330, h: 0, s: "glove", z: 1 }, L: { x: 70, y: -360, h: 0, s: "glove", z: -1 }, move: "snap" }]];
const Flat: React.FC<{ t: number; at: number }> = ({ t, at }) => { const q = t - at - 0.86, up = q > 0 ? 26 * Math.exp(-9 * q) * Math.abs(Math.sin(q * 15)) : 0; return <Brock t={t} x={400 - 20 * ease(t, at + 0.4, at + 0.8)} y={1690 - up} s={0.84} face={0.55} turn={0.35} pose={fall(at)} emo={[[0, "angry"], [at, "shocked"], [at + 0.2, "asleep"]]} light={DEN} />; };
const TH = f("clean2", 0.72);
const Clean2: React.FC<P> = ({ t, a, b }) => { const c = TH + 0.16; return t < c ? <Stage cam={cuts(t, c, [[a, C(690, 830, 1.28, 1), C(680, 820, 1.38, 0)]])}><Gym t={t} sign={false}>
  <Leo t={t} x={1010} y={1670} face={-0.35} turn={-0.35} look={{ x: -0.5, y: -0.4 }} pose="handsClasped" emo="happy" {...G} /><You t={t} x={700} face={-0.5} turn={-0.45} pose={[[0, { ...calm, L: { x: 250, y: 150, h: 150, s: "grip", z: 1 } }], [TH - 0.16, { ...calm, lean: -8, L: { x: 190, y: 20, h: 165, s: "grip", z: 1 }, move: "snap" }], [TH - 0.02, { ...calm, lean: 8, L: { x: 370, y: 40, h: 95, s: "open", z: 1 }, move: "punch" }]]} emo="smug" {...G} {...say(t, "YOU")} />
  {(() => { const k = clamp((t - TH - 0.06) / 0.1); return <g transform={`translate(${lerp(t < TH - 0.14 ? 448 : 500, -60, k)} ${lerp(t < TH - 0.14 ? 890 : 760, 500, k)})`}><Towel s={0.95} r={Math.sin(t * 6) * 4 - 200 * k} /></g>; })()}</Gym></Stage>
  : <Stage cam={FX.kick(t, cuts(t, b, [[c, C(560, 1020, 1.15, 1), C(560, 1010, 1.24, 0)]]), [c + 0.26])}><Gym t={t} sign={false}><Puddle x={500} y={1735} k={1} w={420} /><Down t={t} emo="scared" /><TowelOn t={t} at={c} x={HX + 10} y={HY - 20} from={[1240, 300]} s={1.06} /></Gym></Stage>; };
const NB = f("nobody", 0.5);
const Nobody: React.FC<P> = ({ t, a, b }) => t < NB ? <Stage cam={cuts(t, b, [[a, C(560, 960, 1.45, 2), C(560, 950, 1.6, 0)]])}><Gym t={t} sign={false}><Down t={t} talk emo={[[0, "worried"], [a + 0.6, "scared"]]} /><g transform={`translate(${lerp(HX + 10, 880, ease(t, a + 0.1, a + 0.4))} ${lerp(HY - 20, 1680, ease(t, a + 0.1, a + 0.4) ** 2)})`}><Towel s={1} r={60 * ease(t, a + 0.1, a + 0.4)} /></g></Gym></Stage>
  : <Stage cam={cuts(t, b, [[NB, C(690, 880, 1.2, -1), C(700, 850, 1.38, 0)]])}><Gym t={t} sign={false}><Leo t={t} x={900} face={-0.3} turn={-0.1} look={{ x: -0.9, y: -0.6 }} pose="handsClasped" emo={[[0, "happy"], [NB + 0.5, "scared"]]} {...G} /><You t={t} x={590} face={-0.3} turn={-0.35} pose="handsPockets" emo={[[0, "smug"], [NB + 0.45, "shocked"]]} {...G} /></Gym></Stage>;
// 9. he calls; it rings in your pocket
const Z1 = KEYS.BUZZ;
const OFF = e("calls") - 0.2; // you run to the towel room
const Calls: React.FC<P> = ({ t, a, b }) => { const bz = Math.sin(t * 80) * 5; return t < Z1 - 0.05 ? <><Stage cam={cuts(t, b, [[a, C(570, 870, 1.12, 1), C(570, 850, 1.22, 0)]])}><Gym t={t} sign={false}><You t={t} x={850} s={0.92} y={1660} face={-0.3} turn={-0.3} pose="handsPockets" emo="worried" {...G} /><Brock bare t={t} x={380} s={1.04} face={-0.35} turn={-0.3} pose={[[0, "holdPhone"], [a + 0.55, ear]]} emo="worried" {...G} /></Gym></Stage></>
  : <Stage cam={FX.kick(t, cuts(t, b, [[Z1 - 0.05, C(560, 960, 1.36, -2), C(570, 960, 1.5, 0)]], 0.6), [Z1 + 0.05, Z1 + 0.5])}><Gym t={t} sign={false}><Brock bare t={t} x={255} y={1610} s={0.82} face={t < Z1 + 0.3 ? -0.4 : 0.55} turn={t < Z1 + 0.3 ? -0.3 : 0.4} look={t < Z1 + 0.3 ? undefined : { x: 0.9, y: 0.2 }} pose={ear} emo={[[0, "worried"], [Z1 + 0.3, "determined"]]} {...G} /><g transform={`translate(${clamp((t - OFF) / 0.5) ** 2 * 900} 0)`}><You t={t} run={t > OFF ? 1 : 0} x={600} face={t > OFF ? 0.7 : -0.1} turn={t > OFF ? 0.8 : -0.2} pose={{ lean: -5, sh: 16, head: -3, R: { x: -148, y: 425, h: -8, s: "open" }, L: { x: 172, y: 385, h: 14, s: "open" } }} emo="shocked" {...G} /><g transform={`translate(${604 + bz} 1062) rotate(${7 + bz * 0.6})`}><g transform="scale(0.36)"><Ring2 t={t} text="BROCK" mark="B" c={VIOLET} /></g></g><g transform={`translate(${bz * 0.5} 0)`}><path d="M534 1084Q604 1098 674 1084L690 1178Q604 1192 518 1178Z" fill={FIT.NOAH.top} stroke={INK} strokeWidth={5} strokeLinejoin="round" /><path d="M536 1098Q604 1112 672 1098" stroke={FIT.NOAH.rib} strokeWidth={9} fill="none" /></g></g>
    {t < OFF + 0.05 && [0, 1, 2].map((i) => { const u = ((t - Z1) * 2.2 + i / 3) % 1; return t > Z1 && <path key={i} d={`M${500 - u * 70} ${1000 - u * 20}Q${476 - u * 90} 1050 ${500 - u * 70} ${1100 + u * 20}M${708 + u * 70} ${1000 - u * 20}Q${732 + u * 90} 1050 ${708 + u * 70} ${1100 + u * 20}`} fill="none" stroke="#FFFFFF" strokeWidth={15} strokeLinecap="round" opacity={1 - u} />; })}</Gym></Stage>; };
// 10. one wall between you
const ear: Partial<Pose> = { lean: 2, hip: 12, sh: 6, head: -7, R: { x: -104, y: -8, h: 171, s: "phone", z: 2, u: 0.68, f: 1.1 }, L: { x: 128, y: 430, h: -4, s: "relaxed" } }; // on him the kit's phone hand ends a head away from the ear
const both = (t: number, be: any, ye: any, lf: any = {}, yp: any = "phoneToEar") => <Wall t={t} left={<Brock bare t={t} x={285} s={0.86} face={0.25} turn={0.25} pose={ear} emo={be} {...G} {...lf} />} right={<You t={t} x={810} s={0.94} face={-0.25} turn={-0.3} pose={yp} emo={ye} {...G} />} />;
const Sat: React.FC<P> = ({ t, a, b }) => { const c = f("saturday", 0.55); return <Stage cam={cuts(t, b, [[a, C(540, 940, 1.0, 0), C(540, 900, 1.06, 0)], [c, C(700, 760, 1.5, 1), C(740, 750, 1.62, 0)]], 0.7)}>{both(t, [[0, "scared"], [c, "worried"]], [[0, "shocked"], [c + 0.3, "neutral"], [c + 0.9, "smug"]], say(t, "BROCK"))}</Stage>; };
const at = (k: number) => (li("vote") as any).at?.[k] ?? f("vote", k / 18);
const Vote: React.FC<P> = ({ t, a, b }) => { const A1 = at(2), B0 = at(8), B1 = at(15); // help · Or · watch
  return <>{t >= A1 && t < B0 ? <Stage cam={cuts(t, b, [[A1, C(540, 745, 0.98, 0), C(540, 740, 1.02, 0)]], 0.7)}><Fight t={t}><Brock t={t} x={310} s={1.0} face={0.15} turn={0.2} pose={{ lean: -4, sh: 22, head: -4, feet: [-104, 100], R: { x: -138, y: 345, h: 0, s: "glove", z: 1 }, L: { x: 190, y: -250, h: 0, s: "glove", z: 2 } }} emo="laugh" light={DEN} /><g transform="translate(315 1150) rotate(-2)"><Belt s={0.72} /></g><You t={t} x={860} y={1740} s={1.04} face={-0.1} turn={-0.1} pose={{ L: { x: 205, y: 120, h: 165, s: "grip", z: 1 }, R: { x: -104, y: 330, h: 30, s: "pocket", u: 0.92, f: 0.92 } }} holdL={<g transform="translate(0 34) rotate(180)"><Cash s={0.95} /></g>} emo="smug" light={DEN} /></Fight></Stage>
    : t >= B1 ? <Stage cam={FX.kick(t, cuts(t, b, [[B1, C(540, 1120, 1, 2), C(540, 1110, 1.02, 0)]], 0.7), [B1 + 0.5])}><Fight t={t}><You t={t} x={850} y={1640} s={0.8} face={-0.3} turn={-0.3} look={{ x: -0.7, y: 0.5 }} pose="phoneToEar" emo="smug" light={DEN} /><g><Flat t={t} at={B1 + 0.1} /></g>
        {[0, 1, 2, 3].map((i) => { const q = t * 4 + i * 1.57; return t > B1 + 0.9 && <path key={i} transform={`translate(${800 + Math.cos(q) * 110} ${1345 + Math.sin(q) * 26})`} d="M0 -30L9 -9L30 0L9 9L0 30L-9 9L-30 0L-9 -9Z" fill={GOLD} stroke={INK} strokeWidth={6} strokeLinejoin="round" />; })}<FX.Dust x={345} y={1700} t={t} at={B1 + 0.48} s={1.1} c="#E6DEFF" /></Fight></Stage>
    : <Stage cam={cuts(t, b, [[a, C(540, 850, 1, 0), C(540, 830, 1.05, 0)], [B0, C(690, 700, 1.3, 1), C(695, 690, 1.38, 0)]], 0.6)}>{both(t, "worried", [[0, "neutral"], [B0, "smug"]])}</Stage>}
    <FX.VoteCards t={t} at={s("vote") + 0.05} a={["HELP HIM WIN", "and take $100,000"]} b={["WRONG MOVE", "and watch him fall"]} /><AbsoluteFill style={{ transform: "translate(-250px, -520px)" }}><FX.FollowPill t={t} at={B1 + 1} text="Follow for Part 2" /></AbsoluteFill></>; };
const SHOTS: [string, React.FC<P>][] = [["punch", Punch], ["secret", Secret], ["clean", Clean], ["night", Night], ["left", Left], ["yes", Yes], ["why", Why], ["half", Half], ["pays", Pays], ["finds", Finds], ["quits", Quits], ["kid", Kid], ["foot", Foot], ["clean2", Clean2], ["nobody", Nobody], ["calls", Calls], ["saturday", Sat], ["vote", Vote]];
const from = (id: string) => id === "clean" ? s("clean") - 0.08 : id === "foot" ? GO : id === "clean2" ? s("clean2") - 0.3 : id === "nobody" ? s("nobody") - 0.1 : pre(id);
const LIST: [number, React.FC<P>][] = SHOTS.map(([id, S]): [number, React.FC<P>] => [from(id), S]); LIST.splice(13, 0, [CUT, Fighting]);
const COLORS = { NARRATOR: "#FFFFFF", BROCK: "#D9B8FF", YOU: "#FFD9A8", COACH: "#8CF0B4", LEO: "#FFC2B8" };
const SW: [string, "whip" | "ink" | "flash" | "iris" | "shatter"][] = [["night", "ink"], ["why", "whip"], ["kid", "whip"], ["saturday", "whip"]];
export const Film: React.FC = () => { const t = useCurrentFrame() / 30; let k = 0; LIST.forEach((l, i) => { if (t >= l[0]) k = i; }); const Sh = LIST[k][1], b = k + 1 < LIST.length ? LIST[k + 1][0] : duration;
  return <BigFaces.Provider value={true}><AbsoluteFill style={{ background: "#F7DDAA" }}><Sh t={t} a={LIST[k][0]} b={b} /><FX.Captions t={t} lines={L} colors={COLORS} />{SW.map(([id, kind]) => <FX.Transition key={id} t={t} at={pre(id)} kind={kind} />)}<Audio src={staticFile("coach1/mix.wav")} /></AbsoluteFill></BigFaces.Provider>; };
