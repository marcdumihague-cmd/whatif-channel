// own series, Part 8: the vertical finale for TikTok/YouTube (no vote). Sets, props and most recordings come from the
// long cut's ending (o8); cameras and overlays are its own, for a phone screen (faces in the middle, cards below them or in the free top).
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/own8yt/timeline.json";
import lips from "../../public/own8yt/lips.json";
import { ease, pop } from "../ll/kit";
import { Person, pose, walk, font, Layer, Grad } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { TopCounter, BigWord, Label, HookCard } from "../v2/shortkit";
import { ME, ELLA, DAD, ASSIST as VERA } from "../ow/Short";
import { GUARD } from "../o3/Short";
import { Traitor, LiveTV } from "../o7/Short";
import { WAIT, PAPER, CELL, CASH, VoteRoom, PoliceCar, Outside, DinnerSet } from "../o8/Short";

const TL = timeline as Timeline;
const { S, E, F, find, say } = lines(TL, lips);
export const DURATION = TL.duration;
const INK = "#0B0E1A", RED = "#E5484D", GREEN = "#6BFFA6", GOLD = "#FFE14A";
const A = (s: string) => S(find(s)) - 0.08;
const at = (s: string, k = 0) => F(find(s), k);

const Card: React.FC<{ t: number; at: number; until?: number; top: number; w?: number; rot?: number; bg?: string; bd?: string; children: React.ReactNode }> = ({ t, at, until = 1e9, top, w = 860, rot = -2, bg = "#FBFAF5", bd = INK, children }) => t < at || t > until ? null : (
  <div style={{ position: "absolute", left: 540 - w / 2, top, width: w, boxSizing: "border-box", padding: "22px 34px", borderRadius: 34, background: bg, border: `10px solid ${bd}`, fontFamily: font, fontWeight: 900, color: INK, textAlign: "center", transform: `rotate(${rot}deg) scale(${0.6 + 0.4 * Math.min(1.06, pop(t, at))})` }}>{children}</div>
);
const Shot: React.FC<{ t: number; t1: number; segs: Parameters<typeof cuts>[1]; tint?: string; over?: React.ReactNode; children: React.ReactNode }> = ({ t, t1, segs, tint, over, children }) => (
  <AbsoluteFill><VFrame t={t} cam={cuts(t, segs, t1)} tint={tint} tintO={0.25}>{children}</VFrame>{over}</AbsoluteFill>
);
// director i's hand: up on "Every single hand", down on "One by one"
const HANDS = (t: number) => (i: number) => { const u = A("Every single"), d = S(find("One by one")); return ease(t, u + i * 0.1, u + 0.3 + i * 0.1) * (1 - ease(t, d + 0.2 + i * 0.2, d + 0.55 + i * 0.2)); };
const count = (t: number) => Array.from({ length: 8 }, (_, i) => HANDS(t)(i)).filter((u) => u > 0.5).length;
const YES = (t: number): [string, string, string] => ["REMOVE THE OWNER", `${count(t)} OF 8 YES`, count(t) ? "#FF6B6B" : GREEN];

