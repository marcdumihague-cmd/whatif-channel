// GHOST account, new series Part 1 (1080x1920): "My Crush's Dad Doesn't Know I'm Buying His House".
// User 2026-12-23: the own series is fizzling, start a new one. Keeps own1's exact engine (hotel1/car1 dropped the
// crush, lotto1/bill1 dropped the parent's insult): her dad calls you broke at 0.0 s; the viewer knows by second 3
// you are his secret buyer; the stake hits her family; two escalations (the agent walks past him to you, "Him?!");
// a vote with a real dilemma both ways (kick them out / rent it back for $1). New world: her family's house for sale.
// Porch set from ow (daylight, a FOR SALE sign so it doesn't read as own1's porch). Cut inside the hook line.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/house1/timeline.json";
import lips from "../../public/house1/lips.json";
import { ease } from "../ll/kit";
import { Person, pose, walk, font, extra, Look } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { TopCounter, BigWord, HookCard, Follow, Label, Vote } from "../v2/shortkit";
import { Porch, ME } from "../ow/Short";

const TL = timeline as Timeline;
const { S, F, say } = lines(TL, lips);
export const DURATION = TL.duration;

const CHLOE: Look = { ...extra(9), hair: "#B8542A", hairStyle: "long", top: "#4FA3E0", outfit: "jacket", under: "#FFFFFF", lashes: true, skin: "#F2C4A4", iris: "#3E8F5A", pants: "#2B2F45", shoes: "#F2F4F8" };
const DAD: Look = { ...extra(10), hairStyle: "bald", glasses: true, beard: "#4A3A2A", top: "#C8343F", outfit: "tee", pants: "#3A3F52", skin: "#E0A882", tall: 1.08 };
const AGENT: Look = { ...extra(11), hairStyle: "bob", hair: "#1B1512", top: "#20264A", outfit: "suit", under: "#F2F4F8", lashes: true };
const CELL = <g transform="rotate(-8)"><rect x={-24} y={-46} width={48} height={86} rx={8} fill="#1B1E2B" /><rect x={-19} y={-40} width={38} height={70} rx={4} fill="#6BFFA6" /></g>;
const PAPERS = <g transform="rotate(-6)"><rect x={-44} y={-58} width={88} height={112} rx={4} fill="#F7F3EA" stroke="#0B0E1A" strokeWidth={4} />{[0, 1, 2, 3].map((i) => <rect key={i} x={-32} y={-42 + i * 16} width={64} height={6} fill="#8A8FA3" />)}</g>;

// the yard sign, subject plane; "SOLD" slaps on when sold > 0
const Sign: React.FC<{ sold?: number; x?: number }> = ({ sold = 0, x = 1190 }) => (
  <g transform={`translate(${x} 960) scale(0.9)`}>
    <rect x={-6} y={-200} width={12} height={200} fill="#5A3A22" /><rect x={-80} y={-200} width={160} height={10} fill="#5A3A22" />
    <rect x={-74} y={-186} width={148} height={96} rx={6} fill="#FFFFFF" stroke="#D9434F" strokeWidth={8} />
    <text x={0} y={-150} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={30} fill="#D9434F">FOR</text>
    <text x={0} y={-112} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={34} fill="#D9434F">SALE</text>
    {sold > 0 && <g transform={`rotate(-14) scale(${Math.min(1, sold * 1.3)})`}><rect x={-80} y={-168} width={160} height={56} rx={8} fill="#1FA463" /><text x={0} y={-127} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={40} fill="#FFFFFF">SOLD</text></g>}
  </g>
);
const Dad: React.FC<{ t: number; x?: number; mood?: any; p?: ReturnType<typeof pose>; sweat?: boolean }> = ({ t, x = 1060, mood = "smug", p = pose("hips", { turn: -0.4 }), sweat }) => (
  <Person x={x} y={985} look={DAD} mood={mood} t={t} p={p} flip {...say(t, "DAD")} seed={5} sweat={sweat} />
);
const Me: React.FC<{ t: number; x?: number; mood?: any; p?: ReturnType<typeof pose>; hold?: React.ReactNode }> = ({ t, x = 790, mood = "neutral", p = pose("stand", { turn: 0.4 }), hold }) => (
  <Person x={x} y={985} look={ME} mood={mood} t={t} p={p} {...say(t, "YOU")} seed={1} hold={hold} />
);
const Chloe: React.FC<{ t: number; x?: number; mood?: any; p?: ReturnType<typeof pose>; tear?: boolean }> = ({ t, x = 980, mood = "sad", p = pose("holdBoth", { turn: -0.4 }), tear }) => (
  <Person x={x} y={985} look={CHLOE} mood={mood} t={t} p={p} flip {...say(t, "CHLOE")} seed={7} tear={tear} />
);
const Card: React.FC<{ t: number; at: number; top?: number; children: React.ReactNode }> = ({ t, at, top = 1120, children }) => t < at ? null : (
  <div style={{ position: "absolute", left: 90, right: 90, top, padding: "20px 30px 24px", borderRadius: 34, background: "#FFFFFF", border: "10px solid #0B0E1A", fontFamily: font, fontWeight: 900, transform: `rotate(-2deg) scale(${Math.min(1, 0.6 + ease(t, at, at + 0.25) * 0.5)})` }}>{children}</div>
);

