// Sets and props for app1 ("The Rich Kid Stole My App"): the school pitch night hall with its giant screen, the laptop,
// the remote, the giant check, the company paper.
import React from "react";
import { Layer, Grad, Bloom, Dust, Shafts, GroundShadow, font } from "../v2/kit";

const T: React.FC<{ x: number; y: number; s?: number; c?: string; children: React.ReactNode; o?: number }> = ({ x, y, s = 30, c = "#FFFFFF", children, o = 1 }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={s} fill={c} opacity={o}>{children}</text>
);

// the hall: banner, the giant screen (its content is `screen`, drawn in a 840x390 box), spotlights, audience heads in
// front of the stage; `flash` 0..1 whites the screen out at the moment the secret button is pressed
export const PitchHall: React.FC<{ t: number; screen: React.ReactNode; flash?: number; gasp?: boolean; children?: React.ReactNode; fg?: React.ReactNode }> = ({ t, screen, flash = 0, gasp, children, fg }) => (
  <>
    <Layer d={0.5} blur={1.4}>
      <Grad id="phW" x={-200} y={0} w={2320} h={1100} from="#141A3A" to="#2B2460" />
      <rect x={520} y={110} width={880} height={430} rx={24} fill="#0A0C1A" stroke="#FFC83A" strokeWidth={10} />
      <g transform="translate(540 130)"><clipPath id="phclip"><rect width={840} height={390} rx={12} /></clipPath><g clipPath="url(#phclip)"><rect width={840} height={390} fill="#F4F6FB" />{screen}<rect width={840} height={390} fill="#FFFFFF" opacity={flash} /></g></g>
      <Bloom x={960} y={325} r={700} color="#BFD0FF" o={0.28 + flash * 0.4} />
      {[300, 1620].map((x, i) => <g key={x}><rect x={x - 30} y={-10} width={60} height={50} rx={10} fill="#11131E" /><polygon points={`${x - 24},40 ${x + 24},40 ${x + 240 + Math.sin(t * 0.8 + i * 2) * 140},1000 ${x - 240 + Math.sin(t * 0.8 + i * 2) * 140},1000`} fill="#FFE9B8" opacity={0.08} /></g>)}
      <Shafts x={700} y={0} w={500} h={900} skew={0} t={t} o={0.12} />
    </Layer>
    <Layer>
      <Grad id="phF" x={-200} y={760} w={2320} h={340} from="#5A3A2A" to="#2E1E16" />
      <rect x={-200} y={760} width={2320} height={14} fill="#FFC83A" opacity={0.7} />
      {children}
    </Layer>
    <Layer d={1.2} blur={3}>
      {Array.from({ length: 12 }, (_, i) => { const b = gasp ? Math.abs(Math.sin(t * 7 + i * 1.3)) * 18 : Math.sin(t * 1.4 + i) * 2; return <g key={i} transform={`translate(${-120 + i * 190} ${1080 - b})`}><circle r={70} fill="#120E26" /><rect x={-90} y={50} width={180} height={140} rx={50} fill="#120E26" /></g>; })}
      <Dust t={t} n={14} />{fg}
    </Layer>
  </>
);

// the app on a screen: its name, what it does, and the tiny gold star (the secret button); w x h box, top-left at 0,0
export const AppScreen: React.FC<{ w: number; h: number; by: string; star?: boolean; t: number }> = ({ w, h, by, star = true, t }) => (
  <g>
    <rect width={w} height={h} fill="#F4F6FB" /><rect width={w} height={h * 0.2} fill="#4A6CF0" />
    <T x={w / 2} y={h * 0.14} s={h * 0.1} c="#FFFFFF">HOMEWORK AI ✏️</T>
    <T x={w / 2} y={h * 0.42} s={h * 0.085} c="#1B2440">snap a photo of your homework</T>
    <T x={w / 2} y={h * 0.58} s={h * 0.13} c="#2FA35A">✓ DONE IN 1 SECOND</T>
    <T x={w / 2} y={h * 0.82} s={h * 0.07} c="#6A7390">{by}</T>
    {star && <g transform={`translate(${w - h * 0.08} ${h - h * 0.08})`}><circle r={h * 0.045 * (1 + 0.15 * Math.sin(t * 6))} fill="#FFC83A" stroke="#B88A10" strokeWidth={2} /></g>}
  </g>
);

export const Laptop: React.FC<{ t: number; s?: number; by?: string }> = ({ t, s = 1, by = "" }) => (
  <g transform={`scale(${s})`}>
    <rect x={-80} y={-110} width={160} height={104} rx={6} fill="#2A2D3C" />
    <g transform="translate(-72 -102)"><AppScreen w={144} h={88} by={by} t={t} /></g>
    <path d="M -96 -6 L 96 -6 L 106 8 L -106 8 Z" fill="#B8BEC9" />
  </g>
);
export const Remote: React.FC = () => (
  <g><rect x={-12} y={-46} width={24} height={60} rx={8} fill="#2A2D3C" /><circle cx={0} cy={-30} r={6} fill="#FFC83A" /></g>
);
// the giant check, held up by the investor; `to` = the name on it
export const GiantCheck: React.FC<{ to: string; s?: number }> = ({ to, s = 1 }) => (
  <g transform={`scale(${s})`}>
    <rect x={-170} y={-120} width={340} height={150} rx={10} fill="#E3F2E6" stroke="#0B0E1A" strokeWidth={5} />
    <T x={-50} y={-82} s={20} c="#0B0E1A" o={0.6}>PAY TO</T>
    <T x={40} y={-80} s={34} c="#D9434F">{to}</T>
    <T x={0} y={-24} s={50} c="#0B0E1A">$1,000,000</T>
    <line x1={-140} y1={6} x2={140} y2={6} stroke="#0B0E1A" strokeWidth={2} opacity={0.4} />
  </g>
);
// the paper: COMPANY OWNER: CHASE, with a red stamp
export const OwnerPaper: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s}) translate(0 -75)`}>
    <rect x={-60} y={-80} width={120} height={160} rx={4} fill="#F7F3EA" stroke="#C9BEA4" strokeWidth={3} />
    <T x={0} y={-50} s={16} c="#1B2440">COMPANY</T><T x={0} y={-30} s={16} c="#1B2440">OWNER:</T>
    <T x={0} y={4} s={26} c="#D9434F">CHASE</T>
    <circle cx={22} cy={46} r={22} fill="none" stroke="#D9434F" strokeWidth={4} /><T x={22} y={52} s={14} c="#D9434F">OK</T>
  </g>
);
export { GroundShadow };
