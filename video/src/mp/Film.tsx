// "The Bully Humiliated the Cleaner. She's My Mom", Part 1 (misterwhatif, HQ style): shots, cuts, acting, camera.
// Same pattern as ../tx/Film.tsx: lines are found by "id"; a shot = [start, component of time].
import React from "react";
import { AbsoluteFill, Audio, getInputProps, staticFile, useCurrentFrame } from "remotion";
import tl from "../../public/mop1/timeline.json";
import lips from "../../public/mop1/lips.json";
import { Stage, Cam, NIGHT, camMove, clamp, ease, lerp, lipAt } from "../hq/core";
import { Actor, FIT } from "../hq/body";
import * as FX from "../hq/fx";
import { School } from "../tx/sets";
import { Cafeteria, CAF_LIGHT, Spill, Tray, Cart, Clip, Mop } from "./sets";

type Line = { id: string; scene: string; who: string; text: string; start: number; end: number };
const L = tl.lines as Line[];
const li = (id: string) => { const l = L.find((x) => x.id === id); if (!l) throw new Error(`no line "${id}"`); return l; };
const s = (id: string) => li(id).start, e = (id: string) => li(id).end, f = (id: string, k: number) => lerp(s(id), e(id), k);
const w = (id: string, k: number) => (li(id) as unknown as { at: number[] }).at[k]; // when word k of a line starts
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
const RED = "#FF5266", LI = { light: CAF_LIGHT };
// down on the floor: a deep crouch, one gloved hand in the food
const KNEEL = { lean: 14, crouch: 300, hip: -20, sh: 6, head: 6, feet: [-150, 120] as [number, number], R: { x: 60, y: 330, h: 20, s: "relaxed" as const, z: 1 as const }, L: { x: 190, y: 330, h: -10, s: "relaxed" as const, z: 1 as const } };
const Mom: React.FC<{ t: number } & Partial<React.ComponentProps<typeof Actor>>> = ({ t, ...p }) => <Actor who="DOCTOR" t={t} x={330} pose={KNEEL} emo="sad" {...LI} {...p} {...say(t, "MOM")} />;

// the two big words, small and high enough that the ink never reaches a face
const Word: React.FC<{ children: React.ReactNode }> = ({ children }) => <AbsoluteFill className="word" style={{ transform: "scale(0.62)", transformOrigin: "50% 210px" }}><style>{".word svg{overflow:visible}"}</style>{children}</AbsoluteFill>;

const O1 = f("maid", 0.42);
const Maid: React.FC<P> = ({ t, b }) => <>
  <Stage cam={FX.kick(t, cuts(t, b, [[0, C(540, 940, 1.13, -1), C(545, 940, 1.18, 0)], [O1, face(790, 610, 1.75, 3), face(785, 605, 2.0, 4)]], 1.3), [0.05, O1])}>
    <Cafeteria t={t}>
      <Mom t={t} x={265} emo="worried" tears seed={9} face={0.25} turn={0.35} />
      <Spill x={520} y={1705} k={ease(t, -0.35, 0.05)} />
      <Actor who="COLE" t={t} x={810} seed={6} pose={{ lean: 14, hip: 10, sh: 8, tilt: -4, head: 8, feet: [-104, 100], R: { x: -168, y: 384, h: 4, s: "fist" }, L: { x: 235, y: 262, h: 38, s: "point", z: 1, u: 0.86, f: 0.9, hs: 1.5, fl: true } }} emo={[[-2, "angry"], [O1, "laugh"]]} face={-0.35} turn={[[0, -0.45], [O1, -0.2]]} {...LI} {...say(t, "COLE")} holdR={<g transform="translate(0 40) rotate(-64)"><Tray /></g>} />
    </Cafeteria>
  </Stage>
  <FX.Grade mood="golden" o={0.35} />
  <AbsoluteFill style={{ transform: "scale(0.72)", transformOrigin: "50% 200px" }}><FX.HookTitle t={t} l1="NOBODY KNOWS" l2="SHE'S MY MOM" until={b} y={290} c="#FF2E63" /></AbsoluteFill>
