// Standalone Short: "What If You Got $1,000 Every Second Your Crush Looked at You?" (1080x1920, ~60 s).
// While she looks at you, a glowing eye line connects you and the top counter runs; twist: she earns too.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/looks/timeline.json";
import lips from "../../public/looks/lips.json";
import { keys, Person, pose, Mood, YOU, THEO, AVA, Tag, Layer } from "../v2/kit";
import { lines, at, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { PlusMoney, TopCounter, BandCard, BigWord } from "../v2/shortkit";
import { Classroom, Desk, Bedroom, PhoneUp, Hallway } from "../tw/sets";

const TL = timeline as Timeline;
const { S, E, F, find, say } = lines(TL, lips);
export const DURATION = TL.duration;
const wed = find("Wednesday"), thu = find("Thursday"), race = find("10 seconds. 20"), her = find("She holds up");
const total = (t: number) => keys(t, [[F(0, 0.3), 0], [F(0, 0.8), 3000], [S(find("Monday")) + 0.2, 3000], [F(find("Monday"), 0.5), 41000], [F(find("Monday"), 0.95), 67000], [F(wed, 0.4), 67000], [F(wed, 0.9), 214000], [S(race), 214000], [E(race), 244000], [E(TL.lines.length - 2), 280000]]);

// the eye line from her eyes to your head, glowing while she looks
const Gaze: React.FC<{ t: number; from: [number, number]; to: [number, number]; on: boolean }> = ({ t, from, to, on }) => (on ? (
  <g style={{ mixBlendMode: "screen" }}>
    <line x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} stroke="#FF8AD0" strokeWidth={10} strokeDasharray="18 14" strokeDashoffset={-t * 120} opacity={0.9} />
    <circle cx={to[0]} cy={to[1]} r={40 + Math.sin(t * 10) * 6} fill="#FF8AD0" opacity={0.35} />
  </g>) : null);
