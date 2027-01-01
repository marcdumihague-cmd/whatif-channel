// GHOST Part 6 (1080x1920): vote A won (pay it all, start from $0; 37 to 22). Back on the premise: a secret the viewer
// knows and Zoe doesn't (GHOST is broke). Beat map: $2M paid, bank to $0 (0) -> IRS: "kids pay taxes too" (1) -> recap (2)
// -> nobody knows, not even Zoe; her birthday; "Obviously."; $12, brands cancelled (3-6) -> Jace went through your trash:
// $1M for the channel, or Zoe finds out (7-9) -> Zoe booked an $800 table (10) -> A/B vote, both lead on.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/ghost6/timeline.json";
import lips from "../../public/ghost6/lips.json";
import timelineYT from "../../public/ghost6yt/timeline.json";
import lipsYT from "../../public/ghost6yt/lips.json";
import { ease } from "../ll/kit";
import { Person, pose, font } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell, LongCtx } from "../v2/vertical";
import { PlusMoney, TopCounter, BigWord, HookCard, Follow, PhoneCard, Label, Vote } from "../v2/shortkit";
import { Hallway } from "../tw/sets";
import { Mansion } from "../fx/sets";
import { ME, ZOE, JACE } from "../gh/Short";
import { Court, IRS } from "../g5/Short";

// a trash bin with a torn letter on the lid (subject plane)
const Bin: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g>
    <rect x={x - 60} y={y - 150} width={120} height={150} rx={10} fill="#3E5A3A" stroke="#1E2A1C" strokeWidth={6} />
    <rect x={x - 70} y={y - 168} width={140} height={26} rx={8} fill="#4E6E48" stroke="#1E2A1C" strokeWidth={6} />
    {[-30, 0, 30].map((d) => <line key={d} x1={x + d} y1={y - 130} x2={x + d} y2={y - 20} stroke="#2E442C" strokeWidth={6} />)}
  </g>
);