</>;
const M1 = f("mom", 0.42);
const MomShot: React.FC<P> = ({ t, a, b }) => <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, face(330, 960, 1.7, -2), face(335, 955, 1.95, 0)], [M1, face(540, 690, 1.7, 2), face(540, 690, 2.05, 0)]]), [M1])}>
    <Cafeteria t={t}>{t < M1 ? <><Mom t={t} face={0.15} turn={0.1} emo="sad" tears /><Spill x={560} y={1705} k={1} /></>
      : <Actor who="NOAH" t={t} x={540} pose="stand" emo={[[0, "worried"]]} face={-0.2} turn={-0.2} {...LI} />}</Cafeteria>
  </Stage>
  <FX.Grade mood={t < M1 ? "golden" : "cold"} o={0.45} />
  <FX.NameTag t={t} at={M1 + 0.1} until={b - 0.3} text="YOU" x={540} y={270} c="#E8842E" />
</>;
const Floors: React.FC<P> = ({ t, a, b }) => { const c = f("floors", 0.6), sw = Math.sin((t - a) * 5); return <>
  <Stage cam={cuts(t, b, [[a, C(540, 960, 1.05, -1), C(540, 920, 1.2, 0)], [c, C(560, 900, 1.25, 1), C(560, 880, 1.36, 0)]])}>
    <School t={t} banner={false}>{t < c ? <Actor who="DOCTOR" t={t} x={470} pose={{ lean: 10, hip: 10, sh: 4, head: 8, feet: [-110, 90], R: { x: 90 + sw * 50, y: 260, h: 40, s: "grip", z: 1 }, L: { x: 180 + sw * 50, y: 330, h: -40, s: "grip", z: 1 } }} emo="sad" face={0.3} turn={0.35} light={NIGHT} />
      : <><Actor who="NOAH" t={t} x={360} pose="holdPhone" emo="determined" face={0.2} turn={0.2} light={NIGHT} /><Actor who="DOCTOR" t={t} x={760} pose="handsClasped" emo="love" face={-0.3} turn={-0.35} light={NIGHT} /></>}
      {t < c && <g transform={`translate(${732 + sw * 88} 1700) rotate(-14)`}><Mop sw={Math.cos((t - a) * 5)} len={790} /></g>}</School>
  </Stage>
  <FX.Grade mood="night" o={0.8} />
  <FX.TimeCard t={t} at={a + 0.05} until={a + 1.2} text="EVERY NIGHT" y={230} />
</>; };
const Dont: React.FC<P> = ({ t, a, b }) => { const w = Math.sin(Math.max(0, t - f("dont", 0.35)) * 9) * 0.3 * (t > f("dont", 0.35) && t < f("dont", 0.85) ? 1 : 0); return <>
  <Stage cam={cuts(t, b, [[a, face(330, 960, 1.75, 1), face(330, 955, 2.2, 0)]], 0.7)}>
    <Cafeteria t={t}><Mom t={t} emo={[[0, "sad"], [f("dont", 0.3), "worried"]]} face={0.15} turn={0.15 + w} tears look={{ x: 0.5, y: -0.4 }} /></Cafeteria>
  </Stage>
  <FX.Grade mood="cold" o={0.5} />
</>; };
const Know: React.FC<P> = ({ t, a, b }) => { const c = f("know", 0.6); return <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(560, 890, 1.12, 1), C(560, 870, 1.2, 0)], [c, face(800, 610, 1.8, 3), face(800, 605, 2.0, 4)]]), [c])}>
    <Cafeteria t={t}><Actor who="NOAH" t={t} x={260} pose="slump" emo={[[0, "scared"], [c, "worried"]]} face={0.3} turn={0.4} {...LI} />
      <Actor who="COLE" t={t} x={820} pose={[[0, "crossArms"], [c, "shrug"]]} emo={[[0, "smug"], [c, "laugh"]]} face={-0.3} turn={-0.35} {...LI} {...say(t, "COLE")} /></Cafeteria>
  </Stage>
  <FX.Grade mood="golden" o={0.35} />
