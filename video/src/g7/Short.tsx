// GHOST Part 7 (1080x1920): vote B won (tell the truth on camera, tonight; 37 to 2). Dramatic irony: you're live and
// celebrating; the viewer sees Zoe alone at her birthday table, watching, and Jace moving in. Beat map: masked live,
// "I have $12" (0-1) -> recap (2) -> Super Chats: $5, $50, $1,000 -> $90,000 in 1 hour; "thank you" (3-5) -> 8 PM Friday:
// Zoe alone at the $800 table, watching your live (6-8) -> Jace sits down: "He's not coming"; Jace paid the $800 (9-10)
// -> A/B vote, both lead on.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/ghost7/timeline.json";
import lips from "../../public/ghost7/lips.json";
import timelineYT from "../../public/ghost7yt/timeline.json";
import lipsYT from "../../public/ghost7yt/lips.json";
import { ease } from "../ll/kit";
import { Person, pose, font, Layer, Grad, Bloom, Dust } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell, LongCtx } from "../v2/vertical";
import { PlusMoney, TopCounter, BigWord, HookCard, Follow, PhoneCard, Label, Vote } from "../v2/shortkit";
import { Bedroom, T, PhoneUp } from "../tw/sets";
import { ME, ZOE, JACE, Mask } from "../gh/Short";

// a fancy restaurant at night: dark wood, gold lamps, window onto the city, a candle-lit table for 2 (subject plane)
export const Restaurant: React.FC<{ t: number; children?: React.ReactNode; fg?: React.ReactNode; name?: string }> = ({ t, children, fg, name = "LUMIÈRE" }) => (
  <>
    <Layer d={0.6} blur={1.8}>
      <Grad id="resW" x={-200} y={0} w={2320} h={1000} from="#2A1612" to="#4A2A20" />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-200 + i * 200} y={420} width={180} height={580} rx={8} fill="#3A2018" stroke="#5A3424" strokeWidth={6} />)}
      <rect x={-200} y={400} width={2320} height={20} fill="#C9A24A" />
      <g transform="translate(640 90)"><rect width={640} height={290} rx={12} fill="#1B1210" /><Grad id="resWin" x={14} y={14} w={612} h={262} from="#0F1A3A" to="#2A3466" rx={6} />
        {Array.from({ length: 14 }, (_, k) => <rect key={k} x={30 + k * 42} y={150 + (k % 4) * 22} width={30} height={130 - (k % 4) * 22} fill="#151C38" />)}
        {Array.from({ length: 22 }, (_, k) => <circle key={k} cx={40 + (k * 61) % 580} cy={170 + (k * 37) % 90} r={4} fill="#FFD98A" opacity={0.6 + 0.4 * Math.sin(t * 2 + k)} />)}</g>
      <g transform="translate(960 40)"><T x={0} y={0} s={40} w={900} c="#E8C46A" ls={8}>{name}</T></g>
      {[260, 1660].map((x) => <g key={x}><line x1={x} y1={0} x2={x} y2={180} stroke="#C9A24A" strokeWidth={5} /><path d={`M ${x - 60} 230 L ${x + 60} 230 L ${x + 30} 180 L ${x - 30} 180 Z`} fill="#E8C46A" /><Bloom x={x} y={240} r={280} color="#FFD27A" o={0.45} /></g>)}
    </Layer>
    <Layer>
      <Grad id="resF" x={-200} y={780} w={2320} h={320} from="#3A2218" to="#1E120C" />
      {children}
    </Layer>
    <Layer d={1.25} blur={4}><Dust t={t} n={12} color="#FFE6A0" o={0.35} />{fg}</Layer>
  </>
);
// the table in front of the sitter: white cloth, candle, two glasses, a phone; draw it after the people
export const Table: React.FC<{ t: number; x: number; y: number }> = ({ t, x, y }) => (
  <g>
    <rect x={x - 230} y={y - 150} width={460} height={34} rx={10} fill="#FBFAF5" />
    <path d={`M ${x - 230} ${y - 120} L ${x + 230} ${y - 120} L ${x + 250} ${y + 20} L ${x - 250} ${y + 20} Z`} fill="#F1EEE4" />
    <rect x={x - 12} y={y - 230} width={24} height={80} rx={6} fill="#FFF4D0" />
    <ellipse cx={x} cy={y - 248 + Math.sin(t * 9) * 3} rx={10} ry={20} fill="#FFB347" /><Bloom x={x} y={y - 248} r={160} color="#FFC870" o={0.5} />
    {[-140, 140].map((d) => <g key={d}><path d={`M ${x + d - 22} ${y - 230} L ${x + d + 22} ${y - 230} L ${x + d + 10} ${y - 190} L ${x + d - 10} ${y - 190} Z`} fill="#D8E8F2" opacity={0.8} /><line x1={x + d} y1={y - 190} x2={x + d} y2={y - 152} stroke="#D8E8F2" strokeWidth={5} /></g>)}
  </g>
);
export const Chair: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g><rect x={x - 70} y={y - 330} width={140} height={260} rx={30} fill="#6A1E2A" stroke="#3A0E14" strokeWidth={6} /><rect x={x - 90} y={y - 90} width={180} height={40} rx={12} fill="#7A2632" /></g>
);

