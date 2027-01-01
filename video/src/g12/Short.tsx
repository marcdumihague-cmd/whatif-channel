// GHOST Part 12, the FINAL (1080x1920): vote A won (pull off your mask in front of her dad; 13 to 6, one vote per person).
// Beat map: Dad "take off the mask" (0) -> the stake: deal off, debt back (1) -> Jace "show him" (2) -> you do it yourself (3)
// -> "It's me, sir" (4) -> deal off, the debt climbs back (5) -> Zoe: "you paid him to dump me?!" (6) -> 400 phones (7)
// -> 30M views (8) -> Dev: 3 brands, $1M (9) -> Monday, you pay Jace, the debt drains to $0 (10-11) -> her dad at the door
// with a folder (12) -> twist: he wants to be your lawyer, 10% and Sunday dinners (13) -> Zoe's Part 1 line closes the
// loop (14) -> THE END + "would you have taken the 300,000?" (15)
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/ghost12/timeline.json";
import lips from "../../public/ghost12/lips.json";
import { ease } from "../ll/kit";
import { Person, pose, walk, extra, font } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell, LongCtx } from "../v2/vertical";
import { TopCounter, BigWord, HookCard, Follow, Label, PhoneCard, PlusMoney } from "../v2/shortkit";
import { Bedroom } from "../tw/sets";
import { Mansion } from "../fx/sets";
import { ME, ZOE, JACE, DEV } from "../gh/Short";
import { DAD } from "../g10/Short";
import { Prom, EyeMask } from "../g11/Short";

const make = (TL: Timeline, lp: Parameters<typeof lines>[1], hook: [string, string] = ["HER DAD SAYS", "TAKE OFF THE MASK"]) => {
const { S, E, F, say } = lines(TL, lp);
// the debt: $0 (the deal) until Dad calls it off (5), back to $300,088 during it, drains to $0 when you pay Jace (10)
const debt = (t: number) => t < S(10) ? 300088 * ease(t, S(5) + 0.3, F(5, 0.9)) : 300088 * (1 - ease(t, F(10, 0.5), E(10)));
const moving = (t: number) => (t > S(5) + 0.3 && t < F(5, 0.9)) || (t > F(10, 0.5) && t < E(10));
const Part: React.FC<{ t: number }> = ({ t }) => React.useContext(LongCtx).on || t > S(1) - 0.1 ? null : (
  <div style={{ position: "absolute", top: 300, left: 50, zIndex: 3, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 12 · FINAL</div>
);
const held = <g transform="translate(0 -30) scale(0.8)"><EyeMask c="#1B1E2B" /></g>;
const phone = <g transform="translate(0 -30)"><rect x={-30} y={-52} width={60} height={104} rx={10} fill="#14172A" /><rect x={-24} y={-44} width={48} height={84} rx={6} fill="#6BFFA6" /><text x={0} y={6} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={26} fill="#0B0E1A">$</text></g>;
const folder = <g transform="translate(0 -40)"><rect x={-46} y={-60} width={92} height={120} rx={6} fill="#E9C46A" stroke="#0B0E1A" strokeWidth={5} /><rect x={-30} y={-40} width={60} height={8} fill="#8A6A2A" /></g>;

// 0-4: the dance floor. Dad, you masked, Zoe; Jace off to the left. At line 4 the mask comes off in your hand.
const Unmask: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [
    [0, C(1150, 540, 1.9), C(1150, 530, 2.05)],
    [S(1) - 0.1, C(960, 620, 1.42), C(960, 610, 1.5)],
    [S(2) - 0.1, C(700, 540, 2.0), C(700, 530, 2.2)],
    [S(3) - 0.1, C(860, 520, 2.0), C(860, 510, 2.15)],
    [S(4) - 0.1, C(900, 540, 1.75), C(900, 530, 1.9)],
  ], t1);
  const off = t >= S(4);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Prom t={t}>
          <Person x={680} y={985} look={JACE} mood="smug" t={t} p={pose(t >= S(2) ? "point" : "hips", { turn: 0.4 })} {...say(t, "JACE")} seed={7} face={<EyeMask c="#C8343F" dy={-78} />} />
          <Person x={860} y={985} look={ME} mood={off ? "determined" : t >= S(3) ? "determined" : "nervous"} t={t} p={off ? pose("holdUp", { turn: 0.4 }) : pose(t >= S(3) ? "think" : "shrug", { turn: 0.4 })} {...say(t, "YOU")} seed={1} face={off ? undefined : <EyeMask c="#1B1E2B" />} hold={off ? held : undefined} />
          <Person x={1010} y={985} look={ZOE} mood={off ? "shocked" : "worried"} t={t} p={pose("hug", { turn: 0.4 })} seed={3} face={<EyeMask c="#F27BA8" />} />
          <Person x={1170} y={985} look={DAD} mood="angry" t={t} p={pose("hips", { turn: -0.4, lean: t < S(1) ? -5 : 0 })} flip {...say(t, "DAD")} seed={12} lookX={0.6} />
        </Prom>
      </VFrame>
      <HookCard t={t} l1={hook[0]} l2={hook[1]} c="#F7A8C8" until={S(1) - 0.1} top={390} />
      <Part t={t} />
      {t >= S(1) && t < S(2) && <Label t={t} at={F(1, 0.4)} y={1250} text="HIS FACE = DEBT IS BACK" bg="#FF8A8A" />}
      {t >= S(2) && t < S(3) && <BigWord t={t} at={F(2, 0.4)} text="SHOW HIM" c="#FF8A8A" top={1000} size={150} />}
      {t >= S(3) && t < S(4) && <Label t={t} at={F(3, 0.55)} y={1250} text="NO MORE SECRETS" bg="#FFE14A" />}
      {off && <BigWord t={t} at={F(4, 0.25)} text="IT'S ME" c="#7FE3DD" top={1000} size={170} />}
    </AbsoluteFill>
  );
};

