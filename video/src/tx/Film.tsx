// "He Pays Me $50 a Text to Steal My Crush", Part 1 (misterwhatif, HQ style): shots, cuts, acting, camera.
// Same pattern as ../hq/Film.tsx: lines are found by "id"; a shot = [start, component of time].
import React from "react";
import { AbsoluteFill, Audio, getInputProps, staticFile, useCurrentFrame } from "remotion";
import tl from "../../public/texts1/timeline.json";
import lips from "../../public/texts1/lips.json";
import { Stage, Plane, Cam, NIGHT, camMove, clamp, ease, lerp } from "../hq/core";
import { Actor, TouchHand } from "../hq/body";
import { Bedroom } from "../hq/home";
import * as FX from "../hq/fx";
import { School, HerRoom, Field, Bench, Chat, Cash, SCHOOL_LIGHT, HER_LIGHT, FIELD_LIGHT } from "./sets";

type Line = { id: string; scene: string; who: string; text: string; start: number; end: number };
const L = tl.lines as Line[];
const li = (id: string) => { const l = L.find((x) => x.id === id); if (!l) throw new Error(`no line "${id}"`); return l; };
const s = (id: string) => li(id).start, e = (id: string) => li(id).end, f = (id: string, k: number) => lerp(s(id), e(id), k);
const pre = (id: string) => { const i = L.indexOf(li(id)); return i ? (L[i - 1].end + L[i].start) / 2 : 0; };
const say = (t: number, who: string) => {
  const on = L.some((l) => l.who === who && t >= l.start && t <= l.end), k = Math.round(t * 30);
  return on ? { talk: true, lip: lips.shape[k] ? { o: Number(lips.open[k]) / 9, v: lips.shape[k] } : undefined } : { talk: false };
};
const C = (x: number, y: number, z: number, r = 0): Cam => ({ x, y, z, r });
export const duration = e("vote") + 0.55;
const face = (x: number, y: number, z: number, r = 0) => C(x, y + 150 / z, z, r);
const low = (x: number, y: number, z: number, r = 0) => C(x, y - 80 / z, z, r);
const cuts = (t: number, end: number, segs: [number, Cam, Cam?][], shake = 1): Cam => {
  let k = 0; segs.forEach((g, i) => { if (t >= g[0]) k = i; });
  const [a, A, B = { ...A, z: A.z * 1.07 }] = segs[k];
  return FX.handheld(t, camMove(t, a, k + 1 < segs.length ? segs[k + 1][0] : end, A, B, (x, p, q) => clamp((x - p) / Math.max(0.1, q - p))), shake, k);
};
type P = { t: number; a: number; b: number };
const PINK = "#F0708F", RED = "#FF5266";

// ---------- the shots ----------
const O1 = f("offer", 0.4), O2 = f("offer", 0.74);
const Offer: React.FC<P> = ({ t, b }) => <>
  <Stage cam={FX.kick(t, cuts(t, b, [[0, C(545, 885, 1.0, -1), C(545, 885, 1.08, 0)], [O1, face(870, 610, 1.75, 2), face(870, 605, 1.95, 3)], [O2, face(200, 690, 1.75, -2), face(200, 690, 2.05, -1)]], 1.3), [0.03, O1, O2])}>
    <School t={t} banner={false}>
      <Actor who="NOAH" t={t} x={200} pose={[[0, "slump"], [0.25, "stand"]]} emo={[[0, "shocked"], [O2 + 0.1, "worried"], [O2 + 0.75, "shocked"]]} face={0.3} turn={[[0, 0.4], [O2 + 0.4, 0.15]]} light={SCHOOL_LIGHT} />
      <Actor who="COLE" t={t} x={870} pose={[[0, "reachOut"], [O1, "thumbToSelf"]]} holdL={t < O1 ? <Cash s={1.25} /> : undefined} emo="smug" face={-0.35} turn={-0.35} light={SCHOOL_LIGHT} {...say(t, "COLE")} />
    </School>
  </Stage>
  <FX.Grade mood="golden" o={0.4} />
