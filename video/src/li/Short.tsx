// Standalone Short: "What If You Got $100 Every Time Someone Lied to You?" (1080x1920, ~55 s).
// Every lie pops "+$100" and the top counter climbs; the twist is that the crush's "I don't like you" pays.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/lies/timeline.json";
import lips from "../../public/lies/lips.json";
import { keys, Person, pose, walk, Mood, YOU, THEO, AVA, MOM, TEACHER, Look, Tag } from "../v2/kit";
import { lines, at, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { PlusMoney, TopCounter, BandCard, BigWord } from "../v2/shortkit";
import { Kitchen, Hallway, Classroom, Bedroom, Desk } from "../tw/sets";
import { CashPile } from "../mi/sets";

const TL = timeline as Timeline;
const { S, E, F, find, say } = lines(TL, lips);
export const DURATION = TL.duration;
const DAD: Look = { skin: "#F0BE9C", hair: "#3A2A24", hairStyle: "buzz", beard: "#3A2A24", top: "#5E7A9A", outfit: "tee", pants: "#3A4868", shoes: "#2A2D3C", iris: "#4E7A4A", tall: 1.08 };
const pays: [number, number][] = [[F(0, 0.75), 100], [F(3, 0.1), 200], [F(4, 0.7), 300], [F(6, 0.1), 500], [F(8, 0.25), 4700], [F(11, 0.5), 4900]];
const total = (t: number) => keys(t, pays.flatMap(([x, v], i) => [[x - 0.01, i ? pays[i - 1][1] : 0], [x + 0.4, v]] as [number, number][]));
const pops = (t: number) => pays.map(([x], i) => <PlusMoney key={i} t={t} at={x} text={i === 4 ? "$4,700" : i === 1 || i === 3 || i === 5 ? (i === 1 ? "+$100" : "+$200") : "+$100"} />);

const Hook: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(1000, 520, 1.7), C(1000, 510, 1.9)], [S(1) - 0.1, C(960, 560, 1.15)]], t1)} filter="saturate(1.1)" tint="#FFC27A">
      <Kitchen t={t}>
        <Person x={1180} y={985} look={MOM} mood="happy" t={t} p={pose("point", { turn: -0.5, aR: 70 })} flip lookX={0.7} seed={4} />
        <Person x={820} y={985} look={YOU} mood={t > F(0, 0.7) ? "shocked" : "deadpan"} t={t} p={pose(t > F(0, 0.75) ? "holdUp" : "stand", { turn: 0.5, aR: 120 })} lookX={0.7} seed={1} hold={t > F(0, 0.75) ? <g transform="rotate(-14)"><rect x={-46} y={-62} width={92} height={42} rx={4} fill="#7BC98A" stroke="#2F7A4A" strokeWidth={4} /></g> : undefined} />
        <Tag t={t} at={0.2} until={F(0, 0.7)} x={820} y={330} text="TERRIBLE HAIRCUT" bg="#FF8A8A" size={44} />
      </Kitchen>
    </VFrame>
  </AbsoluteFill>
);
const Day: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(4) - 0.1) return (
    <VFrame t={t} cam={cuts(t, [[0, C(1180, 520, 1.6), C(1180, 500, 1.8)], [S(3) - 0.1, C(980, 560, 1.1)]], S(4))}>
      <Hallway t={t}><Person x={1180} y={985} look={THEO} mood="smug" t={t} p={pose("hips", { turn: -0.5 })} flip lookX={0.7} {...say(t, "THEO")} seed={2} /><Person x={780} y={985} look={YOU} mood="deadpan" t={t} p={pose({ turn: 0.5 })} lookX={0.7} seed={1} /></Hallway>
    </VFrame>);
  if (t < S(5) - 0.1) return (
    <VFrame t={t} cam={cuts(t, [[0, C(960, 520, 1.15), C(1000, 520, 1.25)]], S(5))}>
      <Classroom t={t}><Person x={1150} y={985} look={TEACHER} mood="happy" t={t} p={pose("point", { turn: -0.5 })} flip seed={7} /><Person x={760} y={1094} look={YOU} mood="smug" t={t} p={pose("write", { turn: 0.3 })} shadow={false} seed={1} /><Desk x={780} y={990} /></Classroom>
    </VFrame>);
  return (
    <VFrame t={t} cam={cuts(t, [[0, C(1180, 500, 1.7), C(1180, 490, 1.9)], [S(6) - 0.1, C(980, 560, 1.12)]], t1)} filter="saturate(1.1)" tint="#FFC27A">
      <Kitchen t={t}><Person x={1180} y={985} look={DAD} mood="angry" t={t} p={pose("hips", { turn: -0.5 })} flip lookX={0.7} {...say(t, "DAD")} seed={8} /><Person x={780} y={985} look={YOU} mood="nervous" t={t} p={pose({ turn: 0.5 })} lookX={0.7} seed={1} /></Kitchen>
    </VFrame>);
};
const Fact: React.FC<ShotProps> = ({ t, t0 }) => (
  <BandCard t={t} at={t0 + 0.1}>
    <div style={{ fontSize: 40, color: "#8A6A3C", letterSpacing: 4 }}>2010 · 1,000 AMERICANS</div>
    <div style={{ fontSize: 120, color: "#C2464E", lineHeight: 1 }}>1–2 LIES</div>
    <div style={{ fontSize: 60, color: "#3A3F52" }}>A DAY, ON AVERAGE</div>
    <div style={{ fontSize: 28, color: "#8A6A3C", fontWeight: 700 }}>Serota, Levine &amp; Boster (2010)</div>
  </BandCard>
);
const Rich: React.FC<ShotProps> = ({ t, t1 }) => (
  <VFrame t={t} cam={cuts(t, [[0, C(760, 640, 1.3), C(760, 640, 1.5)]], t1)}>
    <Bedroom t={t} clock="5:00" day="FRIDAY"><CashPile x={640} y={830} n={20} s={1} glow /><Person x={1000} y={985} look={YOU} mood="worried" t={t} p={pose("shrug", { turn: -0.4 })} flip lookX={0.6} lookY={0.4} seed={1} /><Tag t={t} at={F(8, 0.6)} x={820} y={340} text="TRUST: 0" bg="#FF8A8A" size={56} /></Bedroom>
  </VFrame>
);
const Ava: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = find("Then Ava walks"), no = find("Just so you know");
  const walkIn = Math.min(1, (t - S(a)) / Math.max(0.4, E(a) - S(a)));
  const cam = cuts(t, [[0, C(980, 560, 1.12)], [S(no) - 0.1, C(1180, 520, 2.2), C(1180, 510, 2.5)], [S(no + 1) - 0.1, C(800, 560, 1.8)], [S(no + 2) - 0.1, C(780, 520, 2.3)], [S(no + 3) - 0.1, C(1180, 520, 2.3)], [S(no + 4) - 0.1, C(980, 560, 1.3)]], t1);
  return (
    <VFrame t={t} cam={cam}>
      <Hallway t={t}>
        <Person x={1180 + (1 - walkIn) * 500} y={985} look={AVA} mood={at<Mood>(t, [[0, "neutral"], [S(no), "deadpan"], [S(no + 3), "love"]])} t={t} p={walkIn < 1 ? pose(walk(t), { turn: -0.6 }) : pose(t >= S(no + 3) ? "holdBoth" : "hips", { turn: -0.5 })} flip lookX={0.7} {...say(t, "AVA")} seed={3} />
        <Person x={780} y={985} look={YOU} mood={at<Mood>(t, [[0, "nervous"], [F(no + 1, 0.4), "shocked"], [S(no + 2), "smug"], [S(no + 4), "love"]])} t={t} p={pose(t > F(no + 1, 0.4) && t < S(no + 2) ? "holdUp" : "stand", { turn: 0.5, aR: 120 })} lookX={0.7} {...say(t, "YOU")} seed={1} hold={t > F(no + 1, 0.4) && t < S(no + 2) ? <g transform="rotate(-14)"><rect x={-46} y={-62} width={92} height={42} rx={4} fill="#7BC98A" stroke="#2F7A4A" strokeWidth={4} /><rect x={-40} y={-56} width={92} height={42} rx={4} fill="#7BC98A" stroke="#2F7A4A" strokeWidth={4} /></g> : undefined} />
      </Hallway>
    </VFrame>
  );
};
const End: React.FC<ShotProps> = ({ t, t0 }) => (
  <BandCard t={t} at={t0 + 0.1} bg="#11131E">
    <div style={{ fontSize: 96, color: "#FFFFFF", lineHeight: 1.05 }}>WHO WOULD<br />MAKE YOU<br /><span style={{ color: "#6BFFA6" }}>RICH FIRST?</span></div>
  </BandCard>
);
const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, day: Day, fact: Fact, rich: Rich, ava: Ava, end: End };
export const Short: React.FC = () => (
  <VShell titles={{ day: "MONDAY", rich: "FRIDAY", ava: "THEN AVA..." }} timeline={TL} name="lies" shots={shots} colors={{ THEO: "#FFB37A", YOU: "#7FE3DD", AVA: "#C9B0FF", DAD: "#9FC8FF" }} bg="#0E3A22"
    hud={(t, scene) => <>
      {scene !== "end" && <TopCounter t={t} label="$100 PER LIE" value={total(t)} moving={Math.abs(total(t + 0.05) - total(t)) > 1} />}
      {pops(t)}
      {scene !== "end" && <BigWord t={t} at={S(find("0 dollars."))} text="$0" c="#FF8AB0" top={1180} size={260} />}
    </>} />
);