// 5-7: Dad calls the deal off, Zoe pulls her mask up, 400 phones filming
const Fallout: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [
    [0, C(1120, 540, 1.9), C(1120, 530, 2.05)],
    [S(6) - 0.1, C(1000, 500, 2.0), C(1000, 490, 2.2)],
    [S(7) - 0.1, C(960, 620, 1.42), C(960, 610, 1.5)],
  ], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Prom t={t}>
          <Person x={860} y={985} look={ME} mood={t >= S(7) ? "nervous" : "determined"} t={t} p={pose("stand", { turn: 0.4 })} seed={1} />
          <Person x={1010} y={985} look={ZOE} mood={t >= S(6) ? "angry" : "shocked"} t={t} p={pose(t >= S(6) ? "point" : "hug", { turn: 0.5 })} flip={t >= S(6)} {...say(t, "ZOE")} seed={3} face={<EyeMask c="#F27BA8" dy={-78} />} />
          <Person x={1170} y={985} look={DAD} mood={t >= S(6) ? "nervous" : "angry"} t={t} p={pose(t < S(6) ? "pointL" : "shrug", { turn: -0.4 })} flip {...say(t, "DAD")} seed={12} />
        </Prom>
      </VFrame>
      {t < S(6) && <BigWord t={t} at={F(5, 0.3)} text="DEAL'S OFF" c="#FF6B6B" top={1000} size={150} />}
      {t < S(6) && <Label t={t} at={F(5, 0.6)} y={1250} text="JACE OWNS YOUR DEBT AGAIN" bg="#FF8A8A" />}
      {t >= S(6) && t < S(7) && <BigWord t={t} at={F(6, 0.5)} text="WHAT DEAL?!" c="#F7A8C8" top={1000} size={150} />}
      <PhoneCard t={t} at={S(7) + 0.2} title="● REC" top={520} h={760} glow="#FF6B6B">
        <div style={{ height: 420, borderRadius: 24, background: "linear-gradient(#4A2A6E, #2A1846)", overflow: "hidden" }}>
          <svg viewBox="-260 -300 520 340" style={{ width: "100%", height: "100%" }}>
            <Person x={-80} y={40} look={ME} mood="nervous" t={t} s={0.6} p={pose("stand")} shadow={false} />
            <Person x={90} y={40} look={ZOE} mood="angry" t={t} s={0.6} p={pose("hips")} flip shadow={false} face={<EyeMask c="#F27BA8" dy={-78} />} />
          </svg>
        </div>
        <div style={{ fontSize: 44, fontWeight: 900, color: "#D9434F", textAlign: "center" }}>400 PHONES FILMING</div>
      </PhoneCard>
    </AbsoluteFill>
  );
};

