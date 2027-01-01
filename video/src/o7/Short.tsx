// GHOST account, own series Part 7 (1080x1920): "My Crush's Dad Doesn't Know I Own His Company (Part 7)".
// The vote said B: leave him in jail (trial 652 vs 14, followers 153 vs 48); top follower comment: "ask Ella first".
// Payoff beat (playbook B): he begs you through the visiting-room glass, you hold up his $1,000,000 bail, his Part 1
// line comes back ("You said I can't even afford her dinner. So it's hers.") and the check goes to Ella, who spends it
// on her own place; the guard drags him back past laughing inmates. New problem: someone paid his bail anyway, from
// your own company's account. Cut inside the hook line (eyes check on Part 6: 0 cuts in the first 3 s).
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/own7/timeline.json";
import lips from "../../public/own7/lips.json";
import timelineYT from "../../public/own7yt/timeline.json";
import lipsYT from "../../public/own7yt/lips.json";
import { ease } from "../ll/kit";
import { Person, pose, mixPose, walk, font, extra, Look, Layer, Grad } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell, LongCtx } from "../v2/vertical";
import { TopCounter, BigWord, HookCard, Follow, Label, Vote } from "../v2/shortkit";
import { Bedroom } from "../tw/sets";
import { ME, ELLA, DAD as RICK, ASSIST } from "../ow/Short";
import { pale, GUARD, Office } from "../o3/Short";
import { UNCLE } from "../o5/Short";
import { CASH } from "../o8/Short";

const TL = timeline as Timeline, TLY = timelineYT as Timeline;
const IG = lines(TL, lips), YTL = lines(TLY, lipsYT);
// shortcut: module-level cut switch (YT = the TikTok/YouTube cut, no vote card), set by each export before it renders; fine while each render shows one composition
let YT = false;
const cur = () => (YT ? YTL : IG);
const S = (i: number) => cur().S(i), F = (i: number, k: number) => cur().F(i, k);
const say = (t: number, who: string) => cur().say(t, who);
export const DURATION = TL.duration, DURATION_YT = TLY.duration;

const ORANGE = "#F07A2A";
const INMATE = (k: number): Look => ({ ...pale(k), top: ORANGE, outfit: "tee", pants: ORANGE, under: undefined });
// the other inmates are nobody we know: never his hair, beard or eyes (they were copies of him until 2026-12-31)
const CON: Look[] = [
  { ...INMATE(0), skin: "#7A4E37", hair: "#17131A", hairStyle: "curly", beard: undefined, iris: "#4A3020" },
  { ...INMATE(0), skin: "#F3C6A6", hair: "#C2572B", hairStyle: "messy", beard: undefined, iris: "#4E7A4A" },
  { ...INMATE(0), skin: "#C98B62", hair: "#2A1D17", hairStyle: "bald", beard: "#2A1D17", iris: "#4A3020" },
];
const JAILER: Look = { ...GUARD, glasses: false, top: "#4E6FA8", outfit: "tee", under: undefined, pants: "#1F2740" };
const Jailer: React.FC<{ x: number; t: number; p: ReturnType<typeof pose> }> = ({ x, t, p }) => <><Person x={x} y={985} look={JAILER} mood="angry" t={t} p={p} seed={31} /><path transform={`translate(${x + 34} 660) scale(1.5)`} d="M0 -14L4 -4L14 -4L6 3L9 13L0 7L-9 13L-6 3L-14 -4L-4 -4Z" fill="#FFD45A" stroke="#0B0E1A" strokeWidth={2} /></>;
const PHONE = <g transform="rotate(-10)"><rect x={-12} y={-40} width={24} height={80} rx={10} fill="#1B1E2B" /></g>;
const CHECK = <g transform="rotate(-6)"><rect x={-62} y={-30} width={124} height={60} rx={5} fill="#E3F2E6" stroke="#0B0E1A" strokeWidth={4} /><text x={0} y={4} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={17} fill="#0B0E1A">$1,000,000</text><line x1={-44} y1={16} x2={36} y2={16} stroke="#0B0E1A" strokeWidth={2} /></g>;
const NEAR = pose("holdBoth", { turn: 0.4 }); // the check in front of his own chest: held out, his arm went through the glass
const CELL = <g transform="rotate(-8)"><rect x={-24} y={-46} width={48} height={86} rx={8} fill="#1B1E2B" /><rect x={-19} y={-40} width={38} height={70} rx={4} fill="#9FD3F0" /></g>;

