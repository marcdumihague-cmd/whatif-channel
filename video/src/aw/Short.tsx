// lockedin standalone: "My Crush Paid Me $20,000 to Never Talk to Her Again" (1080x1920, full screen).
// Playbook Frame 1 rule (2026-12-07): the crush is on screen at second 0 and SHE says line 1 to "you", cash in hand.
// Secret by ~5 s (you've liked her since day one); two escalations at the end (her dad's money, her savings); the A/B
// vote rides the last lines; no spoken outro; no point/reach poses in close-ups.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/away/timeline.json";
import lips from "../../public/away/lips.json";
import { ease } from "../ll/kit";
import { keys, Person, pose, walk, Mood, Look, THEO, font } from "../v2/kit";
import { lines, at, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { PlusMoney, TopCounter, BigWord, HookCard, Vote, Follow, Label } from "../v2/shortkit";
import { Hallway, Bedroom, Cafeteria, LunchTable, Street, Car } from "../tw/sets";

const TL = timeline as Timeline;
const { S, E, F, say } = lines(TL, lips);
export const DURATION = TL.duration;

const base = { pants: "#2B2F45", shoes: "#F2F4F8", iris: "#6B4A2E" };
const ME: Look = { ...base, skin: "#D9A07A", hair: "#2A1D17", hairStyle: "buzz", top: "#3C7BE0", outfit: "hoodie" };
const MIA: Look = { ...base, skin: "#F1C6A8", hair: "#E0A33A", hairStyle: "pony", top: "#FF7FB0", outfit: "jacket", under: "#FFFFFF", lashes: true, iris: "#4E7A4A", pants: "#3A3F5C" };
const DAD: Look = { ...base, skin: "#EBC0A0", hair: "#9AA0AE", hairStyle: "slick", top: "#1C2233", outfit: "suit", under: "#F2F4F8", tall: 1.08, pants: "#1C2233", shoes: "#14161F" };

const money = (t: number) => keys(t, [[0, 0], [0.3, 0], [0.7, 20000], [F(6, 0.5), 20000], [F(6, 0.9), 41000], [S(12), 41000], [F(12, 0.4), 61000]]);

const Cash: React.FC<{ n?: number }> = ({ n = 1 }) => <g transform="rotate(-8)">{Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(0 ${-i * 9})`}><rect x={-38} y={-22} width={76} height={42} rx={4} fill="#5FBF6A" stroke="#2C6B34" strokeWidth={4} /><circle r={9} fill="#2C6B34" /></g>)}</g>;
const Box: React.FC<{ x: number; y: number; c: string }> = ({ x, y, c }) => <g transform={`translate(${x} ${y})`}><rect x={-70} y={-44} width={140} height={44} rx={4} fill={c} stroke="#0B0E1A" strokeWidth={4} /><rect x={-70} y={-44} width={140} height={12} fill="#FFFFFF" opacity={0.35} /><path d="M -40 -22 q 20 -10 40 0 l 30 4" stroke="#FFFFFF" strokeWidth={5} fill="none" /></g>;
const Zip: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => k <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${Math.min(1, k * 2)})`}><rect x={-34} y={-8} width={68} height={16} rx={8} fill="#C9CED8" stroke="#0B0E1A" strokeWidth={3} />{[-22, -8, 6, 20].map((d) => <line key={d} x1={d} y1={-8} x2={d} y2={8} stroke="#0B0E1A" strokeWidth={3} />)}</g>;

// 0-3: hallway. Mia holds up a stack of cash at your face: "Never talk to me again." The secret: you've liked her since day one.
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1000, 520, 1.5), C(1000, 510, 1.6)], [S(1) - 0.1, C(880, 520, 2.4), C(880, 510, 2.6)], [S(2) - 0.1, C(1110, 520, 2.4), C(1110, 510, 2.6)], [S(3) - 0.1, C(980, 520, 1.6), C(980, 510, 1.75)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)">
        <Hallway t={t}>
          <Person x={1110} y={985} look={MIA} mood={at<Mood>(t, [[0, "determined"], [S(2), "smug"], [S(3), "neutral"]])} t={t} p={pose(t < S(3) ? "holdUp" : "hips", { turn: -0.5 })} flip lookX={0.7} hold={t < S(3) ? <Cash n={6} /> : undefined} {...say(t, "MIA")} seed={4} />
          <Person x={880} y={985} look={ME} mood={at<Mood>(t, [[0, "shocked"], [S(1), "nervous"], [S(3), "love"]])} t={t} p={pose(t >= S(3) ? "hold" : t >= S(1) && t < S(2) ? "shrug" : "stand", { turn: 0.5 })} lookX={0.7} hold={t >= S(3) ? <Cash n={6} /> : undefined} {...say(t, "YOU")} seed={1} />
        </Hallway>
      </VFrame>
      <HookCard t={t} l1="MY CRUSH PAID ME" l2="TO NEVER TALK TO HER" until={S(1) - 0.1} top={380} c="#FF9DC4" />
      <PlusMoney t={t} at={0.4} text="+$20,000" y={1320} />
      <Label t={t} at={F(3, 0.1)} until={F(3, 0.55)} y={1300} text="SINCE DAY ONE" bg="#FF9DC4" />
      <Label t={t} at={F(3, 0.6)} y={1300} text="YOU TOOK IT" bg="#6BFFA6" />
    </AbsoluteFill>
  );
};

