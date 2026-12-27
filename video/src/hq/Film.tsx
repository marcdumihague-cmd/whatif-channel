// "I Secretly Paid for My Crush's Dad's Surgery", Part 1 in the HQ style: the director's file (shots, cuts, acting, camera).
// Lines are found by "id"; a shot = [start, component of time]. Sets, rigs and effects live next door (see BRIEF.md).
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import tl from "../../public/hearthq/timeline.json";
import lips from "../../public/hearthq/lips.json";
import { Stage, Plane, Cam, Light, DAY, NIGHT, camMove, ease, easeOut, lerp } from "./core";
import { Actor, TouchHand } from "./body";
import { Corridor, CorridorSide, Gurney, Ward, FlatlineInsert, WARD_LIGHT, BED_X, BED_HIP_Y } from "./hospital";
import { Bedroom, Hall, PayInsert, BillInsert } from "./home";
import * as FX from "./fx";

type Line = { id: string; scene: string; who: string; text: string; start: number; end: number };
const L = tl.lines as Line[];
const li = (id: string) => { const l = L.find((x) => x.id === id); if (!l) throw new Error(`no line "${id}"`); return l; };
const s = (id: string) => li(id).start, e = (id: string) => li(id).end, f = (id: string, k: number) => lerp(s(id), e(id), k);
const pre = (id: string) => { const i = L.indexOf(li(id)); return i ? (L[i - 1].end + L[i].start) / 2 : 0; }; // the cut before a line
const say = (t: number, who: string) => {
  const on = L.some((l) => l.who === who && t >= l.start && t <= l.end), k = Math.round(t * 30);
  return on ? { talk: true, lip: lips.shape[k] ? { o: Number(lips.open[k]) / 9, v: lips.shape[k] } : undefined } : { talk: false };
};
const C = (x: number, y: number, z: number, r = 0): Cam => ({ x, y, z, r });
export const duration = e("vote") + 0.55; // no dead tail after "A or B?"

const face = (x: number, y: number, z: number, r = 0) => C(x, y + 150 / z, z, r); // a framing with a face at (x, y) a little above the middle
const low = (x: number, y: number, z: number, r = 0) => C(x, y - 80 / z, z, r); // the same with the face below the middle: room for a slammed word above it
// cuts inside a shot: [start, from, to?]; each framing drifts, so nothing is ever still
const cuts = (t: number, end: number, segs: [number, Cam, Cam?][], shake = 1): Cam => {
  let k = 0; segs.forEach((g, i) => { if (t >= g[0]) k = i; });
  const [a, A, B = { ...A, z: A.z * 1.07 }] = segs[k];
  return FX.handheld(t, camMove(t, a, k + 1 < segs.length ? segs[k + 1][0] : end, A, B, (x, p, q) => Math.min(1, Math.max(0, (x - p) / Math.max(0.1, q - p)))), shake, k);
};
const EMER: Light = { side: 1, key: "#FF9C8A", rim: "#FF6B6B", amb: "#3A2C6E" };
type P = { t: number; a: number; b: number }; // time, start and end of the shot

// ---------- the shots ----------
const Rush: React.FC<P> = ({ t, b }) => {
  const run = Math.sin(t * 9) * 8;
  return <>
    <Stage cam={FX.kick(t, cuts(t, b, [[0, C(520, 1010, 1.08, -2), C(560, 985, 1.2, 1)]], 3), [0.02])}>
      <CorridorSide t={t} speed={5} emergency behind={<Actor who="DOCTOR" t={t} x={330 - run} pose="leanPush" emo="worried" face={1} run={1} light={EMER} />}>
        <Actor who="IVY" t={t} x={770 + run} pose="reachOut" emo="cry" face={-0.5} turn={-0.55} run={1} light={EMER} tears />
        <Gurney t={t} x={500} y={1720} lying="HALE" />
      </CorridorSide>
      <Plane d={1.3} blend="screen"><FX.SpeedLines t={t} o={0.7} /></Plane>
    </Stage>
    <FX.Grade mood="emergency" />
  </>;
};
const Flat: React.FC<P> = ({ t, a }) => <><FlatlineInsert t={t} from={a} /><FX.Grade mood="emergency" o={0.6} /></>;
const Watch: React.FC<P> = ({ t, a, b }) => <>
  <Stage cam={cuts(t, b, [[a, face(540, 700, 1.75, 1), face(540, 690, 2.15, -1)]], 1.6)}>
    <Corridor t={t} emergency><Actor who="ME" t={t} x={540} pose="fists" emo={[[a, "scared"], [lerp(a, b, 0.62), "determined"]]} turn={0.15} look={{ x: 0.2, y: 0 }} light={EMER} tears /></Corridor>
  </Stage>
  <FX.Grade mood="emergency" />