// the visiting room: cinderblock wall, the glass down the middle (x 960), the counter across the front;
// your side on the left, the inmates' side on the right, other inmates in the booths behind him
const Visit: React.FC<{ t: number; children?: React.ReactNode; back?: React.ReactNode; laugh?: boolean; alone?: boolean }> = ({ t, children, back, laugh, alone }) => (
  <>
    <Layer d={0.4} blur={1.4}>
      <Grad id="visW" x={-200} y={0} w={2320} h={900} from="#9AA1AC" to="#767D8A" />
      {Array.from({ length: 14 }, (_, r) => Array.from({ length: 16 }, (_, i) => <rect key={`${r}-${i}`} x={-200 + i * 150 + (r % 2) * 75} y={r * 64} width={142} height={56} rx={4} fill="#8B929E" opacity={0.7} />))}
      <rect x={-200} y={430} width={2320} height={22} fill="#E9C46A" />
      {[1120, 1300, 1480].map((x, i) => <g key={x}><rect x={x - 70} y={470} width={140} height={330} fill="#5E6672" />{!alone && <Person x={x} y={800} s={0.75} look={CON[i]} mood={laugh ? "laugh" : "neutral"} t={t + i * 0.3} p={pose(laugh ? "holdBoth" : "phone", { turn: -0.4 })} flip seed={70 + i} hold={laugh ? undefined : PHONE} />}</g>)}
      {[440, 620].map((x) => <rect key={x} x={x - 70} y={470} width={140} height={330} fill="#5E6672" />)}
    </Layer>
    <Layer>
      <Grad id="visF" x={-200} y={900} w={2320} h={200} from="#A3A9B3" to="#7C8390" />
      {back}
      {children}
      <rect x={-200} y={940} width={2320} height={110} fill="#4F5663" stroke="#2A2F38" strokeWidth={6} />
      <rect x={934} y={360} width={52} height={590} fill="#BFE6F5" opacity={0.45} />
      <rect x={926} y={360} width={12} height={590} fill="#2A2F38" /><rect x={982} y={360} width={12} height={590} fill="#2A2F38" />
      <rect x={910} y={348} width={100} height={18} rx={4} fill="#2A2F38" />
      {[420, 520, 640].map((y) => <line key={y} x1={944} y1={y + 40} x2={976} y2={y} stroke="#FFFFFF" strokeWidth={5} opacity={0.8} />)}
    </Layer>
  </>
);
const Dad: React.FC<{ t: number; mood?: any; p?: ReturnType<typeof pose>; x?: number; hold?: React.ReactNode; k?: number }> = ({ t, mood = "nervous", p = pose("phone", { turn: -0.4 }), x = 1080, hold = PHONE, k = 0.35 }) => (
  <Person x={x} y={985} look={INMATE(k)} mood={mood} t={t} p={p} flip {...say(t, "DAD")} seed={5} sweat hold={hold} />
);
const Me: React.FC<{ t: number; mood?: any; p?: ReturnType<typeof pose>; hold?: React.ReactNode; x?: number }> = ({ t, mood = "deadpan", p = pose(YT ? "stand" : "phone", { turn: 0.4 }), hold = YT ? null : PHONE, x = 870 }) => (
  <Person x={x} y={985} look={ME} mood={mood} t={t} p={p} {...say(t, "YOU")} seed={1} hold={hold} />
);
const Ella: React.FC<{ t: number; mood?: any; p?: ReturnType<typeof pose>; hold?: React.ReactNode; x?: number }> = ({ t, mood = "sad", p = pose("holdBoth", { turn: 0.4 }), hold, x = 780 }) => (
  <Person x={x} y={985} look={ELLA} mood={mood} t={t} p={p} {...say(t, "ELLA")} seed={3} hold={hold} />
);

