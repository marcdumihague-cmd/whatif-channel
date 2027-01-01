// "My Bully Doesn't Know I'm His Coach", Part 1 (misterwhatif, HQ style): shots, cuts, acting, camera. Same pattern as ../pt/Film.tsx; the stop is hq/catchtest.tsx.
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import tl from "../../public/coach1/timeline.json";
import lips from "../../public/coach1/lips.json";
import { Actor, FIT, Hand, Pose } from "../hq/body";
import { Cam, INK, Plane, Stage, camMove, clamp, dark, ease, easeOut, lerp, lipAt } from "../hq/core";
import { guard, punch, shove, skid, slow, stopHand, sunk, thrown, twist, windmill } from "../hq/fight";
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
export const duration = e("vote") + 0.55;
const G = { light: GYM }, N = { light: LAMP };
// ---------- key seconds ----------
export const K1 = f("punch", 0.55), HIT1 = e("secret") + 0.2; // he shows the glove; the punch lands
const GO = s("foot") - 0.06, CUT = e("foot") + 0.02, TOUCH = CUT + 0.62, SIDE = TOUCH + 0.55, PUSH = SIDE + 0.72, CRASH = PUSH + 0.4; // Brock goes; over your arm; the stop; the small push; the pile
export const KEYS = { HIT1, GO, CUT, TOUCH, SIDE, PUSH, CRASH, BUZZ: f("calls", 0.52) };

const TowelOn: React.FC<{ t: number; at: number; x: number; y: number; from: [number, number]; r?: number; s?: number }> = ({ t, at, x, y, from, r = 0, s: z = 1 }) => { const k = clamp((t - at) / 0.26); return <g transform={`translate(${lerp(from[0], x, k)} ${lerp(from[1], y, k) - Math.sin(k * Math.PI) * 130})`}><Towel s={z} r={r + (1 - k) * -200} /></g>; };
const Title: React.FC<{ t: number }> = ({ t }) => <AbsoluteFill style={{ transform: "scale(0.8)", transformOrigin: "50% 200px" }}><FX.HookTitle t={t} l1="MY BULLY DOESN'T KNOW" l2="I'M HIS COACH" until={HIT1 - 0.1} y={250} c="#FFD21F" /></AbsoluteFill>;
// 1. the glove is already at your nose, and you look bored
const nose: Partial<Pose> = { ...guard, lean: 16, hip: 20, L: { x: 352, y: -150, h: 104, s: "glove", z: 2, hs: 1.5 } };
const cocked: Partial<Pose> = { ...guard, lean: -10, hip: -34, crouch: 30, L: { x: 150, y: -60, h: 150, s: "glove", z: 2, hs: 1.45 }, move: "snap" };
const Punch: React.FC<P> = ({ t, a, b }) => <><Stage cam={cuts(t, b, [[a, C(600, 790, 1.5, -2), C(620, 780, 1.62, -1)], [K1, face(330, 650, 1.75, 3), face(340, 645, 1.95, 1)]])}>
  <Gym t={t} sign={false}><You t={t} x={885} face={-0.45} turn={-0.4} pose="handsPockets" emo="neutral" {...G} />
    <Brock t={t} x={300} s={1.04} face={0.5} turn={0.45} pose={[[0, nose], [K1 - 0.05, cocked]]} emo={[[0, "smug"], [K1, "laugh"]]} {...G} {...say(t, "BROCK")} /></Gym></Stage><FX.Grade mood="golden" o={0.3} /><Title t={t} /></>;
