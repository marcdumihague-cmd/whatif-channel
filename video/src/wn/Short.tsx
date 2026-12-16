// lockedin series Part 1 (user, 2026-12-16: post new Part 1s until one works), on GHOST Part 1's engine: an insult at
// 0.0 s, the viewer's secret by second 5 (you won $50M), money on screen, 5 places, escalations at the end, "the most
// liked comment decides". Plant: your Elm St gas station cup in the hook; payoff: Mia notices it at the end.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/rich1/timeline.json";
import lips from "../../public/rich1/lips.json";
import { keys, Person, pose, Mood, Look, font } from "../v2/kit";
import { lines, at, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { TopCounter, HookCard, BigWord, Label, Follow, PhoneCard, PlusMoney } from "../v2/shortkit";
import { Hallway, Street, LivingRoom, Couch, Bedroom, Cafeteria } from "../tw/sets";

const TL = timeline as Timeline;
const { S, F, say } = lines(TL, lips);
export const DURATION = TL.duration;

const base = { pants: "#2B2F45", shoes: "#F2F4F8", iris: "#6B4A2E" };
const ME: Look = { ...base, skin: "#EFC2A0", hair: "#3A2418", hairStyle: "messy", top: "#7A8597", outfit: "hoodie" };
const MIA: Look = { ...base, skin: "#F3CDB0", hair: "#7A3B1E", hairStyle: "long", top: "#9A76CC", outfit: "jacket", under: "#FFFFFF", lashes: true, iris: "#3E7A9A", pants: "#34405E" };
const MASON: Look = { ...base, skin: "#F1C9A8", hair: "#E9C15A", hairStyle: "slick", top: "#FFFFFF", outfit: "jacket", under: "#1F2433", pants: "#C9B48A", shoes: "#6B4A2E" };
const MOM: Look = { ...base, skin: "#F3CDB0", hair: "#5A2E18", hairStyle: "bob", top: "#5E7FA8", outfit: "tee", lashes: true, pants: "#3A3550" };

const bankK = () => [[0, 0], [0.3, 0], [0.9, 50000000], [F(4, 0.45), 50000000], [F(4, 0.8), 46000000], [F(9, 0.5), 46000000], [F(9, 0.8), 45991000]] as [number, number][];

// the gas station cup: the plant (hook) and the payoff (end)
const Cup: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${-s} ${s})`}>{/* only ever held by "you", who is flipped: un-mirror the text */}
    <line x1={8} y1={-96} x2={22} y2={-140} stroke="#FF4D6D" strokeWidth={7} strokeLinecap="round" />
    <path d="M-34 -96 L34 -96 L26 0 L-26 0 Z" fill="#FFFFFF" stroke="#0B0E1A" strokeWidth={5} strokeLinejoin="round" />
    <rect x={-31} y={-70} width={62} height={30} fill="#E2533F" />
    <text x={0} y={-48} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={17} fill="#FFFFFF">ELM GAS</text>
  </g>
);
const Tesla: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={4} rx={270} ry={22} fill="#000" opacity={0.25} />
    <path d="M -250 -50 Q -246 -104 -170 -116 L -90 -186 Q 0 -206 90 -184 L 170 -118 Q 246 -108 252 -50 Z" fill="#F4F6FB" stroke="#0B0E1A" strokeWidth={6} strokeLinejoin="round" />
    <path d="M -78 -172 Q 0 -190 80 -170 L 140 -122 L -140 -122 Z" fill="#1F2433" />
    <rect x={228} y={-96} width={22} height={14} rx={5} fill="#FFF1B8" />
    {[-150, 150].map((w) => <g key={w}><circle cx={w} cy={-40} r={46} fill="#1B1E2B" /><circle cx={w} cy={-40} r={22} fill="#C9CED8" /><line x1={w - 22} y1={-40} x2={w + 22} y2={-40} stroke="#1B1E2B" strokeWidth={5} transform={`rotate(${t * 40} ${w} -40)`} /></g>)}
    <path d={`M -200 -150 l 14 -26 l 14 26 z`} fill="#FFE14A" opacity={0.6 + 0.4 * Math.sin(t * 6)} />
  </g>
);
const Notice: React.FC = () => (
  <g transform="rotate(-6)">
    <rect x={-60} y={-80} width={120} height={150} rx={6} fill="#FFFFFF" stroke="#0B0E1A" strokeWidth={4} />
    <rect x={-46} y={-62} width={92} height={22} fill="#E2533F" />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={-46} y={-26 + i * 20} width={92 - i * 14} height={8} fill="#9AA3B8" />)}
  </g>
);
const Part: React.FC = () => (
  <div style={{ position: "absolute", top: 34, left: 30, padding: "6px 22px", borderRadius: 16, background: "#FF4D6D", border: "5px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 38, color: "#FFFFFF" }}>PART 1</div>
);
// a TV-news banner in screen space
const News: React.FC<{ t: number; at: number }> = ({ t, at }) => {
  if (t < at) return null;
  const k = Math.min(1, (t - at) / 0.3);
  return (
    <div style={{ position: "absolute", left: 40, right: 40, top: 330 - (1 - k) * 80, opacity: k, fontFamily: font, fontWeight: 900, borderRadius: 24, overflow: "hidden", border: "7px solid #0B0E1A", boxShadow: "0 14px 0 rgba(0,0,0,0.3)" }}>
      <div style={{ background: "#E2233F", color: "#FFFFFF", fontSize: 40, padding: "8px 24px" }}>BREAKING NEWS</div>
      <div style={{ background: "#FFFFFF", color: "#0B0E1A", fontSize: 54, padding: "12px 24px", lineHeight: 1.1 }}>$50,000,000 WINNER GOES TO NORTHVIEW HIGH</div>
    </div>
  );
};

// 0-1: the hallway. Mia's insult; the balance only you can see.
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1000, 600, 1.65), C(1000, 590, 1.8)], [S(1) - 0.1, C(1230, 540, 2.2), C(1230, 530, 2.45)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)">
        <Hallway t={t}>
          <Person x={840} y={985} look={MIA} mood={t < S(1) ? "angry" : "smug"} t={t} p={pose(t < S(1) ? "point" : "hips", { turn: 0.5 })} lookX={0.7} {...say(t, "MIA")} seed={4} />
          <Person x={1230} y={985} look={ME} mood={t < S(1) ? "sad" : "smug"} t={t} p={pose("hold", { turn: -0.5 })} flip lookX={0.7} hold={<Cup s={1.1} />} seed={1} />
        </Hallway>
      </VFrame>
      <HookCard t={t} l1="I'M SECRETLY" l2="WORTH $50M" until={S(1) - 0.1} top={330} />
      <Label t={t} at={F(0, 0.4)} until={S(1) - 0.1} y={1330} text="MIA: MY CRUSH" bg="#FFB3D1" />
      <Label t={t} at={F(1, 0.5)} y={420} text="NOBODY KNOWS" bg="#6BFFA6" />
    </AbsoluteFill>
  );
};

// 2-5: the parking lot. Mason's Tesla; you bought the dealership this morning.
const CarScene: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(900, 600, 1.45), C(920, 590, 1.55)], [S(3) - 0.1, C(790, 540, 2.2), C(790, 530, 2.4)], [S(4) - 0.1, C(1380, 560, 1.9), C(1380, 550, 2.05)], [S(5) - 0.1, C(1380, 580, 2.6), C(1380, 570, 2.75)]], t1);
  const deal = t >= F(4, 0.3);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)">
        <Street t={t} light="green">
          <Tesla x={1040} y={1000} t={t} />
          <Person x={700} y={985} look={MASON} mood={at<Mood>(t, [[0, "smug"], [S(5), "nervous"]])} t={t} p={pose(t < S(3) ? "wave" : "hips", { turn: 0.5 })} lookX={0.7} {...say(t, "MASON")} seed={3} />
          <Person x={850} y={985} look={MIA} mood={at<Mood>(t, [[0, "shocked"], [S(3), "love"]])} t={t} p={pose(t < S(3) ? "stand" : "hug", { turn: -0.5 })} flip lookX={0.7} {...say(t, "MIA")} seed={4} />
          <Person x={1380} y={985} look={ME} mood={at<Mood>(t, [[0, "deadpan"], [S(4), "smug"]])} t={t} p={pose(deal && t < S(5) ? "phone" : "hips", { turn: -0.5 })} flip lookX={0.7} {...say(t, "YOU")} seed={1} />
        </Street>
      </VFrame>
      <Label t={t} at={F(2, 0.4)} until={S(4) - 0.1} y={1330} text="MASON'S NEW TESLA" bg="#FFFFFF" />
      <PhoneCard t={t} at={F(4, 0.25)} until={S(5) - 0.1} title="Bank" top={1000} h={470} glow="#6BFFA6">
        <div style={{ fontWeight: 900, fontSize: 40, color: "#5A6178" }}>PAID</div>
        <div style={{ fontWeight: 900, fontSize: 84, color: "#E2233F", lineHeight: 1 }}>-$4,000,000</div>
        <div style={{ fontWeight: 900, fontSize: 44, color: "#0B0E1A" }}>Oakley Motors (the whole dealership)</div>
      </PhoneCard>
      {t >= S(5) && <Label t={t} at={S(5)} y={1330} text="I OWN HIS DEALERSHIP" bg="#6BFFA6" />}
    </AbsoluteFill>
  );
};

// 6-7: Mia's living room, night. Her mom with the notice; $9,000 by Friday.
const Home: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(960, 620, 1.3), C(960, 610, 1.38)], [S(7) - 0.1, C(900, 600, 1.9), C(900, 590, 2.05)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(0.9)" tint="#3A3A8A" tintO={0.18}>
        <LivingRoom t={t} tv={<rect width={660} height={374} fill="#22263A" />}>
          <Couch x={880} y={985} />
          <Person x={840} y={985} look={MOM} mood="cry" t={t} p={pose("sit", { turn: 0.4 })} lookX={0.5} hold={<Notice />} tear seed={8} />
          <Person x={1110} y={985} look={MIA} mood={t < S(7) ? "shocked" : "cry"} t={t} p={pose(t < S(7) ? "reach" : "slump", { turn: -0.5 })} flip lookX={0.7} {...say(t, "MIA")} tear={t >= S(7)} seed={4} />
        </LivingRoom>
      </VFrame>
      <Label t={t} at={F(6, 0.55)} y={420} text="MIA'S HOUSE" bg="#FFB3D1" />
      <Label t={t} at={F(7, 0.35)} y={1330} text="PAY $9,000 BY FRIDAY" bg="#FF8A8A" />
    </AbsoluteFill>
  );
};

// 8-9: your room. Interest pays it in 2 days; you send it anonymously.
const Room: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1010, 560, 1.8), C(1010, 550, 1.95)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.0)">
        <Bedroom t={t} clock="11:48" day="MON" night>
          <Person x={1010} y={985} look={ME} mood={at<Mood>(t, [[0, "worried"], [S(9), "determined"], [F(9, 0.8), "love"]])} t={t} p={pose("phone", { turn: 0.3 })} lookX={0.6} {...say(t, "YOU")} seed={1} />
        </Bedroom>
      </VFrame>
      <PlusMoney t={t} at={F(8, 0.5)} text="+$6,800 A DAY" y={1250} />
      <PhoneCard t={t} at={F(9, 0.1)} title="Send money" top={1060} h={500} glow="#6BFFA6">
        <div style={{ fontWeight: 900, fontSize: 84, color: "#0B0E1A", lineHeight: 1 }}>$9,000.00</div>
        <div style={{ fontWeight: 800, fontSize: 42, color: "#5A6178" }}>To: Mia's mom</div>
        <div style={{ fontWeight: 900, fontSize: 42, color: "#0B0E1A" }}>From: <span style={{ color: "#3B7BE0" }}>Anonymous</span></div>
        {t >= F(9, 0.6) && <div style={{ alignSelf: "center", padding: "10px 40px", borderRadius: 30, background: "#1FAF5A", color: "#FFFFFF", fontWeight: 900, fontSize: 48 }}>SENT ✓</div>}
      </PhoneCard>
    </AbsoluteFill>
  );
};

// 10-16: the cafeteria. Mia saved; the news; Mason hunts; Mia sees your cup.
const NewsScene: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [
    [0, C(1000, 600, 1.5), C(1000, 590, 1.62)],
    [S(12) - 0.1, C(1040, 640, 1.5), C(1040, 630, 1.6)],
    [S(13) - 0.1, C(720, 520, 2.3), C(720, 510, 2.5)],
    [S(14) - 0.1, C(960, 560, 1.9), C(960, 550, 2.05)],
    [S(15) - 0.1, C(1160, 560, 1.75), C(1160, 550, 1.9)],
    [S(16) - 0.1, C(1160, 600, 1.9), C(1160, 590, 2.05)],
  ], t1);
  const sees = t >= S(15);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)">
        <Cafeteria t={t}>
          <Person x={720} y={985} look={MASON} mood={at<Mood>(t, [[0, "smug"], [S(12), "shocked"], [S(13), "determined"]])} t={t} p={pose(t < S(12) ? "hips" : t < S(14) ? "point" : "hips", { turn: 0.5 })} lookX={0.7} {...say(t, "MASON")} seed={3} />
          <Person x={960} y={985} look={MIA} mood={at<Mood>(t, [[0, "laugh"], [S(12), "shocked"], [S(14), "worried"], [S(15), "shocked"]])} t={t} p={pose(t < S(12) ? "cheer" : t < S(15) ? "phone" : "point", { turn: sees ? 0.5 : -0.2 })} flip={sees} lookX={0.7} {...say(t, "MIA")} seed={4} />
          <Person x={1360} y={985} look={ME} mood={at<Mood>(t, [[0, "smug"], [S(12), "nervous"], [S(15), "shocked"]])} t={t} p={pose("hold", { turn: -0.5 })} flip lookX={0.7} hold={<Cup s={1.1} />} sweat={t >= S(13)} seed={1} />
        </Cafeteria>
      </VFrame>
      <Label t={t} at={F(10, 0.4)} until={S(12) - 0.1} y={1330} text="HOUSE SAVED" bg="#6BFFA6" />
      {t < S(15) && <News t={t} at={F(12, 0.3)} />}
      {t >= S(14) && t < S(15) && <Label t={t} at={F(14, 0.3)} y={1330} text="TICKET: ELM ST GAS" bg="#FFE14A" />}
      {t >= S(15) && t < S(16) && <Label t={t} at={F(15, 0.4)} y={1330} text="ELM GAS CUP" bg="#FFE14A" />}
      {t >= S(16) && <BigWord t={t} at={S(16) + 0.1} text="TELL HER?" c="#FFE14A" top={330} size={130} />}
      <Follow t={t} at={F(16, 0.55)} text="+ Follow for Part 2" top={560} />
    </AbsoluteFill>
  );
};

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, car: CarScene, home: Home, room: Room, news: NewsScene };
export const Short: React.FC = () => (
  <VShell titles={{ car: "PARKING LOT", home: "THAT NIGHT", room: "11:48 PM", news: "NEXT DAY" }} timeline={TL} name="rich1" shots={shots} colors={{ YOU: "#8FB8FF", MASON: "#FFE14A", MIA: "#FFB3D1" }} bg="#1A1040"
    hud={(t) => {
      const v = keys(t, bankK());
      return <>
        <TopCounter t={t} label="MY SECRET BANK" value={v} moving={Math.abs(keys(t + 0.05, bankK()) - v) > 1} />
        <Part />
      </>;
    }} />
);
