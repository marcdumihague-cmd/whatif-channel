// lockedin standalone: "My Crush's Dad Paid Me $50,000 to Leave Her" (1080x1920, full screen).
// Frame 1: her dad holds out a stack of cash and the counter jumps to $50,000 (clock lesson: something changes in
// the first second). Storage unit of e-bikes, the battery crash, the sale, paying him back, twist: she bet on you.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/dad/timeline.json";
import lips from "../../public/dad/lips.json";
import { keys, Person, pose, walk, Mood, Look, THEO, font } from "../v2/kit";
import { lines, at, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { PlusMoney, TopCounter, BigWord, HookCard, Vote, Follow, Label } from "../v2/shortkit";
import { LivingRoom, Couch, Storage, Street } from "../tw/sets";

const TL = timeline as Timeline;
const { S, E, F, say } = lines(TL, lips);
export const DURATION = TL.duration;

const base = { pants: "#2B2F45", shoes: "#F2F4F8", iris: "#6B4A2E" };
const ME: Look = { ...base, skin: "#EFC2A0", hair: "#5A3A22", hairStyle: "messy", top: "#3F7FE0", outfit: "hoodie" };
const MAYA: Look = { ...base, skin: "#F1C9A8", hair: "#7A3B1E", hairStyle: "long", top: "#E85C8A", outfit: "jacket", under: "#FFFFFF", lashes: true, freckles: true, pants: "#34405E" };
const DAD: Look = { ...base, skin: "#E8B48E", hair: "#9A9AA2", hairStyle: "slick", top: "#1F2433", outfit: "suit", under: "#B8C4D8", tall: 1.1, pants: "#1F2433", shoes: "#15161F", beard: "#8A8A92" };

const money = (t: number) => keys(t, [[0, 0], [0.3, 0], [0.7, 50000], [F(4, 0.5), 50000], [F(4, 0.9), 14000], [F(6, 0.3), 14000], [F(6, 0.8), 5000], [F(7, 0.5), 5000], [F(7, 0.95), 117000], [F(8, 0.5), 117000], [F(8, 0.8), 62000]]);

const Cash: React.FC<{ n?: number }> = ({ n = 1 }) => <g transform="rotate(-8)">{Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(0 ${-i * 9})`}><rect x={-38} y={-22} width={76} height={42} rx={4} fill="#5FBF6A" stroke="#2C6B34" strokeWidth={4} /><circle r={9} fill="#2C6B34" /></g>)}</g>;
const Battery: React.FC = () => <g transform="rotate(-10)"><rect x={-22} y={-40} width={44} height={80} rx={8} fill="#2A2D3C" stroke="#0B0E1A" strokeWidth={4} /><rect x={-8} y={-48} width={16} height={8} fill="#0B0E1A" /><path d="M 4 -24 L -8 2 L 2 2 L -4 26 L 10 -4 L 0 -4 Z" fill="#FFE14A" /></g>;
const EBike: React.FC<{ x: number; y: number; s?: number; dead?: boolean }> = ({ x, y, s = 1, dead }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#0B0E1A" strokeWidth={8} fill="none">
    <circle cx={-70} cy={-50} r={50} /><circle cx={70} cy={-50} r={50} />
    <path d="M -70 -50 L -10 -130 L 50 -130 L 70 -50 M -10 -130 L 10 -50 L -70 -50 M 50 -130 L 40 -160" stroke="#2FA36B" />
    <rect x={-30} y={-112} width={44} height={22} rx={5} fill={dead ? "#555A6A" : "#FFE14A"} stroke="#0B0E1A" strokeWidth={4} />
  </g>
);
const TV: React.FC<{ t: number }> = ({ t }) => <g><rect width={660} height={374} fill="#1E3A5F" /><rect x={40} y={260 - 40 * Math.sin(t)} width={580} height={10} fill="#6BFFA6" opacity={0.6} /><text x={330} y={120} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={54} fill="#FFFFFF" opacity={0.7}>STOCKS ▲</text></g>;

// 0-2: his living room. He holds out $50,000; you take it.
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1000, 520, 1.5), C(1000, 510, 1.6)], [S(1) - 0.1, C(880, 520, 2.4), C(880, 510, 2.6)], [S(2) - 0.1, C(1000, 520, 1.6), C(1000, 510, 1.75)]], t1);
  const yours = t >= F(1, 0.4);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)" tint="#FFC27A" tintO={0.08}>
        <LivingRoom t={t} tv={<TV t={t} />}>
          <Couch x={1000} y={930} />
          <Person x={1120} y={985} look={DAD} mood={at<Mood>(t, [[0, "deadpan"], [S(1), "shocked"], [S(2), "angry"]])} t={t} p={pose(!yours ? "holdUp" : "hips", { turn: -0.5 })} flip lookX={0.7} hold={!yours ? <Cash n={8} /> : undefined} {...say(t, "DAD")} seed={5} />
          <Person x={870} y={985} look={ME} mood={at<Mood>(t, [[0, "shocked"], [S(1), "smug"], [S(2), "happy"]])} t={t} p={pose(yours ? "holdUp" : "stand", { turn: 0.5 })} lookX={0.7} hold={yours ? <Cash n={8} /> : undefined} {...say(t, "YOU")} seed={1} />
        </LivingRoom>
      </VFrame>
      <HookCard t={t} l1="HER DAD PAID ME" l2="$50K TO LEAVE HER" until={S(1) - 0.1} top={380} c="#6BFFA6" />
      <PlusMoney t={t} at={0.4} text="+$50,000" y={1320} />
      <Label t={t} at={S(2) + 0.1} y={1300} text="DEAL: NEVER TALK TO MAYA AGAIN" bg="#FFB3D1" />
    </AbsoluteFill>
  );
};

// 3-4: storage auction. Unit 7 opens: 40 e-bikes. You spend $36,000.
const Flip: React.FC<ShotProps> = ({ t, t1 }) => {
  const o = keys(t, [[S(4), 0], [S(4) + 0.8, 1]]);
  const cam = cuts(t, [[0, C(1060, 520, 1.5), C(1060, 510, 1.6)], [S(4) - 0.1, C(1100, 470, 1.7), C(1100, 460, 1.85)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)">
        <Storage t={t} open={(i) => (i === 7 ? o : 0)} hi={7} inside={(i) => (i === 7 ? <g>{[0, 1, 2].map((r) => <EBike key={r} x={1105 + (r - 1) * 50} y={780 - r * 90} s={0.7} />)}</g> : null)}>
          <Person x={1260} y={985} look={THEO} mood={t < S(4) ? "determined" : "laugh"} t={t} p={pose(t < S(4) ? "point" : "cheer", { turn: -0.5 })} flip lookX={0.7} {...say(t, "THEO")} seed={2} />
          <Person x={860} y={985} look={ME} mood={t < S(4) ? "nervous" : "shocked"} t={t} p={pose(t < S(4) ? "hold" : "stand", { turn: 0.5 })} lookX={0.7} hold={t < S(4) ? <Cash n={8} /> : undefined} seed={1} />
        </Storage>
      </VFrame>
      <Label t={t} at={S(3) + 0.2} until={S(4)} y={1300} text="STORAGE AUCTION: UNIT 7" bg="#FFE14A" />
      <Label t={t} at={F(4, 0.3)} y={1300} text="40 E-BIKES INSIDE" bg="#6BFFA6" />
      <PlusMoney t={t} at={F(4, 0.7)} text="-$36,000" y={1180} c="#FF6B6B" />
    </AbsoluteFill>
  );
};

// 5-7: the street outside. Half the bikes have no batteries (-$9,000). Then all 40 sell: +$112,000.
const Crash: React.FC<ShotProps> = ({ t, t1 }) => {
  const sold = keys(t, [[F(7, 0.45), 0], [F(7, 0.95), 1]]);
  const cam = cuts(t, [[0, C(1080, 520, 1.6), C(1080, 510, 1.75)], [S(6) - 0.1, C(870, 520, 2.4), C(870, 510, 2.6)], [S(7) - 0.1, C(1000, 520, 1.5), C(1000, 510, 1.6)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)">
        <Street t={t} light="green">
          {[0, 1, 2, 3, 4].map((i) => <EBike key={i} x={560 + i * 210 + sold * 1400} y={1000} s={0.55} dead={t < S(7) && i % 2 === 0} />)}
          <Person x={1260} y={985} look={THEO} mood={t < S(7) ? "worried" : "laugh"} t={t} p={pose(t < S(7) ? "holdUp" : "cheer", { turn: -0.5 })} flip lookX={0.7} hold={t < S(7) ? <Battery /> : undefined} {...say(t, "THEO")} seed={2} />
          <Person x={870} y={985} look={ME} mood={at<Mood>(t, [[0, "shocked"], [S(6), "worried"], [S(7), "determined"], [F(7, 0.7), "happy"]])} t={t} p={pose(t >= S(6) && t < S(7) ? "facepalm" : t >= F(7, 0.7) ? "cheer" : "stand", { turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
        </Street>
      </VFrame>
      {t < S(7) && <BigWord t={t} at={F(5, 0.4)} text="NO BATTERIES" c="#FF6B6B" top={420} size={110} />}
      <PlusMoney t={t} at={F(6, 0.5)} text="-$9,000" y={610} c="#FF6B6B" />
      <Label t={t} at={S(7) + 0.2} y={1300} text="40 BIKES × $2,800" bg="#6BFFA6" />
      <PlusMoney t={t} at={F(7, 0.9)} text="+$112,000" y={1180} />
    </AbsoluteFill>
  );
};

// 8-9: back in his living room. You hand him $55,000.
const Back: React.FC<ShotProps> = ({ t, t1 }) => {
  const given = t >= F(8, 0.55);
  const cam = cuts(t, [[0, C(1000, 520, 1.5), C(1000, 510, 1.6)], [S(9) - 0.1, C(1120, 520, 2.4), C(1120, 510, 2.6)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)" tint="#FF9E6B" tintO={0.12}>
        <LivingRoom t={t} tv={<TV t={t} />}>
          <Couch x={1000} y={930} />
          <Person x={1120} y={985} look={DAD} mood={given ? "shocked" : "angry"} t={t} p={pose(given ? "hold" : "hips", { turn: -0.5 })} flip lookX={0.7} hold={given ? <Cash n={9} /> : undefined} {...say(t, "DAD")} seed={5} />
          <Person x={870} y={985} look={ME} mood={given ? "smug" : "determined"} t={t} p={pose(!given ? "holdUp" : "hips", { turn: 0.5 })} lookX={0.7} hold={!given ? <Cash n={9} /> : undefined} {...say(t, "YOU")} seed={1} />
        </LivingRoom>
      </VFrame>
      <Label t={t} at={F(8, 0.5)} y={1300} text="$50,000 + $5,000 INTEREST" bg="#6BFFA6" />
      <BigWord t={t} at={F(9, 0.5)} text="$112,000?!" c="#FFE14A" top={420} size={120} />
    </AbsoluteFill>
  );
};

// 10-12: Maya walks in: she bet her dad you'd come back. Vote rides the last lines.
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  const w = keys(t, [[0, 0], [0.9, 1]]);
  const cam = cuts(t, [[0, C(1150, 520, 1.6), C(1150, 510, 1.75)], [S(11) - 0.1, C(870, 520, 2.4), C(870, 510, 2.6)], [S(12) - 0.1, C(1095, 520, 1.6), C(1095, 510, 1.75)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)" tint="#FFB3D1" tintO={0.08}>
        <LivingRoom t={t} tv={<TV t={t} />}>
          <Couch x={1000} y={930} />
          <Person x={1120} y={985} look={DAD} mood={t < S(12) ? "sad" : "deadpan"} t={t} p={pose("hold", { turn: -0.5 })} flip lookX={0.7} hold={<Cash n={9} />} seed={5} />
          <Person x={870} y={985} look={ME} mood={t < S(11) ? "shocked" : t < S(12) ? "nervous" : "love"} t={t} p={pose(t >= S(11) && t < S(12) ? "shrug" : "stand", { turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
          <Person x={1520 - w * 200} y={985} look={MAYA} mood={t < S(12) ? "smug" : "love"} t={t} p={w < 1 ? pose(walk(t), { turn: -0.5 }) : pose(t < S(11) ? "point" : "hips", { turn: -0.5 })} flip lookX={0.7} {...say(t, "MAYA")} seed={4} />
        </LivingRoom>
      </VFrame>
      {t < F(11, 0.5) && <BigWord t={t} at={F(10, 0.3)} text="SHE BET ON YOU" c="#FFB3D1" top={420} size={110} />}
      <Vote t={t} at={F(11, 0.5)} a={["KEEP THE", "$62,000"]} b={["GIVE MAYA", "half"]} ca="#6BFFA6" cb="#FFB3D1" />
      <Follow t={t} at={S(12)} />
    </AbsoluteFill>
  );
};

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, flip: Flip, crash: Crash, back: Back, twist: Twist };
export const Short: React.FC = () => (
  <VShell titles={{ flip: "SAME DAY", crash: "WEEK 1", back: "WEEK 3" }} timeline={TL} name="dad" shots={shots} colors={{ DAD: "#B8C4D8", YOU: "#8FB8FF", THEO: "#FFC27A", MAYA: "#FFB3D1" }} bg="#2A1E4A"
    hud={(t) => <><TopCounter t={t} label="MY MONEY" value={money(t)} moving={Math.abs(money(t + 0.05) - money(t)) > 1} />
      <div style={{ position: "absolute", top: 290, left: 0, right: 0, textAlign: "center", fontFamily: font, fontWeight: 700, fontSize: 28, color: "#FFFFFF", opacity: 0.55 }}>@lockedin.animatedstories</div></>} />
);
