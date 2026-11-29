// Sets and props for "What If You Remembered Everything You Ever Saw?" (episode 12). Shared sets: ../tw/sets.
// Motif: every time you "save" a moment, a shutter flash and a polaroid of it pops up and pins around you.
import React from "react";
import { Layer, Grad, Shafts, Bloom, Dust, GroundShadow, rnd, font } from "../v2/kit";
import { T } from "../tw/sets";
import { pop, ease } from "../ll/kit";

type SetProps = { t: number; children?: React.ReactNode; fg?: React.ReactNode; far?: React.ReactNode };
const SUITS = ["♠", "♥", "♦", "♣"];

// ---------- cards ----------
export const PlayingCard: React.FC<{ v: string; suit?: number; s?: number; rot?: number; back?: boolean; glow?: boolean }> = ({ v, suit = 0, s = 1, rot = 0, back, glow }) => (
  <g transform={`rotate(${rot}) scale(${s})`}>
    {glow && <Bloom x={0} y={0} r={110} color="#FFE14A" o={0.6} />}
    <rect x={-40} y={-56} width={80} height={112} rx={8} fill={back ? "#B8343C" : "#FFFFFF"} stroke="#0B0E1A" strokeWidth={3} />
    {back ? <rect x={-32} y={-48} width={64} height={96} rx={5} fill="none" stroke="#FFD9A0" strokeWidth={3} strokeDasharray="6 4" /> : <>
      <text x={-30} y={-26} fontFamily={font} fontWeight={900} fontSize={26} fill={suit % 3 === 0 ? "#0B0E1A" : "#D9343C"}>{v}</text>
      <text x={0} y={22} textAnchor="middle" fontSize={44} fill={suit % 3 === 0 ? "#0B0E1A" : "#D9343C"}>{SUITS[suit]}</text></>}
  </g>
);
// a fan of n cards (memorize animation): cards flip face-up one by one from `at`
export const CardFan: React.FC<{ t: number; at: number; n?: number; s?: number; speed?: number }> = ({ t, at, n = 13, s = 1, speed = 0.06 }) => (
  <g transform={`scale(${s})`}>{Array.from({ length: n }, (_, i) => { const up = t > at + i * speed; return <g key={i} transform={`translate(${(i - (n - 1) / 2) * 44} ${Math.abs(i - (n - 1) / 2) * 6})`}><PlayingCard v={["A", "K", "Q", "J", "10", "9", "8", "7", "6", "5", "4", "3", "2"][(i * 5) % 13]} suit={i % 4} rot={(i - (n - 1) / 2) * 5} back={!up} /></g>; })}</g>
);
// the memory flash: a polaroid of a moment pops out and drifts to a pinned spot
export const Polaroid: React.FC<{ t: number; at: number; x: number; y: number; tx?: number; ty?: number; label: string; children?: React.ReactNode; rot?: number }> = ({ t, at, x, y, tx = x, ty = y, label, children, rot = -6 }) => {
  if (t < at) return null;
  const k = pop(t, at), m = ease(t, at + 0.5, at + 1.1);
  return (
    <g transform={`translate(${x + (tx - x) * m} ${y + (ty - y) * m}) rotate(${rot * k}) scale(${0.3 + 0.7 * Math.min(1, k) - 0.25 * m})`}>
      <rect x={-118} y={-130} width={236} height={270} rx={6} fill="#FFFFFF" stroke="#0B0E1A" strokeWidth={4} />
      <rect x={-102} y={-114} width={204} height={190} fill="#2A3050" />
      <g>{children}</g>
      <text x={0} y={118} textAnchor="middle" fontFamily="'Caveat', 'Comic Sans MS', cursive" fontSize={30} fill="#2A3A7A">{label}</text>
      <circle cx={0} cy={-140} r={10} fill="#D9343C" />
    </g>
  );
};
export const Shutter: React.FC<{ t: number; at: number }> = ({ t, at }) => (t < at || t > at + 0.35 ? null : (
  <g><rect x={-400} y={-300} width={2800} height={1700} fill="#FFFFFF" opacity={0.6 * (1 - (t - at) / 0.35)} /></g>
));

