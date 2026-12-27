// GHOST account, new Part 1 (1080x1920): "I Secretly Paid for My Crush's Dad's Surgery". After school1 ("Same story bro
// be original", 1.4% likes), a different engine: not power over him but a hidden good deed, and a liar (Brett) who
// steals the credit and the girl. Keeps own1's core: her dad insults you at 0.0 s, the stake is her family, a dilemma.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/heart1/timeline.json";
import lips from "../../public/heart1/lips.json";
import { ease } from "../ll/kit";
import { Person, pose, walk, extra, font, Look } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { TopCounter, BigWord, HookCard, Follow, Label, Vote } from "../v2/shortkit";
import { Hospital, Bedroom, PhoneUp } from "../tw/sets";
import { ME, Porch, Flowers } from "../ow/Short";

const TL = timeline as Timeline;
const { S, F, say } = lines(TL, lips);
export const DURATION = TL.duration;
const IVY: Look = { ...extra(6), hair: "#7B2F1C", hairStyle: "long", top: "#7C5CD6", outfit: "jacket", under: "#F6E7FF", lashes: true, skin: "#F0BE9C", iris: "#3F8F86", freckles: true, pants: "#2B2F45", shoes: "#F2F4F8" };
const DAD: Look = { ...extra(8), skin: "#F0BE9C", hair: "#7B5A3A", hairStyle: "buzz", beard: "#7B5A3A", top: "#5F7A5A", outfit: "jacket", under: "#D9D2C0", pants: "#3A3F52", iris: "#3F8F86", tall: 1.08 };
const SICK: Look = { ...DAD, top: "#9FD3F0", outfit: "hoodie", pants: "#9FD3F0" };
const BRETT: Look = { ...extra(4), hair: "#E9C46A", hairStyle: "slick", top: "#C8343F", outfit: "jacket", under: "#F2F4F8", skin: "#E8B48E", tall: 1.07, pants: "#2E3550", iris: "#4F86C6" };

// a paper card in screen space
const Paper: React.FC<{ t: number; at: number; top?: number; rows: [string, string, string?][]; head: string }> = ({ t, at, top = 380, rows, head }) => t < at ? null : (
  <div style={{ position: "absolute", top, left: 110, right: 110, padding: "26px 36px", background: "#FBFAF5", border: "5px solid #0B0E1A", borderRadius: 10, fontFamily: font, transform: `rotate(-2deg) scale(${Math.min(1, ease(t, at, at + 0.3))})`, zIndex: 2 }}>
    <div style={{ fontSize: 36, fontWeight: 900, color: "#6B7390", letterSpacing: 3 }}>{head}</div>
    {rows.map(([a, b, c]) => <div key={a} style={{ display: "flex", justifyContent: "space-between", fontSize: 46, fontWeight: 900, marginTop: 10, color: c ?? "#0B0E1A" }}><span>{a}</span><span>{b}</span></div>)}
  </div>
);

