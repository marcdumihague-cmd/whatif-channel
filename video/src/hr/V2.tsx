// GHOST account, "I Secretly Paid for My Crush's Dad's Surgery" v2 (2026-12-27). User feedback on heart1: the cover and
// her dad looked exactly like own1 (porch at night, same dad), his voice was too high, the insult too soft. v2: a new
// dad (Mr. Hale: suit, slick hair, no beard, deep gruff "older" voice), a harsher insult, the opening in the hospital,
// and 5 versions with different openings (heart2a-e), each posted as its own trial. Lines are found by "id", so one set
// of shots serves every version.
import React from "react";
import { AbsoluteFill } from "remotion";
import tA from "../../public/heart2a/timeline.json";
import lA from "../../public/heart2a/lips.json";
import tB from "../../public/heart2b/timeline.json";
import lB from "../../public/heart2b/lips.json";
import tC from "../../public/heart2c/timeline.json";
import lC from "../../public/heart2c/lips.json";
import tD from "../../public/heart2d/timeline.json";
import lD from "../../public/heart2d/lips.json";
import tE from "../../public/heart2e/timeline.json";
import lE from "../../public/heart2e/lips.json";
import { ease } from "../ll/kit";
import { Person, pose, walk, extra, font, Look } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { TopCounter, BigWord, HookCard, Follow, Label, Vote } from "../v2/shortkit";
import { Hospital, Bedroom, Kitchen, PhoneUp } from "../tw/sets";
import { ME } from "../ow/Short";

const IVY: Look = { ...extra(6), hair: "#7B2F1C", hairStyle: "long", top: "#7C5CD6", outfit: "jacket", under: "#F6E7FF", lashes: true, skin: "#F0BE9C", iris: "#3F8F86", freckles: true, pants: "#2B2F45", shoes: "#F2F4F8" };
const HALE: Look = { ...extra(8), skin: "#C68A5E", hair: "#1E1A1A", hairStyle: "slick", top: "#6B2737", outfit: "suit", under: "#F2F4F8", pants: "#2A2F40", iris: "#3A2A1E", tall: 1.1 };
const SICK: Look = { ...HALE, top: "#9FD3F0", outfit: "hoodie", pants: "#9FD3F0" };
const BRETT: Look = { ...extra(4), hair: "#E9C46A", hairStyle: "slick", top: "#C8343F", outfit: "jacket", under: "#F2F4F8", skin: "#E8B48E", tall: 1.07, pants: "#2E3550", iris: "#4F86C6" };