</>;
const PRESS = f("paid", 0.5);
const Pay: React.FC<P> = ({ t, a }) => <><PayInsert t={t} from={Math.min(a, PRESS - 1)} press={PRESS} /><FX.Grade mood="night" o={0.5} /></>;

const TRASH = f("insult", 0.78);
const Insult: React.FC<P> = ({ t, a, b }) => {
  const c1 = f("insult", 0.34), c2 = f("insult", 0.7), me = t >= c2;
  return <>
    <Stage cam={FX.kick(t, cuts(t, b, [[a, C(640, 1010, 1.05, -1), C(650, 990, 1.14, 0)], [c1, face(500, 780, 1.75, -2), face(500, 775, 1.95, -3)], [c2, low(925, 700, 1.75, 2), low(925, 700, 1.95, 3)]], 1.4), [s("insult") + 0.05, TRASH])}>
      <Ward t={t} patient={<Actor who="HALE" outfit="gown" inBed t={t} x={BED_X} y={BED_HIP_Y} pose={[[0, "bed"], [s("insult") - 0.05, "pointAt"]]} emo="furious" face={0.45} turn={0.4} light={WARD_LIGHT} {...say(t, "DAD")} />}
        behind={<Actor who="ME" t={t} x={925} pose={[[0, "stand"], [c1, "slump"]]} emo={[[0, "worried"], [s("insult") + 0.4, "shocked"], [c2, "sad"], [TRASH + 0.15, "cry"]]} face={-0.35} turn={me ? -0.15 : -0.45} light={WARD_LIGHT} tears={me} />} />
      <Plane><FX.ImpactLines x={me ? 925 : 430} y={me ? 710 : 780} t={t} at={me ? TRASH : c1} c={me ? "#FF5266" : "#FFE9C4"} dur={me ? 1.2 : 0.5} r={260} /></Plane>
    </Stage>
    <FX.Grade mood={me ? "cold" : "sunset"} o={me ? 0.6 : 0.5} />
    <FX.ImpactFrame t={t} at={TRASH} />
    <FX.TimeCard t={t} at={a + 0.05} until={a + 0.75} text="THE NEXT DAY" y={1220} />
    <FX.Slam t={t} at={TRASH} until={b - 0.2} text="TRASH" c="#FF5266" y={420} />
  </>;
};
const App: React.FC<P> = ({ t, a, b }) => {
  const c = f("app", 0.56);
  return <>
    <Stage cam={cuts(t, b, [[a, C(540, 800, 1.02), C(540, 770, 1.12, 1)], [c, face(540, 700, 1.7, -1), face(540, 695, 2.0, 0)]])}>
      <Bedroom t={t} mode="cash"><Actor who="ME" t={t} x={540} pose={[[0, "holdPhone"], [a + 0.35, "cheer"], [c - 0.05, "handsPockets"]]} emo={[[0, "shocked"], [a + 0.4, "laugh"], [c, "smug"]]} turn={[[0, 0.1], [c, 0.35]]} light={{ ...NIGHT, key: "#FFE2A0", rim: "#8CFFB4" }} /></Bedroom>
    </Stage>
    <FX.Grade mood="night" o={0.6} />
    <FX.TimeCard t={t} at={a + 0.05} until={a + 0.75} text="2 YEARS AGO" y={1220} />
    <FX.Slam t={t} at={f("app", 0.32)} until={c - 0.1} text="$3,000,000" c="#6BFFA6" y={390} />
  </>;
};
const Marry: React.FC<P> = ({ t, a, b }) => {
  const c = f("marry", 0.72);
  return <>
    <Stage cam={cuts(t, b, [[a, face(690, 790, 1.55, 1), face(690, 780, 1.85, 0)], [c, face(930, 700, 2.1, -1)]])}>
      <Ward t={t} patient={<Actor who="HALE" outfit="gown" inBed t={t} x={BED_X} y={BED_HIP_Y} pose="bed" emo="happy" face={0.4} light={WARD_LIGHT} />}
        behind={<><Actor who="ME" t={t} x={935} pose="handsPockets" emo={[[0, "worried"], [c - 0.1, "love"]]} face={-0.3} turn={-0.4} light={WARD_LIGHT} /><Actor who="IVY" t={t} x={680} pose={[[0, "handOnChest"], [f("marry", 0.5), "handsClasped"]]} emo={[[0, "cry"], [f("marry", 0.45), "love"]]} face={0.2} turn={[[0, -0.35], [f("marry", 0.42), 0.3]]} light={WARD_LIGHT} {...say(t, "IVY")} tears={t < f("marry", 0.5)} /></>} />
      <Plane d={1.1}><FX.HeartBits x={930} y={600} t={t} at={c + 0.05} /></Plane>
    </Stage>
    <FX.Grade mood="sunset" o={0.5} />
    <FX.NameTag t={t} at={a + 0.3} until={c - 0.1} text="IVY" x={540} y={470} c="#C8B6FF" />
  </>;
};
const Lie: React.FC<P> = ({ t, a, b }) => {
  const k = ease(t, a - 0.5, s("lie") - 0.2), bx = lerp(1330, 880, k), c = s("lie") - 0.05, liar = f("lie", 0.62);
  return <>
    <Stage cam={FX.kick(t, cuts(t, b, [[a, C(700, 850, 1.05, 0), C(730, 850, 1.12, 1)], [c, low(880, 630, 1.75, 3), low(880, 630, 1.95, 5)]]), [c, liar])}>
      <Ward t={t} patient={<Actor who="HALE" outfit="gown" inBed t={t} x={BED_X} y={BED_HIP_Y} pose="bed" emo={[[0, "happy"], [c, "shocked"]]} face={0.5} light={WARD_LIGHT} />}
        behind={<Actor who="IVY" t={t} x={620} pose="handsClasped" emo={[[0, "neutral"], [f("lie", 0.4), "love"]]} face={0.35} turn={0.5} light={WARD_LIGHT} />}>
        <Actor who="BRETT" t={t} x={bx} pose={k < 1 ? "handsPockets" : [[0, "handsPockets"], [c, "thumbToSelf"]]} emo="smug" face={-0.35} turn={-0.3} walk={k < 1 ? 1 : 0} light={WARD_LIGHT} {...say(t, "BRETT")} />
      </Ward>
      <Plane><FX.ImpactLines x={880} y={650} t={t} at={c} c="#FFE14A" dur={1} r={280} /></Plane>
    </Stage>
    <FX.Grade mood="sunset" o={0.5} />
    <FX.NameTag t={t} at={f("enter", 0.4)} until={c} text="BRETT · THE BULLY" x={690} y={400} c="#FF8A8A" />
    <FX.Slam t={t} at={liar} until={b - 0.15} text="LIAR" c="#FF5266" y={420} />
  </>;
};
const Hug: React.FC<P> = ({ t, a, b }) => <>
  <Stage cam={cuts(t, b, [[a, face(530, 760, 1.45, 0), face(520, 760, 1.75, -1)]])}>
    <Ward t={t} patient={<Actor who="HALE" outfit="gown" inBed t={t} x={BED_X} y={BED_HIP_Y} pose={[[0, "bed"], [a + 0.15, "reachOut"]]} emo="cry" face={0.5} turn={0.45} light={WARD_LIGHT} tears {...say(t, "DAD")} />}
      behind={<><Actor who="IVY" t={t} x={930} pose="handsClasped" emo="love" face={-0.4} turn={-0.5} light={WARD_LIGHT} /><Actor who="BRETT" t={t} x={690} pose="handOnChest" emo="smug" face={-0.35} turn={[[0, -0.4], [f("hug", 0.6), 0.35]]} look={{ x: 0.5, y: 0 }} light={WARD_LIGHT} /></>} />
  </Stage>
  <FX.Grade mood="sunset" o={0.5} />