</>;
const CR = f("crush", 0.52);
const Crush: React.FC<P> = ({ t, a, b }) => { const w = ease(t, a - 0.6, CR - 0.1), x = lerp(690, 540, w); return <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, face(600, 760, 1.35, 1), face(540, 745, 1.75, 0)], [CR, low(300, 700, 1.55, -2), low(300, 700, 1.75, 0)]]), [CR])}>
    <School t={t} banner={false} behind={t >= CR && <FX.HeartBits x={300} y={820} t={t} at={CR + 0.05} n={16} />}>
      {t < CR ? <Actor who="NORA" t={t} x={x} pose="handsClasped" emo="happy" face={-0.15} turn={[[0, -0.35], [a + 0.6, 0.05]]} walk={0.8} light={SCHOOL_LIGHT} />
        : <Actor who="NOAH" t={t} x={300} pose="handOnChest" emo="love" face={0.25} turn={0.25} light={SCHOOL_LIGHT} />}
    </School>
  </Stage>
  <FX.Grade mood="golden" o={0.6} />
  <FX.NameTag t={t} at={a + 0.12} until={CR - 0.1} text="NORA" x={540} y={400} c={PINK} />
  <FX.Slam t={t} at={f("crush", 0.72)} until={b - 0.5} text="CRUSH" c={PINK} y={350} />
</>; };
const Insult: React.FC<P> = ({ t, a, b }) => { const c = f("insult", 0.55); return <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(560, 890, 1.15, 1), C(560, 870, 1.24, 0)], [c, face(850, 610, 1.85, -3), face(850, 610, 2.1, -4)]]), [c])}>
    <School t={t} banner={false}>
      <Actor who="NOAH" t={t} x={250} pose="slump" emo={[[0, "worried"], [f("insult", 0.3), "sad"]]} face={0.3} turn={0.4} light={SCHOOL_LIGHT} />
      <Actor who="COLE" t={t} x={850} pose={[[0, "shrug"], [c - 0.1, "thumbToSelf"]]} emo={[[0, "smug"], [c, "laugh"], [c + 0.9, "smug"]]} face={-0.3} turn={[[0, -0.45], [c, 0.1]]} light={SCHOOL_LIGHT} {...say(t, "COLE")} />
    </School>
  </Stage>
  <FX.Grade mood="golden" o={0.4} />
  <FX.NameTag t={t} at={a + 0.1} until={c - 0.05} text="COLE" x={820} y={330} c="#1E5BB8" />
</>; };
const Yes: React.FC<P> = ({ t, a, b }) => { const c = f("yes", 0.36); return <>
  <Stage cam={cuts(t, b, [[a, C(540, 900, 1.15, -1), C(540, 860, 1.25, 0)], [c, face(540, 700, 1.6, 1), face(540, 690, 1.95, 0)]])}>
    <Bedroom t={t} mode="night"><Actor who="NOAH" t={t} x={540} pose="holdPhone" holdR={t < c ? <Cash s={1.15} /> : undefined} emo={[[0, "worried"], [c, "determined"], [f("yes", 0.62), "love"]]} face={0.15} turn={[[0, -0.3], [c, 0.15]]} look={{ x: -0.2, y: 0.5 }} light={NIGHT} /></Bedroom>
  </Stage>
  <FX.Grade mood="night" o={0.6} />
</>; };
const TAP = f("text1", 0.93);
const Text1: React.FC<P> = ({ t, a }) => <Chat t={t} from={a} title="NORA" sub="You're texting as COLE" bubs={[{ at: a, rows: ["hey Cole :)"] }, { at: TAP + 0.05, me: true, rows: ["Mondays are only", "good because", "you walk in"] }]} size={86}
  draft={{ from: a + 0.1, to: f("text1", 0.78), rows: ["Mondays are", "only good", "because you", "walk in"] }} tap={TAP} />;
