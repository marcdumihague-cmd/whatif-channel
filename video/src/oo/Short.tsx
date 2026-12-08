// lockedin standalone: "My Crush Accidentally Sent Me $10,000" (1080x1920, full screen).
// Frame 1: Zoe in your face with her phone ("Send it back. Now."); a 24-hour clock; the flip in a card shop; the
// return with the $7,000 profit; twist: it was a test. Vote rides the last lines; no spoken outro.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/oops/timeline.json";
import lips from "../../public/oops/lips.json";
import { ease } from "../ll/kit";
import { keys, Person, pose, walk, Mood, Look, THEO, font } from "../v2/kit";
import { lines, at, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { PlusMoney, TopCounter, BigWord, HookCard, Vote, Follow, Label } from "../v2/shortkit";
import { Cafeteria, LunchTable, CardShop, Counter, Street } from "../tw/sets";

const TL = timeline as Timeline;
const { S, E, F, say } = lines(TL, lips);
export const DURATION = TL.duration;

const base = { pants: "#2B2F45", shoes: "#F2F4F8", iris: "#6B4A2E" };
const ME: Look = { ...base, skin: "#EFC2A0", hair: "#5A3A22", hairStyle: "messy", top: "#2FA36B", outfit: "hoodie" };
const ZOE: Look = { ...base, skin: "#C98B62", hair: "#2A1D17", hairStyle: "long", top: "#F2B33D", outfit: "jacket", under: "#FFFFFF", lashes: true, iris: "#5A3A22", pants: "#34405E" };

const money = (t: number) => keys(t, [[0, 0], [0.3, 0], [0.7, 10000], [F(5, 0.6), 10000], [F(5, 0.95), 17000], [S(7), 17000], [F(7, 0.6), 7000]]);
const hoursLeft = (t: number) => Math.max(2, Math.round(keys(t, [[S(3), 24], [E(5), 2]])));

const Phone: React.FC = () => <g transform="rotate(-6)"><rect x={-26} y={-46} width={52} height={92} rx={8} fill="#161A28" /><rect x={-21} y={-39} width={42} height={74} rx={4} fill="#6BFFA6" /><text x={0} y={4} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={13} fill="#0B0E1A">$10K</text></g>;
const Cash: React.FC<{ n?: number }> = ({ n = 1 }) => <g transform="rotate(-8)">{Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(0 ${-i * 9})`}><rect x={-38} y={-22} width={76} height={42} rx={4} fill="#5FBF6A" stroke="#2C6B34" strokeWidth={4} /><circle r={9} fill="#2C6B34" /></g>)}</g>;
const Slab: React.FC<{ x: number; c: string }> = ({ x, c }) => <g transform={`translate(${x} -40)`}><rect x={-30} y={-42} width={60} height={84} rx={6} fill="#E8ECF4" stroke="#0B0E1A" strokeWidth={3} /><rect x={-22} y={-24} width={44} height={58} rx={4} fill={c} /><rect x={-22} y={-36} width={44} height={8} fill="#D9434F" /></g>;
const Clock: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: "absolute", top: 520, left: 0, right: 0, textAlign: "center" }}>
    <span style={{ display: "inline-block", padding: "10px 28px", borderRadius: 16, background: "#0B0E1A", border: "5px solid #FF8A8A", fontFamily: font, fontWeight: 900, fontSize: 60, color: "#FF8A8A" }}>{hoursLeft(t)}:00:00 LEFT</span>
  </div>
);

// 0-3: cafeteria. Zoe shoves her phone at you: $10,000 sent by accident. You negotiate. The bank needs 24 hours.
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1000, 520, 1.5), C(1000, 510, 1.6)], [S(1) - 0.1, C(880, 520, 2.4), C(880, 510, 2.6)], [S(2) - 0.1, C(1110, 520, 2.4), C(1110, 510, 2.6)], [S(3) - 0.1, C(1000, 520, 1.5), C(1000, 510, 1.6)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)" tint="#FFC27A" tintO={0.1}>
        <Cafeteria t={t}>
          <Person x={1110} y={985} look={ZOE} mood={at<Mood>(t, [[0, "angry"], [S(2), "shocked"], [S(3), "angry"]])} t={t} p={pose(t < S(3) ? "holdUp" : "hips", { turn: -0.5 })} flip lookX={0.7} hold={t < S(3) ? <Phone /> : undefined} {...say(t, "ZOE")} seed={4} />
          <Person x={880} y={985} look={ME} mood={at<Mood>(t, [[0, "shocked"], [S(1), "smug"], [S(3), "happy"]])} t={t} p={pose(t >= S(1) && t < S(2) ? "shrug" : "stand", { turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
          <LunchTable x={1000} y={1060} />
        </Cafeteria>
      </VFrame>
      <HookCard t={t} l1="MY CRUSH SENT ME" l2="$10K BY ACCIDENT" until={S(1) - 0.1} top={380} c="#6BFFA6" />
      <PlusMoney t={t} at={0.4} text="+$10,000" y={1320} />
      {t >= S(3) && <Clock t={t} />}
    </AbsoluteFill>
  );
};

// 4-5: card shop. Theo: "Flip it." Graded cards bought in the morning, sold by 6: $17,000. The clock runs down.
const Flip: React.FC<ShotProps> = ({ t, t1 }) => {
  const n = Math.floor(keys(t, [[S(5), 0], [F(5, 0.6), 4]]));
  const cam = cuts(t, [[0, C(1000, 520, 1.5), C(1000, 510, 1.6)], [S(5) - 0.1, C(980, 520, 1.6), C(980, 510, 1.75)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)">
        <CardShop t={t}>
          <Person x={1150} y={985} look={THEO} mood={t < S(5) ? "determined" : "laugh"} t={t} p={pose(t < S(5) ? "hips" : "shrug", { turn: -0.5 })} flip lookX={0.7} {...say(t, "THEO")} seed={2} />
          <Person x={860} y={985} look={ME} mood={t < S(5) ? "nervous" : "happy"} t={t} p={pose("stand", { turn: 0.5 })} lookX={0.7} seed={1} />
          <Counter x={1000} y={1070} w={520}>{Array.from({ length: n }, (_, i) => <Slab key={i} x={-150 + i * 100} c={["#FFD24A", "#6FC2E8", "#FF8A5C", "#9A76CC"][i]} />)}</Counter>
        </CardShop>
      </VFrame>
      <Clock t={t} />
      <Label t={t} at={S(5) + 0.1} y={1300} text="GRADED CARDS: BUY 9 AM, SELL 6 PM" bg="#FFE14A" />
      <PlusMoney t={t} at={F(5, 0.9)} text="+$7,000" y={1180} />
    </AbsoluteFill>
  );
};

// 6-9: her porch at dusk. You hand back all $10,000 and keep the $7,000 profit: "Dinner's on me?"
const Deal: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1000, 520, 1.5), C(1000, 510, 1.6)], [S(7) - 0.1, C(1000, 520, 1.8), C(1000, 510, 1.95)], [S(8) - 0.1, C(1110, 520, 2.4), C(1110, 510, 2.6)], [S(9) - 0.1, C(880, 520, 2.4), C(880, 510, 2.6)]], t1);
  const given = t >= F(7, 0.5);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)" tint="#FF9E6B" tintO={0.14}>
        <Street t={t} light="red" dusk>
          <Person x={1110} y={985} look={ZOE} mood={at<Mood>(t, [[0, "angry"], [S(8), "smug"], [S(9), "shocked"]])} t={t} p={pose(given && t < S(8) ? "hold" : "hips", { turn: -0.5 })} flip lookX={0.7} hold={given && t < S(8) ? <Cash n={6} /> : undefined} {...say(t, "ZOE")} seed={4} />
          <Person x={880} y={985} look={ME} mood={at<Mood>(t, [[0, "smug"], [S(8), "nervous"], [S(9), "love"]])} t={t} p={pose(!given && t >= S(7) ? "hold" : "stand", { turn: 0.5 })} lookX={0.7} hold={!given && t >= S(7) ? <Cash n={6} /> : undefined} {...say(t, "YOU")} seed={1} />
        </Street>
      </VFrame>
      {t < E(6) && <Clock t={t} />}
      <Label t={t} at={F(7, 0.5)} until={S(9)} y={1300} text="HER $10,000: BACK" bg="#6BFFA6" />
      <BigWord t={t} at={F(9, 0.2)} text="YOU KEEP $7,000" c="#6BFFA6" top={420} size={100} />
    </AbsoluteFill>
  );
};

// 10-13: night, same street. "It wasn't an accident." "Did I pass?" "Pick me up at 8."
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1110, 520, 2.4), C(1110, 510, 2.6)], [S(12) - 0.1, C(880, 520, 2.4), C(880, 510, 2.6)], [S(13) - 0.1, C(1000, 520, 1.8), C(1000, 510, 2.0)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.0)" tint="#7FA0FF" tintO={0.14}>
        <Street t={t} light="green" dusk>
          <Person x={1110} y={985} look={ZOE} mood={t < S(13) ? "smug" : "love"} t={t} p={pose("hips", { turn: -0.5 })} flip lookX={0.7} {...say(t, "ZOE")} seed={4} />
          <Person x={880} y={985} look={ME} mood={t < S(12) ? "shocked" : t < S(13) ? "nervous" : "love"} t={t} p={pose(t >= S(12) && t < S(13) ? "shrug" : "stand", { turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
        </Street>
      </VFrame>
      {t < F(12, 0.5) && <BigWord t={t} at={F(11, 0.3)} text="IT WAS A TEST" c="#FFB3D1" top={420} size={110} />}
      <Vote t={t} at={F(12, 0.5)} a={["KEEP THE", "$7,000"]} b={["SPLIT IT", "with her"]} ca="#6BFFA6" cb="#FFB3D1" />
      <Follow t={t} at={S(13)} />
    </AbsoluteFill>
  );
};

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, flip: Flip, deal: Deal, twist: Twist };
export const Short: React.FC = () => (
  <VShell titles={{ flip: "NEXT MORNING", deal: "22 HOURS LATER" }} timeline={TL} name="oops" shots={shots} colors={{ ZOE: "#FFD27A", YOU: "#8FE0B0", THEO: "#FFC27A" }} bg="#2A1E4A"
    hud={(t) => <><TopCounter t={t} label="MY MONEY" value={money(t)} moving={Math.abs(money(t + 0.05) - money(t)) > 1} />
      <div style={{ position: "absolute", top: 290, left: 0, right: 0, textAlign: "center", fontFamily: font, fontWeight: 700, fontSize: 28, color: "#FFFFFF", opacity: 0.55 }}>@lockedin.animatedstories</div></>} />
);
