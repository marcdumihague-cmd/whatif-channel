// "He Paid Me to Text My Crush" (lockedin, standalone): the director's file. Built on the HQ kit with this channel's own cast and sets.
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import tl from "../../public/letters/timeline.json";
import lips from "../../public/letters/lips.json";
import { Stage, Plane, Cam, Light, DAY, NIGHT, camMove, easeOut, lerp } from "../hq/core";
import { Actor } from "../hq/body";
import { Bedroom, Money } from "../hq/home";
import * as FX from "../hq/fx";
import { Confetti, Courtyard, Hallway, MicStand, Note, Phone, PromDoor, RainStreet, RentNote, Stage2, Umbrella } from "./sets";

type Line = { id: string; scene: string; who: string; text: string; start: number; end: number };
const L = tl.lines as Line[];
const li = (id: string) => { const l = L.find((x) => x.id === id); if (!l) throw new Error(`no line "${id}"`); return l; };
const s = (id: string) => li(id).start, e = (id: string) => li(id).end, f = (id: string, k: number) => lerp(s(id), e(id), k);
const pre = (id: string) => { const i = L.indexOf(li(id)); return i ? (L[i - 1].end + L[i].start) / 2 : 0; }; // the cut before a line
const say = (t: number, who: string) => {
  const on = L.some((l) => l.who === who && t >= l.start && t <= l.end), k = Math.round(t * 30);
  return on ? { talk: true, lip: (lips as any).shape?.[k] ? { o: Number((lips as any).open[k]) / 9, v: (lips as any).shape[k] as string } : undefined } : { talk: false };
};
const C = (x: number, y: number, z: number, r = 0): Cam => ({ x, y, z, r });
export const duration = e("end") + 0.55;

const face = (x: number, y: number, z: number, r = 0) => C(x, y + 150 / z, z, r); // a face at (x, y) a little above the middle
const cuts = (t: number, end: number, segs: [number, Cam, Cam?][], shake = 1): Cam => { // cuts inside one shot; every framing drifts
  let k = 0; segs.forEach((g, i) => { if (t >= g[0]) k = i; });
  const [a, A, B = { ...A, z: A.z * 1.07 }] = segs[k];
  return FX.handheld(t, camMove(t, a, k + 1 < segs.length ? segs[k + 1][0] : end, A, B, (x, p, q) => Math.min(1, Math.max(0, (x - p) / Math.max(0.1, q - p)))), shake, k);
};
const PARTY: Light = { side: 1, key: "#FFC6DA", rim: "#FF9FE0", amb: "#3A1F7A", dim: 0.04 };
const SPOT: Light = { side: -1, key: "#FFE9B8", rim: "#FFF1C8", amb: "#5A2A7A" };
const WET: Light = { side: 1, key: "#C4D4FF", rim: "#DCE8FF", amb: "#262C6A", dim: 0.1 };
const GOLD: Light = { side: 1, key: "#FFD08A", rim: "#FFE9A8", amb: "#6A4A8C" };
type P = { t: number; a: number; b: number };
const FAV = ["You laugh before you", "finish the joke.", "That's my favorite part."], RAINTXT = ["It was raining.", "I gave you", "my umbrella."];

// ---------- the shots ----------
const Hook: React.FC<P> = ({ t, a, b }) => <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(560, 850, 1.04, -2), C(520, 860, 1.24, 1)]], 2), [0.03])}>
    <Stage2 t={t} spot={420} gasp={1}>
      <Actor who="NORA" outfit="prom" t={t} x={810} pose="handOnChest" emo="shocked" face={-0.4} turn={-0.5} light={SPOT} />
      <Actor who="TANNER" outfit="prom" t={t} x={400} pose="holdPhone" emo="shocked" face={-0.15} turn={0.1} look={{ x: 0, y: 0.6 }} light={SPOT} />
      <MicStand x={300} h={800} />
    </Stage2>
    <Plane d={1.2}><FX.ImpactLines x={400} y={760} t={t} at={0} c="#FFE14A" dur={1.6} r={330} /></Plane>
  </Stage>
  <FX.Grade mood="sunset" o={0.35} />
