// GHOST Part 3 (1080x1920): vote B won (buy Mom a new house, somewhere else). Beat map: Mom: "where does a 16-year-old
// get $250,000?!" (0) -> you're GHOST (1) -> recap + vote (2-3) -> YouTube Studio $41,380, Mom quits both jobs (4-6) ->
// 3 AM truck, the pool house, Mom cries (7-9) -> new school, a kid says the face reveal is fake (10-12) -> Zoe
// transferred (13-14) -> a truck next door: "Hey, neighbor." Jace (15-17) -> A/B vote, both lead to more parts.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/ghost3/timeline.json";
import lips from "../../public/ghost3/lips.json";
import timelineYT from "../../public/ghost3yt/timeline.json";
import lipsYT from "../../public/ghost3yt/lips.json";
import { ease } from "../ll/kit";
import { Person, pose, walk, MOM, extra, font } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell, LongCtx } from "../v2/vertical";
import { PlusMoney, TopCounter, BigWord, HookCard, Follow, PhoneCard, Label, Vote } from "../v2/shortkit";
import { Cafeteria, LunchTable, Bedroom, Hallway, Kitchen, Street } from "../tw/sets";
import { Mansion } from "../fx/sets";
import { ME, ZOE, JACE } from "../gh/Short";
import { Lawn } from "../g2/Short";

const KID = { ...extra(14), top: "#1B1E2B" };
// a moving truck (subject plane); x = its centre
const Truck: React.FC<{ x: number; y: number; label?: string }> = ({ x, y, label = "MOVING" }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-330} y={-330} width={460} height={300} rx={14} fill="#F4F6FA" stroke="#0B0E1A" strokeWidth={6} />
    <text x={-100} y={-160} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={60} fill="#D9434F">{label}</text>
    <path d="M 130 -230 L 250 -230 L 320 -140 L 320 -30 L 130 -30 Z" fill="#E8935A" stroke="#0B0E1A" strokeWidth={6} />
    <rect x={160} y={-210} width={80} height={60} fill="#BFE4F7" />
    {[-230, 0, 240].map((cx) => <circle key={cx} cx={cx} cy={-20} r={42} fill="#1B1E2B" stroke="#0B0E1A" strokeWidth={6} />)}
  </g>
);

// yt = the YouTube cut (no comment vote); hook = the frame-1 card (the trial reels test it)
const make = (TL: Timeline, lp: Parameters<typeof lines>[1], yt: boolean, hook: [string, string] = ["I BOUGHT MOM", "A $250K HOUSE"]) => {
const { S, F, say } = lines(TL, lp);
const subs = (t: number) => Math.round(5050000 + t * 420);
const Part: React.FC<{ t: number }> = ({ t }) => React.useContext(LongCtx).on || t > S(1) ? null : (
  <div style={{ position: "absolute", top: 300, left: 50, zIndex: 2, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 3</div>
);

// 0-1: the old kitchen at night. Mom has seen the bank app; then the truth
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1060, 560, 2.2), C(1060, 550, 2.4)], [S(1) - 0.1, C(820, 540, 2.6), C(820, 530, 2.9)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} tint="#5A6BFF" tintO={0.1}>
        <Kitchen t={t} night>
          <Person x={1060} y={985} look={MOM} mood={t < S(1) ? "angry" : "shocked"} t={t} p={pose("phone", { turn: -0.4 })} flip {...say(t, "MOM")} seed={6} />
          <Person x={820} y={985} look={ME} mood={t < S(1) ? "nervous" : "smug"} t={t} p={pose(t < S(1) ? "shrug" : "hips", { turn: 0.4 })} seed={1} sweat={t < S(1)} />
        </Kitchen>
      </VFrame>
      <HookCard t={t} l1={hook[0]} l2={hook[1]} c="#6BFFA6" until={S(1) - 0.1} top={390} />
      <Part t={t} />
      <Label t={t} at={S(1) + 0.3} y={1250} text="YOU = GHOST" bg="#7FE3DD" />
    </AbsoluteFill>
  );
};

// 2-3: the catch-up: 200 fans on the lawn, then the vote
const Recap: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(3) - 0.05) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(960, 600, 1.5), C(960, 590, 1.65)]], t1)} tint="#5A6BFF" tintO={0.12}>
        <Lawn t={t} door={0}>
          {[640, 760, 1180, 1290, 1390].map((x, i) => <Person key={x} x={x} y={1060} look={extra(10 + i)} mood="laugh" t={t} p={pose(i % 2 ? "cheer" : "phone", { turn: x < 960 ? 0.5 : -0.5 })} flip={x > 960} seed={50 + i} s={1.05} />)}
        </Lawn>
      </VFrame>
      <Label t={t} at={S(2) + 0.2} y={1250} text="LAST TIME" bg="#FFE14A" />
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(900, 640, 1.6), C(900, 640, 1.8)]], t1)} tint="#3A5FC8" tintO={0.18}>
        <Bedroom t={t} clock="12:40" day="WED" night>
          <Person x={900} y={985} look={ME} mood="determined" t={t} p={pose("phone", { turn: 0.3 })} lookY={0.4} seed={1} />
        </Bedroom>
      </VFrame>
      <BigWord t={t} at={S(3) + 0.2} text={yt ? "NEW HOUSE" : "YOU VOTED B"} c="#FFE14A" top={420} size={120} />
    </AbsoluteFill>
  );
};