// 2. story time stands still: the glove grows, you don't even blink; then it lands
const Glove: React.FC<{ x: number; y: number; z: number; r?: number }> = ({ x, y, z, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${z})`} stroke={INK} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round">
  <path d="M-150 150L-420 560H-60L60 190Z" fill={SKIN.BRETT} /><path d="M-190 90L-70 205L-120 275L-250 160Z" fill="#FFFFFF" /><path d="M-196 96C-250 -40 -190 -190 -40 -214C90 -234 190 -150 196 -20C200 90 130 190 10 212C-80 228 -160 180 -196 96Z" fill={GOLD} />
  <path d="M-120 -130Q-30 -196 80 -160" fill="none" stroke="#FFF3B8" strokeWidth={28} /><path d="M196 -20C200 90 130 190 10 212C-80 228 -160 180 -196 96C-90 150 110 130 196 -20Z" fill={dark(GOLD, 0.28)} stroke="none" /><path d="M-130 60C-60 -10 40 0 70 50C90 96 20 130 -40 128C-90 126 -140 110 -130 60Z" fill={GOLD} /><path d="M-90 52Q-30 16 30 46" fill="none" stroke="#FFF3B8" strokeWidth={14} /></g>;
const Secret: React.FC<P> = ({ t, a, b }) => { const c = HIT1 - 0.1, u = clamp((t - a) / (c - a)), k = u < 0.86 ? 0.5 * u : 0.43 + 0.57 * ((u - 0.86) / 0.14) ** 2, wet = ease(t, HIT1 + 0.22, HIT1 + 0.75), px = shove(t, HIT1, 110);
  if (t < c) return <><Stage cam={cuts(t, c, [[a, C(560, 745, 1.75, 1), C(555, 735, 2.05, 0)]], 0.5)}><Gym t={a + (t - a) * 0.15} sign={false} front={<Glove x={lerp(110, 520, k)} y={lerp(1060, 720, k)} z={lerp(0.42, 1.25, k)} r={lerp(-8, 4, k)} />}>
    <You t={t} x={575} face={-0.2} turn={-0.28} look={{ x: -0.5, y: 0.25 }} pose="handsPockets" emo={[[0, "neutral"], [f("secret", 0.55), "smug"]]} {...G} /></Gym></Stage><FX.Grade mood="cold" o={0.28} /><Title t={t} /></>;
  const reel: [number, Partial<Pose> | "handsPockets"][] = [[-9, "handsPockets"], [HIT1, { lean: -20, hip: 20, crouch: 16, head: -26, hx: -22, feet: [-150, 60], R: { x: -250, y: 200, h: -60, s: "open" }, L: { x: 250, y: 190, h: 60, s: "open", z: 1 }, move: "hit" }], [HIT1 + 0.5, { lean: 2, sh: 2 }]];
  return <><Stage cam={FX.kick(t, cuts(t, b, [[c, C(560, 960, 1.05, 0), C(590, 965, 1.1, 0)]]), [HIT1])}><Gym t={t} sign={false}>
    <Puddle x={930} y={1735} k={wet} /><Bucket x={1000} y={1700} tip={-1 * ease(t, HIT1 + 0.16, HIT1 + 0.36)} s={0.95} /><Splash x={1040} y={1640} t={t} at={HIT1 + 0.26} n={12} p={0.7} />
    <You t={t} x={740 + px} face={-0.5} turn={-0.45} pose={reel} emo={[[0, "smug"], [HIT1, "worried"], [HIT1 + 0.45, "neutral"]]} {...G} />
    <Brock t={t} x={285} s={1.04} face={twist(t, HIT1)} turn={0.5} pose={punch(HIT1, [372, -190])} emo={[[0, "furious"], [HIT1 + 0.35, "laugh"]]} {...G} /></Gym></Stage><FX.ImpactFrame t={t} at={HIT1} x={640} y={720} /><FX.Grade mood="golden" o={0.3} /></>; };
// 3. his towel lands on your head; under it you are smiling
const Clean: React.FC<P> = ({ t, a, b }) => { const c = f("clean", 0.62), up = ease(t, c + 0.55, c + 0.8); return <><Stage cam={FX.kick(t, cuts(t, b, [[a, C(430, 850, 1.3, 1), C(440, 840, 1.38, 0)], [c, C(700, 830, 1.5, -1), C(700, 820, 1.66, 0)]]), [c + 0.24])}><Gym t={t} sign={false}>
  <Puddle x={930} y={1735} k={1} /><Bucket x={1000} y={1700} tip={-1} s={0.95} />
  <You t={t} x={760} face={-0.3} turn={-0.3} pose="handsPockets" emo={[[0, "neutral"], [c + 0.3, "smug"]]} {...G} />
  <Brock t={t} x={290} s={1.04} face={0.45} turn={0.4} pose={[[0, { lean: -3, sh: 6, feet: [-110, 100], R: { x: -160, y: 322, h: 38, s: "glove" }, L: { x: 190, y: 60, h: 130, s: "glove", z: 1, hs: 1.2 } }], [c - 0.12, { lean: 10, sh: 8, feet: [-110, 100], R: { x: -160, y: 322, h: 38, s: "glove" }, L: { x: 370, y: -10, h: 96, s: "glove", z: 1, hs: 1.3 }, move: "snap" }]]} emo="smug" {...G} {...say(t, "BROCK")} />
  {t > a && t < c && <g transform={`translate(${lerp(470, 640, ease(t, c - 0.12, c))} ${lerp(880, 790, ease(t, c - 0.12, c))})`}><Towel s={0.62} r={Math.sin(t * 7) * 6} /></g>}
  {t >= c && <TowelOn t={t} at={c} x={752} y={lerp(590, 545, up)} from={[640, 790]} s={1.02} />}</Gym></Stage><FX.Grade mood="golden" o={0.3} />
  <FX.NameTag t={t} at={a + 0.05} until={c - 0.05} text="BROCK" x={330} y={330} c={VIOLET} /><FX.NameTag t={t} at={c + 0.3} until={b} text="YOU" x={560} y={330} c="#E8842E" /></>; };
// 4. the same bully at night, polite
const PhoneStand: React.FC<{ t: number; loud?: number }> = ({ t, loud = 0 }) => <g><path d="M-330 380H330V900H-330Z" fill="#2A1658" stroke={INK} strokeWidth={8} /><g transform="translate(0 130) scale(0.82)"><Ring2 t={loud ? t : 0} text="COACH" c="#1F7A4D" /></g></g>;
const Night: React.FC<P> = ({ t, a, b }) => { const c = f("night", 0.5); return <><Stage cam={cuts(t, b, [[a, C(560, 930, 1.04, 1), C(540, 900, 1.16, 0)], [c, C(770, 1010, 1.75, -2), C(760, 1000, 1.95, 0)]])}><Den t={t}>
  <Brock t={t} x={350} s={1.04} face={0.45} turn={0.4} look={{ x: 0.7, y: 0.5 }} pose={[[0, guard], [a + 0.5, { ...guard, lean: 14, crouch: 40 }]]} emo="determined" light={DEN} /><g transform="translate(830 1000)"><PhoneStand t={t} loud={1} /></g></Den></Stage>
  <FX.NameTag t={t} at={a + 0.1} until={c - 0.05} text="BROCK'S ROOM" x={540} y={300} c="#C83FA8" /></>; };
const Left: React.FC<P> = ({ t, a, b }) => <><Stage cam={cuts(t, b, [[a, C(540, 950, 1.12, -1), C(540, 920, 1.24, 0)]], 0.7)}><Room t={t} front={<><g transform="translate(330 1330) scale(1.02)"><Changer t={t} loud={t > s("left") && t < e("left") ? 1 : 0.1} /></g><g transform="translate(790 1120) scale(1.1)"><Mic /></g></>}>
  <You t={t} x={690} y={1800} face={-0.1} turn={0.12} look={{ x: -0.1, y: 0.5 }} pose="handsPockets" emo={[[0, "smug"], [f("left", 0.6), "determined"]]} {...N} {...say(t, "COACH")} /></Room></Stage>
  <FX.NameTag t={t} at={a + 0.05} until={b} text="YOU, IN HIS EAR" x={560} y={300} c="#E8842E" /></>;
const Yes: React.FC<P> = ({ t, a, b }) => { const nod = Math.sin((t - a) * 15) * 9; return <Stage cam={cuts(t, b, [[a, C(470, 830, 1.35, 2), C(480, 820, 1.5, 0)]])}><Den t={t}>
  <Brock t={t} x={430} s={1.04} face={0.35} turn={0.35} look={{ x: 0.5, y: 0.5 }} pose={{ lean: 12 + nod * 0.4, sh: 14, head: 6 + nod, hip: -8, feet: [-60, 56], R: { x: -40, y: 170, h: 150, s: "glove", z: 1, hs: 1.15 }, L: { x: 60, y: 176, h: 200, s: "glove", z: 1, hs: 1.15 } }} emo="happy" light={DEN} {...say(t, "BROCK")} /><g transform="translate(905 1060) scale(0.9)"><PhoneStand t={t} loud={1} /></g></Den></Stage>; };
// 5. Leo knows
const Why: React.FC<P> = ({ t, a, b }) => <><Stage cam={cuts(t, b, [[a, C(560, 1010, 1.18, 1), C(540, 990, 1.3, 0)]])}><Room t={t}>
  <You t={t} x={800} face={-0.35} turn={-0.4} look={{ x: -0.6, y: 0.5 }} pose="handsPockets" emo="neutral" {...N} />
  <Leo t={t} x={350} s={1.02} face={0.45} turn={0.45} look={{ x: 0.5, y: -0.5 }} pose={[[0, "fists"], [f("why", 0.45), { ...(({ lean: 6, sh: 20, head: -6, R: { x: -190, y: 120, h: -100, s: "open" }, L: { x: 190, y: 110, h: 100, s: "open", z: 1 }, move: "snap" }) as Partial<Pose>) }]]} emo="angry" {...N} {...say(t, "LEO")} /></Room></Stage>
  <FX.NameTag t={t} at={a + 0.1} until={b - 0.1} text="LEO, YOUR BROTHER" x={500} y={330} c="#E2574C" /></>;
const H1 = f("half", 0.3);
const Half: React.FC<P> = ({ t, a, b }) => <Stage cam={cuts(t, b, [[a, C(540, 930, 1, -2), C(540, 950, 1.12, 0)]], 0.6)}><Room t={t}><g transform={`translate(540 ${lerp(1500, 900, easeOut(t, a, a + 0.28))}) rotate(-3) scale(1.1)`}><Contract t={t} at={H1 + 0.15} /></g></Room></Stage>;
const PA = f("pays", 0.5);
const Pays: React.FC<P> = ({ t, a, b }) => t < PA ? <><Stage cam={cuts(t, b, [[a, face(700, 680, 1.5, -2), face(690, 675, 1.68, 0)]])}><Room t={t}><You t={t} x={700} face={-0.3} turn={-0.3} pose="handsPockets" emo="determined" {...N} {...say(t, "YOU")} /></Room></Stage>
  <FX.Slam t={t} at={f("pays", 0.24)} until={PA} text="$200,000" c="#3DDC84" y={330} /></>
  : <><Stage cam={cuts(t, b, [[PA, C(540, 960, 1.0, 1), C(540, 860, 1.25, 0)]], 0.6)}><Plane><rect x={-800} y={-400} width={2700} height={2900} fill="#D98F4E" />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M-800 ${-100 + i * 280}H1900`} stroke="#B8703A" strokeWidth={9} />)}<g transform="translate(540 900) rotate(-3) scale(3.1)"><rect x={-146} y={-166} width={292} height={330} fill="#FFFBEE" stroke={INK} strokeWidth={4} /><Dad /></g></Plane></Stage>
  <FX.Slam t={t} at={f("pays", 0.58)} until={b} text="$100,000" c="#FFD23F" y={290} /></>;
