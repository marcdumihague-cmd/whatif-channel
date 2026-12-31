// "I Secretly Gave My Crush's Dad My Kidney", Part 1: a black-and-white comic page where red is the only colour.
// Panels (clipped, cropped HQ scenes) pop onto a white page; lines are found by "id" as in hq/Film.tsx.
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import tlIG from "../../public/kidney1/timeline.json";
import lipsIG from "../../public/kidney1/lips.json";
import tlYT from "../../public/kidney1yt/timeline.json";
import lipsYT from "../../public/kidney1yt/lips.json";
import { Stage, Plane, Cam, DAY, INK, camMove, clamp, ease, easeOut, lerp, rnd, spring, noise, lipAt } from "../hq/core";
import { Actor } from "../hq/body";
import { Ward, CorridorSide, Corridor, Gurney, FlatlineInsert, WARD_LIGHT, BED_X, BED_HIP_Y } from "../hq/hospital";
import * as FX from "../hq/fx";

// the TikTok/YouTube cut: new opening, no vote; kd/yt.ts sets the flag before this file loads
const YT = !!(globalThis as any).KD_YT, tl = YT ? tlYT : tlIG, lips = YT ? lipsYT : lipsIG;
type Line = { id: string; scene: string; who: string; text: string; start: number; end: number };
const L = tl.lines as Line[];
const li = (id: string) => { const l = L.find((x) => x.id === id); if (!l) throw new Error(`no line "${id}"`); return l; };
const s = (id: string) => li(id).start, e = (id: string) => li(id).end, f = (id: string, k: number) => lerp(s(id), e(id), k);
const pre = (id: string) => { const i = L.indexOf(li(id)); return i ? (L[i - 1].end + L[i].start) / 2 : 0; };
const say = (t: number, who: string) => {
  const on = L.some((l) => l.who === who && t >= l.start && t <= l.end), k = Math.round(t * 30);
  return on ? { talk: true, lip: lipAt(lips, k) } : { talk: false };
};
export const C = (x: number, y: number, z: number, r = 0): Cam => ({ x, y, z, r });
export const RED = "#F01530";
export const duration = e("vote") + 0.55;
export type P = { t: number; a: number; b: number };

// ---------- the page ----------
const DOTS = "radial-gradient(circle, #000 32%, transparent 36%)";
const YK = 1840 / 1410, Y = (y: number) => 40 + (y - 330) * YK; // layouts are written on 330..1740 and stretched to the full height of the phone
export const Paper = React.createContext({ line: INK, fill: "#FFF", drop: `${INK}22`, dots: DOTS }); // the page's colours: a dark page swaps them
// one comic panel: a 1080x1920 scene seen through a frame. at = when it lands on the page; from = the side it flies in from
export const Panel: React.FC<{ t: number; at: number; x: number; y: number; w: number; h: number; r?: number; from?: [number, number]; color?: boolean; full?: number; tone?: number; over?: React.ReactNode; children: React.ReactNode }> = ({ t, at, x, y, w, h, r = 0, from = [0, 1], color, full, tone = 0.16, over, children }) => {
  const pg = React.useContext(Paper);
  if (t < at) return null;
  // `full` = the panel owns the whole page until that moment, then shrinks to its place as the next one lands: never an empty half page
  const g = full === undefined ? 0 : 1 - easeOut(t, full - 0.04, full + 0.22);
  x = lerp(x, 34, g); w = lerp(w, 1012, g); y = Y(lerp(y, 330, g)); h = lerp(h, 1410, g) * YK;
  const k = at <= 0 ? 1 : spring(t, at, 0.34), sx = noise(t * 0.7, x) * 3, sy = noise(t * 0.7, y + 9) * 3;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, overflow: "hidden", background: pg.fill, border: `10px solid ${pg.line}`, boxSizing: "border-box", transform: `translate(${from[0] * (1 - k) * 700 + sx}px, ${from[1] * (1 - k) * 700 + sy}px) rotate(${r + (1 - k) * 6}deg)`, boxShadow: `12px 14px 0 ${pg.drop}` }}>
      <div style={{ position: "absolute", left: w / 2 - 550, top: h / 2 - 970, width: 1080, height: 1920, filter: color ? undefined : "grayscale(1) contrast(1.55) brightness(1.16)" }}>{children}</div>
      <div style={{ position: "absolute", inset: 0, backgroundImage: pg.dots, backgroundSize: "11px 11px", opacity: tone, mixBlendMode: "multiply", WebkitMaskImage: "linear-gradient(200deg, transparent 35%, #000 100%)" }} />
      {over}
    </div>
  );
};
export const drift = (t: number, a: number, A: Cam, B: Cam): Cam => FX.handheld(t, camMove(t, a, a + 4, A, B, easeOut), 0.8, 3);
export const S: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>{children}</svg>;
// manga focus lines around a point, redrawn on twos
export const Focus: React.FC<{ t: number; x: number; y: number; r?: number; c?: string }> = ({ t, x, y, r = 430, c = INK }) => { const k = Math.floor(t * 12); return <g>{Array.from({ length: 90 }, (_, i) => { const a = (i + rnd(i + k)) / 90 * 6.2832, q = r * (0.9 + rnd(i * 3 + k) * 0.5), w = 0.004 + rnd(i + k * 7) * 0.016; return <path key={i} d={`M${x + Math.cos(a) * q} ${y + Math.sin(a) * q}L${x + Math.cos(a - w) * 1900} ${y + Math.sin(a - w) * 1900}L${x + Math.cos(a + w) * 1900} ${y + Math.sin(a + w) * 1900}Z`} fill={c} />; })}</g>; };
export const Tag: React.FC<{ t: number; at: number; x: number; y: number; text: string; bg?: string; c?: string; size?: number; r?: number }> = ({ t, at, x, y, text, bg = INK, c = "#FFF", size = 52, r = -3 }) => t < at ? null : (
  <div style={{ position: "absolute", left: x, top: Y(y), padding: "10px 24px", background: bg, color: c, fontFamily: FX.font, fontWeight: 900, fontSize: size, letterSpacing: -1, whiteSpace: "nowrap", border: `6px solid ${INK}`, transform: `rotate(${r}deg) scale(${spring(t, at, 0.3)})` }}>{text}</div>
);