// yt = the YouTube cut (no comment vote); hook = the frame-1 card (the trials test it); alt = the follower cut's end card
const make = (TL: Timeline, lp: Parameters<typeof lines>[1], yt: boolean, hook: [string, string] = ["I PAID $2,000,000", "IN TAXES"], alt = false) => {
const { S, F, say } = lines(TL, lp);
// GHOST's bank: $2,031,550 drains to $0 during line 0, then $12 from line 6
const bank = (t: number) => t < S(6) ? Math.round(2031550 * (1 - ease(t, S(0) + 0.4, S(0) + 2.6))) : 12;
const Part: React.FC<{ t: number }> = ({ t }) => React.useContext(LongCtx).on || t > S(1) - 0.1 ? null : (
  <div style={{ position: "absolute", top: 300, left: 50, zIndex: 2, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 6</div>
);

// 0-2: the court, the day after: you pay, the bank drains to $0; the IRS man; recap
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const irs = t >= S(1) - 0.05 && t < S(2) - 0.05;
  const cam = cuts(t, [[0, C(990, 600, 1.8), C(990, 590, 1.95)], [S(1) - 0.1, C(1120, 470, 2.8), C(1120, 460, 3.0)], [S(2) - 0.1, C(980, 600, 1.7), C(980, 590, 1.85)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} tint="#3A4A7A" tintO={0.1}>
        <Court t={t} shown={0}>
          <Person x={860} y={985} look={ME} mood={t < S(0) + 2.4 ? "worried" : "shocked"} t={t} p={pose(t < S(1) ? "hold" : "stand", { turn: 0.4 })} seed={1} sweat />
          <Person x={1120} y={985} look={IRS} mood="deadpan" t={t} p={pose(irs ? "point" : t < S(1) ? "hold" : "stand", { turn: -0.4 })} flip {...say(t, "IRS")} seed={22} />
        </Court>
      </VFrame>
      <HookCard t={t} l1={hook[0]} l2={hook[1]} c="#FF8A8A" until={S(1) - 0.1} top={390} />
      <Part t={t} />
      {t < S(1) - 0.1 && <BigWord t={t} at={S(0) + 2.6} text="$0" c="#FF6B6B" top={1120} size={260} />}
      {irs && <Label t={t} at={S(1) + 0.2} y={1250} text="IRS · TAX AGENT" bg="#F4F6FA" />}
      {t >= S(2) && <BigWord t={t} at={S(2) + 0.2} text={yt ? "YOU PAID IT ALL" : "YOU VOTED A"} c="#FFE14A" top={420} size={yt ? 110 : 120} />}
      {t >= S(2) && <Label t={t} at={F(2, 0.55)} y={1250} text="5M SUBSCRIBERS · $0" bg="#FF8A8A" />}
    </AbsoluteFill>
  );
};

// 3-6: school hallway. Zoe has no idea; her birthday; "Obviously."; you have $12 and every brand cancelled
const Secret: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(960, 600, 1.7), C(960, 590, 1.85)], [S(4) - 0.1, C(1080, 500, 2.7), C(1080, 490, 2.95)], [S(5) - 0.1, C(860, 500, 2.8), C(860, 490, 3.0)], [S(6) - 0.1, C(900, 560, 2.2), C(900, 550, 2.4)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Hallway t={t}>
          <Person x={1080} y={985} look={ZOE} mood={t < S(5) ? "love" : "happy"} t={t} p={pose(t >= S(4) && t < S(5) ? "cheer" : "hips", { turn: -0.5 })} flip {...say(t, "ZOE")} seed={3} />
          <Person x={860} y={985} look={ME} mood={t < S(5) ? "neutral" : t < S(6) ? "smug" : "worried"} t={t} p={pose(t >= S(5) && t < S(6) ? "point" : "stand", { turn: 0.5 })} {...say(t, "YOU")} seed={1} sweat={t >= S(6)} />
        </Hallway>
      </VFrame>
      {t < S(4) && <Label t={t} at={S(3) + 0.3} y={1250} text="ZOE · NO IDEA YOU'RE BROKE" bg="#F7A8C8" />}
      {t >= S(4) && t < S(5) && <BigWord t={t} at={F(4, 0.3)} text="FRIDAY · HER BIRTHDAY" c="#F7A8C8" top={420} size={100} />}
      {t >= S(6) && <PhoneCard t={t} at={S(6) + 0.3} title="Email · Brand partnerships" top={440} glow="#FF8A8A">
        {[40000, 25000, 18000, 12000, 9000].map((v, i) => t < S(6) + 0.5 + i * 0.45 ? null : <div key={v} style={{ fontSize: 58, fontWeight: 900, color: "#C8343F", marginTop: 14, textDecoration: "line-through" }}>❌ ${v.toLocaleString("en-US")} deal</div>)}
        <div style={{ fontSize: 40, fontWeight: 800, color: "#6B7390", marginTop: 18 }}>All cancelled · tax scandal</div>
      </PhoneCard>}
    </AbsoluteFill>
  );
};

// 7-9: night, next door. Jace went through your trash: the IRS letter; $1M for GHOST, or Zoe finds out
const Jace: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1000, 640, 1.4), C(1000, 630, 1.5)], [S(8) - 0.1, C(1080, 500, 2.7), C(1080, 490, 3.0)], [S(9) - 0.1, C(820, 520, 2.6), C(820, 510, 2.9)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="brightness(0.8) saturate(0.9)" tint="#2A3A7A" tintO={0.22}>
        <Mansion t={t} burned={0}>
          <Bin x={950} y={1000} />
          <Person x={1080} y={985} look={JACE} mood="smug" t={t} p={pose(t < S(9) ? "holdUp" : "hips", { turn: -0.5 })} flip {...say(t, "JACE")} seed={9} />
          <Person x={820} y={985} look={ME} mood={t < S(8) ? "neutral" : "shocked"} t={t} p={pose("stand", { turn: 0.5 })} seed={1} sweat={t >= S(8)} />
        </Mansion>
      </VFrame>
      {t < S(8) && <Label t={t} at={S(7) + 0.4} y={1250} text="JACE · STILL NEXT DOOR" bg="#FF8A8A" />}
      {t >= S(8) && t < S(9) && <div style={{ position: "absolute", top: 400, left: 170, right: 170, padding: "24px 30px", background: "#FBFAF5", border: "5px solid #0B0E1A", borderRadius: 10, fontFamily: font, transform: `rotate(-3deg) scale(${Math.min(1, ease(t, S(8), S(8) + 0.3))})` }}>
        <div style={{ fontSize: 30, fontWeight: 900, color: "#0B0E1A", letterSpacing: 2 }}>INTERNAL REVENUE SERVICE</div>
        <div style={{ fontSize: 34, fontWeight: 700, color: "#6B7390", marginTop: 10 }}>Payment received · balance left:</div>
        <div style={{ fontSize: 96, fontWeight: 900, color: "#C8343F" }}>$0</div>
      </div>}
      {t >= S(8) && t < S(9) && <PlusMoney t={t} at={F(8, 0.55)} text="$1,000,000" y={1150} />}
      {t >= S(9) && <BigWord t={t} at={F(9, 0.45)} text="BEFORE HER BIRTHDAY" c="#F7A8C8" top={420} size={100} />}
    </AbsoluteFill>
  );
};