// ---------- casino ----------
export const Casino: React.FC<SetProps> = ({ t, children, fg }) => (
  <>
    <Layer d={0.5} blur={1.8}>
      <Grad id="casW" x={-200} y={0} w={2320} h={1000} from="#2A0E1A" to="#4A1A2A" />
      {Array.from({ length: 12 }, (_, i) => <g key={i}><rect x={-160 + i * 190} y={160} width={120} height={300} rx={14} fill="#1B1E2B" stroke="#FFD24A" strokeWidth={4} /><rect x={-145 + i * 190} y={190} width={90} height={110} rx={8} fill={["#FF5CA8", "#5BE0FF", "#FFE14A"][i % 3]} opacity={0.5 + 0.4 * Math.sin(t * 4 + i)} /><circle cx={-100 + i * 190} cy={360} r={14} fill="#FF3B3B" /></g>)}
      {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={-200 + i * 80} cy={60} r={8} fill="#FFE9A8" opacity={0.4 + 0.6 * Math.abs(Math.sin(t * 3 + i * 0.7))} />)}
      <g transform="translate(960 110)"><T x={0} y={0} s={56} w={900} c="#FFD24A">GOLDEN STAR CASINO</T><Bloom x={0} y={-20} r={420} color="#FFD24A" o={0.2} /></g>
      {/* ceiling camera dome */}
      <g transform="translate(1600 30)"><ellipse cx={0} cy={0} rx={60} ry={30} fill="#0B0E1A" /><circle cx={0} cy={10} r={14} fill="#FF3B3B" opacity={0.5 + 0.5 * Math.sin(t * 5)} /></g>
    </Layer>
    <Layer>
      <rect x={-200} y={770} width={2320} height={330} fill="#5A1A2A" />
      {Array.from({ length: 40 }, (_, i) => <path key={i} d={`M ${-200 + (i % 20) * 120} ${790 + Math.floor(i / 20) * 150} l 30 30 l -30 30 l -30 -30 Z`} fill="#FFD24A" opacity={0.12} />)}
      {children}
    </Layer>
    <Layer d={1.25} blur={4}><Dust t={t} n={14} color="#FFE9C2" />{fg}</Layer>
  </>
);
// the blackjack table seen from the dealer side; children drawn on the felt (y = 0 is the felt line)
export const Blackjack: React.FC<{ x: number; y: number; children?: React.ReactNode }> = ({ x, y, children }) => (
  <g>
    <GroundShadow x={x} y={y + 8} rx={560} />
    <path d={`M ${x - 520} ${y - 230} Q ${x} ${y - 330} ${x + 520} ${y - 230} L ${x + 500} ${y - 160} L ${x - 500} ${y - 160} Z`} fill="#1F7A45" stroke="#7A4A22" strokeWidth={18} />
    <rect x={x - 500} y={y - 160} width={1000} height={160} fill="#5A3416" />
    <path d={`M ${x - 360} ${y - 230} Q ${x} ${y - 300} ${x + 360} ${y - 230}`} stroke="#FFD24A" strokeWidth={4} fill="none" opacity={0.6} />
    <text x={x} y={y - 248} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={22} fill="#FFD24A" opacity={0.8}>BLACKJACK PAYS 3 TO 2</text>
    {/* the shoe */}
    <g transform={`translate(${x + 380} ${y - 268})`}><path d="M -60 0 L 60 0 L 40 -60 L -40 -60 Z" fill="#2A2D3C" /><rect x={-36} y={-56} width={72} height={10} fill="#B8343C" /></g>
    <g transform={`translate(${x} ${y - 250})`}>{children}</g>
  </g>
);
export const Chips: React.FC<{ n: number; c?: string }> = ({ n, c = "#2F5DD0" }) => (
  <g>{Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(0 ${-i * 8})`}><ellipse rx={30} ry={10} fill={c} stroke="#FFFFFF" strokeWidth={3} strokeDasharray="8 6" /></g>)}</g>
);

// ---------- law firm ----------
export const LawOffice: React.FC<SetProps> = ({ t, children, fg }) => (
  <>
    <Layer d={0.55} blur={1.8}>
      <Grad id="lawW" x={-200} y={0} w={2320} h={1000} from="#D8DEE8" to="#B8C2D2" />
      <rect x={1200} y={100} width={760} height={460} rx={8} fill="#1E2A44" /><Grad id="lawCity" x={1214} y={114} w={732} h={432} from="#6A8AC8" to="#C8D8F0" />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={1230 + i * 80} y={300 + (i % 3) * 40} width={60} height={246 - (i % 3) * 40} fill="#4A5A80" />)}
      <g transform="translate(560 140)"><rect x={-300} y={-50} width={600} height={100} rx={10} fill="#1E2A44" /><T x={0} y={18} s={44} w={900} c="#E9D9A8" ls={4}>HALE &amp; MORROW LLP</T></g>
      {/* shelves of binders */}
      {[0, 1, 2].map((r) => <g key={r}><rect x={-120} y={300 + r * 150} width={1200} height={14} fill="#6A4A2A" />{Array.from({ length: 22 }, (_, i) => <rect key={i} x={-110 + i * 54} y={210 + r * 150} width={46} height={90} rx={4} fill={["#3A4A7A", "#7A3A3A", "#3A6A4A", "#2A2D3C"][(i + r) % 4]} />)}</g>)}
      <Shafts x={1214} y={114} w={732} h={760} skew={-300} t={t} o={0.2} />
    </Layer>
    <Layer>
      <Grad id="lawF" x={-200} y={770} w={2320} h={330} from="#8A6A4C" to="#5E4630" />
      {children}
    </Layer>
    <Layer d={1.25} blur={4}><Dust t={t} n={20} />{fg}</Layer>
  </>
);
export const Boxes: React.FC<{ x: number; y: number; n: number }> = ({ x, y, n }) => (
  <g>{Array.from({ length: n }, (_, i) => { const c = i % 4, r = Math.floor(i / 4); return <g key={i} transform={`translate(${x + (c - 1.5) * 150 + (r % 2) * 30} ${y - r * 96})`}><rect x={-68} y={-90} width={136} height={90} rx={4} fill="#C9A26A" stroke="#8A6A3A" strokeWidth={3} /><rect x={-30} y={-70} width={60} height={22} rx={3} fill="#FFFFFF" /><T x={0} y={-53} s={14} w={900} c="#3A3F52">{`BOX ${i + 1}`}</T></g>; })}</g>
);

// ---------- nursing home ----------
export const NursingRoom: React.FC<SetProps & { night?: boolean; tv?: React.ReactNode }> = ({ t, children, fg, night, tv }) => (
  <>
    <Layer d={0.55} blur={1.6}>
      <Grad id="nurW" x={-200} y={0} w={2320} h={1000} from={night ? "#2A3450" : "#E6EEF0"} to={night ? "#1E2640" : "#CFDDE2"} />
      <rect x={-200} y={480} width={2320} height={520} fill={night ? "#26304A" : "#BFD3D8"} /><rect x={-200} y={470} width={2320} height={14} fill={night ? "#3A4460" : "#F7F3EA"} />
      <rect x={180} y={130} width={420} height={320} rx={10} fill="#F7F3EA" /><Grad id="nurWin" x={194} y={144} w={392} h={292} from={night ? "#0F1A3A" : "#9FD3F0"} to={night ? "#27365E" : "#E8F6FF"} />
      {!night && <Shafts x={194} y={144} w={392} h={720} t={t} o={0.25} color="#FFF1C2" />}
      <g transform="translate(1500 200)"><rect x={-180} y={-110} width={360} height={220} rx={10} fill="#11131E" /><g transform="translate(-166 -96)"><clipPath id="nurtv"><rect width={332} height={192} rx={6} /></clipPath><g clipPath="url(#nurtv)"><rect width={332} height={192} fill="#1A1F4A" />{tv}</g></g></g>
      {/* photo frames */}
      {[760, 960].map((x, i) => <g key={x} transform={`translate(${x} 240)`}><rect x={-70} y={-90} width={140} height={180} rx={6} fill="#8A6A4C" /><rect x={-58} y={-78} width={116} height={156} fill="#E9D9B8" /><circle cx={-14} cy={-10} r={22} fill="#E9B694" /><circle cx={20} cy={0} r={18} fill={i ? "#C98B62" : "#E9B694"} /></g>)}
    </Layer>
    <Layer>
      <Grad id="nurF" x={-200} y={770} w={2320} h={330} from={night ? "#3A3A50" : "#D8D2C4"} to={night ? "#262438" : "#B8B0A0"} />
      {/* the bed */}
      <g><rect x={420} y={600} width={40} height={360} fill="#C9CED8" /><rect x={420} y={760} width={760} height={160} rx={20} fill="#F4F0E6" /><rect x={440} y={700} width={240} height={100} rx={40} fill="#FFFFFF" /><rect x={1160} y={700} width={30} height={260} fill="#C9CED8" /></g>
      {/* flowers on the side table */}
      <g transform="translate(1340 860)"><rect x={-90} y={0} width={180} height={110} rx={8} fill="#B98A5E" /><rect x={-24} y={-70} width={48} height={70} rx={10} fill="#BFE4F7" opacity={0.8} />{[-20, 0, 22].map((x, i) => <circle key={x} cx={x} cy={-90 - (i % 2) * 14} r={16} fill={["#FF8AB0", "#FFD24A", "#B79CFF"][i]} />)}</g>
      {children}
    </Layer>
    <Layer d={1.25} blur={4}><Dust t={t} n={14} />{fg}</Layer>
  </>
);
export const RedNotebook: React.FC<{ s?: number; open?: boolean; lines?: string[] }> = ({ s = 1, open, lines = [] }) => (
  <g transform={`scale(${s})`}>
    {open ? <g>
      <rect x={-300} y={-200} width={600} height={400} rx={12} fill="#B8343C" />
      <rect x={-288} y={-188} width={286} height={376} fill="#FFFBEA" /><rect x={2} y={-188} width={286} height={376} fill="#FFFBEA" />
      {lines.map((l, i) => <text key={i} x={i < 3 ? -270 : 20} y={-130 + (i % 3) * 110} fontFamily="'Caveat', 'Comic Sans MS', cursive" fontSize={34} fill="#2A3A7A">{l}</text>)}
    </g> : <g><rect x={-110} y={-150} width={220} height={300} rx={10} fill="#B8343C" stroke="#7A1E24" strokeWidth={6} /><rect x={-110} y={-150} width={26} height={300} fill="#7A1E24" /><rect x={-50} y={-100} width={120} height={50} rx={6} fill="#FFE9C2" /></g>}
  </g>
);