// yesterday's live TV: he points at you
export const LiveTV: React.FC<{ t: number; t0: number; t1: number }> = ({ t, t0, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[t0, C(1010, 510, 1.9), C(1010, 495, 2.05)]], t1)}>
      <Office t={t}><Person x={960} y={985} look={RICK} mood="angry" t={t} p={pose("point", { turn: 0.3 })} seed={5} /></Office>
    </VFrame>
    <div style={{ position: "absolute", left: 60, top: 350, padding: "8px 26px", borderRadius: 14, background: "#D9434F", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 52, color: "#FFFFFF" }}>● LIVE</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1300, padding: "16px 0 20px", background: "#D9434F", borderTop: "8px solid #0B0E1A", borderBottom: "8px solid #0B0E1A", textAlign: "center", fontFamily: font, fontWeight: 900, fontSize: 84, color: "#FFFFFF" }}>"THIS KID IS A THIEF!"</div>
  </AbsoluteFill>
);
// ---------- pictures only the TikTok/YouTube cut has ----------
export const BANGS = [0.05, 0.5, 0.86, 1.2]; // his palm hits the glass (tts/mix.py plays a thump on each)
const Print: React.FC<{ t: number }> = ({ t }) => <>{BANGS.map((b, i) => { const k = t - b; return k < 0 ? null : <g key={i} transform={`translate(962 ${612 + (i % 2) * 40 - i * 8})`}>
  <g opacity={0.55}><ellipse rx={15} ry={18} fill="#FFFFFF" />{[-12, -4, 4, 12].map((x) => <ellipse key={x} cx={x} cy={-24 + Math.abs(x) * 0.4} rx={3.6} ry={11} fill="#FFFFFF" />)}</g>
  {k < 0.22 && [0, 60, 120, 180, 240, 300].map((a) => <line key={a} x1={0} y1={-36 - k * 90} x2={0} y2={-52 - k * 130} stroke="#FFFFFF" strokeWidth={5} transform={`rotate(${a})`} />)}
</g>; })}</>;
// the jail from the outside at night: he walks out of the lit door
const JailOut: React.FC<{ t: number; children?: React.ReactNode }> = ({ t, children }) => <>
  <Layer d={0.4} blur={1.4}><Grad id="joS" x={-200} y={0} w={2320} h={900} from="#0E1330" to="#2C3566" /><circle cx={620} cy={250} r={54} fill="#F6F0D0" />{Array.from({ length: 26 }, (_, i) => <circle key={i} cx={(i * 197) % 1920} cy={60 + (i * 83) % 420} r={2.5} fill="#FFFFFF" opacity={0.4 + 0.5 * Math.abs(Math.sin(t * 1.5 + i))} />)}</Layer>
  <Layer>
    <rect x={740} y={330} width={900} height={570} fill="#4A5270" />
    {Array.from({ length: 9 }, (_, q) => Array.from({ length: 7 }, (_, i) => <rect key={`${q}-${i}`} x={744 + i * 130 + (q % 2) * 60} y={334 + q * 64} width={122} height={56} rx={4} fill="#566084" opacity={0.7} />))}
    <rect x={870} y={420} width={420} height={74} rx={10} fill="#1B2140" stroke="#0B0E1A" strokeWidth={6} /><text x={1080} y={472} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={46} fill="#FFFFFF" letterSpacing={4}>COUNTY JAIL</text>
    <rect x={960} y={530} width={240} height={372} fill="#FFE9A8" stroke="#0B0E1A" strokeWidth={8} />
    <Grad id="joF" x={-200} y={895} w={2320} h={220} from="#565E7E" to="#2E3452" /><path d="M 960 900 L 1200 900 L 1330 1080 L 830 1080 Z" fill="#FFE9A8" opacity={0.35} />
    {children}
  </Layer>
</>;
// his company, and the kid in front who owns it
const Company: React.FC<{ t: number; children?: React.ReactNode }> = ({ t, children }) => <>
  <Layer d={0.4} blur={1.4}><Grad id="coS" x={-200} y={0} w={2320} h={900} from="#5E8CDC" to="#D8E9FF" />{[640, 900, 1190].map((x, i) => <ellipse key={x} cx={x + t * 6} cy={150 + (i % 2) * 70} rx={90} ry={26} fill="#FFFFFF" opacity={0.8} />)}</Layer>
  <Layer>
    <rect x={730} y={270} width={460} height={630} fill="#3E5E96" stroke="#0B0E1A" strokeWidth={6} />
    <rect x={715} y={300} width={490} height={84} rx={8} fill="#0B0E1A" /><text x={960} y={360} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={50} fill="#FFFFFF" letterSpacing={3}>VANCE MOTORS</text>
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={752 + (i % 4) * 108} y={404 + Math.floor(i / 4) * 116} width={92} height={98} fill={["#BFE0F6", "#A9CDEA", "#D6ECF8"][i % 3]} />)}
    <Grad id="coF" x={-200} y={895} w={2320} h={220} from="#A9ADBA" to="#787E8E" />
    {children}
  </Layer>
