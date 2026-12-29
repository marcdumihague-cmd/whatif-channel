// Biscuit, the dog of dog1. (0, 0) = base of the neck; front view sits ~470 px tall below it.
import React from "react";
import { Blob, P, Tube, Vol, clamp, el, keyed, lerp, mix, noise, rr } from "../rig/kit";
import type { Keyed } from "../hq/core";
export type DMood = "happy" | "growl" | "sad" | "alert";
const C = "#D9914A", CR = "#FBEBD0", BR = "#8A5226";
const Cam: React.FC<{ t: number }> = ({ t }) => <g><Vol c="#2B2733" d={rr(-34, 4, 68, 52, 12)} line={0.7} /><circle cx={-6} cy={30} r={17} fill="#6FA8C9" /><circle cx={-6} cy={30} r={8} fill="#17141C" /><circle cx={22} cy={16} r={6} fill={t % 0.9 < 0.55 ? "#FF4438" : "#6B2020"} /></g>;
export const DogHead: React.FC<{ t: number; mood: Keyed<DMood>; tilt?: number; look?: P }> = ({ t, mood, tilt = 0, look = [0, 0] }) => {
  const m = keyed(t, mood, 0.2).b, gr = m === "growl", hp = m === "happy", sh = gr ? Math.sin(t * 60) * 2.5 : 0, bt = (t + 1.2) % 3.1, shut = bt < 0.14, ear = noise(t * 1.4, 4) * 6 + (gr ? -18 : m === "alert" ? 22 : 0), pant = hp ? 6 + 5 * Math.sin(t * 14) : 0;
  return <g transform={`translate(${sh} -110) rotate(${tilt + noise(t * 0.8, 6) * 3})`}>
    <Vol c={C} d="M0 -128C78 -132 122 -84 122 -20C122 40 82 84 0 88C-82 84 -122 40 -122 -20C-122 -84 -78 -132 0 -128Z"><path d="M-22 -140Q0 -40 -34 20L34 20Q0 -40 22 -140Z" fill={CR} /></Vol>
    {[-1, 1].map((S) => <Vol key={S} c={BR} tf={`translate(${S * 100} -84) rotate(${S * (-6 - ear)}) scale(${S} 1)`} d="M-26 -20C14 -46 62 -20 66 44C70 104 46 146 16 140C-10 132 2 70 -26 40C-46 20 -46 -4 -26 -20Z" />)}
    <Vol c={CR} d={`M-66 34C-66 -6 -30 -14 0 -14C30 -14 66 -6 66 34C66 ${74 + pant} 34 ${92 + pant} 0 ${92 + pant}C-34 ${92 + pant} -66 ${74 + pant} -66 34Z`} line={0.7} />
    {gr ? <><path d="M-50 38Q0 16 50 38Q56 74 0 78Q-56 74 -50 38Z" fill="#5A1830" /><path d="M-44 36L-34 58L-24 32L-10 50L0 30L10 50L24 32L34 58L44 36Q0 18 -44 36Z" fill="#FFF" /></> : <><path d={`M0 22V38M-34 38Q-16 ${m === "sad" ? 34 : 60} 0 40Q16 ${m === "sad" ? 34 : 60} 34 38`} fill="none" stroke="#4A2633" strokeWidth={7} strokeLinecap="round" />{hp && <path d={`M-16 54Q0 60 16 54V${76 + pant * 2}Q0 ${96 + pant * 2} -16 ${76 + pant * 2}Z`} fill="#E8798A" />}</>}
    <path d="M-26 -4Q0 -22 26 -4Q20 24 0 26Q-20 24 -26 -4Z" fill="#2B1B24" /><ellipse cx={-8} cy={0} rx={7} ry={4} fill="#FFF" opacity={0.5} />
    {[-1, 1].map((S) => <g key={S} transform={`translate(${S * 54} -42)`}>{shut ? <path d="M-20 2Q0 14 20 2" fill="none" stroke="#2B1B24" strokeWidth={7} strokeLinecap="round" /> : <><circle r={23} fill="#2B1B24" /><circle cx={-7 + look[0] * 6} cy={-8 + look[1] * 6} r={8} fill="#FFF" /><circle cx={7} cy={8} r={4} fill="#FFF" opacity={0.6} /></>}<path d={`M-22 ${gr ? -36 + S * 11 : m === "sad" ? -36 - S * 9 : -40}L22 ${gr ? -36 - S * 11 : m === "sad" ? -36 + S * 9 : -40}`} stroke={BR} strokeWidth={13} strokeLinecap="round" /></g>)}
  </g>;
};
export const DogFront: React.FC<{ t: number; x: number; y: number; s?: number; mood: Keyed<DMood>; held?: boolean; tilt?: number; wag?: number; r?: number }> = ({ t, x, y, s = 1, mood, held, tilt, wag = 1, r = 0 }) => { const w = Math.sin(t * 13) * 26 * wag, br = Math.sin(t * 5) * 3; return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
  {!held && <Tube c={C} w={44} p={[[90, 400], [210, 380], [230 + w, 230]]} />}
  <Vol c={C} d={held ? `M-86 -20C-130 60 -140 200 -96 280H96C140 200 130 60 86 -20Z` : `M-84 -20C-130 90 -176 260 -150 430H150C176 260 130 90 84 -20Z`}><path d="M-60 -30Q-80 120 0 210Q80 120 60 -30Z" fill={CR} /><Blob x={110} y={260} rx={90} ry={220} c="#5B2F55" o={0.35} /></Vol>
  {held ? [-1, 1].map((S) => <Tube key={S} c={C} w={56} p={[[S * 62, 90], [S * 80, 190], [S * 60, 240 + br * 3]]} />) : [-1, 1].map((S) => <g key={S}><Tube c={C} w={66} p={[[S * 64, 170], [S * 78, 300], [S * 70, 410]]} /><Vol c={CR} d={el(S * 72, 432, 48, 28)} line={0.8} /></g>)}
  <Vol c="#D8433F" d="M-92 -34Q0 26 92 -34L98 0Q0 62 -98 0Z" line={0.7} /><g transform="translate(0 6)"><Cam t={t} /></g>
  <g transform={`translate(0 ${br})`}><DogHead t={t} mood={mood} tilt={tilt} /></g></g>; };