const Finds: React.FC<P> = ({ t, a, b }) => <Stage cam={cuts(t, b, [[a, C(430, 1120, 1.75, 2), C(430, 1110, 1.95, 0)]])}><Room t={t}><Leo t={t} x={430} s={1.02} face={0.35} turn={0.35} look={{ x: 0.5, y: -0.6 }} pose="handsClasped" emo="worried" {...N} {...say(t, "LEO")} /></Room></Stage>;
const Q1 = f("quits", 0.42);
const Quits: React.FC<P> = ({ t, a, b }) => t < Q1 ? <Stage cam={cuts(t, b, [[a, face(700, 680, 1.55, 1), face(700, 675, 1.7, 0)]])}><Room t={t}><You t={t} x={700} face={-0.25} turn={-0.25} pose="slump" emo="worried" {...N} {...say(t, "YOU")} /></Room></Stage>
  : <Stage cam={FX.kick(t, cuts(t, b, [[Q1, C(540, 640, 1.05, 0), C(540, 560, 1.3, 0)]], 0.5), [Q1 + 0.3])}><Gym t={t}><Leo t={t} x={420} face={0.1} pose="slump" emo="sad" look={{ x: 0.2, y: -0.9 }} {...G} /><You t={t} x={680} face={-0.1} pose="slump" emo="sad" look={{ x: -0.1, y: -0.9 }} {...G} /></Gym></Stage>;