// 4-6: the kitchen. YouTube Studio on your phone, Mom's two jobs, she quits both
const Money: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(940, 600, 1.7), C(940, 590, 1.85)], [S(5) - 0.1, C(1060, 540, 2.6), C(1060, 530, 2.9)], [S(6) - 0.1, C(960, 600, 1.6)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} tint="#FFC27A" tintO={0.08}>
        <Kitchen t={t} night>
          <Person x={1060} y={985} look={MOM} mood={t < S(5) ? "worried" : t < S(6) ? "shocked" : "laugh"} t={t} p={pose(t < S(6) ? "think" : "cheer", { turn: -0.4 })} flip {...say(t, "MOM")} seed={6} />
          <Person x={820} y={985} look={ME} mood="smug" t={t} p={pose(t < S(5) ? "holdUp" : "hips", { turn: 0.4 })} {...say(t, "YOU")} seed={1} />
        </Kitchen>
      </VFrame>
      {t < S(5) - 0.1 && <PhoneCard t={t} at={S(4) + 0.1} title="YouTube Studio · GHOST" top={480}>
        <div style={{ fontSize: 36, fontWeight: 800, color: "#6B7390", marginTop: 20 }}>Estimated revenue · this month</div>
        <div style={{ fontSize: 110, fontWeight: 900, color: "#1F9A4A" }}>$41,380</div>
      </PhoneCard>}
      {t >= S(5) && t < S(6) - 0.1 && <Label t={t} at={S(5) + 0.4} y={1250} text="MOM: 2 JOBS · $3,000" bg="#F4F6FA" />}
      {t >= S(6) && <BigWord t={t} at={S(6) + 0.3} text="SHE QUIT BOTH" c="#6BFFA6" top={420} size={120} />}
    </AbsoluteFill>
  );
};

// 7-9: 3 AM, the truck on the empty street; the new house with a pool; Mom cries
const Move: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(8) - 0.05) {
    const x = 1500 - ease(t, S(7), S(8)) * 900;
    return (
      <AbsoluteFill>
        <VFrame t={t} cam={cuts(t, [[0, C(960, 640, 1.4), C(960, 630, 1.55)]], t1)} tint="#2A3570" tintO={0.3}>
          <Street t={t} light="green" dusk><Truck x={x} y={1000} /></Street>
        </VFrame>
        <Label t={t} at={S(7) + 0.3} y={1250} text="3 AM · 300 MILES AWAY" bg="#FFE14A" />
      </AbsoluteFill>
    );
  }
  const cam = cuts(t, [[0, C(960, 640, 1.2), C(960, 620, 1.35)], [S(9) - 0.1, C(900, 560, 2.4), C(900, 550, 2.6)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.15)">
        <Mansion t={t} burned={0}>
          <rect x={1040} y={890} width={420} height={120} rx={60} fill="#4FC3F7" stroke="#FFFFFF" strokeWidth={10} />
          <Person x={980} y={985} look={MOM} mood={t < S(9) ? "shocked" : "cry"} t={t} p={pose(t < S(9) ? "holdBoth" : "hug", { turn: -0.4 })} flip {...say(t, "MOM")} seed={6} />
          <Person x={820} y={985} look={ME} mood="happy" t={t} p={pose("hips", { turn: 0.4 })} seed={1} />
        </Mansion>
      </VFrame>
      <PlusMoney t={t} at={S(8) + 0.3} text="PAID IN CASH" y={760} />
      <Label t={t} at={S(8) + 0.2} until={S(9) - 0.1} y={1250} text="YOUR NEW HOUSE" bg="#6BFFA6" />
    </AbsoluteFill>
  );
};