const Paper: React.FC<{ t: number; at: number; top?: number; rows: [string, string, string?][]; head: string }> = ({ t, at, top = 380, rows, head }) => t < at ? null : (
  <div style={{ position: "absolute", top, left: 110, right: 110, padding: "26px 36px", background: "#FBFAF5", border: "5px solid #0B0E1A", borderRadius: 10, fontFamily: font, transform: `rotate(-2deg) scale(${Math.min(1, ease(t, at, at + 0.3))})`, zIndex: 2 }}>
    <div style={{ fontSize: 36, fontWeight: 900, color: "#6B7390", letterSpacing: 3 }}>{head}</div>
    {rows.map(([a, b, c]) => <div key={a} style={{ display: "flex", justifyContent: "space-between", fontSize: 46, fontWeight: 900, marginTop: 10, color: c ?? "#0B0E1A" }}><span>{a}</span><span>{b}</span></div>)}
  </div>
);
const Badge: React.FC = () => <div style={{ position: "absolute", top: 300, left: 50, zIndex: 3, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 1</div>;
const BILL: [string, string, string?][] = [["PATIENT", "MR. HALE · HER DAD"], ["PAID", "$200,000", "#2FA35A"], ["DONOR", "ANONYMOUS"]];

type V = { name: string; tl: Timeline; lips: any; hook: [string, string]; titles: Record<string, string> };
const make = ({ name, tl, lips, hook, titles }: V) => {
  const { S, F, say } = lines(tl, lips);
  const ids = tl.lines.map((l: any) => l.id as string);
  const has = (id: string) => ids.includes(id);
  const s = (id: string) => (has(id) ? S(ids.indexOf(id)) : 1e9);
  const f = (id: string, k: number) => (has(id) ? F(ids.indexOf(id), k) : 1e9);
  const firstScene = tl.lines[0].scene;
  const end0 = tl.lines[1] ? S(1) - 0.1 : 3;
  const Hook: React.FC<{ t: number; top?: number }> = ({ t, top = 390 }) => t > end0 ? null : <><HookCard t={t} l1={hook[0]} l2={hook[1]} c="#FFE14A" until={end0} top={top} /><Badge /></>;

  // the insult: her dad, just out of surgery, throws you out; you hold a get-well balloon
  const Insult = (scene: string): React.FC<ShotProps> => ({ t, t1 }) => {
    const sec = t >= s("secret") - 0.1;
    return (
      <AbsoluteFill>
        <VFrame t={t} cam={sec ? cuts(t, [[s("secret") - 0.1, C(860, 540, 2.0), C(860, 530, 2.2)]], t1) : cuts(t, [[0, C(945, 600, 1.7), C(945, 590, 1.8)]], t1)}>
          <Hospital t={t} clock={2}>
            <Person x={1045} y={985} look={SICK} mood="angry" t={t} p={pose(sec ? "hips" : "point", { turn: -0.4 })} flip {...say(t, "DAD")} seed={5} />
            <Person x={845} y={985} look={ME} mood={sec ? "smug" : t > f("insult", 0.4) ? "cry" : "sad"} t={t} p={pose("stand", { turn: 0.4 })} seed={1} tear={!sec && t > f("insult", 0.5)} />
          </Hospital>
        </VFrame>
        {scene === firstScene && <Hook t={t} top={1130} />}
        {!sec && (scene !== firstScene || t > end0) && <Label t={t} at={f("insult", 0.3)} y={1250} text="MR. HALE · HER DAD" bg="#FFE14A" />}
        {!sec && t > f("insult", 0.55) && <BigWord t={t} at={f("insult", 0.55)} text="TRASH" c="#FF6B6B" top={scene === firstScene ? 945 : 430} size={170} />}
        {sec && <Paper t={t} at={s("secret") + 0.3} head="CITY HOSPITAL · HEART SURGERY" rows={BILL} />}
        {sec && <Label t={t} at={f("secret", 0.6)} y={1250} text="HE HAS NO IDEA IT WAS ME" bg="#FF8A8A" />}
      </AbsoluteFill>
    );
  };

  // 2 years ago: the app sale
  const App: React.FC<ShotProps> = ({ t, t1 }) => (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(850, 560, 1.9), C(850, 545, 2.1)]], t1)}>
        <Bedroom t={t} clock="11:40" day="2 YEARS AGO" night>
          <Person x={850} y={985} look={ME} mood={t > f("app", 0.4) ? "smug" : "shocked"} t={t} p={pose(t < f("app", 0.4) ? "cheer" : "hips", { turn: 0.3 })} seed={1} />
        </Bedroom>
      </VFrame>
      <Paper t={t} at={s("app") + 0.2} head="APP STORE · DEAL CLOSED" rows={[["YOUR APP", "SOLD"], ["PRICE", "$3,000,000", "#2FA35A"]]} />
      {t > f("app", 0.4) && <BigWord t={t} at={f("app", 0.4)} text="AGE 15" c="#FFE14A" top={1080} size={150} />}
      {t > f("app", 0.6) && <Label t={t} at={f("app", 0.6)} y={1300} text="NOBODY KNOWS · NOT EVEN HER" bg="#FF8A8A" />}
    </AbsoluteFill>
  );

  // the bill (version d's opening): you at your desk at night, the receipt
  const Bill: React.FC<ShotProps> = ({ t, t1 }) => (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(850, 540, 2.1), C(850, 525, 2.3)]], t1)}>
        <Bedroom t={t} clock="2:13" day="MONDAY" night>
          <Person x={850} y={985} look={ME} mood="determined" t={t} p={pose("phone", { turn: 0.4 })} hold={<PhoneUp />} seed={1} />
        </Bedroom>
      </VFrame>
      <Paper t={t} at={0.15} head="CITY HOSPITAL · PAID IN FULL" rows={BILL} />
      <Hook t={t} top={1150} />
    </AbsoluteFill>
  );

  // the hospital ward: Ivy, her dad (in a gown), the lie
  const Ward = (scene: string): React.FC<ShotProps> => ({ t, t1 }) => {
    const sc = tl.lines.filter((l: any) => l.scene === scene).map((l: any) => l.id as string);
    const has2 = (id: string) => sc.includes(id);
    const brettIn = has2("lie"), walks = has2("enter");
    const k = walks ? ease(t, s("enter") + 0.3, s("lie")) : 1, bx = 1560 - 230 * k;
    const hug = t >= s("hug"), you = ["nocheck", "lying2", "itwasyou"].find((x) => has2(x) && t >= s(x) - 0.1);
    const lieCam = Math.min(s("enter"), s("lie"));
    const cam = you ? cuts(t, [[s(you) - 0.1, C(840, 520, 2.3), C(840, 505, 2.5)]], t1)
      : t >= lieCam - 0.1 ? cuts(t, [[lieCam - 0.1, C(1160, 560, 1.85), C(1160, 550, 1.95)]], t1)
      : cuts(t, [[0, scene === firstScene ? C(990, 600, 1.75) : C(1080, 540, 2.0), scene === firstScene ? C(990, 590, 1.85) : C(1080, 530, 2.1)]], t1);
    return (
      <AbsoluteFill>
        <VFrame t={t} cam={cam}>
          <Hospital t={t} clock={3}>
            <Person x={1170} y={985} look={SICK} mood={hug ? "cry" : t >= s("lie") ? "shocked" : "happy"} t={t} p={pose(hug ? "holdBoth" : "stand", { turn: hug ? 0.4 : -0.3 })} flip={!hug} {...say(t, "DAD")} seed={5} tear={hug} />
            <Person x={990} y={985} look={IVY} mood={t >= s("lie") ? "love" : "happy"} t={t} p={pose(t < lieCam ? "holdBoth" : "stand", { turn: t >= lieCam ? 0.4 : -0.4 })} flip={t < lieCam} {...say(t, "IVY")} seed={3} />
            <Person x={820} y={985} look={ME} mood={you ? "angry" : t >= s("lie") ? "shocked" : "nervous"} t={t} p={pose("stand", { turn: 0.4 })} seed={1} />
            {brettIn && (!walks || t >= s("enter")) && <Person x={bx} y={985} look={BRETT} mood="smug" t={t} p={k < 1 ? pose(walk(t, 0.8), { turn: -0.4 }) : pose(t < s("hug") && scene !== firstScene ? "cheer" : "hips", { turn: -0.4 })} flip {...say(t, "BRETT")} seed={9} />}
          </Hospital>
        </VFrame>
        {scene === firstScene && <Hook t={t} top={1150} />}
        {has2("marry") && t < lieCam && !you && (scene !== firstScene || t > end0) && <Label t={t} at={s("marry") + 0.2} y={1250} text="IVY · HIS DAUGHTER" bg="#C8B6FF" />}
        {walks && t >= s("enter") && t < s("lie") && <Label t={t} at={s("enter") + 0.3} y={1250} text="BRETT · NEVER PAID A CENT" bg="#FF8A8A" />}
        {t >= s("lie") && t < s("hug") && (scene !== firstScene || t > end0) && <BigWord t={t} at={s("lie") + 0.3} text="LIAR" c="#FF6B6B" top={430} size={190} />}
        {hug && !you && (scene !== firstScene || t > end0) && <BigWord t={t} at={s("hug") + 0.2} text="HE BELIEVES HIM" c="#FFE14A" top={430} size={120} />}
        {you && <Paper t={t} at={s(you) + 0.2} top={360} head="CITY HOSPITAL · DONOR" rows={you !== "nocheck" ? BILL : [["NAME", "ANONYMOUS"], ["PROOF", "ONLY ME", "#C8343F"]]} />}
      </AbsoluteFill>
    );
  };

  // her kitchen, daytime: her dad hands her to Brett
  const Prom = (scene: string): React.FC<ShotProps> => ({ t, t1 }) => {
    const open = scene === "prom0", nh = t >= s("nothero") - 0.1, he = t >= s("hero") - 0.1;
    const cam = nh ? cuts(t, [[s("nothero") - 0.1, C(760, 520, 2.3), C(760, 505, 2.5)]], t1)
      : open ? cuts(t, [[0, C(890, 600, 1.7), C(890, 590, 1.8)]], t1)
      : he ? cuts(t, [[s("hero") - 0.1, C(830, 540, 2.1), C(830, 525, 2.3)]], t1)
      : cuts(t, [[0, C(1060, 540, 1.9), C(1060, 530, 2.0)]], t1);
    return (
      <AbsoluteFill>
        <VFrame t={t} cam={cam}>
          <Kitchen t={t}>
            {!open && <Person x={1060} y={985} look={HALE} mood="happy" t={t} p={pose(he ? "hips" : "point", { turn: -0.4 })} flip {...say(t, "DAD")} seed={5} />}
            <Person x={open ? 1050 : 1220} y={985} look={BRETT} mood="smug" t={t} p={pose("hips", { turn: -0.4 })} flip seed={9} />
            <Person x={900} y={985} look={IVY} mood={he ? "sad" : "happy"} t={t} p={pose("stand", { turn: he ? -0.4 : 0.4 })} flip={he} {...say(t, "IVY")} seed={3} />
            <Person x={720} y={985} look={ME} mood={nh ? "angry" : "sad"} t={t} p={pose("stand", { turn: 0.4 })} seed={1} />
          </Kitchen>
        </VFrame>
        {scene === firstScene && <Hook t={t} top={1130} />}
        {!he && <BigWord t={t} at={f("prom", 0.4)} text="PROM" c="#F7A8C8" top={430} size={180} />}
        {he && !nh && (scene !== firstScene || t > end0) && <BigWord t={t} at={f("hero", 0.5)} text="A HERO?" c="#FF6B6B" top={430} size={170} />}
        {nh && <Paper t={t} at={s("nothero") + 0.2} head="CITY HOSPITAL · HEART SURGERY" rows={BILL} />}
        {nh && <Label t={t} at={f("nothero", 0.6)} y={1250} text="BRETT TOOK THE CREDIT" bg="#FF8A8A" />}
      </AbsoluteFill>
    );
  };

  const Call: React.FC<ShotProps> = ({ t, t1 }) => (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(850, 540, 2.0), C(850, 525, 2.25)]], t1)}>
        <Bedroom t={t} clock="9:47" day="TUESDAY" night>
          <Person x={850} y={985} look={ME} mood={t >= s("pay") ? "worried" : "shocked"} t={t} p={pose("phone", { turn: 0.4 })} hold={<PhoneUp />} seed={1} />
        </Bedroom>
      </VFrame>
      <Paper t={t} at={s("call") + 0.3} head="CITY HOSPITAL · CALLING" rows={[["PAYMENT 2", "$100,000", "#C8343F"], ["DUE", "FRIDAY"]]} />
      {t >= s("pay") && <Label t={t} at={s("pay") + 0.2} y={1180} text="PAY: BRETT GETS THE CREDIT" bg="#FFE14A" />}
      {t >= s("pay") && <Label t={t} at={f("pay", 0.6)} y={1290} text="...AND HE GETS IVY" bg="#FF8A8A" />}
    </AbsoluteFill>
  );

  // the question over Brett and Ivy at the hospital
  const End: React.FC<ShotProps> = ({ t, t1 }) => (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(945, 600, 1.7), C(945, 590, 1.78)]], t1)}>
        <Hospital t={t} clock={4}>
          <Person x={1105} y={985} look={BRETT} mood="smug" t={t} p={pose("hips", { turn: -0.4 })} flip seed={9} />
          <Person x={950} y={985} look={IVY} mood="love" t={t} p={pose("holdBoth", { turn: -0.4 })} flip seed={3} />
          <Person x={785} y={985} look={ME} mood="determined" t={t} p={pose("stand", { turn: 0.4 })} seed={1} />
        </Hospital>
      </VFrame>
      <Vote t={t} at={s("vote") - 0.1} a={["EXPOSE BRETT", "in front of everyone"]} b={["TELL ONLY IVY", "the truth"]} top={330} />
      <Follow t={t} at={f("vote", 0.6)} text="+ Follow for Part 2" top={1430} />
    </AbsoluteFill>
  );

  const shots: Record<string, React.FC<ShotProps>> = { hosp: Insult("hosp"), app: App, bill: Bill, ward: Ward("ward"), lie: Ward("lie"), ivy: Ward("ivy"), prom: Prom("prom"), prom0: Prom("prom0"), call: Call, end: End };
  const paid = (t: number) => 200000 * ease(t, 0.3, 1.9);
  const Comp: React.FC = () => (
    <VShell titles={titles} timeline={tl} name={name} shots={shots} colors={{ IVY: "#C8B6FF", DAD: "#FFB37A", BRETT: "#FF8A8A", YOU: "#7FE3DD" }} bg="#1E2236"
      hud={(t) => <TopCounter t={t} label="WHAT I SECRETLY PAID" value={Math.round(paid(t))} moving={t > 0.3 && t < 1.9} c="#6BFFA6" />} />
  );
  return { Comp, duration: tl.duration };
};