// 6. the gym again, now it is Leo's turn
const lean2: Partial<Pose> = { lean: 20, hip: -20, crouch: 34, sh: 6, head: 2, feet: [-120, 110], R: { x: -160, y: 322, h: 38, s: "glove" }, L: { x: 200, y: 120, h: 130, s: "glove", z: 1, hs: 1.25 } };
const S1 = e("kid") + 0.3;
const Kid: React.FC<P> = ({ t, a, b }) => <><Stage cam={cuts(t, b, [[a, C(510, 1030, 1.2, 1), C(530, 1030, 1.34, 0)], [S1, C(540, 960, 0.98, 0), C(540, 965, 1.03, 0)]])}><Gym t={t} sign={false}>
  <Bucket x={960} y={1700} s={0.95} />
  {t > S1 && <You t={t} x={lerp(1260, 900, easeOut(t, S1, S1 + 0.42))} face={-0.55} turn={-0.5} pose={t < S1 + 0.42 ? "stand" : "handsPockets"} walk={t < S1 + 0.4 ? 1.3 : 0} emo="neutral" {...G} />}
  <Leo t={t} x={lerp(700, 815, ease(t, S1 - 0.35, S1))} face={-0.45} turn={-0.45} look={{ x: -0.6, y: -0.6 }} pose={[[0, { R: { x: -60, y: 200, h: 120, s: "chest" }, L: { x: 60, y: 200, h: -120, s: "chest" } }], [S1 - 0.35, { lean: -12, sh: 24, head: -8, R: { x: -120, y: 60, h: 170, s: "open", z: 1 }, L: { x: 130, y: 60, h: 190, s: "open", z: 1 }, move: "snap" }]]} emo={[[0, "worried"], [S1 - 0.35, "scared"]]} {...G} />
  <Brock t={t} x={lerp(285, 140, ease(t, S1 - 0.3, S1 + 0.05))} s={1.04} face={0.55} turn={0.5} look={{ x: 0.5, y: 0.6 }} pose={[[0, lean2], [S1 - 0.1, { ...gl(sunk), move: "snap" }]]} emo={[[0, "happy"], [S1 - 0.1, "furious"]]} {...G} {...say(t, "BROCK")} /></Gym></Stage><FX.Grade mood={t < S1 ? "golden" : "emergency"} o={0.3} /></>;