</>; };
const Yes: React.FC<P> = ({ t, a, b }) => { const c = f("yes", 0.42); return <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, face(540, 690, 1.7, -2), face(540, 685, 1.85, 0)], [c, face(540, 690, 2.0, 0), face(540, 685, 2.3, 0)]], 0.8), [c])}>
    <Cafeteria t={t}><Actor who="NOAH" t={t} x={540} pose="fists" emo={[[0, "worried"], [a + 0.25, "determined"]]} face={0.2} turn={0.2} {...LI} {...say(t, "YOU")} /></Cafeteria>
  </Stage>
  <FX.Grade mood="emergency" o={0.2} />
  <Word><FX.Slam t={t} at={c} until={b} text="MY MOM" c="#FFD23F" y={310} /></Word>
</>; };
const Dies: React.FC<P> = ({ t, a, b }) => <>
  <Stage cam={cuts(t, b, [[a, face(700, 600, 1.55, -2), face(700, 595, 1.85, 0)]], 0.7)}>
    <Cafeteria t={t} film><Actor who="COLE" t={t} x={700} seed={6} pose="crossArms" emo={[[0, "laugh"], [a + 0.22, "shocked"], [a + 0.6, "worried"]]} face={-0.2} turn={[[0, -0.25], [a + 0.55, -0.45]]} {...LI} /></Cafeteria>
  </Stage>
  <FX.Grade mood="cold" o={0.4} />
</>;
const Kneel: React.FC<P> = ({ t, a, b }) => { const c = f("kneel", 0.55), h = f("kneel", 0.28), w = ease(t, c - 0.1, c + 0.7); return <>
  <Stage cam={cuts(t, b, [[a, C(400, 1150, 1.15, -1), C(400, 1150, 1.25, 0)], [h, face(440, 985, 1.42, 2), face(445, 980, 1.6, 0)], [c, C(560, 1130, 1.1, 1), C(560, 1140, 1.22, 0)]])}>
    <Cafeteria t={t} behind={t > c && <FX.HeartBits x={860} y={1050} t={t} at={c + 0.9} n={12} />}>
      <Mom t={t} x={530} emo={[[0, "worried"], [h + 0.1, "love"]]} face={-0.2} turn={[[0, -0.35], [c + 0.3, 0.35]]} tears />
      <Actor who="NOAH" t={t} x={170} pose={[[0, "stand"], [a + 0.15, KNEEL]]} emo={[[0, "determined"], [h, "love"]]} face={0.3} turn={0.4} {...LI} />
      {w > 0 && <Actor who="NORA" t={t} x={lerp(1240, 900, w)} pose={w < 1 ? "stand" : [[0, "stand"], [c + 0.7, KNEEL]]} walk={w < 1 ? 1 : 0} emo={[[0, "determined"], [c + 0.95, "love"]]} face={-0.3} turn={-0.4} {...LI} />}
      <Spill x={560} y={1720} k={1} /></Cafeteria>
  </Stage>
  <FX.Grade mood="golden" o={0.55} />
  <FX.NameTag t={t} at={c + 0.8} until={b} text="NORA, YOUR CRUSH" x={640} y={430} c="#F0708F" />
</>; };
const WatchShot: React.FC<P> = ({ t, a, b }) => { const c = f("watch", 0.55); return <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(560, 850, 1.15, 1), C(560, 830, 1.25, 0)], [c, face(700, 560, 1.7, -3), face(700, 555, 1.9, -4)]]), [c])}>
    <Cafeteria t={t}><Actor who="NOAH" t={t} x={180} pose={KNEEL} emo="angry" face={0.35} turn={0.5} look={{ x: 0.4, y: -0.6 }} {...LI} />
      <Actor who="COLE" t={t} x={700} pose={[[0, "crossArms"], [c, { sh: 10, lean: -3, R: { x: -150, y: 440, h: -2, s: "relaxed" }, L: { x: 190, y: 10, h: 176, s: "open", z: 2 } }]]} emo={[[0, "smug"], [c, "angry"], [c + 0.8, "smug"]]} face={-0.2} turn={-0.2} {...LI} {...say(t, "COLE")} /></Cafeteria>
  </Stage>
  <FX.Grade mood="emergency" o={0.25} />
