// GHOST Part 4 (1080x1920): vote A won (Zoe stays over, Jace watching; 99 to 14). Beat map: Zoe in your filming room
// reaches for the mask (0-1) -> recap (2) -> horror movie, she grabs your arm, Jace films from next door (3-5) -> 2 AM post
// "GHOST's secret girlfriend", 9M views (6-7) -> Mom in the kitchen, a $500,000 brand deal for you + Zoe (8-11) -> a black
// car: Zoe's dad, a lawyer, "Post my daughter and I take everything", Jace laughs (12-15) -> A/B vote, both lead on.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/ghost4/timeline.json";
import lips from "../../public/ghost4/lips.json";
import timelineYT from "../../public/ghost4yt/timeline.json";
import lipsYT from "../../public/ghost4yt/lips.json";
import { ease } from "../ll/kit";
import { Person, pose, walk, MOM, HOST, font, Look } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell, LongCtx } from "../v2/vertical";
import { PlusMoney, TopCounter, BigWord, HookCard, Follow, PhoneCard, Label, Vote } from "../v2/shortkit";
import { Bedroom, Kitchen, Street, Car } from "../tw/sets";
import { Mansion } from "../fx/sets";
import { ME, ZOE, JACE, Mask, MaskHeld } from "../gh/Short";

const DAD: Look = { ...HOST, skin: "#F2C4A4", hair: "#B8A06A", glasses: true, iris: "#4F86C6" };
// GHOST's filming corner: a ring light on a stand and the mask on the desk (subject plane)
const Studio: React.FC<{ mask: boolean }> = ({ mask }) => (
  <g>
    <line x1={1340} y1={985} x2={1340} y2={560} stroke="#2A2E3D" strokeWidth={10} />
    <circle cx={1340} cy={500} r={90} fill="none" stroke="#FFF6D8" strokeWidth={26} />
    <circle cx={1340} cy={500} r={90} fill="none" stroke="#0B0E1A" strokeWidth={4} opacity={0.4} />
    <rect x={1150} y={800} width={260} height={24} fill="#7A5A3A" stroke="#0B0E1A" strokeWidth={5} />
    {mask && <g transform="translate(1250 760) scale(0.5)"><Mask /></g>}
  </g>
);
const Rec: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: "absolute", top: 300, right: 60, padding: "8px 22px", borderRadius: 14, background: "rgba(11,14,26,0.85)", fontFamily: font, fontWeight: 900, fontSize: 48, color: "#FF5A5A", opacity: Math.sin(t * 6) > -0.3 ? 1 : 0.3 }}>● REC</div>
);

// yt = the YouTube cut (no comment vote); hook = the frame-1 card (the trial reels test it)
const make = (TL: Timeline, lp: Parameters<typeof lines>[1], yt: boolean, hook: [string, string] = ["9 MILLION SAW MY", "CRUSH IN MY ROOM"]) => {
const { S, E, F, say } = lines(TL, lp);
const subs = (t: number) => Math.round(5080000 + t * 900 + (t > S(7) ? 300000 : 0));
const Part: React.FC<{ t: number }> = ({ t }) => React.useContext(LongCtx).on || t > S(1) ? null : (
  <div style={{ position: "absolute", top: 300, left: 50, zIndex: 2, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 4</div>
);

// 0-1: your room at night. Zoe walks to the ring light and reaches for the mask; you lunge
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const grab = t > S(1);
  const cam = cuts(t, [[0, C(1100, 560, 2.0), C(1120, 550, 2.2)], [S(1) - 0.1, C(900, 540, 2.6), C(900, 530, 2.9)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} tint="#3A5FC8" tintO={0.16}>
        <Bedroom t={t} clock="11:48" day="SAT" night>
          <Studio mask={!grab} />
          <Person x={1180} y={985} look={ZOE} mood={grab ? "laugh" : "happy"} t={t} p={pose(grab ? "holdUp" : "point", { turn: -0.4 })} flip {...say(t, "ZOE")} seed={3} hold={grab ? <MaskHeld /> : undefined} />
          <Person x={880} y={985} look={ME} mood={grab ? "shocked" : "nervous"} t={t} p={pose(grab ? "reach" : "stand", { turn: 0.4 })} {...say(t, "YOU")} seed={1} sweat />
        </Bedroom>
      </VFrame>
      <HookCard t={t} l1={hook[0]} l2={hook[1]} c="#6BFFA6" until={S(1) - 0.1} top={390} />
      <Part t={t} />
      {grab && <Label t={t} at={S(1) + 0.2} y={1250} text="THE GHOST MASK" bg="#FF8A8A" />}
    </AbsoluteFill>
  );
};

// 2: the vote
const Recap: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(1000, 600, 1.6), C(1000, 590, 1.75)]], t1)} tint="#3A5FC8" tintO={0.16}>
      <Bedroom t={t} clock="11:52" day="SAT" night>
        <Studio mask={false} />
        <Person x={1120} y={985} look={ZOE} mood="love" t={t} p={pose("holdUp", { turn: -0.4 })} flip seed={3} hold={<MaskHeld />} />
        <Person x={860} y={985} look={ME} mood="nervous" t={t} p={pose("shrug", { turn: 0.4 })} seed={1} />
      </Bedroom>
    </VFrame>
    <BigWord t={t} at={S(2) + 0.2} text={yt ? "SHE STAYS OVER" : "YOU VOTED A"} c="#FFE14A" top={420} size={120} />
  </AbsoluteFill>
);