const Melts: React.FC<P> = ({ t, a, b }) => { const c = f("melts", 0.5); return <>
  <Stage cam={cuts(t, b, [[a, C(540, 910, 1.2, 1), C(540, 880, 1.3, 0)], [c, face(540, 740, 1.75, -1), face(540, 735, 2.05, 0)]])}>
    <HerRoom t={t} behind={<FX.HeartBits x={540} y={860} t={t} at={c + 0.1} n={18} />}><Actor who="NORA" t={t} x={540} pose={[[0, "holdPhone"], [c + 0.3, "handOnChest"]]} emo={[[0, "shocked"], [c, "love"]]} face={-0.1} turn={[[0, -0.2], [c, 0.1]]} look={{ x: -0.1, y: t < c ? 0.6 : 0 }} light={HER_LIGHT} {...say(t, "NORA")} /></HerRoom>
  </Stage>
  <FX.Grade mood="sunset" o={0.35} />
</>; };
// the pile of texts, then her, then who gets the credit
const M1 = f("money", 0.42), M2 = f("money", 0.8);
const TEXTS = [["You laugh before", "the joke ends"], ["I saved you a seat"], ["Your drawings", "belong in a museum"], ["I like who I am", "around you"], ["Rain is better", "with you in it"], ["Goodnight, Nora"], ["You make this", "town less small"], ["Still thinking", "about your laugh"], ["Save me a dance"], ["You were right", "about the stars"], ["Can't sleep.", "Your fault :)"], ["You're my", "favorite hello"]];
const Pile: React.FC<P> = ({ t, a, b }) => <Chat t={t} from={a - 1} title="NORA" sub="You're texting as COLE" size={72} scroll={ease(t, a - 0.6, b + 0.3) * 1750} bubs={TEXTS.map((rows, i) => ({ at: a - 1 + i * 0.12, me: true, rows }))} />;
const Falls: React.FC<P> = ({ t, a, b }) => <>
  <Stage cam={cuts(t, b, [[a, face(540, 760, 1.3, -2), face(540, 740, 1.75, 1)]])}>
    <HerRoom t={t} behind={<FX.HeartBits x={540} y={860} t={t} at={a + 0.15} n={20} />}><Actor who="NORA" t={t} x={540} pose={[[0, "holdPhone"], [a + 0.5, "handsClasped"]]} emo={[[0, "laugh"], [a + 0.7, "love"]]} face={0.15} turn={[[0, -0.15], [a + 0.6, 0.25]]} light={HER_LIGHT} /></HerRoom>
  </Stage>
  <FX.Grade mood="sunset" o={0.35} />