// 0-1: her porch: her dad blocks the door; you hold flowers
const Door: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(940, 520, 2.1), C(940, 510, 2.25)], [S(1) - 0.1, C(860, 540, 2.0), C(860, 530, 2.2)]], t1)}>
      <Porch t={t}>
        <Person x={1060} y={985} look={DAD} mood="angry" t={t} p={pose(t < S(1) ? "point" : "hips", { turn: -0.4 })} flip {...say(t, "DAD")} seed={5} />
        <Person x={810} y={985} look={ME} mood={t >= S(1) ? "smug" : "sad"} t={t} p={pose("stand", { turn: 0.4, aR: 14, eR: 30 })} hold={<Flowers />} seed={1} />
      </Porch>
    </VFrame>
    <HookCard t={t} l1="HER DAD CALLED ME NOBODY" l2="I PAID FOR HIS SURGERY" c="#FFE14A" until={S(1) - 0.1} top={390} />
    {t < S(1) && <div style={{ position: "absolute", top: 300, left: 50, zIndex: 3, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 1</div>}
    <Paper t={t} at={S(1) + 0.3} head="CITY HOSPITAL · HEART SURGERY" rows={[["PATIENT", "HER DAD"], ["PAID", "$200,000", "#2FA35A"], ["DONOR", "ANONYMOUS"]]} />
    {t >= S(1) && <Label t={t} at={F(1, 0.6)} y={1250} text="HE HAS NO IDEA IT WAS ME" bg="#FF8A8A" />}
  </AbsoluteFill>
);

// 2: you at your desk, the app sale on the screen
const App: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(850, 560, 1.9), C(850, 545, 2.1)]], t1)}>
      <Bedroom t={t} clock="11:40" day="2 YEARS AGO" night>
        <Person x={850} y={985} look={ME} mood={t > F(2, 0.4) ? "smug" : "shocked"} t={t} p={pose(t < F(2, 0.4) ? "cheer" : "hips", { turn: 0.3 })} seed={1} />
      </Bedroom>
    </VFrame>
    <Paper t={t} at={S(2) + 0.2} head="APP STORE · DEAL CLOSED" rows={[["YOUR APP", "SOLD"], ["PRICE", "$3,000,000", "#2FA35A"]]} />
    {t > F(2, 0.4) && <BigWord t={t} at={F(2, 0.4)} text="AGE 15" c="#FFE14A" top={1080} size={150} />}
    {t > F(2, 0.6) && <Label t={t} at={F(2, 0.6)} y={1300} text="NOBODY KNOWS · NOT EVEN HER" bg="#FF8A8A" />}
  </AbsoluteFill>
);

// 3-7: the hospital: Ivy and her dad; Brett walks in and takes the credit
const Ward: React.FC<ShotProps> = ({ t, t1 }) => {
  const k = ease(t, S(4) + 0.3, S(5)), bx = 1560 - 230 * k, hug = t >= S(6);
  const cam = cuts(t, [
    [0, C(990, 560, 1.85), C(990, 550, 2.0)],
    [S(4) - 0.1, C(1160, 560, 1.85), C(1160, 550, 1.95)],
    [S(7) - 0.1, C(840, 520, 2.3), C(840, 505, 2.5)],
  ], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Hospital t={t} clock={3}>
          <Person x={1170} y={985} look={SICK} mood={hug ? "cry" : t >= S(5) ? "shocked" : "happy"} t={t} p={pose(hug ? "holdBoth" : "stand", { turn: hug ? 0.4 : -0.3 })} flip={!hug} {...say(t, "DAD")} seed={5} tear={hug} />
          <Person x={990} y={985} look={IVY} mood={t >= S(5) ? "love" : "happy"} t={t} p={pose(t < S(4) ? "holdBoth" : "stand", { turn: t >= S(4) ? 0.4 : -0.4 })} flip={t < S(4)} {...say(t, "IVY")} seed={3} />
          <Person x={820} y={985} look={ME} mood={t >= S(7) ? "angry" : t >= S(5) ? "shocked" : "nervous"} t={t} p={pose("stand", { turn: 0.4 })} seed={1} />
          {t >= S(4) && <Person x={bx} y={985} look={BRETT} mood="smug" t={t} p={k < 1 ? pose(walk(t, 0.8), { turn: -0.4 }) : pose(t < S(6) ? "cheer" : "hips", { turn: -0.4 })} flip {...say(t, "BRETT")} seed={9} />}
        </Hospital>
      </VFrame>
      {t < S(4) && <Label t={t} at={S(3) + 0.2} y={1250} text="IVY · HIS DAUGHTER" bg="#C8B6FF" />}
      {t >= S(4) && t < S(5) && <Label t={t} at={S(4) + 0.3} y={1250} text="BRETT · NEVER PAID A CENT" bg="#FF8A8A" />}
      {t >= S(5) && t < S(6) && <BigWord t={t} at={S(5) + 0.3} text="LIAR" c="#FF6B6B" top={430} size={190} />}
      {t >= S(6) && t < S(7) && <BigWord t={t} at={S(6) + 0.2} text="HE BELIEVES HIM" c="#FFE14A" top={430} size={120} />}
      {t >= S(7) && <Paper t={t} at={S(7) + 0.2} top={360} head="CITY HOSPITAL · DONOR" rows={[["NAME", "ANONYMOUS"], ["PROOF", "ONLY ME", "#C8343F"]]} />}
    </AbsoluteFill>
  );
};

