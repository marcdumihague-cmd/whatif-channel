// own series, "part 8": the new scenes of the long YouTube cut (video/src/owl): the bridges between Parts 1-7, the fake
// date, and the ending (who paid the bail, the vote, the one-name list, grandpa's envelope, the dinner).
// Only ever shown in 16:9 through LongCtx, so the overlays here use screen pixels (1920x1080) via <Scr>.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/own8/timeline.json";
import lips from "../../public/own8/lips.json";
import { ease, pop } from "../ll/kit";
import { Person, pose, walk, extra, font, Layer, Grad, Dust, Bloom, Shafts, GroundShadow, Look, Mood, OWNER, AVA } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell, OV } from "../v2/vertical";
import { TopCounter } from "../v2/shortkit";
import { T, Bedroom, Kitchen } from "../tw/sets";
import { LawOffice } from "../me/sets";
import { Diner } from "../mi/sets";
import { ME, ELLA, DAD, LAWYER, ASSIST as VERA, Porch, Board, Chair } from "../ow/Short";
import { Office, GUARD } from "../o3/Short";
import { Court } from "../g5/Short";

const TL = timeline as Timeline;
const { S, E, F, find, say } = lines(TL, lips);
export const DURATION = TL.duration;
export const GRANDPA: Look = { ...OWNER, skin: "#F0C3A2", hair: "#D8DBE2", beard: "#D8DBE2", top: "#C8503F", under: "#F3E8D0" };
export const WAIT: Look = { ...AVA, top: "#2F8C8A", outfit: "apron", under: "#FFFFFF", hairStyle: "bob", freckles: false };
const INK = "#0B0E1A", RED = "#E5484D", GREEN = "#6BFFA6", GOLD = "#FFE14A";

// ---------- overlays in screen pixels ----------
const Scr: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ position: "absolute", left: -OV.ox / OV.s, top: -OV.oy / OV.s, width: 1920, height: 1080, transform: `scale(${1 / OV.s})`, transformOrigin: "0 0" }}>{children}</div>
);
const Pop: React.FC<{ t: number; at: number; until?: number; x: number; y: number; w: number; rot?: number; bg?: string; bd?: string; children: React.ReactNode }> = ({ t, at, until = 1e9, x, y, w, rot = 0, bg = "#FFFFFF", bd = INK, children }) => t < at || t > until ? null : (
  <div style={{ position: "absolute", left: x, top: y, width: w, boxSizing: "border-box", padding: "20px 28px", borderRadius: 26, background: bg, border: `7px solid ${bd}`, fontFamily: font, fontWeight: 900, color: INK, transform: `rotate(${rot}deg) scale(${0.6 + 0.4 * Math.min(1.08, pop(t, at))})` }}>{children}</div>
);
const Word: React.FC<{ t: number; at: number; until?: number; text: string; c?: string; y?: number; x?: number; size?: number }> = ({ t, at, until = 1e9, text, c = "#FFFFFF", y = 120, x = 960, size = 110 }) => t < at || t > until ? null : (
  <div style={{ position: "absolute", left: x - 900, width: 1800, top: y, textAlign: "center", fontFamily: font, fontWeight: 900, fontSize: size, color: c, WebkitTextStroke: `${size / 7}px ${INK}`, paintOrder: "stroke fill", transform: `scale(${1.4 - 0.4 * Math.min(1, pop(t, at))})` }}>{text}</div>
);
const Tag: React.FC<{ t: number; at: number; until?: number; x: number; y: number; text: string; bg?: string }> = ({ t, at, until = 1e9, x, y, text, bg = GOLD }) => t < at || t > until ? null : (
  <div style={{ position: "absolute", left: x, top: y, padding: "8px 22px", borderRadius: 14, background: bg, border: `5px solid ${INK}`, fontFamily: font, fontWeight: 900, fontSize: 38, color: INK, whiteSpace: "nowrap", transform: `rotate(-2deg) scale(${Math.min(1.05, pop(t, at))})` }}>{text}</div>
);
const Row: React.FC<{ a: string; b: string; c?: string; on?: boolean }> = ({ a, b, c = INK, on = true }) => (
  <div style={{ display: "flex", justifyContent: "space-between", gap: 20, fontSize: 38, marginTop: 12, color: c, opacity: on ? 1 : 0 }}><span>{a}</span><span>{b}</span></div>
);

// ---------- props held in a hand ----------
const ENV = <g transform="rotate(-6)"><rect x={-64} y={-44} width={128} height={86} rx={6} fill="#F2E6C8" stroke={INK} strokeWidth={4} /><path d="M -64 -44 L 0 6 L 64 -44" fill="none" stroke={INK} strokeWidth={4} /><circle cx={0} cy={8} r={15} fill="#C8343F" stroke={INK} strokeWidth={3} /></g>;
export const PAPER = <g transform="rotate(-5)"><rect x={-46} y={-60} width={92} height={118} rx={4} fill="#FBFAF5" stroke={INK} strokeWidth={4} />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-33} y={-44 + i * 18} width={i % 2 ? 50 : 66} height={7} fill={i ? "#8A8FA3" : "#C8343F"} />)}</g>;
export const CELL = (c = "#9FD3F0") => <g transform="rotate(-8)"><rect x={-24} y={-46} width={48} height={86} rx={8} fill="#1B1E2B" /><rect x={-19} y={-40} width={38} height={70} rx={4} fill={c} /></g>;
const LAPTOP = <g transform="translate(-20 -10)"><rect x={-90} y={-100} width={180} height={112} rx={8} fill="#2A2D3C" stroke={INK} strokeWidth={4} /><rect x={-80} y={-90} width={160} height={92} fill="#BFE6F5" /><rect x={-104} y={12} width={208} height={16} rx={6} fill="#3A3F52" /></g>;
export const CASH = <g transform="rotate(-10)">{[0, 1].map((i) => <g key={i} transform={`translate(${i * 12} ${-i * 12})`}><rect x={-46} y={-24} width={92} height={48} rx={4} fill="#8FD19E" stroke={INK} strokeWidth={4} /><circle r={13} fill="#E3F2E6" /></g>)}</g>;
const BAG = <g><rect x={-46} y={-20} width={92} height={84} rx={6} fill="#F2E6C8" stroke={INK} strokeWidth={4} /><path d="M -20 -20 Q 0 -60 20 -20" fill="none" stroke={INK} strokeWidth={6} /><text x={0} y={32} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={22} fill={INK}>STEAK</text></g>;

