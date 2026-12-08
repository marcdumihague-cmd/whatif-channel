// lockedin standalone: "My Crush Gave Me 24 Hours to Make $10,000" (1080x1920, full screen).
// The oops pattern (best lockedin start, 2026-12-08): crush in frame 1 saying line 1, a ticking countdown on screen the
// whole time, a money counter that climbs, crashes and recovers. Test: a spoken follow reason as the last line.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/clock/timeline.json";
import lips from "../../public/clock/lips.json";
import { keys, Person, pose, Mood, Look, THEO, font } from "../v2/kit";
import { lines, at, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { PlusMoney, TopCounter, BigWord, HookCard, Vote, Follow, Label } from "../v2/shortkit";
import { Hallway, Bedroom, Street } from "../tw/sets";

const TL = timeline as Timeline;
const { S, E, F, say } = lines(TL, lips);
export const DURATION = TL.duration;

const base = { pants: "#2B2F45", shoes: "#F2F4F8", iris: "#6B4A2E" };
const ME: Look = { ...base, skin: "#F0BE9C", hair: "#C9772E", hairStyle: "messy", top: "#7A5CE0", outfit: "hoodie" };
const ELLA: Look = { ...base, skin: "#8A5A3C", hair: "#1D1614", hairStyle: "bob", top: "#FF6B6B", outfit: "jacket", under: "#FFFFFF", lashes: true, iris: "#5A3A22", pants: "#2E3550" };

const money = (t: number) => keys(t, [[0, 37], [F(4, 0.4), 37], [F(4, 0.8), 437], [F(5, 0.5), 437], [F(5, 0.95), 4200], [F(6, 0.6), 4200], [F(6, 0.9), 1200], [F(8, 0.3), 1200], [F(9, 0.3), 10400]]);
const left = (t: number) => Math.round(keys(t, [[0, 86400], [S(3), 86400], [E(5), 43200], [S(6), 39600], [F(8, 0.5), 21600], [F(8, 0.98), 3600], [S(9), 4]]));
const hms = (s: number) => [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map((n) => String(n).padStart(2, "0")).join(":");

const Clock: React.FC<{ t: number }> = ({ t }) => {
  const s = left(t), red = s < 3 * 3600;
  return (
    <div style={{ position: "absolute", top: 520, left: 0, right: 0, textAlign: "center" }}>
      <span style={{ display: "inline-block", padding: "10px 28px", borderRadius: 16, background: "#0B0E1A", border: `5px solid ${red ? "#FF5C5C" : "#FFE14A"}`, fontFamily: font, fontWeight: 900, fontSize: 60, color: red ? "#FF5C5C" : "#FFE14A", transform: `scale(${red ? 1 + 0.05 * Math.sin(t * 12) : 1})` }}>{hms(s)} LEFT</span>
    </div>
  );
};
const Cash: React.FC<{ n?: number }> = ({ n = 1 }) => <g transform="rotate(-8)">{Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(0 ${-i * 9})`}><rect x={-38} y={-22} width={76} height={42} rx={4} fill="#5FBF6A" stroke="#2C6B34" strokeWidth={4} /><circle r={9} fill="#2C6B34" /></g>)}</g>;
const Phone: React.FC<{ live?: boolean }> = ({ live }) => <g transform="rotate(-6)"><rect x={-26} y={-46} width={52} height={92} rx={8} fill="#161A28" /><rect x={-21} y={-39} width={42} height={74} rx={4} fill={live ? "#FF5C8A" : "#7FB8FF"} />{live && <text x={0} y={4} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={14} fill="#FFFFFF">LIVE</text>}</g>;
const Bike: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x} ${y})`} stroke="#0B0E1A" strokeWidth={8} fill="none"><circle cx={-70} cy={-50} r={50} /><circle cx={70} cy={-50} r={50} /><path d="M -70 -50 L -10 -130 L 50 -130 L 70 -50 M -10 -130 L 10 -50 L -70 -50 M 50 -130 L 40 -160" stroke="#E2513F" /></g>;
const Box: React.FC<{ x: number; y: number; c: string }> = ({ x, y, c }) => <g transform={`translate(${x} ${y})`}><rect x={-60} y={-50} width={120} height={50} rx={4} fill={c} stroke="#0B0E1A" strokeWidth={4} /><rect x={-60} y={-50} width={120} height={12} fill="#FFFFFF" opacity={0.35} /></g>;

// 0-3: hallway. Ella gives the deadline face to face; the clock starts.
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1000, 520, 1.5), C(1000, 510, 1.6)], [S(1) - 0.1, C(880, 520, 2.4), C(880, 510, 2.6)], [S(2) - 0.1, C(1110, 520, 2.4), C(1110, 510, 2.6)], [S(3) - 0.1, C(1000, 520, 1.5), C(1000, 510, 1.6)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)">
        <Hallway t={t}>
          <Person x={1110} y={985} look={ELLA} mood={at<Mood>(t, [[0, "determined"], [S(2), "smug"], [S(3), "neutral"]])} t={t} p={pose("hips", { turn: -0.5 })} flip lookX={0.7} {...say(t, "ELLA")} seed={4} />
          <Person x={880} y={985} look={ME} mood={at<Mood>(t, [[0, "shocked"], [S(1), "deadpan"], [S(3), "nervous"]])} t={t} p={pose(t >= S(1) && t < S(2) ? "shrug" : "stand", { turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} sweat={t >= S(3)} />
        </Hallway>
      </VFrame>
      <HookCard t={t} l1="MY CRUSH GAVE ME" l2="24 HRS FOR $10K" until={S(1) - 0.1} top={380} c="#FFE14A" />
      {t >= S(2) && <Clock t={t} />}
      <Label t={t} at={S(3) + 0.2} y={1300} text="ALL YOU HAVE: $37 + A BIKE" bg="#FFE14A" />
    </AbsoluteFill>
  );
};