</>;
const NoCheck: React.FC<P> = ({ t, a, b }) => <>
  <Stage cam={cuts(t, b, [[a, C(600, 960, 1.1, -2), C(570, 910, 1.24, -1)], [f("nocheck", 0.52), face(400, 700, 2.0, 1), face(400, 695, 2.4, 3)]])}>
    <Ward t={t} showBed={false} behind={<><Actor who="BRETT" t={t} x={985} pose="crossArms" emo="smug" face={-0.3} turn={-0.45} light={WARD_LIGHT} /><Actor who="IVY" t={t} x={715} pose="handsClasped" emo="love" face={0.3} turn={0.45} light={WARD_LIGHT} /></>}>
      <Actor who="ME" t={t} x={400} pose={[[0, "slump"], [a + 0.3, "fists"]]} emo={[[0, "shocked"], [a + 0.35, "angry"]]} face={0.25} turn={[[0, 0.4], [f("nocheck", 0.5), 0.1]]} light={WARD_LIGHT} />
    </Ward>
  </Stage>
  <FX.Grade mood="cold" o={0.75} />
</>;
const Prom: React.FC<P> = ({ t, a, b }) => {
  const hale: React.ComponentProps<typeof Actor> = { who: "HALE", outfit: "home", t, x: 560, pose: [[0, "stand"], [a + 0.2, "hug"]], emo: "happy", face: 0.2, turn: [[0, -0.4], [f("prom", 0.6), 0.4]], light: DAY, ...say(t, "DAD") };
  return <>
  <Stage cam={cuts(t, b, [[a, C(560, 1010, 1.12, 1), C(560, 960, 1.32, 0)]])}>
    <Hall t={t} behind={<Actor {...hale} />}>
      <Actor who="IVY" t={t} x={250} pose="handsClasped" emo={[[0, "worried"], [f("prom", 0.55), "happy"]]} face={0.35} turn={0.45} light={DAY} />
      <Actor who="BRETT" t={t} x={880} pose="crossArms" emo="smug" face={-0.3} turn={-0.35} light={DAY} />
      <TouchHand {...hale} />
    </Hall>
  </Stage>
  <FX.Grade mood="golden" o={0.5} />
</>;
};
const Hero: React.FC<P> = ({ t, a, b }) => {
  const c = f("hero", 0.8);
  return <>
    <Stage cam={cuts(t, b, [[a, face(535, 760, 1.32, -1), face(545, 755, 1.45, 0)], [c, face(330, 700, 1.9, 2), face(330, 700, 2.15, 1)]])}>
      <Hall t={t}>
        <Actor who="ME" t={t} x={330} pose="slump" emo={[[0, "worried"], [c, "cry"]]} face={0.35} turn={0.35} light={DAY} tears={t > c} />
        <Actor who="IVY" t={t} x={710} pose={[[0, "handsClasped"], [f("hero", 0.35), "shrug"]]} emo={[[0, "sad"], [f("hero", 0.6), "love"]]} face={-0.35} turn={[[0, -0.45], [f("hero", 0.62), 0.3]]} light={DAY} {...say(t, "IVY")} />
      </Hall>
      <Plane d={1.05}>{t > c && <FX.CrackedHeart x={330} y={985} t={t} at={c + 0.15} s={0.8} />}</Plane>
    </Stage>
    <FX.Grade mood={t > c ? "cold" : "golden"} o={0.8} />
  </>;
};
const Bill: React.FC<P> = ({ t, a }) => <><BillInsert t={t} from={a} notice={f("call", 0.36) - a} /><FX.Grade mood="night" o={0.5} /></>;
const Alone: React.FC<P> = ({ t, a, b }) => <>
  <Stage cam={cuts(t, b, [[a, C(540, 950, 1.2, 1), face(540, 700, 1.7, 0)]])}>
    <Bedroom t={t} mode="rain"><Actor who="ME" t={t} x={540} pose={[[0, "phoneToEar"], [f("pay", 0.3), "holdPhone"]]} emo={[[0, "shocked"], [s("pay"), "worried"], [f("pay", 0.35), "angry"]]} turn={0.2} light={NIGHT} /></Bedroom>
  </Stage>
  <FX.Grade mood="night" />
