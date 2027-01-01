// The surgery series' own look (2026-12-27; the user gave free rein on the picture): ink outlines on the people,
// a lit hospital room and night bedroom composed for the phone's narrow view (world x ~680-1380), and camera punches.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Person as Base, Layer, Grad, Bloom, Dust, Shafts, GroundShadow, Cam } from "../v2/kit";

const INK = "#151326";
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 3.7) * 43758.5453; return x - Math.floor(x); };
export const Person: React.FC<React.ComponentProps<typeof Base>> = ({ shadow = true, ...p }) => {
  const id = "ink" + React.useId().replace(/:/g, "");
  return (
    <g>
      {shadow && <GroundShadow x={p.x} y={p.y + 4} rx={130} o={0.5} />}
      <defs><filter id={id} filterUnits="userSpaceOnUse" x={p.x - 320} y={p.y - 660} width={640} height={720}>
        <feMorphology in="SourceAlpha" operator="dilate" radius="4.5" result="d" /><feFlood floodColor={INK} /><feComposite in2="d" operator="in" result="o" />
        <feMerge><feMergeNode in="o" /><feMergeNode in="SourceGraphic" /></feMerge></filter></defs>
      <g filter={`url(#${id})`}><Base {...p} shadow={false} /></g>
    </g>
  );
};
// Mr. Hale's age and temper, drawn over the head: furrows, eye bags, deep cheek lines, a heavy grey moustache
export const HaleFace: React.FC = () => (
  <g fill="none" strokeLinecap="round" stroke="#7A4A2E" strokeWidth={3.5} opacity={0.95}>
    <path d="M -30 -56 Q 0 -62 30 -56 M -24 -46 Q 0 -51 24 -46" opacity={0.7} /><path d="M -5 -34 l -2 14 M 7 -34 l 2 14" />
    <path d="M -44 17 Q -31 23 -18 17 M 20 17 Q 32 23 45 17" opacity={0.7} /><path d="M -34 30 Q -42 46 -34 60 M 36 30 Q 44 46 36 60" />
    <path d="M -29 41 C -22 26 -6 25 1 31 C 8 25 24 26 31 41 C 18 38 10 37 1 37 C -8 37 -18 38 -29 41 Z" fill="#8E9199" stroke="#6C7078" strokeWidth={2.5} strokeLinejoin="round" />
  </g>
);

// a short zoom punch and shake on each hit (moves the camera, not the frame, so no edge ever shows)
export const punch = (t: number, cam: Cam, hits: number[]): Cam => {
  const k = hits.reduce((s, h) => s + (t >= h ? Math.exp(-(t - h) * 6) : 0), 0);
  return { x: cam.x + Math.sin(t * 91) * 9 * k, y: cam.y + Math.cos(t * 77) * 6 * k, z: cam.z * (1 + 0.13 * k) };
};

// light over a finished picture: a warm or cold key from one side, dark on the other
export const Light: React.FC<{ key1: string; dark: string; side?: "left" | "right" }> = ({ key1, dark, side = "left" }) => (
  <>
    <AbsoluteFill style={{ background: `linear-gradient(${side === "left" ? 115 : 245}deg, ${key1} 28%, transparent 62%)`, mixBlendMode: "soft-light" }} />
    <AbsoluteFill style={{ background: `linear-gradient(${side === "left" ? 115 : 245}deg, transparent 45%, ${dark} 78%)`, mixBlendMode: "multiply", opacity: 0.55 }} />
  </>
);
// comic speed lines behind the people, for the insult and the lie
export const Burst: React.FC<{ x: number; y: number; t: number; c: string }> = ({ x, y, t, c }) => (
  <g opacity={0.5}>{Array.from({ length: 26 }, (_, i) => {
    const a = (i / 26) * 6.283 + Math.floor(t * 12) * 0.37, w = 0.035 + 0.03 * ((i * 7) % 3), r = 210 + ((i * 53) % 90);
    return <path key={i} d={`M ${x + r * Math.cos(a)} ${y + r * Math.sin(a)} L ${x + 1300 * Math.cos(a - w)} ${y + 1300 * Math.sin(a - w)} L ${x + 1300 * Math.cos(a + w)} ${y + 1300 * Math.sin(a + w)} Z`} fill={c} />;
  })}</g>
);

const City: React.FC<{ y: number; c: string; lit: string }> = ({ y, c, lit }) => (
  <g>{Array.from({ length: 9 }, (_, i) => { const h = 90 + ((i * 67) % 130); return <g key={i}><rect x={i * 46} y={y - h} width={42} height={h} fill={c} />{[0, 1, 2, 3].map((k) => <rect key={k} x={i * 46 + 8 + (k % 2) * 16} y={y - h + 14 + k * 20} width={9} height={11} fill={lit} opacity={(i + k) % 3 ? 0.85 : 0.15} />)}</g>; })}</g>
);

