// Standalone Short: "What If Your Soulmate's Bank Balance Was on Your Wrist?" (1080x1920, full screen, ~55 s).
// The top counter IS your wrist: your soulmate's live balance. You trap her with a $4.17 drink; the twist: her wrist
// shows $2,000,000, which is Theo's. Hype kit: title cards per scene, risers/impacts on the "hit" lines.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/soulmate/timeline.json";
import lips from "../../public/soulmate/lips.json";
import { pop, ease } from "../ll/kit";
import { keys, Person, pose, Mood, Tag, YOU, THEO, AVA, extra, font } from "../v2/kit";
import { lines, at, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { PlusMoney, TopCounter, BandCard, BigWord } from "../v2/shortkit";
import { Kitchen, Bedroom, Cafeteria, PhoneUp, T } from "../tw/sets";
import { Diner, DinerCounter, BillUp } from "../mi/sets";

const TL = timeline as Timeline;
const { S, E, F, say } = lines(TL, lips);
export const DURATION = TL.duration;
const BARISTA = { ...extra(4), outfit: "tee" as const, top: "#3A5A3A" };
const bal = (t: number) => keys(t, [[F(3, 0.45), 3], [F(3, 0.75), 53], [F(4, 0.45), 53], [F(4, 0.8), 48.5], [F(8, 0.6), 48.5], [F(8, 0.85), 44.33]]);

// your (or Ava's) forearm in screen space, the live number glowing on the wrist
const Wrist: React.FC<{ t: number; at: number; text: string; skin: string; sleeve: string; glow?: string; y?: number }> = ({ t, at, text, skin, sleeve, glow = "#6BFFA6", y = 1180 }) => {
  if (t < at) return null;
  const k = Math.min(1, pop(t, at)), pulse = 0.75 + 0.25 * Math.sin(t * 6);
  return (
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <defs><filter id="wglow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18" /></filter></defs>
      <g transform={`translate(560 ${y + (1 - k) * 700}) rotate(-10)`}>
        <ellipse cx={0} cy={40} rx={640} ry={200} fill="#000" opacity={0.25} />
        <rect x={-620} y={-140} width={1100} height={280} rx={140} fill={skin} />
        <rect x={-620} y={40} width={1100} height={100} rx={50} fill="#000" opacity={0.08} />
        <circle cx={-640} cy={-10} r={170} fill={skin} />
        <rect x={360} y={-175} width={560} height={350} rx={70} fill={sleeve} /><rect x={360} y={-175} width={40} height={350} fill="#000" opacity={0.15} />
        <text x={-80} y={50} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={150} fill={glow} opacity={0.8 * pulse} filter="url(#wglow)">{text}</text>
        <text x={-80} y={50} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={150} fill="#FFFFFF" stroke={glow} strokeWidth={6}>{text}</text>
      </g>
    </svg>
  );
};
const Cake: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-120} y={-30} width={240} height={30} rx={6} fill="#8A5A3A" />
    <rect x={-100} y={-130} width={200} height={100} rx={14} fill="#FFB3C8" /><path d="M -100 -110 q 25 25 50 0 q 25 25 50 0 q 25 25 50 0 q 25 25 50 0" stroke="#FFFFFF" strokeWidth={12} fill="none" />
    {[-30, 30].map((dx, i) => <g key={i} transform={`translate(${dx} -130)`}><rect x={-6} y={-50} width={12} height={50} fill="#7FE3DD" /><ellipse cx={0} cy={-62} rx={9} ry={15 + 3 * Math.sin(t * 12 + i)} fill="#FFD24A" /></g>)}
    <T x={0} y={-60} s={44} w={900} c="#C2464E">16</T>
  </g>
);
const Cups: React.FC<{ t: number; from: number; to: number }> = ({ t, from, to }) => (
  <g>{Array.from({ length: 6 }, (_, i) => { const k = ease(t, from + i * (to - from) / 7, from + (i + 1) * (to - from) / 7); return k <= 0 || k >= 1 ? null : <g key={i} transform={`translate(${1020 + k * 420} 752)`}><rect x={-22} y={-60} width={44} height={60} rx={6} fill="#F7F3EA" /><rect x={-24} y={-66} width={48} height={12} rx={4} fill="#5A3A22" /></g>; })}</g>
);