// 3-5: the movie in the TV glow, she grabs your arm; then next door, Jace films through the window
const Movie: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(5) - 0.05) {
    const glow = 0.18 + 0.1 * Math.sin(t * 9) * Math.sin(t * 3.3);
    const cam = cuts(t, [[0, C(960, 640, 1.6), C(960, 630, 1.7)], [S(4) - 0.1, C(1000, 560, 2.5), C(1000, 550, 2.8)]], t1);
    return (
      <AbsoluteFill>
        <VFrame t={t} cam={cam} tint="#4A7BFF" tintO={glow}>
          <Bedroom t={t} clock="12:07" day="SUN" night>
            <Person x={1060} y={1000} look={ZOE} mood={t < S(4) ? "worried" : "love"} t={t} p={pose(t < S(4) ? "sit" : "hug", { turn: -0.4 })} flip {...say(t, "ZOE")} seed={3} />
            <Person x={900} y={1000} look={ME} mood={t < S(4) ? "neutral" : "love"} t={t} p={pose("sit", { turn: 0.4 })} seed={1} />
          </Bedroom>
        </VFrame>
        <Label t={t} at={S(3) + 0.3} until={S(4) - 0.1} y={1250} text="HORROR MOVIE · MIDNIGHT" bg="#F4F6FA" />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(1000, 560, 2.3), C(1000, 550, 2.6)]], t1)} tint="#1A2050" tintO={0.42}>
        <Mansion t={t} burned={0}>
          <Person x={1000} y={985} look={JACE} mood="smug" t={t} p={pose("phone", { turn: -0.5 })} flip lookY={0.3} seed={9} />
        </Mansion>
      </VFrame>
      <Rec t={t} />
      <Label t={t} at={S(5) + 0.2} y={1250} text="JACE · NEXT DOOR" bg="#FF8A8A" />
    </AbsoluteFill>
  );
};

// 6-7: 2 AM, the post goes up; views climb to 9 million
const Post: React.FC<ShotProps> = ({ t, t1 }) => {
  const v = Math.round(9000000 * ease(t, S(7), E(7)));
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(1000, 560, 2.3), C(1000, 545, 2.6)]], t1)} tint="#1A2050" tintO={0.42}>
        <Mansion t={t} burned={0}>
          <Person x={1000} y={985} look={JACE} mood="laugh" t={t} p={pose("phone", { turn: -0.5 })} flip lookY={0.3} seed={9} />
        </Mansion>
      </VFrame>
      <PhoneCard t={t} at={S(6) + 0.2} title="@jace · 2:04 AM" top={440} glow="#FF8A8A">
        <div style={{ fontSize: 52, fontWeight: 900, color: "#0B0E1A", marginTop: 16, lineHeight: 1.1 }}>GHOST'S SECRET GIRLFRIEND 👀</div>
        <div style={{ fontSize: 40, fontWeight: 800, color: "#6B7390", marginTop: 18 }}>{t > S(7) ? `${v.toLocaleString("en-US")} views` : "just now"}</div>
      </PhoneCard>
    </AbsoluteFill>
  );
};

// 8-11: the kitchen, Saturday morning. Mom; then the brand deal; Zoe's in
const Morning: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(880, 560, 2.2), C(880, 550, 2.4)], [S(9) - 0.1, C(940, 600, 1.7), C(940, 590, 1.85)], [S(11) - 0.1, C(1100, 540, 2.6), C(1100, 530, 2.9)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)">
        <Kitchen t={t}>
          <Person x={760} y={985} look={MOM} mood={t < S(9) ? "angry" : "shocked"} t={t} p={pose(t < S(9) ? "hips" : "think", { turn: 0.4 })} {...say(t, "MOM")} seed={6} />
          <Person x={940} y={985} look={ME} mood={t < S(10) ? "nervous" : "shocked"} t={t} p={pose(t < S(9) ? "shrug" : "phone", { turn: 0.3 })} lookY={0.3} seed={1} />
          <Person x={1110} y={985} look={ZOE} mood={t < S(11) ? "happy" : "laugh"} t={t} p={pose(t < S(11) ? "hold" : "cheer", { turn: -0.4 })} flip {...say(t, "ZOE")} seed={3} />
        </Kitchen>
      </VFrame>
      {t < S(9) && <Label t={t} at={S(8) + 0.4} y={1250} text="9,000,000 VIEWS" bg="#FFE14A" />}
      {t >= S(9) && t < S(11) - 0.1 && <PhoneCard t={t} at={S(9) + 0.3} title="Email · Brand partnerships" top={440}>
        <div style={{ fontSize: 40, fontWeight: 800, color: "#6B7390", marginTop: 14 }}>1 video · GHOST + Zoe</div>
        <div style={{ fontSize: 110, fontWeight: 900, color: "#1F9A4A" }}>$500,000</div>
      </PhoneCard>}
      <PlusMoney t={t} at={S(10) + 0.4} text="+$500,000" y={1400} />
    </AbsoluteFill>
  );
};