// 10: Zoe's text: she booked an $800 table
const Twist: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(820, 560, 2.4), C(820, 550, 2.7)]], t1)} filter="brightness(0.8) saturate(0.9)" tint="#2A3A7A" tintO={0.22}>
      <Mansion t={t} burned={0}>
        <Person x={820} y={985} look={ME} mood="shocked" t={t} p={pose("holdUp", { turn: 0.3 })} seed={1} sweat />
      </Mansion>
    </VFrame>
    <PhoneCard t={t} at={S(10) - 0.05} title="Zoe 💕 · now" top={440} glow="#F7A8C8">
      <div style={{ fontSize: 60, fontWeight: 900, color: "#0B0E1A", marginTop: 18, lineHeight: 1.1 }}>Booked us a table!! 😍</div>
      <div style={{ fontSize: 44, fontWeight: 800, color: "#6B7390", marginTop: 16 }}>Friday · 8 PM · for 2</div>
      <div style={{ fontSize: 150, fontWeight: 900, color: "#C8343F", marginTop: 10 }}>$800</div>
      <div style={{ fontSize: 40, fontWeight: 800, color: "#6B7390" }}>you have $12</div>
    </PhoneCard>
  </AbsoluteFill>
);

// 11: the vote
const End: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(940, 520, 2.6), C(940, 510, 2.9)]], t1)} filter="brightness(0.8) saturate(0.9)" tint="#2A3A7A" tintO={0.22}>
      <Mansion t={t} burned={0}>
        <Person x={840} y={985} look={ME} mood="worried" t={t} p={pose("think", { turn: 0.3 })} seed={1} sweat />
        <Person x={1080} y={985} look={JACE} mood="smug" t={t} p={pose("hips", { turn: -0.4 })} flip seed={9} />
      </Mansion>
    </VFrame>
    <Vote t={t} at={S(11) + 0.2} a={alt ? ["SELL GHOST", "Jace becomes GHOST"] : ["SELL GHOST", "$1M from Jace"]} b={alt ? ["TELL THE TRUTH", "live, Zoe sees it"] : ["TELL THE TRUTH", "on camera, tonight"]} top={360} />
    <Follow t={t} at={F(11, 0.55)} text={yt ? "Subscribe for Part 7" : alt ? "+ Follow · Part 7 tomorrow" : "+ Follow for Part 7"} top={690} />
  </AbsoluteFill>
);

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, recap: Hook, secret: Secret, jace: Jace, twist: Twist, end: End };
const Short: React.FC = () => (
  <VShell titles={{ secret: "SCHOOL", jace: "THAT NIGHT", twist: "THEN" }} timeline={TL} name={yt ? "ghost6yt" : "ghost6"} shots={shots} colors={{ ZOE: "#F7A8C8", YOU: "#7FE3DD", JACE: "#FF8A8A", IRS: "#E9D9A8" }} bg="#1E2A4A"
    hud={(t) => <TopCounter t={t} label="GHOST · BANK" value={bank(t)} moving={t < S(1)} c="#FF8A8A" />} />
);
return Short;
};
export const Short = make(timeline as Timeline, lips, false);
export const ShortTrial = make(timeline as Timeline, lips, false, ["I WENT FROM", "$2,000,000 TO $0"]);
export const ShortFollow = make(timeline as Timeline, lips, false, ["I PAID $2M IN TAXES", "NOW I HAVE $12"], true);
export const DURATION = (timeline as Timeline).duration;
export const ShortYT = make(timelineYT as Timeline, lipsYT, true);
export const DURATION_YT = (timelineYT as Timeline).duration;
