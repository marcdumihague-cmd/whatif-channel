// "He Wiped His Boots On My Grandma's $30,000,000 Painting", Part 1 (misterwhatif, HQ style): shots, cuts, acting, camera. Same pattern as ../mp/Film.tsx.
import React from "react";
import { AbsoluteFill, Audio, getInputProps, staticFile, useCurrentFrame } from "remotion";
import tl from "../../public/paint1/timeline.json";
import lips from "../../public/paint1/lips.json";
import { Stage, Cam, camMove, clamp, ease, lerp, lipAt } from "../hq/core";
import { Actor } from "../hq/body";
import * as FX from "../hq/fx";
import { Barrel, Basement, Cat, FIRE_LIGHT, Past, Photo, Price, Savings, Search, Yard } from "./sets";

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
const LI = { light: FIRE_LIGHT };
// the painting in a hand: h = the hand's angle, taken out again so the frame hangs straight (tip = a little tilt)
const Held: React.FC<{ h: number; tip?: number; s?: number; mud?: number; burn?: number; t?: number; dy?: number; dx?: number }> = ({ h, tip = 0, s = 0.8, mud = 0, burn, t, dy = 130, dx = 0 }) => <g transform={`rotate(${h + tip}) translate(${dx} ${dy})`}><Cat s={s} mud={mud} burn={burn} t={t} /></g>;
const OVER = { lean: 5, hip: 14, sh: 8, head: 3, feet: [-104, 100] as [number, number], R: { x: -150, y: 322, h: 38, s: "chest" as const }, L: { x: 330, y: 40, h: 90, s: "grip" as const, z: 1 as const, fl: true } }; // Cole, arm out over the fire
const Gran: React.FC<{ t: number } & Partial<React.ComponentProps<typeof Actor>>> = ({ t, ...p }) => <Actor who="DOCTOR" t={t} x={165} pose="handsClasped" emo="sad" face={0.3} turn={0.35} {...LI} {...p} {...say(t, "GRAN")} />;
// Cole over the barrel with the painting; the price hangs on it
const Over: React.FC<{ t: number; x?: number; emo: React.ComponentProps<typeof Actor>["emo"]; mud?: number; burn?: number; price?: number; ps?: number; text?: string; c?: string }> = ({ t, x = 930, emo, mud = 0, burn, price, ps = 0.92, text, c }) => { const w = Math.sin(t * 2.2) * 5; return <>
  <Actor who="COLE" t={t} x={x} seed={6} pose={OVER} emo={emo} face={-0.35} turn={-0.4} {...LI} {...say(t, "COLE")} holdL={<Held h={-90} tip={w} mud={mud} burn={burn} t={t} />} />
  {price !== undefined && <Price t={t} at={price} x={x - 465} y={760} s={ps} text={text} c={c} />}
</>; };
const O1 = f("burn", 0.58);
const Burn: React.FC<P> = ({ t, a, b }) => { const k = clamp((t - O1 - 0.45) / 0.5); return <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, face(900, 620, 1.65, 3), face(895, 615, 1.85, 4)], [O1, C(548, 955, 1.08, -1), C(548, 955, 1.15, 0)]], 1.3), [O1 + 0.9])}>
    <Yard t={t}>
      <Gran t={t} emo="worried" tears seed={9} />
      <Barrel t={t} x={480} boost={1 + 0.4 * Math.max(0, 1 - Math.abs(t - O1 - 1.1) * 2)} />
      <Over t={t} mud={1} emo={[[0, "angry"], [O1, "laugh"]]} />
      {t > O1 + 0.45 && k < 1 && <g transform={`translate(${lerp(760, 500, k)} ${1080 - Math.sin(k * Math.PI) * 170 + k * 230}) rotate(${-k * 230})`} stroke="#1A1428" strokeWidth={7}><rect x={-80} y={-58} width={160} height={116} rx={6} fill="#FFF6E0" /><rect x={-62} y={-42} width={124} height={84} fill="#8FD0F0" /><circle cx={-18} cy={-2} r={20} fill="#F0C29C" /><circle cx={24} cy={2} r={18} fill="#B97A50" /></g>}
    </Yard>
  </Stage>
  <FX.Grade mood="golden" o={0.3} />
  <FX.NameTag t={t} at={a + 0.1} until={O1 - 0.1} text="THE LANDLORD'S SON" x={540} y={330} c="#2B5FC0" />