</>;
const GetsIvy: React.FC<P> = ({ t, a, b }) => {
  const brett: React.ComponentProps<typeof Actor> = { who: "BRETT", t, x: 680, pose: "armAround", emo: "smug", face: -0.2, turn: [[0, -0.4], [a + 0.5, 0.1]], light: DAY };
  return <>
    <Stage cam={cuts(t, b, [[a, face(560, 730, 1.45, -3), face(560, 720, 1.75, -1)]])}>
      <Hall t={t}><Actor {...brett} /><Actor who="IVY" t={t} x={400} pose="handOnChest" emo="love" face={0.35} turn={0.5} light={DAY} /><TouchHand {...brett} /></Hall>
    </Stage>
    <FX.Grade mood="cold" o={0.9} />
  </>;
};
const Vote: React.FC<P> = ({ t, a, b }) => <>
  <Stage cam={cuts(t, b, [[a, C(540, 770, 1.04, 0), C(560, 740, 1.12, 0)], [f("vote", 0.13), C(850, 610, 1.75, 2), C(850, 610, 1.95, 3)], [f("vote", 0.47), C(400, 700, 1.5, -1), C(400, 700, 1.7, 0)], [f("vote", 0.8), C(540, 750, 1.06, 0), C(540, 735, 1.14, 0)]], 0.7)}>
    <Corridor t={t}>
      <Actor who="IVY" t={t} x={545} pose="handsClasped" emo={[[0, "love"], [f("vote", 0.55), "shocked"], [f("vote", 0.78), "worried"]]} face={0.2} turn={[[0, 0.45], [f("vote", 0.5), -0.5]]} light={DAY} />
      <Actor who="ME" t={t} x={215} pose="fists" emo="determined" face={0.3} turn={[[0, 0.45], [f("vote", 0.8), 0]]} light={DAY} />
      <Actor who="BRETT" t={t} x={880} pose="crossArms" emo={[[0, "smug"], [f("vote", 0.17), "scared"], [f("vote", 0.45), "smug"]]} face={-0.3} turn={-0.35} light={DAY} />
    </Corridor>
  </Stage>
  <FX.Grade mood="sunset" o={0.5} />
  <FX.VoteCards t={t} at={s("vote") + 0.05} a={["EXPOSE BRETT", "in public"]} b={["TELL ONLY IVY", "the truth"]} />
  <FX.FollowPill t={t} at={f("vote", 0.55)} text="Follow for Part 2" />