const Hook: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(960, 560, 1.6), C(960, 540, 1.8)], [S(2) - 0.1, C(1130, 520, 3.4), C(1130, 510, 3.8)]], t1)} filter="saturate(1.1)" tint="#FFC27A">
      <Kitchen t={t}>
        <Cake x={960} y={985} t={t} />
        <Person x={1130} y={985} look={THEO} mood="smug" t={t} p={pose("holdUp", { turn: -0.5, aR: 120 })} flip lookX={0.7} {...say(t, "THEO")} seed={2} hold={<g transform="scale(-1 1)"><PhoneUp /></g>} />
        <Person x={800} y={985} look={YOU} mood={t < S(2) ? "shocked" : "deadpan"} t={t} p={pose("holdUp", { turn: 0.5, aR: 110 })} lookX={0.7} lookY={-0.3} seed={1} />
        <Tag t={t} at={S(1) + 0.3} until={S(2)} x={960} y={330} text="16TH BIRTHDAY" bg="#FFB3C8" size={44} />
      </Kitchen>
    </VFrame>
    {t >= S(2) && <BigWord t={t} at={F(2, 0.5)} text="$2,000,000" c="#6BFFA6" top={330} size={120} />}
    {t < S(1) + 0.1 && <Wrist t={t} at={-1} text="$3.00" skin={YOU.skin} sleeve={YOU.top} />}
  </AbsoluteFill>
);
const Payday: React.FC<ShotProps> = ({ t, t0, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(900, 640, 1.6), C(900, 640, 1.9)]], t1)} filter="saturate(0.85) brightness(0.92)" tint="#3A5FC8" tintO={0.28}>
      <Bedroom t={t} clock="11:59" day="FRIDAY" night>
        <Person x={900} y={1094} look={YOU} mood={t < F(3, 0.7) ? "sleepy" : "shocked"} t={t} p={pose("sit", { aR: 100, eR: 60, turn: 0.2 })} shadow={false} lookY={0.4} seed={1} />
      </Bedroom>
    </VFrame>
    <Wrist t={t} at={t0 + 0.15} text={`$${bal(t).toFixed(2)}`} skin={YOU.skin} sleeve={YOU.top} y={1260} />
    <PlusMoney t={t} at={F(3, 0.75)} text="+$50" y={820} />
  </AbsoluteFill>
);
const Lunch: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(960, 600, 1.6)], [S(5) - 0.1, C(960, 560, 1.42), C(960, 560, 1.55)]], t1)} filter="saturate(1.08)" tint="#FFC27A" tintO={0.12}>
      <Cafeteria t={t}>
        <Person x={960} y={985} look={YOU} mood={t < S(5) ? "shocked" : "determined"} t={t} p={pose(t < S(5) ? "holdUp" : "hips", { turn: 0.1, aR: 110 })} lookX={Math.sin(t * 1.6) * 0.8} seed={1} />
        {t >= S(5) && <Tag t={t} at={S(5) + 0.3} x={960} y={330} text="200 SUSPECTS" bg="#FF8A8A" size={52} />}
      </Cafeteria>
    </VFrame>
    {t < S(5) && <PlusMoney t={t} at={F(4, 0.7)} text="-$4.50" c="#FF8A8A" y={760} />}
  </AbsoluteFill>
);
const Trap: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1000, 560, 1.42), C(1020, 560, 1.55)], [S(7) - 0.1, C(1040, 600, 1.9)], [S(8) - 0.1, C(1100, 640, 1.42)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)" tint="#FFC27A" tintO={0.15}>
        <Diner t={t}>
          <Person x={1180} y={985} look={BARISTA} mood={t < F(7, 0.6) ? "neutral" : "smug"} t={t} p={pose("reach", { turn: -0.5 })} flip lookX={0.7} seed={11} cut={-230} hold={t >= F(7, 0.6) && t < S(8) ? <BillUp s={1.4} /> : undefined} />
          <DinerCounter x={1200} y={985} w={700} />
          {t >= S(8) && <Cups t={t} from={S(8)} to={F(8, 0.6)} />}
          <Person x={880} y={985} look={YOU} mood={at<Mood>(t, [[0, "determined"], [S(7), "smug"], [F(8, 0.7), "shocked"]])} t={t} p={t >= S(7) && t < F(7, 0.6) ? pose("reach", { turn: 0.5 }) : pose("hips", { turn: 0.5 })} lookX={0.7} seed={1} hold={t >= S(7) && t < F(7, 0.6) ? <BillUp s={1.4} /> : undefined} />
          {t >= S(7) && <Tag t={t} at={F(7, 0.5)} x={1060} y={420} text="SECRET PRICE: $4.17" bg="#FFE14A" size={36} />}
          {t < F(7, 0.5) && <Tag t={t} at={S(6) + 0.2} x={1000} y={680} text="73% BELIEVE IN SOULMATES" bg="#FFFFFF" size={30} />}
          {t < F(7, 0.5) && <Tag t={t} at={S(6) + 0.5} x={1000} y={740} text="Marist Poll, 2011" bg="#FFF8E2" size={22} />}
        </Diner>
      </VFrame>
      {t >= F(8, 0.6) && <PlusMoney t={t} at={F(8, 0.7)} text="-$4.17" c="#FF8A8A" y={760} />}
    </AbsoluteFill>
  );
};
const Found: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(960, 560, 1.42)], [S(10) - 0.1, C(1060, 520, 3.0), C(1060, 510, 3.4)]], t1)} filter="saturate(1.1)" tint="#FFC27A" tintO={0.15}>
      <Diner t={t}>
        <Person x={1060} y={985} look={AVA} mood={t < S(10) ? "neutral" : "smug"} t={t} p={pose("hold", { turn: -0.5 })} flip lookX={0.7} {...say(t, "AVA")} seed={3} hold={<g transform="translate(0 -10)"><rect x={-22} y={-60} width={44} height={60} rx={6} fill="#F7F3EA" /><rect x={-24} y={-66} width={48} height={12} rx={4} fill="#5A3A22" /></g>} />
        <Person x={840} y={985} look={YOU} mood="love" t={t} p={pose({ turn: 0.5 })} lookX={0.7} seed={1} />
        <Tag t={t} at={S(9) + 0.2} until={S(10)} x={1060} y={330} text="AVA" bg="#C9B0FF" size={56} />
      </Diner>
    </VFrame>
  </AbsoluteFill>
);
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(12) - 0.1) return (
    <AbsoluteFill>
      <VFrame t={t} cam={C(1060, 520, 3.0)} filter="saturate(1.1)" tint="#FFC27A" tintO={0.15}>
        <Diner t={t}><Person x={1060} y={985} look={AVA} mood="smug" t={t} p={pose("hold", { turn: -0.5 })} flip lookX={0.7} seed={3} /></Diner>
      </VFrame>
      <Wrist t={t} at={S(11) + 0.1} text="$2,000,000" skin={AVA.skin} sleeve={AVA.top} glow="#C9B0FF" />
    </AbsoluteFill>
  );
  const enter = Math.min(1, Math.max(0, (t - S(13) + 0.3) / 0.8));
  const cam = cuts(t, [[0, C(840, 520, 3.0), C(840, 510, 3.3)], [S(13) - 0.1, C(980, 560, 1.42)], [S(14) - 0.1, C(980, 560, 1.42), C(980, 560, 1.6)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)" tint="#FFC27A" tintO={0.15}>
        <Diner t={t}>
          <Person x={1180 + (1 - enter) * 400} y={985} look={THEO} mood={t < S(14) ? "nervous" : "shocked"} t={t} p={pose("wave", { turn: -0.5 })} flip lookX={0.7} {...say(t, "THEO")} seed={2} />
          <Person x={980} y={985} look={AVA} mood="love" t={t} p={pose("hold", { turn: t >= S(13) ? 0.5 : -0.5 })} flip={t < S(13)} lookX={0.7} seed={3} />
          <Person x={780} y={985} look={YOU} mood={t < S(13) ? "shocked" : "sad"} t={t} p={pose({ turn: 0.5 })} lookX={0.7} seed={1} />
          {t >= S(14) && <Tag t={t} at={S(14) + 0.3} x={880} y={330} text="YOU ♥ AVA" bg="#FFB3C8" size={40} />}
          {t >= S(14) && <Tag t={t} at={F(14, 0.55)} x={1080} y={400} text="AVA ♥ THEO" bg="#C9B0FF" size={40} />}
        </Diner>
      </VFrame>
      {t < S(13) - 0.1 && <BigWord t={t} at={S(12) + 0.3} text="YOU: $0.80" c="#FF8A8A" top={330} size={110} />}
    </AbsoluteFill>
  );
};
const End: React.FC<ShotProps> = ({ t, t0 }) => (
  <BandCard t={t} at={t0 + 0.1} bg="#11131E">
    <div style={{ fontSize: 96, color: "#FFFFFF", lineHeight: 1.05 }}>WOULD YOU<br />TELL <span style={{ color: "#FFB37A" }}>THEO?</span></div>
  </BandCard>
);

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, payday: Payday, lunch: Lunch, trap: Trap, found: Found, twist: Twist, end: End };
export const Short: React.FC = () => (
  <VShell titles={{ payday: "PAYDAY", lunch: "LUNCH", trap: "THE TRAP", found: "GOTCHA", twist: "WAIT..." }} timeline={TL} name="soulmate" shots={shots} colors={{ THEO: "#FFB37A", YOU: "#7FE3DD", AVA: "#C9B0FF" }} bg="#3A1E4A"
    hud={(t, scene) => scene !== "end" && <TopCounter t={t} label="YOUR SOULMATE'S MONEY" value={bal(t)} moving={Math.abs(bal(t + 0.05) - bal(t)) > 0.01} c="#FFB3C8" cents />} />
);