// 10-12: the new school. Nobody knows you; a kid in GHOST merch says the face reveal is fake
const School: React.FC<ShotProps> = ({ t, t1 }) => {
  const w = ease(t, S(10), S(10) + 1.5);
  const cam = cuts(t, [[0, C(960, 600, 1.5), C(960, 590, 1.6)], [S(11) - 0.1, C(1080, 520, 2.6), C(1080, 510, 2.9)], [S(12) - 0.1, C(800, 520, 2.8), C(800, 510, 3.1)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Hallway t={t}>
          {[0, 1].map((i) => <Person key={i} x={1300 + i * 130} y={985} look={extra(18 + i)} mood="neutral" t={t} p={pose("phone", { turn: -0.5 })} flip seed={70 + i} s={0.95} />)}
          <Person x={1080} y={985} look={KID} mood="smug" t={t} p={pose("point", { turn: -0.5 })} flip {...say(t, "KID")} seed={8} />
          <Person x={560 + w * 240} y={985} look={ME} mood={t < S(12) ? "neutral" : "smug"} t={t} p={w > 0 && w < 1 ? pose(walk(t), { turn: 0.5 }) : pose("hips", { turn: 0.5 })} {...say(t, "YOU")} seed={1} />
        </Hallway>
      </VFrame>
      <Label t={t} at={S(10) + 0.3} until={S(11) - 0.1} y={1250} text="WESTBROOK HIGH · DAY 1" bg="#F4F6FA" />
      {t >= S(11) && t < S(12) && <Label t={t} at={S(11) + 0.2} y={1250} text="GHOST FAN" bg="#FF8A8A" />}
    </AbsoluteFill>
  );
};

// 13-17: lunch, Zoe sits down (she transferred); evening, a second truck next door: Jace
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(15) - 0.05) {
    const w = ease(t, S(13), S(13) + 1.4);
    const cam = cuts(t, [[0, C(960, 620, 1.5), C(960, 610, 1.6)], [S(14) - 0.1, C(980, 520, 2.6), C(980, 510, 2.9)]], t1);
    return (
      <AbsoluteFill>
        <VFrame t={t} cam={cam} filter="saturate(1.1)" tint="#FFC27A" tintO={0.1}>
          <Cafeteria t={t}>
            <LunchTable x={960} y={985} />
            <Person x={1500 - w * 420} y={985} look={ZOE} mood="love" t={t} p={w > 0 && w < 1 ? pose(walk(t), { turn: -0.5 }) : pose("hips", { turn: -0.4 })} flip {...say(t, "ZOE")} seed={3} />
            <Person x={860} y={985} look={ME} mood={t < S(14) ? "neutral" : "shocked"} t={t} p={pose("sit", { turn: 0.4 })} seed={1} />
          </Cafeteria>
        </VFrame>
        {t >= S(14) && <BigWord t={t} at={F(14, 0.6)} text="SHE TRANSFERRED" c="#F7A8C8" top={420} size={110} />}
      </AbsoluteFill>
    );
  }
  const cam = cuts(t, [[0, C(960, 640, 1.3), C(960, 630, 1.4)], [S(16) - 0.1, C(1000, 520, 2.8), C(1000, 510, 3.1)], [S(17) - 0.1, C(1000, 600, 1.5)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} tint="#FF9A5A" tintO={0.16}>
        <Mansion t={t} burned={0}>
          <Truck x={1180} y={1000} />
          <Person x={1000} y={985} look={JACE} mood="smug" t={t} p={pose(t < S(16) ? "stand" : "point", { turn: -0.5 })} flip {...say(t, "JACE")} seed={9} />
          <Person x={720} y={985} look={ME} mood={t < S(16) ? "neutral" : "shocked"} t={t} p={pose("stand", { turn: 0.5 })} seed={1} sweat={t >= S(16)} />
        </Mansion>
      </VFrame>
      {t >= S(17) && <Label t={t} at={S(17) + 0.2} y={1250} text="JACE · NEXT DOOR" bg="#FF8A8A" />}
      {t >= S(16) && t < S(17) && <BigWord t={t} at={F(16, 0.5)} text="HEY, NEIGHBOR" c="#FF8A8A" top={420} size={120} />}
    </AbsoluteFill>
  );
};

// 18: the vote, over you between Zoe and Jace's house
const End: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(900, 520, 2.6), C(900, 510, 2.9)]], t1)} tint="#FF9A5A" tintO={0.16}>
      <Mansion t={t} burned={0}>
        <Person x={1060} y={985} look={ZOE} mood="love" t={t} p={pose("hips", { turn: -0.4 })} flip seed={3} />
        <Person x={880} y={1000} look={ME} mood="worried" t={t} p={pose("think", { turn: 0.3 })} seed={1} sweat />
      </Mansion>
    </VFrame>
    <Vote t={t} at={S(18) + 0.2} a={["ZOE STAYS OVER", "Jace is watching"]} b={["PAY JACE $100K", "to move away"]} top={360} />
    <Follow t={t} at={F(18, 0.55)} text={yt ? "Subscribe for Part 4" : "+ Follow for Part 4"} top={690} />
  </AbsoluteFill>
);

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, recap: Recap, money: Money, move: Move, school: School, twist: Twist, end: End };
const Short: React.FC = () => (
  <VShell titles={{ recap: "PREVIOUSLY", move: "3 AM", school: "MONDAY", twist: "LUNCH" }} timeline={TL} name={yt ? "ghost3yt" : "ghost3"} shots={shots} colors={{ ZOE: "#F7A8C8", YOU: "#7FE3DD", JACE: "#FF8A8A", MOM: "#FF9DB0", KID: "#FFE14A" }} bg="#1E2A4A"
    hud={(t) => <TopCounter t={t} label="GHOST · SUBSCRIBERS" value={subs(t)} moving unit="" />} />
);
return Short;
};
export const Short = make(timeline as Timeline, lips, false);
export const ShortTrial = make(timeline as Timeline, lips, false, ["MY BULLY MOVED", "IN NEXT DOOR"]);
export const DURATION = (timeline as Timeline).duration;
export const ShortYT = make(timelineYT as Timeline, lipsYT, true);
export const DURATION_YT = (timelineYT as Timeline).duration;