</>;
// somebody in your company, in the dark, sending the money. It's Vera (Part 8 tells); here only the outline
// lit: Part 8 switches the lamp on
export const Traitor: React.FC<{ t: number; at: number; lit?: boolean }> = ({ t, at, lit }) => <>
  <Layer d={0.4} blur={1.4}><Grad id="trW" x={-200} y={0} w={2320} h={1100} from="#1B2350" to="#2B3570" /><rect x={620} y={200} width={760} height={560} fill="#3E4C94" /><circle cx={760} cy={300} r={44} fill="#F6F0D0" opacity={0.9} />{Array.from({ length: 9 }, (_, i) => <rect key={i} x={630 + i * 84} y={520 - (i * 67) % 160} width={66} height={300} fill="#1E2758" />)}<rect x={992} y={200} width={16} height={560} fill="#161C42" /></Layer>
  <Layer>
    {lit && <><circle cx={1000} cy={560} r={330} fill="#FFE9A8" opacity={0.28} /><circle cx={1000} cy={560} r={210} fill="#FFE9A8" opacity={0.3} /></>}
    <g style={lit ? undefined : { filter: "brightness(0)" }}><Person x={1000} y={985} look={ASSIST} mood="smug" t={t} p={pose("write", { turn: 0 })} seed={8} shadow={false} cut={800} /></g>
    <rect x={620} y={800} width={760} height={260} fill="#0C1029" /><rect x={600} y={786} width={800} height={24} rx={6} fill="#161C42" />
    <rect x={880} y={650} width={240} height={140} rx={10} fill="#0B0E1A" stroke="#6BFFA6" strokeWidth={5} opacity={0.98} /><text x={1000} y={712} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={34} fill="#6BFFA6">$1,000,000</text><text x={1000} y={760} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={32} fill="#FFFFFF" opacity={t > at + 0.35 ? 1 : 0.25}>{t > at + 0.35 ? "SENT" : "SEND?"}</text>
  </Layer>
</>;

let HOOK: [string, string] = ["HE TRIED TO STEAL MY $2.4B", "NOW HE NEEDS MY MONEY"];
// 0: he slams his hand on the glass, begging; cut inside the line to your face; 1: wide: the glass between you
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(1) - 0.1) {
    const you = t >= F(0, 0.45);
    return (
      <AbsoluteFill>
        <VFrame t={t} cam={you ? cuts(t, [[F(0, 0.45), C(860, 445, 2.2), C(860, 435, 2.35)]], t1) : cuts(t, [[0, C(YT ? 1095 : 1060, 445, YT ? 1.8 : 2.0), C(YT ? 1095 : 1060, 435, YT ? 1.9 : 2.15)]], t1)}>
          <Visit t={t} alone={YT}><Me t={t} mood={you ? "smug" : "deadpan"} />{YT && <Print t={t} />}<Dad t={t} x={YT ? 1207 : 1080} mood="cry" p={YT ? mixPose(pose("holdBoth", { turn: -0.4 }), pose("reach", { turn: -0.4, aR: 98 }), Math.max(0, ...BANGS.map((b) => 1 - Math.abs(t - b - 0.06) / 0.17))) : pose(you ? "phone" : "holdBoth", { turn: -0.4 })} hold={you && !YT ? PHONE : null} /></Visit>
        </VFrame>
        <HookCard t={t} l1={HOOK[0]} l2={HOOK[1]} c="#6BFFA6" until={S(1) - 0.1} top={300} />
        {!React.useContext(LongCtx).on && <div style={{ position: "absolute", top: YT ? 580 : 1330, left: 60, zIndex: 3, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 7</div>}
      </AbsoluteFill>
    );
  }
  const today = F(1, 0.494);
  if (YT && t < today) return <LiveTV t={t} t0={S(1) - 0.1} t1={t1} />;
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(1) - 0.1, C(970, 590, 1.45), C(970, 580, 1.55)]], t1)}>
        <Visit t={t}><Me t={t} /><Dad t={t} mood="sad" /></Visit>
      </VFrame>
      <Label t={t} at={YT ? today + 0.15 : S(1) + 0.3} y={1250} text="COUNTY JAIL · VISITING ROOM" bg="#9FD3F0" />
      {!YT && <BigWord t={t} at={F(1, 0.6)} text="BEGGING" c="#FFE14A" top={420} size={170} />}
    </AbsoluteFill>
  );
};