</>; };
const CartShot: React.FC<P> = ({ t, a, b }) => { const c = f("cart", 0.5); return <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(540, 1240, 1.5, -2), C(520, 1220, 2.1, 0)], [c, C(540, 900, 1.05, 2), C(540, 890, 1.16, 0)]]), [a + 0.05, c])}>
    <Cafeteria t={t} gasp={t > w("cart", 7) - 0.1}>{t < c ? <Cart x={540} y={1700} s={1.35} t={t} watch /> : <><Cart x={150} y={1690} t={t} watch /><Actor who="DOCTOR" t={t} x={440} pose="handsClasped" emo="shocked" face={0.1} turn={-0.3} {...LI} /><Actor who="NOAH" t={t} x={800} pose="stand" emo="shocked" face={-0.3} turn={-0.4} {...LI} /></>}</Cafeteria>
  </Stage>
  <FX.Grade mood={t < c ? "golden" : "cold"} o={0.5} />
</>; };
const REED_POINT = { lean: 8, hip: 16, sh: 8, tilt: -4, head: 3, feet: [-104, 100] as [number, number], R: { x: -168, y: 384, h: 4, s: "fist" as const }, L: { x: 262, y: 120, h: 86, s: "point" as const, z: 1 as const, u: 0.74, f: 0.8, hs: 1.5, fl: true } };
const Fired: React.FC<P> = ({ t, a, b }) => { const c = f("fired", 0.42), n = pre("never"); return <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(560, 870, 1.12, 1), C(560, 850, 1.2, 0)], [c, face(800, 590, 1.75, -2), face(800, 585, 1.95, 0)], [n, face(270, 760, 1.75, 1), face(270, 755, 2.05, 0)]]), [c, n])}>
    <Cafeteria t={t}><Actor who="DOCTOR" t={t} x={270} pose="handsClasped" emo={[[0, "worried"], [n, "cry"]]} tears={t > n} face={0.25} turn={0.35} {...LI} {...say(t, "MOM")} />
      <Actor who="HALE" t={t} x={810} pose={[[0, REED_POINT], [n - 0.35, "crossArms"]]} emo={[[0, "determined"], [s("fired") + 0.12, "furious"]]} face={-0.3} turn={-0.35} {...LI} {...say(t, "REED")} /></Cafeteria>
  </Stage>
  <FX.Grade mood={t > n ? "cold" : "emergency"} o={0.35} />
  {t < c && <Word><FX.Slam t={t} at={f("fired", 0.18)} until={c} text="FIRED" c={RED} y={320} /></Word>}
  <FX.NameTag t={t} at={c + 0.15} until={n - 0.3} text="THE PRINCIPAL" x={540} y={330} c="#33384E" />
</>; };
const Wink: React.FC<P> = ({ t, a, b }) => <>
  <Stage cam={cuts(t, b, [[a, C(600, 760, 1.3, 0), face(700, 620, 2.2, -4)]])}>
    <Cafeteria t={t}><Actor who="COLE" t={t} x={700} pose="handsPockets" emo="smug" face={-0.2} turn={[[0, 0.3], [a + 0.5, -0.1]]} {...LI} /><Actor who="HALE" t={t} x={150} pose="handsOnHips" emo="angry" face={-0.4} turn={-0.6} {...LI} /></Cafeteria>
  </Stage>
  <FX.Grade mood="emergency" o={0.3} />
</>;
const K1 = f("film", 0.42);
const FilmShot: React.FC<P> = ({ t, a, b }) => t < K1 ? <>
  <Stage cam={cuts(t, b, [[a, C(540, 860, 1.25, 1), C(620, 830, 1.42, 0)]])}>
    <Cafeteria t={t}><Actor who="NOAH" t={t} x={860} pose="slump" emo={[[0, "sad"], [a + 0.5, "shocked"], [a + 1.0, "worried"]]} face={-0.3} turn={-0.45} {...LI} /><Actor who="NORA" t={t} x={450} pose="holdPhone" emo="determined" face={0.25} turn={0.35} {...LI} {...say(t, "NORA")} /></Cafeteria>
  </Stage>
  <FX.Grade mood="golden" o={0.4} />
</> : <AbsoluteFill>
  <Stage cam={cuts(t, b, [[K1, C(540, 1000, 1.25, -1), C(560, 990, 1.32, 1)]])}><Cafeteria t={t} film /></Stage>
  <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", transform: `scale(${0.98 + 0.05 * (t - K1)}) rotate(${Math.sin(t * 1.7) * 0.9 - 1}deg)` }}><Clip t={t} k={clamp((t - K1) / Math.max(0.6, b - K1 - 0.15))} /></svg>