const VoteShot: React.FC<ShotProps> = ({ t, t0, t1 }) => {
  const h = A("Every single");
  return (
    <Shot t={t} t1={t1} segs={[[t0, C(1090, 530, 2.0), C(1090, 515, 2.25)], [h, C(960, 540, 1.42), C(960, 540, 1.5)]]} over={
      <HookCard t={t} l1="MY OWN COMPANY" l2="IS VOTING ME OUT" c="#FF6B6B" until={h} top={1130} />}>
      <VoteRoom t={t} up={HANDS(t)} screen={YES(t)} scr={t < h ? [1090, 0.72] : undefined}>
        <Person x={800} y={985} look={ME} mood="shocked" t={t} p={pose("holdBoth", { turn: 0.4 })} seed={1} sweat />
        <Person x={1090} y={985} look={VERA} mood="smug" t={t} p={pose(t < h ? { aR: 160, eR: 8, aL: 42, eL: -83 } : "hips", { turn: -0.4 })} flip {...say(t, "VERA")} seed={8} />
      </VoteRoom>
    </Shot>
  );
};
// the shadow at the end of Part 7: the lamp goes on, and it is Vera
const Recap: React.FC<ShotProps> = ({ t, t0, t1 }) => {
  const v = at("You're 16", 0.66), on = v + 0.55;
  if (t >= v) return (
    <Shot t={t} t1={t1} segs={[[v, C(1000, 560, 1.85), C(1000, 545, 2.0)]]} over={<>
      {t > on && t < on + 0.12 && <AbsoluteFill style={{ background: "#FFE9A8", opacity: 0.45 }} />}
      <Label t={t} at={on + 0.1} y={330} text="VERA · RUNS YOUR OFFICE" bg="#FF8A8A" /></>}>
      <Traitor t={t} at={0} lit={t > on} />
    </Shot>
  );
  return (
    <Shot t={t} t1={t1} segs={[[t0, C(815, 540, 1.9), C(815, 525, 2.1)], [v, C(1090, 530, 1.9), C(1090, 510, 2.2)]]} over={<>
      <Label t={t} at={t0 + 0.2} until={at("You're 16", 0.24)} y={1250} text="YOU, 16" bg={GREEN} />
      <Card t={t} at={at("You're 16", 0.26)} until={v} top={1160} bg="#14203A"><div style={{ fontSize: 44, color: "#9FD3F0" }}>SECRET OWNER</div><div style={{ fontSize: 104, lineHeight: 1.05, color: GREEN }}>$2.4 BILLION</div></Card>
      <Label t={t} at={v + 0.1} y={1250} text="VERA · RUNS YOUR OFFICE" bg="#FF8A8A" /></>}>
      <VoteRoom t={t} up={HANDS(t)} screen={YES(t)} scr={[t < v ? 815 : 1090, 0.72]}>
        <Person x={815} y={985} look={ME} mood="worried" t={t} p={pose("stand", { turn: 0.4 })} seed={1} />
        <Person x={1090} y={985} look={VERA} mood="smug" t={t} p={pose("crossArms", { turn: -0.4 })} flip seed={8} />
      </VoteRoom>
    </Shot>
  );
};
const Proof: React.FC<ShotProps> = ({ t, t0, t1 }) => {
  const b = A("Screenshots.");
  return (
    <Shot t={t} t1={t1} segs={[[t0, C(830, 530, 1.9), C(840, 515, 2.1)], [b, C(1090, 520, 2.0), C(1090, 505, 2.25)]]} over={<>
      <Card t={t} at={at("She paid that", 0.3)} until={b} top={1190}><div style={{ fontSize: 40, color: "#6B7390" }}>HIS BAIL · $1,000,000</div><div style={{ fontSize: 40, marginTop: 6 }}>APPROVED BY</div><div style={{ fontFamily: "'Comic Sans MS', cursive", fontStyle: "italic", fontSize: 96, lineHeight: 1.1, color: "#1F2F8A" }}>V. Stone</div></Card>
      <BigWord t={t} at={at("Screenshots.", 0.35)} text="NOBODY BELIEVES YOU" c="#FF8A8A" top={1230} size={78} /></>}>
      <VoteRoom t={t} up={HANDS(t)} screen={YES(t)} scr={[t < b ? 830 : 1090, 0.72]}>
        <Person x={1090} y={985} look={VERA} mood={t > b ? "laugh" : "smug"} t={t} p={pose(t > b ? "shrug" : "hips", { turn: -0.4 })} flip {...say(t, "VERA")} seed={8} />
        <Person x={830} y={985} look={ME} mood={t > b ? "shocked" : "angry"} t={t} p={pose(t > b ? "slump" : "holdUp", { turn: 0.4 })} {...say(t, "YOU")} seed={1} hold={CELL("#FFFFFF")} />
      </VoteRoom>
    </Shot>
  );
};
// the doors fly open: a man against the light
const Doors: React.FC<{ t: number; k: number; children?: React.ReactNode }> = ({ k, children }) => <>
  <Layer d={0.8}><Grad id="dvW" x={-200} y={0} w={2320} h={1100} from="#2A3154" to="#1B2142" /></Layer>
  <Layer>
    <rect x={740} y={230} width={440} height={680} fill="#FFF3C4" stroke="#0B0E1A" strokeWidth={12} />
    <Grad id="dvF" x={-200} y={905} w={2320} h={220} from="#4A3524" to="#2C1E14" /><path d="M 740 912 L 1180 912 L 1380 1090 L 540 1090 Z" fill="#FFF3C4" opacity={0.4 * k} />
    {k > 0.05 && children}
    {[0, 1].map((i) => <g key={i} transform={`translate(${i ? 1180 : 740} 0) scale(${(i ? -1 : 1) * (1 - 0.82 * k)} 1)`}><rect x={0} y={236} width={220} height={672} fill="#7A5230" stroke="#0B0E1A" strokeWidth={8} /><rect x={34} y={280} width={152} height={250} fill="none" stroke="#5A3A20" strokeWidth={8} /><rect x={34} y={580} width={152} height={280} fill="none" stroke="#5A3A20" strokeWidth={8} /><circle cx={194} cy={570} r={13} fill="#E8C060" /></g>)}
  </Layer>