// 7. "Left foot first": his foot, then over your arm, then nothing of you moves
const Foot: React.FC<P> = ({ t, a, b }) => { const c = f("foot", 0.45); return t < c ? <Stage cam={FX.kick(t, cuts(t, b, [[a, C(250, 1560, 2.0, -3), C(330, 1560, 2.15, 0)]]), [a + 0.22])}><Gym t={t} sign={false}><FX.Dust x={120} y={1700} t={t} at={a + 0.05} dir={-1} c="#F0D3AE" />
  <Brock t={t} x={lerp(140, 300, ease(t, a + 0.02, a + 0.26))} s={1.04} face={0.6} turn={0.5} pose={[[0, gl(sunk)], [a, { ...gl(sunk), lean: 40, hip: 20, crouch: 40, feet: [-240, 230], heel: [40, 0], move: "snap" }]]} emo="furious" {...G} /></Gym></Stage>
  : <Stage cam={cuts(t, b, [[c, face(800, 680, 1.75, 1), face(790, 675, 1.95, 0)]], 0.5)}><Gym t={t} sign={false}><You t={t} x={800} face={-0.35} turn={-0.38} pose={[[0, "handsPockets"], [c + 0.1, { ...stopHand(), move: "snap" }]]} emo="determined" {...G} {...say(t, "YOU")} /></Gym></Stage>; };
const SL: [number, number] = [CUT + 0.2, CUT + 0.56];
const Over: React.FC<{ t: number }> = ({ t }) => { const w = slow(t, ...SL), h = slow(TOUCH, ...SL), k = clamp((w - CUT) / (h - CUT)), z = 0.17 + 1.3 * k ** 2, hit = t >= TOUCH, sh = hit ? 10 * Math.exp(-5 * (t - TOUCH)) * Math.sin(t * 95) : 0, press = ease(t, TOUCH - 0.1, TOUCH), x = lerp(800, 560, k ** 2);
  const sl = { c: FIT.NOAH.sleeve, r: FIT.NOAH.rib };
  return <Stage cam={FX.kick(t, { x: 540 + sh, y: 1010, z: 1 + 0.05 * ease(t, ...SL) + 0.1 * press }, [TOUCH])}>
    <Plane d={0.5}><rect x={-700} y={-400} width={2500} height={1600} fill="#F7DDAA" />{[-260, 330, 920].map((q) => <g key={q}><rect x={q} y={180} width={330} height={430} fill="#BFEAF7" stroke={INK} strokeWidth={7} /><path d={`M${q + 165} 180V610M${q} 395H${q + 330}`} stroke="#FFFFFF" strokeWidth={14} /></g>)}<rect x={-700} y={820} width={2500} height={290} fill="#2F9C97" /><path d="M-700 820H1800" stroke={INK} strokeWidth={7} /><rect x={-700} y={1060} width={2500} height={1500} fill="#D99A58" />{Array.from({ length: 15 }, (_, i) => <path key={i} d={`M${540 + (i - 7) * 60} 1060L${540 + (i - 7) * 520} 2300`} stroke="#B07038" strokeWidth={6} />)}</Plane>
    <Plane d={0.7}><Bag x={130} t={t} s={0.8} /><Bag x={960} t={t} s={0.8} c="#2E62B8" /></Plane>
    <Plane><FX.Shockwave x={560} y={800} t={t} at={TOUCH + 0.03} r={760} dur={0.6} />
      <Brock t={hit ? t : w} x={x} y={850 + 1090 * z} s={z} face={-0.12} turn={-0.1} run={hit ? 0 : 1} pose={hit ? { lean: 0, sh: 26, head: 4, R: { x: -290, y: 150, h: -120, s: "glove" }, L: { x: 290, y: 150, h: 120, s: "glove" } } : gl({ R: { x: -150, y: 200, h: 0, s: "glove" }, L: { x: 150, y: 200, h: 0, s: "glove" } })} emo={[[0, "furious"], [TOUCH + 0.12, "shocked"]]} {...G} /></Plane>
    <Plane d={1.15}><g transform={`translate(${-26 * ease(t, CUT, SL[1]) + 34 * press} ${4 * Math.sin(t * 3)})`}><path d="M-320 1060L215 850L150 655L-320 760Z" fill={sl.c} stroke={INK} strokeWidth={14} strokeLinejoin="round" /><path d="M-320 1060L215 850L196 790L-320 985Z" fill={dark(sl.c, 0.2)} /><Hand at={[215, 745]} h={100} s="open" k={3.5} c={SKIN.NOAH} lit={{ dx: -0.86, dy: -0.52, l: GYM }} side={-1} mirror={1} back /><path d="M165 640L248 868L190 892L104 664Z" fill={sl.r} stroke={INK} strokeWidth={12} strokeLinejoin="round" /></g></Plane></Stage>; };