</>;
const ForHim: React.FC<P> = ({ t, a, b }) => {
  const cole: React.ComponentProps<typeof Actor> = { who: "COLE", t, x: 830, pose: "armAround", emo: "smug", face: -0.2, turn: [[0, -0.4], [a + 0.4, -0.1]], light: SCHOOL_LIGHT };
  return <>
    <Stage cam={FX.kick(t, cuts(t, b, [[a, C(560, 860, 1.12, 2), C(560, 850, 1.24, 0)]]), [a + 0.02])}>
      <School t={t} banner={false}>
        <Actor {...cole} /><Actor who="NORA" t={t} x={560} pose="handOnChest" emo="love" face={0.35} turn={0.5} light={SCHOOL_LIGHT} /><TouchHand {...cole} />
        <Actor who="NOAH" t={t} x={215} pose="slump" emo="sad" face={0.25} turn={0.35} light={SCHOOL_LIGHT} />
      </School>
      <Plane d={1.05}><FX.CrackedHeart x={215} y={960} t={t} at={a + 0.2} s={0.7} /></Plane>
    </Stage>
    <FX.Grade mood="cold" o={0.7} />
  </>;
};
const GetsMe: React.FC<P> = ({ t, a, b }) => { const c = f("getsme", 0.55), y = pre("yeah"), w = s("yeah") + 0.45; return <>
  <Stage cam={cuts(t, b, [[a, C(545, 880, 1.12, 0), C(545, 850, 1.2, 1)], [c, face(700, 750, 1.7, 1), face(700, 745, 1.9, 0)], [y, face(290, 690, 1.8, -1), face(290, 690, 2.15, -2)]])}>
    <School t={t}>
      <Actor who="NOAH" t={t} x={290} pose="handsPockets" emo={[[0, "neutral"], [f("getsme", 0.35), "worried"], [y, "happy"], [w, "sad"]]} face={0.3} turn={[[0, 0.45], [y + 0.2, 0.15]]} light={SCHOOL_LIGHT} {...say(t, "YOU")} />
      <Actor who="NORA" t={t} x={720} pose={[[0, "handsClasped"], [f("getsme", 0.3), "handOnChest"]]} emo="love" face={-0.3} turn={[[0, -0.4], [c, -0.15]]} light={SCHOOL_LIGHT} {...say(t, "NORA")} />
    </School>
  </Stage>
  <FX.Grade mood={t > y ? "cold" : "golden"} o={0.45} />
</>; };
const LIT = f("phone", 0.62);
const Phone: React.FC<P> = ({ t, a, b }) => { const c = f("phone", 0.5); return <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(540, 960, 1.0, 0), C(540, 1000, 1.12, 1)], [c, C(480, 1090, 1.3, -1), C(520, 1110, 1.48, 0)]]), [LIT])}>
    <Field t={t} bench={<Bench t={t} x={640} y={1500} on={LIT} />}>
      <Actor who="NOAH" t={t} x={235} pose="handsPockets" emo={[[0, "worried"], [LIT + 0.1, "shocked"]]} face={0.25} turn={[[0, -0.1], [LIT, 0.6]]} look={{ x: t > LIT ? 0.6 : 0, y: t > LIT ? 0.7 : 0 }} light={FIELD_LIGHT} />
    </Field>
  </Stage>
  <FX.Grade mood="night" o={0.4} />
  <FX.TimeCard t={t} at={a + 0.05} until={a + 1.05} text="FRIDAY NIGHT" y={1220} />
</>; };
const B1 = f("bet", 0.22), B2 = f("bet", 0.62), B3 = f("bet", 0.8);
const Bet: React.FC<P> = ({ t, a }) => <>
  <Chat t={t} from={a - 0.1} title="THE BET" sub="Cole + 4 teammates" head="#C2283F" size={88} bubs={[{ at: a, rows: ["$10,000 if she"] .concat(["says I LOVE YOU", "by midnight"]) }, { at: f("bet", 0.36), me: true, rows: ["Easy money"] }, { at: B3 - 0.1, rows: ["2 hours left"] }]} />
  <FX.Grade mood="emergency" o={0.35} />
</>;
const React1: React.FC<P> = ({ t, a, b }) => <>
  <Stage cam={cuts(t, b, [[a, low(400, 690, 1.9, 2), low(400, 690, 2.2, 0)]], 1.6)}>
    <Field t={t}><Actor who="NOAH" t={t} x={400} pose="holdPhone" emo={[[0, "shocked"], [a + 0.6, "angry"]]} turn={0.1} look={{ x: -0.1, y: 0.4 }} light={FIELD_LIGHT} /></Field>
  </Stage>
  <FX.Grade mood="cold" o={0.7} />
</>;
const DUMP = f("dump", 0.2);
const Two: React.FC<P & { cam: Cam; noah: any; cole: any; nx?: number; cx?: number }> = ({ t, cam, noah, cole, nx = 270, cx = 810 }) => <Stage cam={cam}><Field t={t} bench={<Bench t={t} x={560} y={1500} on={LIT} />}>
  <Actor who="NOAH" t={t} x={nx} light={FIELD_LIGHT} face={0.3} {...noah} {...say(t, "YOU")} /><Actor who="COLE" t={t} x={cx} light={FIELD_LIGHT} face={-0.35} {...cole} {...say(t, "COLE")} /></Field></Stage>;