</>;
const DoorShot: React.FC<ShotProps> = ({ t, t0, t1 }) => {
  const o = at("Then the door", 0.12), inn = at("Then the door", 0.46);
  if (t < inn) return (
    <Shot t={t} t1={inn} segs={[[t0, C(960, 580, 1.35), C(960, 570, 1.6)]]}>
      <Doors t={t} k={ease(t, o, o + 0.35)}><g style={{ filter: "brightness(0)" }}><Person x={960} y={960} s={0.95} look={DAD} mood="determined" t={t} p={pose("hips")} seed={5} /></g></Doors>
    </Shot>
  );
  const k = ease(t, at("Then the door", 0.1), at("Then the door", 0.7)), v = A("Security! That"), d = A("I am. And");
  return (
    <Shot t={t} t1={t1} segs={[[t0, C(965, 570, 1.45), C(975, 560, 1.55)], [v, C(820, 520, 2.0), C(820, 505, 2.2)], [d, C(1110, 520, 1.9), C(1105, 495, 2.4)]]} over={<>
      <div style={{ position: "absolute", inset: 0, transform: "translateX(150px)" }}><Label t={t} at={at("Then the door", 0.5)} until={v} y={1180} text="ELLA'S DAD" bg="#F0A07A" /><Label t={t} at={at("Then the door", 0.72)} until={v} y={1290} text="THE THIEF · OUT ON BAIL" bg="#F0A07A" /></div>
      <BigWord t={t} at={at("I am. And", 0.5)} text="SHE PAID ME" c={GOLD} top={1240} size={130} /></>}>
      <VoteRoom t={t} up={HANDS(t)} mood={t > at("I am. And", 0.5) ? "shocked" : "deadpan"} screen={YES(t)} scr={t < v ? undefined : [t < d ? 820 : 1110, 0.72]}>
        <Person x={540} y={985} look={ME} mood="shocked" t={t} p={pose("stand", { turn: 0.4 })} seed={1} />
        <Person x={820} y={985} look={VERA} mood={t > d ? "shocked" : t > v ? "angry" : "worried"} t={t} p={pose(t > v && t < d ? "point" : "stand", { turn: 0.4 })} {...say(t, "VERA")} seed={8} />
        <Person x={1420 - 310 * k} y={985} look={DAD} mood="determined" t={t} p={k < 1 ? pose(walk(t, 0.9), { turn: -0.4 }) : pose(t > d ? "point" : "stand", { turn: -0.4 })} flip {...say(t, "DAD")} seed={5} />
      </VoteRoom>
    </Shot>
  );
};
const Play: React.FC<ShotProps> = ({ t, t0, t1 }) => t >= at("Put the kid", 0.36) && t < at("Put the kid", 0.66) ? <LiveTV t={t} t0={at("Put the kid", 0.36)} t1={at("Put the kid", 0.66)} /> : (
  <Shot t={t} t1={t1} segs={[[t0, C(960, 560, 1.45), C(960, 555, 1.5)], [at("Put the kid", 0.66), C(810, 520, 2.0), C(810, 500, 2.5)]]} tint="#C8343F" over={
    <Card t={t} at={t0 + 0.05} top={1190} rot={-1} bg="#14203A" w={920}><div style={{ fontSize: 42, color: "#9FD3F0" }}>▶ HIS PHONE PLAYS A MESSAGE</div><div style={{ fontSize: 72, color: "#FFFFFF" }}>FROM: VERA</div>
      <svg width={820} height={110}>{Array.from({ length: 34 }, (_, i) => { const h = t > S(find("Put the kid")) && t < E(find("Put the kid")) ? 20 + 85 * Math.abs(Math.sin(t * 9 + i * 1.7) * Math.sin(i * 0.9 + t * 3)) : 12; return <rect key={i} x={i * 24.2} y={55 - h / 2} width={14} height={h} rx={7} fill={RED} />; })}</svg></Card>}>
    <VoteRoom t={t} up={HANDS(t)} mood="shocked" screen={YES(t)} scr={t < at("Put the kid", 0.66) ? undefined : [810, 0.72]}>
      <Person x={810} y={985} look={VERA} mood="shocked" t={t} p={pose("holdBoth", { turn: 0.4 })} seed={8} sweat />
      <Person x={1110} y={985} look={DAD} mood="determined" t={t} p={pose("holdUp", { turn: -0.4 })} flip seed={5} hold={CELL(RED)} />
    </VoteRoom>
  </Shot>
);
const Prison: React.FC<ShotProps> = ({ t, t0, t1 }) => {
  const g = at("I know. I have", 0.62);
  if (t >= g) return ( // she heard it
    <Shot t={t} t1={t1} segs={[[g, C(960, 510, 2.1), C(960, 495, 2.25)]]}><Doors t={t} k={1}><Person x={960} y={985} look={ELLA} mood="cry" t={t} p={pose("holdBoth")} seed={3} tear /></Doors></Shot>
  );
  const d = A("I know. I have");
  return (
    <Shot t={t} t1={t1} segs={[[t0, C(820, 520, 2.0), C(820, 505, 2.25)], [d, C(1110, 510, 2.0), C(1110, 490, 2.4)]]}>
      <VoteRoom t={t} up={HANDS(t)} mood="shocked" screen={YES(t)} scr={[t < d ? 820 : 1110, 0.72]}>
        <Person x={820} y={985} look={VERA} mood="angry" t={t} p={pose(t < d ? "point" : "stand", { turn: 0.4 })} {...say(t, "VERA")} seed={8} sweat />
        <Person x={1110} y={985} look={DAD} mood="sad" t={t} p={pose("stand", { turn: -0.4 })} flip {...say(t, "DAD")} seed={5} tear={t > d} />
      </VoteRoom>
    </Shot>
  );
};
const HandsShot: React.FC<ShotProps> = ({ t, t0, t1 }) => (
  <Shot t={t} t1={t1} segs={[[t0, C(960, 540, 1.42), C(960, 540, 1.55)]]}>
    <VoteRoom t={t} up={HANDS(t)} mood="nervous" screen={YES(t)}><Person x={800} y={985} look={ME} mood="happy" t={t} p={pose("stand", { turn: 0.4 })} seed={1} /><Person x={1110} y={985} look={VERA} mood="shocked" t={t} p={pose("holdBoth", { turn: -0.4 })} flip seed={8} sweat /></VoteRoom>
  </Shot>
);
const ListShot: React.FC<ShotProps> = ({ t, t0, t1 }) => {
  const b = A("It only has"), g = ease(t, at("It only has", 0.6), t1);
  return (
    <Shot t={t} t1={t1} segs={[[t0, C(830, 530, 1.9), C(840, 515, 2.1)], [b, C(1090, 520, 1.9), C(1090, 505, 2.15)]]} over={
      <Card t={t} at={at("Vera. I finally", 0.45)} top={1200} rot={2}><div style={{ fontSize: 46, color: "#6B7390" }}>WHO GETS FIRED</div>
        {t < b + 0.15 ? <div style={{ fontSize: 92, color: "#1FA463" }}>SIGNED ✓</div> : <div style={{ fontSize: 92, background: GOLD, color: RED, marginTop: 8 }}>1. VERA</div>}</Card>}>
      <VoteRoom t={t} up={() => 0} mood={t > b ? "laugh" : "shocked"} screen={["REMOVE THE OWNER", "0 OF 8 YES", GREEN]} scr={[t < b ? 830 : 1090, 0.72]}><Person x={1090} y={985} look={VERA} mood={t > b + 0.3 ? "cry" : "shocked"} t={t} p={pose("holdBoth", { turn: -0.4 })} flip seed={8} sweat /><Person x={820} y={985} look={ME} mood="smug" t={t} p={pose(t < b ? "holdUp" : "crossArms", { turn: 0.4 })} {...say(t, "YOU")} seed={1} hold={t < b ? PAPER : undefined} />
        {t > b && <Person x={1480 - 220 * g} y={985} look={GUARD} mood="deadpan" t={t} p={pose("reach", { turn: -0.4 })} flip seed={31} />}</VoteRoom>
    </Shot>
  );
};
// Vera in the back of the police car: the drawn window lies over her, so she sits inside it
const VeraInCar: React.FC<{ t: number }> = ({ t }) => <g transform="translate(1420 975)"><clipPath id="vWin"><path d="M -130 -146 L -100 -226 L -12 -226 L -12 -146 Z" /></clipPath>
  <g clipPath="url(#vWin)"><g transform="translate(-64 -146) scale(0.42)"><Person x={0} y={385} look={VERA} mood="cry" t={t} p={pose("stand", { turn: -0.3 })} flip seed={8} tear /></g></g>
  <path d="M -130 -146 L -100 -226 L -12 -226 L -12 -146 Z" fill="#8FB4D8" opacity={0.25} stroke={INK} strokeWidth={5} /></g>;