export const DogRun: React.FC<{ t: number; x: number; y: number; s?: number; r?: number }> = ({ t, x, y, s = 1, r = 0 }) => { const p = t * 15, leg = (X: number, o: number, c: string) => <Tube key={X + "" + o} c={c} w={42} p={[[X, 40], [X + Math.sin(p + o) * 60, 110], [X + Math.sin(p + o) * 130, 170 - Math.abs(Math.cos(p + o)) * 40]]} />; return <g transform={`translate(${x} ${y - Math.abs(Math.sin(p)) * 26}) rotate(${r}) scale(${s})`}>
  {leg(-120, 0.5, mix(C, "#5B2F55", 0.25))}{leg(120, 3.4, mix(C, "#5B2F55", 0.25))}<Tube c={C} w={40} p={[[-170, -20], [-250, -60], [-290, -130 + Math.sin(t * 16) * 20]]} />
  <Vol c={C} d="M-190 -20C-190 -90 -60 -80 60 -84C150 -90 200 -50 190 20C180 80 60 70 -40 66C-140 70 -190 50 -190 -20Z"><path d="M-160 60Q0 30 180 40V120H-160Z" fill={CR} /></Vol>{leg(-130, 0, C)}{leg(130, 2.9, C)}
  <g transform="translate(212 -70) scale(0.8)"><g transform="translate(0 8) rotate(-14)"><Vol c="#D8433F" d="M-90 20Q-20 90 40 80L52 48Q-10 50 -66 -10Z" line={0.7} /></g><DogHead t={t} mood="alert" tilt={6} look={[1, 0]} /></g></g>; };
export const CollarShot: React.FC<{ t: number; at: number }> = ({ t }) => <g>
  <rect x={-400} y={-400} width={1900} height={2800} fill={C} />{Array.from({ length: 60 }, (_, i) => <path key={i} d={`M${(i * 197) % 1300 - 100} ${(i * 311) % 2000 - 40}q14 30 0 66`} stroke={BR} strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.35} />)}
  <Vol c={CR} d="M200 -200Q300 700 540 760Q780 700 880 -200Z" /><Vol c="#D8433F" d="M-200 640Q540 1000 1280 640L1320 880Q540 1250 -240 880Z"><path d="M-200 690Q540 1050 1280 690M-230 840Q540 1205 1310 840" stroke="#FFF8EA" strokeWidth={8} strokeDasharray="34 24" fill="none" /></Vol>
  <Vol c="#2B2733" d={rr(300, 760, 480, 400, 70)} /><circle cx={500} cy={960} r={132} fill="#4B4657" /><circle cx={500} cy={960} r={104} fill="#6FA8C9" /><circle cx={500} cy={960} r={58} fill="#17141C" /><circle cx={462} cy={918} r={24} fill="#FFF" opacity={0.85} /><circle cx={700} cy={850} r={25} fill={t % 0.7 < 0.42 ? "#FF4438" : "#6B2020"} /><text x={700} y={1090} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={54} fill="#FF6A5E">REC</text></g>;
export { clamp, lerp };