// 2: you, the owner: label; 3: the vote card; Ella walks in behind you
const Recap: React.FC<ShotProps> = ({ t, t1 }) => {
  const back = F(2, 0.72), own = F(2, 0.39);
  if (YT && t >= own && t < back) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[own, C(960, 600, 1.3), C(960, 610, 1.42)]], t1)}>
        <Company t={t}><Person x={960} y={985} look={ME} mood="smug" t={t} p={pose("hips", { turn: 0.1 })} seed={1} /></Company>
      </VFrame>
      <Label t={t} at={own - 1} y={1250} text="16 · SECRETLY OWNS HIS COMPANY" bg="#6BFFA6" />
    </AbsoluteFill>
  );
  if (YT && t >= back && t < S(3) - 0.1) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[back, C(965, 570, 1.75), C(965, 560, 1.87)]], t1)} tint="#141A44" tintO={0.35}>
        <Office t={t}><Person x={1090} y={985} look={UNCLE} mood="smug" t={t} p={pose("hold", { turn: -0.4 })} flip seed={12} /><Person x={840} y={985} look={RICK} mood="smug" t={t} p={pose("reach", { turn: 0.4 })} seed={5} hold={CASH} /></Office>
      </VFrame>
      <Label t={t} at={back + 0.1} y={1250} text="$50,000 · THE FAKE HEIR" bg="#FF6B6B" />
    </AbsoluteFill>
  );
  if (t < S(3) - 0.1) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(2) - 0.1, C(900, 560, 1.8), C(900, 545, 1.95)]], t1)}>
        <Visit t={t}><Me t={t} mood="determined" /><Dad t={t} mood="worried" /></Visit>
      </VFrame>
      <Label t={t} at={YT ? 1e9 : S(2) + 0.3} y={1250} text="16 · SECRETLY OWNS HIS COMPANY" bg="#6BFFA6" />
    </AbsoluteFill>
  );
  const w = ease(t, S(3), F(3, 0.8)), k = ease(t, S(3), S(3) + 0.8), bar = (n: number) => `${Math.round((n / 652) * 100 * k)}%`;
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(3) - 0.1, C(888, 590, 1.25), C(888, 580, 1.32)]], t1)}>
        <Visit t={t}><Ella t={t} x={560 + 160 * w} mood="sad" p={w < 1 ? pose(walk(t, 0.8), { turn: 0.4 }) : pose("holdBoth", { turn: 0.4 })} /><Me t={t} /><Dad t={t} mood="shocked" /></Visit>
      </VFrame>
      {!YT && <div style={{ position: "absolute", left: 70, right: 70, top: 1100, borderRadius: 40, background: "#FFFFFF", border: "10px solid #0B0E1A", transform: `scale(${Math.min(1, ease(t, S(3), S(3) + 0.3))}) rotate(-2deg)`, fontFamily: font, fontWeight: 900, padding: "22px 30px" }}>
        <div style={{ fontSize: 38, color: "#6B7390" }}>YOUR VOTE · PART 6</div>
        {([["B  LEAVE HIM IN JAIL", 652, "#6BFFA6"], ["A  PAY HIS BAIL", 14, "#FF6B6B"]] as const).map(([l, n, c]) => (
          <div key={l} style={{ marginTop: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 46, color: "#0B0E1A" }}><span>{l}</span><span>{Math.round(n * k)}</span></div>
            <div style={{ height: 32, borderRadius: 16, background: "#E8E8F0" }}><div style={{ width: bar(n), height: 32, borderRadius: 16, background: c }} /></div>
          </div>
        ))}
        <div style={{ marginTop: 16, fontSize: 40, color: "#C8343F" }}>+ "ASK ELLA FIRST"</div>
      </div>}
    </AbsoluteFill>
  );
};