// 8-9: back at her porch, daytime: her dad hands her to Brett; she turns to you
const Prom: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[S(8) - 0.1, C(1060, 540, 1.9), C(1060, 530, 2.0)], [S(9) - 0.1, C(830, 540, 2.1), C(830, 525, 2.3)]], t1)}>
      <Porch t={t} day>
        <Person x={1060} y={985} look={DAD} mood="happy" t={t} p={pose(t < S(9) ? "point" : "hips", { turn: -0.4 })} flip {...say(t, "DAD")} seed={5} />
        <Person x={1220} y={985} look={BRETT} mood="smug" t={t} p={pose("hips", { turn: -0.4 })} flip seed={9} />
        <Person x={900} y={985} look={IVY} mood={t >= S(9) ? "sad" : "happy"} t={t} p={pose("stand", { turn: t >= S(9) ? -0.4 : 0.4 })} flip={t >= S(9)} {...say(t, "IVY")} seed={3} />
        <Person x={720} y={985} look={ME} mood="sad" t={t} p={pose("stand", { turn: 0.4 })} seed={1} />
      </Porch>
    </VFrame>
    {t < S(9) && <BigWord t={t} at={F(8, 0.4)} text="PROM" c="#F7A8C8" top={430} size={180} />}
    {t >= S(9) && <BigWord t={t} at={F(9, 0.5)} text="A HERO?" c="#FF6B6B" top={430} size={170} />}
  </AbsoluteFill>
);

// 10-11: your room at night: the hospital calls
const Call: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[S(10) - 0.1, C(850, 540, 2.0), C(850, 525, 2.25)]], t1)}>
      <Bedroom t={t} clock="9:47" day="TUESDAY" night>
        <Person x={850} y={985} look={ME} mood={t >= S(11) ? "worried" : "shocked"} t={t} p={pose("phone", { turn: 0.4 })} hold={<PhoneUp />} seed={1} />
      </Bedroom>
    </VFrame>
    <Paper t={t} at={S(10) + 0.3} head="CITY HOSPITAL · CALLING" rows={[["PAYMENT 2", "$100,000", "#C8343F"], ["DUE", "FRIDAY"]]} />
    {t >= S(11) && <Label t={t} at={S(11) + 0.2} y={1180} text="PAY: BRETT GETS THE CREDIT" bg="#FFE14A" />}
    {t >= S(11) && <Label t={t} at={F(11, 0.5)} y={1290} text="DON'T: HIS TREATMENT STOPS" bg="#FF8A8A" />}
  </AbsoluteFill>
);

// 12: the question
const End: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(850, 520, 2.0), C(850, 520, 2.1)]], t1)}>
      <Bedroom t={t} clock="9:48" day="TUESDAY" night>
        <Person x={850} y={985} look={ME} mood="determined" t={t} p={pose("phone", { turn: 0.4 })} hold={<PhoneUp />} seed={1} />
      </Bedroom>
    </VFrame>
    <Vote t={t} at={S(12) - 0.1} a={["EXPOSE BRETT", "show the receipt"]} b={["PAY IN SECRET", "again"]} top={330} />
    <Follow t={t} at={F(12, 0.6)} text="+ Follow for Part 2" top={1430} />
  </AbsoluteFill>
);

const paid = (t: number) => 200000 * ease(t, 0.3, 1.9);
const shots: Record<string, React.FC<ShotProps>> = { porch: Door, app: App, ward: Ward, hall: Prom, call: Call, end: End };
export const Short: React.FC = () => (
  <VShell titles={{ app: "2 YEARS AGO", ward: "THE HOSPITAL", call: "THAT NIGHT" }} timeline={TL} name="heart1" shots={shots} colors={{ IVY: "#C8B6FF", DAD: "#9FD3F0", BRETT: "#FF8A8A", YOU: "#7FE3DD" }} bg="#1E2236"
    hud={(t) => <TopCounter t={t} label="WHAT I SECRETLY PAID" value={Math.round(paid(t))} moving={t > 0.3 && t < 1.9} c="#6BFFA6" />} />
);