// ---------- sets ----------
const Lobster: React.FC<{ x: number; y: number; t: number; i: number }> = ({ x, y, t, i }) => (
  <g transform={`translate(${x} ${y})`}><ellipse cx={0} cy={6} rx={92} ry={20} fill="#FFFFFF" stroke="#C9CFE0" strokeWidth={4} />
    <ellipse cx={0} cy={-14} rx={50} ry={20} fill="#E0452F" /><path d="M 46 -14 L 84 -30 L 80 -14 L 84 2 Z" fill="#C8341F" />
    {[-1, 1].map((s) => <g key={s} transform={`rotate(${s * (14 + Math.sin(t * 3 + i) * 5)} -44 -14)`}><path d={`M -40 -14 Q -70 ${-14 + s * 34} -92 ${-14 + s * 26}`} stroke="#E0452F" strokeWidth={11} fill="none" /><ellipse cx={-98} cy={-14 + s * 24} rx={20} ry={13} fill="#E0452F" /></g>)}
    <circle cx={-46} cy={-26} r={5} fill={INK} /></g>
);
const Restaurant: React.FC<{ t: number; children?: React.ReactNode; table?: React.ReactNode }> = ({ t, children, table }) => (
  <>
    <Layer d={0.5} blur={1.6}>
      <Grad id="rsW" x={-200} y={0} w={2320} h={1100} from="#4A1622" to="#6E2230" />
      {[60, 520, 980, 1440, 1900].map((x) => <g key={x}><rect x={x - 130} y={150} width={260} height={430} rx={130} fill="#101A3A" stroke="#D8A84A" strokeWidth={10} />{[0, 1, 2, 3].map((k) => <circle key={k} cx={x - 80 + k * 52} cy={470 - (k % 2) * 40} r={6} fill="#FFD98A" opacity={0.6 + 0.4 * Math.sin(t * 2 + k + x)} />)}</g>)}
    </Layer>
    <Layer d={0.8} blur={0.7}>
      {[260, 1660].map((x, i) => <g key={x}><Person x={x - 90} y={900} s={0.74} look={extra(i * 4 + 6)} mood="shocked" t={t} p={pose("sit", { turn: 0.4 })} seed={50 + i} shadow={false} /><Person x={x + 90} y={900} s={0.74} look={extra(i * 4 + 9)} mood="deadpan" t={t} p={pose("sit", { turn: -0.4 })} flip seed={54 + i} shadow={false} /><rect x={x - 90} y={780} width={180} height={150} rx={10} fill="#F1E7DA" /></g>)}
      {[420, 960, 1500].map((x) => <g key={x} transform={`rotate(${Math.sin(t * 0.8 + x) * 1.2} ${x} 0)`}><rect x={x - 3} y={0} width={6} height={110} fill="#D8A84A" /><path d={`M ${x - 90} 150 Q ${x} 60 ${x + 90} 150 Z`} fill="#D8A84A" />{[-60, 0, 60].map((d) => <circle key={d} cx={x + d} cy={158} r={14} fill="#FFF1C4" />)}<Bloom x={x} y={170} r={230} color="#FFD08A" o={0.35} /></g>)}
    </Layer>
    <Layer>
      <Grad id="rsF" x={-200} y={900} w={2320} h={200} from="#3A1018" to="#22080E" />
      {children}
      <path d="M 560 800 L 1360 800 L 1400 1100 L 520 1100 Z" fill="#FBF7EF" /><ellipse cx={960} cy={800} rx={420} ry={44} fill="#FFFFFF" stroke="#E4DCCB" strokeWidth={4} />
      <g transform="translate(960 790)"><rect x={-9} y={-70} width={18} height={66} rx={4} fill="#FFF6E0" /><path d={`M 0 ${-104 + Math.sin(t * 9) * 4} Q 13 -80 0 -70 Q -13 -80 0 ${-104 + Math.sin(t * 9) * 4}`} fill="#FFB13B" /><Bloom x={0} y={-86} r={170} color="#FFC870" o={0.45} /></g>
      {table}
    </Layer>
    <Layer d={1.25} blur={4}><Dust t={t} n={12} o={0.3} /></Layer>
  </>
);
// the boardroom for the vote: 8 directors behind the table; up(i) = how high director i holds a hand (0..1)
export const VoteRoom: React.FC<{ t: number; up: (i: number) => number; mood?: Mood; screen: [string, string, string]; scr?: [number, number]; children?: React.ReactNode }> = ({ t, up, mood = "deadpan", screen, scr = [960, 1], children }) => (
  <>
    <Layer d={0.5} blur={1.6}>
      <Grad id="vrW" x={-200} y={0} w={2320} h={1000} from="#2A3048" to="#1E2236" />
      <Grad id="vrC" x={-180} y={90} w={820} h={600} from="#8FB4E8" to="#F2DDB8" /><Grad id="vrC2" x={1300} y={90} w={820} h={600} from="#8FB4E8" to="#F2DDB8" />
      {Array.from({ length: 20 }, (_, i) => <rect key={i} x={(i < 10 ? -170 : 1310) + (i % 10) * 80} y={330 + (i % 4) * 50} width={62} height={360 - (i % 4) * 50} fill="#4A5C88" />)}
      <Shafts x={-180} y={90} w={820} h={800} skew={-260} t={t} o={0.18} />
    </Layer>
    <Layer d={0.8} blur={0.4}>
      {/* scr: a close-up in the vertical cut moves the screen behind the person it shows and shrinks it, so its words stay whole */}
      <g transform={`translate(${960 + (scr[0] - 960) * 0.8} 245) scale(${scr[1]}) translate(-960 -245)`}><rect x={680} y={110} width={560} height={270} rx={14} fill={INK} /><rect x={694} y={124} width={532} height={242} rx={8} fill="#14203A" />
      <T x={960} y={215} s={46} w={900} c="#FFFFFF" ls={2}>{screen[0]}</T><T x={960} y={305} s={60} w={900} c={screen[2]} ls={2}>{screen[1]}</T></g>
      {[230, 410, 590, 770, 1150, 1330, 1510, 1690].map((x, i) => { const u = up(i); return <Person key={x} x={x} y={880} s={0.8} look={extra(i * 3 + 2)} mood={mood} t={t + i * 0.4} p={pose("sit", { aR: 14 + 152 * u, eR: -40 + 46 * u })} seed={40 + i} shadow={false} />; })}
      <rect x={-200} y={780} width={2320} height={36} rx={10} fill="#5E4630" /><rect x={-200} y={816} width={2320} height={120} fill="#3A2818" />
    </Layer>
    <Layer>
      <Grad id="vrF" x={-200} y={950} w={2320} h={160} from="#3A3F56" to="#262A3C" />
      {children}
    </Layer>
    <Layer d={1.25} blur={4}><Dust t={t} n={10} o={0.25} /></Layer>
  </>
);
export const PoliceCar: React.FC<{ x: number; t: number }> = ({ x, t }) => (
  <g transform={`translate(${x} 975)`}><GroundShadow x={0} y={6} rx={330} />
    <path d="M -310 -20 L -310 -110 Q -300 -140 -230 -146 L -150 -236 Q -140 -250 -110 -250 L 110 -250 Q 140 -250 160 -232 L 230 -146 Q 310 -136 316 -90 L 316 -20 Z" fill="#F4F6FA" stroke={INK} strokeWidth={6} />
    <rect x={-310} y={-112} width={626} height={42} fill="#20264A" /><T x={0} y={-80} s={34} w={900} c="#FFFFFF" ls={8}>POLICE</T>
    <path d="M -130 -146 L -100 -226 L -12 -226 L -12 -146 Z M 12 -146 L 12 -226 L 104 -226 L 176 -146 Z" fill="#8FB4D8" stroke={INK} strokeWidth={5} />
    {[-190, 190].map((w) => <g key={w}><circle cx={w} cy={-16} r={52} fill="#1B1E2B" /><circle cx={w} cy={-16} r={24} fill="#C9CFE0" /></g>)}
    <rect x={-60} y={-274} width={56} height={26} rx={8} fill={Math.sin(t * 9) > 0 ? "#FF4B4B" : "#7A1F28"} /><rect x={4} y={-274} width={56} height={26} rx={8} fill={Math.sin(t * 9) > 0 ? "#1F3A7A" : "#4B8BFF"} />
    <Bloom x={Math.sin(t * 9) > 0 ? -34 : 34} y={-262} r={210} color={Math.sin(t * 9) > 0 ? "#FF4B4B" : "#4B8BFF"} o={0.4} /></g>
);
export const Outside: React.FC<{ t: number; children?: React.ReactNode }> = ({ t, children }) => (
  <>
    <Layer d={0.4} blur={2}><Grad id="osS" x={-200} y={0} w={2320} h={900} from="#6F9BE0" to="#FFE0B0" />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-180 + i * 200} y={300 + (i % 3) * 80} width={150} height={640} fill="#8FA6CC" />)}</Layer>
    <Layer d={0.8} blur={0.6}>
      <rect x={260} y={40} width={900} height={860} fill="#5A7CB0" /><rect x={260} y={150} width={900} height={90} fill="#20264A" /><T x={710} y={214} s={58} w={900} c="#FFFFFF" ls={8}>VANCE MOTORS</T>
      {Array.from({ length: 18 }, (_, i) => <rect key={i} x={286 + (i % 6) * 146} y={270 + Math.floor(i / 6) * 150} width={124} height={126} fill={["#BFE0F6", "#A9CDEA", "#D6ECF8"][i % 3]} />)}
      <rect x={600} y={700} width={220} height={210} fill="#2A3048" /><rect x={704} y={700} width={10} height={210} fill="#8FA6CC" />
    </Layer>
    <Layer><Grad id="osF" x={-200} y={880} w={2320} h={220} from="#A9ADBA" to="#787E8E" />{children}</Layer>
    <Layer d={1.25} blur={4}><Dust t={t} n={8} o={0.25} /></Layer>
  </>
);
const Pancake: React.FC<{ t: number }> = ({ t }) => { const k = (t * 0.75) % 1, h = Math.sin(k * Math.PI) * 190; return <g transform={`translate(1000 ${716 - h}) rotate(${k * 360})`}><ellipse rx={46} ry={13} fill="#E0A858" stroke="#A8702E" strokeWidth={4} /></g>; };
const Sunday: React.FC<{ t: number; talk?: boolean }> = ({ t, talk }) => (
  <Kitchen t={t}>
    <Person x={820} y={985} s={0.78} look={{ ...ME, top: "#E9A23B" }} mood="laugh" t={t} p={pose("cheer", { turn: 0.4 })} seed={1} />
    <Person x={1150} y={985} look={GRANDPA} mood="happy" t={t} p={pose("hold", { turn: -0.4, aR: 40 + Math.sin(t * 4.7) * 10, eR: 30 })} flip seed={9} {...(talk ? say(t, "GRANDPA") : {})} hold={<g><rect x={-6} y={-8} width={70} height={12} rx={5} fill="#2A2D3C" /><path d="M -96 -14 L -6 -14 L -14 10 L -88 10 Z" fill="#3A3F52" stroke={INK} strokeWidth={4} /></g>} />
    <Pancake t={t} />
  </Kitchen>
);
const Shot: React.FC<{ t: number; t1: number; segs: Parameters<typeof cuts>[1]; tint?: string; shake?: number; over?: React.ReactNode; children: React.ReactNode }> = ({ t, t1, segs, tint, shake, over, children }) => (
  <AbsoluteFill><VFrame t={t} cam={cuts(t, segs, t1)} tint={tint} tintO={0.25} shake={shake}>{children}</VFrame><Scr>{over}</Scr></AbsoluteFill>
);
const A = (s: string) => S(find(s)) - 0.1; // a cut lands just before its line
const at = (s: string, k = 0) => F(find(s), k);

