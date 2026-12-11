// lockedin standalone: "Last Hand on the Car Wins It (My Crush Was Next to Me)" (1080x1920, full screen).
// Frame 1: a crowd with hands on a car, the prize counter jumps to $200,000 in the first second (first-second rule).
// Night: Theo drops out, then it's you and Zara; you let go for her "mom's rent". Twist: she gives you half, her mom
// owns the building.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/car/timeline.json";
import lips from "../../public/car/lips.json";
import { keys, Person, pose, Mood, Look, THEO, font } from "../v2/kit";
import { lines, at, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { PlusMoney, TopCounter, BigWord, HookCard, Vote, Follow, Label } from "../v2/shortkit";
import { Street, Car, Cafeteria, LunchTable } from "../tw/sets";

const TL = timeline as Timeline;
const { S, E, F, say } = lines(TL, lips);
export const DURATION = TL.duration;

const base = { pants: "#2B2F45", shoes: "#F2F4F8", iris: "#6B4A2E" };
const ME: Look = { ...base, skin: "#EFC2A0", hair: "#C9772E", hairStyle: "messy", top: "#3F7FE0", outfit: "hoodie" };
const ZARA: Look = { ...base, skin: "#8A5A3C", hair: "#1D1614", hairStyle: "long", top: "#F2B33D", outfit: "jacket", under: "#FFFFFF", lashes: true, iris: "#5A3A22", pants: "#34405E" };
const HOST: Look = { ...base, skin: "#E8B48E", hair: "#2A1D17", hairStyle: "slick", top: "#1F2433", outfit: "suit", under: "#FF6B6B", tall: 1.08, pants: "#1F2433", shoes: "#15161F" };
const EXTRA: Look[] = [
  { ...base, skin: "#C98B62", hair: "#2A1D17", hairStyle: "curly", top: "#9A76CC", outfit: "tee" },
  { ...base, skin: "#F1C9A8", hair: "#7A3B1E", hairStyle: "bob", top: "#5FBF6A", outfit: "hoodie", lashes: true },
];

const money = (t: number) => keys(t, [[0, 0], [0.3, 0], [0.7, 200000], [F(7, 0.3), 200000], [F(7, 0.8), 0], [F(9, 0.4), 0], [F(9, 0.8), 100000]]);
const label = (t: number) => (t < S(7) ? "THE PRIZE" : "MY MONEY");
const Hours: React.FC<{ h: number }> = ({ h }) => (
  <div style={{ position: "absolute", top: 520, left: 0, right: 0, textAlign: "center" }}>
    <span style={{ display: "inline-block", padding: "10px 28px", borderRadius: 16, background: "#0B0E1A", border: "5px solid #FFE14A", fontFamily: font, fontWeight: 900, fontSize: 56, color: "#FFE14A" }}>HOUR {h}</span>
  </div>
);
const Cash: React.FC<{ n?: number }> = ({ n = 1 }) => <g transform="rotate(-8)">{Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(0 ${-i * 9})`}><rect x={-38} y={-22} width={76} height={42} rx={4} fill="#5FBF6A" stroke="#2C6B34" strokeWidth={4} /><circle r={9} fill="#2C6B34" /></g>)}</g>;
const touch = pose("reach", { turn: 0.5 });

// 0-2: the car lot. Everyone's hand on the car; Zara tries to buy you off.
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1010, 520, 1.45), C(1010, 510, 1.55)], [S(1) - 0.1, C(1140, 520, 2.4), C(1140, 510, 2.6)], [S(2) - 0.1, C(880, 520, 2.4), C(880, 510, 2.6)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)">
        <Street t={t} light="green">
          <Person x={1400} y={985} look={HOST} mood="happy" t={t} p={pose(t < S(1) ? "cheer" : "point", { turn: -0.5 })} flip lookX={0.7} {...say(t, "HOST")} seed={5} />
          <Person x={700} y={975} look={EXTRA[0]} mood="determined" t={t} p={touch} lookX={0.7} seed={7} />
          <Person x={1290} y={975} look={EXTRA[1]} mood="nervous" t={t} p={pose("reach", { turn: -0.5 })} flip lookX={0.7} seed={8} />
          <Person x={880} y={985} look={ME} mood={at<Mood>(t, [[0, "determined"], [S(1), "nervous"], [S(2), "smug"]])} t={t} p={touch} lookX={0.7} {...say(t, "YOU")} seed={1} />
          <Person x={1140} y={985} look={ZARA} mood={at<Mood>(t, [[0, "determined"], [S(1), "smug"], [S(2), "angry"]])} t={t} p={pose("reach", { turn: -0.5 })} flip lookX={0.7} {...say(t, "ZARA")} seed={4} />
          <g transform="translate(1010 1010) scale(1.35)"><Car x={0} y={0} t={0} /></g>
        </Street>
      </VFrame>
      <HookCard t={t} l1="LAST HAND ON THE CAR" l2="WINS $200,000" until={S(1) - 0.1} top={380} c="#6BFFA6" />
      <PlusMoney t={t} at={0.4} text="$200,000" y={1320} c="#6BFFA6" />
      <Label t={t} at={S(1) + 0.1} until={S(2)} y={1300} text="ZARA: MY CRUSH" bg="#FFB3D1" />
    </AbsoluteFill>
  );
};

// 3-6: night. Hour 20: Theo drops. Hour 31: just you and Zara, her "mom's rent".
const Night: React.FC<ShotProps> = ({ t, t1 }) => {
  const theoOut = t >= F(4, 0.7);
  const two = t >= S(5);
  const cam = cuts(t, [[0, C(1010, 520, 1.45), C(1010, 510, 1.55)], [S(4) - 0.1, C(1290, 520, 2.4), C(1290, 510, 2.6)], [S(5) - 0.1, C(1010, 520, 1.6), C(1010, 510, 1.75)], [S(6) - 0.1, C(1140, 520, 2.4), C(1140, 510, 2.6)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(0.95)" tint="#4A5FC0" tintO={0.22}>
        <Street t={t} light="red" dusk>
          {!two && <Person x={1290} y={theoOut ? 1010 : 975} look={THEO} mood={theoOut ? "sleepy" : "sad"} t={t} p={theoOut ? pose("slump", { turn: -0.5 }) : pose("reach", { turn: -0.5 })} flip lookX={0.7} {...say(t, "THEO")} seed={2} />}
          <Person x={880} y={985} look={ME} mood={at<Mood>(t, [[0, "sleepy"], [S(4), "worried"], [S(5), "determined"], [S(6), "worried"]])} t={t} p={touch} lookX={0.7} {...say(t, "YOU")} seed={1} />
          <Person x={1140} y={985} look={ZARA} mood={t < S(6) ? "determined" : "sad"} t={t} p={pose("reach", { turn: -0.5 })} flip lookX={0.7} {...say(t, "ZARA")} seed={4} />
          <g transform="translate(1010 1010) scale(1.35)"><Car x={0} y={0} t={0} /></g>
        </Street>
      </VFrame>
      <Hours h={t < S(5) ? 20 : 31} />
      <Label t={t} at={S(3) + 0.2} until={S(4)} y={1300} text="47 PEOPLE GAVE UP" bg="#FFE14A" />
      {theoOut && !two && <Label t={t} at={F(4, 0.7)} y={1300} text="THEO: OUT" bg="#FF8A8A" />}
      <Label t={t} at={S(6) + 0.2} y={1300} text="HER MOM'S RENT?" bg="#FFB3D1" />
    </AbsoluteFill>
  );
};

// 7-8: dawn. You let go; she wins.
const LetGo: React.FC<ShotProps> = ({ t, t1 }) => {
  const off = t >= F(7, 0.3);
  const cam = cuts(t, [[0, C(880, 520, 2.2), C(880, 510, 2.4)], [S(8) - 0.1, C(1100, 520, 1.5), C(1100, 510, 1.6)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.05)" tint="#FFB38A" tintO={0.14}>
        <Street t={t} light="green" dusk>
          <Person x={1400} y={985} look={HOST} mood="happy" t={t} p={pose(t >= S(8) ? "cheer" : "stand", { turn: -0.5 })} flip lookX={0.7} {...say(t, "HOST")} seed={5} />
          <Person x={off ? 820 : 880} y={985} look={ME} mood={off ? "sad" : "worried"} t={t} p={off ? pose("stand", { turn: 0.5 }) : touch} lookX={0.7} seed={1} />
          <Person x={1140} y={985} look={ZARA} mood={t >= S(8) ? "laugh" : "shocked"} t={t} p={pose(t >= S(8) ? "cheer" : "reach", { turn: -0.5 })} flip lookX={0.7} seed={4} />
          <g transform="translate(1010 1010) scale(1.35)"><Car x={0} y={0} t={0} /></g>
        </Street>
      </VFrame>
      <BigWord t={t} at={F(7, 0.3)} text="YOU LET GO" c="#FF8A8A" top={420} size={110} />
      <PlusMoney t={t} at={F(7, 0.6)} text="-$200,000" y={1180} c="#FF6B6B" />
      <Label t={t} at={S(8) + 0.1} y={1300} text="WINNER: ZARA" bg="#FFE14A" />
    </AbsoluteFill>
  );
};

// 9-11: the cafeteria, next week. She hands you $100,000. Her mom owns the building.
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  const given = t >= F(9, 0.5);
  const cam = cuts(t, [[0, C(1010, 520, 1.6), C(1010, 510, 1.75)], [S(10) - 0.1, C(880, 520, 2.4), C(880, 510, 2.6)], [S(11) - 0.1, C(1010, 520, 1.6), C(1010, 510, 1.75)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)" tint="#FFC27A" tintO={0.08}>
        <Cafeteria t={t}>
          <Person x={1140} y={985} look={ZARA} mood={t < S(11) ? "happy" : "smug"} t={t} p={pose(!given ? "holdUp" : "hips", { turn: -0.5 })} flip lookX={0.7} hold={!given ? <Cash n={8} /> : undefined} {...say(t, "ZARA")} seed={4} />
          <Person x={880} y={985} look={ME} mood={at<Mood>(t, [[0, "shocked"], [S(10), "nervous"], [S(11), "shocked"], [F(11, 0.8), "love"]])} t={t} p={pose(given ? "holdUp" : "stand", { turn: 0.5 })} lookX={0.7} hold={given ? <Cash n={8} /> : undefined} {...say(t, "YOU")} seed={1} />
          <LunchTable x={1010} y={1060} />
        </Cafeteria>
      </VFrame>
      <PlusMoney t={t} at={F(9, 0.6)} text="+$100,000" y={1180} />
      {t < F(10, 0.5) && <Label t={t} at={F(9, 0.2)} y={1300} text="SOLD THE CAR: $200,000" bg="#6BFFA6" />}
      {t >= S(11) && <BigWord t={t} at={F(11, 0.3)} text="HER MOM OWNS THE BUILDING" c="#FFB3D1" top={420} size={74} />}
      <Vote t={t} at={F(10, 0.6)} top={t >= S(11) ? 560 : 360} a={["KEEP THE", "$100,000"]} b={["TAKE HER OUT", "with it"]} ca="#6BFFA6" cb="#FFB3D1" />
      <Follow t={t} at={S(11)} top={t >= S(11) ? 810 : 610} />
    </AbsoluteFill>
  );
};

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, night: Night, letgo: LetGo, twist: Twist };
export const Short: React.FC = () => (
  <VShell titles={{ night: "THAT NIGHT", letgo: "HOUR 31", twist: "1 WEEK LATER" }} timeline={TL} name="car" shots={shots} colors={{ HOST: "#FFE14A", YOU: "#8FB8FF", THEO: "#FFC27A", ZARA: "#FFB3D1" }} bg="#1A1040"
    hud={(t) => <><TopCounter t={t} label={label(t)} value={money(t)} moving={Math.abs(money(t + 0.05) - money(t)) > 1} />
      <div style={{ position: "absolute", top: 290, left: 0, right: 0, textAlign: "center", fontFamily: font, fontWeight: 700, fontSize: 28, color: "#FFFFFF", opacity: 0.55 }}>@lockedin.animatedstories</div></>} />
);
