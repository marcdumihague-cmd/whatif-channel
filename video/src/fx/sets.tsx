// Sets and props for "What If You Could Fix Anything You Touch?" (episode 11). Shared sets come from ../tw/sets.
// The motif: a fix is a gold shimmer that sweeps over the thing while 1-2-3 counts, then it is like new.
import React from "react";
import { Layer, Grad, Shafts, Bloom, Dust, GroundShadow, rnd, shade } from "../v2/kit";
import { T } from "../tw/sets";
import { ease, pop } from "../ll/kit";

type SetProps = { t: number; children?: React.ReactNode; fg?: React.ReactNode; far?: React.ReactNode };
const GOLD = "#FFD24A";

// the fix: gold sparks and a sweeping band over a w x h box centred on (x, y), from `at` for `d` seconds
export const FixGlow: React.FC<{ t: number; at: number; x: number; y: number; w: number; h: number; d?: number }> = ({ t, at, x, y, w, h, d = 1.6 }) => {
  if (t < at || t > at + d + 0.6) return null;
  const q = Math.min(1, (t - at) / d), out = ease(t, at + d, at + d + 0.6);
  return (
    <g style={{ mixBlendMode: "screen" }} opacity={1 - out}>
      <Bloom x={x} y={y} r={Math.max(w, h) * 0.9} color={GOLD} o={0.55} />
      <rect x={x - w / 2 + w * q - 40} y={y - h / 2} width={80} height={h} fill="#FFF3B8" opacity={0.6} transform={`skewX(-18)`} />
      {Array.from({ length: 22 }, (_, i) => { const p = (q * 1.4 + rnd(i)) % 1; return <circle key={i} cx={x + (rnd(i + 3) - 0.5) * w} cy={y + h / 2 - p * h * 1.2} r={3 + rnd(i + 7) * 5} fill={i % 3 ? GOLD : "#FFFFFF"} opacity={1 - p} />; })}
    </g>
  );
};
// sleeping: "z z z" rising from (x, y)
export const Zzz: React.FC<{ t: number; x: number; y: number; s?: number }> = ({ t, x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>{[0, 1, 2].map((i) => { const p = ((t * 0.5 + i / 3) % 1); return <text key={i} x={p * 60} y={-p * 140} fontFamily="'Inter Display', Inter, sans-serif" fontWeight={900} fontSize={40 + i * 14} fill="#DCE6FF" opacity={1 - p} stroke="#0B0E1A" strokeWidth={6} paintOrder="stroke">z</text>; })}</g>
);

// ---------- props ----------
export const Phone: React.FC<{ broken: number; s?: number; c?: string }> = ({ broken, s = 1, c = "#1B1E2B" }) => (
  <g transform={`scale(${s})`}>
    <rect x={-30} y={-58} width={60} height={116} rx={10} fill={c} /><rect x={-25} y={-50} width={50} height={96} rx={5} fill={broken > 0.5 ? "#2A3050" : "#8FD0FF"} />
    {broken > 0 && <g stroke="#FFFFFF" strokeWidth={2} opacity={broken} fill="none"><path d="M -6 -20 L -22 -46 M -6 -20 L 20 -40 M -6 -20 L -24 10 M -6 -20 L 14 30 M -6 -20 L 22 0 M 14 30 L 4 44 M -24 10 L -10 40" /></g>}
  </g>
);
export const Skateboard: React.FC<{ snapped: number; s?: number }> = ({ snapped, s = 1 }) => (
  <g transform={`scale(${s})`}>
    <g transform={`rotate(${-snapped * 18} -10 0)`}><path d="M -10 -10 L -150 -10 Q -180 -10 -180 -28 L -150 -20 L -10 -20 Z" fill="#E0A53C" /><rect x={-150} y={-24} width={140} height={14} fill="#E0A53C" /><circle cx={-120} cy={4} r={12} fill="#F2F4F8" /></g>
    <g transform={`rotate(${snapped * 18} 10 0)`}><rect x={10} y={-24} width={140} height={14} fill="#E0A53C" /><path d="M 150 -24 Q 180 -24 180 -40 L 150 -24 Z" fill="#E0A53C" /><circle cx={120} cy={4} r={12} fill="#F2F4F8" /></g>
    {snapped < 0.5 && <rect x={-12} y={-24} width={24} height={14} fill="#E0A53C" />}
  </g>
);
// a sports car seen from the side; damage 1 = front crushed, scraped, one wheel off
export const SportsCar: React.FC<{ x: number; y: number; damage: number; t: number; c?: string }> = ({ x, y, damage, t, c = "#D93A3A" }) => {
  const d = damage, cd = shade(c, -0.25);
  return (
    <g transform={`translate(${x} ${y})`}>
      <GroundShadow x={0} y={4} rx={330} />
      <path d={`M -320 -70 L -300 -120 L -160 -150 L -80 -210 L 90 -210 L 190 -150 L ${300 - d * 120} ${-130 + d * 30} L ${320 - d * 130} ${-70 + d * 10} Z`} fill={d > 0.5 ? shade(c, -0.15) : c} />
      <path d="M -60 -196 L 70 -196 L 150 -152 L -130 -152 Z" fill={d > 0.5 ? "#3A4256" : "#BFE4F7"} />
      {d > 0.5 && <path d="M -40 -190 L 0 -160 M 20 -194 L 40 -158 M -100 -156 L -60 -186" stroke="#FFFFFF" strokeWidth={3} />}
      <rect x={-320} y={-80} width={640 - d * 130} height={14} fill={cd} />
      {d < 0.5 && <><rect x={290} y={-118} width={30} height={20} rx={6} fill="#FFF1B8" /><Bloom x={320} y={-108} r={130} color="#FFF1B8" o={0.5} /></>}
      {d > 0.5 && <g fill="#8A93A8">{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${160 + i * 18} ${-140 + (i % 2) * 30} l 20 10 l -6 22 Z`} />)}</g>}
      {[-200, 200].map((w, i) => (d > 0.5 && i === 1 ? <g key={w}><circle cx={w - 30} cy={-30} r={48} fill="#1B1E2B" transform={`rotate(20 ${w} -30)`} opacity={0.6} /></g> :
        <g key={w}><circle cx={w} cy={-40} r={50} fill="#1B1E2B" /><circle cx={w} cy={-40} r={24} fill="#C9CED8" />{[0, 1, 2, 3, 4].map((k) => <line key={k} x1={w} y1={-40} x2={w + Math.cos(k * 1.256 + t * 6) * 22} y2={-40 + Math.sin(k * 1.256 + t * 6) * 22} stroke="#8A93A8" strokeWidth={4} />)}</g>))}
      {d < 0.5 && <path d="M -280 -96 L 260 -96" stroke="#FFFFFF" strokeWidth={4} opacity={0.35} />}
    </g>
  );
};
export const PocketWatch: React.FC<{ t: number; ticking: boolean; gold?: boolean; s?: number }> = ({ t, ticking, gold, s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M 0 -150 q 30 -60 80 -70" stroke="#C9A050" strokeWidth={8} fill="none" />
    <circle cy={-120} r={18} fill="none" stroke="#C9A050" strokeWidth={10} />
    <circle r={100} fill="#C9A050" /><circle r={86} fill="#FFF8E6" />
    {Array.from({ length: 12 }, (_, i) => <line key={i} x1={0} y1={-76} x2={0} y2={-64} stroke="#3A2A12" strokeWidth={5} transform={`rotate(${i * 30})`} />)}
    <line x1={0} y1={0} x2={0} y2={-46} stroke="#3A2A12" strokeWidth={8} strokeLinecap="round" transform={`rotate(${ticking ? 300 + t * 0.5 : 300})`} />
    <line x1={0} y1={0} x2={0} y2={-66} stroke="#3A2A12" strokeWidth={5} strokeLinecap="round" transform={`rotate(${ticking ? Math.floor(t) * 6 : 117})`} />
    <circle r={7} fill="#3A2A12" />
    <path d="M -70 -40 L -20 -10 L -36 30 L 10 50 L 60 40" stroke={gold ? GOLD : "#6A6A6A"} strokeWidth={gold ? 7 : 3} fill="none" strokeLinejoin="round" />
    {gold && <Bloom x={0} y={0} r={160} color={GOLD} o={0.4} />}
  </g>
);

// ---------- salvage yard ----------
export const Salvage: React.FC<SetProps> = ({ t, children, fg }) => (
  <>
    <Layer d={0.45} blur={1.6}>
      <Grad id="salS" x={-200} y={0} w={2320} h={1000} from="#8FC7EE" to="#F2E6C8" />
      <Bloom x={1600} y={140} r={480} color="#FFF1C2" o={0.7} />
      {/* stacks of wrecked cars */}
      {Array.from({ length: 9 }, (_, i) => <g key={i} transform={`translate(${-80 + i * 260} ${770 - (i % 3) * 20})`}>{[0, 1, 2].map((k) => <rect key={k} x={-110 + (k % 2) * 16} y={-70 - k * 66} width={220} height={60} rx={14} fill={["#7A8CA8", "#A86A5A", "#8A9A6A", "#B8A06A", "#6A6A8A"][(i + k) % 5]} opacity={0.9} />)}</g>)}
      <g transform="translate(400 120)"><rect x={-260} y={-50} width={520} height={100} rx={12} fill="#D9434F" /><T x={0} y={18} s={52} w={900}>SALVAGE AUCTION</T></g>
    </Layer>
    <Layer>
      <rect x={-200} y={770} width={2320} height={330} fill="#B8A88A" /><rect x={-200} y={770} width={2320} height={330} fill="#8A7A5A" opacity={0.3} />
      {Array.from({ length: 30 }, (_, i) => <ellipse key={i} cx={rnd(i) * 2300 - 200} cy={790 + rnd(i + 3) * 300} rx={14 + rnd(i + 5) * 30} ry={5} fill="#6A5A3A" opacity={0.4} />)}
      {children}
    </Layer>
    <Layer d={1.25} blur={4}><Dust t={t} n={18} color="#FFE9C2" />{fg}</Layer>
  </>
);

// ---------- bakery ----------
export const Oven: React.FC<{ x: number; y: number; broken: number; t: number; fire?: number }> = ({ x, y, broken, t }) => (
  <g transform={`translate(${x} ${y})`}>
    <GroundShadow x={0} y={4} rx={220} />
    <rect x={-190} y={-420} width={380} height={420} rx={20} fill={broken > 0.5 ? "#6A6A6A" : "#C9CED8"} /><rect x={-170} y={-400} width={340} height={40} rx={8} fill="#8A93A8" />
    {[0, 1].map((k) => <g key={k}><rect x={-150} y={-340 + k * 160} width={300} height={130} rx={10} fill="#1B1E2B" /><rect x={-130} y={-322 + k * 160} width={260} height={94} rx={6} fill={broken > 0.5 ? "#2A2A2A" : "#FF9A3C"} opacity={broken > 0.5 ? 1 : 0.7 + 0.2 * Math.sin(t * 3 + k)} />{broken < 0.5 && <g>{[-70, 0, 70].map((bx) => <ellipse key={bx} cx={bx} cy={-268 + k * 160} rx={28} ry={14} fill="#E0A553" />)}</g>}</g>)}
    {broken > 0.5 && <><rect x={-160} y={-260} width={150} height={26} fill="#C9B88A" transform="rotate(-12 -80 -250)" /><rect x={20} y={-120} width={130} height={26} fill="#C9B88A" transform="rotate(8 80 -110)" /></>}
    <T x={0} y={-376} s={22} w={900} c="#3A3F52">EST. 1979</T>
  </g>
);
export const Bakery: React.FC<SetProps & { burned?: number; night?: boolean }> = ({ t, children, fg, burned = 0 }) => (
  <>
    <Layer d={0.6} blur={1.6}>
      <Grad id="bakW" x={-200} y={0} w={2320} h={1000} from={burned > 0.5 ? "#3A3230" : "#F6D9B0"} to={burned > 0.5 ? "#2A2422" : "#E9BE86"} />
      {Array.from({ length: 40 }, (_, i) => <rect key={i} x={-200 + (i % 20) * 120 + (Math.floor(i / 20) % 2) * 60} y={460 + Math.floor(i / 20) * 60} width={116} height={56} fill={burned > 0.5 ? "#4A3A34" : "#D98A5A"} opacity={0.4} />)}
      <g transform="translate(960 110)"><rect x={-330} y={-60} width={660} height={120} rx={16} fill={burned > 0.5 ? "#2A2422" : "#7A3E22"} /><T x={0} y={22} s={60} w={900} c={burned > 0.5 ? "#6A5A50" : "#FFE9C2"}>ROSA'S BAKERY</T></g>
      {burned < 0.5 && <g>{[0, 1, 2].map((r) => <g key={r}><rect x={1320} y={260 + r * 120} width={560} height={14} rx={4} fill="#8A5A3A" />{Array.from({ length: 6 }, (_, k) => <ellipse key={k} cx={1360 + k * 90} cy={250 + r * 120} rx={36} ry={20} fill={["#E0A553", "#C9743A", "#F2C98A"][(k + r) % 3]} />)}</g>)}</g>}
      {burned < 0.5 && <Shafts x={300} y={140} w={700} h={760} t={t} o={0.22} color="#FFE2B0" />}
      {burned > 0.5 && Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${-100 + i * 220} 0 l 40 ${300 + rnd(i) * 300} l -60 0 Z`} fill="#1A1412" opacity={0.6} />)}
    </Layer>
    <Layer>
      <Grad id="bakF" x={-200} y={770} w={2320} h={330} from={burned > 0.5 ? "#3A3230" : "#C9A27A"} to={burned > 0.5 ? "#1E1816" : "#9C7650"} />
      {/* display counter */}
      <g><rect x={200} y={720} width={700} height={250} fill={burned > 0.5 ? "#2A2422" : "#F7F3EA"} /><rect x={210} y={600} width={680} height={130} fill={burned > 0.5 ? "#1E1816" : "#CFE8F0"} opacity={0.8} />
        {burned < 0.5 && Array.from({ length: 7 }, (_, k) => <ellipse key={k} cx={260 + k * 95} cy={700} rx={36} ry={18} fill={["#E0A553", "#C9743A", "#F2C98A", "#E9B65C"][k % 4]} />)}</g>
      {children}
    </Layer>
    <Layer d={1.25} blur={4}><Dust t={t} n={burned > 0.5 ? 30 : 14} color={burned > 0.5 ? "#8A7A70" : "#FFF4D6"} />{fg}</Layer>
  </>
);
// the bakery from the street at night; fire 0..1 (flames), burned 0..1
export const MainStreet: React.FC<SetProps & { fire: number; burned: number }> = ({ t, children, fg, fire, burned }) => (
  <>
    <Layer d={0.4} blur={1.4}>
      <Grad id="msS" x={-200} y={0} w={2320} h={1000} from="#0E1430" to={fire > 0 ? "#5A2A1A" : "#27365E"} />
      {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={rnd(i) * 1920} cy={rnd(i + 9) * 300} r={1.5 + rnd(i + 4) * 2} fill="#FFFFFF" opacity={0.7} />)}
    </Layer>
    <Layer>
      {/* neighbouring shops */}
      {[-60, 1500].map((x, i) => <g key={x}><rect x={x} y={300} width={480} height={480} fill={i ? "#4A4A6A" : "#5A4A5A"} /><rect x={x + 40} y={560} width={400} height={180} fill="#FFD98A" opacity={0.25} /><T x={x + 240} y={360} s={36} w={900} c="#DCE6FF">{i ? "BOOKS" : "HARDWARE"}</T></g>)}
      {/* the bakery */}
      <rect x={480} y={260} width={1000} height={520} fill={burned > 0.5 ? "#2A2220" : "#C9743A"} />
      <rect x={560} y={300} width={840} height={110} rx={10} fill={burned > 0.5 ? "#1A1412" : "#7A3E22"} /><T x={980} y={380} s={70} w={900} c={burned > 0.5 ? "#4A3A34" : "#FFE9C2"}>ROSA'S BAKERY</T>
      <rect x={560} y={460} width={520} height={280} fill={burned > 0.5 ? "#0E0A08" : "#FFD98A"} opacity={burned > 0.5 ? 1 : 0.6} /><rect x={1140} y={460} width={260} height={320} fill={burned > 0.5 ? "#0E0A08" : "#7A3E22"} />
      <rect x={-200} y={780} width={2320} height={40} fill="#8E8AA0" /><rect x={-200} y={820} width={2320} height={280} fill="#2A2838" />
      {fire > 0 && <g style={{ mixBlendMode: "screen" }} opacity={fire}>
        <Bloom x={980} y={500} r={900} color="#FF7A2A" o={0.7} />
        {Array.from({ length: 16 }, (_, i) => { const x = 520 + i * 62, h = 160 + rnd(i) * 220 + Math.sin(t * 7 + i) * 50; return <path key={i} d={`M ${x - 40} 780 Q ${x - 30} ${780 - h * 0.5} ${x + Math.sin(t * 5 + i) * 20} ${780 - h} Q ${x + 30} ${780 - h * 0.5} ${x + 40} 780 Z`} fill={i % 2 ? "#FF9A3C" : "#FFD24A"} opacity={0.85} />; })}
      </g>}
      {fire > 0 && Array.from({ length: 12 }, (_, i) => { const p = (t * 0.25 + rnd(i)) % 1; return <circle key={i} cx={700 + rnd(i + 2) * 600 + p * 120} cy={300 - p * 400} r={40 + p * 80} fill="#2A2422" opacity={0.6 * (1 - p)} />; })}
      {children}
    </Layer>
    <Layer d={1.25} blur={4}>{fg}</Layer>
  </>
);