// 4: he turns on the charm for Ella; 5: you hold up the check; 6: he lunges at the glass
const VisitShot: React.FC<ShotProps> = ({ t, t1 }) => {
  if (YT && t >= F(4, 0.75) && t < S(5) - 0.1) return (
    <VFrame t={t} cam={cuts(t, [[F(4, 0.75), C(790, 480, 2.3), C(790, 470, 2.42)]], t1)}>
      <Visit t={t}><Me t={t} x={905} hold={null} p={pose("stand", { turn: 0.4 })} /><Ella t={t} x={780} mood="sad" /></Visit>
    </VFrame>
  );
  if (YT && t >= F(6, 0.64)) { // the check stops right above the slot
    const k = ease(t, F(6, 0.64), F(6, 0.64) + 0.5);
    return (
      <VFrame t={t} cam={cuts(t, [[F(6, 0.64), C(922, 520, 1.72), C(922, 505, 1.84)]], t1)}>
        <Visit t={t} alone><Me t={t} x={714} mood="smug" p={mixPose(pose("holdUp", { turn: 0.4 }), pose("hold", { turn: 0.4 }), k)} hold={CHECK} /><Dad t={t} x={1105} mood="happy" p={pose("holdBoth", { turn: -0.4 })} hold={null} /></Visit>
      </VFrame>
    );
  }
  if (t < S(5) - 0.1) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(4) - 0.1, C(1040, 530, 2.0), C(1040, 515, 2.15)]], t1)}>
        <Visit t={t}><Ella t={t} x={790} mood="sad" /><Me t={t} hold={null} p={pose("stand", { turn: 0.4 })} /><Dad t={t} mood="happy" p={pose("phone", { turn: -0.4 })} /></Visit>
      </VFrame>
      {!YT && <BigWord t={t} at={F(4, 0.5)} text={"\"I'M YOUR DAD\""} c="#9FD3F0" top={420} size={130} />}
    </AbsoluteFill>
  );
  if (t < S(6) - 0.1) {
    return (
      <AbsoluteFill>
        <VFrame t={t} cam={cuts(t, [[S(5) - 0.1, C(842, 520, 1.7), C(842, 510, 1.82)]], t1)}>
          <Visit t={t}><Ella t={t} x={735} mood="worried" /><Me t={t} mood="deadpan" p={NEAR} hold={CHECK} /><Dad t={t} mood="shocked" /></Visit>
        </VFrame>
        {t >= F(5, 0.35) && (
          <div style={{ position: "absolute", left: 120, right: 120, top: 1270, padding: "18px 20px 24px", borderRadius: 30, background: "#E8F6EA", border: "10px solid #0B0E1A", textAlign: "center", fontFamily: font, fontWeight: 900, transform: `scale(${Math.min(1, ease(t, F(5, 0.35), F(5, 0.35) + 0.25) * 1.15)}) rotate(-2deg)` }}>
            <div style={{ fontSize: 40, color: "#6B7390", letterSpacing: 3 }}>HIS BAIL</div>
            <div style={{ fontSize: 130, color: "#1FA463", lineHeight: 1 }}>$1,000,000</div>
          </div>
        )}
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(6) - 0.1, C(1050, 520, 2.15), C(1040, 505, 2.35)]], t1)}>
        <Visit t={t}><Me t={t} mood="deadpan" p={NEAR} hold={CHECK} /><Dad t={t} x={1070} mood="laugh" p={pose("holdBoth", { turn: -0.4 })} hold={null} /></Visit>
      </VFrame>
      {!YT && <BigWord t={t} at={F(6, 0.4)} text="GIVE IT!" c="#FF6B6B" top={420} size={170} />}
    </AbsoluteFill>
  );
};