// ---------- drawings this story needs ----------
const T3 = ["#FFFFFF", "#C9C9D2", "#7C7C8A"]; // paper, mid tone, shadow
// a torso with the shirt pulled up by a fist: a bandage, and what is under it
export const Belly: React.FC<{ t: number; peel?: number; stain?: number; scar?: boolean; varsity?: boolean; gown?: boolean; z?: number; dy?: number }> = ({ t, peel = 0, stain = 0, scar, varsity, gown, z = 1, dy = 0 }) => {
  const br = Math.sin(t * 2.3) * 5;
  return (
    <S>
      <rect x={-200} width={1500} height={1920} fill="#9A9AAA" />{Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${-300 + i * 110} -20L${-700 + i * 110} 1940`} stroke="#B6B6C4" strokeWidth={34} />)}
      <g transform={`translate(540 ${960 + dy}) scale(${z}) translate(-540 -960)`} stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">
        <path d={`M250 640C${230 + br} 900 300 1040 268 1330L812 1330C780 1040 ${850 - br} 900 830 640Z`} fill={T3[0]} />
        <path d="M640 640C700 860 690 1100 700 1330L812 1330C780 1040 850 900 830 640Z" fill={T3[1]} stroke="none" />
        <path d="M268 1330C300 1040 230 900 250 640L300 660C286 900 340 1060 330 1330Z" fill={T3[1]} stroke="none" /><path d="M540 780V1010M300 800Q350 842 420 846M780 800Q730 842 660 846M330 1190Q400 1262 480 1286M750 1190Q680 1262 600 1286" fill="none" strokeWidth={7} opacity={0.55} />
        <path d="M528 1082Q542 1064 556 1084Q552 1120 540 1124Q530 1118 528 1082Z" fill={T3[2]} strokeWidth={8} />
        <path d="M226 1290Q540 1350 856 1290L960 2600H130Z" fill={gown ? "#D3D3DE" : "#3A3A48"} /><path d="M540 1330V1480Q500 1560 470 1700M330 1360Q340 1440 256 1490M750 1360Q740 1440 830 1490" fill="none" strokeWidth={8} /><circle cx={540} cy={1376} r={17} fill="#D8D8E0" strokeWidth={7} /><path d="M232 1330Q540 1390 850 1330" fill="none" stroke="#FFF" strokeWidth={6} strokeDasharray="22 16" />
        <path d={`M196 560C300 ${690 + br} 420 700 540 672C660 700 800 ${690 + br} 890 560L960 -500H120Z`} fill={gown ? "#DCDCE6" : varsity ? "#4A4A58" : "#2A2A38"} />
        {[260, 380, 520, 660, 780].map((x, i) => <path key={x} d={`M${x} ${420 + (i % 2) * 20}Q${x + 26} 540 ${x + (i - 2) * 14} 640`} fill="none" stroke="#8B8B9A" strokeWidth={8} />)}
        <path d={`M168 ${660 + br}Q300 ${742 + br} 540 ${712 + br}Q780 ${742 + br} 914 ${660 + br}L900 ${600 + br}Q700 ${690 + br} 540 ${662 + br}Q380 ${690 + br} 182 ${600 + br}Z`} fill={gown ? "#C6C6D2" : varsity ? "#FFFFFF" : "#3C3C4C"} />
        <g transform={`translate(812 ${650 + br}) rotate(-18)`}><path d="M-70 -46Q-10 -86 62 -52Q92 -4 70 52Q10 84 -58 58Q-92 6 -70 -46Z" fill={T3[0]} /><path d="M-52 -14H22M-56 16H24M-44 42H20" strokeWidth={8} fill="none" /><path d="M62 -52L330 -150V80L70 52Z" fill={gown ? "#FFFFFF" : varsity ? "#FFFFFF" : "#2A2A38"} /></g>
        {scar ? <g transform="translate(395 1010) rotate(24)"><path d="M-130 0Q0 22 130 -4" fill="none" stroke={RED} strokeWidth={17} />{[-104, -62, -20, 22, 64, 106].map((x) => <path key={x} d={`M${x} -26L${x + 4} 30`} stroke={INK} strokeWidth={8} />)}</g> : <>
          {peel > 0 && <path d="M286 930H500V1090H286Z" fill={T3[0]} stroke="none" />}
          <g transform={`translate(286 930) rotate(${peel * 74 + (peel ? Math.sin(t * 5) * 3 : 0)})`}>
            <path d="M0 0H214V160H0Z" fill="#FFFFFF" /><path d="M40 -14V174M174 -14V174" stroke="#B9B9C6" strokeWidth={24} opacity={0.8} />
            <path d="M62 44H152M62 80H152M62 116H152" strokeWidth={5} opacity={0.4} />
            {stain > 0 && <path d="M107 80m-50 0C57 40 92 22 120 34C160 40 168 92 146 114C122 140 62 132 57 80Z" transform={`translate(107 80) scale(${stain}) translate(-107 -80)`} fill={RED} stroke="none" />}
          </g>
        </>}
      </g>
    </S>
  );
};
const Form: React.FC<{ t: number; at: number }> = ({ t, at }) => { const k = ease(t, at, at + 0.9); return (
  <S><rect width={1080} height={1920} fill="#3A3A4A" /><g transform="translate(540 960) rotate(-5)" fontFamily={FX.font} fontWeight={900} stroke="none">
    <rect x={-360} y={-250} width={720} height={560} fill="#FFF" stroke={INK} strokeWidth={12} /><text x={-320} y={-160} fontSize={62} fill={INK}>KIDNEY DONOR</text>
    <path d="M-320 -120H320M-320 210H320" stroke={INK} strokeWidth={7} /><text x={-320} y={-46} fontSize={46} fill="#777">NAME</text>
    <text x={-320} y={52} fontSize={80} fill={RED} opacity={clamp((t - at) * 6)}>ANONYMOUS</text>
    <path d="M-300 180C-250 80 -230 220 -180 150S-110 100 -90 180S-20 120 10 160S90 110 130 170S200 140 240 150" fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round" strokeDasharray={900} strokeDashoffset={900 * (1 - k)} transform="translate(-60 30) scale(0.8)" />
    <g transform={`translate(${-300 + 432 * k} ${166 + Math.sin(k * 30) * 26}) rotate(38)`}><path d="M0 0L-16 -46V-330H16V-46Z" fill="#222" stroke={INK} strokeWidth={8} /><path d="M-110 -190Q-60 -270 40 -240Q120 -210 110 -110Q60 -60 -20 -90Q-90 -100 -110 -190Z" fill="#FFF" stroke={INK} strokeWidth={11} /></g>
  </g></S>); };
// the hospital car park: building, sky, wet ground, and the truck
const CLOUDS = [[150, 330, 1.1], [760, 230, 1.5], [1180, 420, 0.9], [-260, 220, 1.2]];
export const Lot: React.FC<{ t: number; sign?: boolean; children?: React.ReactNode }> = ({ t, sign = true, children }) => <>
  <Plane d={0.3}><rect x={-700} y={-300} width={2500} height={2600} fill="#EDEDF2" />
    {CLOUDS.map(([x, y, z], i) => <path key={i} transform={`translate(${x + t * 9} ${y}) scale(${z})`} d="M0 90Q-70 80 -50 26Q-30 -20 24 -4Q50 -70 122 -46Q180 -40 184 14Q250 10 244 60Q236 96 180 92Z" fill="#FFF" stroke={INK} strokeWidth={6} />)}</Plane>
  <Plane d={0.6}><g stroke={INK} strokeWidth={8}><rect x={-560} y={520} width={2200} height={760} fill="#C4C4CF" />
    {Array.from({ length: 4 }, (_, r) => Array.from({ length: 11 }, (_, c) => <rect key={`${r}${c}`} x={-500 + c * 194} y={570 + r * 168} width={128} height={104} fill={(r * 5 + c * 3) % 4 ? "#6E6E80" : "#F6F6FA"} strokeWidth={6} />))}
    {sign && <rect x={250} y={410} width={580} height={130} fill="#FFF" />}</g>{sign && <text x={540} y={506} textAnchor="middle" fontFamily={FX.font} fontWeight={900} fontSize={88} fill={INK}>HOSPITAL</text>}</Plane>
  <Plane><rect x={-700} y={1240} width={2500} height={1100} fill="#8E8E9C" /><path d="M-700 1240H1800" stroke={INK} strokeWidth={10} />{[-420, -60, 300, 660, 1020, 1380].map((x) => <path key={x} d={`M${x} 1290L${x - 130} 1900`} stroke="#FFF" strokeWidth={16} />)}
    {Array.from({ length: 26 }, (_, i) => <path key={i} d={`M${-600 + rnd(i) * 2300} ${1300 + rnd(i + 40) * 560}h${30 + rnd(i + 9) * 90}`} stroke={INK} strokeWidth={4} opacity={0.4} />)}</Plane>
  {children}
</>;
export const Truck: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s: z = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${z})`} stroke={INK} strokeWidth={13} strokeLinejoin="round">
    <ellipse cx={0} cy={190} rx={560} ry={36} fill={INK} opacity={0.35} stroke="none" />
    <path d="M-520 -70H-90L-20 -220H190L290 -70H500Q530 -60 530 -10V130H-520Z" fill={RED} /><path d="M-520 40H530V130H-520Z" fill="#A00C20" stroke="none" />
    <path d="M10 -196H92V-74H-52ZM116 -196H176L256 -74H116Z" fill="#EAF2FF" /><path d="M20 -90L70 -186M150 -90L176 -150" stroke="#FFF" strokeWidth={12} />
    <path d="M-506 -52H-104M104 -60V120M130 -30H176" fill="none" strokeWidth={8} /><rect x={478} y={-44} width={52} height={44} fill="#FFF6C8" /><rect x={-524} y={-40} width={26} height={62} fill="#FFF" /><rect x={430} y={74} width={120} height={46} fill="#D8D8E0" />
    {[-330, 330].map((q) => <g key={q}><path d={`M${q - 130} 130A130 130 0 0 1 ${q + 130} 130Z`} fill={INK} /><circle cx={q} cy={120} r={96} fill="#2A2A36" /><circle cx={q} cy={120} r={48} fill="#D8D8E0" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${q} 120L${q + 42 * Math.cos(i * 1.257)} ${120 + 42 * Math.sin(i * 1.257)}`} strokeWidth={8} />)}</g>)}
    <path d="M-60 -226Q80 -300 210 -226M80 -260V130" fill="none" stroke="#FFF" strokeWidth={26} /><path d="M80 -264Q0 -350 -30 -286Q-20 -250 80 -264Q160 -350 190 -286Q180 -250 80 -264Z" fill="#FFF" strokeWidth={10} />
  </g>
);

// ---------- the pages ----------
const me = { who: "ME" as const, light: WARD_LIGHT }, hale = { who: "HALE" as const, light: WARD_LIGHT };
const Scar: React.FC<P> = ({ t }) => <>
  <Panel t={t} at={0} x={34} y={330} w={1012} h={760} r={-1} full={f("scar", 0.42)}><Stage cam={drift(t, 0, C(440, 820, 1.35, -2), C(430, lerp(790, 610, easeOut(t, f("scar", 0.38), f("scar", 0.5))), 1.4, 1))}>
    <Ward t={t} patient={<Actor {...me} outfit="gown" inBed t={t} x={BED_X} y={BED_HIP_Y} pose="bed" emo={[[0, "worried"], [f("scar", 0.6), "cry"]]} face={0.2} tears />} /></Stage></Panel>
  <Panel t={t} at={f("scar", 0.42)} x={34} y={1120} w={1012} h={620} r={1.2} from={[1, 0]}><Stage cam={drift(t, 0, C(430, 760, 1.9, 2), C(430, 760, 2.2, 0))}>
    <Ward t={t} patient={<Actor {...hale} inBed t={t} x={BED_X} y={BED_HIP_Y} pose="bed" emo="furious" face={0.3} />} /></Stage></Panel>
  <Panel t={t} at={0} x={660} y={800} w={340} h={250} r={4} color><Belly t={t} scar z={0.72} dy={-60} /></Panel>
  <Tag t={t} at={0} x={70} y={980} text="YOU" bg="#FFF" c={INK} />
</>;
// the TikTok/YouTube opening: he shouts at you first, then the scar
const Hook: React.FC<P> = ({ t }) => { const c = pre("scar"), d = f("scar", 0.3); return <>
  <Panel t={t} at={0} x={34} y={330} w={1012} h={760} r={-1} full={c} over={<S><Focus t={t} x={490} y={860} r={760} /></S>}><Stage cam={drift(t, -1, C(570, 720, 1.35, -3), C(570, lerp(720, 610, easeOut(t, c - 0.04, c + 0.22)), 1.5, 1))}><Lot t={t}><Plane><Actor {...me} t={t} x={810} pose="slump" emo="scared" face={-0.4} /><Actor {...hale} outfit="home" t={t} x={360} pose="pointAt" emo={[[0, "furious"], [e("loser"), "angry"]]} face={0.4} {...say(t, "DAD")} /></Plane></Lot></Stage></Panel>
  <Panel t={t} at={c} x={34} y={1120} w={lerp(1012, 490, easeOut(t, d - 0.04, d + 0.2))} h={620} r={1} from={[-1, 0]}><Stage cam={drift(t, c, C(540, 800, 1.6), C(540, 790, 1.8))}><Lot t={t}><Plane><Actor {...me} t={t} x={540} pose="slump" emo="cry" tears /></Plane></Lot></Stage></Panel>
  <Panel t={t} at={d} x={556} y={1120} w={490} h={620} r={-1} from={[1, 0]} color><Belly t={t} scar z={0.8} dy={-190} /></Panel>
  <Tag t={t} at={c + 0.1} x={60} y={1640} text="YOU" bg="#FFF" c={INK} size={46} /></>; };
export const tall = (t: number, at: number) => lerp(1410, 720, easeOut(t, at - 0.04, at + 0.22));
const Why: React.FC<P> = ({ t, a }) => <>
  <Panel t={t} at={a} x={34} y={330} w={490} h={tall(t, f("why", 0.62))} r={-1.5} from={[-1, 0]} full={f("why", 0.3)}><Stage cam={drift(t, a, C(540, 790, 1.7), C(540, 770, 1.9))}><Corridor t={t}><Actor who="IVY" t={t} x={540} pose="wipeTears" emo="cry" light={DAY} tears /></Corridor></Stage></Panel>
  <Panel t={t} at={f("why", 0.3)} x={556} y={330} w={490} h={tall(t, f("why", 0.62))} r={1} from={[1, 0]} color><FlatlineInsert t={t} from={f("why", 0.45)} /></Panel>
  <Panel t={t} at={f("why", 0.62)} x={34} y={1080} w={1012} h={660} r={0.6}><Stage cam={drift(t, a, C(540, 770, 1.8), C(540, 760, 2.2, 1))}><Corridor t={t}><Actor {...me} t={t} x={540} pose="fists" emo={[[0, "scared"], [f("why", 0.72), "determined"]]} /></Corridor></Stage></Panel>
  <Tag t={t} at={f("why", 0.66)} x={60} y={930} text="YOUR CRUSH" bg="#FFF" c={INK} size={46} /><Tag t={t} at={f("why", 0.4)} x={620} y={960} text="3 DAYS LEFT" bg={RED} size={46} r={3} />
</>;
const Sign: React.FC<P> = ({ t, a }) => <>
  <Panel t={t} at={a} x={34} y={330} w={1012} h={640} r={1} color full={a + 0.35}><Form t={t} at={a + 0.15} /></Panel>
  <Panel t={t} at={a + 0.35} x={34} y={1000} w={1012} h={740} r={-1} from={[-1, 0]}><Stage cam={drift(t, a, C(560, 840, 1.45), C(560, 820, 1.6))}><Corridor t={t}><Actor who="DOCTOR" t={t} x={790} pose="holdPhone" emo="worried" face={-0.3} light={DAY} /><Actor {...me} t={t} x={330} pose="handsClasped" emo="worried" face={0.35} {...say(t, "YOU")} /></Corridor></Stage></Panel>
</>;
const Wake: React.FC<P> = ({ t, a }) => <>
  <Panel t={t} at={a} x={34} y={330} w={1012} h={900} r={-0.8} full={f("wake", 0.45)} over={<S><Focus t={t} x={490} y={760} r={820} /></S>}><Stage cam={drift(t, a, C(420, 830, 1.5, -2), C(430, 800, 1.75, 1))}><Ward t={t} patient={<Actor {...hale} inBed t={t} x={BED_X} y={BED_HIP_Y} pose={[[0, "bed"], [a + 0.1, "cheer"]]} emo={[[0, "shocked"], [a + 0.2, "laugh"]]} face={0.25} {...say(t, "DAD")} />} /></Stage></Panel>
  <Panel t={t} at={f("wake", 0.45)} x={34} y={1260} w={1012} h={480} r={1} from={[1, 0]}><Stage cam={drift(t, a, C(540, 760, 2.1), C(540, 750, 2.4))}><Corridor t={t}><Actor who="IVY" t={t} x={540} pose="handsClasped" emo="love" light={DAY} tears /></Corridor></Stage></Panel>
</>;
const Brett: React.FC<P> = ({ t, a }) => <>
  <Panel t={t} at={a} x={34} y={330} w={1012} h={600} r={1} full={f("brett", 0.42)}><Stage cam={drift(t, a, C(560, 640, 1.6), C(560, 620, 1.85, 1))}><Corridor t={t}><Actor who="BRETT" t={t} x={560} pose="handsOnHips" emo="smug" light={DAY} /></Corridor></Stage></Panel>
  <Panel t={t} at={f("brett", 0.42)} x={34} y={960} w={1012} h={780} r={-1.2} from={[-1, 0]} color><Belly t={t} varsity /></Panel>
  <Tag t={t} at={f("brett", 0.1)} x={620} y={820} text="THE BULLY" bg={RED} />
</>;
const Lie: React.FC<P> = ({ t, a }) => <>
  <Panel t={t} at={a} x={34} y={330} w={1012} h={860} r={-1} full={f("lie", 0.5)}><Stage cam={drift(t, a, C(600, 650, 1.8, 2), C(600, 620, 2.05))}><Ward t={t} behind={<Actor who="BRETT" t={t} x={600} pose="handOnChest" emo="smug" face={-0.2} light={WARD_LIGHT} {...say(t, "BRETT")} />} showBed={false} /></Stage></Panel>
  <Panel t={t} at={f("lie", 0.5)} x={34} y={1220} w={lerp(1012, 490, easeOut(t, f("lie", 0.68) - 0.04, f("lie", 0.68) + 0.2))} h={520} r={1.4} from={[-1, 0]}><Stage cam={drift(t, a, C(540, 760, 2), C(540, 750, 2.2))}><Corridor t={t}><Actor who="IVY" t={t} x={540} pose="handOnChest" emo="love" light={DAY} /></Corridor></Stage></Panel>
  <Panel t={t} at={f("lie", 0.68)} x={556} y={1220} w={490} h={520} r={-1} from={[1, 0]}><Stage cam={drift(t, a, C(430, 740, 2), C(430, 740, 2.2))}><Ward t={t} patient={<Actor {...hale} inBed t={t} x={BED_X} y={BED_HIP_Y} pose="bed" emo="cry" tears face={0.2} />} /></Stage></Panel>
</>;
const FAKE = f("fake", 0.24);
const Fake: React.FC<P> = ({ t, a }) => <>
  <Panel t={t} at={a} x={34} y={330} w={1012} h={1410} tone={0.1} color over={<S><Focus t={t} x={400} y={690} r={520} c={RED} /></S>}><div style={{ position: "absolute", inset: 0, transform: `scale(${1.25 + ease(t, a, a + 2.5) * 0.15})` }}><Belly t={t} varsity peel={easeOut(t, f("fake", 0.4), f("fake", 0.75))} /></div></Panel>
  
  <AbsoluteFill style={{ transform: "translate(230px, -40px) scale(0.45)", transformOrigin: "50% 400px" }}><FX.Slam t={t} at={FAKE} until={1e6} text="FAKE" c={RED} y={400} /></AbsoluteFill>
</>;
const Prize: React.FC<P> = ({ t, a }) => <>
  <Panel t={t} at={a} x={34} y={330} w={1012} h={700} r={-0.8} from={[1, 0]} full={f("truck", 0.34)}><Stage cam={drift(t, a, C(560, 1230, 0.95), C(540, 1200, 1.05))}><Lot t={t} /></Stage></Panel>
  <div style={{ position: "absolute", inset: 0, transform: `translateX(${(1 - easeOut(t, a, a + 0.45)) * 1100}px)` }}><S><Truck x={540} y={lerp(1130, 700, easeOut(t, f("truck", 0.34) - 0.04, f("truck", 0.34) + 0.22))} s={0.84} /></S></div>
  <Panel t={t} at={f("truck", 0.34)} x={34} y={1060} w={1012} h={680} r={1} from={[0, 1]}><Stage cam={drift(t, a, C(570, 720, 1.4), C(570, 690, 1.55))}><Lot t={t}><Plane><Actor who="BRETT" t={t} x={790} pose="thumbToSelf" emo="smug" face={-0.3} light={DAY} /><Actor {...hale} outfit="home" t={t} x={360} pose="reachOut" emo="happy" face={0.4} {...say(t, "DAD")} /></Plane></Lot></Stage></Panel>
  <Tag t={t} at={a + 0.1} x={60} y={610} text="ONE WEEK LATER" bg="#FFF" c={INK} size={50} /><Tag t={t} at={f("truck", 0.55)} x={680} y={930} text="+ $500,000" bg={RED} size={50} r={4} />
</>;
const Fall: React.FC<P> = ({ t, a }) => <>
  <Panel t={t} at={a} x={34} y={330} w={620} h={1410} r={-0.8} from={[-1, 0]} full={f("fall", 0.45)}><Stage cam={drift(t, a, C(540, 1010, 1.15, 3), C(540, 1000, 1.25, -3))}><Lot t={t}><Plane><Actor {...me} t={t} x={540} pose={{ lean: 16, crouch: 50, sh: 14, head: 14, feet: [-120, 96], R: { x: 30, y: 300, h: 100, s: "chest" } }} emo="worried" face={0.2} /></Plane></Lot></Stage></Panel>
  <Panel t={t} at={f("fall", 0.45)} x={684} y={330} w={362} h={1410} r={1} from={[1, 0]}><Stage cam={drift(t, a, C(540, 690, 2.5), C(540, 690, 2.9))}><Lot t={t}><Plane><Actor {...hale} outfit="home" t={t} x={540} pose="stand" emo="angry" /></Plane></Lot></Stage></Panel>
</>;
const LOSER = f("lazy", 0.17);
const Lazy: React.FC<P> = ({ t, a }) => { const c = f("lazy", 0.52), d = f("lazy", 0.76); return <>
  <Panel t={t} at={a} x={34} y={330} w={1012} h={860} r={-1} full={c} over={<S><Focus t={t} x={490} y={760} r={820} /></S>}><Stage cam={drift(t, a, C(470, 830, 1.35, -3), C(480, 800, 1.7, 1))}><Lot t={t}><Plane><Actor {...hale} outfit="home" t={t} x={400} pose="pointAt" emo="furious" face={0.4} {...say(t, "DAD")} /></Plane></Lot></Stage></Panel>
  <Panel t={t} at={c} x={34} y={1220} w={lerp(1012, 400, easeOut(t, d - 0.04, d + 0.2))} h={520} r={1.2} from={[-1, 0]}><Stage cam={drift(t, a, C(540, 590, 1.7), C(540, 580, 1.9))}><Lot t={t}><Plane><Actor who="BRETT" t={t} x={540} pose="crossArms" emo="smug" light={DAY} /></Plane></Lot></Stage></Panel>
  <Panel t={t} at={d} x={464} y={1220} w={582} h={520} r={-1} from={[1, 0]}><Stage cam={drift(t, a, C(540, 800, 1.7), C(540, 780, 2))}><Lot t={t}><Plane><Actor {...me} t={t} x={540} pose="slump" emo="cry" tears /></Plane></Lot></Stage></Panel>
</>; };
export const STAIN = `M${Array.from({ length: 40 }, (_, i) => { const a = i * 0.15708, r = 44 + 8 * Math.sin(a * 3 + 1) + 5 * Math.sin(a * 7) + rnd(i + 3) * 7; return `${(Math.cos(a) * r * 1.1).toFixed(1)} ${(Math.sin(a) * r * 0.9).toFixed(1)}`; }).join("L")}Z`;
// the first red on your own body: the only thing on the page that is not black and white
const Blood: React.FC<P> = ({ t, a }) => <>
  <Panel t={t} at={a} x={34} y={330} w={1012} h={620} r={1} full={a + 0.3}><Stage cam={drift(t, a, C(540, 740, 2.0), C(540, 730, 2.5, 2))}><Lot t={t}><Plane><Actor who="IVY" t={t} x={540} pose="handOnChest" emo="shocked" light={DAY} {...say(t, "IVY")} /></Plane></Lot></Stage></Panel>
  <Panel t={t} at={a + 0.3} x={34} y={980} w={1012} h={760} r={-1} from={[0, 1]} color><Stage cam={drift(t, a, C(550, 1130, 2.0), C(545, 1130, 2.3))}><Lot t={t}><Plane><g style={{ filter: "grayscale(1) contrast(1.5) brightness(1.15)" }}><Actor {...me} t={t} x={560} pose="slump" emo="worried" /></g>
    <g transform={`translate(520 1050) scale(${0.3 + 0.8 * easeOut(t, a + 0.4, a + 2.2)})`}><path d={STAIN} transform="scale(1.16)" fill="#8C0014" /><path d={STAIN} fill={RED} /><path d={STAIN} transform="translate(-6 -4) scale(0.5)" fill="#FF4A5E" opacity={0.6} />
      {[[-14, 60], [22, 34]].map(([x, l], i) => { const q = 40 + l * ease(t, a + 0.7 + i * 0.3, a + 2.7); return <path key={x} d={`M${x - 7} 20L${x - 5} ${q}Q${x} ${q + 14} ${x + 6} ${q}L${x + 8} 20Z`} fill={RED} stroke="#8C0014" strokeWidth={2} />; })}</g></Plane></Lot></Stage></Panel>
</>;
const Vote: React.FC<P> = ({ t, a }) => { const b = f("vote", 0.45); return <>
  <Panel t={t} at={a} x={34} y={330} w={490} h={850} r={-1} from={[-1, 0]} color><Belly t={t} scar z={0.74} dy={190} /></Panel>
  <Panel t={t} at={a + 0.12} x={556} y={330} w={490} h={850} r={1} from={[1, 0]} color><Belly t={t} varsity z={0.74} dy={190} peel={0.55 * easeOut(t, b, b + 0.7) + 0.05 * Math.sin(t * 7)} /></Panel>
  <Panel t={t} at={a + 0.22} x={34} y={1210} w={1012} h={530} r={-0.6}><Stage cam={drift(t, a, C(550, 800, 1.05), C(550, 805, 1.1))}><Lot t={t}><Plane>
    <Actor who="IVY" t={t} x={550} pose="handOnChest" emo="shocked" light={DAY} />
    <Actor {...me} t={t} x={270} pose="fists" emo="determined" face={0.35} /><Actor who="BRETT" t={t} x={840} pose="handsOnHips" emo={[[0, "smug"], [b, "scared"]]} face={-0.35} light={DAY} /></Plane></Lot></Stage></Panel>
  <Tag t={t} at={a + 0.3} x={60} y={1035} text="YOU" bg="#FFF" c={INK} size={46} /><Tag t={t} at={a + 0.36} x={830} y={1035} text="BRETT" bg="#FFF" c={INK} size={46} r={3} />
  <FX.VoteCards t={t} at={s("vote") + 0.1} a={["LIFT YOUR SHIRT", "show the scar"]} b={["RIP IT OFF", "expose Brett"]} />
  <AbsoluteFill style={{ top: -215 }}><FX.FollowPill t={t} at={f("vote", 0.62)} text="Follow for Part 2" /></AbsoluteFill>
</>; };

const LIST: [number, React.FC<P>][] = [[0, YT ? Hook : Scar], ...([["why", Why], ["sign", Sign], ["wake", Wake], ["brett", Brett], ["lie", Lie], ["fake", Fake], ["truck", Prize], ["fall", Fall], ["lazy", Lazy], ["ivy", Blood], ["vote", Vote]] as [string, React.FC<P>][]).map(([id, c]): [number, React.FC<P>] => [pre(id), c])];
export const Film: React.FC = () => {
  const t = useCurrentFrame() / 30; let k = 0; LIST.forEach(([a], i) => { if (t >= a) k = i; });
  const [a, Page] = LIST[k], b = k + 1 < LIST.length ? LIST[k + 1][0] : duration, slam = [FAKE, LOSER, a].reduce((q, x) => (t >= x && t < x + 0.35 ? q + Math.exp(-(t - x) * 12) * (x === a ? 6 : 24) : q), 0);
  return (
    <AbsoluteFill style={{ background: "#FFFFFF" }}>
      <Audio src={staticFile(YT ? "kidney1yt/mix.wav" : "kidney1/mix.wav")} />
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(circle, #D5D5DE 22%, transparent 26%)", backgroundSize: "22px 22px" }} />
      <AbsoluteFill style={{ transform: `translate(${Math.sin(t * 90) * slam}px, ${Math.cos(t * 77) * slam}px) scale(${1 + ease(t, a, b) * 0.025})` }}><Page t={t} a={a} b={b} /></AbsoluteFill>
      {t < f("scar", 0.98) && <AbsoluteFill style={{ transform: "scale(0.72)", transformOrigin: "50% 200px" }}><FX.HookTitle t={t} l1="I GAVE HIM MY KIDNEY" l2="HE HATES ME" until={f("scar", 0.8)} y={300} c="#FF3048" /></AbsoluteFill>}
      {t >= pre("why") && t < pre("sign") && <div style={{ position: "absolute", left: 60, top: 226, fontFamily: FX.font, fontWeight: 900, fontSize: 46, color: "#FFF", background: INK, padding: "8px 22px", transform: "rotate(-2deg)" }}>PART 1</div>}
      <FX.Captions t={t} lines={L} colors={{ NARRATOR: "#FF4B60", YOU: "#FF4B60", IVY: "#FF4B60", DAD: "#FF4B60", BRETT: "#FF4B60" }} />
    </AbsoluteFill>
  );
};