</>;
const HookYou: React.FC<P> = ({ t, a, b }) => <>
  <Stage cam={cuts(t, b, [[a, face(540, 730, 1.5, 2), face(540, 720, 1.85, 0)]])}>
    <PromDoor t={t}><Actor who="MILO" t={t} x={540} pose="holdPhone" emo={[[0, "determined"], [a + 0.45, "smug"]]} face={0.2} turn={[[0, -0.2], [a + 0.4, 0.15]]} light={PARTY} /></PromDoor>
  </Stage>
  <FX.Grade mood="night" o={0.35} />
  <FX.NameTag t={t} at={a + 0.08} until={b - 0.3} text="YOU" x={540} y={190} c="#E39A2B" />
</>;
const Deal: React.FC<P> = ({ t, a, b }) => { const c1 = f("deal", 0.26), c2 = f("deal", 0.6);
  return <>
    <Stage cam={FX.kick(t, cuts(t, b, [[a, C(540, 1010, 1.05, -1), C(560, 960, 1.16, 0)], [c1, face(735, 660, 1.7, 2), face(735, 655, 1.9, 1)], [c2, face(420, 760, 1.35, -1), face(420, 750, 1.5, -2)]]), [c2])}>
      <Hallway t={t} behind={<Actor who="MILO" t={t} x={300} pose={[[0, "handsPockets"], [s("deal"), "slump"]]} emo={[[0, "neutral"], [s("deal") + 0.2, "sad"], [c2 + 0.1, "shocked"]]} face={0.35} turn={0.4} light={DAY} />}>
        <Actor who="TANNER" t={t} x={760} pose={[[0, "handsPockets"], [s("deal"), "pointAt"], [c1, "thumbToSelf"], [c2, "handsOnHips"]]} emo="smug" face={-0.35} turn={-0.35} light={DAY} {...say(t, "TANNER")} />
      </Hallway>
    </Stage>
    <FX.Grade mood="golden" o={0.35} />
    <FX.TimeCard t={t} at={a + 0.02} until={a + 0.85} text="3 WEEKS AGO" y={1220} />
    <FX.NameTag t={t} at={c1 + 0.05} until={c2 - 0.25} text="TANNER" x={540} y={330} c="#4A66D8" />
    <FX.Slam t={t} at={f("deal", 0.7)} until={b - 0.35} text="$100 A TEXT" c="#6BFFA6" y={370} />
  </>; };
const Love: React.FC<P> = ({ t, a, b }) => { const c = f("love", 0.5);
  return <>
    <Stage cam={cuts(t, b, [[a, face(540, 800, 1.35, -1), face(540, 760, 1.65, 1)], [c, face(540, 730, 1.9, 1), face(540, 725, 2.15, 0)]])}>
      <Hallway t={t}>{t < c ? <Actor who="NORA" t={t} x={540} pose="holdPhone" emo={[[0, "neutral"], [a + 0.5, "happy"]]} face={0.12} turn={[[0, -0.4], [a + 0.45, 0.15]]} walk={0.8} light={DAY} />
        : <Actor who="MILO" t={t} x={540} pose="handOnChest" emo="love" face={-0.2} turn={-0.25} light={DAY} />}</Hallway>
      <Plane d={1.1}><FX.HeartBits x={540} y={t < c ? 560 : 640} t={t} at={t < c ? a + 0.4 : c + 0.1} n={14} /></Plane>
    </Stage>
    <FX.Grade mood="golden" o={0.8} />
    <FX.NameTag t={t} at={a + 0.12} until={c - 0.2} text="NORA" x={540} y={350} c="#2F8C86" />
  </>; };