const ST = PUSH - 0.3, droop: Partial<Pose> = { ...gl({ ...windmill(ST), R: { x: -130, y: 420, h: 0, s: "glove" }, L: { x: 170, y: 410, h: 8, s: "glove" } }), feet: [-150, 60], move: "snap" };
const PILE = -1190;
const Stop: React.FC<P & { back: number }> = ({ t, back, b }) => { const tired = t > ST, fly = t >= PUSH, air = clamp((t - PUSH) / (CRASH - PUSH)), gone = t > CRASH, off = skid(t, PUSH, 2000, 2.9), x = Math.max(PILE, 215 + 40 * ease(t, PUSH - 0.25, PUSH - 0.04) - off), go = ease(t, PUSH - 0.03, CRASH - 0.04) - ease(t, back, back + 0.24), cx = lerp(560, PILE + 90, go), th = s("clean2") - 0.2;
  const ready2 = t > back + 0.1;
  return <><Stage cam={FX.kick(t, { x: cx, y: 950, z: lerp(1.03 + 0.04 * ease(t, SIDE, PUSH), 1, go) }, [CRASH])}><Gym t={t} sign={false} push={0}>
    {!gone && <><Bucket x={PILE - 70} y={1700} /><g transform={`translate(${PILE + 90} 1620)`}><Towel s={1.2} /></g><g transform={`translate(${PILE - 20} 1540)`}><Towel s={1.1} r={20} /></g></>}
    {!gone && <g transform={fly ? `translate(${x} ${1690 - 330 * Math.sin(Math.PI * air) + 130 * air ** 3}) rotate(${-52 * air})` : `translate(${x} 1690)`}><Brock t={t} x={0} y={0} s={1.04} face={0.6} turn={0.5} run={tired ? 0 : 1.3} pose={tired ? [[0, gl(windmill(ST))], [ST, droop], [PUSH, gl(thrown)]] : gl(windmill(t))} emo={[[0, "furious"], [ST + 0.02, "worried"], [PUSH, "shocked"]]} look={tired ? { x: 0.8, y: -0.3 } : undefined} {...G} shadow={!fly} /></g>}
    {gone && <><Puddle x={PILE + 40} y={1740} k={easeOut(t, CRASH, CRASH + 0.5)} w={420} /><Sit t={t} /></>}
    <FX.Dust x={PILE} y={1690} t={t} at={CRASH - 0.05} s={1.5} c="#F0D3AE" /><Splash x={PILE} y={1500} t={t} at={CRASH + 0.08} n={26} p={1.3} />
    <Leo t={t} x={1085} face={-0.4} turn={-0.4} pose={{ lean: -8, sh: 22, R: { x: -110, y: 80, h: 170, s: "open", z: 1 }, L: { x: 120, y: 80, h: 190, s: "open", z: 1 } }} emo={[[0, "scared"], [TOUCH + 0.4, "shocked"]]} {...G} />
    <You t={t} x={790 - (fly ? 14 * Math.exp(-9 * (t - PUSH)) : 0)} face={-0.62} turn={-0.55} pose={[[0, stopHand()], [PUSH - 0.25, stopHand([306, -140])], [PUSH - 0.03, { ...stopHand([364, -140]), move: "snap" }], [back + 0.36, "handsPockets"]]} emo={[[0, "neutral"], [back + 0.3, "smug"]]} {...G} {...(ready2 ? say(t, "YOU") : {})} />
  </Gym></Stage>{((t > PUSH + 0.05 && t < CRASH) || (t > back + 0.02 && t < back + 0.22)) && <AbsoluteFill><svg viewBox="0 0 1080 1920"><FX.SpeedLines t={t} dir={t < back ? 1 : -1} o={0.55} /></svg></AbsoluteFill>}{th > b && null}</>; };
// Brock on the floor: sitting = the same actor lower, cut off at the floor line
const Sit: React.FC<{ t: number; x?: number; towel?: number; talk?: boolean; emo?: any }> = ({ t, x = PILE, towel = 1e9, talk, emo = "shocked" }) => { const bonk = t < CRASH + 0.62 ? 0 : Math.exp(-6 * (t - CRASH - 0.62)) * Math.cos(20 * (t - CRASH - 0.62)), fall = clamp((t - CRASH - 0.3) / 0.32); return <g>
  <clipPath id="co-sit"><rect x={x - 900} y={-900} width={1800} height={2605} /></clipPath><g clipPath="url(#co-sit)"><Brock t={t} x={x} y={2130 + 20 * bonk} s={1.04} face={0.3} turn={0.3} pose={{ lean: 4, sh: 10, head: 4, R: { x: -230, y: 250, h: -10, s: "glove" }, L: { x: 230, y: 250, h: 10, s: "glove", z: 1 } }} emo={emo} {...G} shadow={false} {...(talk ? say(t, "BROCK") : {})} /></g>
  <g transform={`translate(${x - 200} 1700)`}><Towel s={0.9} r={12} /></g>{t < towel && <g transform={`translate(${x + 14} ${lerp(-300, 940, fall * fall) + 16 * bonk}) rotate(${lerp(-60, 186, fall)})`}><g transform="translate(0 70)"><Bucket x={0} y={0} s={1.25} /></g></g>}
</g>; };
const BK = CRASH + 0.78;
const Big: React.FC<P> = (p) => p.t < SIDE ? <Over t={p.t} /> : <Stop {...p} back={BK} />;
// 8. his own words come back with his own towel
const Clean2: React.FC<P> = ({ t, a, b }) => { const c = f("clean2", 0.5); return t < c ? <Stop t={t} a={a} b={b} back={BK} /> : <Stage cam={FX.kick(t, cuts(t, b, [[c, C(540, 1190, 1.15, 1), C(540, 1180, 1.24, 0)]]), [c + 0.26])}><Gym t={t} sign={false}><Puddle x={560} y={1740} k={1} w={420} /><Sit t={t} x={540} towel={c - 1} emo="shocked" /><TowelOn t={t} at={c} x={546} y={905} from={[1240, 300]} s={1.1} /><FX.Dust x={540} y={940} t={t} at={c + 0.25} s={0.5} c="#FFFFFF" /></Gym></Stage>; };
const NB = f("nobody", 0.5);
const Nobody: React.FC<P> = ({ t, a, b }) => t < NB ? <Stage cam={cuts(t, b, [[a, C(540, 1110, 1.55, 2), C(540, 1100, 1.75, 0)]])}><Gym t={t} sign={false}><Sit t={t} x={540} towel={-1} talk emo={[[0, "shocked"], [a + 0.4, "worried"]]} /><g transform={`translate(${lerp(560, 800, ease(t, a, a + 0.3))} ${lerp(930, 1500, ease(t, a, a + 0.3))})`}><Towel s={1} r={50 * ease(t, a, a + 0.3)} /></g></Gym></Stage>
  : <Stage cam={cuts(t, b, [[NB, C(620, 880, 1.25, -1), C(660, 840, 1.5, 0)]])}><Gym t={t} sign={false}><Leo t={t} x={900} face={-0.3} turn={-0.1} look={{ x: -0.9, y: -0.6 }} pose="handsClasped" emo={[[0, "happy"], [NB + 0.5, "scared"]]} {...G} /><You t={t} x={590} face={-0.3} turn={-0.35} pose="handsPockets" emo={[[0, "smug"], [NB + 0.45, "shocked"]]} {...G} /></Gym></Stage>;
