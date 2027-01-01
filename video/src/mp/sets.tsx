// Places and props of "She's My Mom" (misterwhatif, HQ style): the school cafeteria, the spilled lunch, the cleaning cart, Nora's phone.
import React from "react";
import { Plane, DAY, INK, Light, dark, ease, noise, rnd } from "../hq/core";
import { font } from "../hq/fx";
import { Actor } from "../hq/body";
export const CAF_LIGHT: Light = { ...DAY, key: "#FFE6B8", amb: "#5A5590" };
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const KID = ["#E8743B", "#3B7DD8", "#8A5BC8", "#2FA58E", "#D94A6A", "#E0A92E"];
// kids at the tables: simple shapes with skin, hair and a shirt; stare = everybody turned this way, worried; gasp = small open mouths, only when the voice says they gasp
const Kid: React.FC<{ x: number; y: number; s: number; i: number; t: number; stare: boolean; film?: boolean; gasp?: boolean }> = ({ x, y, s, i, t, stare, film, gasp }) => {
  const c = KID[i % 6], sk = ["#F0C29C", "#B97A50", "#8A5638", "#F5D2B4"][i % 4], h = ["#3A2620", "#1E1620", "#A8602A", "#E2B95A"][(i * 3) % 4], b = Math.sin(t * (stare ? 1.2 : 3) + i) * 3;
  return <g transform={`translate(${x} ${y + b}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round"><path d="M-62 150Q-66 44 0 40Q66 44 62 150Z" fill={c} /><path d="M-14 20H14V52H-14Z" fill={dark(sk, 0.2)} />
    <ellipse rx={40} ry={46} cy={-10} fill={sk} /><path d={i % 2 ? "M-46 -6Q-56 -74 4 -70Q58 -66 46 0Q34 -34 0 -34Q-34 -34 -46 -6Z" : "M-48 40Q-64 -72 2 -72Q64 -70 48 40Q40 -30 6 -36Q-36 -32 -48 40Z"} fill={h} />
    {[-15, 15].map((e) => <circle key={e} cx={e + (stare ? 0 : 6)} cy={-8} r={stare ? 6.5 : 5} fill={INK} stroke="none" />)}{stare ? <><path d="M-24 -26Q-16 -33 -8 -29M24 -26Q16 -33 8 -29" fill="none" strokeWidth={4} />{gasp ? <ellipse cy={18} rx={5} ry={6} fill="#7A1F2C" strokeWidth={3} /> : <path d="M-9 20Q0 13 9 20" fill="none" strokeWidth={4} />}</> : <path d="M-10 14Q0 22 10 14" fill="none" strokeWidth={4} />}
    {film && i % 3 !== 1 && <g transform={`translate(${i % 2 ? 50 : -50} ${-52 + Math.sin(t * 2.2 + i) * 4})`}><path d="M-13 70L-8 20H12L13 70Z" fill={sk} /><rect x={-22} y={-34} width={44} height={66} rx={9} fill="#20233A" /><circle cx={0} cy={-8} r={7} fill="#7FC8F4" strokeWidth={3} /><circle cx={12} cy={-24} r={4} fill="#FF4A5A" stroke="none" /></g>}</g>;
};
export const Cafeteria: React.FC<{ t: number; stare?: boolean; film?: boolean; gasp?: boolean; behind?: React.ReactNode; children?: React.ReactNode; front?: React.ReactNode }> = ({ t, stare = true, film, gasp, behind, children, front }) => <>
  <Plane d={0.62} blur={4}>
    <defs><linearGradient id="cf-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F6D9A8" /><stop offset="1" stopColor="#E8B27C" /></linearGradient><linearGradient id="cf-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6FC0F0" /><stop offset="1" stopColor="#E9F7E4" /></linearGradient>
      <linearGradient id="cf-f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D8C6B4" /><stop offset="1" stopColor="#9A8490" /></linearGradient><linearGradient id="cf-r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFF3C0" stopOpacity="0.75" /><stop offset="1" stopColor="#FFF3C0" stopOpacity="0" /></linearGradient></defs>
    <rect x={-700} y={-300} width={2500} height={2600} fill="url(#cf-w)" />
    {[-330, 130, 590, 1050].map((x) => <g key={x} stroke={INK} strokeWidth={6}><rect x={x} y={150} width={380} height={620} rx={14} fill="url(#cf-s)" /><path d={`M${x} 620Q${x + 90} 540 ${x + 190} 610T${x + 380} 580V770H${x}Z`} fill="#6DB36A" strokeWidth={4} /><path d={`M${x + 190} 150V770M${x} 430H${x + 380}`} stroke="#FFFFFF" strokeWidth={16} /></g>)}
    <rect x={-700} y={820} width={2500} height={60} fill="#1F9C97" stroke={INK} strokeWidth={5} />
    <rect x={-700} y={1010} width={2500} height={1300} fill="url(#cf-f)" />{range(14).map((i) => <path key={i} d={`M${540 + (i - 6.5) * 130} 1010L${540 + (i - 6.5) * 420} 2300`} stroke="#B9A59C" strokeWidth={4} />)}{range(7).map((i) => <path key={i} d={`M-700 ${1010 + i * i * 26 + i * 20}H1800`} stroke="#B9A59C" strokeWidth={4} />)}
  </Plane>
  <Plane d={0.74} blur={2.5}>
    {[-120, 470, 1060].map((x, k) => <g key={x}>{range(4).map((i) => <Kid key={i} x={x - 180 + i * 122} y={860 + (i % 2) * 8} s={0.94} i={i + k * 4} t={t} stare={stare} film={film} gasp={gasp} />)}<path d={`M${x - 280} 985H${x + 280}L${x + 300} 1030H${x - 300}Z`} fill="#F3EDE4" stroke={INK} strokeWidth={6} /><path d={`M${x - 230} 1030V1210M${x + 230} 1030V1210`} stroke="#6A7090" strokeWidth={18} />
      {[-150, 0, 150].map((d, i) => <g key={d} transform={`translate(${x + d} 972)`} stroke={INK} strokeWidth={4}><rect x={-46} y={-8} width={92} height={16} rx={6} fill="#FF9B4A" /><circle cx={-18} cy={-18} r={15} fill={i % 2 ? "#E2483F" : "#8CCB4E"} /><rect x={8} y={-44} width={26} height={38} fill="#FFFFFF" /></g>)}</g>)}
  </Plane>
  <Plane>{behind}{children}</Plane>
  <Plane d={0.9} blend="screen"><path d="M-300 -100L160 -100L980 1800H360Z" fill="url(#cf-r)" opacity={0.42} />{range(30).map((i) => <circle key={i} cx={rnd(i) * 1300 - 110 + noise(t * 0.3 + i, i) * 60} cy={((rnd(i + 50) * 1700 - t * 18) % 1700 + 1700) % 1700 + 60} r={4 * (0.4 + rnd(i + 9))} fill="#FFF3C8" opacity={0.7} />)}</Plane>
  {front && <Plane d={1.25} blur={3}>{front}</Plane>}
</>;
// the lunch on the floor: k 0..1 = how much of it has landed
export const Spill: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => <g transform={`translate(${x} ${y}) scale(${0.5 + 0.5 * k} ${k})`} stroke={INK} strokeLinejoin="round" strokeWidth={6}>
  <path d="M-250 20Q-210 -34 -110 -22Q-40 -60 60 -28Q190 -44 236 8Q262 54 120 58Q-20 78 -150 56Q-262 60 -250 20Z" fill="#E2543A" /><path d="M-170 14Q-60 -24 20 12T190 14" fill="none" stroke="#FFB08A" strokeWidth={9} />
  {range(9).map((i) => <path key={i} d={`M${-150 + i * 30} ${20 + (i % 3) * 8}q${30 + (i % 2) * 20} ${-60 - (i % 4) * 9} ${70} ${-4}t${50} ${8}`} fill="none" stroke="#FFDF8A" strokeWidth={11} />)}
  <circle cx={-190} cy={-26} r={36} fill="#8CCB4E" /><path d="M-190 -62q4 -20 16 -26" fill="none" /><g transform="rotate(72 190 -10)"><rect x={160} y={-60} width={62} height={92} fill="#FFFFFF" /><path d="M160 -60L191 -88L222 -60Z" fill="#5BB8F0" /></g><path d="M200 20Q300 10 330 44Q260 74 190 50Z" fill="#FFFFFF" /></g>;
export const Tray: React.FC<{ full?: boolean }> = ({ full }) => <g stroke={INK} strokeWidth={7} strokeLinejoin="round"><path d="M-150 -16H150L128 22H-128Z" fill="#FF9B4A" />{full && <><path d="M-90 -18Q-70 -64 -20 -58Q30 -70 48 -18Z" fill="#E2543A" /><rect x={66} y={-76} width={44} height={58} fill="#FFFFFF" /></>}</g>;
export const Watch: React.FC<{ s?: number; t: number }> = ({ s = 1, t }) => <g transform={`scale(${s})`} stroke={INK} strokeWidth={7} strokeLinejoin="round"><path d="M-34 -150H34L42 150H-42Z" fill="#E8B83A" />{range(8).map((i) => <path key={i} d={`M-36 ${-134 + i * 38}H36`} stroke="#A87B16" strokeWidth={6} />)}<circle r={70} fill="#FFD75A" /><circle r={52} fill="#1C2440" />{range(12).map((i) => <path key={i} d="M0 -46V-38" transform={`rotate(${i * 30})`} stroke="#FFFFFF" strokeWidth={5} />)}<path d="M0 0V-32M0 0L22 12" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" />
  {[[-46, -46, 0], [58, 30, 1.4], [30, -90, 2.6]].map(([x, y, p], i) => { const k = Math.max(0, Math.sin(t * 3 + p)); return <path key={i} transform={`translate(${x} ${y}) scale(${k})`} d="M0 -34L7 -7L34 0L7 7L0 34L-7 7L-34 0L-7 -7Z" fill="#FFFFFF" stroke="none" />; })}</g>;
// a string mop standing on the floor at 0,0: sw = -1..1, which way the strings swing; len = the stick
export const Mop: React.FC<{ sw?: number; len?: number }> = ({ sw = 0, len = 720 }) => <g stroke={INK} strokeLinejoin="round" strokeLinecap="round"><path d={`M0 -90V${-len}`} strokeWidth={30} /><path d={`M0 -90V${-len}`} stroke="#C99A62" strokeWidth={17} />
  {range(9).map((i) => { const a = i - 4, d = `M${a * 11} -92Q${a * 26 - sw * 6} -50 ${a * 31 - sw * 26} ${12 - Math.abs(a) * 4}`; return <g key={i} fill="none"><path d={d} strokeWidth={34} /><path d={d} stroke={i % 2 ? "#F4F1E8" : "#D9D5E2"} strokeWidth={21} /></g>; })}<rect x={-66} y={-124} width={132} height={42} rx={14} fill="#3B7DD8" strokeWidth={8} /></g>;
export const Cart: React.FC<{ x: number; y: number; s?: number; t: number; watch?: boolean }> = ({ x, y, s = 1, t, watch }) => <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={8} strokeLinejoin="round">
  <g transform="translate(186 -340) rotate(8)"><path d="M0 0V-330" strokeWidth={28} /><path d="M0 0V-330" stroke="#B98A5E" strokeWidth={15} /></g>
  <rect x={-220} y={-330} width={440} height={230} rx={18} fill="#2E6FD0" /><path d="M-220 -290H220" stroke="#8FB8F4" strokeWidth={10} /><path d="M-240 -330H240L226 -372H-226Z" fill="#4A8BEA" />
  {watch && <g transform="translate(-40 -400) rotate(64)"><Watch s={0.62} t={t} /></g>}
  <g transform="translate(-168 -372)"><path d="M-34 0V-96H34V0Z" fill="#6BD07A" /><path d="M-14 -96V-130H30M-14 -130L-40 -118" fill="none" strokeWidth={12} /></g><g transform="translate(86 -372)"><path d="M-46 0L-54 -72H54L46 0Z" fill="#FFD23F" /><path d="M-54 -72Q0 -150 54 -72" fill="none" strokeWidth={7} /></g>
  <path d="M-200 -100H200" strokeWidth={14} />{[-160, 160].map((c) => <g key={c}><circle cx={c} cy={-44} r={44} fill="#2B2F48" /><circle cx={c} cy={-44} r={16} fill="#C9CFE0" /></g>)}</g>;
// Nora's video: he looks around, his hand drops the watch in the cart. k 0..1 plays it
export const Clip: React.FC<{ t: number; k: number }> = ({ t, k }) => <g><g stroke={INK} strokeLinejoin="round" strokeWidth={9}>
  <path d="M1010 1240Q1130 1330 1120 1560L1180 2000H640L700 1700Z" fill="#E9B48C" /></g><g stroke={INK} strokeLinejoin="round"><rect x={110} y={170} width={860} height={1500} rx={80} fill="#2B2F48" strokeWidth={14} /><clipPath id="clip-s"><rect x={150} y={220} width={780} height={1400} rx={46} /></clipPath>
  <g clipPath="url(#clip-s)"><rect x={150} y={220} width={780} height={1400} fill="#E8C08A" /><rect x={150} y={1180} width={780} height={500} fill="#B49A9A" /><rect x={150} y={300} width={780} height={300} fill="#A9DCF2" strokeWidth={7} />
    <g stroke="none"><Actor who="COLE" t={t} x={690} y={1640} s={0.92} seed={4} pose={{ lean: 6 - 6 * ease(k, 0.66, 0.85), sh: 8, L: { x: 250 - 90 * ease(k, 0.66, 0.85), y: 262 + 60 * ease(k, 0.35, 0.6) + 110 * ease(k, 0.66, 0.85), h: 20, s: k < 0.62 ? "grip" : "relaxed", z: 1 } }} emo="smug" face={-0.2} turn={k < 0.3 ? 0.5 : k < 0.7 ? -0.35 : 0.1} light={CAF_LIGHT} shadow={false} holdL={k < 0.62 ? <g transform="translate(0 60)"><Watch s={0.5} t={t} /></g> : undefined} /></g>
    <Cart x={400} y={1610} s={1.05} t={t} watch={k > 0.62} /></g>
  <g transform="translate(230 390)"><circle r={18} fill="#FF3B3B" opacity={Math.sin(t * 6) > 0 ? 1 : 0.35} stroke="none" /><text x={36} y={18} fontFamily={font} fontWeight={900} fontSize={50} fill="#FFFFFF" stroke={INK} strokeWidth={10} paintOrder="stroke">REC 12:04</text></g>
  {range(4).map((i) => <rect key={i} x={70} y={1010 + i * 122} width={104} height={112} rx={52} fill="#E9B48C" strokeWidth={9} />)}<path d="M1010 1180Q960 1120 906 1160Q880 1200 920 1260Q980 1360 1020 1400Z" fill="#E9B48C" strokeWidth={9} /></g></g>;