const Rent: React.FC<P> = ({ t, a, b }) => { const c1 = f("rent", 0.37), c2 = f("rent", 0.62);
  return t < c1 ? <><RentNote t={t} from={a} /><FX.Grade mood="cold" o={0.5} /></> : t < c2 ? <>
    <Stage cam={cuts(t, b, [[c1, face(540, 730, 1.45, 1), face(540, 725, 1.8, 0)]])}><Bedroom t={t} mode="night"><Actor who="MILO" t={t} x={540} pose="holdPhone" emo={[[0, "worried"], [c1 + 0.35, "determined"]]} face={0.15} light={NIGHT} /></Bedroom></Stage>
    <FX.Grade mood="night" o={0.7} />
  </> : <><Phone t={t} from={c2} name="Nora" sub="online" tag="YOU TYPE. HE SENDS." msgs={[{ text: ["hey tanner :)"], at: 0 }, { me: true, text: FAV, at: c2 + 0.3 }]} /><FX.Grade mood="night" o={0.4} /></>; };
const Read: React.FC<P> = ({ t, a, b }) => { const c1 = f("read", 0.42), c2 = f("read", 0.76);
  return <>
    <Stage cam={cuts(t, b, [[a, C(490, 960, 1.2, 1), C(500, 920, 1.32, 0)], [c1, face(290, 740, 1.95, -2), face(290, 735, 2.2, -1)], [c2, face(690, 800, 1.8, 2), face(690, 795, 1.95, 1)]])}>
      <Courtyard t={t}>
        <Actor who="NORA" t={t} x={690} pose="holdPhone" emo={[[0, "happy"], [c1, "love"]]} face={-0.3} turn={[[0, -0.45], [f("read", 0.25), -0.1], [c2 + 0.3, -0.45]]} look={{ x: 0, y: t < c2 ? 0.7 : 0 }} light={GOLD} {...say(t, "NORA")} />
        <Actor who="MILO" t={t} x={290} pose="handsPockets" emo={[[0, "neutral"], [c1 - 0.1, "shocked"], [c1 + 0.8, "love"]]} face={0.35} turn={[[0, 0.45], [c1 + 0.7, 0.1]]} light={GOLD} />
      </Courtyard>
    </Stage>
    <FX.Grade mood="golden" o={0.6} />
    <Note t={t} at={c1 + 0.12} until={c2 - 0.2} text="YOU WROTE THAT" y={330} c="#FFC93C" />
  </>; };
const Fall: React.FC<P> = ({ t, a, b }) => { const c = f("fall", 0.66);
  return <>
    <Stage cam={cuts(t, b, [[a, face(690, 800, 2.0, 0), face(690, 795, 2.3, -1)], [c, face(290, 740, 1.7, 0), face(290, 745, 1.95, 2)]])}>
      <Courtyard t={t}>
        <Actor who="NORA" t={t} x={690} pose="handsClasped" emo="love" face={-0.3} turn={[[0, -0.35], [a + 0.4, 0.2]]} light={GOLD} {...say(t, "NORA")} />
        <Actor who="MILO" t={t} x={290} pose="slump" emo={[[0, "love"], [c, "sad"]]} face={0.35} turn={0.3} light={GOLD} />
      </Courtyard>
      <Plane d={1.05}>{t < c ? <FX.HeartBits x={690} y={640} t={t} at={a + 0.35} n={12} /> : <FX.CrackedHeart x={300} y={1040} t={t} at={c + 0.12} s={0.85} />}</Plane>
    </Stage>
    <FX.Grade mood={t < c ? "golden" : "cold"} o={0.7} />
  </>; };
const PAID = s("cash") + 0.25;
const Cash: React.FC<P> = ({ t, a, b }) => { const c = f("cash", 0.56);
  return <>
    <Stage cam={FX.kick(t, cuts(t, b, [[a, face(735, 680, 1.45, -2), face(720, 675, 1.65, 0)], [c, C(480, 900, 1.2, 1), C(440, 860, 1.36, 0)]]), [a + 0.05])}>
      <Hallway t={t} behind={<Actor who="MILO" t={t} x={290} pose="fists" emo={[[0, "sad"], [c + 0.1, "angry"]]} face={0.3} turn={[[0, 0.45], [c + 0.3, 0.1]]} light={DAY} />}>
        <Actor who="TANNER" t={t} x={740} pose={[[0, "handsPockets"], [a + 0.05, "cheer"], [c, "pointAt"]]} emo={[[0, "laugh"], [c, "smug"]]} face={-0.35} turn={-0.2} light={DAY} {...say(t, "TANNER")} />
      </Hallway>
      <Plane d={1.1}><Money t={t} n={26} seed={5} k={[0.6, 1.15]} speed={420} clear={t < c ? [560, 880] : [170, 420]} /></Plane>
    </Stage>
    <FX.Grade mood="sunset" o={0.4} />
  </>; };