// 4-6: your bedroom. Theo can't believe it; sneaker boxes stack up; resold by Friday: $41,000.
const Flip: React.FC<ShotProps> = ({ t, t1 }) => {
  const stack = Math.floor(keys(t, [[S(6), 0], [E(6), 5]]));
  const cam = cuts(t, [[0, C(1000, 520, 1.5), C(1000, 510, 1.6)], [S(5) - 0.1, C(880, 520, 2.4), C(880, 510, 2.6)], [S(6) - 0.1, C(1000, 520, 1.5), C(1000, 510, 1.65)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)" tint="#FFC27A" tintO={0.1}>
        <Bedroom t={t} clock="9:15" day="FRI">
          <Person x={1130} y={985} look={THEO} mood={t < S(5) ? "shocked" : "laugh"} t={t} p={pose(t < S(5) ? "shrug" : "hips", { turn: -0.5 })} flip lookX={0.7} {...say(t, "THEO")} seed={2} />
          <Person x={880} y={985} look={ME} mood={t < S(6) ? "smug" : "happy"} t={t} p={pose(t >= S(6) ? "holdBoth" : "stand", { turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
          {Array.from({ length: stack }, (_, i) => <Box key={i} x={1000 + (i % 2) * 30} y={985 - i * 46} c={["#E2513F", "#3C7BE0", "#2C2F3A", "#F2B33D", "#5FBF6A"][i]} />)}
        </Bedroom>
      </VFrame>
      <Label t={t} at={S(6) + 0.1} y={1300} text="RESOLD SNEAKERS" bg="#FFE14A" />
      <PlusMoney t={t} at={F(6, 0.7)} text="+$21,000" y={1180} />
      <BigWord t={t} at={F(6, 0.6)} text="FRIDAY: $41,000" c="#6BFFA6" top={420} size={110} />
    </AbsoluteFill>
  );
};

// 7-8: cafeteria. Mia keeps talking to you; your mouth is zipped (the deal). She storms off.
const Tempt: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1000, 520, 1.5), C(1000, 510, 1.6)], [S(8) - 0.1, C(1110, 520, 2.4), C(1110, 510, 2.6)], [F(8, 0.6), C(880, 520, 2.4), C(880, 510, 2.6)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)">
        <Cafeteria t={t}>
          <Person x={1110} y={985} look={MIA} mood={t < S(8) ? "happy" : "angry"} t={t} p={pose(t < S(8) ? "stand" : "hips", { turn: -0.5 })} flip lookX={0.7} {...say(t, "MIA")} seed={4} />
          <Person x={880} y={985} look={ME} mood={t < F(8, 0.6) ? "deadpan" : "sad"} t={t} p={pose("stand", { turn: 0.5 })} lookX={0.7} seed={1} sweat />
          <Zip x={880} y={632} k={t - S(7) - 0.3} />
          <LunchTable x={1000} y={1060} />
        </Cafeteria>
      </VFrame>
      <Label t={t} at={S(7) + 0.4} y={1300} text="SAY 1 WORD = LOSE $20,000" bg="#FF8A8A" />
    </AbsoluteFill>
  );
};