// her dad's hospital room at sunset. dad = drawn sitting up in the bed at bedX (seen from the foot end)
export const Room: React.FC<{ t: number; bedX: number; dad: React.ReactNode; behind?: React.ReactNode; children?: React.ReactNode }> = ({ t, bedX, dad, behind, children }) => {
  const beat = (t * 1.25) % 1;
  return (
    <>
      <Layer d={0.75} blur={0.9}>
        <Grad id="rmW" x={-200} y={0} w={2320} h={1000} from="#3F7F8C" to="#8CC3BE" />
        <rect x={-200} y={640} width={2320} height={14} fill="#E8D9B8" /><rect x={-200} y={654} width={2320} height={340} fill="#2F6673" />
        {Array.from({ length: 16 }, (_, i) => <rect key={i} x={-190 + i * 150} y={672} width={132} height={300} rx={6} fill="#FFFFFF" opacity={0.05} />)}
        {/* window: a sunset city */}
        <g transform="translate(690 170)"><rect x={-16} y={-16} width={352} height={372} rx={10} fill="#F2E6CC" /><Grad id="rmS" x={0} y={0} w={320} h={340} from="#FF8A5C" to="#FFD98A" />
          <circle cx={210} cy={215} r={50} fill="#FFF3C4" /><clipPath id="rmc"><rect width={320} height={340} /></clipPath><g clipPath="url(#rmc)"><City y={340} c="#7A4468" lit="#FFE08A" /></g>
          <rect x={154} y={0} width={12} height={340} fill="#F2E6CC" /><rect x={0} y={160} width={320} height={10} fill="#F2E6CC" /></g>
        <Bloom x={860} y={380} r={420} color="#FFB36B" o={0.55} />
        <g transform="translate(1290 170)"><rect width={230} height={90} rx={10} fill="#C8343F" /><text x={115} y={60} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={38} fill="#FFFFFF">ROOM 12</text></g>
      </Layer>
      <Layer>
        <Grad id="rmF" x={-200} y={850} w={2320} h={320} from="#4B6E7A" to="#243B4C" />
        <Shafts x={640} y={300} w={360} h={760} skew={300} t={t} o={0.35} color="#FFC98A" />
        {/* IV drip */}
        <g transform={`translate(${bedX + 168} 0)`}><rect x={-4} y={430} width={8} height={520} fill="#C9D3E0" /><rect x={-36} y={426} width={72} height={8} rx={4} fill="#C9D3E0" /><rect x={-34} y={440} width={40} height={74} rx={10} fill="#D8F2FF" stroke={INK} strokeWidth={4} /><rect x={-31} y={472} width={34} height={38} rx={7} fill="#7FC8F0" /><circle cx={-14} cy={522 + ((t * 60) % 40)} r={3.5} fill="#7FC8F0" /></g>
        {/* bed head, pillow, monitor */}
        <rect x={bedX - 150} y={560} width={300} height={330} rx={26} fill="#D9E4EA" stroke={INK} strokeWidth={6} /><rect x={bedX - 118} y={590} width={236} height={190} rx={40} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
        <g transform={`translate(${bedX - 78} 330)`}><rect width={196} height={120} rx={12} fill="#10182A" stroke={INK} strokeWidth={6} />
          <clipPath id="mon"><rect x={8} y={8} width={180} height={104} /></clipPath>
          <g clipPath="url(#mon)"><path d={Array.from({ length: 5 }, (_, i) => { const x = i * 60 - beat * 60; return `${i ? "L" : "M"} ${x} 64 l 18 0 l 6 -10 l 6 10 l 5 0 l 5 -38 l 7 56 l 5 -18 l 8 0`; }).join(" ")} stroke="#5CFFA0" strokeWidth={4} fill="none" /></g>
          <text x={150} y={34} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={24} fill="#FF7A8A" opacity={beat < 0.3 ? 1 : 0.5}>♥ 75</text></g>
        {behind}
        {dad}
        {/* blanket over his legs, footboard */}
        <path d={`M ${bedX - 128} 800 Q ${bedX} 770 ${bedX + 128} 800 L ${bedX + 158} 960 L ${bedX - 158} 960 Z`} fill="#F4F7FA" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d={`M ${bedX - 133} 826 Q ${bedX} 796 ${bedX + 133} 826 L ${bedX + 158} 960 L ${bedX - 158} 960 Z`} fill="#3E8FA3" /><path d={`M ${bedX - 40} 830 L ${bedX - 56} 940 M ${bedX + 50} 826 L ${bedX + 70} 940`} stroke="#2C7185" strokeWidth={7} strokeLinecap="round" />
        <rect x={bedX - 168} y={930} width={336} height={56} rx={14} fill="#C7D5DD" stroke={INK} strokeWidth={6} />
        {children}
      </Layer>
      <Layer d={1.25} blur={4}><Dust t={t} n={22} color="#FFDDAA" /></Layer>
    </>
  );
};