const Room: React.FC<{ t: number; cam: ReturnType<typeof cuts>; youTurn: number; avaLooks: boolean; youMood: Mood; avaMood: Mood; children?: React.ReactNode }> = ({ t, cam, youTurn, avaLooks, youMood, avaMood, children }) => (
  <VFrame t={t} cam={cam} filter="saturate(1.08)" tint="#FFC27A">
    <Classroom t={t}>
      <Person x={1180} y={1094} look={AVA} mood={avaMood} t={t} p={pose("write", { turn: avaLooks ? -0.6 : 0.4, head: avaLooks ? 0 : -8 })} flip lookX={avaLooks ? 0.9 : -0.5} {...say(t, "AVA")} shadow={false} seed={3} />
      <Desk x={1180} y={990} />
      <Person x={760} y={1094} look={YOU} mood={youMood} t={t} p={pose("write", { turn: youTurn })} flip={youTurn > 0} lookX={youTurn > 0 ? 0.9 : -0.6} {...say(t, "YOU")} shadow={false} seed={1} />
      <Desk x={760} y={990} />
      <Gaze t={t} from={[1150, 638]} to={[760, 640]} on={avaLooks} />
      {children}
    </Classroom>
  </VFrame>
);
const Hook: React.FC<ShotProps> = ({ t, t1 }) => (
  <Room t={t} cam={cuts(t, [[0, C(960, 600, 1.15), C(960, 590, 1.25)], [S(1) - 0.1, C(980, 600, 1.1)]], t1)} youTurn={0.6} avaLooks={t < S(1)} youMood={t < S(1) ? "love" : "shocked"} avaMood="happy" />
);
const Try: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = find("So you try"), zero = find("She doesn't look once");
  if (t < S(a) - 0.1) return (
    <VFrame t={t} cam={C(980, 560, 1.12)}><Hallway t={t}><Person x={1180} y={985} look={THEO} mood="worried" t={t} p={pose("shrug", { turn: -0.5 })} flip lookX={0.7} {...say(t, "THEO")} seed={2} /><Person x={780} y={985} look={YOU} mood="nervous" t={t} p={pose({ turn: 0.5 })} lookX={0.7} seed={1} /></Hallway></VFrame>);
  const step = t < F(a, 0.3) ? 0 : t < F(a, 0.55) ? 1 : 2;
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(780, 520, 1.9)], [F(a, 0.3), C(780, 540, 1.6)], [F(a, 0.55), C(960, 600, 1.15)], [S(zero) - 0.1, C(1180, 520, 2.0)]], t1)}>
        <Hallway t={t}>
          <Person x={1180} y={985} look={AVA} mood="neutral" t={t} p={pose("phone", { turn: 0.5 })} flip lookX={-0.5} lookY={0.6} seed={3} hold={<g transform="rotate(-10)"><PhoneUp /></g>} />
          <Person x={780} y={step === 2 && t > F(a, 0.7) ? 1100 : 985} look={{ ...YOU, hairStyle: step >= 0 ? "slick" : "messy" }} mood={step === 2 ? "shocked" : "smug"} t={t} p={step === 2 ? pose("cheer", { lean: 30 }) : step === 1 ? pose("holdUp", { turn: 0.5 }) : pose("hips", { turn: 0.5 })} lookX={0.7} seed={1} hold={step === 1 ? <g><rect x={-20} y={-70} width={40} height={60} rx={8} fill="#9FC8FF" /><circle cx={0} cy={-80} r={10} fill="#2A2D3C" /></g> : undefined} />
          <Tag t={t} at={S(a)} until={F(a, 0.3)} x={780} y={300} text="NEW HAIRCUT" size={48} />
          <Tag t={t} at={F(a, 0.3)} until={F(a, 0.55)} x={780} y={300} text="COLOGNE" size={48} />
          <Tag t={t} at={F(a, 0.55)} until={S(zero)} x={960} y={330} text="TRIP ON PURPOSE" bg="#FF8A8A" size={48} />
        </Hallway>
      </VFrame>
      <BigWord t={t} at={F(zero, 0.6)} text="$0" c="#FF8A8A" top={820} size={240} />
    </AbsoluteFill>
  );
};
const Fact: React.FC<ShotProps> = ({ t, t0 }) => (
  <BandCard t={t} at={t0 + 0.1}>
    <div style={{ fontSize: 40, color: "#8A6A3C", letterSpacing: 4 }}>2016 · ALMOST 500 PEOPLE</div>
    <div style={{ fontSize: 60, color: "#3A3F52" }}>COMFORTABLE EYE CONTACT</div>
    <div style={{ fontSize: 140, color: "#C2464E", lineHeight: 1 }}>~3 SEC</div>
    <div style={{ fontSize: 28, color: "#8A6A3C", fontWeight: 700 }}>Binetti et al., Royal Society Open Science (2016)</div>
  </BandCard>
);
const Bank: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = find("Then you check"), mon = find("Monday"), theo = find("So stop looking");
  if (t < S(find("She's been looking")) - 0.1) return (
    <AbsoluteFill>
      <VFrame t={t} cam={C(640, 640, 1.4)} filter="saturate(0.85)" tint="#3A5FC8" tintO={0.3}><Bedroom t={t} clock="11:40" day="TUESDAY" night><Person x={620} y={1060} look={YOU} mood={t >= S(mon) ? "shocked" : "neutral"} t={t} p={pose("sit", { aR: 20, eR: -110, turn: 0.5 })} shadow={false} lookY={0.4} hold={<g transform="rotate(20)"><PhoneUp /></g>} seed={1} /></Bedroom></VFrame>
      {t >= S(mon) && <BandCard t={t} at={S(mon)} bg="#11131E"><div style={{ fontSize: 40, color: "#9AA3B5" }}>DEPOSITS · "SHE LOOKED"</div><div style={{ fontSize: 80, color: "#6BFFA6" }}>MON +$41,000</div>{t > F(mon, 0.55) && <div style={{ fontSize: 80, color: "#6BFFA6" }}>TUE +$67,000</div>}</BandCard>}
    </AbsoluteFill>
  );
  const s = find("She's been looking");
  return (
    <Room t={t} cam={cuts(t, [[0, C(960, 600, 1.15)], [S(theo) - 0.1, C(960, 600, 1.15)], [S(wed) - 0.1, C(980, 600, 1.12)]], t1)} youTurn={-0.6} avaLooks={t < S(theo) || t >= S(wed)} youMood={t >= S(wed) ? "smug" : "neutral"} avaMood={t >= S(wed) ? "love" : "happy"}>
      {t >= S(s) && t < S(theo) && <Tag t={t} at={S(s) + 0.4} x={960} y={330} text="ONLY WHEN YOU LOOK AWAY" bg="#FF8AD0" size={40} />}
      {t >= S(wed) && <Tag t={t} at={S(wed) + 0.3} x={960} y={330} text="WEDNESDAY" size={48} />}
    </Room>
  );
};
const Turn: React.FC<ShotProps> = ({ t, t1 }) => {
  const turned = t > F(thu, 0.35);
  if (t >= S(her) - 0.1) return (
    <AbsoluteFill>
      <Room t={t} cam={C(1180, 560, 2.0)} youTurn={0.6} avaLooks youMood="love" avaMood="smug" />
      <BandCard t={t} at={F(her, 0.4)} bg="#11131E"><div style={{ fontSize: 40, color: "#9AA3B5" }}>HER BANK APP</div><div style={{ fontSize: 110, color: "#6BFFA6" }}>+$1,000/s</div><div style={{ fontSize: 50, color: "#FF8AD0" }}>"HE LOOKED"</div></BandCard>
    </AbsoluteFill>
  );
  const cam = cuts(t, [[0, C(960, 600, 1.15)], [F(thu, 0.4), C(1000, 590, 1.5), C(1000, 580, 1.8)], [S(find("Are you going")) - 0.1, C(1180, 540, 2.3)]], t1);
  return <Room t={t} cam={cam} youTurn={turned ? 0.6 : -0.6} avaLooks youMood={turned ? "love" : "neutral"} avaMood={t >= S(find("Are you going")) ? "smug" : "love"} />;
};
const End: React.FC<ShotProps> = ({ t, t0 }) => (
  <BandCard t={t} at={t0 + 0.1} bg="#11131E"><div style={{ fontSize: 96, color: "#FFFFFF", lineHeight: 1.05 }}>HOW RICH<br />WOULD<br /><span style={{ color: "#FF8AD0" }}>YOU BE?</span></div></BandCard>
);
const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, try: Try, fact: Fact, bank: Bank, turn: Turn, end: End };
export const Short: React.FC = () => (
  <VShell titles={{ try: "PLAN A", bank: "THAT NIGHT", turn: "THURSDAY" }} timeline={TL} name="looks" shots={shots} colors={{ THEO: "#FFB37A", YOU: "#7FE3DD", AVA: "#FF9EDB" }} bg="#3A0E2A"
    hud={(t, scene) => <>{scene !== "end" && <TopCounter t={t} label="$1,000 PER SECOND SHE LOOKS" value={total(t)} moving={Math.abs(total(t + 0.05) - total(t)) > 1} c="#FF9EDB" />}<PlusMoney t={t} at={F(0, 0.4)} text="+$3,000" c="#FF9EDB" /></>} />
);