</>;

const HOOK = f("dying", 0.36); // the opening title is gone before the monitor
const LIST: [number, React.FC<P>][] = [
  [0, Rush], [HOOK + 0.35, Flat], [f("dying", 0.68), Watch], [pre("paid"), Pay], [pre("insult"), Insult], [pre("app"), App], [pre("marry"), Marry],
  [pre("enter"), Lie], [pre("hug"), Hug], [pre("nocheck"), NoCheck], [pre("prom"), Prom], [pre("hero"), Hero], [pre("call"), Bill], [f("call", 0.8), Alone],
  [f("pay", 0.71), GetsIvy], [pre("vote"), Vote],
];
const CUTS: [string, "whip" | "ink" | "flash" | "iris" | "shatter"][] = [["insult", "flash"], ["app", "iris"], ["marry", "whip"], ["call", "shatter"], ["vote", "flash"]];
const COLORS = { NARRATOR: "#FFFFFF", IVY: "#D3C2FF", DAD: "#FFC08A", BRETT: "#FF9A9A" };

// the counter steps aside while a slammed word owns the top of the screen
const QUIET: [number, number][] = [[TRASH - 0.1, pre("app")], [f("app", 0.3), f("app", 0.56)], [f("lie", 0.6), pre("hug")]];

export const Film: React.FC = () => {
  const t = useCurrentFrame() / 30;
  let k = 0; LIST.forEach((l, i) => { if (t >= l[0]) k = i; });
  const Shot = LIST[k][1], b = k + 1 < LIST.length ? LIST[k + 1][0] : duration;
  return (
    <AbsoluteFill style={{ background: "#0B0918" }}>
      <Shot t={t} a={LIST[k][0]} b={b} />
      {t > f("dying", 0.68) && t < s("vote") && !QUIET.some(([p, q]) => t > p && t < q) && <FX.Hud t={t} amount={t >= PRESS + 0.15 ? 200000 : 0} label="WHAT I SECRETLY PAID" paidAt={PRESS + 0.15} />}
      <FX.PartBadge t={t} text="PART 1" at={HOOK + 0.4} until={pre("paid") - 0.4} />
      {t < HOOK + 0.35 && <FX.HookTitle t={t} l1="I SAVED HIS LIFE" l2="HE CALLS ME TRASH" until={HOOK} y={335} />}
      <FX.Captions t={t} lines={L} colors={COLORS} />
      {CUTS.map(([id, kind]) => <FX.Transition key={id} t={t} at={pre(id)} kind={kind} c={kind === "flash" ? "#FFE7B0" : undefined} />)}
      <Audio src={staticFile("hearthq/mix.wav")} />
    </AbsoluteFill>
  );
};