// 0: he points you off his porch; cut inside the line to you; 1: you, the $900,000 on your phone
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const you = t >= F(0, 0.5);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={t >= S(1) - 0.1 ? cuts(t, [[S(1) - 0.1, C(810, 520, 2.2), C(810, 505, 2.4)]], t1) : you ? cuts(t, [[F(0, 0.5), C(800, 530, 2.2), C(800, 515, 2.4)]], t1) : cuts(t, [[0, C(1020, 550, 1.9), C(1020, 535, 2.05)]], t1)}>
        <Porch t={t} day>
          <Sign />
          <Dad t={t} mood="angry" p={pose(t < S(1) ? "point" : "hips", { turn: -0.4 })} />
          <Me t={t} mood={t >= S(1) - 0.1 ? "smug" : you ? "sad" : "nervous"} p={pose(t >= S(1) - 0.1 ? "phone" : "stand", { turn: 0.4 })} hold={t >= S(1) - 0.1 ? CELL : undefined} />
        </Porch>
      </VFrame>
      {t < S(1) - 0.1 && <HookCard t={t} l1="HER DAD CALLED ME BROKE" l2="I'M BUYING HIS HOUSE" c="#6BFFA6" until={S(1) - 0.1} top={1130} />}
      {t < S(1) - 0.1 && <div style={{ position: "absolute", top: 1020, left: 50, zIndex: 3, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 1</div>}
      {t >= S(1) - 0.1 && (
        <Card t={t} at={S(1)}>
          <div style={{ fontSize: 34, color: "#6B7390", letterSpacing: 2 }}>CASH OFFER · HIS HOUSE</div>
          <div style={{ fontSize: 110, color: "#1FA463", lineHeight: 1.05 }}>$900,000</div>
          <div style={{ fontSize: 42, color: "#0B0E1A" }}>BUYER: <span style={{ color: "#D9434F" }}>YOU</span></div>
        </Card>
      )}
    </AbsoluteFill>
  );
};

// 2: your crypto; 3: wide: the sign, him slumped; 4: Chloe begs him; 5: he sends her in
const Back: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(3) - 0.1) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(2) - 0.1, C(810, 560, 1.8), C(810, 545, 1.95)]], t1)}>
        <Porch t={t} day><Me t={t} mood="smug" p={pose("phone", { turn: 0.2 })} hold={CELL} /></Porch>
      </VFrame>
      <Card t={t} at={F(2, 0.15)} top={380}>
        <div style={{ fontSize: 34, color: "#6B7390", letterSpacing: 2 }}>MY CRYPTO · BOUGHT IN 6TH GRADE</div>
        <div style={{ fontSize: 120, color: "#1FA463", lineHeight: 1.05 }}>$6,000,000</div>
      </Card>
      <Label t={t} at={S(2) + 0.2} y={1250} text="17 · SECRETLY A MILLIONAIRE" bg="#6BFFA6" />
    </AbsoluteFill>
  );
  if (t < S(4) - 0.1) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(3) - 0.1, C(1130, 600, 1.45), C(1130, 590, 1.55)]], t1)}>
        <Porch t={t} day><Sign /><Dad t={t} mood="sad" p={pose("slump", { turn: -0.4 })} /></Porch>
      </VFrame>
      <Label t={t} at={S(3) + 0.2} y={1250} text="HE LOST HIS JOB" bg="#FF6B6B" />
    </AbsoluteFill>
  );
  if (t < S(5) - 0.1) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(4) - 0.1, C(1040, 530, 2.0), C(1040, 515, 2.15)]], t1)}>
        <Porch t={t} day><Chloe t={t} x={980} mood="cry" tear p={pose("holdBoth", { turn: 0.4 })} /><Dad t={t} x={1130} mood="deadpan" /></Porch>
      </VFrame>
      <Label t={t} at={F(4, 0.3)} y={1250} text="CHLOE · HER ONLY HOME" bg="#9FD3F0" />
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(5) - 0.1, C(1000, 570, 1.6), C(1000, 560, 1.7)]], t1)}>
        <Porch t={t} day><Me t={t} x={790} mood="sad" /><Chloe t={t} x={1000} mood="sad" p={pose("stand", { turn: 0.4 })} /><Dad t={t} x={1150} mood="angry" p={pose("hips", { turn: -0.4 })} /></Porch>
      </VFrame>
      <BigWord t={t} at={F(5, 0.5)} text="BUS KID" c="#FF6B6B" top={420} size={170} />
    </AbsoluteFill>
  );
};