// 4-5: the bike sells on the street; then your bedroom fills with garage-sale boxes, resold by midnight.
const Sell: React.FC<ShotProps> = ({ t, t1 }) => {
  const room = t >= S(5) - 0.1;
  const n = Math.floor(keys(t, [[S(5), 0], [F(5, 0.8), 5]]));
  const cam = cuts(t, [[0, C(1000, 520, 1.5), C(1000, 510, 1.6)], [S(5) - 0.1, C(1000, 520, 1.5), C(1000, 510, 1.65)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)" tint={room ? "#7FA0FF" : "#FFC27A"} tintO={0.1}>
        {!room ? <Street t={t} light="green">
          <Bike x={1150} y={985} />
          <Person x={880} y={985} look={ME} mood="happy" t={t} p={pose("holdUp", { turn: 0.5 })} lookX={0.7} hold={<Cash n={2} />} {...say(t, "YOU")} seed={1} />
        </Street> : <Bedroom t={t} clock="11:58" day="FRI" night>
          <Person x={860} y={985} look={ME} mood="determined" t={t} p={pose("holdUp", { turn: 0.5 })} lookX={0.7} hold={<Phone />} seed={1} />
          {Array.from({ length: n }, (_, i) => <Box key={i} x={1080 + (i % 2) * 40} y={985 - i * 52} c={["#E2A53C", "#5E78C9", "#D9607A", "#5FA86A", "#9A76CC"][i]} />)}
        </Bedroom>}
      </VFrame>
      <Clock t={t} />
      <PlusMoney t={t} at={F(4, 0.7)} text="+$400" y={1180} />
      <Label t={t} at={S(5) + 0.2} y={1300} text="GARAGE SALES → RESOLD ONLINE" bg="#FFE14A" />
      <PlusMoney t={t} at={F(5, 0.9)} text="+$3,800" y={1180} />
    </AbsoluteFill>
  );
};

// 6-8: bedroom, night. Theo: the buyer reversed the payment (-$3,000). Then you go live and sell everything.
const Crash: React.FC<ShotProps> = ({ t, t1 }) => {
  const live = t >= S(8);
  const cam = cuts(t, [[0, C(1000, 520, 1.5), C(1000, 510, 1.6)], [S(7) - 0.1, C(880, 520, 2.4), C(880, 510, 2.6)], [S(8) - 0.1, C(1000, 520, 1.5), C(1000, 510, 1.65)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.0)" tint="#7FA0FF" tintO={0.16}>
        <Bedroom t={t} clock="6:02" day="SAT" night>
          <Person x={1130} y={985} look={THEO} mood={live ? "laugh" : "shocked"} t={t} p={pose(live ? "hips" : "holdUp", { turn: -0.5 })} flip lookX={0.7} hold={live ? undefined : <Phone />} {...say(t, "THEO")} seed={2} />
          <Person x={880} y={985} look={ME} mood={at<Mood>(t, [[0, "shocked"], [S(7), "cry"], [S(8), "determined"]])} t={t} p={pose(live ? "holdUp" : "stand", { turn: 0.5 })} lookX={0.7} hold={live ? <Phone live /> : undefined} {...say(t, "YOU")} seed={1} sweat />
        </Bedroom>
      </VFrame>
      <Clock t={t} />
      {t >= F(6, 0.6) && t < S(8) && <BigWord t={t} at={F(6, 0.6)} text="-$3,000" c="#FF5C5C" top={640} size={150} />}
      <Label t={t} at={S(8) + 0.3} y={1300} text="LIVE: SELLING EVERYTHING I OWN" bg="#FF9DC4" />
    </AbsoluteFill>
  );
};

// 9-13: hallway, 4 seconds left. $10,400 in your hands. "I was never going out with Chase." The vote + follow line.
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1000, 520, 1.5), C(1000, 510, 1.6)], [S(10) - 0.1, C(1110, 520, 2.4), C(1110, 510, 2.6)], [S(11) - 0.1, C(880, 520, 2.4), C(880, 510, 2.6)], [S(12) - 0.1, C(1000, 520, 1.8), C(1000, 510, 2.0)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)">
        <Hallway t={t}>
          <Person x={1110} y={985} look={ELLA} mood={t < S(10) ? "shocked" : t < S(12) ? "smug" : "love"} t={t} p={pose("hips", { turn: -0.5 })} flip lookX={0.7} {...say(t, "ELLA")} seed={4} />
          <Person x={880} y={985} look={ME} mood={at<Mood>(t, [[0, "happy"], [S(10), "shocked"], [S(12), "love"]])} t={t} p={pose(t < S(10) ? "holdUp" : "stand", { turn: 0.5 })} lookX={0.7} hold={t < S(10) ? <Cash n={8} /> : undefined} {...say(t, "YOU")} seed={1} />
        </Hallway>
      </VFrame>
      {t < S(10) && <Clock t={t} />}
      <PlusMoney t={t} at={F(9, 0.3)} text="+$9,200" y={1180} />
      <Vote t={t} at={F(12, 0.3)} a={["KEEP THE", "$10,400"]} b={["TAKE HER OUT", "with it"]} ca="#6BFFA6" cb="#FFB3B3" />
      <Follow t={t} at={S(13)} />
    </AbsoluteFill>
  );
};

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, sell: Sell, crash: Crash, twist: Twist };
export const Short: React.FC = () => (
  <VShell titles={{ sell: "HOUR 1", crash: "HOUR 13", twist: "HOUR 24" }} timeline={TL} name="clock" shots={shots} colors={{ ELLA: "#FFB3B3", YOU: "#C9B0FF", THEO: "#FFC27A" }} bg="#2A1E4A"
    hud={(t) => <><TopCounter t={t} label="MY MONEY" value={money(t)} moving={Math.abs(money(t + 0.05) - money(t)) > 1} />
      <div style={{ position: "absolute", top: 290, left: 0, right: 0, textAlign: "center", fontFamily: font, fontWeight: 700, fontSize: 28, color: "#FFFFFF", opacity: 0.55 }}>@lockedin.animatedstories</div></>} />
);