const Dump: React.FC<P> = (p) => { const { t, a, b } = p, w = ease(t, a - 0.7, a + 0.55), c = f("dump", 0.42); return <>
  <Two {...p} cx={lerp(1180, 810, w)} cam={FX.kick(t, cuts(t, b, [[a, C(545, 880, 1.1, 0), C(560, 860, 1.18, 0)], [c, face(810, 610, 1.85, 3), face(810, 605, 2.15, 4)]]), [c])}
    noah={{ pose: [[0, "holdPhone"], [a + 0.3, "stand"]], emo: "shocked", turn: 0.5 }} cole={{ pose: w < 1 ? "handsPockets" : [[0, "handsPockets"], [c, "crossArms"]], emo: [[0, "smug"], [f("dump", 0.75), "laugh"]], turn: [[0, -0.4], [c, -0.1]], walk: w < 1 ? 1 : 0 }} />
  <FX.Grade mood="night" o={0.4} />
</>; };
const Tell: React.FC<P> = (p) => { const { t, a, b } = p; return <>
  <Two {...p} cam={cuts(t, b, [[a, face(270, 690, 1.9, -2), face(275, 685, 2.2, -3)]], 1.5)} noah={{ pose: "fists", emo: "furious", turn: 0.35 }} cole={{ pose: "crossArms", emo: "smug", turn: -0.4 }} />
  <FX.Grade mood="emergency" o={0.3} />
</>; };
const PAID = f("threat", 0.6);
const Threat: React.FC<P> = (p) => { const { t, a, b } = p, c = f("threat", 0.36), d = PAID - 0.02; return <>
  <Two {...p} cx={760} cam={FX.kick(t, cuts(t, b, [[a, C(540, 850, 1.2, 1), C(545, 840, 1.28, 0)], [c, face(760, 610, 1.95, 3), face(760, 610, 2.1, 4)], [d, low(270, 700, 1.8, -3), low(270, 700, 2.1, -1)]]), [c, d])}
    noah={{ pose: [[0, "fists"], [c, "slump"]], emo: [[0, "furious"], [c, "shocked"], [d + 0.5, "scared"]], turn: [[0, 0.45], [d, 0.2]] }} cole={{ pose: [[0, "shrug"], [c - 0.1, "pointAt"]], emo: "smug", turn: [[0, -0.4], [c, -0.2]] }} />
  <FX.Grade mood={t > d ? "cold" : "night"} o={0.6} />
  <FX.Slam t={t} at={PAID} until={b - 0.5} text="PAID TO LIE" c={RED} y={400} />
</>; };
const W1 = f("last", 0.42);
const Waits: React.FC<P> = ({ t, a, b }) => <>
  <Stage cam={cuts(t, b, [[a, C(540, 960, 1.02, 0), C(540, 860, 1.32, 0)]])}>
    <Field t={t}><Actor who="NORA" t={t} x={540} pose="holdPhone" emo={[[0, "worried"], [a + 0.7, "love"]]} face={0.1} turn={[[0, -0.35], [a + 0.7, 0.05]]} light={FIELD_LIGHT} /></Field>
  </Stage>
  <FX.Grade mood="night" o={0.4} />