// 9. he calls; it rings in your pocket
const Z1 = KEYS.BUZZ;
const Calls: React.FC<P> = ({ t, a, b }) => { const bz = Math.sin(t * 80) * 5; return t < Z1 - 0.05 ? <><Stage cam={cuts(t, b, [[a, C(480, 850, 1.3, 1), C(490, 830, 1.44, 0)]])}><Gym t={t} sign={false}><You t={t} x={930} s={0.92} y={1660} face={-0.3} turn={-0.3} pose="handsPockets" emo="worried" {...G} /><Brock bare t={t} x={380} s={1.04} face={-0.35} turn={-0.3} pose={[[0, "holdPhone"], [a + 0.55, "phoneToEar"]]} emo="worried" {...G} /></Gym></Stage></>
  : <Stage cam={FX.kick(t, cuts(t, b, [[Z1 - 0.05, C(600, 1180, 1.9, -2), C(600, 1160, 2.1, 0)]], 0.6), [Z1 + 0.05, Z1 + 0.5])}><Gym t={t} sign={false}><You t={t} x={600} face={-0.1} turn={-0.2} pose={[[0, { R: { x: -190, y: 300, h: -20, s: "open" }, L: { x: 190, y: 300, h: 20, s: "open" } }]]} emo="shocked" {...G} /><g transform={`translate(${604 + bz} 1235) rotate(${7 + bz * 0.6})`}><g transform="scale(0.5)"><Ring2 t={t} text="BROCK" c={VIOLET} /></g></g><g transform={`translate(${bz * 0.5} 0)`}><path d="M478 1232Q604 1266 730 1232L744 1420Q604 1446 464 1420Z" fill={FIT.NOAH.top} stroke={INK} strokeWidth={7} strokeLinejoin="round" /><path d="M484 1250Q604 1284 724 1250" stroke={FIT.NOAH.rib} strokeWidth={9} fill="none" /></g>
    {[0, 1, 2].map((i) => { const u = ((t - Z1) * 2.2 + i / 3) % 1; return t > Z1 && <path key={i} d={`M${420 - u * 90} ${1060 - u * 20}Q${390 - u * 110} 1130 ${420 - u * 90} ${1200 + u * 20}M${790 + u * 90} ${1060 - u * 20}Q${820 + u * 110} 1130 ${790 + u * 90} ${1200 + u * 20}`} fill="none" stroke="#FFFFFF" strokeWidth={15} strokeLinecap="round" opacity={1 - u} />; })}</Gym></Stage>; };