const Ask: React.FC<P> = ({ t, a }) => <><Phone t={t} from={a} name="Nora" sub="online" msgs={[{ me: true, text: ["That's my favorite part."], at: 0 }, { text: ["do you remember", "the day we met?"], at: f("ask", 0.36) }]} /><FX.Grade mood="night" o={0.4} /></>;
const NoIdea: React.FC<P> = ({ t, a, b }) => <>
  <Stage cam={cuts(t, b, [[a, face(540, 670, 1.5, -2), face(540, 665, 1.7, -1)]])}><Hallway t={t}><Actor who="TANNER" t={t} x={540} pose="shrug" emo="worried" face={0.15} turn={[[0, 0.3], [a + 0.4, -0.2]]} light={DAY} /></Hallway></Stage>
  <FX.Grade mood="golden" o={0.35} />
</>;
const Rainy: React.FC<P> = ({ t, a, b }) => { const give = f("rain", 0.62), k = easeOut(t, give - 0.25, give + 0.25), c = f("rain", 0.6), sway = Math.sin(t * 2.2) * 1.5;
  return <>
    <Stage cam={cuts(t, b, [[a, C(560, 1130, 1.25, -1), C(560, 1110, 1.38, 0)], [c, face(560, 960, 2.0, 1), face(585, 960, 2.2, 0)]])}>
      <RainStreet t={t}>
        <Actor who="NORA" t={t} x={735} s={0.72} pose="handsClasped" emo={[[0, "sad"], [give, "shocked"], [give + 0.5, "love"]]} face={-0.3} turn={-0.4} light={WET} />
        <Umbrella x={lerp(405, 690, k)} y={1310} s={0.82} r={lerp(-5, 7, k) + sway} />
        <Actor who="MILO" t={t} x={390} s={0.72} pose={[[0, "handOnChest"], [give - 0.2, "reachOut"]]} emo={[[0, "worried"], [give, "happy"]]} face={0.35} turn={0.4} light={WET} />
      </RainStreet>
      {t > give && <Plane d={1.05}><FX.HeartBits x={600} y={900} t={t} at={give + 0.35} n={8} s={0.8} /></Plane>}
    </Stage>
    <FX.Grade mood="cold" o={0.5} />
    <FX.TimeCard t={t} at={a + 0.02} until={a + 0.85} text="6TH GRADE" y={400} />
  </>; };
const Sent: React.FC<P> = ({ t, a, b }) => { const c = f("sent", 0.62);
  return t < c ? <><Phone t={t} from={a} name="Nora" sub="online" typing={{ text: "It was raining. I gave you my umbrella.", a: a - 0.35, b: s("sent") + 0.3 }} msgs={[{ text: ["do you remember", "the day we met?"], at: 0 }, { me: true, text: RAINTXT, at: s("sent") + 0.3, seen: s("sent") + 0.75 }]} /><FX.Grade mood="night" o={0.4} /></> : <>
    <Stage cam={cuts(t, b, [[c, face(540, 730, 1.4, 0), face(540, 725, 1.75, 1)]])}><Bedroom t={t} mode="rain"><Actor who="MILO" t={t} x={540} pose="holdPhone" emo={[[0, "worried"], [c + 0.5, "sad"]]} face={0.15} look={{ x: 0, y: 0.7 }} light={NIGHT} /></Bedroom></Stage>
    <FX.Grade mood="night" o={0.7} />
  </>; };