// the live stream's chat: messages scroll up (screen space)
const CHAT = ["LMAOOO 💀", "respect fr", "W GHOST", "bro is broke 😭", "IRS got him", "honesty 🙌", "we got you", "sending $$$", "goat behavior", "realest youtuber"];
export const Chat: React.FC<{ t: number; at: number }> = ({ t, at }) => {
  if (t < at) return null;
  const n = Math.min(CHAT.length, Math.floor((t - at) * 3) + 1);
  return (
    <div style={{ position: "absolute", left: 40, bottom: 430, width: 470, display: "flex", flexDirection: "column", gap: 10, fontFamily: font, zIndex: 2 }}>
      {CHAT.slice(Math.max(0, n - 4), n).map((m, i) => <div key={m} style={{ padding: "10px 20px", borderRadius: 18, background: "rgba(11,14,26,0.78)", color: "#FFFFFF", fontSize: 38, fontWeight: 800, opacity: 0.6 + i * 0.13 }}><span style={{ color: ["#7FE3DD", "#FFE14A", "#F7A8C8", "#9FD3F0"][(n - 4 + i + 8) % 4] }}>@fan{(n + i) * 37 % 900}</span> {m}</div>)}
    </div>
  );
};
// LIVE badge + viewer count (screen space)
export const Live: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: "absolute", top: 300, right: 50, display: "flex", gap: 14, fontFamily: font, zIndex: 2 }}>
    <div style={{ padding: "8px 22px", borderRadius: 12, background: "#E53935", color: "#FFF", fontSize: 50, fontWeight: 900, opacity: 0.75 + 0.25 * Math.sin(t * 6) }}>● LIVE</div>
    <div style={{ padding: "8px 22px", borderRadius: 12, background: "rgba(11,14,26,0.8)", color: "#FFF", fontSize: 50, fontWeight: 900 }}>👁 5.2M</div>
  </div>
);
// Super Chat cards stacking in (screen space)
const SC: [number, string, string][] = [[5, "#1E88E5", "@lilfan"], [50, "#00BFA5", "@mike.j"], [1000, "#E53935", "@richkid99"], [500, "#FF8F00", "@zara"], [2000, "#E53935", "@anon"]];
const Supers: React.FC<{ t: number; at: number; every: number; until: number }> = ({ t, at, every, until }) => t < at || t > until ? null : (
  <div style={{ position: "absolute", top: 430, left: 90, right: 90, display: "flex", flexDirection: "column", gap: 16, fontFamily: font, zIndex: 2 }}>
    {SC.map(([v, c, u], i) => t < at + i * every ? null : <div key={u} style={{ borderRadius: 18, background: c, color: "#FFF", padding: "16px 28px", fontSize: 50, fontWeight: 900, display: "flex", justifyContent: "space-between", transform: `scale(${Math.min(1, ease(t, at + i * every, at + i * every + 0.2))})` }}><span>{u}</span><span>${v.toLocaleString("en-US")}</span></div>)}
  </div>
);

