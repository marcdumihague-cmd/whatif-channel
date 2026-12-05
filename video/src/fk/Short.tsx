// lockedin standalone: "My Crush Paid Me $500 a Day to Be Her Fake Boyfriend" (1080x1920, full screen).
// Playbook + 2026-12-05 lessons: second 0 = Zara slapping cash on the table with a command (dialogue, no narrator
// premise line); the viewer's secret by ~6 s (you've liked her for years); two escalations at the end (Tyler's
// $5,000, "I wasn't"); the A/B vote rides the last line; no spoken outro; no point/reach poses in close-ups.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/fake/timeline.json";
import lips from "../../public/fake/lips.json";
import { ease } from "../ll/kit";
import { keys, Person, pose, walk, Mood, Look, MOM, font, Tag } from "../v2/kit";
import { lines, at, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { PlusMoney, TopCounter, BigWord, HookCard, Vote, Follow, Label } from "../v2/shortkit";
import { Cafeteria, LunchTable, Hallway, Kitchen, Street, Car } from "../tw/sets";

const TL = timeline as Timeline;
const { S, E, F, say } = lines(TL, lips);
export const DURATION = TL.duration;

const base = { pants: "#2B2F45", shoes: "#F2F4F8", iris: "#6B4A2E" };
const ME: Look = { ...base, skin: "#E9B694", hair: "#B8762E", hairStyle: "messy", top: "#E2513F", outfit: "hoodie" };
const ZARA: Look = { ...base, skin: "#9A6446", hair: "#1D1614", hairStyle: "curly", top: "#9B6BFF", outfit: "jacket", under: "#FFFFFF", lashes: true, iris: "#5A3A22", pants: "#2E3550" };
const TYLER: Look = { ...base, skin: "#E8B48E", hair: "#E2C15A", hairStyle: "slick", top: "#1F2A44", outfit: "jacket", under: "#F2F4F8", tall: 1.07, pants: "#2E3550" };

const pay = (t: number) => keys(t, [[0, 0], [0.3, 0], [0.6, 500], [F(8, 0.2), 500], [F(8, 0.7), 2500]]);

const Cash: React.FC<{ n?: number }> = ({ n = 1 }) => <g transform="rotate(-8)">{Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(0 ${-i * 9})`}><rect x={-38} y={-22} width={76} height={42} rx={4} fill="#5FBF6A" stroke="#2C6B34" strokeWidth={4} /><circle r={9} fill="#2C6B34" /></g>)}</g>;
const Bill: React.FC = () => <g transform="rotate(6)"><rect x={-34} y={-44} width={68} height={88} rx={4} fill="#FFFFFF" stroke="#0B0E1A" strokeWidth={3} /><rect x={-24} y={-32} width={48} height={8} fill="#D9434F" /><rect x={-24} y={-14} width={40} height={5} fill="#9AA0AE" /><rect x={-24} y={-2} width={44} height={5} fill="#9AA0AE" /><text x={0} y={30} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={18} fill="#2C6B34">PAID</text></g>;
const Heart: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => <path transform={`translate(${x} ${y - k * 60}) scale(${0.6 + k * 0.6})`} d="M 0 12 C -30 -12 -18 -34 0 -20 C 18 -34 30 -12 0 12 Z" fill="#FF6B9A" opacity={1 - k} />;

// 0-3: cafeteria. Zara slaps $500 on the table: "You're my fake boyfriend." The secret: you've liked her since 7th grade.
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const slap = ease(t, 0, 0.25);
  const cam = cuts(t, [[0, C(980, 520, 1.5), C(980, 510, 1.6)], [S(1) - 0.1, C(860, 520, 2.4), C(860, 510, 2.6)], [S(2) - 0.1, C(1100, 520, 2.4), C(1100, 510, 2.6)], [S(3) - 0.1, C(880, 520, 2.3), C(880, 510, 2.6)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)" tint="#FFC27A" tintO={0.1}>
        <Cafeteria t={t}>
          <Person x={1100} y={985} look={ZARA} mood={at<Mood>(t, [[0, "determined"], [S(2), "smug"], [S(3), "neutral"]])} t={t} p={pose(t < 0.6 ? "holdBoth" : "hips", { turn: -0.5 })} flip lookX={0.7} {...say(t, "ZARA")} seed={4} />
          <Person x={860} y={985} look={ME} mood={at<Mood>(t, [[0, "shocked"], [S(1), "nervous"], [S(3), "love"]])} t={t} p={pose(t >= S(1) && t < S(2) ? "shrug" : "stand", { turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
          <LunchTable x={980} y={1060} />
          <g transform={`translate(980 ${880 + (1 - slap) * -160})`}><Cash n={3} /></g>
          {t >= S(3) && [0, 1, 2].map((i) => <Heart key={i} x={840 + i * 40} y={500} k={((t - S(3)) * 0.8 + i / 3) % 1} />)}
        </Cafeteria>
      </VFrame>
      <HookCard t={t} l1="MY CRUSH PAID ME" l2="TO FAKE DATE HER" until={S(1) - 0.1} top={380} c="#FF9DC4" />
      <PlusMoney t={t} at={0.35} text="+$500" y={1320} />
      <Label t={t} at={S(3) + 0.2} y={1300} text="SINCE 7TH GRADE" bg="#FF9DC4" />
    </AbsoluteFill>
  );
};

// 4-8: hallway. Hand in hand past her ex. "She's kind of obsessed with me." By Friday: $2,500.
const Ex: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1000, 520, 1.5), C(1000, 510, 1.6)], [S(5) - 0.1, C(1230, 520, 2.4), C(1230, 510, 2.6)], [S(6) - 0.1, C(880, 520, 2.4), C(880, 510, 2.6)], [S(7) - 0.1, C(1040, 520, 2.4), C(1040, 510, 2.6)], [S(8) - 0.1, C(1000, 520, 1.5)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)">
        <Hallway t={t}>
          <Person x={1240} y={985} look={TYLER} mood={t < S(5) ? "smug" : t < S(7) ? "shocked" : "angry"} t={t} p={pose(t >= S(5) && t < S(6) ? "shrug" : "hips", { turn: -0.5 })} flip lookX={0.7} {...say(t, "TYLER")} seed={6} />
          <Person x={1030} y={985} look={ZARA} mood={at<Mood>(t, [[0, "determined"], [S(6), "smug"], [S(7), "laugh"], [S(8), "happy"]])} t={t} p={pose("hold", { turn: -0.3, aR: 18, eR: 10 })} flip lookX={0.7} {...say(t, "ZARA")} seed={4} />
          <Person x={880} y={985} look={ME} mood={at<Mood>(t, [[0, "nervous"], [S(6), "smug"], [S(7), "love"]])} t={t} p={pose("hold", { turn: 0.3, aR: 18, eR: 10 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
          <Tag t={t} at={S(4) + 0.3} until={S(5) - 0.1} x={1110} y={430} text="HER EX: TYLER" bg="#8FB7FF" size={40} />
        </Hallway>
      </VFrame>
      <PlusMoney t={t} at={F(8, 0.3)} text="+$2,000" y={1320} />
      <BigWord t={t} at={F(8, 0.4)} text="FRIDAY: $2,500" c="#6BFFA6" top={420} size={110} />
    </AbsoluteFill>
  );
};

// 9-10: home. Mom holds the electric bill, stamped PAID.
const Home: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1000, 520, 1.5), C(1000, 510, 1.6)], [S(10) - 0.1, C(880, 520, 2.4), C(880, 510, 2.6)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.05)" tint="#FFC27A" tintO={0.12}>
        <Kitchen t={t}>
          <Person x={1110} y={985} look={MOM} mood={t < S(10) ? "shocked" : "worried"} t={t} p={pose("holdUp", { turn: -0.5 })} flip lookX={0.7} hold={<Bill />} {...say(t, "MOM")} seed={7} />
          <Person x={880} y={985} look={ME} mood={t < S(10) ? "nervous" : "smug"} t={t} p={pose(t >= S(10) ? "shrug" : "stand", { turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
        </Kitchen>
      </VFrame>
      <Label t={t} at={S(9) + 0.3} y={1300} text="ELECTRIC BILL: PAID" bg="#6BFFA6" />
    </AbsoluteFill>
  );
};

// 11-12: the parking lot at dusk. Tyler leans on his car, $5,000 in his hand: "Dump her. Tonight."
const Offer: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1060, 520, 1.5), C(1060, 510, 1.6)], [S(11) + 0.6, C(1180, 520, 2.4), C(1180, 510, 2.6)], [S(12) - 0.1, C(880, 520, 2.4), C(880, 510, 2.7)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)" tint="#FF9E6B" tintO={0.16}>
        <Street t={t} light="red" dusk>
          <Car x={1330} y={985} t={0} flip />
          <Person x={1180} y={985} look={TYLER} mood="smug" t={t} p={pose("holdUp", { turn: -0.5 })} flip lookX={0.7} hold={<Cash n={6} />} {...say(t, "TYLER")} seed={6} />
          <Person x={880} y={985} look={ME} mood={t < S(12) ? "shocked" : "nervous"} t={t} p={pose("stand", { turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} sweat={t >= S(12)} />
        </Street>
      </VFrame>
      <Label t={t} at={S(11)} until={S(11) + 0.6} y={1300} text="TYLER (HER EX)" bg="#8FB7FF" />
      <BigWord t={t} at={F(11, 0.15)} text="$5,000" c="#6BFFA6" top={420} size={150} />
    </AbsoluteFill>
  );
};

// 13-15: night. You hide Tyler's cash behind your back; Zara walks up. "Because I wasn't." The vote rides this shot.
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  const w = ease(t, S(13) - 0.6, S(13) + 0.6), moving = w > 0 && w < 1;
  const cam = cuts(t, [[0, C(1000, 520, 1.5), C(1000, 510, 1.6)], [S(14) - 0.1, C(880, 520, 2.4), C(880, 510, 2.6)], [S(15) - 0.1, C(1040, 520, 1.9), C(1040, 510, 2.1)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.0)" tint="#7FA0FF" tintO={0.14}>
        <Street t={t} light="green" dusk>
          <Person x={1300 - w * 170} y={985} look={ZARA} mood={t < S(15) ? "neutral" : "love"} t={t} p={moving ? pose(walk(t), { turn: -0.5 }) : pose(t >= S(15) ? "holdBoth" : "stand", { turn: -0.5 })} flip lookX={0.7} {...say(t, "ZARA")} seed={4} />
          <Person x={880} y={985} look={ME} mood={at<Mood>(t, [[0, "nervous"], [S(14), "sad"], [F(15, 0.5), "shocked"]])} t={t} p={pose("hold", { turn: 0.5, aR: 10, eR: -100 })} lookX={0.7} hold={<Cash n={6} />} {...say(t, "YOU")} seed={1} sweat />
        </Street>
      </VFrame>
      <Label t={t} at={S(13)} until={S(14)} y={1300} text="TYLER'S $5,000" bg="#6BFFA6" />
      <Vote t={t} at={F(15, 0.3)} a={["TAKE THE $5,000", ""]} b={["KEEP HER", ""]} ca="#6BFFA6" cb="#FF9DC4" />
      <Follow t={t} at={F(15, 0.6)} />
    </AbsoluteFill>
  );
};

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, ex: Ex, home: Home, offer: Offer, twist: Twist, end: Twist };
export const Short: React.FC = () => (
  <VShell titles={{ ex: "MONDAY", home: "THAT NIGHT", offer: "FRIDAY", twist: "LATER..." }} timeline={TL} name="fake" shots={shots} colors={{ ZARA: "#C9B0FF", YOU: "#FF9D8A", TYLER: "#8FB7FF", MOM: "#FF9DB0" }} bg="#2A1E4A"
    hud={(t) => <><TopCounter t={t} label="FAKE BOYFRIEND PAY" value={pay(t)} moving={Math.abs(pay(t + 0.05) - pay(t)) > 1} />
      <div style={{ position: "absolute", top: 290, left: 0, right: 0, textAlign: "center", fontFamily: font, fontWeight: 700, fontSize: 28, color: "#FFFFFF", opacity: 0.55 }}>@lockedin.animatedstories</div></>} />
);