const Prom: React.FC<P> = ({ t, a, b }) => { const c1 = f("prom", 0.4), c2 = f("prom", 0.74);
  return <>
    <Stage cam={cuts(t, b, [[a, C(560, 940, 1.04, 0), C(600, 900, 1.2, -1)], [c1, face(790, 800, 1.8, 2), face(785, 795, 2.0, 1)], [c2, face(400, 670, 1.7, -1), face(400, 665, 2.0, -3)]])}>
      <Stage2 t={t} spot={600}>
        <Actor who="NORA" outfit="prom" t={t} x={800} pose="handsClasped" emo={[[0, "happy"], [c1, "love"]]} face={-0.35} turn={[[0, -0.5], [c1, -0.25]]} light={SPOT} {...say(t, "NORA")} />
        <Actor who="TANNER" outfit="prom" t={t} x={400} pose={[[0, "handsPockets"], [c2, "slump"]]} emo={[[0, "smug"], [c1, "shocked"], [c2 + 0.1, "scared"]]} face={0.25} turn={[[0, 0.4], [c2, 0.1]]} light={SPOT} />
        <MicStand x={590} h={690} />
      </Stage2>
    </Stage>
    <FX.Grade mood="sunset" o={0.35} />
    <FX.TimeCard t={t} at={a + 0.02} until={a + 0.85} text="PROM NIGHT" y={400} />
  </>; };
const Help: React.FC<P> = ({ t, a, b }) => { const c = f("help", 0.14);
  return t < c ? <Prom t={t} a={a - 20} b={b} /> : <><Phone t={t} from={c} name="Tanner" sub="on stage right now" tag="YOUR PHONE" caseC="#E39A2B" bg={["#7A2A78", "#1C0B3C"]} msgs={[{ text: ["HELP ME"], at: c + 0.2 }, { text: ["write me something"], at: f("help", 0.42) }, { text: ["$5,000. NOW!!"], at: f("help", 0.68) }]} /><FX.Grade mood="night" o={0.3} /></>; };
const Type: React.FC<P> = ({ t, a, b }) => { const c1 = f("type", 0.42), c2 = f("type", 0.62);
  return t < c1 || t >= c2 ? <>
    <Stage cam={cuts(t, b, [[a, face(540, 730, 1.5, -1), face(540, 725, 1.75, 0)], [c2, face(540, 730, 2.1, 1), face(540, 725, 2.5, 2)]])}><PromDoor t={t}><Actor who="MILO" t={t} x={540} pose="holdPhone" emo={[[0, "worried"], [a + 0.5, "love"], [c1, "determined"]]} face={-0.2} turn={[[0, 0.1], [a + 0.2, -0.45], [c1, 0]]} look={{ x: 0, y: t > c2 ? 0.5 : 0 }} light={PARTY} /></PromDoor></Stage>
    <FX.Grade mood="night" o={0.35} />
  </> : <><Phone t={t} from={c1} name="Tanner" sub="on stage right now" tag="YOUR PHONE" caseC="#E39A2B" bg={["#7A2A78", "#1C0B3C"]} typing={{ text: "Nora, I never wrote you a single word", a: c1, b: c2 + 0.5 }} msgs={[{ text: ["HELP ME"], at: 0 }, { text: ["write me something"], at: 0 }, { text: ["$5,000. NOW!!"], at: 0 }]} /><FX.Grade mood="night" o={0.3} /></>; };