const make = (TL: Timeline, lp: Parameters<typeof lines>[1], yt: boolean, hook: [string, string] = ["I TOLD 5 MILLION", "PEOPLE I'M BROKE"], alt = false) => {
const { S, F, say } = lines(TL, lp);
// GHOST's bank: $12, then the Super Chats pile up to $90,012 during line 4
const bank = (t: number) => 12 + Math.round(90000 * ease(t, S(3) + 0.3, S(5) - 0.2));
const Part: React.FC<{ t: number }> = ({ t }) => React.useContext(LongCtx).on || t > S(1) - 0.1 ? null : (
  <div style={{ position: "absolute", top: 300, left: 50, zIndex: 3, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 7</div>
);
const masked = <Mask />;

// 0-5: your bedroom, mask on, live: "I have $12", the recap, the Super Chats, "thank you"
const Stream: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(900, 520, 1.9), C(900, 510, 2.05)], [S(1) - 0.1, C(880, 560, 2.0), C(880, 550, 2.15)], [S(2) - 0.1, C(940, 600, 1.7), C(940, 590, 1.85)], [S(3) - 0.1, C(900, 390, 1.6), C(900, 380, 1.7)], [S(5) - 0.1, C(880, 520, 2.0), C(880, 510, 2.15)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} tint="#3A2A7A" tintO={0.12}>
        <Bedroom t={t} clock="8:04" day="FRI" night>
          <g transform="translate(1110 985)"><line x1={0} y1={0} x2={0} y2={-420} stroke="#1B1E2B" strokeWidth={8} /><circle cx={0} cy={-470} r={70} fill="none" stroke="#FFF4D0" strokeWidth={16} /><g transform="translate(0 -440)"><PhoneUp /></g><Bloom x={0} y={-470} r={260} color="#FFF4D0" o={0.4} /></g>
          <Person x={880} y={985} look={ME} mood={t < S(5) ? "nervous" : "happy"} t={t} p={pose(t >= S(5) ? "cheer" : t >= S(1) && t < S(2) ? "shrug" : "stand", { turn: 0.4 })} seed={1} face={masked} />
        </Bedroom>
      </VFrame>
      <Live t={t} />
      <HookCard t={t} l1={hook[0]} l2={hook[1]} c="#FF8A8A" until={S(1) - 0.1} top={390} />
      <Part t={t} />
      {t >= S(1) - 0.05 && t < S(2) - 0.05 && <BigWord t={t} at={F(1, 0.6)} text="$12" c="#FF6B6B" top={430} size={240} />}
      {t >= S(2) && t < S(3) && <BigWord t={t} at={S(2) + 0.2} text={yt ? "THE TRUTH" : "YOU VOTED B"} c="#FFE14A" top={430} size={120} />}
      {t >= S(1) && t < S(3) && <Chat t={t} at={S(1) + 0.3} />}
      <Supers t={t} at={S(3) + 0.2} every={(S(5) - S(3) - 0.6) / 5} until={S(5) - 0.1} />
      {t >= S(4) && t < S(5) && <PlusMoney t={t} at={F(4, 0.7)} text="$90,000" y={1150} />}
      {t >= S(5) && <Label t={t} at={S(5) + 0.2} y={1250} text="GHOST · $90,012 IN 1 HOUR" bg="#7FE3DD" />}
    </AbsoluteFill>
  );
};