const CarShot: React.FC<ShotProps> = ({ t, t0, t1 }) => (
  <Shot t={t} t1={t1} segs={[[t0, C(1090, 590, 1.45), C(1090, 580, 1.6)], [at("Kid. Take her", 0.45), C(1220, 600, 1.75), C(1235, 610, 1.95)]]} over={
    <Label t={t} at={t0 + 0.15} y={1190} text="HE TURNS HIMSELF IN" bg="#9FD3F0" />}>
    <Outside t={t}><PoliceCar x={1420} t={t} /><VeraInCar t={t} />
      <Person x={890} y={985} look={ELLA} mood="cry" t={t} p={pose("holdBoth", { turn: 0.4 })} seed={3} tear />
      <Person x={1130} y={985} look={DAD} mood="happy" t={t} p={pose("hold", { turn: -0.4 })} flip {...say(t, "DAD")} seed={5} tear /></Outside>
  </Shot>
);
const Dinner: React.FC<ShotProps> = ({ t, t0, t1 }) => {
  const w = A("Um. Your card"), b = A("The bank froze"), e = A("You own 2.4"), p = A("She pays.");
  return (
    <Shot t={t} t1={t1} segs={[[t0, C(960, 600, 1.42), C(960, 595, 1.5)], [w, C(960, 560, 1.48), C(960, 550, 1.56)], [b, C(800, 560, 1.9), C(800, 545, 2.15)], [e, C(1125, 560, 1.9), C(1120, 545, 2.1)], [at("You own 2.4", 0.5), C(800, 555, 1.95), C(800, 540, 2.15)], [p, C(960, 600, 1.42), C(960, 590, 1.5)], [at("She pays.", 0.46), C(1078, 560, 1.8), C(1078, 545, 1.95)]]} over={<>
      <Label t={t} at={t0 + 0.2} until={w} y={330} text="FIRST REAL DATE" bg="#F7A8C8" />
      <Card t={t} at={at("Um. Your card", 0.5)} until={e} top={1200} bg="#1B1E2B" bd={RED}><div style={{ fontSize: 44, color: "#9FD3F0" }}>YOUR CARD</div><div style={{ fontSize: 124, lineHeight: 1, color: RED }}>{t > b + 0.3 ? "FROZEN" : "DECLINED"}</div></Card>
      <Card t={t} at={at("You own 2.4", 0.5)} until={p} top={1190} bg="#FBF4E2"><div style={{ fontSize: 42, color: "#8A6A4C" }}>HER DAD · DAY 1</div><div style={{ fontSize: 64, lineHeight: 1.1 }}>"Kid, you can't even afford her dinner."</div></Card>
      <BigWord t={t} at={at("She pays.", 0.25)} text="$23" c={GREEN} top={300} size={220} /></>}>
      <DinnerSet t={t} me={t > p ? "love" : t > e ? "nervous" : t > w ? "shocked" : "happy"} ella={t > w && t < e ? "shocked" : "laugh"} hold={t > p ? CASH : undefined} talk={say(t, "ELLA")}>
        {t > w && t < e && <Person x={960} y={960} look={WAIT} mood="nervous" t={t} p={pose("hold")} {...say(t, "WAITRESS")} seed={22} hold={<g><rect x={-30} y={-50} width={60} height={80} rx={8} fill="#1B1E2B" stroke={INK} strokeWidth={3} /><rect x={-22} y={-42} width={44} height={28} fill={RED} /></g>} />}
      </DinnerSet>
    </Shot>
  );
};
// his cell that same night: a photo of the two of them at dinner
const PHOTO = <g transform="rotate(-6) translate(0 -50)"><rect x={-62} y={-52} width={124} height={104} rx={4} fill="#FBFAF5" stroke={INK} strokeWidth={4} /><rect x={-52} y={-42} width={104} height={70} fill="#2F8F83" />{[[-22, ME.hair, ME.skin, ME.top], [22, ELLA.hair, ELLA.skin, "#F2B33D"]].map(([x, h, s, c]) => <g key={x as number} transform={`translate(${x} 0)`}><path d="M -18 28 Q -18 8 0 8 Q 18 8 18 28 Z" fill={c as string} /><circle cy={-8} r={18} fill={h as string} /><circle cy={-3} r={14} fill={s as string} /><path d="M -6 1 Q 0 7 6 1" fill="none" stroke={INK} strokeWidth={2.5} /></g>)}</g>;
const Cell: React.FC<{ t: number; children?: React.ReactNode }> = ({ children }) => <>
  <Layer d={0.8}><Grad id="ceW" x={-200} y={0} w={2320} h={1100} from="#5B6480" to="#3B435E" />{Array.from({ length: 12 }, (_, q) => Array.from({ length: 16 }, (_, i) => <rect key={`${q}-${i}`} x={-200 + i * 150 + (q % 2) * 75} y={q * 78} width={142} height={70} rx={4} fill="#667093" opacity={0.5} />))}
    <rect x={1060} y={250} width={190} height={170} rx={8} fill="#141A3C" stroke="#2A2F48" strokeWidth={10} /><circle cx={1160} cy={330} r={34} fill="#F6F0D0" />{[1105, 1155, 1205].map((x) => <rect key={x} x={x} y={250} width={8} height={170} fill="#2A2F48" />)}</Layer>
  <Layer><Grad id="ceF" x={-200} y={905} w={2320} h={220} from="#4A5270" to="#2E3452" />{children}</Layer>
  <Layer d={1.15}>{[560, 760, 1205, 1400].map((x) => <rect key={x} x={x} y={-100} width={20} height={1300} fill="#1B2036" />)}</Layer>