const OOPS = f("mic", 0.46);
const Mic: React.FC<P> = ({ t, a, b }) => { const c2 = f("mic", 0.66), c3 = f("mic", 0.86);
  return t >= c3 ? <>
    <Stage cam={cuts(t, b, [[c3, face(540, 730, 1.5, -2), face(540, 725, 1.8, 0)]])}><PromDoor t={t}><Actor who="MILO" t={t} x={540} pose={[[0, "holdPhone"], [c3 + 0.1, "thumbToSelf"]]} emo="smug" face={0.1} light={PARTY} /></PromDoor></Stage>
    <FX.Grade mood="night" o={0.35} />
    <FX.NameTag t={t} at={c3} until={b - 0.25} text="YOU" x={540} y={190} c="#E39A2B" />
  </> : <>
    <Stage cam={FX.kick(t, cuts(t, b, [[a, C(480, 890, 1.08, 0), C(450, 860, 1.24, 1)], [OOPS, face(400, 660, 1.85, -2), face(400, 655, 2.15, -4)], [c2, C(540, 930, 1.0, 1), C(520, 910, 1.1, 0)]]), [OOPS, c2])}>
      <Stage2 t={t} spot={420} gasp={t > c2 ? 1 : 0}>
        <Actor who="NORA" outfit="prom" t={t} x={810} pose="handsClasped" emo="neutral" face={-0.4} turn={-0.5} light={SPOT} />
        <Actor who="TANNER" outfit="prom" t={t} x={400} pose="holdPhone" emo={[[0, "smug"], [OOPS - 0.1, "worried"], [c2 - 0.1, "shocked"]]} face={-0.15} turn={0.08} look={{ x: 0, y: t < c2 ? 0.7 : 0 }} light={SPOT} {...say(t, "TANNER")} />
        <MicStand x={300} h={800} />
      </Stage2>
      {t > c2 && <Plane d={1.1}><FX.ImpactLines x={400} y={700} t={t} at={c2} c="#FFE14A" dur={1.2} r={330} /></Plane>}
    </Stage>
    <FX.Grade mood="sunset" o={0.35} />
    <Note t={t} at={a + 0.15} until={OOPS - 0.2} text="HE DIDN'T READ IT FIRST" y={330} c="#FFC93C" />
    <FX.ImpactFrame t={t} at={c2} />
  </>; };
const Knew: React.FC<P> = ({ t, a, b }) => { const c1 = f("knew", 0.27), c2 = f("knew", 0.8);
  return t < c2 ? <>
    <Stage cam={cuts(t, b, [[a, face(700, 800, 1.9, 0), face(700, 795, 2.05, 1)], [c1, C(520, 960, 1.12, -1), C(560, 930, 1.24, 0)]])}>
      <Stage2 t={t} spot={690} gasp={0.4}>
        <Actor who="TANNER" outfit="prom" t={t} x={330} pose="slump" emo="scared" face={0.25} turn={0.35} light={SPOT} />
        <Umbrella x={590} y={1150} s={0.95} open={0} r={-13 + Math.sin(t * 2) * 1.2} />
        <Actor who="NORA" outfit="prom" t={t} x={710} pose={{ L: { x: 122, y: 250, h: -60, s: "fist", z: 1 } }} emo={[[0, "smug"], [c1, "happy"]]} face={-0.15} turn={[[0, 0], [c1 + 0.2, -0.4], [f("knew", 0.6), 0.2]]} light={SPOT} {...say(t, "NORA")} />
      </Stage2>
    </Stage>
    <FX.Grade mood="sunset" o={0.35} />
    <Note t={t} at={c1 + 0.15} until={c2 - 0.22} text="YOUR UMBRELLA" y={330} c="#8FB4FF" />
  </> : <>
    <Stage cam={cuts(t, b, [[c2, face(540, 730, 1.9, 0), face(540, 725, 2.2, 1)]])}><PromDoor t={t}><Actor who="MILO" t={t} x={540} pose="handOnChest" emo="shocked" face={-0.2} light={PARTY} /></PromDoor></Stage>
    <FX.Grade mood="night" o={0.35} />
  </>; };