const T0 = { app: "2 YEARS AGO", ward: "NEXT DAY", prom: "SATURDAY", call: "THAT NIGHT" };
export const HA = make({ name: "heart2a", tl: tA as Timeline, lips: lA, hook: ["HE CALLED ME TRASH", "I PAID HIS $200,000 SURGERY"], titles: T0 });
export const HB = make({ name: "heart2b", tl: tB as Timeline, lips: lB, hook: ["THE BULLY TOOK CREDIT", "FOR WHAT I PAID"], titles: { ...T0, hosp: "YESTERDAY" } });
export const HC = make({ name: "heart2c", tl: tC as Timeline, lips: lC, hook: ["SHE'D MARRY WHOEVER PAID", "IT WAS ME"], titles: { ...T0, hosp: "HER DAD", ward: "THEN..." } });
export const HD = make({ name: "heart2d", tl: tD as Timeline, lips: lD, hook: ["I PAID FOR HIS SURGERY", "HE CALLS ME TRASH"], titles: { ...T0, hosp: "THE NEXT DAY", ward: "THEN..." } });
export const HE = make({ name: "heart2e", tl: tE as Timeline, lips: lE, hook: ["HE'S HER HERO", "I PAID FOR IT"], titles: { hosp: "LAST WEEK", ward: "THEN..." } });
