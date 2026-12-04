// Sets for "What If You Got $1,000 Every Time Someone Underestimated You?": the Sterling gala ballroom and a
// supercar showroom. Same shape as tw/sets.tsx: far layer, subject plane (children), foreground.
import React from "react";
import { Layer, Grad, Bloom, Dust, GroundShadow, Person, pose, extra, rnd } from "../v2/kit";
import { T } from "../tw/sets";

type SetProps = { t: number; children?: React.ReactNode; fg?: React.ReactNode };

// rich guests at round tables in the foreground; mood + standing (0..1, the ovation)
export const Tables: React.FC<{ t: number; mood: "laugh" | "shocked" | "happy" | "neutral"; stand?: (i: number) => number }> = ({ t, mood, stand = () => 0 }) => (
  <>
    {[[260, 1150], [960, 1190], [1660, 1150]].map(([x, y], k) => (
      <g key={x}>
        {[-170, -60, 60, 170].map((dx, i) => {
          const s = stand(k * 4 + i);
          return <Person key={dx} x={x + dx} y={y - 110 + 40 - s * 60} look={{ ...extra(20 + k * 4 + i), outfit: i % 2 ? "suit" : "blouse" }} mood={mood} t={t} p={pose(s > 0.5 ? "cheer" : "sit", { turn: dx < 0 ? 0.3 : -0.3 })} flip={dx > 0} shadow={false} seed={60 + k * 4 + i} s={0.9} />;
        })}
        <ellipse cx={x} cy={y - 40} rx={260} ry={46} fill="#F7F3EA" stroke="#C9B48A" strokeWidth={4} />
        <rect x={x - 250} y={y - 40} width={500} height={120} fill="#F7F3EA" />
        <circle cx={x} cy={y - 70} r={18} fill="#FFE6A0" /><Bloom x={x} y={y - 70} r={80} color="#FFD98A" o={0.5} />
      </g>
    ))}
  </>
);

export const Gala: React.FC<SetProps & { spot?: number; dim?: number }> = ({ t, children, fg, spot = 0, dim = 0 }) => (
  <>
    <Layer d={0.55} blur={1.6}>
      <Grad id="galW" x={-200} y={0} w={2320} h={1000} from="#3A1420" to="#6A2232" />
      {/* red velvet curtains and the gold banner */}
      {Array.from({ length: 14 }, (_, i) => <rect key={i} x={-200 + i * 170} y={0} width={150} height={1000} rx={60} fill={i % 2 ? "#7A1E2E" : "#8E2636"} opacity={0.9} />)}
      <g transform="translate(960 150)"><rect x={-430} y={-58} width={860} height={116} rx={14} fill="#1E0A10" stroke="#E8C46A" strokeWidth={8} /><T x={0} y={20} s={56} w={900} c="#E8C46A" ls={4}>STERLING CHARITY GALA</T></g>
      {/* chandeliers */}
      {[400, 1520].map((x) => <g key={x}><line x1={x} y1={0} x2={x} y2={120} stroke="#C9A24A" strokeWidth={6} />{Array.from({ length: 7 }, (_, k) => <circle key={k} cx={x - 120 + k * 40} cy={150 + Math.abs(k - 3) * -10 + 30} r={10} fill="#FFF4D0" />)}<Bloom x={x} y={170} r={300} color="#FFE6A0" o={0.6} /></g>)}
    </Layer>
    <Layer>
      {/* the stage */}
      <Grad id="galF" x={-200} y={770} w={2320} h={330} from="#5A3A2A" to="#2A1A14" />
      <rect x={300} y={760} width={1320} height={230} fill="#3A2418" stroke="#E8C46A" strokeWidth={6} />
      {Array.from({ length: 12 }, (_, i) => <line key={i} x1={300 + i * 110} y1={760} x2={300 + i * 110} y2={990} stroke="#2A1810" strokeWidth={4} />)}
      {/* microphone stand */}
      <g transform="translate(960 985)"><line x1={0} y1={0} x2={0} y2={-330} stroke="#1B1E2B" strokeWidth={8} /><ellipse cx={0} cy={-340} rx={16} ry={24} fill="#3B3F4F" /><ellipse cx={0} cy={0} rx={60} ry={12} fill="#1B1E2B" /></g>
      {children}
      {spot > 0 && <g style={{ mixBlendMode: "screen" }}><polygon points={`900,-20 1020,-20 ${960 + 260},990 ${960 - 260},990`} fill="#FFF1C8" opacity={0.28 * spot} /><ellipse cx={960} cy={985} rx={260} ry={40} fill="#FFF1C8" opacity={0.35 * spot} /></g>}
      <rect x={-200} y={0} width={2320} height={1100} fill="#05030F" opacity={dim * 0.5} />
    </Layer>
    <Layer d={1.2} blur={3}>{fg}<Dust t={t} n={12} o={0.35} color="#FFE6A0" /></Layer>
  </>
);