// 6: the agent walks past him to you; 7: she hands you the papers; 8: his face; 9: hers
const Five: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(7) - 0.1) {
    const w = ease(t, S(6) + 0.3, t1 > S(7) ? S(7) - 0.2 : t1);
    return (
      <AbsoluteFill>
        <VFrame t={t} cam={cuts(t, [[S(6) - 0.1, C(980, 590, 1.45), C(960, 580, 1.55)]], t1)}>
          <Porch t={t} day><Sign /><Me t={t} x={790} mood="neutral" /><Dad t={t} x={1060} mood="happy" p={pose("wave", { turn: -0.4 })} /><Person x={1380 - 490 * w} y={985} look={AGENT} mood="neutral" t={t} p={w < 1 ? pose(walk(t, 0.8), { turn: -0.4 }) : pose("hold", { turn: -0.4 })} flip seed={14} hold={PAPERS} /></Porch>
        </VFrame>
        <Label t={t} at={S(6) + 0.2} y={1250} text="THE AGENT" bg="#9FD3F0" />
      </AbsoluteFill>
    );
  }
  if (t < S(8) - 0.1) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(7) - 0.1, C(880, 540, 1.9), C(880, 525, 2.05)]], t1)}>
        <Porch t={t} day><Me t={t} x={790} mood="smug" /><Person x={1010} y={985} look={AGENT} mood="happy" t={t} p={pose("reach", { turn: -0.4 })} flip {...say(t, "AGENT")} seed={14} hold={PAPERS} /></Porch>
      </VFrame>
      <Card t={t} at={F(7, 0.45)} top={380}>
        <div style={{ fontSize: 34, color: "#6B7390", letterSpacing: 2 }}>SALE CONTRACT · 14 OAK ST</div>
        <div style={{ fontSize: 100, color: "#1FA463", lineHeight: 1.05 }}>$900,000</div>
        <div style={{ fontSize: 42, color: "#0B0E1A" }}>BUYER: LEO CARTER, 17</div>
      </Card>
    </AbsoluteFill>
  );
  if (t < S(9) - 0.1) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(8) - 0.1, C(1080, 510, 2.3), C(1080, 495, 2.5)]], t1)}>
        <Porch t={t} day><Dad t={t} x={1080} mood="shocked" p={pose("holdBoth", { turn: -0.4, head: 8 })} sweat /></Porch>
      </VFrame>
      <BigWord t={t} at={S(8) + 0.15} text="HIM?!" c="#FFE14A" top={420} size={200} />
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(9) - 0.1, C(990, 520, 2.2), C(990, 505, 2.4)]], t1)}>
        <Porch t={t} day><Chloe t={t} x={990} mood="shocked" p={pose("stand", { turn: -0.4 })} /></Porch>
      </VFrame>
    </AbsoluteFill>
  );
};

// 10: the vote rides the last story shot: the sign goes SOLD, you with the papers, the two of them
const End: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(1020, 590, 1.45), C(1020, 580, 1.55)]], t1)}>
      <Porch t={t} day>
        <Sign x={1250} sold={ease(t, S(10) + 0.2, S(10) + 0.6)} />
        <Me t={t} x={790} mood="deadpan" p={pose("hold", { turn: 0.4 })} hold={PAPERS} />
        <Chloe t={t} x={960} mood="worried" p={pose("stand", { turn: -0.4 })} />
        <Dad t={t} x={1100} mood="nervous" p={pose("stand", { turn: -0.4 })} sweat />
      </Porch>
    </VFrame>
    <Vote t={t} at={S(10) - 0.1} a={["KICK THEM OUT", "by Friday"]} b={["RENT IT BACK", "for $1"]} top={330} />
    <Follow t={t} at={F(10, 0.6)} text="+ Follow for Part 2" top={1430} />
  </AbsoluteFill>
);

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, back: Back, five: Five, end: End };
export const Short: React.FC = () => (
  <VShell titles={{ five: "5 PM" }} timeline={TL} name="house1" shots={shots} colors={{ CHLOE: "#4FA3E0", DAD: "#FF6B6B", AGENT: "#9FD3F0", YOU: "#7FE3DD" }} bg="#2A3A50"
    hud={(t) => <TopCounter t={t} label="MY SECRET CRYPTO" value={6000000} moving={false} c="#6BFFA6" />} />
);