// ---------- Part 1 bridges ----------
const Env: React.FC<ShotProps> = ({ t, t0, t1 }) => t < A("And 1 sealed") ? (
  <Shot t={t} t1={A("And 1 sealed")} segs={[[t0, C(980, 600, 1.45), C(985, 585, 1.65)]]} tint="#FFB86B" over={<Tag t={t} at={t0 + 0.3} x={90} y={90} text="EVERY SUNDAY" />}><Sunday t={t} /></Shot>
) : (
  <Shot t={t} t1={t1} segs={[[A("And 1 sealed"), C(960, 560, 1.7), C(965, 548, 1.85)]]} over={
    <Pop t={t} at={at("And 1 sealed", 0.35)} x={60} y={330} w={500} rot={-3} bg="#F2E6C8"><div style={{ fontSize: 30, color: "#C8343F", letterSpacing: 3 }}>SEALED BY GRANDPA</div><div style={{ fontSize: 50, lineHeight: 1.12, marginTop: 8 }}>Open this when you want to fire everyone.</div></Pop>}>
    <LawOffice t={t}><Person x={1140} y={985} look={LAWYER} mood="neutral" t={t} p={pose("reach", { turn: -0.4 })} flip seed={12} hold={ENV} /><Person x={860} y={985} look={ME} mood="worried" t={t} p={pose("think", { turn: 0.4 })} seed={1} /></LawOffice>
  </Shot>
);
const VeraIn: React.FC<ShotProps> = ({ t, t0, t1 }) => {
  const k = ease(t, S(find("This is Vera")) - 0.1, S(find("This is Vera")) + 1.3);
  return (
    <Shot t={t} t1={t1} segs={[[t0, C(1040, 580, 1.5), C(1060, 560, 1.75)], [A("Sign the layoff"), C(960, 540, 1.9), C(965, 530, 2.05)]]} over={<>
      <Tag t={t} at={at("This is Vera", 0.35)} until={A("Sign the layoff")} x={200} y={640} text="VERA · 20 YEARS AT THE COMPANY" bg="#C9CFE0" />
      <Pop t={t} at={at("Sign the layoff", 0.25)} x={70} y={330} w={440} rot={-3} bg="#FBFAF5"><div style={{ fontSize: 34, color: "#6B7390" }}>LAYOFF LIST</div><div style={{ fontSize: 104, lineHeight: 1, color: RED }}>300</div><div style={{ fontSize: 40 }}>PEOPLE · TODAY</div></Pop></>}>
      <Board t={t}><Person x={840} y={985} look={ME} mood={t > A("Sign the layoff") ? "worried" : "nervous"} t={t} p={pose("stand", { turn: 0.4 })} seed={1} />
        <Person x={1360 - 260 * k} y={985} look={VERA} mood={t > A("Sign the layoff") ? "smug" : "happy"} t={t} p={k < 1 ? pose(walk(t), { turn: -0.4 }) : pose(t > A("Sign the layoff") ? "reach" : "hold", { turn: -0.4 })} flip {...say(t, "VERA")} seed={8} hold={PAPER} /></Board>
    </Shot>
  );
};
const Save: React.FC<ShotProps> = ({ t, t0, t1 }) => {
  const turn = t > at("Then you turn", 0.55), no = A("Nobody gets");
  return (
    <Shot t={t} t1={t1} segs={[[t0, C(850, 640, 1.9), C(850, 620, 2.1)], [A("Sir? The list"), C(1080, 510, 2.1), C(1080, 500, 2.25)], [no, C(850, 620, 2.0), C(850, 610, 2.2)], [A("Then you turn"), C(960, 600, 1.5), C(930, 580, 1.8)]]} over={<>
      <Word t={t} at={at("One signature", 0.6)} until={A("Sir? The list")} text="PEN DOWN." c={GREEN} y={110} />
      <Word t={t} at={no + 0.4} until={A("Then you turn")} text="0 FIRED" c={GREEN} y={60} /></>}>
      <Board t={t} screen={t > no + 0.4 && t < A("Then you turn") ? " " : "LAYOFFS · 300"}>
        {turn ? <Chair x={850} /> : null}
        <Person x={850} y={985} look={ME} mood={turn ? "smug" : t > no ? "determined" : "worried"} t={t} p={pose("sit", turn ? { turn: 0.4 } : { aR: 40, eR: t > at("One signature", 0.55) ? 10 : -30 })} {...say(t, "YOU")} seed={1} hold={t < at("One signature", 0.6) ? <rect x={-4} y={-46} width={8} height={56} rx={4} fill={RED} stroke={INK} strokeWidth={2} /> : undefined} />
        {!turn && t > A("Then you turn") ? <Chair x={850} /> : null}
        <Person x={1090} y={985} look={VERA} mood={t > no ? "shocked" : "deadpan"} t={t} p={pose("hold", { turn: -0.4 })} flip {...say(t, "VERA")} seed={8} hold={PAPER} />
        {t > A("Then you turn") && <Person x={1330} y={985} look={DAD} mood={turn ? "shocked" : "cry"} t={t} p={pose("holdBoth", { turn: -0.4 })} flip seed={5} sweat />}
      </Board>
    </Shot>
  );
};
// ---------- after Part 2: the deal between you and Ella ----------
const Sold: React.FC<ShotProps> = ({ t, t0, t1 }) => (
  <Shot t={t} t1={t1} segs={[[t0, C(860, 520, 2.1), C(860, 505, 2.3)], [A("Then he'll say"), C(1080, 520, 2.0), C(1070, 505, 2.25)]]} over={<>
    <Tag t={t} at={at("Then he'll say", 0.55)} x={210} y={620} text="● REC" bg="#FF8A8A" /></>}>
    <Porch t={t} day><Person x={850} y={985} look={ME} mood={t < A("Then he'll say") ? "determined" : "worried"} t={t} p={pose("shrug", { turn: 0.4 })} {...say(t, "YOU")} seed={1} />
      <Person x={1080} y={985} look={ELLA} mood={t < A("Then he'll say") ? "cry" : "determined"} t={t} p={pose(t > at("Then he'll say", 0.5) ? "holdUp" : "holdBoth", { turn: -0.4 })} flip {...say(t, "ELLA")} seed={3} tear={t < A("Then he'll say")} hold={t > at("Then he'll say", 0.5) ? CELL("#FF6B6B") : undefined} /></Porch>
  </Shot>
);
// ---------- the fake date ----------
const DateShot: React.FC<ShotProps> = ({ t, t0, t1 }) => {
  const dadIn = ease(t, at("Her dad drives", 0.62), at("Her dad drives", 0.95)), lob = A("3 lobsters!");
  return (
    <Shot t={t} t1={t1} segs={[[t0, C(960, 620, 1.45), C(960, 605, 1.65)], [A("Her dad drives"), C(960, 610, 1.3), C(960, 600, 1.4)], [lob, C(960, 560, 1.9), C(960, 550, 2.1)], [A("I am so, so"), C(1160, 560, 2.2), C(1150, 550, 2.35)], [A("It's fine."), C(760, 560, 2.2), C(770, 550, 2.35)]]} over={<>
      <Word t={t} at={lob + 0.35} until={A("I am so, so")} text="3 LOBSTERS!" c="#FF8A6B" y={90} /></>}>
      <Restaurant t={t} table={t > lob + 0.2 ? <>{[720, 960, 1200].map((x, i) => <Lobster key={x} x={x} y={836 - (1 - ease(t, lob + 0.2 + i * 0.12, lob + 0.5 + i * 0.12)) * 300} t={t} i={i} />)}</> : undefined}>
        <Person x={740} y={985} look={ME} mood={t > A("It's fine.") ? "love" : dadIn > 0.5 ? "deadpan" : "nervous"} t={t} p={pose("sit", { turn: 0.4 })} {...say(t, "YOU")} seed={1} />
        <Person x={1180} y={985} look={ELLA} mood={t > A("It's fine.") ? "laugh" : dadIn > 0.5 ? "sad" : "happy"} t={t} p={pose("sit", t > A("I am so, so") && t < A("It's fine.") ? "facepalm" : {}, { turn: -0.4 })} flip {...say(t, "ELLA")} seed={3} />
        {dadIn > 0 && <Person x={960} y={985 + (1 - dadIn) * 420} look={DAD} mood={t > lob ? "laugh" : "smug"} t={t} p={pose("sit", t > lob && t < A("I am so, so") ? { aL: 140, eL: 20, aR: 140, eR: 20 } : {})} {...say(t, "DAD")} seed={5} />}
      </Restaurant>
    </Shot>
  );
};
const Bill: React.FC<ShotProps> = ({ t, t0, t1 }) => (
  <Shot t={t} t1={t1} segs={[[t0, C(820, 580, 1.8), C(830, 565, 2.0)], [A("Look at that"), C(980, 550, 2.0), C(980, 540, 2.2)]]} over={<>
    <Pop t={t} at={t0 + 0.45} until={A("Look at that")} x={70} y={300} w={460} rot={-4} bg="#FFFDF2"><div style={{ fontSize: 32, color: "#8A6A4C", letterSpacing: 3 }}>CHEZ LUXE</div><Row a="3 LOBSTER" b="$870" /><Row a="1 STEAK" b="$270" /><div style={{ fontSize: 76, marginTop: 10, color: RED }}>$1,140</div>{t > at("The bill is", 0.75) && <div style={{ fontSize: 60, color: "#1FA463", transform: "rotate(-6deg)" }}>PAID</div>}</Pop></>}>
    <Restaurant t={t} table={<>{[720, 960, 1200].map((x, i) => <Lobster key={x} x={x} y={836} t={t} i={i} />)}</>}>
      <Person x={740} y={985} look={ME} mood="smug" t={t} p={pose("sit", { turn: 0.4, aR: 96, eR: 24 })} seed={1} hold={<g transform="rotate(12)"><rect x={-36} y={-46} width={72} height={46} rx={6} fill="#1B1E2B" stroke={INK} strokeWidth={3} /><rect x={-26} y={-36} width={18} height={12} fill={GOLD} /></g>} />
      <Person x={1180} y={985} look={ELLA} mood={t > A("Look at that") ? "angry" : "shocked"} t={t} p={pose("sit", { turn: -0.4 })} flip seed={3} />
      <Person x={960} y={985} look={DAD} mood="smug" t={t} p={pose("sit", { aR: 60, eR: -110, turn: -0.3 })} {...say(t, "DAD")} seed={5} hold={t > A("Look at that") ? BAG : undefined} />
    </Restaurant>
  </Shot>
);
const Walk: React.FC<ShotProps> = ({ t, t0, t1 }) => {
  const p2 = A("And on the porch"), shake = t > A("2.4 billion") && t < p2 ? Math.sin(t * 34) * 5 : 0;
  return (
    <Shot t={t} t1={t1} segs={[[t0, C(900, 560, 1.75), C(900, 545, 1.95)], [A("All of it."), C(780, 520, 2.25), C(780, 510, 2.4)], [A("2.4 billion"), C(830, 600, 1.9), C(830, 640, 2.2)], [p2, C(960, 580, 1.45), C(960, 570, 1.6)]]} tint="#5B7BE0" over={<>
      <Tag t={t} at={p2 + 0.8} x={260} y={640} text="● HER PHONE IS RECORDING" bg="#FF8A8A" /></>}>
      <Porch t={t}>
        <Person x={770 + shake * 0.3} y={985} look={ME} mood={t > A("All of it.") ? "love" : "nervous"} t={t} p={pose("stand", { turn: 0.4, aR: 22 + shake, eR: 24 + shake, aL: 14 - shake })} {...say(t, "YOU")} seed={1} />
        <Person x={t > p2 ? 930 : 980} y={985} look={ELLA} mood={t > p2 ? "worried" : t > A("All of it.") ? "love" : "sad"} t={t} p={pose(t > p2 ? { aR: -34, eR: -30 } : "stand", { turn: t > p2 ? 0.4 : -0.4 })} flip={t <= p2} {...say(t, "ELLA")} seed={3} hold={t > p2 ? CELL("#FF6B6B") : undefined} />
        {t > p2 && <Person x={1190} y={985} look={DAD} mood="angry" t={t} p={pose("crossArms", { turn: -0.4, lean: -4 })} flip talk seed={5} />}
      </Porch>
    </Shot>
  );
};
// ---------- before the TV show ----------
const Booked: React.FC<ShotProps> = ({ t, t0, t1 }) => (
  <Shot t={t} t1={t1} segs={[[t0, C(1080, 530, 1.95), C(1080, 515, 2.15)], [at("Go on the show", 0.62), C(960, 590, 1.5), C(960, 580, 1.6)]]} over={
    <Pop t={t} at={at("Go on the show", 0.62)} x={130} y={290} w={520} rot={-3} bg="#20264A"><div style={{ fontSize: 34, color: "#5BC8F0" }}>BOOKED BY VERA</div><div style={{ fontSize: 62, color: "#FFFFFF", lineHeight: 1.05 }}>LIVE TV · 8 PM</div><div style={{ fontSize: 34, color: GOLD, marginTop: 8 }}>YOU vs. HER DAD</div></Pop>}>
    <Office t={t}><Person x={820} y={985} look={ME} mood="worried" t={t} p={pose("think", { turn: 0.4 })} seed={1} /><Person x={1090} y={985} look={VERA} mood="happy" t={t} p={pose("holdUp", { turn: -0.4 })} flip {...say(t, "VERA")} seed={8} hold={CELL()} /></Office>
  </Shot>
);
// ---------- after the uncle: the internet, and Vera's advice ----------
const Storm: React.FC<ShotProps> = ({ t, t0, t1 }) => {
  const k = ease(t, at("By midnight", 0.4), at("By midnight", 0.95));
  return (
    <Shot t={t} t1={t1} segs={[[t0, C(1000, 560, 1.7), C(1000, 545, 1.95)]]} tint="#3A5FC8" over={<>
      {["FRAUD!!", "team kid 💙", "THIEF", "he's 16?!", "give it back", "leave him alone"].map((s, i) => <Tag key={s} t={t} at={t0 + 0.15 + i * 0.28} x={i % 2 ? 1330 + (i * 37) % 120 : 110 + (i * 53) % 130} y={150 + i * 96} text={s} bg={i % 2 ? "#9FD3F0" : "#FF8A8A"} />)}
      <Pop t={t} at={at("By midnight", 0.38)} x={560} y={80} w={800} bg="#14203A"><div style={{ display: "flex", justifyContent: "space-between", color: "#FFFFFF", fontSize: 38 }}><span>VANCE MOTORS</span><span style={{ color: RED }}>{`-$${Math.round(300 * k)} MILLION`}</span></div>
        <svg width={730} height={150}><path d="M 0 20 L 90 34 L 180 22 L 270 60 L 360 52 L 450 96 L 540 88 L 630 128 L 720 142" fill="none" stroke={RED} strokeWidth={10} strokeDasharray={900} strokeDashoffset={900 * (1 - k)} /></svg></Pop></>}>
      <Bedroom t={t} clock="12:00" day="SAT" night><Person x={1000} y={985} look={ME} mood="shocked" t={t} p={pose("phone", { turn: 0.2 })} seed={1} hold={CELL("#FF6B6B")} /></Bedroom>
    </Shot>
  );
};
const Settle: React.FC<ShotProps> = ({ t, t0, t1 }) => (
  <Shot t={t} t1={t1} segs={[[t0, C(1080, 530, 1.95), C(1080, 515, 2.15)], [A("No. He gets"), C(830, 520, 2.1), C(830, 505, 2.4)]]} over={<Word t={t} at={at("No. He gets", 0.45)} text="DNA TEST" c={GREEN} y={70} size={130} />}>
    <Board t={t} screen={t > A("No. He gets") ? " " : "VANCE MOTORS"}><Person x={820} y={985} look={ME} mood={t > A("No. He gets") ? "determined" : "worried"} t={t} p={pose(t > A("No. He gets") ? "point" : "stand", { turn: 0.4 })} {...say(t, "YOU")} seed={1} />
      <Person x={1090} y={985} look={VERA} mood={t > A("No. He gets") ? "nervous" : "happy"} t={t} p={pose("reach", { turn: -0.4 })} flip {...say(t, "VERA")} seed={8} hold={PAPER} /></Board>
  </Shot>
);
const Wait: React.FC<ShotProps> = ({ t, t0, t1 }) => (
  <Shot t={t} t1={t1} segs={[[t0, C(1010, 540, 1.9), C(1030, 520, 2.2)]]}>
    <Court t={t} shown={0} bench={null}><Person x={850} y={985} look={ME} mood="worried" t={t} p={pose("hold", { turn: 0.4 })} seed={1} hold={CASH} /><Person x={1080} y={985} look={ELLA} mood="determined" t={t} p={pose("reach", { turn: -0.4 })} flip {...say(t, "ELLA")} seed={3} /></Court>
  </Shot>
);
// ---------- the traitor ----------
const Face: React.FC<{ look: Look; name: string; on: boolean; red?: boolean; t: number; bank?: boolean }> = ({ look, name, on, red, t, bank }) => (
  <div style={{ width: 400, height: 470, borderRadius: 30, border: `8px solid ${red ? RED : INK}`, background: red ? "#5A1420" : "#2A3A6A", overflow: "hidden", position: "relative", transform: `scale(${on ? 1 : 0})`, fontFamily: font, fontWeight: 900 }}>
    <svg viewBox="0 0 400 470" width={400} height={470}>{bank ? <g transform="translate(200 210)"><path d="M -130 -40 L 0 -120 L 130 -40 Z" fill="#E8C060" stroke={INK} strokeWidth={6} />{[-90, -30, 30, 90].map((x) => <rect key={x} x={x - 16} y={-36} width={32} height={130} fill="#F7F3EA" stroke={INK} strokeWidth={5} />)}<rect x={-140} y={94} width={280} height={30} fill="#E8C060" stroke={INK} strokeWidth={5} /></g>
      : <Person x={200} y={780} s={1.25} look={look} mood={red ? "smug" : "worried"} t={t} p={pose("stand")} seed={8} shadow={false} />}</svg>
    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: red ? RED : "#FFFFFF", color: red ? "#FFFFFF" : INK, textAlign: "center", fontSize: 54, padding: "8px 0" }}>{name}</div>
  </div>
);
const Three: React.FC<ShotProps> = ({ t, t0, t1 }) => (
  <Shot t={t} t1={t1} segs={[[t0, C(1000, 560, 1.6), C(1000, 550, 1.8)]]} tint="#3A5FC8" over={
    <div style={{ position: "absolute", left: 300, top: 200, display: "flex", gap: 60 }}>
      <Face look={ME} name="YOU" on={t > at("Only 3 people", 0.5)} t={t} /><Face look={ME} name="THE BANK" bank on={t > at("Only 3 people", 0.64)} t={t} /><Face look={VERA} name="VERA" red={t > at("Only 3 people", 0.9)} on={t > at("Only 3 people", 0.8)} t={t} /></div>}>
    <Bedroom t={t} clock="11:49" day="WED" night><Person x={1000} y={985} look={ME} mood="shocked" t={t} p={pose("think")} seed={1} /></Bedroom>
  </Shot>
);
const Books: React.FC<ShotProps> = ({ t, t0, t1 }) => {
  const a = A("You open the company"), b = A("50,000 dollars. From"), c = A("And the TV show?"), d = A("Also us.");
  const hour = Math.min(3, Math.max(0, Math.floor((t - a - 0.4) / 0.75)));
  return (
    <Shot t={t} t1={t1} segs={[[t0, C(1110, 540, 2.0), C(1100, 520, 2.3)], [a, C(1010, 590, 1.4), C(1010, 580, 1.55)], [b, C(900, 560, 1.8), C(900, 545, 2.0)], [c, C(1110, 540, 2.0), C(1110, 530, 2.1)], [d, C(900, 560, 1.9), C(900, 550, 2.05)]]} tint="#3A5FC8" over={<>
      <Word t={t} at={at("Wait. We were", 0.72)} until={a} text="WHERE FROM?" c={GOLD} y={110} />
      <Tag t={t} at={a + 0.4} until={b} x={110} y={110} text={["12 AM", "2 AM", "4 AM", "5 AM"][hour]} />
      <Pop t={t} at={b + 0.2} x={70} y={40} w={600} rot={-2} bg="#FBFAF5"><div style={{ fontSize: 34, color: "#6B7390" }}>COMPANY BOOKS · MONEY OUT</div>
        <Row a="FAKE HEIR" b="$50,000" c={RED} /><Row a="TV SHOW" b="$400,000" c={RED} on={t > d + 0.1} /><Row a="HIS BAIL" b="$1,000,000" c={RED} on={t > d + 0.7} /></Pop></>}>
      <Bedroom t={t} clock={t < a ? "11:52" : t < b ? ["12:07", "2:15", "4:02", "5:20"][hour] : "5:41"} day={t < a ? "WED" : "THU"} night><Person x={880} y={985} look={ME} mood={t > b ? "angry" : t > a ? "sleepy" : "worried"} t={t} p={pose("hold", { turn: 0.4 })} {...say(t, "YOU")} seed={1} hold={LAPTOP} /><Person x={1110} y={985} look={ELLA} mood={t > b ? "shocked" : "worried"} t={t} p={pose(t < a ? "think" : "hold", { turn: -0.4 })} flip {...say(t, "ELLA")} seed={3} hold={t > a ? PAPER : undefined} /></Bedroom>
    </Shot>
  );
};
const Sign: React.FC<ShotProps> = ({ t, t0, t1 }) => {
  const s = A("And every page"), v = A("The woman who");
  return t < v ? (
    <Shot t={t} t1={v} segs={[[t0, C(960, 580, 1.4), C(960, 560, 1.6)], [s, C(880, 520, 2.1), C(880, 510, 2.35)]]} tint="#3A5FC8" over={<>
      <Pop t={t} at={s + 0.5} x={70} y={330} w={600} rot={-3} bg="#FBFAF5"><div style={{ fontSize: 34, color: "#6B7390" }}>APPROVED BY</div><svg width={530} height={170}><svg width={530 * ease(t, s + 0.7, s + 1.7)} height={170}><text x={20} y={118} fontFamily="'Brush Script MT', 'Comic Sans MS', cursive" fontStyle="italic" fontSize={112} fill="#1F2F8A">V. Stone</text></svg><path d="M 20 146 L 500 146" stroke={INK} strokeWidth={5} /></svg></Pop></>}>
      <Bedroom t={t} clock="5:43" day="THU" night><Person x={880} y={985} look={ME} mood="determined" t={t} p={pose("hold", { turn: 0.4 })} {...say(t, "YOU")} seed={1} hold={LAPTOP} /><Person x={1110} y={985} look={ELLA} mood="shocked" t={t} p={pose("holdBoth", { turn: -0.4 })} flip seed={3} /></Bedroom>
    </Shot>
  ) : (
    <Shot t={t} t1={t1} segs={[[v, C(960, 560, 1.7), C(1010, 510, 2.2)]]} tint="#C8343F" over={<Pop t={t} at={v + 0.7} x={60} y={330} w={490} rot={-3} bg="#FBFAF5"><div style={{ fontSize: 34, color: "#6B7390" }}>LAYOFF LIST</div><div style={{ fontSize: 52, background: GOLD, color: RED, marginTop: 8, padding: "0 8px" }}>1. RICK DAWSON</div><div style={{ fontSize: 44, marginTop: 8 }}>2. M. ALVAREZ</div></Pop>}>
      <Board t={t}><Person x={840} y={985} look={ME} mood="shocked" t={t} p={pose("stand", { turn: 0.4 })} seed={1} /><Person x={1090} y={985} look={VERA} mood="smug" t={t} p={pose("reach", { turn: -0.4 })} flip seed={8} hold={PAPER} /></Board>
    </Shot>
  );
};
// ---------- the vote ----------
const HANDS = (t: number) => (i: number) => { const u = at("All in favor", 0.75), d = S(find("One by one")); return ease(t, u + i * 0.16, u + 0.35 + i * 0.16) * (1 - ease(t, d + 0.2 + i * 0.24, d + 0.6 + i * 0.24)); };
const count = (t: number) => Array.from({ length: 8 }, (_, i) => HANDS(t)(i)).filter((u) => u > 0.5).length;
const YES = (t: number): [string, string, string] => ["REMOVE THE OWNER", `${count(t)} OF 8 YES`, count(t) ? "#FF6B6B" : GREEN];
const VoteShot: React.FC<ShotProps> = ({ t, t0, t1 }) => {
  const k = ease(t, t0 + 0.1, at("8 a.m.", 0.6)), a = A("All in favor");
  return (
    <Shot t={t} t1={t1} segs={[[t0, C(900, 600, 1.4), C(920, 590, 1.5)], [a, C(1100, 510, 2.0), C(1100, 500, 2.2)], [A("Every single"), C(960, 560, 1.15), C(960, 550, 1.28)]]} over={<>
      <Tag t={t} at={t0 + 0.3} until={a} x={90} y={90} text="8:00 AM" /></>}>
      <VoteRoom t={t} up={HANDS(t)} screen={YES(t)}>
        <Person x={420 + 400 * k} y={985} look={ME} mood="shocked" t={t} p={k < 1 ? pose(walk(t, 1.5), { turn: 0.4 }) : pose("holdBoth", { turn: 0.4 })} seed={1} sweat />
        <Person x={1100} y={985} look={VERA} mood="smug" t={t} p={pose(t > a ? { aR: 160, eR: 8, aL: 42, eL: -83 } : "hips", { turn: -0.4 })} flip {...say(t, "VERA")} seed={8} />
      </VoteRoom>
    </Shot>
  );
};
const Proof: React.FC<ShotProps> = ({ t, t0, t1 }) => {
  const b = A("Screenshots."), c = A("The real books?");
  return (
    <Shot t={t} t1={t1} segs={[[t0, C(830, 520, 2.0), C(840, 505, 2.2)], [b, C(1100, 510, 2.05), C(1100, 500, 2.3)], [c, C(960, 570, 1.35), C(960, 540, 1.55)]]} over={<>
      <Pop t={t} at={c + 0.5} x={530} y={16} w={860} bg="#14203A" bd={RED}><div style={{ fontSize: 34, color: "#9FD3F0" }}>COMPANY BOOKS</div><div style={{ fontSize: 66, color: RED }}>0 RECORDS FOUND</div><div style={{ fontSize: 32, color: "#FFFFFF" }}>deleted 6:00 AM</div><div style={{ height: 80 }} /></Pop></>}>
      <VoteRoom t={t} up={HANDS(t)} screen={YES(t)}>
        <Person x={820} y={985} look={ME} mood={t > c ? "shocked" : "angry"} t={t} p={pose(t > c ? "slump" : "holdUp", { turn: 0.4 })} {...say(t, "YOU")} seed={1} hold={t > c ? undefined : CELL("#FFFFFF")} />
        <Person x={1100} y={985} look={VERA} mood="smug" t={t} p={pose(t > c ? { aR: 40, eR: 40 } : "shrug", { turn: -0.4 })} flip {...say(t, "VERA")} seed={8} hold={t > c ? PAPER : undefined} />
      </VoteRoom>
    </Shot>
  );
};
const DoorShot: React.FC<ShotProps> = ({ t, t0, t1 }) => {
  const k = ease(t, at("Then the door", 0.2), at("Then the door", 0.75)), v = A("Security! That"), d = A("I am. And");
  return (
    <Shot t={t} t1={t1} segs={[[t0, C(1240, 590, 1.45), C(1220, 580, 1.6)], [v, C(1060, 510, 2.1), C(1060, 500, 2.25)], [d, C(1340, 520, 2.0), C(1330, 495, 2.5)]]} over={<>
      <Tag t={t} at={at("Then the door", 0.55)} until={v} x={900} y={630} text="HER DAD · OUT ON BAIL" bg="#F0A07A" /><Word t={t} at={at("I am. And", 0.55)} text="SHE PAID ME" c={GOLD} x={1180} y={90} size={120} /></>}>
      <VoteRoom t={t} up={HANDS(t)} mood={t > at("I am. And", 0.5) ? "shocked" : "deadpan"} screen={YES(t)}>
        <Person x={800} y={985} look={ME} mood="shocked" t={t} p={pose("stand", { turn: 0.4 })} seed={1} />
        <Person x={1060} y={985} look={VERA} mood={t > d ? "shocked" : t > v ? "angry" : "worried"} t={t} p={pose(t > v && t < d ? "point" : "stand", { turn: 0.4 })} {...say(t, "VERA")} seed={8} />
        <Person x={1680 - 330 * k} y={985} look={DAD} mood="determined" t={t} p={k < 1 ? pose(walk(t, 0.9), { turn: -0.4 }) : pose(t > d ? "point" : "stand", { turn: -0.4 })} flip {...say(t, "DAD")} seed={5} />
        {t > at("Security! That", 0.5) && <Person x={1760 - 230 * ease(t, at("Security! That", 0.5), at("Security! That", 1))} y={985} look={GUARD} mood="deadpan" t={t} p={pose("reach", { turn: -0.4 })} flip seed={31} />}
      </VoteRoom>
    </Shot>
  );
};
const Play: React.FC<ShotProps> = ({ t, t0, t1 }) => {
  const p = A("Put the kid");
  return (
    <Shot t={t} t1={t1} segs={[[t0, C(1300, 570, 1.8), C(1290, 600, 2.0)], [p, C(1070, 520, 2.0), C(1070, 495, 2.7)]]} tint={t > p ? "#C8343F" : undefined} over={t > p - 0.3 &&
      <Pop t={t} at={p - 0.3} x={300} y={14} w={980} rot={-1} bg="#14203A"><div style={{ fontSize: 36, color: "#9FD3F0" }}>▶ VOICE MESSAGE</div><div style={{ fontSize: 58, color: "#FFFFFF" }}>VERA · 11:52 PM</div>
        <svg width={550} height={130}>{Array.from({ length: 28 }, (_, i) => { const h = t > p && t < E(find("Put the kid")) ? 20 + 90 * Math.abs(Math.sin(t * 9 + i * 1.7) * Math.sin(i * 0.9 + t * 3)) : 10; return <rect key={i} x={i * 19.5} y={65 - h / 2} width={11} height={h} rx={5} fill={RED} />; })}</svg></Pop>}>
      <VoteRoom t={t} up={HANDS(t)} mood="shocked" screen={YES(t)}>
        <Person x={800} y={985} look={ME} mood="shocked" t={t} p={pose("stand", { turn: 0.4 })} seed={1} />
        <Person x={1070} y={985} look={VERA} mood={t > p ? "shocked" : "nervous"} t={t} p={pose(t > p ? "holdBoth" : "stand", { turn: 0.4 })} seed={8} sweat />
        <Person x={1340} y={985} look={DAD} mood="determined" t={t} p={pose("reach", { turn: -0.4 })} flip seed={5} hold={CELL(RED)} />
      </VoteRoom>
    </Shot>
  );
};
const Prison: React.FC<ShotProps> = ({ t, t0, t1 }) => {
  const d = A("I know. I have");
  return (
    <Shot t={t} t1={t1} segs={[[t0, C(1090, 520, 2.1), C(1090, 505, 2.3)], [d, C(1340, 510, 2.2), C(1340, 480, 2.8)]]} over={
      <Pop t={t} at={at("I know. I have", 0.45)} x={120} y={16} w={560} rot={-2} bg="#FBF4E2"><div style={{ fontSize: 32, color: "#8A6A4C", letterSpacing: 2 }}>DAY 1 · SAME ROOM</div><div style={{ fontSize: 50, lineHeight: 1.12 }}>"Please. Whoever you are. I have a daughter."</div></Pop>}>
      <VoteRoom t={t} up={HANDS(t)} mood="shocked" screen={YES(t)}>
        <Person x={800} y={985} look={ME} mood="worried" t={t} p={pose("stand", { turn: 0.4 })} seed={1} />
        <Person x={1090} y={985} look={VERA} mood="angry" t={t} p={pose(t < d ? "point" : "stand", { turn: 0.4 })} {...say(t, "VERA")} seed={8} sweat />
        <Person x={1350} y={985} look={DAD} mood="sad" t={t} p={pose("stand", { turn: -0.4 })} flip {...say(t, "DAD")} seed={5} tear={t > d} />
      </VoteRoom>
    </Shot>
  );
};
const HandsShot: React.FC<ShotProps> = ({ t, t0, t1 }) => (
  <Shot t={t} t1={t1} segs={[[t0, C(960, 550, 1.12), C(960, 540, 1.3)]]}>
    <VoteRoom t={t} up={HANDS(t)} mood="nervous" screen={YES(t)}><Person x={800} y={985} look={ME} mood="happy" t={t} p={pose("stand", { turn: 0.4 })} seed={1} /><Person x={1120} y={985} look={VERA} mood="shocked" t={t} p={pose("holdBoth", { turn: -0.4 })} flip seed={8} sweat /></VoteRoom>
  </Shot>
);
const ListShot: React.FC<ShotProps> = ({ t, t0, t1 }) => {
  const b = A("It only has");
  return (
    <Shot t={t} t1={t1} segs={[[t0, C(830, 530, 1.9), C(840, 510, 2.15)], [b, C(980, 560, 1.6), C(1060, 520, 2.1)]]} over={<>
      <Pop t={t} at={at("Vera. I finally", 0.6)} x={1400} y={130} w={480} rot={3} bg="#FBFAF5"><div style={{ fontSize: 36, color: "#6B7390" }}>LAYOFF LIST</div>
        {t < b + 0.2 ? <div style={{ fontSize: 50, color: "#1FA463", marginTop: 12 }}>SIGNED ✓</div> : <div style={{ fontSize: 62, background: GOLD, color: RED, marginTop: 12, padding: "0 10px" }}>1. VERA STONE</div>}</Pop></>}>
      <VoteRoom t={t} up={() => 0} mood="shocked" screen={["REMOVE THE OWNER", "0 OF 8 YES", GREEN]}><Person x={820} y={985} look={ME} mood="smug" t={t} p={pose("holdUp", { turn: 0.4 })} {...say(t, "YOU")} seed={1} hold={PAPER} /><Person x={1090} y={985} look={VERA} mood={t > b + 0.4 ? "cry" : "shocked"} t={t} p={pose("holdBoth", { turn: -0.4 })} flip seed={8} sweat /></VoteRoom>
    </Shot>
  );
};
const Out: React.FC<ShotProps> = ({ t, t0, t1 }) => {
  const k = ease(t, t0, t1 + 0.5), r = at("Security walks", 0.5);
  return (
    <Shot t={t} t1={t1} segs={[[t0, C(900, 590, 1.35), C(860, 580, 1.5)], [r, C(860, 600, 1.2), C(860, 590, 1.35)]]} over={<Word t={t} at={r + 0.2} text="300 JOBS SAVED" c={GREEN} x={700} y={110} size={100} />}>
      <Office t={t} crowd mood="laugh"><Person x={980 - 330 * k} y={985} look={VERA} mood="angry" t={t} p={pose(walk(t, 0.8), { turn: -0.4 })} flip seed={8} /><Person x={1130 - 330 * k} y={985} look={GUARD} mood="deadpan" t={t} p={pose(walk(t + 0.3, 0.8), { turn: -0.4 })} flip seed={31} />
        <Person x={1290} y={985} look={ME} mood="laugh" t={t} p={pose("cheer", { turn: -0.3 })} flip seed={1} /></Office>
    </Shot>
  );
};
// ---------- goodbye, the envelope, the dinner ----------
const CarShot: React.FC<ShotProps> = ({ t, t0, t1 }) => {
  const k = ease(t, t0 + 0.1, at("Her dad doesn't", 0.95)), d = A("Kid. Take her"), e = A("I'll visit you");
  return (
    <Shot t={t} t1={t1} segs={[[t0, C(1060, 610, 1.3), C(1080, 600, 1.42)], [d, C(1120, 530, 2.0), C(1120, 515, 2.2)], [e, C(840, 530, 2.0), C(850, 515, 2.2)]]}>
      <Outside t={t}><PoliceCar x={1430} t={t} />
        <Person x={690} y={985} look={ME} mood="sad" t={t} p={pose("stand", { turn: 0.4 })} seed={1} /><Person x={850} y={985} look={ELLA} mood={t > e ? "happy" : "cry"} t={t} p={pose(t > e ? "wave" : "holdBoth", { turn: 0.4 })} {...say(t, "ELLA")} seed={3} tear />
        <Person x={930 + 190 * k} y={985} look={DAD} mood={t > e ? "cry" : t > d ? "happy" : "sad"} t={t} p={k < 1 ? pose(walk(t, 0.7), { turn: 0.4 }) : pose(t > d ? "hold" : "stand", { turn: -0.4 })} flip={k >= 1} {...say(t, "DAD")} seed={5} tear={t > e} /></Outside>
    </Shot>
  );
};
const Letter: React.FC<ShotProps> = ({ t, t0, t1 }) => {
  const g = A("Everybody in that");
  return t < g ? (
    <Shot t={t} t1={g} segs={[[t0, C(990, 600, 1.6), C(990, 590, 1.9)]]} tint="#3A5FC8" over={<Pop t={t} at={t0 + 0.35} x={110} y={300} w={560} rot={-3} bg="#F2E6C8"><div style={{ fontSize: 48, lineHeight: 1.12 }}>Open this when you want to fire everyone.</div></Pop>}>
      <Bedroom t={t} clock="10:15" day="THU" night><Person x={1000} y={985} look={ME} mood="sad" t={t} p={pose("hold", { turn: 0.2 })} seed={1} hold={ENV} /></Bedroom>
    </Shot>
  ) : (
    <Shot t={t} t1={t1} segs={[[g, C(960, 600, 1.35), C(970, 590, 1.5)], [at("Everybody in that", 0.5), C(1070, 530, 1.9), C(1070, 515, 2.15)]]} tint="#FFB86B"><Sunday t={t} talk /></Shot>
  );
};
const Table: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <g><rect x={700} y={800} width={520} height={34} rx={12} fill="#F2F4F8" stroke={INK} strokeWidth={5} /><rect x={930} y={834} width={60} height={200} fill="#8A8FA3" />{children}</g>
);
const Burger: React.FC<{ x: number }> = ({ x }) => <g transform={`translate(${x} 790)`}><ellipse cx={0} cy={6} rx={66} ry={10} fill="#FFFFFF" stroke="#C9CFE0" strokeWidth={3} /><path d="M -40 -26 Q 0 -72 40 -26 Z" fill="#E0A858" /><rect x={-42} y={-26} width={84} height={9} fill="#5FA86A" /><rect x={-40} y={-17} width={80} height={11} fill="#6A3A24" /><rect x={-38} y={-6} width={76} height={11} rx={5} fill="#E0A858" /></g>;
export const DinnerSet: React.FC<{ t: number; me: Mood; ella: Mood; children?: React.ReactNode; hold?: React.ReactNode; card?: boolean; talk?: { talk?: boolean; lip?: any } }> = ({ t, me, ella, children, hold, card, talk }) => (
  <Diner t={t} night>{children}
    <Person x={790} y={985} look={ME} mood={me} t={t} p={pose("sit", { turn: 0.4, ...(card ? { aR: 96, eR: 20 } : {}) })} seed={1} sweat={card} />
    <Person x={1130} y={985} look={ELLA} mood={ella} t={t} p={pose("sit", { turn: -0.4, ...(hold ? { aR: 92, eR: 24 } : {}) })} flip {...(talk ?? say(t, "ELLA"))} seed={3} hold={hold} />
    <Table><Burger x={800} /><Burger x={1110} /></Table></Diner>
);
const Dinner: React.FC<ShotProps> = ({ t, t0, t1 }) => {
  const w = A("Um. Your card"), b = A("The bank froze"), e = A("You own 2.4"), p = A("She pays.");
  return (
    <Shot t={t} t1={t1} segs={[[t0, C(960, 610, 1.3), C(960, 600, 1.45)], [w, C(980, 520, 1.9), C(980, 510, 2.05)], [b, C(800, 560, 2.0), C(800, 545, 2.3)], [e, C(1130, 560, 2.0), C(1120, 545, 2.35)], [p, C(960, 600, 1.35), C(960, 590, 1.5)]]} over={<>
      <Pop t={t} at={at("Um. Your card", 0.6)} until={e} x={70} y={330} w={470} rot={-4} bg="#1B1E2B" bd={RED}><div style={{ fontSize: 34, color: "#9FD3F0" }}>YOUR CARD</div><div style={{ fontSize: 66, color: RED }}>DECLINED</div></Pop>
      <Pop t={t} at={at("You own 2.4", 0.55)} until={p} x={130} y={36} w={560} rot={-2} bg="#FBF4E2"><div style={{ fontSize: 32, color: "#8A6A4C", letterSpacing: 2 }}>HER DAD · DAY 1</div><div style={{ fontSize: 50, lineHeight: 1.12 }}>"Kid, you can't even afford her dinner."</div></Pop>
      <Word t={t} at={at("She pays.", 0.25)} text="$23" c={GREEN} y={110} size={150} /></>}>
      <DinnerSet t={t} me={t > p ? "love" : t > e ? "nervous" : t > w ? "shocked" : "happy"} ella={t > w && t < e ? "shocked" : "laugh"} card={t > w && t < e} hold={t > p ? CASH : undefined}>
        {t > w - 1 && t < e && <Person x={960} y={960} look={WAIT} mood="nervous" t={t} p={pose("hold")} {...say(t, "WAITRESS")} seed={22} hold={<g><rect x={-30} y={-50} width={60} height={80} rx={8} fill="#1B1E2B" stroke={INK} strokeWidth={3} /><rect x={-22} y={-42} width={44} height={28} fill={RED} /></g>} />}
      </DinnerSet>
    </Shot>
  );
};
const Ask: React.FC<ShotProps> = ({ t, t0, t1 }) => (
  <Shot t={t} t1={t1} segs={[[t0, C(960, 590, 1.5), C(960, 580, 1.65)]]} over={<Word t={t} at={t0 + 0.3} text="FORGIVE HER DAD?" c={GOLD} y={100} size={120} />}>
    <DinnerSet t={t} me="laugh" ella="laugh" />
  </Shot>
);
const Next: React.FC<ShotProps> = ({ t, t0, t1 }) => (
  <Shot t={t} t1={t1 + 8} segs={[[t0, C(960, 600, 1.3), C(960, 590, 1.4)]]}><DinnerSet t={t} me="happy" ella="laugh" /></Shot>
);

const shots: Record<string, React.FC<ShotProps>> = { env: Env, vera: VeraIn, save: Save, sold: Sold, date: DateShot, bill: Bill, walk: Walk, booked: Booked, storm: Storm, settle: Settle, wait: Wait, glass: Next, three: Three, books: Books, sign: Sign, vote: VoteShot, proof: Proof, door: DoorShot, play: Play, prison: Prison, hands: HandsShot, list: ListShot, out: Out, car: CarShot, letter: Letter, dinner: Dinner, ask: Ask, next: Next };
const QUIET = ["storm", "settle", "vote", "proof", "door", "play", "prison", "hands", "list", "letter", "ask", "next", "three", "books"]; // no counter: the scene has its own number or card there
export const Short: React.FC = () => (
  <VShell timeline={TL} name="own8" shots={shots} colors={{}} bg="#1E2236"
    hud={(t, name) => QUIET.includes(name) ? null : name === "dinner" ? (t > at("Um. Your card", 0.6) ? <TopCounter t={t} label="WHAT I CAN SPEND" value={0} moving={false} c="#FF6B6B" /> : null) : <TopCounter t={t} label="WHAT I OWN" value={2400000000} moving={false} c="#6BFFA6" />} />
);