// 8-9: the next morning, your room: the clip on every phone, Dev with the brand deals
const Viral: React.FC<ShotProps> = ({ t, t1 }) => {
  const views = Math.round(30000000 * ease(t, S(8) + 0.3, F(8, 0.6)));
  const cam = cuts(t, [[0, C(960, 600, 1.5), C(960, 590, 1.6)], [S(9) - 0.1, C(1060, 520, 2.0), C(1060, 510, 2.2)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Bedroom t={t} clock="7:02" day="SAT">
          <Person x={860} y={985} look={ME} mood={t < S(9) ? "shocked" : "laugh"} t={t} p={pose("phone", { turn: 0.4 })} seed={1} />
          <Person x={1080} y={985} look={DEV} mood="laugh" t={t} p={pose(t >= S(9) ? "cheer" : "phone", { turn: -0.4 })} flip {...say(t, "DEV")} seed={2} />
        </Bedroom>
      </VFrame>
      {t < S(9) - 0.1 && <PhoneCard t={t} at={S(8) + 0.1} title="Trending #1" top={990} h={530}>
        <div style={{ height: 100, borderRadius: 24, background: "linear-gradient(#4A2A6E, #2A1846)", overflow: "hidden" }}>
          <svg viewBox="-200 -260 400 300" style={{ width: "100%", height: "100%" }}><Person x={0} y={40} look={ME} mood="determined" t={1} s={0.55} p={pose("holdUp")} hold={held} shadow={false} /></svg>
        </div>
        <div style={{ fontSize: 42, fontWeight: 900, color: "#0B0E1A", lineHeight: 1.1 }}>GHOST PICKED HER OVER $300,000</div>
        <div style={{ fontSize: 50, fontWeight: 900, color: "#D9434F" }}>{views.toLocaleString("en-US")} views</div>
      </PhoneCard>}
      {t >= S(9) && <Label t={t} at={S(9) + 0.3} y={1000} text="3 BRANDS · 1 VIDEO" bg="#8EE59B" />}
      <PlusMoney t={t} at={F(9, 0.55)} text="+$1,000,000" y={1430} />
    </AbsoluteFill>
  );
};

// 10-13: Monday, Jace's front door. You pay; Jace is stunned; Dad walks up with a folder: the twist
const Pay: React.FC<ShotProps> = ({ t, t1 }) => {
  const k = ease(t, S(12) + 0.3, S(12) + 2.0), dx = 300 + 370 * k;
  const cam = cuts(t, [
    [0, C(900, 600, 1.5), C(900, 590, 1.6)],
    [S(11) - 0.1, C(1060, 520, 2.1), C(1060, 510, 2.3)],
    [S(12) - 0.1, C(780, 600, 1.42), C(780, 590, 1.5)],
    [S(13) - 0.1, C(700, 520, 2.0), C(700, 510, 2.2)],
  ], t1);
  const dp = k > 0 && k < 1 ? pose(walk(t, 0.9), { turn: 0.4 }) : pose(t >= S(13) ? "holdUp" : "hold", { turn: 0.4 });
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} tint="#FFC27A" tintO={0.1}>
        <Mansion t={t} burned={0}>
          {t >= S(12) && <Person x={dx} y={985} look={DAD} mood={t >= S(13) ? "smug" : "deadpan"} t={t} p={dp} {...say(t, "DAD")} seed={12} hold={folder} />}
          <Person x={880} y={985} look={ME} mood={t >= S(13) ? "shocked" : "smug"} t={t} p={pose(t < S(11) ? "holdUp" : "stand", { turn: t >= S(12) ? -0.4 : 0.4 })} hold={t < S(11) ? phone : undefined} flip={t >= S(12)} seed={1} />
          <Person x={1080} y={985} look={JACE} mood={t >= S(11) ? "shocked" : "smug"} t={t} p={pose(t >= S(11) ? "shrug" : "hips", { turn: -0.4 })} flip {...say(t, "JACE")} seed={7} />
        </Mansion>
      </VFrame>
      {t < S(11) && <Label t={t} at={F(10, 0.45)} y={1250} text="SENT · $300,000" bg="#8EE59B" />}
      {t < S(11) && <BigWord t={t} at={F(10, 0.8)} text="PAID" c="#6BFFA6" top={430} size={190} />}
      {t >= S(12) && t < S(13) && <Label t={t} at={F(12, 0.5)} y={1250} text="HER DAD · A FOLDER" bg="#FFE14A" />}
      {t >= S(13) && <BigWord t={t} at={F(13, 0.4)} text="10%" c="#FFE14A" top={430} size={200} />}
      {t >= S(13) && <Label t={t} at={F(13, 0.7)} y={1250} text="YOUR NEW LAWYER" bg="#8EE59B" />}
    </AbsoluteFill>
  );
};

