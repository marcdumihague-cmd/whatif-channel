// Sets and props for "What If You Got $1,000,000 Every Day?" (episode 10). Shared sets come from ../tw/sets.
import React from "react";
import { Layer, Grad, Shafts, Bloom, Dust, GroundShadow, rnd, shade } from "../v2/kit";
import { T } from "../tw/sets";

type SetProps = { t: number; children?: React.ReactNode; far?: React.ReactNode; fg?: React.ReactNode };

// ---------- cash ----------
// one strap of hundreds (100 x $100 = $10,000), seen from the front, with the yellow band
export const Strap: React.FC<{ x?: number; y?: number; s?: number; rot?: number }> = ({ x = 0, y = 0, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-60} y={-26} width={120} height={26} rx={4} fill="#5FA872" />
    {[0, 1, 2, 3].map((k) => <line key={k} x1={-58} y1={-6 - k * 5} x2={58} y2={-6 - k * 5} stroke="#3E7F52" strokeWidth={1.5} opacity={0.7} />)}
    <rect x={-60} y={-30} width={120} height={8} rx={3} fill="#8FD39E" />
    <rect x={-14} y={-31} width={28} height={31} fill="#E8C24A" /><T x={0} y={-10} s={11} w={900} c="#6B5310">$10K</T>
  </g>
);
// a pile of straps: n straps stacked in a pyramid, centred on (x, y) = bottom middle
export const CashPile: React.FC<{ x: number; y: number; n: number; s?: number; glow?: boolean }> = ({ x, y, n, s = 1, glow }) => {
  const rows: number[] = []; let left = n, w = Math.max(1, Math.round(Math.sqrt(n) * 1.4));
  while (left > 0) { const k = Math.min(w, left); rows.push(k); left -= k; w = Math.max(1, w - 1); }
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {glow && <Bloom x={0} y={-60} r={260} color="#9BFFB8" o={0.4} />}
      <GroundShadow x={0} y={4} rx={rows[0] * 70} o={0.3} />
      {rows.map((k, r) => Array.from({ length: k }, (_, i) => <Strap key={`${r}${i}`} x={(i - (k - 1) / 2) * 118 + (r % 2) * 10} y={-r * 26} rot={(rnd(r * 7 + i) - 0.5) * 4} />))}
    </g>
  );
};
// a single bill held in a hand
export const BillUp: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s}) rotate(-14)`}><rect x={-46} y={-62} width={92} height={42} rx={4} fill="#7BC98A" stroke="#2F7A4A" strokeWidth={4} /><circle cx={0} cy={-41} r={12} fill="#A8E0B4" /><T x={-30} y={-46} s={12} w={900} c="#1F5A34">100</T></g>
);
// the money turning to smoke: bills fade grey while puffs rise from (x, y) from time `at`
export const Smoke: React.FC<{ t: number; at: number; x: number; y: number; s?: number; d?: number }> = ({ t, at, x, y, s = 1, d = 2.2 }) => {
  if (t < at || t > at + d + 0.8) return null;
  const q = (t - at) / d;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {Array.from({ length: 14 }, (_, i) => {
        const p = Math.max(0, Math.min(1, q * 1.3 - i * 0.04)), dx = (rnd(i) - 0.5) * 160 * p + Math.sin(t * 2 + i) * 14;
        return <circle key={i} cx={dx} cy={-p * (220 + rnd(i + 5) * 160)} r={18 + p * 46 + rnd(i + 9) * 12} fill={i % 3 ? "#B9C3D6" : "#DDE3EE"} opacity={0.75 * (1 - p)} />;
      })}
      {q < 0.6 && Array.from({ length: 8 }, (_, i) => <circle key={`s${i}`} cx={(rnd(i + 30) - 0.5) * 120} cy={-20 - rnd(i + 40) * 60 - q * 80} r={3} fill="#FFE9A8" opacity={1 - q} />)}
    </g>
  );
};

// ---------- the diner on Route 9 ----------
export const Diner: React.FC<SetProps & { night?: boolean }> = ({ t, children, fg, far, night }) => (
  <>
    <Layer d={0.6} blur={1.8}>
      <Grad id="dinW" x={-200} y={0} w={2320} h={1000} from={night ? "#2A3A4A" : "#E9D9B8"} to={night ? "#1E2A38" : "#D8C49C"} />
      <rect x={-200} y={430} width={2320} height={570} fill="#2F8C8A" /><rect x={-200} y={420} width={2320} height={18} fill="#D8D8D8" />
      {Array.from({ length: 24 }, (_, i) => <rect key={i} x={-200 + i * 100} y={438} width={4} height={560} fill="#000" opacity={0.08} />)}
      {/* windows onto the road */}
      {[120, 640, 1160].map((x) => <g key={x}><rect x={x} y={120} width={420} height={260} rx={16} fill="#E8E8E8" /><Grad id={`dinWin${x}`} x={x + 14} y={134} w={392} h={232} from={night ? "#0F1A3A" : "#9FD3F0"} to={night ? "#27365E" : "#E8F6FF"} rx={8} />
        {night && Array.from({ length: 5 }, (_, k) => <circle key={k} cx={x + 50 + k * 80} cy={330 - (k % 2) * 30} r={4} fill="#FFD98A" />)}
        {!night && <ellipse cx={x + 140} cy={190} rx={70} ry={18} fill="#FFFFFF" opacity={0.9} />}</g>)}
      {/* neon sign */}
      <g transform="translate(1660 210)"><rect x={-220} y={-80} width={440} height={160} rx={30} fill="#1B1E2B" /><T x={0} y={-8} s={58} w={900} c="#FF6B8A">ROUTE 9</T><T x={0} y={48} s={40} w={900} c="#6BE3FF">DINER</T>
        <Bloom x={0} y={0} r={360} color="#FF6B8A" o={0.22 + 0.06 * Math.sin(t * 6)} /></g>
      {/* pie case + coffee machine */}
      <g transform="translate(1480 560)"><rect x={-130} y={-120} width={260} height={150} rx={14} fill="#CFE8F0" opacity={0.75} stroke="#A9C6D0" strokeWidth={6} />
        {[-70, 0, 70].map((x, i) => <g key={x}><ellipse cx={x} cy={-40} rx={32} ry={10} fill="#E9B65C" /><path d={`M ${x - 32} -40 L ${x} -64 L ${x + 32} -40 Z`} fill={["#D9534F", "#F2C14E", "#8A5A9E"][i]} /></g>)}</g>
      <g transform="translate(1800 600)"><rect x={-80} y={-160} width={160} height={180} rx={12} fill="#3A3F52" /><rect x={-50} y={-40} width={100} height={50} rx={6} fill="#1B1E2B" /><circle cx={-30} cy={-120} r={10} fill="#FF4B4B" opacity={0.6 + 0.4 * Math.sin(t * 3)} />
        <path d={`M -10 -60 q ${6 + Math.sin(t * 2) * 4} -20 0 -40`} stroke="#FFFFFF" strokeWidth={4} fill="none" opacity={0.5} /></g>
      <Shafts x={120} y={120} w={1460} h={720} t={t} n={6} o={night ? 0.06 : 0.2} />
      {far}
    </Layer>
    <Layer>
      {/* checkered floor */}
      <rect x={-200} y={770} width={2320} height={330} fill="#E8E2D4" />
      {Array.from({ length: 48 }, (_, i) => { const c = i % 24, r = Math.floor(i / 24); return <rect key={i} x={-200 + c * 100 + (r % 2) * 100} y={770 + r * 165} width={100} height={165} fill="#2A2D3C" opacity={(c + r) % 2 ? 0 : 0.85} />; })}
      {children}
    </Layer>
    <Layer d={1.25} blur={4}><Dust t={t} n={12} color="#FFE9C2" />{fg}</Layer>
  </>
);
export const DinerCounter: React.FC<{ x: number; y: number; w?: number; children?: React.ReactNode }> = ({ x, y, w = 900, children }) => (
  <g>
    <GroundShadow x={x} y={y + 4} rx={w * 0.6} />
    <rect x={x - w / 2} y={y - 230} width={w} height={230} fill="#C2464E" /><rect x={x - w / 2} y={y - 230} width={w} height={20} fill="#9E3038" />
    {Array.from({ length: Math.floor(w / 60) }, (_, i) => <rect key={i} x={x - w / 2 + 10 + i * 60} y={y - 200} width={8} height={190} fill="#FFFFFF" opacity={0.12} />)}
    <rect x={x - w / 2 - 20} y={y - 262} width={w + 40} height={36} rx={10} fill="#E9E9E9" /><rect x={x - w / 2 - 20} y={y - 232} width={w + 40} height={6} fill="#B9B9B9" />
    <g transform={`translate(${x} ${y - 262})`}>{children}</g>
  </g>
);
export const Booth: React.FC<{ x: number; y: number; flip?: boolean }> = ({ x, y, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
    <GroundShadow x={0} y={4} rx={180} />
    <rect x={-140} y={-420} width={70} height={420} rx={24} fill="#C2464E" /><rect x={-150} y={-200} width={220} height={60} rx={20} fill="#D9575F" />
  </g>
);
export const Check: React.FC<{ amount: string; tip?: string; s?: number }> = ({ amount, tip, s = 1 }) => (
  <g transform={`scale(${s}) rotate(-4)`}>
    <rect x={-70} y={-110} width={140} height={110} rx={6} fill="#FFFDF2" stroke="#C9B48A" strokeWidth={3} />
    <T x={0} y={-82} s={18} w={900} c="#C2464E">ROUTE 9</T><line x1={-50} y1={-70} x2={50} y2={-70} stroke="#C9B48A" strokeWidth={2} />
    <T x={-50} y={-46} s={18} w={800} c="#3A3F52" a="start">Total</T><T x={50} y={-46} s={18} w={900} c="#3A3F52" a="end">{amount}</T>
    {tip && <><T x={-50} y={-20} s={18} w={800} c="#2F8C5A" a="start">Tip</T><T x={50} y={-20} s={18} w={900} c="#2F8C5A" a="end">{tip}</T></>}
  </g>
);

// ---------- sneaker store ----------
export const ShoeStore: React.FC<SetProps> = ({ t, children, fg }) => (
  <>
    <Layer d={0.6} blur={1.8}>
      <Grad id="shoW" x={-200} y={0} w={2320} h={1000} from="#F2F2F2" to="#DADDE4" />
      <g transform="translate(960 90)"><rect x={-300} y={-50} width={600} height={100} rx={20} fill="#161A28" /><T x={0} y={22} s={68} w={900} c="#FFFFFF" ls={8}>KICKS</T></g>
      {/* the wall of sneakers on lit shelves */}
      {[0, 1, 2, 3].map((r) => <g key={r}><rect x={-120} y={230 + r * 130} width={2160} height={14} rx={4} fill="#B9BEC9" /><rect x={-120} y={232 + r * 130} width={2160} height={6} fill="#FFFFFF" opacity={0.7} />
        {Array.from({ length: 14 }, (_, i) => { const c = ["#E25C5C", "#5E78C9", "#F2F2F2", "#1B1E2B", "#E0A53C", "#5FA86A", "#9A76CC"][(i + r * 3) % 7];
          return <g key={i} transform={`translate(${-60 + i * 155} ${230 + r * 130})`}><path d="M -46 0 C -48 -26 -20 -34 -6 -30 C 8 -44 30 -44 46 -18 L 50 0 Z" fill={c} /><rect x={-50} y={-6} width={102} height={8} rx={4} fill="#FFFFFF" /><path d="M -20 -28 l 30 18" stroke={shade(c === "#F2F2F2" ? "#9AA3B5" : c, -0.3)} strokeWidth={4} /></g>; })}</g>)}
      {[200, 960, 1720].map((x) => <Bloom key={x} x={x} y={150} r={420} color="#FFFFFF" o={0.35} />)}
    </Layer>
    <Layer>
      <Grad id="shoF" x={-200} y={770} w={2320} h={330} from="#C9CED8" to="#9AA3B5" />
      {Array.from({ length: 10 }, (_, i) => <line key={i} x1={-200 + i * 260} y1={770} x2={-500 + i * 320} y2={1100} stroke="#FFFFFF" strokeWidth={4} opacity={0.25} />)}
      {children}
    </Layer>
    <Layer d={1.25} blur={4}>{fg}</Layer>
  </>
);
export const ShoeBox: React.FC<{ s?: number; open?: boolean }> = ({ s = 1, open }) => (
  <g transform={`scale(${s})`}>
    <rect x={-80} y={-60} width={160} height={60} rx={4} fill="#E25C5C" /><rect x={-84} y={-70} width={168} height={18} rx={4} fill={open ? "#C94848" : "#F06A6A"} transform={open ? "rotate(-20 -84 -60)" : undefined} />
    <T x={0} y={-22} s={20} w={900}>KICKS</T>
  </g>
);

// ---------- the empty bed / the bed of cash (top layer drawn over tw's Bedroom bed) ----------
export const BedCash: React.FC<{ n: number; t: number; gone?: number }> = ({ n, gone = 0 }) => (
  <g opacity={1 - gone}>
    {Array.from({ length: n }, (_, i) => <Strap key={i} x={300 + (i % 9) * 82 + (Math.floor(i / 9) % 2) * 30} y={846 - Math.floor(i / 9) * 22} rot={(rnd(i) - 0.5) * 18} s={0.85} />)}
  </g>
);