// 12-15: a black car pulls up; Zoe's dad, a lawyer; close-up threat; Jace laughing next door
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(15) - 0.05) {
    const cx = 1700 - ease(t, S(12), S(12) + 1.6) * 700;
    const out = t > S(13);
    const cam = cuts(t, [[0, C(1000, 640, 1.4), C(1000, 630, 1.5)], [S(14) - 0.1, C(1060, 520, 2.8), C(1060, 510, 3.1)]], t1);
    return (
      <AbsoluteFill>
        <VFrame t={t} cam={cam}>
          <Street t={t} light="red">
            <g style={{ filter: "brightness(0.22) saturate(0)" }}><Car x={cx} y={1000} t={t} flip /></g>
            {out && <Person x={1060} y={985} look={DAD} mood="angry" t={t} p={pose(t < S(14) ? "stand" : "point", { turn: -0.5 })} flip {...say(t, "DAD")} seed={12} />}
            {out && <Person x={760} y={985} look={ME} mood="shocked" t={t} p={pose("stand", { turn: 0.5 })} seed={1} sweat />}
          </Street>
        </VFrame>
        {t >= S(13) && t < S(14) && <Label t={t} at={S(13) + 0.2} y={1250} text="ZOE'S DAD · LAWYER" bg="#F4F6FA" />}
        {t >= S(14) && <BigWord t={t} at={F(14, 0.6)} text="I TAKE EVERYTHING" c="#FF8A8A" top={420} size={110} />}
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(1000, 540, 2.5), C(1000, 530, 2.8)]], t1)}>
        <Mansion t={t} burned={0}>
          <Person x={1000} y={985} look={JACE} mood="laugh" t={t} p={pose("cheer", { turn: -0.5 })} flip seed={9} />
        </Mansion>
      </VFrame>
    </AbsoluteFill>
  );
};

// 16: the vote, over you and Zoe
const End: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(960, 520, 2.6), C(960, 510, 2.9)]], t1)}>
      <Kitchen t={t}>
        <Person x={1080} y={985} look={ZOE} mood="worried" t={t} p={pose("hips", { turn: -0.4 })} flip seed={3} />
        <Person x={880} y={1000} look={ME} mood="determined" t={t} p={pose("think", { turn: 0.3 })} seed={1} sweat />
      </Kitchen>
    </VFrame>
    <Vote t={t} at={S(16) + 0.2} a={["FILM THE $500K VIDEO", "her dad is a lawyer"]} b={["SUE JACE FIRST", "for posting her"]} top={360} />
    <Follow t={t} at={F(16, 0.55)} text={yt ? "Subscribe for Part 5" : "+ Follow for Part 5"} top={690} />
  </AbsoluteFill>
);

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, recap: Recap, movie: Movie, post: Post, morning: Morning, twist: Twist, end: End };
const Short: React.FC = () => (
  <VShell titles={{ recap: "PREVIOUSLY", post: "2 AM", morning: "MORNING", twist: "THEN" }} timeline={TL} name={yt ? "ghost4yt" : "ghost4"} shots={shots} colors={{ ZOE: "#F7A8C8", YOU: "#7FE3DD", JACE: "#FF8A8A", MOM: "#FF9DB0", DAD: "#FFE14A" }} bg="#1E2A4A"
    hud={(t) => <TopCounter t={t} label="GHOST · SUBSCRIBERS" value={subs(t)} moving unit="" />} />
);
return Short;
};
export const Short = make(timeline as Timeline, lips, false);
export const ShortTrial = make(timeline as Timeline, lips, false, ["$500,000 TO FILM", "WITH MY CRUSH"]);
export const DURATION = (timeline as Timeline).duration;
export const ShortYT = make(timelineYT as Timeline, lipsYT, true);
export const DURATION_YT = (timelineYT as Timeline).duration;