// 9-10: the parking lot at dusk. Her dad steps out of his car: it was HIS money.
const Dad: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1060, 520, 1.5), C(1060, 510, 1.6)], [S(9) + 0.7, C(1170, 520, 2.4), C(1170, 510, 2.6)], [S(10) - 0.1, C(880, 520, 2.4), C(880, 510, 2.7)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)" tint="#FF9E6B" tintO={0.16}>
        <Street t={t} light="red" dusk>
          <Car x={1360} y={985} t={0} flip />
          <Person x={1170} y={985} look={DAD} mood="angry" t={t} p={pose("hips", { turn: -0.5 })} flip lookX={0.7} {...say(t, "DAD")} seed={8} />
          <Person x={880} y={985} look={ME} mood={t < S(10) ? "shocked" : "shocked"} t={t} p={pose(t >= S(10) ? "shrug" : "stand", { turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} sweat />
        </Street>
      </VFrame>
      <Label t={t} at={S(9) + 0.1} until={S(9) + 0.7} y={1300} text="HER DAD" bg="#8FB7FF" />
      <BigWord t={t} at={F(9, 0.3)} text="HIS MONEY" c="#FF8A8A" top={420} size={130} />
    </AbsoluteFill>
  );
};

// 11-13: night. Mia walks up and holds out her own savings: "Now talk to me." "Hi." The vote rides these lines.
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  const w = ease(t, S(11) - 0.6, S(11) + 0.6), moving = w > 0 && w < 1;
  const cam = cuts(t, [[0, C(1000, 520, 1.5), C(1000, 510, 1.6)], [S(12) - 0.1, C(1110, 520, 2.4), C(1110, 510, 2.6)], [S(13) - 0.1, C(1000, 520, 1.9), C(1000, 510, 2.1)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.0)" tint="#7FA0FF" tintO={0.14}>
        <Street t={t} light="green" dusk>
          <Person x={1290 - w * 170} y={985} look={MIA} mood={t < S(12) ? "sad" : t < S(13) ? "determined" : "love"} t={t} p={moving ? pose(walk(t), { turn: -0.5 }) : pose(t >= S(12) && t < S(13) ? "holdUp" : "stand", { turn: -0.5 })} flip lookX={0.7} hold={t >= S(12) && t < S(13) ? <Cash n={6} /> : undefined} {...say(t, "MIA")} seed={4} />
          <Person x={880} y={985} look={ME} mood={at<Mood>(t, [[0, "sad"], [S(12), "shocked"], [S(13), "love"]])} t={t} p={pose("stand", { turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
        </Street>
      </VFrame>
      <Label t={t} at={S(12) + 0.2} until={S(13)} y={1300} text="HER OWN SAVINGS" bg="#FF9DC4" />
      <PlusMoney t={t} at={F(12, 0.4)} text="+$20,000" y={1180} />
      <Vote t={t} at={F(12, 0.7)} a={["KEEP ALL", "$61,000"]} b={["GIVE IT BACK", "talk to her"]} ca="#6BFFA6" cb="#FF9DC4" />
      <Follow t={t} at={S(13)} />
    </AbsoluteFill>
  );
};

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, flip: Flip, tempt: Tempt, dad: Dad, twist: Twist };
export const Short: React.FC = () => (
  <VShell titles={{ flip: "THAT NIGHT", tempt: "MONDAY", dad: "FRIDAY", twist: "LATER..." }} timeline={TL} name="away" shots={shots} colors={{ MIA: "#FFB3D1", YOU: "#8FB7FF", THEO: "#FFC27A", DAD: "#C9CED8" }} bg="#2A1E4A"
    hud={(t) => <><TopCounter t={t} label="MY MONEY" value={money(t)} moving={Math.abs(money(t + 0.05) - money(t)) > 1} />
      <div style={{ position: "absolute", top: 290, left: 0, right: 0, textAlign: "center", fontFamily: font, fontWeight: 700, fontSize: 28, color: "#FFFFFF", opacity: 0.55 }}>@lockedin.animatedstories</div></>} />
);
