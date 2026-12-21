// Sets and props for the tip series (misterwhatif, 2026-12-21): a fancy restaurant and a bank lobby at night.
import React from "react";
import { Layer, Grad, Bloom, Dust, GroundShadow, font } from "../v2/kit";
import { T } from "../tw/sets";

type SetProps = { t: number; children?: React.ReactNode; far?: React.ReactNode; fg?: React.ReactNode };

// a round dining table with a white cloth, a candle and a number stand
export const Table: React.FC<{ x: number; y: number; t: number; n?: number }> = ({ x, y, t, n }) => (
  <g transform={`translate(${x} ${y})`}>
    <GroundShadow x={0} y={0} rx={170} o={0.3} />
    <rect x={-12} y={-150} width={24} height={150} fill="#3A2A22" />
    <path d="M -170 -150 L 170 -150 L 150 -60 L -150 -60 Z" fill="#F4F1EA" /><rect x={-175} y={-162} width={350} height={16} rx={6} fill="#FFFFFF" />
    <rect x={-60} y={-200} width={14} height={38} rx={4} fill="#F7E9C8" /><ellipse cx={-53} cy={-208 + Math.sin(t * 9) * 1.5} rx={5} ry={9} fill="#FFB84A" />
    <Bloom x={-53} y={-208} r={90} color="#FFC46A" o={0.35 + 0.08 * Math.sin(t * 7)} />
    {n !== undefined && <g transform="translate(60 -196)"><rect x={-26} y={-30} width={52} height={36} rx={5} fill="#1B1E2B" /><T x={0} y={0} s={28} w={900} c="#E8C46A">{n}</T></g>}
  </g>
);
// Le Grand: dark wood, gold sconces, big windows onto the city at night, tables of diners far behind
export const Restaurant: React.FC<SetProps> = ({ t, children, fg, far }) => (
  <>
    <Layer d={0.55} blur={2}>
      <Grad id="rstW" x={-200} y={0} w={2320} h={1000} from="#2A1A18" to="#4A2C24" />
      {[60, 620, 1180].map((x) => <g key={x}><rect x={x} y={110} width={460} height={420} rx={10} fill="#1A1210" /><Grad id={`rstWin${x}`} x={x + 16} y={126} w={428} h={388} from="#0E1838" to="#2A3A6A" />
        {Array.from({ length: 6 }, (_, k) => <rect key={k} x={x + 30 + k * 70} y={330 - (k % 3) * 50} width={46} height={184 + (k % 3) * 50} fill="#16204A" />)}
        {Array.from({ length: 12 }, (_, k) => <rect key={k} x={x + 40 + (k % 6) * 70} y={360 + Math.floor(k / 6) * 60 - (k % 3) * 30} width={10} height={12} fill="#FFD98A" opacity={0.5 + 0.5 * Math.sin(t * 2 + k)} />)}</g>)}
      {[340, 900, 1460].map((x) => <g key={x}><rect x={x + 220} y={200} width={20} height={44} rx={6} fill="#C9A24A" /><Bloom x={x + 230} y={200} r={110} color="#FFC46A" o={0.45} /></g>)}
      <g transform="translate(960 64)"><rect x={-240} y={-40} width={480} height={80} rx={12} fill="#1A1210" stroke="#E8C46A" strokeWidth={5} /><T x={0} y={14} s={44} w={900} c="#E8C46A" ls={6}>LE GRAND</T></g>
      {far}
    </Layer>
    <Layer>
      <Grad id="rstF" x={-200} y={760} w={2320} h={340} from="#6A3A2A" to="#3A2018" />
      {Array.from({ length: 14 }, (_, i) => <line key={i} x1={-200 + i * 180} y1={760} x2={-420 + i * 230} y2={1100} stroke="#000" strokeWidth={3} opacity={0.08} />)}
      {children}
    </Layer>
    <Layer d={1.25} blur={4}><Dust t={t} n={12} o={0.3} color="#FFE6B0" />{fg}</Layer>
  </>
);
// Price National Bank, after hours: marble columns, the vault door, a big clock
export const BankLobby: React.FC<SetProps & { alarm?: number }> = ({ t, children, fg, alarm = 0 }) => (
  <>
    <Layer d={0.55} blur={1.8}>
      <Grad id="bnkW" x={-200} y={0} w={2320} h={1000} from="#E6E0D2" to="#C9C0AC" />
      {[-60, 380, 1460, 1900].map((x) => <g key={x}><rect x={x} y={120} width={120} height={700} fill="#F2EEE4" /><rect x={x - 20} y={100} width={160} height={30} fill="#D8D0BE" /><rect x={x - 20} y={800} width={160} height={30} fill="#D8D0BE" />
        {[20, 50, 80].map((d) => <line key={d} x1={x + d} y1={130} x2={x + d} y2={800} stroke="#D8D0BE" strokeWidth={4} />)}</g>)}
      <g transform="translate(960 330)"><rect x={-300} y={-40} width={600} height={80} rx={10} fill="#1E2A44" /><T x={0} y={13} s={36} w={900} c="#E9D9A8" ls={5}>PRICE NATIONAL BANK</T></g>
      {/* the vault door */}
      <g transform="translate(960 640)"><circle r={190} fill="#8A8F9C" stroke="#5A5F6C" strokeWidth={18} /><circle r={130} fill="#9EA3B0" />
        <g transform={`rotate(${t * 8})`}>{Array.from({ length: 6 }, (_, k) => <rect key={k} x={-8} y={-100} width={16} height={200} rx={6} fill="#5A5F6C" transform={`rotate(${k * 30})`} />)}</g><circle r={40} fill="#5A5F6C" /></g>
      {/* clock: 11:52 */}
      <g transform="translate(1660 300)"><circle r={70} fill="#FFFFFF" stroke="#1E2A44" strokeWidth={8} /><line x1={0} y1={0} x2={0} y2={-48} stroke="#1E2A44" strokeWidth={6} transform="rotate(312)" /><line x1={0} y1={0} x2={0} y2={-34} stroke="#1E2A44" strokeWidth={8} transform="rotate(356)" /></g>
      {alarm > 0 && <rect x={-200} y={0} width={2320} height={1000} fill={Math.sin(t * 10) > 0 ? "#FF3B3B" : "#3B6BFF"} opacity={0.18 * alarm} />}
    </Layer>
    <Layer>
      <Grad id="bnkF" x={-200} y={760} w={2320} h={340} from="#D8D0BE" to="#A89E88" />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-200 + i * 200} y={760} width={198} height={340} fill={i % 2 ? "#CFC6B2" : "#DCD4C2"} opacity={0.6} />)}
      {children}
    </Layer>
    <Layer d={1.25} blur={4}><Dust t={t} n={14} o={0.3} />{fg}</Layer>
  </>
);
// the teller counter (people behind it are drawn before it)
export const Counter: React.FC<{ x: number; y: number; w?: number; children?: React.ReactNode }> = ({ x, y, w = 620, children }) => (
  <g>
    <GroundShadow x={x} y={y + 4} rx={w * 0.6} />
    <rect x={x - w / 2} y={y - 250} width={w} height={250} fill="#5A3A2A" /><rect x={x - w / 2 + 20} y={y - 220} width={w - 40} height={190} rx={8} fill="#6A4632" />
    <rect x={x - w / 2 - 16} y={y - 272} width={w + 32} height={30} rx={8} fill="#E8E0CC" />
    <g transform={`translate(${x} ${y - 272})`}>{children}</g>
  </g>
);
// the check (world-space prop): small, held or lying on something
export const CheckProp: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}><rect x={-70} y={-34} width={140} height={60} rx={5} fill="#E3F2E6" stroke="#0B0E1A" strokeWidth={3} />
    <text x={0} y={0} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={18} fill="#0B0E1A">$1,000,000</text>
    <line x1={-50} y1={14} x2={40} y2={14} stroke="#0B0E1A" strokeWidth={2} /></g>
);
// the check, full screen (HTML overlay): every field readable; the signature lights up when sig = 1
export const BigCheck: React.FC<{ k: number; sig?: number; rot?: number; top?: number }> = ({ k, sig = 0, rot = -3, top = 560 }) => (
  <div style={{ position: "absolute", top, left: 60, right: 60, height: 520, transform: `scale(${0.6 + 0.4 * k}) rotate(${rot}deg)`, opacity: Math.min(1, k * 2), borderRadius: 24, border: "8px solid #0B0E1A", background: "linear-gradient(160deg, #E8F6EA, #C6E6CE)", fontFamily: font, fontWeight: 900, color: "#0B0E1A", padding: "34px 44px", boxSizing: "border-box" }}>
    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 34 }}><span>PRICE NATIONAL BANK</span><span>No. 0009</span></div>
    <div style={{ marginTop: 40, fontSize: 32, opacity: 0.7 }}>PAY TO THE ORDER OF</div>
    <div style={{ fontSize: 56, borderBottom: "4px solid #0B0E1A" }}>THE WAITER AT TABLE 9</div>
    <div style={{ marginTop: 26, fontSize: 104, letterSpacing: 2 }}>$1,000,000.00</div>
    <div style={{ position: "absolute", right: 44, bottom: 30, fontSize: 52, fontStyle: "italic", fontFamily: "cursive", color: "#1E2A44", padding: "2px 16px", borderRadius: 10, background: sig ? `rgba(255,225,74,${0.9 * sig})` : "transparent", transform: `scale(${1 + 0.15 * sig})` }}>Walter Price</div>
  </div>
);