// 14-15: Zoe runs in and hugs you (Part 1's line), everyone together; THE END and the question
const End: React.FC<ShotProps> = ({ t, t1 }) => {
  const k = ease(t, S(14) - 0.3, S(14) + 0.9), zx = 1500 - 520 * k;
  const cam = cuts(t, [[0, C(940, 540, 1.75), C(940, 530, 1.9)], [S(15) - 0.1, C(900, 620, 1.42), C(900, 610, 1.5)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} tint="#FFC27A" tintO={0.1}>
        <Mansion t={t} burned={0}>
          <Person x={640} y={985} look={DAD} mood="happy" t={t} p={pose("hold", { turn: 0.4 })} seed={12} hold={folder} />
          <Person x={1220} y={985} look={JACE} mood="sad" t={t} p={pose("slump", { turn: -0.4 })} flip seed={7} s={0.95} />
          <Person x={860} y={985} look={ME} mood="love" t={t} p={pose(k >= 1 ? "hug" : "stand", { turn: 0.5 })} seed={1} />
          <Person x={zx} y={985} look={ZOE} mood="love" t={t} p={k < 1 ? pose(walk(t), { turn: -0.5 }) : pose("hug", { turn: -0.5 })} flip {...say(t, "ZOE")} seed={3} />
        </Mansion>
      </VFrame>
      {t < S(15) && <BigWord t={t} at={F(14, 0.55)} text="I'M MARRYING GHOST" c="#F7A8C8" top={430} size={100} />}
      {t >= S(15) && <BigWord t={t} at={S(15) + 0.2} text="THE END" c="#FFE14A" top={400} size={170} />}
      {t >= S(15) && <Label t={t} at={F(15, 0.62)} y={600} text="WOULD YOU TAKE THE $300,000?" bg="#FFFFFF" />}
      <Follow t={t} at={F(15, 0.8)} text="+ Follow for the next story" top={1430} />
    </AbsoluteFill>
  );
};

const shots: Record<string, React.FC<ShotProps>> = { unmask: Unmask, fallout: Fallout, viral: Viral, pay: Pay, end: End };
const Short: React.FC = () => (
  <VShell titles={{ viral: "NEXT MORNING", pay: "MONDAY" }} timeline={TL} name="ghost12" shots={shots} colors={{ ZOE: "#F7A8C8", YOU: "#7FE3DD", DAD: "#FFE14A", JACE: "#FF8A8A", DEV: "#8EE59B" }} bg="#2A1846"
    hud={(t) => { if (t >= S(15)) return <TopCounter t={t} label="GHOST · SUBSCRIBERS" value={8000000} moving={false} unit="" />; const v = Math.round(debt(t)); return <TopCounter t={t} label="GHOST · DEBT" value={v} unit={v ? "-$" : "$"} moving={moving(t)} c={v ? "#FF6B6B" : "#6BFFA6"} />; }} />
);
return Short;
};
export const Short = make(timeline as Timeline, lips);
export const DURATION = (timeline as Timeline).duration;