// 10. one wall between you
const both = (t: number, be: any, ye: any, lf: any = {}, yp: any = "phoneToEar") => <Wall t={t} left={<Brock bare t={t} x={235} s={0.98} face={0.25} turn={0.25} pose="phoneToEar" emo={be} {...G} {...lf} />} right={<You t={t} x={820} face={-0.25} turn={-0.3} pose={yp} emo={ye} {...G} />} />;
const Sat: React.FC<P> = ({ t, a, b }) => { const c = f("saturday", 0.55); return <Stage cam={cuts(t, b, [[a, C(540, 940, 1.0, 0), C(540, 900, 1.06, 0)], [c, C(700, 760, 1.5, 1), C(740, 750, 1.62, 0)]], 0.7)}>{both(t, [[0, "scared"], [c, "worried"]], [[0, "shocked"], [c + 0.3, "neutral"], [c + 0.9, "smug"]], say(t, "BROCK"))}</Stage>; };
const at = (k: number) => (li("vote") as any).at?.[k] ?? f("vote", k / 18);
const Vote: React.FC<P> = ({ t, a, b }) => { const A1 = at(2), B0 = at(8), B1 = at(15); // help · Or · watch
  return <>{t >= A1 && t < B0 ? <Stage cam={cuts(t, b, [[A1, C(540, 900, 1, 0), C(540, 880, 1.07, 0)]], 0.7)}><Fight t={t}><Brock t={t} x={330} s={1.0} face={0.15} turn={0.2} pose={{ lean: -4, sh: 22, head: -4, feet: [-104, 100], R: { x: -246, y: -230, h: 190, s: "glove", z: 2 }, L: { x: 250, y: -210, h: 170, s: "glove", z: 2 } }} emo="laugh" light={DEN} /><g transform="translate(335 1150) rotate(-2)"><Belt s={0.72} /></g><You t={t} x={800} y={1740} s={1.04} face={-0.1} turn={-0.1} pose={{ L: { x: 110, y: 190, h: 170, s: "grip", z: 1 }, R: { x: -104, y: 330, h: 30, s: "pocket", u: 0.92, f: 0.92 } }} holdL={<g transform="rotate(0) translate(0 70) rotate(180)"><Cash s={0.95} /></g>} emo="smug" light={DEN} /></Fight></Stage>
    : t >= B1 ? <Stage cam={FX.kick(t, cuts(t, b, [[B1, C(540, 960, 1, 2), C(540, 980, 1.08, 0)]], 0.7), [B1 + 0.3])}><Fight t={t}><g transform={`translate(700 1640) rotate(${-84 * clamp((t - B1) / 0.3) ** 2})`}><Brock t={t} x={0} y={0} s={0.94} face={0.45} turn={0.4} pose={{ ...gl(thrown), move: undefined, lean: -8 }} emo={[[0, "shocked"], [B1 + 0.3, "sad"]]} light={DEN} shadow={false} /></g><FX.Dust x={420} y={1650} t={t} at={B1 + 0.28} s={1.3} c="#E6DEFF" /></Fight></Stage>
    : <Stage cam={cuts(t, b, [[a, C(540, 900, 1, 0), C(540, 880, 1.05, 0)], [B0, C(700, 800, 1.3, 1), C(720, 790, 1.45, 0)]], 0.6)}>{both(t, "worried", [[0, "neutral"], [B0, "smug"]])}</Stage>}
    <FX.VoteCards t={t} at={s("vote") + 0.05} a={["HELP HIM WIN", "and take $100,000"]} b={["WRONG MOVE", "and watch him fall"]} /><FX.FollowPill t={t} at={f("vote", 0.66)} text="Follow for Part 2" /></>; };
const SHOTS: [string, React.FC<P>][] = [["punch", Punch], ["secret", Secret], ["clean", Clean], ["night", Night], ["left", Left], ["yes", Yes], ["why", Why], ["half", Half], ["pays", Pays], ["finds", Finds], ["quits", Quits], ["kid", Kid], ["foot", Foot], ["clean2", Clean2], ["nobody", Nobody], ["calls", Calls], ["saturday", Sat], ["vote", Vote]];
const from = (id: string) => id === "clean" ? s("clean") - 0.08 : id === "foot" ? GO : id === "clean2" ? s("clean2") - 0.3 : pre(id);
const LIST: [number, React.FC<P>][] = SHOTS.map(([id, S]): [number, React.FC<P>] => [from(id), S]); LIST.splice(13, 0, [CUT, Big]);
const COLORS = { NARRATOR: "#FFFFFF", BROCK: "#D9B8FF", YOU: "#FFD9A8", COACH: "#8CF0B4", LEO: "#FFC2B8" };
const SW: [string, "whip" | "ink" | "flash" | "iris" | "shatter"][] = [["night", "ink"], ["why", "whip"], ["kid", "whip"], ["saturday", "whip"]];
export const Film: React.FC = () => { const t = useCurrentFrame() / 30; let k = 0; LIST.forEach((l, i) => { if (t >= l[0]) k = i; }); const Sh = LIST[k][1], b = k + 1 < LIST.length ? LIST[k + 1][0] : duration;
  return <BigFaces.Provider value={true}><AbsoluteFill style={{ background: "#F7DDAA" }}><Sh t={t} a={LIST[k][0]} b={b} /><FX.Captions t={t} lines={L} colors={COLORS} />{SW.map(([id, kind]) => <FX.Transition key={id} t={t} at={pre(id)} kind={kind} />)}<Audio src={staticFile("coach1/mix.wav")} /></AbsoluteFill></BigFaces.Provider>; };