</>;
const Blank: React.FC<P> = ({ t, a }) => <Chat t={t} from={a - 0.05} title="NORA" sub="You're texting as COLE" size={86} bubs={[{ at: a - 0.1, rows: ["By the lights.", "I have to tell", "you something"] }]} draft={t < a + 1.55 ? { from: a + 0.45, to: a + 1.2, rows: ["It was me.", ""] } : { from: a + 2.1, to: a + 1.6, rows: ["It was me.", ""] }} />;
const Vote: React.FC<P> = ({ t, b, a }) => { const p = f("vote", 0.1), q = f("vote", 0.4), r = f("vote", 0.82); return <>
  <Stage cam={cuts(t, b, [[a, C(540, 790, 1.04, 0), C(545, 770, 1.1, 0)], [p, C(850, 560, 1.6, 2), C(850, 560, 1.8, 3)], [q, C(330, 660, 1.5, -1), C(345, 660, 1.7, 0)], [r, C(540, 780, 1.04, 0), C(540, 770, 1.1, 0)]], 0.7)}>
    <Field t={t}>
      <Actor who="NORA" t={t} x={545} pose="holdPhone" emo={[[0, "love"], [p, "shocked"], [q, "love"], [r, "worried"]]} face={0.1} turn={[[0, 0], [p, 0.45], [q, -0.45], [r, 0]]} light={FIELD_LIGHT} />
      <Actor who="NOAH" t={t} x={205} pose={[[0, "fists"], [q, "holdPhone"]]} emo={[[0, "determined"], [q + 0.4, "love"], [r, "worried"]]} face={0.3} turn={[[0, 0.4], [r, 0.05]]} light={FIELD_LIGHT} />
      <Actor who="COLE" t={t} x={885} pose="crossArms" emo={[[0, "smug"], [p + 0.15, "scared"], [q + 0.2, "smug"]]} face={-0.3} turn={-0.35} light={FIELD_LIGHT} />
    </Field>
  </Stage>
  <FX.Grade mood="night" o={0.35} />
  <FX.VoteCards t={t} at={s("vote") + 0.05} a={["EXPOSE HIM", "show her the bet"]} b={["SIGN MY NAME", "tell her it's me"]} />
  <FX.FollowPill t={t} at={f("vote", 0.55)} text={getInputProps().yt ? "Subscribe for Part 2" : "Follow for Part 2"} />
</>; };

const LIST: [number, React.FC<P>][] = [
  [0, Offer], [pre("crush"), Crush], [pre("insult"), Insult], [pre("yes"), Yes], [pre("text1"), Text1], [s("melts") + 0.1, Melts], [pre("money"), Pile], [M1, Falls], [M2, ForHim],
  [pre("getsme"), GetsMe], [pre("phone"), Phone], [pre("bet"), Bet], [f("bet", 0.84), React1], [pre("dump"), Dump], [pre("tell"), Tell], [pre("threat"), Threat], [pre("last"), Waits], [W1, Blank], [pre("vote"), Vote],
];
const CUTS: [string, "whip" | "ink" | "flash" | "iris" | "shatter"][] = [["yes", "iris"], ["getsme", "whip"], ["phone", "ink"], ["bet", "flash"], ["vote", "flash"]];
const COLORS = { NARRATOR: "#FFFFFF", NORA: "#FFC2D6", COLE: "#A9CCFF", YOU: "#FFD9A8" };

export const Film: React.FC = () => {
  const t = useCurrentFrame() / 30;
  let k = 0; LIST.forEach((l, i) => { if (t >= l[0]) k = i; });
  const Shot = LIST[k][1], b = k + 1 < LIST.length ? LIST[k + 1][0] : duration;
  const paid = 50 * Math.max(1, Math.round(1 + 29 * ease(t, pre("money"), M1)));
  return (
    <AbsoluteFill style={{ background: "#0B0918" }}>
      <Shot t={t} a={LIST[k][0]} b={b} />
      {t > TAP - 0.05 && t < pre("getsme") && <FX.Hud t={t} amount={t >= TAP ? paid : 0} label="WHAT COLE PAID ME" paidAt={TAP} />}
      <FX.PartBadge t={t} text="PART 1" at={pre("crush") + 0.1} until={CR - 0.2} y={170} />
      {t < e("offer") && <FX.HookTitle t={t} l1="HE PAYS ME $50 A TEXT" l2="TO STEAL MY CRUSH" until={O1 - 0.12} y={300} />}
      <FX.Captions t={t} lines={L.filter((l) => l.id !== "text1")} colors={COLORS} />
      {CUTS.map(([id, kind]) => <FX.Transition key={id} t={t} at={pre(id)} kind={kind} c={kind === "flash" ? "#FFE7B0" : undefined} />)}
      <Audio src={staticFile("texts1/mix.wav")} />
    </AbsoluteFill>
  );
};