// a supercar showroom: glass wall, the yellow car on a turntable, the brand sign
export const Showroom: React.FC<SetProps & { car: React.ReactNode }> = ({ t, children, fg, car }) => (
  <>
    <Layer d={0.6} blur={1.8}>
      <Grad id="shoW" x={-200} y={0} w={2320} h={1000} from="#DCE6F0" to="#AFC0D2" />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-200 + i * 280} y={60} width={250} height={700} fill="#E9F4FF" stroke="#8A9AB0" strokeWidth={6} opacity={0.8} />)}
      <g transform="translate(960 140)"><rect x={-300} y={-55} width={600} height={110} rx={12} fill="#0B0E1A" /><T x={0} y={20} s={56} w={900} c="#F2C230" ls={8}>LUXE MOTORS</T></g>
      <Bloom x={960} y={300} r={700} color="#FFFFFF" o={0.4} />
    </Layer>
    <Layer>
      <Grad id="shoF" x={-200} y={770} w={2320} h={330} from="#F2F4F8" to="#C9CED8" />
      {Array.from({ length: 10 }, (_, i) => <line key={i} x1={-200 + i * 260} y1={770} x2={-400 + i * 300} y2={1100} stroke="#B0B8C8" strokeWidth={3} />)}
      <ellipse cx={1200} cy={900} rx={420} ry={60} fill="#0B0E1A" opacity={0.12} />
      {car}
      <g transform="translate(1520 860)"><rect x={-60} y={-80} width={120} height={80} rx={8} fill="#FFFFFF" stroke="#0B0E1A" strokeWidth={4} /><T x={0} y={-30} s={30} w={900} c="#D9434F">$287,000</T></g>
      {children}
    </Layer>
    <Layer d={1.25} blur={4}>{fg}<Dust t={t} n={8} o={0.2} /></Layer>
  </>
);

// the chess stream on your monitor (subject plane prop): board + a chat column filling with L's
export const Monitor: React.FC<{ t: number; x: number; y: number; spam: number; label: string }> = ({ t, x, y, spam, label }) => {
  const msgs = ["no chance", "L", "L", "ratio", "bro is cooked", "L", "no chance", "LLLL", "L", "nah"];
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-300} y={-200} width={600} height={360} rx={18} fill="#0B0E1A" stroke="#3B3F4F" strokeWidth={8} />
      {Array.from({ length: 64 }, (_, i) => <rect key={i} x={-280 + (i % 8) * 40} y={-180 + Math.floor(i / 8) * 40} width={40} height={40} fill={(i + Math.floor(i / 8)) % 2 ? "#7A5A3A" : "#E9D6B0"} />)}
      <rect x={60} y={-180} width={220} height={320} fill="#151A30" />
      {Array.from({ length: Math.min(9, Math.floor(spam * 9)) }, (_, k) => <text key={k} x={72} y={-150 + k * 34} fontFamily="Inter, sans-serif" fontWeight={800} fontSize={22} fill={k % 3 ? "#FF8A8A" : "#C9CED8"}>{msgs[(k + Math.floor(t * 4)) % msgs.length]}</text>)}
      <rect x={-300} y={150} width={600} height={30} fill="#D9434F" /><text x={0} y={172} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={22} fill="#FFFFFF">{label}</text>
      <rect x={-20} y={160} width={40} height={120} fill="#3B3F4F" /><rect x={-120} y={270} width={240} height={20} rx={8} fill="#3B3F4F" />
      <GroundShadow x={0} y={290} rx={140} />
      <circle cx={-260} cy={-170} r={rnd(1) > 2 ? 0 : 10} fill="#FF4B4B" opacity={t % 1 < 0.6 ? 1 : 0.2} />
    </g>
  );
};