</AbsoluteFill>;
const Vote: React.FC<P> = ({ t, a, b }) => { const q = w("vote", 10) - 0.08, r = w("vote", 20); return <>
  <Stage cam={cuts(t, b, [[a, C(540, 800, 1.04, 0), C(545, 790, 1.08, 0)], [q, C(610, 800, 1.07, 1), C(610, 800, 1.11, 2)], [r, C(550, 800, 1.04, 0), C(550, 795, 1.07, 0)]], 0.7)}>
    <Cafeteria t={t} film>
      <Actor who="NORA" t={t} x={515} pose="holdPhone" emo={[[0, "determined"], [q, "angry"]]} face={0.1} turn={[[0, 0], [q, 0.4], [r, 0]]} {...LI} />
      <Actor who="NOAH" t={t} x={200} pose="fists" emo="determined" face={0.3} turn={[[0, 0.4], [r, 0.05]]} {...LI} />
      <Actor who="COLE" t={t} x={895} pose={[[0, "crossArms"], [q, { lean: 10, hip: 10, sh: 4, head: 8, feet: [-104, 90], R: { x: 110, y: 270, h: 40, s: "grip", z: 1 }, L: { x: 160, y: 340, h: -40, s: "grip", z: 1 } }]]} emo={[[0, "smug"], [w("vote", 6), "shocked"], [w("vote", 8), "scared"], [q + 0.1, "sad"]]} tears={t > q + 0.3} face={-0.3} turn={-0.35} {...LI} />
      {t > q + 0.15 && <g transform={`translate(${690 + Math.sin(t * 5) * 30} 1720) rotate(${4 - Math.sin(t * 5) * 2.6})`}><Mop sw={Math.cos(t * 5)} len={800} /></g>}
    </Cafeteria>
  </Stage>
  <FX.Grade mood="golden" o={0.35} />
  <FX.VoteCards plain={!!getInputProps().yt} t={t} at={s("vote") + 0.05} a={["PLAY IT", "on the big screen"]} b={["DELETE IT", "he scrubs all year"]} />
  <FX.FollowPill t={t} at={r - 0.1} text={getInputProps().yt ? "Subscribe for Part 2" : "Follow for Part 2"} />
</>; };
const LIST: [number, React.FC<P>][] = [[0, Maid], [pre("mom"), MomShot], [pre("floors"), Floors], [pre("dont"), Dont], [pre("know"), Know], [pre("yes"), Yes], [e("yes") + 0.1, Dies], [s("kneel") - 0.12, Kneel], [pre("watch"), WatchShot], [pre("cart"), CartShot], [pre("fired"), Fired], [pre("wink"), Wink], [pre("film"), FilmShot], [pre("vote"), Vote]];
const CUTS: [string, "whip" | "ink" | "flash" | "iris" | "shatter"][] = [["floors", "ink"], ["dont", "whip"], ["cart", "flash"], ["film", "whip"], ["vote", "flash"]];
const COLORS = { NARRATOR: "#FFFFFF", NORA: "#FFC2D6", COLE: "#A9CCFF", YOU: "#FFD9A8", MOM: "#FFE27A", REED: "#D5D9E8" };
const VARSITY = FIT.COLE; // in option B he wears her uniform: apron, yellow gloves and all
export const Film: React.FC = () => {
  const t = useCurrentFrame() / 30;
  FIT.COLE = t > w("vote", 10) - 0.08 ? FIT.DOCTOR : VARSITY; // set on every frame, so any frame can be rendered on its own
  let k = 0; LIST.forEach((l, i) => { if (t >= l[0]) k = i; });
  const Shot = LIST[k][1], b = k + 1 < LIST.length ? LIST[k + 1][0] : duration;
  return (
    <AbsoluteFill style={{ background: "#0B0918" }}>
      <Shot t={t} a={LIST[k][0]} b={b} />
      <FX.Captions t={t} lines={L} colors={COLORS} />
      {CUTS.map(([id, kind]) => <FX.Transition key={id} t={t} at={pre(id)} kind={kind} c={kind === "flash" ? "#FFE7B0" : undefined} />)}
      <Audio src={staticFile("mop1/mix.wav")} />
    </AbsoluteFill>
  );
};