// 7: his Part 1 line, quoted, then the check goes to Ella; 8: Ella, check in hand; 9: the guard drags him back,
// the booths laugh; 10: he screams her name through the glass
const Payoff: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(8) - 0.1) {
    const give = ease(t, F(7, 0.6), F(7, 0.85));
    return (
      <AbsoluteFill>
        <VFrame t={t} cam={cuts(t, [[S(7) - 0.1, C(862, 540, 1.6), C(862, 530, 1.7)]], t1)}>
          <Visit t={t}>
            <Me t={t} mood="smug" p={give > 0.5 ? pose("stand", { turn: -0.4 }) : give > 0 ? pose("reach", { turn: -0.4 }) : NEAR} hold={give > 0.5 ? null : CHECK} />
            <Ella t={t} x={690} mood={give > 0.5 ? "shocked" : "sad"} p={pose(give > 0.5 ? "hold" : "holdBoth", { turn: 0.4 })} hold={give > 0.5 ? CHECK : undefined} />
            <Dad t={t} mood={give > 0.5 ? "shocked" : "nervous"} hold={null} p={pose("stand", { turn: -0.4 })} />
          </Visit>
        </VFrame>
        {t < F(7, 0.55) && (
          <div style={{ position: "absolute", left: 80, right: 80, top: 370, padding: "22px 30px", borderRadius: 30, background: "#FBF4E2", border: "8px solid #0B0E1A", fontFamily: font, fontWeight: 900, transform: `scale(${Math.min(1, 0.6 + ease(t, S(7) - 0.1, S(7) + 0.15))}) rotate(2deg)` }}>
            <div style={{ fontSize: 34, color: "#8A6A4C", letterSpacing: 3 }}>HIM, ON HIS PORCH</div>
            <div style={{ fontSize: 60, color: "#0B0E1A", lineHeight: 1.15 }}>"Kid, you can't even afford her dinner."</div>
          </div>
        )}
        {t >= F(7, 0.69) && <BigWord t={t} at={F(7, 0.7)} text="SO IT'S HERS" c="#6BFFA6" top={420} size={150} />}
      </AbsoluteFill>
    );
  }
  if (YT && t >= F(8, 0.64) && t < S(9) - 0.1) return ( // "Far away from you." lands on him
    <VFrame t={t} cam={cuts(t, [[F(8, 0.64), C(1090, 480, 2.2), C(1090, 465, 2.36)]], t1)}>
      <Visit t={t} alone><Dad t={t} x={1090} mood="shocked" hold={null} p={pose("stand", { turn: -0.4 })} k={0.7} /></Visit>
    </VFrame>
  );
  if (t < S(9) - 0.1) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(8) - 0.1, C(800, 520, 2.15), C(800, 505, 2.35)]], t1)}>
        <Visit t={t}><Me t={t} mood="happy" hold={null} p={pose("stand", { turn: -0.2 })} /><Ella t={t} x={672} mood="determined" p={pose("hold", { turn: 0.4 })} hold={CHECK} /></Visit>
      </VFrame>
      <Label t={t} at={F(8, 0.3)} y={1250} text="HER OWN PLACE" bg="#FFE14A" />
    </AbsoluteFill>
  );
  if (t < S(10) - 0.1) {
    const d = ease(t, S(9) + 0.2, t1 > S(10) ? S(10) : t1), past = F(9, 0.5);
    if (YT && t >= past) return ( // "Past every laughing inmate": their faces, him between them
      <AbsoluteFill>
        <VFrame t={t} cam={cuts(t, [[past, C(1310, 540, 2.0), C(1310, 530, 2.1)]], t1)}>
          <Visit t={t} alone back={<><Person x={1185} y={985} look={CON[0]} mood="laugh" t={t} p={pose("holdBoth", { turn: 0.4, lean: 5 })} seed={70} /><Person x={1445} y={985} look={CON[1]} mood="laugh" t={t + 0.4} p={pose("holdBoth", { turn: -0.4, lean: 5 })} flip seed={71} /></>}>
            <Dad t={t} x={1315} mood="cry" hold={null} p={pose("holdBoth", { turn: 0, head: -10 })} />
          </Visit>
        </VFrame>
        <BigWord t={t} at={past + 0.1} text="HA HA HA" c="#FFE14A" top={420} size={160} />
      </AbsoluteFill>
    );
    return (
      <AbsoluteFill>
        <VFrame t={t} cam={cuts(t, [[S(9) - 0.1, C(1130, 590, 1.5), C(1150, 580, 1.6)]], t1)}>
          <Visit t={t} laugh back={<Jailer x={1220 + 120 * d} t={t} p={pose(d > 0 ? walk(t, 0.7) : "stand", { turn: 0.4 })} />}>
            <Me t={t} mood="smug" hold={null} p={pose("hips", { turn: 0.4 })} />
            <Dad t={t} x={1080 + 140 * d} mood="cry" hold={null} p={pose("holdBoth", { turn: -0.4 })} />
          </Visit>
        </VFrame>
        <BigWord t={t} at={F(9, 0.5)} text="HA HA HA" c="#FFE14A" top={420} size={160} />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(10) - 0.1, C(1170, 530, 2.0), C(1180, 515, 2.15)]], t1)}>
        <Visit t={t} laugh back={<Jailer x={1340} t={t} p={pose("stand", { turn: 0.4 })} />}>
          <Dad t={t} x={1220} mood="cry" hold={null} p={pose("reach", { turn: -0.4 })} />
        </Visit>
      </VFrame>
    </AbsoluteFill>
  );
};

