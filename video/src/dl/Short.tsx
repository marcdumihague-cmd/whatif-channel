// lockedin standalone (2026-12-20), the first "one video, all the quality" piece after the user's feedback.
// Built on what our best Reels shared (oops 5,749, dad 2,545, steal 1,983): money moves in the first second, "you"
// flip a tiny amount into a big one, the crush was secretly on your side (twist), and a short ending: payoff + one
// "What would you do?" (no options, no vote: user rule 2026-12-20).
// The twist is planted: Chloe's framed photo sits on the garage-sale table on day 1 and comes back as a memory card.
// Camera note: at low zoom the kit clamps x near 960, so people stand near 960 and close-ups use zoom >= 2.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/dollar/timeline.json";
import lips from "../../public/dollar/lips.json";
import { keys, Person, pose, walk, Mood, Look, font, Layer, Grad, Bloom, Dust, GroundShadow } from "../v2/kit";
import { lines, at, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { TopCounter, BigWord, Label, PlusMoney, PhoneCard } from "../v2/shortkit";
import { Bedroom, Street, RareCard } from "../tw/sets";
import { Prom } from "../fb/Short";

const TL = timeline as Timeline;
const { S, F, say } = lines(TL, lips);
export const DURATION = TL.duration;

const base = { pants: "#2B2F45", shoes: "#F2F4F8", iris: "#6B4A2E" };
const ME: Look = { ...base, skin: "#EFC2A0", hair: "#3A2418", hairStyle: "messy", top: "#3B6EA8", outfit: "hoodie", under: "#F2F4F8" };
const ME_PROM: Look = { ...ME, top: "#1B1E2B", outfit: "suit", under: "#FFFFFF", pants: "#1B1E2B", shoes: "#1B1E2B" };
const CHLOE: Look = { ...base, skin: "#F6D2B8", hair: "#1E1410", hairStyle: "long", top: "#E0485A", outfit: "blouse", under: "#FFFFFF", lashes: true, iris: "#4E8A5E", pants: "#2E3550" };
const CHLOE_PROM: Look = { ...CHLOE, top: "#C2185B", pants: "#C2185B", shoes: "#C2185B" };
const TYLER: Look = { ...base, skin: "#E9BE98", hair: "#D9B45A", hairStyle: "buzz", top: "#2E7D5B", outfit: "jacket", under: "#FFFFFF", pants: "#C9B48A", shoes: "#6B4A2E" };
const TYLER_PROM: Look = { ...TYLER, top: "#FFFFFF", outfit: "suit", under: "#1B1E2B", pants: "#1B1E2B", shoes: "#1B1E2B" };
const THEO: Look = { ...base, skin: "#8D5A3B", hair: "#1B1210", hairStyle: "curly", top: "#F08A3C", outfit: "hoodie", under: "#FFE14A", iris: "#3A2418" };
const OWNER: Look = { ...base, skin: "#E8B48E", hair: "#9A9AA6", hairStyle: "bald", top: "#5A6075", outfit: "coat", under: "#E9ECF2", pants: "#3B3F50", shoes: "#2B2F45" };

// the value of what you hold: $1, the card ($400), the fixed console ($900), the bike money ($3,000), the car ($12,000)
const worth = () => [[0, 0], [0.45, 0], [0.75, 1], [F(5, 0.35), 1], [F(5, 0.7), 400], [F(6, 0.65), 400], [F(6, 0.9), 900], [F(8, 0.55), 900], [F(8, 0.85), 3000], [F(11, 0.55), 3000], [F(11, 0.9), 12000]] as [number, number][];

// ---------- props ----------
const Dollar: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s}) rotate(-12)`}>
    <rect x={-60} y={-30} width={120} height={60} rx={6} fill="#8FD48A" stroke="#1F5A2A" strokeWidth={5} />
    <rect x={-50} y={-21} width={100} height={42} rx={4} fill="none" stroke="#1F5A2A" strokeWidth={2.5} />
    <circle cx={0} cy={0} r={15} fill="#CDEBC5" stroke="#1F5A2A" strokeWidth={3} />
    <text x={0} y={7} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={20} fill="#1F5A2A">1</text>
    <text x={-38} y={-6} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={14} fill="#1F5A2A">1</text>
    <text x={38} y={16} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={14} fill="#1F5A2A">1</text>
  </g>
);
const Console: React.FC<{ t: number; fixed: boolean }> = ({ t, fixed }) => (
  <g>
    <rect x={-80} y={-70} width={160} height={70} rx={14} fill="#F2F4F8" stroke="#0B0E1A" strokeWidth={5} />
    <rect x={-80} y={-70} width={34} height={70} rx={10} fill="#1B1E2B" />
    <rect x={-20} y={-44} width={70} height={8} rx={4} fill={fixed ? "#4FC3FF" : "#3A3F52"} />
    {fixed ? <><Bloom x={15} y={-40} r={90} color="#4FC3FF" o={0.8} />{[0, 1, 2, 3].map((i) => { const a = i * 1.57 + t * 2; return <path key={i} d={`M ${15 + Math.cos(a) * 70} ${-40 + Math.sin(a) * 50} l 8 -14 l 8 14 l -8 14 Z`} fill="#FFF3B0" />; })}</>
      : [0, 1, 2].map((i) => { const k = (t * 0.7 + i / 3) % 1; return <circle key={i} cx={-40 + Math.sin(t * 2 + i) * 20} cy={-80 - k * 120} r={18 + k * 26} fill="#8A8F9E" opacity={0.55 * (1 - k)} />; })}
  </g>
);
const DirtBike: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g transform={`translate(${x} ${y})`}>
    <GroundShadow x={0} y={4} rx={190} />
    {[-120, 120].map((w) => <g key={w}><circle cx={w} cy={-62} r={62} fill="#1B1E2B" /><circle cx={w} cy={-62} r={36} fill="#3A3F52" /><circle cx={w} cy={-62} r={10} fill="#C9CED8" />{[0, 1, 2].map((k) => <line key={k} x1={w} y1={-62} x2={w + Math.cos(k * 2.09 + t * 4) * 34} y2={-62 + Math.sin(k * 2.09 + t * 4) * 34} stroke="#C9CED8" strokeWidth={4} />)}</g>)}
    <path d="M -120 -62 L -40 -150 L 70 -150 L 120 -62" stroke="#3A3F52" strokeWidth={14} fill="none" strokeLinejoin="round" />
    <path d="M -70 -190 Q 0 -230 90 -170 L 60 -140 L -50 -150 Z" fill="#F08A3C" stroke="#0B0E1A" strokeWidth={5} strokeLinejoin="round" />
    <rect x={-30} y={-130} width={70} height={56} rx={10} fill="#5A6075" stroke="#0B0E1A" strokeWidth={4} />
    <path d="M 90 -170 L 130 -230 M 110 -230 L 160 -236" stroke="#1B1E2B" strokeWidth={10} strokeLinecap="round" />
    <text x={20} y={-172} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={30} fill="#FFFFFF">250</text>
  </g>
);
const Convertible: React.FC<{ x: number; y: number; t: number; driving?: boolean; tag?: string }> = ({ x, y, t, driving, tag }) => (
  <g transform={`translate(${x} ${y})`}>
    <GroundShadow x={0} y={4} rx={330} />
    <path d="M -330 -50 Q -330 -120 -250 -130 L -110 -138 L -60 -190 L 10 -190 L 40 -140 L 250 -136 Q 330 -126 334 -60 L 334 -40 L -330 -40 Z" fill="#E2342F" stroke="#0B0E1A" strokeWidth={6} strokeLinejoin="round" />
    <path d="M -50 -186 L 4 -186 L 28 -142 L -84 -140 Z" fill="#BFE4F7" opacity={0.8} />
    <rect x={-120} y={-146} width={150} height={20} rx={8} fill="#7A1C1A" />
    <path d="M -300 -80 L 300 -82" stroke="#F2F4F8" strokeWidth={6} />
    <rect x={300} y={-110} width={30} height={20} rx={6} fill="#FFF1B8" /><Bloom x={330} y={-100} r={130} color="#FFF1B8" o={driving ? 0.7 : 0.35} />
    <rect x={-336} y={-58} width={20} height={20} rx={4} fill="#FF5C5C" />
    {[-210, 210].map((w) => <g key={w}><circle cx={w} cy={-40} r={50} fill="#1B1E2B" /><circle cx={w} cy={-40} r={30} fill="#F2F4F8" /><circle cx={w} cy={-40} r={18} fill="#C9CED8" /><line x1={w - 18} y1={-40} x2={w + 18} y2={-40} stroke="#3A3F52" strokeWidth={5} transform={`rotate(${driving ? t * 700 : 0} ${w} -40)`} /></g>)}
    {tag && <g transform={`translate(0 -250) rotate(${4 * Math.sin(t * 3)})`}><line x1={0} y1={0} x2={0} y2={60} stroke="#0B0E1A" strokeWidth={4} /><rect x={-110} y={-70} width={220} height={74} rx={10} fill="#FFE14A" stroke="#0B0E1A" strokeWidth={6} /><text x={0} y={-18} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={52} fill="#0B0E1A">{tag}</text></g>}
  </g>
);
const Limo: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <GroundShadow x={0} y={4} rx={520} />
    <path d="M -520 -50 L -500 -130 L 470 -134 Q 520 -126 524 -60 L 524 -40 L -520 -40 Z" fill="#F2F4F8" stroke="#0B0E1A" strokeWidth={6} />
    <path d="M -440 -126 L -380 -190 L 300 -190 L 380 -130 Z" fill="#DADFE8" stroke="#0B0E1A" strokeWidth={5} />
    {[-360, -200, -40, 120, 280].map((wx) => <rect key={wx} x={wx} y={-180} width={130} height={44} rx={6} fill="#3B4466" />)}
    {[-380, 380].map((w) => <g key={w}><circle cx={w} cy={-40} r={46} fill="#0B0E1A" /><circle cx={w} cy={-40} r={20} fill="#C9CED8" /></g>)}
    <text x={0} y={-75} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={34} fill="#8A93AA" letterSpacing={8}>RENTAL</text>
  </g>
);
// the plant: a framed photo of Chloe on the sale table
const Frame: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <rect x={-46} y={-60} width={92} height={110} rx={6} fill="#C9A15A" stroke="#0B0E1A" strokeWidth={4} />
    <rect x={-36} y={-50} width={72} height={90} fill="#BFE4F7" />
    <path d="M -24 40 Q -26 -14 0 -16 Q 26 -14 24 40 Z" fill="#1E1410" /><circle cx={0} cy={-10} r={18} fill="#F6D2B8" />
    <path d="M -20 40 Q 0 14 20 40 Z" fill="#E0485A" /><path d="M -8 -4 q 8 6 16 0" stroke="#7A2A2A" strokeWidth={2.5} fill="none" />
  </g>
);
const SaleTable: React.FC<{ t: number; x: number; y: number; card: boolean }> = ({ t, x, y, card }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-260} y={-150} width={520} height={22} rx={6} fill="#D9D2C2" stroke="#0B0E1A" strokeWidth={4} />
    <path d="M -230 -128 L -250 0 M 230 -128 L 250 0" stroke="#5A6075" strokeWidth={10} />
    <g transform="translate(-200 -150)"><rect x={-40} y={-50} width={80} height={50} rx={4} fill="#9A76CC" /><text x={0} y={-18} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={18} fill="#FFFFFF">TOYS</text></g>
    <g transform="translate(-110 -150)"><path d="M -40 0 L -30 -60 L 30 -60 L 40 0 Z" fill="#5FA86A" /><circle cx={0} cy={-70} r={14} fill="#E0A53C" /></g>
    <g transform="translate(-10 -150)"><Frame s={0.8} /></g>
    {card && <g transform={`translate(100 -175) scale(0.32)`}><RareCard t={t} /></g>}
    <g transform="translate(100 -125) rotate(-6)"><rect x={-34} y={-16} width={68} height={32} rx={4} fill="#FFFFFF" stroke="#0B0E1A" strokeWidth={3} /><text x={0} y={8} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={20} fill="#E2342F">$1</text></g>
  </g>
);

// ---------- sets ----------
const SchoolLot: React.FC<{ t: number; children: React.ReactNode }> = ({ t, children }) => (
  <>
    <Layer d={0.5} blur={1.4}>
      <Grad id="slSky" x={-200} y={0} w={2320} h={800} from="#6FB6F0" to="#CFE8FA" />
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${((i * 800 + t * 18) % 2600) - 300} ${120 + i * 60})`}><ellipse cx={0} cy={0} rx={130} ry={40} fill="#FFFFFF" opacity={0.85} /><ellipse cx={70} cy={-20} rx={80} ry={40} fill="#FFFFFF" opacity={0.85} /></g>)}
      <rect x={300} y={300} width={1320} height={470} fill="#B5533C" /><rect x={300} y={290} width={1320} height={30} fill="#8A3A2A" />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={360 + i * 160} y={360} width={90} height={110} rx={4} fill="#CFE8FA" stroke="#F2E6D8" strokeWidth={8} />)}
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={360 + i * 160} y={540} width={90} height={110} rx={4} fill="#CFE8FA" stroke="#F2E6D8" strokeWidth={8} />)}
      <rect x={860} y={650} width={200} height={120} fill="#6B3426" /><rect x={872} y={662} width={84} height={108} fill="#9FC7E6" /><rect x={964} y={662} width={84} height={108} fill="#9FC7E6" />
      <g transform="translate(1420 690)"><rect x={-190} y={-60} width={380} height={120} rx={20} fill="#FFC23A" stroke="#0B0E1A" strokeWidth={6} /><text x={0} y={14} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={40} fill="#0B0E1A">SCHOOL BUS</text>{[-110, 110].map((w) => <circle key={w} cx={w} cy={64} r={28} fill="#1B1E2B" />)}</g>
      <rect x={1680} y={160} width={10} height={610} fill="#C9CED8" />
      <path d={`M 1690 170 Q ${1760 + 10 * Math.sin(t * 6)} ${180 + 8 * Math.sin(t * 5)} 1820 170 L 1820 250 Q ${1760 + 10 * Math.sin(t * 6 + 1)} ${262 + 8 * Math.sin(t * 5)} 1690 250 Z`} fill="#E2342F" />
      <rect x={-200} y={760} width={2320} height={40} fill="#6FA85A" />
    </Layer>
    <Layer>
      <Grad id="slF" x={-200} y={790} w={2320} h={320} from="#6A6E80" to="#4A4E5E" />
      {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${-180 + i * 240} 800 L ${-260 + i * 260} 1100`} stroke="#F2F4F8" strokeWidth={8} opacity={0.6} />)}
      {children}
    </Layer>
    <Layer d={1.25} blur={4}><Dust t={t} n={10} o={0.25} color="#FFFFFF" /></Layer>
  </>
);
const Yard: React.FC<{ t: number; children: React.ReactNode; far?: React.ReactNode }> = ({ t, children, far }) => (
  <>
    <Layer d={0.5} blur={1.4}>
      <Grad id="ydSky" x={-200} y={0} w={2320} h={800} from="#8CCBF5" to="#E6F4FD" />
      <circle cx={1550} cy={170} r={80} fill="#FFE68A" /><Bloom x={1550} y={170} r={400} color="#FFE68A" o={0.6} />
      <path d="M 420 360 L 960 120 L 1500 360 Z" fill="#7A4A3A" />
      <rect x={480} y={350} width={960} height={430} fill="#F2E3C4" />
      <rect x={560} y={430} width={180} height={150} rx={6} fill="#BFE4F7" stroke="#FFFFFF" strokeWidth={10} />
      <rect x={1180} y={430} width={180} height={150} rx={6} fill="#BFE4F7" stroke="#FFFFFF" strokeWidth={10} />
      <rect x={800} y={470} width={320} height={310} fill="#D9D2C2" />{Array.from({ length: 7 }, (_, i) => <rect key={i} x={800} y={480 + i * 44} width={320} height={6} fill="#B9B2A2" />)}
      {[380, 1560].map((x) => <g key={x}><rect x={x - 12} y={560} width={24} height={220} fill="#6E5038" /><circle cx={x} cy={520} r={110} fill="#4F9A4F" /><circle cx={x + 60} cy={570} r={80} fill="#5FAF5F" /></g>)}
      <g transform={`translate(960 410) rotate(${1.5 * Math.sin(t * 2)})`}><rect x={-250} y={-50} width={500} height={100} rx={10} fill="#FFE14A" stroke="#0B0E1A" strokeWidth={6} /><text x={0} y={-4} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={44} fill="#0B0E1A">GARAGE SALE</text><text x={0} y={36} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={30} fill="#E2342F">EVERYTHING $1</text></g>
      {far}
      <rect x={-200} y={760} width={2320} height={40} fill="#5FAF5F" />
    </Layer>
    <Layer>
      <Grad id="ydF" x={-200} y={790} w={2320} h={320} from="#7AC46A" to="#5A9E4E" />
      {Array.from({ length: 40 }, (_, i) => <path key={i} d={`M ${-180 + i * 60} 1060 l 6 -24 l 6 24`} fill="#4F8A42" opacity={0.6} />)}
      {children}
    </Layer>
    <Layer d={1.25} blur={4}><Dust t={t} n={10} o={0.3} color="#FFF6D0" /></Layer>
  </>
);
const CarLot: React.FC<{ t: number; children: React.ReactNode }> = ({ t, children }) => (
  <>
    <Layer d={0.5} blur={1.4}>
      <Grad id="clSky" x={-200} y={0} w={2320} h={800} from="#F0A46A" to="#FCE0B8" />
      <rect x={680} y={300} width={560} height={96} rx={12} fill="#1F3E7A" stroke="#F2E6D8" strokeWidth={6} />
      <text x={960} y={368} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={66} fill="#FFE14A">USED CARS</text>
      {Array.from({ length: 22 }, (_, i) => { const x = 200 + i * 70, y = 540 + 26 * Math.sin(i * 0.45); return <path key={i} d={`M ${x} ${y} l 30 0 l -15 ${40 + 6 * Math.sin(t * 8 + i)} Z`} fill={["#E2342F", "#FFE14A", "#4FC3FF"][i % 3]} />; })}
      <path d={`M 200 ${540} Q 960 ${610} 1740 ${540}`} stroke="#3A3F52" strokeWidth={3} fill="none" />
      {[420, 1500].map((cx, i) => <g key={cx} transform={`translate(${cx} 760) scale(0.75)`}>
        <path d="M -220 -60 L -200 -120 L -120 -130 L -70 -200 L 80 -200 L 140 -130 L 210 -116 L 224 -60 Z" fill={i ? "#6B8FB8" : "#8A7A5A"} /><path d="M 140 -130 L 230 -210 L 250 -190 L 210 -116 Z" fill={i ? "#58789C" : "#76684C"} />
        {[-130, 130].map((w) => <circle key={w} cx={w} cy={-50} r={44} fill="#1B1E2B" />)}
        {[0, 1, 2].map((k) => { const q = (t * 0.6 + k / 3) % 1; return <circle key={k} cx={180 + Math.sin(t + k) * 14} cy={-210 - q * 160} r={20 + q * 30} fill="#8A8F9E" opacity={0.5 * (1 - q)} />; })}
      </g>)}
      <rect x={-200} y={760} width={2320} height={40} fill="#B9B2A2" />
    </Layer>
    <Layer>
      <Grad id="clF" x={-200} y={790} w={2320} h={320} from="#7A7E8E" to="#55596A" />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-120 + i * 300} y={900} width={160} height={10} fill="#FFE14A" opacity={0.6} />)}
      {children}
    </Layer>
    <Layer d={1.25} blur={4}><Dust t={t} n={10} o={0.25} /></Layer>
  </>
);

const Chip: React.FC<{ text: string; c?: string }> = ({ text, c = "#FFE14A" }) => (
  <div style={{ position: "absolute", top: 300, left: 0, right: 0, textAlign: "center" }}>
    <span style={{ display: "inline-block", padding: "8px 30px", borderRadius: 40, background: c, border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 46, color: "#0B0E1A" }}>{text}</span>
  </div>
);

// 0-3: the school parking lot. Tyler's dollar; 7 days; your bet; Chloe.
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(960, 600, 1.45), C(960, 590, 1.6)], [F(0, 0.5), C(800, 540, 2.4), C(800, 530, 2.6)], [S(1) - 0.1, C(1170, 540, 2.6), C(1170, 530, 2.9)], [S(2) - 0.1, C(1060, 580, 2.0), C(1060, 570, 2.15)], [S(3) - 0.1, C(960, 520, 2.7), C(960, 510, 2.9)]], t1);
  // the bill flies from Tyler's hand to you in 0.45-0.75 s
  const k = Math.min(1, Math.max(0, (t - 0.45) / 0.3));
  const flying = t >= 0.45 && t < 0.75;
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)">
        <SchoolLot t={t}>
          <Person x={950} y={955} s={0.94} look={CHLOE} mood={at<Mood>(t, [[0, "deadpan"], [S(2), "shocked"], [F(3, 0.5), "happy"]])} t={t} p={pose(t >= S(3) ? "holdBoth" : "hips", { turn: t >= S(2) ? -0.5 : 0.5 })} flip={t >= S(2)} lookX={0.7} {...say(t, "CHLOE")} seed={4} />
          <Person x={790} y={985} look={TYLER} mood={at<Mood>(t, [[0, "smug"], [S(3), "laugh"]])} t={t} p={pose(t < 0.45 ? "reach" : t < S(1) ? "point" : "hips", { turn: 0.5 })} lookX={0.7} {...say(t, "TYLER")} hold={t < 0.45 ? <Dollar s={0.9} /> : undefined} seed={3} />
          <Person x={1170} y={985} look={ME} mood={at<Mood>(t, [[0, "shocked"], [S(1), "deadpan"], [S(2), "smug"], [S(3), "happy"]])} t={t} p={pose(t >= S(2) ? "wave" : t >= 0.75 ? "holdUp" : "stand", { turn: -0.5 })} flip lookX={0.7} {...say(t, "YOU")} hold={t >= 0.75 && t < S(2) ? <Dollar s={1.1} /> : undefined} seed={1} />
          {flying && <g transform={`translate(${880 + 260 * k} ${600 - 160 * Math.sin(k * Math.PI)}) rotate(${k * 540})`}><Dollar s={1.1} /></g>}
        </SchoolLot>
      </VFrame>
      <Label t={t} at={F(0, 0.55)} until={S(1) - 0.1} y={1330} text="TYLER: RICH KID" bg="#FFFFFF" />
      {t >= S(1) && t < S(2) && <BigWord t={t} at={F(1, 0.55)} text="$1" c="#8FD48A" top={1150} size={180} />}
      <Label t={t} at={F(2, 0.55)} y={1330} until={S(3) + 0.3} text="CHLOE: MY CRUSH" bg="#FFB3D1" />
    </AbsoluteFill>
  );
};

// 4-5: day 1, the garage sale. The dollar buys a card; Theo knows what it is. Chloe's photo is on the table.
const Sale: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(960, 600, 1.45), C(960, 590, 1.55)], [F(4, 0.33), C(1010, 830, 2.6), C(1010, 830, 2.8)], [F(4, 0.62), C(1080, 560, 2.4), C(1040, 550, 2.6)], [S(5) - 0.1, C(820, 540, 2.5), C(820, 530, 2.7)]], t1);
  const theoX = keys(t, [[S(4) - 0.4, 560], [S(4) + 0.9, 760]]);
  const bought = t >= F(4, 0.7);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)">
        <Yard t={t}>
          <SaleTable t={t} x={960} y={1000} card={!bought} />
          <Person x={theoX} y={985} look={THEO} mood={at<Mood>(t, [[0, "happy"], [S(5), "shocked"]])} t={t} p={pose(t < S(4) + 0.9 ? "wave" : "point", { turn: 0.5 }, t < S(4) + 0.9 ? walk(t) : {})} lookX={0.7} {...say(t, "THEO")} seed={2} />
          <Person x={1180} y={985} look={ME} mood={at<Mood>(t, [[0, "happy"], [S(5), "shocked"]])} t={t} p={pose(bought ? "holdUp" : "reach", { turn: -0.5 })} flip lookX={0.7} hold={bought ? <g transform="scale(0.42)"><RareCard t={t} /></g> : <Dollar s={0.8} />} seed={1} />
        </Yard>
      </VFrame>
      <Label t={t} at={F(5, 0.55)} y={1330} text="WORTH $400" bg="#8FD48A" />
    </AbsoluteFill>
  );
};

// 6-8: day 3, your room: the broken console, the tutorial, then the bike outside.
const Fix: React.FC<ShotProps> = ({ t, t1 }) => {
  const outside = t >= S(8) - 0.1;
  const cam = cuts(t, [[0, C(960, 600, 1.45), C(960, 590, 1.55)], [F(6, 0.55), C(1060, 560, 2.6), C(1060, 550, 2.8)], [S(7) - 0.1, C(800, 540, 2.5), C(800, 530, 2.7)], [S(8) - 0.1, C(960, 600, 1.5), C(960, 590, 1.6)]], t1);
  const fixed = t >= F(6, 0.7);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.08)">
        {!outside ? <Bedroom t={t} clock="2:47" day="DAY 3" night>
          <Person x={800} y={985} look={THEO} mood={at<Mood>(t, [[0, "worried"], [S(7), "shocked"]])} t={t} p={pose("phone", { turn: 0.5 })} lookX={0.7} {...say(t, "THEO")} seed={2} />
          <Person x={1080} y={985} look={ME} mood={at<Mood>(t, [[0, "determined"], [F(6, 0.7), "laugh"]])} t={t} p={pose("holdBoth", { turn: -0.5 })} flip lookX={0.7} lookY={0.6} hold={<g transform="translate(-20 30)"><Console t={t} fixed={fixed} /></g>} seed={1} sweat={!fixed} />
        </Bedroom> : <Street t={t} light="green">
          <DirtBike x={880} y={1000} t={0} />
          <Person x={1150} y={985} look={ME} mood="laugh" t={t} p={pose(t >= F(8, 0.55) ? "holdUp" : "point", { turn: -0.5 })} flip lookX={0.7} hold={t >= F(8, 0.55) ? <g transform="scale(1.2)"><Dollar /><g transform="translate(14 -10)"><Dollar /></g><g transform="translate(28 -20)"><Dollar /></g></g> : undefined} seed={1} />
        </Street>}
      </VFrame>
      {t >= S(7) && t < S(8) - 0.1 && <PhoneCard t={t} at={S(7)} title="Theo's phone" top={1060} h={330} glow="#FF4D4D">
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 150, height: 96, borderRadius: 12, background: "#1B1E2B", display: "flex", alignItems: "center", justifyContent: "center" }}><div style={{ width: 0, height: 0, borderLeft: "34px solid #FF4D4D", borderTop: "22px solid transparent", borderBottom: "22px solid transparent" }} /></div>
          <div style={{ fontWeight: 900, fontSize: 40, color: "#0B0E1A", lineHeight: 1.1 }}>HOW TO FIX ANY CONSOLE<br /><span style={{ fontSize: 30, color: "#5A6178" }}>2.1M views</span></div>
        </div>
      </PhoneCard>}
      {!fixed && <Label t={t} at={F(6, 0.2)} y={1330} text="BROKEN CONSOLE" bg="#FF8A8A" />}
      {fixed && t < S(7) && <Label t={t} at={F(6, 0.72)} y={1330} text="FIXED: WORTH $900" bg="#8FD48A" />}
      {outside && <Label t={t} at={S(8) + 0.2} until={F(8, 0.5)} y={420} text="CONSOLE → DIRT BIKE" bg="#FFFFFF" />}
      {outside && <PlusMoney t={t} at={F(8, 0.6)} text="SOLD: $3,000" y={1400} />}
    </AbsoluteFill>
  );
};

// 9-11: day 6, the used-car lot. $12,000; you're $9,000 short; the deal.
const Lot: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(960, 600, 1.45), C(960, 560, 1.75)], [S(10) - 0.1, C(1180, 540, 2.6), C(1180, 530, 2.8)], [S(11) - 0.1, C(780, 540, 2.6), C(780, 530, 2.8)], [F(11, 0.55), C(960, 600, 1.5), C(960, 590, 1.6)]], t1);
  const shake = t >= F(11, 0.55);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)">
        <CarLot t={t}>
          <Convertible x={970} y={1000} t={t} tag={shake ? "SOLD" : "$12,000"} />
          <Person x={shake ? 820 : 780} y={985} look={OWNER} mood={at<Mood>(t, [[0, "deadpan"], [S(11), "happy"]])} t={t} p={pose(shake ? "reach" : "hips", { turn: 0.5 })} lookX={0.7} {...say(t, "OWNER")} seed={5} />
          <Person x={shake ? 1100 : 1180} y={985} look={ME} mood={at<Mood>(t, [[0, "worried"], [S(10), "determined"], [F(11, 0.55), "laugh"]])} t={t} p={pose(shake ? "reach" : t >= S(10) ? "pointL" : "stand", { turn: -0.5 })} flip lookX={0.7} {...say(t, "YOU")} seed={1} />
        </CarLot>
      </VFrame>
      {t < S(10) && <Label t={t} at={F(9, 0.5)} y={1330} text="YOU'RE $9,000 SHORT" bg="#FF4D6D" />}
      {t >= S(10) && t < S(11) && <Label t={t} at={F(10, 0.4)} y={1330} text="+ FIX 3 CARS FREE" bg="#FFE14A" />}
      {shake && <BigWord t={t} at={F(11, 0.6)} text="DEAL!" c="#8FD48A" top={1180} size={150} />}
    </AbsoluteFill>
  );
};

// 12-17: prom. Shot A: Tyler and Chloe at his rented limo. Shot B: your convertible pulls in, you step up.
// From line 13 the three of them (no cars): Tyler's face, the twist with the memory card, the dollar, the question.
const PromScene: React.FC<ShotProps> = ({ t, t1 }) => {
  const b = F(12, 0.45), arrive = F(12, 0.75), trio = S(13) - 0.1;
  const cam = cuts(t, [[0, C(960, 600, 1.45), C(960, 590, 1.55)], [b, C(960, 600, 1.45), C(960, 590, 1.5)], [trio, C(780, 540, 2.6), C(780, 530, 2.8)], [S(14) - 0.1, C(960, 520, 2.7), C(960, 510, 2.9)], [S(15) - 0.1, C(1170, 540, 2.7), C(1170, 530, 2.9)], [S(16) - 0.1, C(960, 540, 2.5), C(960, 530, 2.7)], [S(17) - 0.1, C(1060, 580, 1.9), C(1060, 570, 2.05)]], t1);
  const carX = keys(t, [[b, 1900], [arrive, 960]]);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.15)">
        <Prom t={t} banner={false}>
          {t < b && <>
            <Person x={790} y={850} look={CHLOE_PROM} mood="neutral" t={t} p={pose("holdBoth", { turn: 0.5 })} lookX={0.7} seed={4} />
            <Person x={1150} y={850} look={TYLER_PROM} mood="smug" t={t} p={pose("hips", { turn: -0.5 })} flip lookX={0.7} seed={3} />
            <Limo x={960} y={885} />
          </>}
          {t >= b && t < trio && <>
            {t >= arrive && <Person x={960} y={800} look={ME_PROM} mood="smug" t={t} p={pose("wave", { turn: 0 })} seed={1} />}
            <Convertible x={carX} y={885} t={t} driving={t < arrive} />
          </>}
          {t >= trio && <>
            <Person x={760} y={985} look={TYLER_PROM} mood={at<Mood>(t, [[0, "shocked"], [S(14), "angry"]])} t={t} p={pose("facepalm", { turn: 0.5 })} lookX={0.7} {...say(t, "TYLER")} seed={3} />
            <Person x={960} y={970} s={0.96} look={CHLOE_PROM} mood={at<Mood>(t, [[0, "shocked"], [S(14), "smug"], [S(16), "love"]])} t={t} p={pose("holdBoth", { turn: t >= S(14) ? 0.5 : -0.5 })} flip={t < S(14)} lookX={0.7} {...say(t, "CHLOE")} seed={4} />
            <Person x={1170} y={985} look={ME_PROM} mood={at<Mood>(t, [[0, "smug"], [S(15), "shocked"], [S(16), "love"]])} t={t} p={pose("stand", { turn: -0.5 })} flip lookX={0.7} {...say(t, "YOU")} seed={1} />
          </>}
        </Prom>
      </VFrame>
      {t < b && <Label t={t} at={F(12, 0.15)} y={1330} text="HIS LIMO: RENTED" bg="#FFFFFF" />}
      {t >= b && t < trio && <Label t={t} at={arrive} y={1330} text="YOUR CAR: OWNED" bg="#FFE14A" />}
      {/* the memory: day 1, the sale table, her photo circled */}
      {t >= F(14, 0.35) && t < S(15) && <PhoneCard t={t} at={F(14, 0.35)} title="DAY 1 · THE GARAGE SALE" top={1170} h={340} glow="#FFB3D1">
        <svg viewBox="-300 -230 600 260" width="100%" height={210} style={{ filter: "sepia(0.35)" }}>
          <rect x={-300} y={-230} width={600} height={260} fill="#E6F4FD" />
          <SaleTable t={t} x={0} y={20} card />
          <circle cx={-10} cy={-130} r={70} fill="none" stroke="#FF2D55" strokeWidth={8} strokeDasharray={`${Math.max(0, Math.min(1, (t - F(14, 0.45)) / 0.4)) * 440} 440`} />
        </svg>
      </PhoneCard>}
      {/* she holds up Tyler's dollar, drawn in front so nobody's shoulder hides it */}
      {t >= F(16, 0.15) && t < S(17) && <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><g transform={`translate(540 ${1330 - 40 * Math.min(1, (t - F(16, 0.15)) / 0.3)}) rotate(${4 * Math.sin(t * 5)})`}><Dollar s={2.6} /></g></svg>}
      {t >= S(16) && t < S(17) && <Label t={t} at={F(16, 0.35)} y={1440} text="TYLER'S $1" bg="#8FD48A" />}
      {t >= S(17) && <BigWord t={t} at={S(17) + 0.05} text="WHAT WOULD YOU DO?" c="#FFE14A" top={330} size={92} />}
    </AbsoluteFill>
  );
};

const chip = (scene: string) => ({ hook: "PROM IN 7 DAYS", sale: "6 DAYS LEFT", fix: "4 DAYS LEFT", lot: "1 DAY LEFT" } as Record<string, string>)[scene];
const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, sale: Sale, fix: Fix, lot: Lot, prom: PromScene };
export const Short: React.FC = () => (
  <VShell titles={{ sale: "DAY 1", fix: "DAY 3", lot: "DAY 6", prom: "PROM NIGHT" }} timeline={TL} name="dollar" shots={shots} colors={{ YOU: "#8FB8FF", TYLER: "#7FCB7A", CHLOE: "#FFB3D1", THEO: "#FFC27A", OWNER: "#D9D2C2" }} bg="#1A2A40"
    hud={(t, scene) => {
      const v = keys(t, worth());
      const c = t - (TL.lines.find((l) => l.scene === scene)?.start ?? 0) > 1.3 ? chip(scene) : undefined;
      return <>
        <TopCounter t={t} label="MY $1 TRADE-UP" value={v} moving={Math.abs(keys(t + 0.05, worth()) - v) > 0.5} c="#8FD48A" />
        {c && t > 0.8 && <Chip text={c} />}
      </>;
    }} />
);