</>; };
const I1 = f("idea", 0.62);
const Idea: React.FC<P> = ({ t, a, b }) => { const fan = Math.sin(t * 11) * 12; return t < I1 ? <><Stage cam={FX.kick(t, cuts(t, b, [[a, C(560, 745, 1.5, 2), C(560, 735, 1.75, 0)]]), [a])}>
    <Yard t={t}><Actor who="NOAH" t={t} x={480} seed={4} pose={{ lean: 5, sh: 10, head: 4, R: { x: -150, y: 322, h: 38, s: "chest" }, L: { x: 215, y: 150, h: 0, s: "grip", z: 1 } }} holdL={<Phone />} emo={[[0, "determined"], [a + 0.1, "shocked"]]} look={ease(t, a + 0.55, a + 0.7) > 0.5 ? { x: 0.9, y: -0.3 } : { x: 0.5, y: 0.8 }} face={0.3} turn={0.35} {...LI} /></Yard>
  </Stage><FX.Grade mood="golden" o={0.35} /></> : <>
  <Stage cam={cuts(t, b, [[I1, C(600, 940, 1.22, 1), C(600, 930, 1.34, 0)]])}>
    <Yard t={t}><Barrel t={t} x={400} boost={1.1 + 0.15 * Math.sin(t * 11)} />
      <Actor who="COLE" t={t} x={800} pose={{ lean: 8, hip: 10, sh: 6, head: 6, feet: [-104, 100], R: { x: -150, y: 322, h: 38, s: "chest" }, L: { x: 240, y: 190 + fan, h: 70, s: "grip", z: 1 } }} emo="smug" face={-0.35} turn={-0.4} {...LI} holdL={<Held h={-70} tip={fan} s={0.72} dy={90} mud={1} />} />
      <Price t={t} at={I1 + 0.15} x={460} y={790} s={0.8} /></Yard>
  </Stage>
  <FX.Grade mood="golden" o={0.35} />
</>; };
const Boot: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x} ${y}) rotate(-6)`} stroke="#1A1428" strokeWidth={9} strokeLinejoin="round"><path d="M-22 -1700H152L132 -120H-4Z" fill="#2F3648" /><path d="M-16 -170H140V-10H-250Q-262 -92 -150 -104Q-40 -112 -16 -170Z" fill="#7A4A2A" /><path d="M-256 -14H150V26H-256Z" fill="#3A2418" /><path d="M-60 -120L-20 -96M-100 -106L-62 -80" stroke="#FFE2A0" /><path d="M-240 26q30 34 70 6t90 10t100 -6t110 -8Z" fill="#54321C" strokeWidth={5} /></g>;
const Title: React.FC<{ t: number }> = ({ t }) => <AbsoluteFill style={{ transform: "scale(0.72)", transformOrigin: "50% 200px" }}><FX.HookTitle t={t} l1="$30,000,000" l2="DOORMAT" until={pre("idea")} y={290} c="#8CFF3F" /></AbsoluteFill>;
const ST = f("proof", 0.9); // his boot comes down on the last word
// the first picture is the proof: your phone finds the price of the painting in the grass; a shadow grows over it
const Proof: React.FC<P> = ({ t, a, b }) => { const d = clamp((t - ST + 0.12) / 0.12), sh = ease(t, 0.9, ST), away = ease(t, ST - 0.02, ST + 0.16); return <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(520, 1235, 1.35, -2), C(520, 1260, 1.5, 0)]]), [ST])}>
    <Yard t={t}><g transform="translate(500 1530) scale(1 0.74)"><Cat s={1.45} mud={t > ST ? 0.25 : 0} /></g>
      <ellipse cx={720} cy={1560} rx={120 + 330 * sh} ry={60 + 130 * sh} fill="#120A2A" opacity={0.5 * sh} />
      {d > 0 && <Boot x={830} y={lerp(300, 1560, d * d)} />}</Yard>
  </Stage>
  <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", overflow: "visible", transformOrigin: "0 0", transform: `translate(${455 + 760 * away}px, ${400 + Math.sin(t * 2.6) * 7}px) scale(0.5) rotate(${3 + 14 * away}deg)` }}><Search t={t} k={clamp(0.7 + t * 0.7)} /></svg>
  <FX.Grade mood="golden" o={0.35} /><Title t={t} />
</>; };
const B1 = f("boots", 0.5);
// he wipes his boots and thanks her kindly; then the whole yard, his foot still on it
const Boots: React.FC<P> = ({ t, a, b }) => { const m = clamp(0.25 + (t - a) / (B1 - a - 0.15)), bx = 600 + Math.cos((t - a) * 8.5) * 230, w = Math.sin(t * 9) * 22; return <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(520, 1330, 1.5, -2), C(520, 1370, 1.7, 0)], [B1, C(530, 970, 1.0, 1), C(530, 965, 1.06, 0)]]), [B1])}>
    <Yard t={t}>{t < B1 ? <><g transform="translate(500 1530) scale(1 0.74)"><Cat s={1.45} mud={m} /></g><Boot x={bx} y={1540 + Math.cos((t - a) * 9) * 20} /></>
      : <><Gran t={t} emo="sad" tears seed={9} /><g transform="translate(560 1690) scale(1 0.5)"><Cat s={1.05} mud={1} /></g>
        <Actor who="COLE" t={t} x={760} seed={6} pose={{ lean: 6, hip: 8, sh: 4, head: 10, feet: [-190 + w, 90], L: { x: 245, y: 165, h: 62, s: "open", z: 1 }, R: { x: -150, y: 322, h: 38, s: "relaxed" } }} emo="happy" face={-0.35} turn={-0.4} {...LI} {...say(t, "COLE")} /></>}</Yard>
  </Stage>
  <FX.Grade mood="golden" o={0.35} /><Title t={t} />
</>; };
const Bill5: React.FC = () => <g stroke="#1A1428" strokeWidth={6}><rect x={-110} y={-56} width={220} height={112} rx={8} fill="#9BD9A4" /><rect x={-94} y={-40} width={188} height={80} rx={5} fill="none" stroke="#3E8E57" strokeWidth={5} /><text y={34} textAnchor="middle" fontFamily={FX.font} fontWeight={900} fontSize={92} fill="#1F6B3A" stroke="none">5</text></g>;
const Five: React.FC<P> = ({ t, a, b }) => { const c = f("five", 0.42), w = ease(t, a, a + 0.55); return <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(520, 900, 1.1, -1), C(520, 890, 1.18, 0)], [c, C(545, 880, 1.14, 2), C(550, 870, 1.2, 0)]]), [c])}>
    <Yard t={t}><Actor who="COLE" t={t} x={880} pose={{ lean: 0, sh: 4, L: { x: 120, y: 330, h: 10, s: "grip", z: 1 }, R: { x: -150, y: 322, h: 38, s: "chest" } }} emo="smug" face={-0.3} turn={-0.4} {...LI} holdL={<Held h={-10} mud={1} s={0.8} dy={90} />} />
      <Actor who="NOAH" t={t} x={lerp(-140, 230, w)} pose={w < 1 ? "stand" : "reachOut"} run={w < 1 ? 1 : 0} emo={[[0, "scared"], [c, "worried"]]} face={0.3} turn={0.35} {...LI} {...say(t, "YOU")} holdL={w < 1 ? undefined : <g transform="rotate(84) translate(66 34)"><Bill5 /></g>} /></Yard>
  </Stage>
  <FX.Grade mood="golden" o={0.35} />
  <FX.Slam t={t} at={f("five", 0.62)} until={b} text="$5" c="#3DDC84" y={250} />
  <FX.NameTag t={t} at={a + 0.4} until={f("five", 0.5)} text="YOU" x={230} y={400} c="#E8842E" />
</>; };
const Why: React.FC<P> = ({ t, a, b }) => { const c = f("why", 0.4); return <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(560, 880, 1.15, 1), C(560, 860, 1.25, 0)], [c, C(560, 690, 1.65, -3), C(560, 680, 1.95, -4)]]), [c])}>
    <Yard t={t}><Actor who="NOAH" t={t} x={330} pose="slump" emo={[[0, "worried"], [c, "scared"]]} face={0.35} turn={0.45} {...LI} />
      <Actor who="COLE" t={t} x={lerp(840, 750, ease(t, c - 0.3, c + 0.3))} pose={{ lean: 9, sh: 6, head: 8, L: { x: 120, y: 340, h: 10, s: "grip", z: 1 }, R: { x: -150, y: 322, h: 38, s: "chest" } }} emo={[[0, "laugh"], [c, "angry"]]} face={-0.35} turn={-0.5} {...LI} {...say(t, "COLE")} holdL={<Held h={-10} mud={1} s={0.8} dy={90} />} /></Yard>
  </Stage>
  <FX.Grade mood={t < c ? "golden" : "emergency"} o={0.3} />
</>; };
const N1 = f("nora", 0.24), N2 = f("nora", 0.64);
const NoraShot: React.FC<P> = ({ t, a, b }) => { const c = N2; return t >= N1 && t < N2 ? <AbsoluteFill><svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ transform: `scale(${1.02 + 0.07 * (t - N1)})` }}><Photo t={t} at={N1} /></svg></AbsoluteFill> : <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(530, 850, 1.18, 1), C(520, 830, 1.32, 0)], [c, C(560, 880, 1.12, -1), C(560, 870, 1.2, 0)]]), [c])}>
    <Yard t={t}><Gran t={t} x={200} emo="worried" /><Actor who="NORA" t={t} x={500} pose="pointAt" emo="furious" face={0.3} turn={0.35} {...LI} {...say(t, "NORA")} />
      <Actor who="COLE" t={t} x={915} pose={{ lean: -4, sh: 4, L: { x: 100, y: 340, h: 10, s: "grip", z: 1 }, R: { x: -150, y: 322, h: 38, s: "chest" } }} emo={[[0, "smug"], [a + 0.4, "angry"]]} face={-0.3} turn={-0.4} {...LI} holdL={<Held h={-10} mud={1} s={0.8} dy={90} />} /></Yard>
  </Stage>
  <FX.Grade mood="golden" o={0.35} />
  <FX.NameTag t={t} at={a + 0.05} until={N1} text="NORA, YOUR CRUSH" x={600} y={400} c="#F0708F" />
</>; };
const PriceShot: React.FC<P> = ({ t, a, b }) => { const c = f("price", 0.62); return <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, face(910, 640, 1.55, 2), face(900, 640, 1.7, 3)], [c, C(560, 1010, 1.2, -2), C(585, 1010, 1.3, 0)]]), [c])}>
    <Yard t={t}><Barrel t={t} x={480} boost={t > c ? 1.25 : 1} /><Over t={t} mud={1} emo={[[0, "smug"], [c, "laugh"]]} /></Yard>
  </Stage>
  <FX.Grade mood="emergency" o={0.3} />
  {t < c && <FX.Slam t={t} at={f("price", 0.32)} until={c} text="$9,000" c="#FFD23F" y={310} />}
</>; };
const All: React.FC<P> = ({ t, a, b }) => { const c = f("all", 0.52); return t < c ? <AbsoluteFill><svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ transform: `scale(${1.02 + 0.05 * (t - a)})` }}><Savings t={t} k={clamp((t - a) / (c - a - 0.2))} /></svg>
  <AbsoluteFill style={{ boxShadow: "inset 0 0 200px 70px #14123A" }} /><FX.NameTag t={t} at={a + 0.15} until={c - 0.1} text="3 SUMMERS OF WORK" x={540} y={250} c="#2F9E62" /></AbsoluteFill> : <>
  <Stage cam={cuts(t, b, [[c, C(500, 860, 1.25, 1), C(480, 800, 1.5, 0)]])}>
    <Yard t={t}><Actor who="NOAH" t={t} x={690} pose="slump" emo={[[0, "sad"], [c + 0.5, "worried"]]} face={-0.3} turn={-0.4} {...LI} /><Gran t={t} x={lerp(230, 305, ease(t, c, c + 0.6))} pose="reachOut" emo="love" face={0.35} turn={0.45} /></Yard>
  </Stage>
  <FX.Grade mood="cold" o={0.35} />
</>; };
const C1 = f("copy", 0.68);
const Copy: React.FC<P> = ({ t, a, b }) => t < C1 ? <>
  <Stage cam={cuts(t, b, [[a, face(420, 740, 1.75, 1), face(420, 735, 2.05, 0)]], 0.7)}>
    <Yard t={t}><Gran t={t} x={420} pose="handOnChest" emo={[[0, "worried"], [s("copy"), "love"], [f("copy", 0.3), "smug"]]} face={0.25} turn={[[0, 0.3], [a + 0.08, -0.45], [a + 0.4, 0.4]]} /></Yard>
  </Stage>
  <FX.Grade mood="golden" o={0.45} />
</> : <AbsoluteFill><svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ transform: `scale(${1.02 + 0.06 * (t - C1)})` }}><Past t={t} at={C1} /></svg><FX.NameTag t={t} at={C1 + 0.1} until={b - 0.1} text="GRANDMA, 1974" x={700} y={330} c="#7B4FC0" /></AbsoluteFill>;
const Which: React.FC<P> = ({ t, a, b }) => { const c = f("which", 0.42); return <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, face(540, 690, 1.75, -2), face(540, 685, 2.0, 0)], [c, C(605, 1010, 1.24, 1), C(600, 1000, 1.32, 0)]]), [c])}>
    <Yard t={t}>{t < c ? <Actor who="NOAH" t={t} x={540} pose="stand" emo="shocked" face={-0.2} turn={-0.25} {...LI} {...say(t, "YOU")} /> : <><Barrel t={t} x={480} /><Over t={t} mud={1} emo="smug" price={c - 1} /></>}</Yard>
  </Stage>
  <FX.Grade mood="golden" o={0.35} />
</>; };
const G1 = f("forget", 0.42), money = (k: number) => "$" + (Math.round(clamp(k) * 12) * 30 || 30) + ",000,000"; // 12 paintings x 30 million
const Forget: React.FC<P> = ({ t, a, b }) => t < G1 ? <>
  <Stage cam={cuts(t, b, [[a, face(420, 800, 1.35, -2), face(420, 790, 1.5, 0)]], 0.7)}>
    <Yard t={t}><Gran t={t} x={420} pose="shrug" emo="smug" face={0.25} turn={0.3} /></Yard>
  </Stage>
  <FX.Grade mood="golden" o={0.45} />
</> : <><Cellar t={t} a={G1} count /><FX.NameTag t={t} at={G1 + 0.05} until={G1 + 1.2} text="HIS DAD'S BASEMENT" x={540} y={330} c="#7B4FC0" /></>;
const Cellar: React.FC<{ t: number; a: number; count?: boolean }> = ({ t, a, count }) => <AbsoluteFill><svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ transform: `scale(${1.02 + 0.05 * (t - a)})` }}><g transform={count ? undefined : "translate(0 130)"}><Basement t={t} at={count ? a : -9} out={count ? undefined : a + 0.3} /></g>{!count && <rect width={1080} height={134} fill="#2A2450" />}{count && <Price t={t} at={a + 1.4} x={540} y={250} s={1.35} text={money((t - a - 1.4) / 0.45)} />}</svg><AbsoluteFill style={{ boxShadow: "inset 0 0 220px 80px #14123A" }} /></AbsoluteFill>;
const Vote: React.FC<P> = ({ t, a, b }) => { const q = f("vote", 0.32), h = f("vote", 0.56), r = f("vote", 0.86), hot = r + 0.2, up = t < q + 0.15; // A: you point at it; B: the cellar; then it catches fire and you smile
  const me = <Actor who="NOAH" t={t} x={145} pose={[[0, { lean: 6, sh: 8, head: 4, R: { x: -150, y: 322, h: 38, s: "chest" }, L: { x: 150, y: 20, h: 0, s: "grip", z: 1 } }], [q + 0.15, "stand"]]} holdL={up ? <Phone /> : undefined} emo={[[0, "determined"], [q, "smug"], [hot + 0.1, "happy"]]} face={0.3} turn={0.35} {...LI} />;
  if (up) return <><Stage cam={cuts(t, b, [[a, C(560, 830, 1.12, 0), C(560, 820, 1.2, 0)]], 0.7)}>
    <Yard t={t}><Actor who="COLE" t={t} x={810} seed={6} pose={{ lean: 6, sh: 14, head: 0, L: { x: 110, y: 330, h: 10, s: "open", z: 1 }, R: { x: -150, y: 322, h: 38, s: "chest" } }} emo="shocked" face={-0.35} turn={-0.4} {...LI} /></Yard>
  </Stage><svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", overflow: "visible", transform: `translate(${-250 - 500 * (1 - ease(t, a, a + 0.2))}px, 130px) scale(0.6) rotate(4deg)` }}><Search t={t} k={1} /></svg><FX.Grade mood="golden" o={0.35} />{cards(t)}</>;
  return t >= h && t < r ? <><Cellar t={t} a={h} />{cards(t)}</> : <>
  <Stage cam={cuts(t, b, [[a, C(540, 805, 1.04, 0), C(545, 800, 1.1, 0)], [q, C(555, 800, 1.1, -2), C(550, 795, 1.17, 0)], [r, C(540, 805, 1.04, 0), C(540, 800, 1.1, 0)]], 0.7)}>
    <Yard t={t}>{!up && me}
      <Barrel t={t} x={480} /><Over t={t} x={930} mud={1} burn={clamp((t - hot) / 0.7)} emo={[[0, "smug"], [q, "laugh"], [r, "smug"], [hot + 0.2, "laugh"]]} ps={0.72} price={up ? undefined : a - 1} />{up && me}</Yard>
  </Stage>
  <FX.Grade mood="golden" o={0.35} />
  {cards(t)}
</>; };
// "Show him": the match on your phone, held up in his face
const Phone: React.FC = () => <g transform="translate(26 -130) rotate(6) scale(1.6)" stroke="#1A1428" strokeWidth={5}><rect x={-74} y={-128} width={148} height={250} rx={20} fill="#2B2F48" /><rect x={-60} y={-112} width={120} height={218} rx={10} fill="#FFFFFF" strokeWidth={4} /><g transform="translate(0 6)"><Cat s={0.27} /></g><rect x={-54} y={-104} width={108} height={42} rx={9} fill="#10A858" strokeWidth={4} /><text y={-71} textAnchor="middle" fontFamily={FX.font} fontWeight={900} fontSize={34} fill="#FFFFFF" stroke="none">$30M</text></g>;
const cards = (t: number) => <><FX.VoteCards t={t} at={s("vote") + 0.05} a={["SHOW HIM", "what he is burning"]} b={["SAY NOTHING", "empty his basement"]} />
  <FX.FollowPill t={t} at={f("vote", 0.62)} text={getInputProps().yt ? "Subscribe for Part 2" : "Follow for Part 2"} /></>;
const SHOTS: [string, React.FC<P>][] = [["proof", Proof], ["boots", Boots], ["idea", Idea], ["burn", Burn], ["five", Five], ["why", Why], ["nora", NoraShot], ["price", PriceShot], ["all", All], ["copy", Copy], ["which", Which], ["forget", Forget], ["vote", Vote]];
const LIST: [number, React.FC<P>][] = SHOTS.map(([id, S]) => [pre(id), S]);
const CUTS: [string, "whip" | "ink" | "flash" | "iris" | "shatter"][] = [["idea", "whip"], ["five", "whip"], ["price", "ink"], ["vote", "flash"]];
const COLORS = { NARRATOR: "#FFFFFF", NORA: "#FFC2D6", COLE: "#A9CCFF", YOU: "#FFD9A8", GRAN: "#DCC6FF" };
export const Film: React.FC = () => {
  const t = useCurrentFrame() / 30;
  let k = 0; LIST.forEach((l, i) => { if (t >= l[0]) k = i; });
  const Shot = LIST[k][1], b = k + 1 < LIST.length ? LIST[k + 1][0] : duration;
  return (
    <AbsoluteFill style={{ background: "#0B0918" }}>
      <Shot t={t} a={LIST[k][0]} b={b} />
      <FX.Captions t={t} lines={L} colors={COLORS} />
      {CUTS.map(([id, kind]) => <FX.Transition key={id} t={t} at={pre(id)} kind={kind} c={kind === "flash" ? "#FFE7B0" : undefined} />)}
      <Audio src={staticFile("paint1/mix.wav")} />
    </AbsoluteFill>
  );
};