</>;
const Ask: React.FC<ShotProps> = ({ t, t0, t1 }) => (
  <Shot t={t} t1={t1} segs={[[t0, C(960, 545, 1.65), C(960, 530, 1.85)]]} over={<>
    <BigWord t={t} at={t0 + 0.05} text="FORGIVE" c={GOLD} top={230} size={160} /><BigWord t={t} at={t0 + 0.2} text="HER DAD?" c={GOLD} top={385} size={140} />
    <Label t={t} at={t0 + 0.6} y={1150} text="THE END" bg="#FFFFFF" /></>}>
    <Cell t={t}><Person x={960} y={985} look={{ ...DAD, top: "#F07A2A", outfit: "tee", under: undefined, pants: "#F07A2A" }} mood="happy" t={t} p={pose("hold", { turn: 0.2, aR: 30, eR: 110 })} seed={5} tear hold={PHOTO} /></Cell>
  </Shot>
);

const shots: Record<string, React.FC<ShotProps>> = { vote: VoteShot, recap: Recap, proof: Proof, door: DoorShot, play: Play, prison: Prison, hands: HandsShot, list: ListShot, car: CarShot, dinner: Dinner, ask: Ask };
export const Short: React.FC = () => (
  <VShell timeline={TL} name="own8yt" shots={shots} colors={{ ELLA: "#F2B33D", DAD: "#F07A2A", YOU: "#7FE3DD", VERA: "#FF9AA8", WAITRESS: "#A8E6A1" }} bg="#1E2236"
    hud={(t, name) => name === "dinner" && t > at("The bank froze", 0.3) && t < A("She pays.") ? <TopCounter t={t} label="WHAT I CAN SPEND" value={0} moving={false} c="#FF6B6B" /> : null} />
);