const POP = s("wait") + 0.1;
const Wait: React.FC<P> = ({ t, a, b }) => { const c1 = f("wait", 0.6), E = s("end");
  return <>
    <Stage cam={cuts(t, b, [[a, C(540, 850, 1.05, 0), C(540, 850, 1.14, 0)], [c1, face(560, 790, 1.55, -1), face(550, 785, 1.7, 0)], [E - 0.1, C(540, 850, 1.1, 1), C(540, 840, 1.22, 0)]])}>
      <PromDoor t={t}>
        <Umbrella x={596} y={1090} s={1.36} open={easeOut(t, POP, POP + 0.25)} r={Math.sin(t * 2) * 1.6} />
        <Actor who="MILO" t={t} x={330} pose={[[0, "handOnChest"], [E - 0.1, "handsPockets"]]} emo={[[0, "shocked"], [f("wait", 0.45), "love"], [E, "happy"]]} face={0.3} turn={[[0, 0.45], [E - 0.05, 0.05]]} light={PARTY} />
        <Actor who="NORA" outfit="prom" t={t} x={740} pose={{ L: { x: 150, y: 190, h: -120, s: "fist", z: 1 } }} emo="love" face={-0.3} turn={[[0, -0.45], [E - 0.05, -0.05]]} light={PARTY} {...say(t, "NORA")} />
      </PromDoor>
      <Plane d={1.1}><FX.HeartBits x={540} y={640} t={t} at={f("wait", 0.55)} n={16} /><Confetti t={t} at={POP - 1.5} n={46} /></Plane>
    </Stage>
    <FX.Grade mood="golden" o={0.35} />
  </>; };

const HOOK = f("hook", 0.6);
const LIST: [number, React.FC<P>][] = [
  [0, Hook], [HOOK, HookYou], [pre("deal"), Deal], [pre("love"), Love], [pre("rent"), Rent], [pre("read"), Read], [pre("fall"), Fall], [pre("cash"), Cash], [pre("ask"), Ask],
  [pre("rain"), NoIdea], [f("rain", 0.2), Rainy], [pre("sent"), Sent], [pre("prom"), Prom], [pre("help"), Help], [pre("type"), Type], [pre("mic"), Mic], [e("mic") + 0.05, Knew], [pre("wait"), Wait],
];
const CUTS: [number, "whip" | "ink" | "flash" | "iris" | "shatter"][] = [[pre("deal"), "iris"], [pre("read"), "whip"], [pre("cash"), "whip"], [f("rain", 0.2), "ink"], [pre("prom"), "flash"], [pre("wait"), "flash"]];
const COLORS = { NARRATOR: "#FFD23F", NORA: "#8FF0E4", TANNER: "#FF9A9A" };

export const Film: React.FC = () => {
  const t = useCurrentFrame() / 30;
  let k = 0; LIST.forEach((l, i) => { if (t >= l[0]) k = i; });
  const Shot = LIST[k][1], b = k + 1 < LIST.length ? LIST[k + 1][0] : duration, hud = t > pre("cash") + 0.1 && t < pre("ask");
  return (
    <AbsoluteFill style={{ background: "#0B0918" }}>
      <Shot t={t} a={LIST[k][0]} b={b} />
      {hud && <FX.Hud t={t} amount={t >= PAID ? 2400 : 100} label="WHAT HE PAID YOU" paidAt={PAID} />}
      {t < HOOK + 0.3 && <FX.HookTitle t={t} l1="HE PAID ME TO" l2="TEXT MY CRUSH" until={HOOK - 0.3} y={300} />}
      <FX.Captions t={t} lines={L} colors={COLORS} />
      {CUTS.map(([at, kind]) => <FX.Transition key={at} t={t} at={at} kind={kind} c={kind === "flash" ? "#FFE7B0" : undefined} />)}
      <Audio src={staticFile("letters/mix.wav")} />
    </AbsoluteFill>
  );
};

/** Profile picture (square): Milo keeps a secret. */
export const Avatar: React.FC = () => <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 42%, #D9CCFF, #9A7BFF 48%, #5B37D6)" }}>
  <svg viewBox="0 0 1080 1080" width={1080} height={1080}><g transform="translate(540 640) scale(2.08) translate(-534 -775)"><Actor who="MILO" t={1.42} x={540} pose={{ head: 2, R: { x: -4, y: 66, h: 174, s: "point", z: 2, u: 0.8, f: 1, hs: 1.1 } }} emo="smug" turn={0.08} light={{ side: -1, key: "#FFE0A8", rim: "#8FD0FF", amb: "#4A3A9C" }} shadow={false} /></g></svg>
</AbsoluteFill>;
