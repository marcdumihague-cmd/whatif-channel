// Standalone Short: "$1,000 Every Time You Embarrass Yourself in Front of Your Crush" (1080x1920, full screen).
// Frame 1: you flat on the hallway floor, books flying, +$1,000. Class ("Mom"), lunch (the wave, the song), then
// Theo's phone: she has been filming you all week.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/cringe/timeline.json";
import lips from "../../public/cringe/lips.json";
import { ease } from "../ll/kit";
import { keys, Person, pose, Mood, Tag, YOU, THEO, AVA, TEACHER, extra, font } from "../v2/kit";
import { lines, at, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { PlusMoney, TopCounter, BigWord, HookCard, Vote, Follow, PhoneCard } from "../v2/shortkit";
import { Label } from "../v2/shortkit";
import { Hallway, Classroom, Desk, Cafeteria, Street } from "../tw/sets";

const TL = timeline as Timeline;
const { S, E, F, say } = lines(TL, lips);
export const DURATION = TL.duration;
const money = (t: number) => keys(t, [[0.05, 0], [0.4, 1000], [F(4, 0.6), 1000], [F(4, 0.9), 2000], [F(6, 0.6), 2000], [F(6, 0.9), 3000], [F(7, 0.6), 3000], [F(7, 0.95), 8000], [F(8, 0.2), 8000], [F(8, 0.8), 23000]]);
const GUY = extra(5);

// a speech/song bubble in screen space
const Say: React.FC<{ t: number; at: number; until: number; text: string; c?: string }> = ({ t, at, until, text, c = "#FFFFFF" }) => t < at || t > until ? null : (
  <div style={{ position: "absolute", top: 600, left: 120, right: 120, padding: "22px 26px", borderRadius: 50, background: c, border: "7px solid #0B0E1A", textAlign: "center", fontFamily: font, fontWeight: 900, fontSize: 64, color: "#0B0E1A" }}>{text}</div>
);
const Books: React.FC<{ t: number }> = ({ t }) => <>{[0, 1, 2].map((i) => { const k = Math.min(1, t / 0.6); return <g key={i} transform={`translate(${900 + i * 110 * k} ${900 - Math.sin(k * Math.PI) * (120 + i * 40)}) rotate(${k * (200 + i * 90)})`}><rect x={-34} y={-24} width={68} height={48} rx={4} fill={["#2F5DD0", "#C2464E", "#3BA55C"][i]} stroke="#0B0E1A" strokeWidth={3} /></g>; })}</>;

// 0-2: hallway. You on the floor, Ava bending over you; "Never better."
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const up = ease(t, S(2) - 0.2, S(2) + 0.3);
  const cam = cuts(t, [[0, C(1020, 700, 1.5), C(1020, 690, 1.6)], [S(1) - 0.1, C(1320, 520, 2.6), C(1320, 510, 2.9)], [S(2) - 0.1, C(780, 560, 2.2)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)">
        <Hallway t={t}>
          <Person x={1320} y={985} look={AVA} mood={t < S(1) ? "laugh" : t < S(2) ? "worried" : "laugh"} t={t} p={pose("reach", { turn: -0.5, lean: 10 })} flip lookX={0.7} lookY={0.6} {...say(t, "AVA")} seed={3} />
          <g transform={`rotate(${82 * (1 - up)} 700 985)`}><Person x={700} y={985} look={YOU} mood={t < S(2) ? "shocked" : "smug"} t={t} p={pose(t >= S(2) ? "holdUp" : "cheer", { turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} shadow={up > 0.5} /></g>
          <Books t={t} />
        </Hallway>
      </VFrame>
      <HookCard t={t} l1="EMBARRASS YOURSELF" l2="= $1,000" until={S(2) - 0.1} />
      <PlusMoney t={t} at={0.3} text="+$1,000" y={1150} />
    </AbsoluteFill>
  );
};
// 3-5: class. "Mom?" Theo facepalms.
const Class: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(960, 600, 1.45), C(960, 600, 1.6)], [S(4) - 0.1, C(900, 580, 1.9)], [S(5) - 0.1, C(620, 540, 2.6), C(620, 530, 2.9)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.05)">
        <Classroom t={t}>
          <Person x={1300} y={985} look={TEACHER} mood={t < F(4, 0.4) ? "neutral" : "shocked"} t={t} p={pose(t < S(4) ? "point" : "hips", { turn: -0.5 })} flip lookX={0.7} seed={7} />
          <Person x={620} y={1094} look={THEO} mood={t < S(5) ? "neutral" : "deadpan"} t={t} p={pose(t >= S(5) ? "facepalm" : "sit", { turn: 0.3 })} shadow={false} {...say(t, "THEO")} seed={2} />
          <Person x={1060} y={1094} look={AVA} mood={t < F(4, 0.4) ? "neutral" : "laugh"} t={t} p={pose("sit", { turn: -0.3 })} flip shadow={false} seed={3} />
          <Person x={840} y={1094} look={YOU} mood={t < S(4) ? "determined" : "smug"} t={t} p={pose(t >= S(4) && t < S(5) ? "wave" : "sit", { turn: 0.3 })} shadow={false} {...say(t, "YOU")} seed={1} />
          <Desk x={620} y={990} /><Desk x={840} y={990} /><Desk x={1060} y={990} />
        </Classroom>
      </VFrame>
      <Label t={t} at={S(3) + 0.3} until={S(4)} x={540} y={1300} text="EVERY CRINGE = $1,000" />
      <Say t={t} at={F(4, 0.2)} until={S(5)} text={`"Thanks, Mom!"`} />
      <PlusMoney t={t} at={F(4, 0.7)} text="+$1,000" y={1150} />
    </AbsoluteFill>
  );
};
// 6-8: cafeteria. The wave, the song, Friday's total
const Lunch: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1000, 600, 1.5), C(1000, 590, 1.65)], [S(7) - 0.1, C(820, 540, 2.2), C(820, 530, 2.5)], [S(8) - 0.1, C(960, 600, 1.45)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)" tint="#FFC27A" tintO={0.12}>
        <Cafeteria t={t}>
          <Person x={1240} y={985} look={GUY} mood={t < S(7) ? "happy" : "laugh"} t={t} p={pose(t < S(7) ? "wave" : "point", { turn: -0.5 })} flip lookX={0.7} seed={25} />
          <Person x={1000} y={985} look={AVA} mood={t < S(7) ? "happy" : t < S(8) ? "laugh" : "smug"} t={t} p={pose(t >= S(7) ? "phone" : "wave", { turn: 0.5 })} lookX={-0.7} seed={3} />
          <Person x={760} y={985} look={YOU} mood={t < S(7) ? "happy" : "laugh"} t={t} p={pose(t < S(7) ? "wave" : "cheer", { turn: 0.5 })} lookX={0.7} talk={t >= S(7) && t < S(8)} seed={1} />
          {t >= S(7) && t < S(8) && [0, 1, 2, 3].map((i) => <text key={i} x={760 + Math.sin(t * 3 + i) * 90} y={520 - ((t * 80 + i * 50) % 200)} fontFamily={font} fontWeight={900} fontSize={60} fill="#FF6B9A" stroke="#0B0E1A" strokeWidth={3}>♪</text>)}
        </Cafeteria>
      </VFrame>
      {t < S(7) && <Label t={t} at={S(6) + 0.3} x={540} y={1300} text="HE WAS WAVING AT HER" bg="#FF8A8A" />}
      <PlusMoney t={t} at={F(6, 0.7)} text="+$1,000" y={1150} />
      <Say t={t} at={S(7) + 0.2} until={S(8)} text="♪ AVAAAA ♪" c="#FFE3EC" />
      <PlusMoney t={t} at={F(7, 0.8)} text="+$5,000" y={1150} />
      <BigWord t={t} at={F(8, 0.5)} text="FRIDAY: $23,000" c="#6BFFA6" top={420} size={110} />
    </AbsoluteFill>
  );
};
// 9-12: outside. Theo's phone: her account, 4 million views. "Same time tomorrow?" The vote rides the last shot.
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(760, 540, 2.4), C(760, 530, 2.6)], [S(11) - 0.1, C(1150, 520, 2.8), C(1150, 510, 3.1)], [S(12) - 0.1, C(960, 600, 1.5)]], t1);
  const views = Math.round(4.1 * Math.min(1, ease(t, F(9, 0.5), S(10) + 1)) * 10) / 10;
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)" tint="#FFB3C8" tintO={t >= S(11) ? 0.14 : 0}>
        <Street t={t} light="green">
          <Person x={1150} y={985} look={AVA} mood={t < S(11) ? "smug" : "love"} t={t} p={pose(t < S(11) ? "phone" : "wave", { turn: -0.5 })} flip lookX={0.7} {...say(t, "AVA")} seed={3} />
          <Person x={760} y={985} look={THEO} mood="shocked" t={t} p={pose("holdUp", { turn: 0.5 })} lookX={0.7} {...say(t, "THEO")} seed={2} />
          <Person x={920} y={985} look={YOU} mood={at<Mood>(t, [[0, "shocked"], [S(11), "nervous"], [S(12), "love"]])} t={t} p={pose({ turn: t < S(11) ? -0.5 : 0.5 })} flip={t < S(11)} lookX={0.7} seed={1} />
        </Street>
      </VFrame>
      {t >= F(9, 0.5) && t < S(11) - 0.1 && <PhoneCard t={t} at={F(9, 0.5)} title="@ava.daily" top={500}>
        <div style={{ height: 420, borderRadius: 24, background: "linear-gradient(#FFB3C8, #C9B0FF)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 150, color: "#FFFFFF", fontWeight: 900 }}>▶</div>
        <div style={{ fontSize: 40, fontWeight: 900, color: "#0B0E1A", lineHeight: 1.15 }}>The boy who keeps embarrassing himself for me</div>
        <div style={{ fontSize: 56, fontWeight: 900, color: "#D9434F" }}>{views.toFixed(1)}M views</div>
      </PhoneCard>}
      <Vote t={t} at={S(12) - 0.1} a={["KEEP GOING", "for the money"]} b={["STOP NOW", "before it's worse"]} ca="#6BFFA6" cb="#FF8A8A" />
      <Follow t={t} at={S(12) + 0.3} />
    </AbsoluteFill>
  );
};

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, class: Class, lunch: Lunch, twist: Twist, end: Twist };
export const Short: React.FC = () => (
  <VShell titles={{ class: "CLASS", lunch: "LUNCH", twist: "THEN..." }} timeline={TL} name="cringe" shots={shots} colors={{ THEO: "#FFB37A", YOU: "#7FE3DD", AVA: "#C9B0FF" }} bg="#2A1E4A"
    hud={(t) => <TopCounter t={t} label="CRINGE MONEY" value={money(t)} moving={Math.abs(money(t + 0.05) - money(t)) > 1} />} />
);