// 11: night, your phone buzzes; 12: the news alert; 13: you; 14: the bank screen: your company's account
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  const phone = t >= S(12) - 0.1, own = F(14, 0.68);
  if (YT && t >= own) return <VFrame t={t} cam={cuts(t, [[own, C(1000, 590, 1.75), C(1000, 575, 1.9)]], t1)}><Traitor t={t} at={own} /></VFrame>;
  const out = YT && phone && t < S(13) - 0.1, w = ease(t, S(12) - 0.1, S(12) + 1.9);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={t < S(13) - 0.1 ? cuts(t, [[S(11) - 0.1, C(1060, 640, 1.5), C(1060, 630, 1.6)]], t1) : cuts(t, [[S(13) - 0.1, C(1010, 480, 2.0), C(1010, 470, 2.12)]], t1)}>
        {out ? <JailOut t={t}><Person x={1080 - 40 * w} y={930 + 60 * w} s={0.72 + 0.12 * w} look={RICK} mood="smug" t={t} p={w < 1 ? pose(walk(t, 0.8), { turn: -0.1 }) : pose("hips", { turn: -0.1 })} seed={5} /></JailOut> : <Bedroom t={t} clock="11:47" day="WED" night>
          <Person x={1000} y={985} look={ME} mood={t < S(12) ? "sleepy" : t < S(14) ? "shocked" : "angry"} t={t} p={pose("hold", { turn: 0.2, head: -4, aR: 14, eR: 118 })} {...say(t, "YOU")} seed={1} hold={CELL} />
        </Bedroom>}
      </VFrame>
      {phone && t < S(14) - 0.1 && (
        <div style={{ position: "absolute", left: 90, right: 90, top: 360, padding: "22px 30px", borderRadius: 34, background: "#FFFFFF", border: "8px solid #0B0E1A", fontFamily: font, fontWeight: 900, transform: `scale(${Math.min(1, ease(t, S(12) - 0.1, S(12) + 0.2))})` }}>
          <div style={{ fontSize: 32, color: "#6B7390" }}>NEWS · NOW</div>
          <div style={{ fontSize: 58, color: "#0B0E1A", lineHeight: 1.15 }}>Rick Dawson released. Bail paid in full.</div>
        </div>
      )}
      {t >= S(14) - 0.1 && (
        <div style={{ position: "absolute", left: 90, right: 90, top: 340, padding: "22px 30px", borderRadius: 34, background: "#FFFFFF", border: "10px solid #D9434F", fontFamily: font, fontWeight: 900, transform: `scale(${Math.min(1, ease(t, S(14) - 0.1, S(14) + 0.2))}) rotate(-2deg)` }}>
          <div style={{ fontSize: 34, color: "#6B7390" }}>BAIL PAYMENT · $1,000,000</div>
          <div style={{ fontSize: 34, color: "#6B7390", marginTop: 14 }}>PAID FROM</div>
          <div style={{ fontSize: 62, color: "#D9434F", lineHeight: 1.1 }}>YOUR COMPANY · MAIN ACCOUNT</div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// 15: the vote rides the last story shot: you, phone in hand, at night
const End: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    {YT && t < F(15, 0.41) ? <VFrame t={t} cam={cuts(t, [[0, C(1000, 565, 1.6), C(1000, 560, 1.68)]], t1)}><Traitor t={t} at={0} /></VFrame>
    : YT && t < F(15, 0.75) ? <VFrame t={t} cam={cuts(t, [[F(15, 0.41), C(1072, 520, 1.7), C(1072, 510, 1.78)]], t1)}><JailOut t={t}><Person x={1050} y={990} s={0.84} look={RICK} mood="smug" t={t} p={pose("hips", { turn: -0.1 })} seed={5} /></JailOut></VFrame>
    : <VFrame t={t} cam={YT ? cuts(t, [[F(15, 0.75), C(1010, 470, 2.0), C(1010, 462, 2.08)]], t1) : cuts(t, [[0, C(1040, 600, 1.7), C(1040, 590, 1.8)]], t1)}>
      <Bedroom t={t} clock="11:48" day="WED" night>
        <Person x={1000} y={985} look={ME} mood="determined" t={t} p={pose("hold", { turn: 0.2, aR: 14, eR: 118 })} seed={1} hold={CELL} />
      </Bedroom>
    </VFrame>}
    <Vote t={t} at={S(15) - 0.1} a={["FIND THE TRAITOR", "in your company"]} b={["MAKE HER DAD TALK", "who paid him?"]} top={330} />
    <Follow t={t} at={F(15, 0.6)} text="+ Follow for Part 8" top={1430} />
  </AbsoluteFill>
);

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, recap: Recap, visit: VisitShot, payoff: Payoff, twist: Twist, end: End };
const Main: React.FC = () => (
  <VShell titles={{ recap: "PREVIOUSLY", twist: "THAT NIGHT" }} timeline={YT ? TLY : TL} name={YT ? "own7yt" : "own7"} shots={shots} colors={{ ELLA: "#F2B33D", DAD: "#F07A2A", YOU: "#7FE3DD" }} bg="#2A2F38"
    hud={(t) => <TopCounter t={t} label="WHAT I OWN" value={2400000000} moving={false} c="#6BFFA6" />} />
);
// shortcut: a module-level card, set by each export before it renders; fine while each render shows one composition
export const Short: React.FC = () => { YT = false; HOOK = ["HE TRIED TO STEAL MY $2.4B", "NOW HE NEEDS MY MONEY"]; return <Main />; };
export const ShortFollow: React.FC = () => { YT = false; HOOK = ["YOU VOTED: JAIL", "ELLA GETS A SAY"]; return <Main />; };
export const ShortYT: React.FC = () => { YT = true; HOOK = ["HE TRIED TO ROB ME", "NOW I CAN FREE HIM"]; return <Main />; };