// ---------- the mansion on the hill ----------
export const Mansion: React.FC<SetProps & { burned: number }> = ({ t, children, fg, burned }) => (
  <>
    <Layer d={0.4} blur={1.4}>
      <Grad id="manS" x={-200} y={0} w={2320} h={1000} from="#7FA8D8" to="#F2D6B0" />
      <Bloom x={300} y={200} r={500} color="#FFE9B8" o={0.6} />
      <path d="M -200 800 Q 960 560 2120 800 L 2120 1000 L -200 1000 Z" fill="#6A9A5A" />
    </Layer>
    <Layer>
      <path d="M -200 790 Q 960 690 2120 790 L 2120 1100 L -200 1100 Z" fill="#7AAA6A" />
      <g transform="translate(960 760)">
        <GroundShadow x={0} y={8} rx={620} />
        <rect x={-560} y={-380} width={1120} height={380} fill={burned > 0.5 ? "#3A3230" : "#F2EBDD"} />
        <path d="M -600 -380 L 0 -560 L 600 -380 Z" fill={burned > 0.5 ? "#1A1412" : "#5A6A8A"} />
        {burned > 0.5 && <path d="M -200 -480 L -120 -400 L -60 -470 L 20 -380 L 120 -470 Z" fill="#7FA8D8" />}
        {Array.from({ length: 10 }, (_, i) => <rect key={i} x={-500 + (i % 5) * 210} y={-330 + Math.floor(i / 5) * 160} width={120} height={110} rx={6} fill={burned > 0.5 ? "#0E0A08" : "#BFE4F7"} />)}
        <rect x={-70} y={-170} width={140} height={170} fill={burned > 0.5 ? "#0E0A08" : "#7A5A3A"} />
        {[-260, 260].map((x) => <rect key={x} x={x - 20} y={-380} width={40} height={380} fill={burned > 0.5 ? "#2A2422" : "#FFFFFF"} />)}
        {burned > 0.5 && Array.from({ length: 6 }, (_, i) => { const p = (t * 0.15 + i / 6) % 1; return <circle key={i} cx={-200 + i * 80 + p * 60} cy={-420 - p * 300} r={30 + p * 50} fill="#4A4040" opacity={0.4 * (1 - p)} />; })}
      </g>
      {children}
    </Layer>
    <Layer d={1.25} blur={4}><Dust t={t} n={12} />{fg}</Layer>
  </>
);