// your bedroom at night: moon and rain in the window, a lamp, a glowing laptop. cash = bills raining (the app sale)
export const Night: React.FC<{ t: number; cash?: boolean; alarm?: boolean; children: React.ReactNode }> = ({ t, cash, alarm, children }) => (
  <>
    <Layer d={0.75} blur={0.9}>
      <Grad id="ntW" x={-200} y={0} w={2320} h={1000} from="#251F52" to="#4A3A7C" />
      <g transform="translate(900 180)"><rect x={-14} y={-14} width={298} height={378} rx={10} fill="#171433" /><Grad id="ntS" x={0} y={0} w={270} h={350} from="#101A4A" to="#3B4C9A" />
        <circle cx={190} cy={86} r={38} fill="#FFF6D8" /><clipPath id="ntc"><rect width={270} height={350} /></clipPath>
        <g clipPath="url(#ntc)"><City y={350} c="#161B45" lit="#FFD86B" />{!cash && Array.from({ length: 34 }, (_, i) => { const y = ((rnd(i) * 420 + t * (560 + rnd(i + 50) * 160)) % 420) - 40, x = rnd(i + 90) * 280; return <line key={i} x1={x} y1={y} x2={x - 7} y2={y + 30} stroke="#BFD4FF" strokeWidth={2.5} opacity={0.5} />; })}</g>
        <rect x={129} y={0} width={12} height={350} fill="#171433" /></g>
      <Bloom x={1080} y={280} r={330} color="#8FA8FF" o={0.4} />
      <g transform="translate(620 230) rotate(-3)"><rect width={190} height={250} rx={8} fill="#F08A3C" stroke="#171433" strokeWidth={6} /><circle cx={95} cy={95} r={50} fill="#FFE14A" /><text x={95} y={212} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={34} fill="#251F52">CODE</text></g>
      <path d="M -200 120 H 2120" stroke={alarm ? "#FF4D6A" : "#B56BFF"} strokeWidth={10} /><Bloom x={900} y={120} r={420} color={alarm ? "#FF4D6A" : "#B56BFF"} o={alarm ? 0.3 + 0.25 * Math.abs(Math.sin(t * 5)) : 0.4} />
    </Layer>
    <Layer>
      <Grad id="ntF" x={-200} y={850} w={2320} h={320} from="#2C2450" to="#171233" />
      {/* desk, laptop, lamp */}
      <rect x={1010} y={742} width={330} height={26} rx={8} fill="#8A5E46" stroke={INK} strokeWidth={5} /><rect x={1030} y={768} width={22} height={210} fill="#6B4735" /><rect x={1298} y={768} width={22} height={210} fill="#6B4735" />
      <g transform="translate(1040 742)"><path d="M 0 -84 L 116 -84 L 122 0 L -6 0 Z" fill="#1A1E33" stroke={INK} strokeWidth={5} /><path d="M 8 -76 L 108 -76 L 112 -10 L 4 -10 Z" fill={cash ? "#5CFFA0" : "#7FB8FF"} /></g><Bloom x={1096} y={690} r={190} color={cash ? "#5CFFA0" : "#7FB8FF"} o={0.6} />
      <path d="M 1270 742 L 1270 650 L 1230 610" stroke="#E0A53C" strokeWidth={9} fill="none" strokeLinecap="round" /><path d="M 1196 624 L 1246 590 L 1262 634 Z" fill="#FFC45A" stroke={INK} strokeWidth={4} /><Bloom x={1210} y={670} r={200} color="#FFC46B" o={0.6} />
      {cash && Array.from({ length: 26 }, (_, i) => { const y = ((i * 97 + t * (210 + (i % 5) * 40)) % 1100) - 60, x = 640 + ((i * 131) % 460) + Math.sin(t * 2 + i) * 18; return <g key={i} transform={`translate(${x} ${y}) rotate(${Math.sin(t * 3 + i) * 40}) scale(1 ${0.55 + 0.45 * Math.abs(Math.cos(t * 4 + i))})`}><rect x={-25} y={-13} width={50} height={26} rx={4} fill="#4FC57E" stroke="#1C6B42" strokeWidth={3} /><circle r={7} fill="#D6FFE4" /></g>; })}
      {children}
    </Layer>
    <Layer d={1.25} blur={4}><Dust t={t} n={16} color="#C9B8FF" /></Layer>
  </>
);