// 6-10: the restaurant. Zoe alone at the table, watching your live; Jace sits down and pays the $800
const Dinner: React.FC<ShotProps> = ({ t, t1 }) => {
  const jace = t >= S(9) - 0.2;
  const cam = cuts(t, [[0, C(960, 640, 1.5), C(960, 630, 1.6)], [S(7) - 0.1, C(920, 600, 1.9), C(920, 590, 2.05)], [S(8) - 0.1, C(960, 620, 1.6), C(960, 610, 1.7)], [S(9) - 0.1, C(1010, 620, 1.6), C(1010, 610, 1.7)], [S(10) - 0.1, C(1040, 600, 1.8), C(1040, 590, 1.95)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.05)">
        <Restaurant t={t}>
          <Chair x={860} y={1060} />
          <Chair x={1160} y={1060} />
          <Person x={860} y={1060} look={ZOE} mood={t < S(9) ? "sad" : t < S(10) ? "shocked" : "nervous"} t={t} p={pose("sit", t < S(9) ? { aR: 70, eR: 80, turn: 0.4 } : { turn: 0.4 })} hold={t < S(9) ? <PhoneUp /> : undefined} {...say(t, "ZOE")} seed={3} shadow={false} />
          {jace && <Person x={1160} y={1060} look={JACE} mood="smug" t={t} p={pose("sit", { turn: -0.4 })} flip {...say(t, "JACE")} seed={9} shadow={false} />}
          <Table t={t} x={1010} y={1100} />
        </Restaurant>
      </VFrame>
      {t < S(7) && <BigWord t={t} at={F(6, 0.5)} text="8 PM · FRIDAY" c="#F7A8C8" top={420} size={120} />}
      {t < S(7) && <Label t={t} at={S(6) + 0.3} y={1250} text="ZOE'S BIRTHDAY DINNER" bg="#F7A8C8" />}
      {t >= S(8) && t < S(9) - 0.1 && <PhoneCard t={t} at={S(8) + 0.1} title="Zoe's phone · YouTube" top={430} glow="#E53935">
        <div style={{ fontSize: 52, fontWeight: 900, color: "#E53935", marginTop: 14 }}>● LIVE · GHOST</div>
        <div style={{ fontSize: 46, fontWeight: 800, color: "#0B0E1A", marginTop: 10 }}>"I have 12 dollars"</div>
        <div style={{ marginTop: 16, height: 300, borderRadius: 14, background: "#2A2F55", display: "flex", alignItems: "center", justifyContent: "center", gap: 30 }}>
          <svg viewBox="-115 -85 230 175" style={{ width: 300, height: 230 }}><Mask /></svg>
          <div style={{ fontSize: 110, fontWeight: 900, color: "#FF6B6B" }}>$12</div>
        </div>
        <div style={{ fontSize: 40, fontWeight: 800, color: "#6B7390", marginTop: 12 }}>5.2M watching · 8:12 PM</div>
      </PhoneCard>}
      {jace && t < S(10) && <Label t={t} at={S(9) + 0.2} y={1250} text="JACE · UNINVITED" bg="#FF8A8A" />}
      {t >= S(10) && <div style={{ position: "absolute", top: 420, left: 240, right: 240, padding: "26px 34px", background: "#FBFAF5", border: "5px solid #0B0E1A", borderRadius: 10, fontFamily: font, transform: `rotate(3deg) scale(${Math.min(1, ease(t, S(10), S(10) + 0.3))})` }}>
        <div style={{ fontSize: 34, fontWeight: 900, color: "#0B0E1A", letterSpacing: 4 }}>LUMIÈRE · TABLE 7</div>
        <div style={{ fontSize: 120, fontWeight: 900, color: "#0B0E1A" }}>$800</div>
        <div style={{ fontSize: 56, fontWeight: 900, color: "#C8343F", transform: "rotate(-6deg)", border: "5px solid #C8343F", display: "inline-block", padding: "2px 18px" }}>PAID · JACE</div>
      </div>}
    </AbsoluteFill>
  );
};

// 11: the vote, over Zoe and Jace at the table (you're still live and have no idea)
const End: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(1010, 600, 1.9), C(1010, 590, 2.1)]], t1)} filter="brightness(0.8)">
      <Restaurant t={t}>
        <Chair x={860} y={1060} /><Chair x={1160} y={1060} />
        <Person x={860} y={1060} look={ZOE} mood="nervous" t={t} p={pose("sit", { turn: 0.4 })} seed={3} shadow={false} />
        <Person x={1160} y={1060} look={JACE} mood="smug" t={t} p={pose("sit", { turn: -0.4 })} flip seed={9} shadow={false} />
        <Table t={t} x={1010} y={1100} />
      </Restaurant>
    </VFrame>
    <Vote t={t} at={S(11) + 0.2} a={alt ? ["RUN THERE", "5M still watching"] : ["RUN THERE", "still live"]} b={alt ? ["BUY THE RESTAURANT", "with the $90,000"] : ["BUY THE RESTAURANT", "the whole place"]} top={360} />
    <Follow t={t} at={F(11, 0.55)} text={yt ? "Subscribe for Part 8" : alt ? "+ Follow · Part 8 tomorrow" : "+ Follow for Part 8"} top={690} />
  </AbsoluteFill>
);

const shots: Record<string, React.FC<ShotProps>> = { hook: Stream, recap: Stream, money: Stream, zoe: Dinner, jace: Dinner, end: End };
const Short: React.FC = () => (
  <VShell titles={{ zoe: "MEANWHILE" }} timeline={TL} name={yt ? "ghost7yt" : "ghost7"} shots={shots} colors={{ ZOE: "#F7A8C8", YOU: "#7FE3DD", JACE: "#FF8A8A" }} bg="#2A1612"
    hud={(t) => <TopCounter t={t} label="GHOST · BANK" value={bank(t)} moving={t > S(3) && t < S(5)} c="#7FE3DD" />} />
);
return Short;
};
export const Short = make(timeline as Timeline, lips, false);
export const ShortTrial = make(timeline as Timeline, lips, false, ["MY FANS SENT ME", "$90,000 IN 1 HOUR"]);
export const ShortFollow = make(timeline as Timeline, lips, false, ["I WENT LIVE BROKE", "SHE WAS WATCHING"], true);
export const DURATION = (timeline as Timeline).duration;
export const ShortYT = make(timelineYT as Timeline, lipsYT, true);
export const DURATION_YT = (timelineYT as Timeline).duration;
