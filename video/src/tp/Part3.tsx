// The tip series, Part 3 (2026-12-24, vote on Part 2: "find the old man"). At school: "Walter didn't vanish. Someone
// took him." Tyler: the cops think it was you. Mia shows you a video from last night: Tyler's dad pulling an old man
// into the bank. Midnight, the back door is open: the dad, a pen and a paper: "Sign it, Dad. Give me the bank." Walter,
// tied to a chair: "Never. When I die, it all goes to the waiter boy." Then Mia's phone rings, loud: "Who's there?"
// Vote: run for help, or save Walter now? Script: episodes/tip3/script.json
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/tip3/timeline.json";
import lips from "../../public/tip3/lips.json";
import { ease, pop } from "../ll/kit";
import { keys, Person, pose, walk, YOU, font, Look } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { TopCounter, Follow, Label, PhoneCard } from "../v2/shortkit";
import { BankLobby, Counter } from "./sets";
import { Hallway, Crowd } from "../tw/sets";

const TL = timeline as Timeline;
const { S, E, F, say } = lines(TL, lips);
export const DURATION = TL.duration;
const YT = React.createContext(false);

const STUDENT: Look = { ...YOU };
const MIA: Look = { skin: "#C98B62", hair: "#2A1D17", hairStyle: "long", top: "#FF8AB0", outfit: "tee", pants: "#3A4A7A", shoes: "#F2F2F2", iris: "#4A3A2A", lashes: true, freckles: true };
const TYLER: Look = { skin: "#F3CDB0", hair: "#E8C25A", hairStyle: "slick", top: "#7A1E2E", outfit: "jacket", under: "#F2F2F2", pants: "#2A2D3C", shoes: "#5A3A22", iris: "#3F7FB8", tall: 1.08 };
const TDAD: Look = { skin: "#F3CDB0", hair: "#B8A060", hairStyle: "slick", top: "#1E2A44", outfit: "suit", under: "#C9A24A", pants: "#1E2A44", shoes: "#0B0B10", iris: "#3F7FB8", tall: 1.12, glasses: true };
const OLD: Look = { skin: "#E9B694", hair: "#D8D8DE", hairStyle: "bald", beard: "#E8E8EE", top: "#3A3F52", outfit: "coat", under: "#E0D6C2", pants: "#3A3F52", shoes: "#1B1E2B", iris: "#4A6A8A", tall: 0.98 };
const NIGHT = "#1A2A5A";

const Part: React.FC = () => (
  <div style={{ position: "absolute", top: 300, left: 36, padding: "10px 30px", borderRadius: 20, background: "#FFD86B", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 62, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 3</div>
);
const Pill: React.FC<{ t: number; at: number; text: string; top: number; c?: string; size?: number }> = ({ t, at, text, top, c = "#FFE14A", size = 54 }) => t < at ? null : (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", transform: `scale(${Math.min(1, pop(t, at))})` }}>
    <span style={{ padding: "8px 26px", borderRadius: 18, background: "rgba(11,14,26,0.9)", border: `5px solid ${c}`, fontFamily: font, fontWeight: 900, fontSize: size, color: c }}>{text}</span>
  </div>
);
// the chair Walter is tied to, drawn over him: seat edge, back posts and three loops of rope
const Ropes: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-90} y={-170} width={14} height={170} fill="#5A3A28" /><rect x={76} y={-170} width={14} height={170} fill="#5A3A28" />
    {[-330, -290, -250].map((ry) => <ellipse key={ry} cx={0} cy={ry} rx={96} ry={14} fill="none" stroke="#C9A26A" strokeWidth={9} />)}
  </g>
);
// the paper the dad wants signed
const Deed: React.FC = () => (
  <g transform="rotate(-8)"><rect x={-40} y={-56} width={80} height={104} rx={4} fill="#F7F3EA" stroke="#8A93A5" strokeWidth={2} />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={-28} y={-40 + i * 16} width={56} height={5} rx={2} fill="#B8C0CC" />)}
    <text x={0} y={-62} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={16} fill="#D9434F">SIGN</text></g>
);
// the security-camera video on Mia's phone: night, the bank's back door, the dad pulling the old man in
const PhoneVideo: React.FC<{ t: number; at: number }> = ({ t, at }) => {
  const q = Math.min(1, Math.max(0, (t - at) / 3.2));
  return (
    <svg viewBox="0 0 600 560" style={{ width: "100%", height: 560, borderRadius: 18, display: "block" }}>
      <rect width={600} height={560} fill="#0E1630" />
      <rect x={360} y={150} width={200} height={370} fill="#3A3F52" /><rect x={380} y={170} width={160} height={350} fill={q > 0.8 ? "#FFE9B8" : "#1B1E2B"} />
      <text x={460} y={130} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={30} fill="#C9A24A">PRICE BANK</text>
      <rect y={520} width={600} height={40} fill="#22283E" />
      <g transform={`translate(${150 + 200 * q} 520) scale(1.7)`}>
        <rect x={-18} y={-150} width={36} height={110} rx={12} fill="#1E2A44" /><circle cx={0} cy={-170} r={24} fill="#F3CDB0" /><rect x={-16} y={-40} width={12} height={40} fill="#1E2A44" /><rect x={4} y={-40} width={12} height={40} fill="#1E2A44" />
        <line x1={-14} y1={-120} x2={-56} y2={-104} stroke="#1E2A44" strokeWidth={12} strokeLinecap="round" />
      </g>
      <g transform={`translate(${60 + 200 * q} 520) scale(1.7) rotate(${8 * Math.sin(t * 8)})`}>
        <rect x={-18} y={-130} width={36} height={94} rx={12} fill="#3A3F52" /><circle cx={0} cy={-150} r={22} fill="#E9B694" /><rect x={-14} y={-36} width={12} height={36} fill="#3A3F52" /><rect x={2} y={-36} width={12} height={36} fill="#3A3F52" />
      </g>
      <circle cx={30} cy={34} r={11} fill="#E25C5C" opacity={Math.sin(t * 6) > 0 ? 1 : 0.2} />
      <text x={52} y={44} fontFamily={font} fontWeight={800} fontSize={30} fill="#FFFFFF">CAM 2 · 11:52 PM</text>
    </svg>
  );
};
// Mia's phone ringing in her hand: yellow waves
const Ring: React.FC<{ t: number; x: number; y: number }> = ({ t, x, y }) => (
  <g transform={`translate(${x} ${y})`}>{[0, 1, 2].map((k) => { const r = 30 + ((t * 90 + k * 30) % 90); return <circle key={k} r={r} fill="none" stroke="#FFE14A" strokeWidth={8} opacity={1 - r / 120} />; })}</g>
);

// 0-1: the school hallway, a police officer's flyer on every phone; you: "Someone took him"; Tyler: "Cops think it was you"
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(900, 700, 1.75), C(900, 690, 1.85)], [S(1) - 0.1, C(1180, 640, 2.3), C(1180, 630, 2.45)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Hallway t={t}>
          <Crowd t={t} n={6} x0={380} x1={1580} y={900} s={0.82} phones mood="shocked" seed={11} />
          <Person x={1240} y={985} look={TYLER} mood="smug" t={t} p={t >= S(1) ? pose("point", { turn: -0.4 }) : pose("hips", { turn: -0.4 })} flip lookX={0.6} {...say(t, "TYLER")} seed={5} />
          <Person x={1020} y={985} look={MIA} mood="worried" t={t} p={pose("phone", { turn: -0.3 })} flip lookX={0.6} seed={3} />
          <Person x={800} y={985} look={STUDENT} mood="determined" t={t} p={pose("hips", { turn: 0.5 })} lookX={0.6} {...say(t, "YOU")} seed={1} />
        </Hallway>
      </VFrame>
      <Part />
      {t >= F(0, 0.3) && t < S(1) && <Label t={t} at={F(0, 0.3)} y={1240} text="WALTER: MISSING 2 DAYS" bg="#FF8A8A" />}
      {t >= F(1, 0.5) && <Label t={t} at={F(1, 0.5)} y={1240} text="SUSPECT #1 = YOU 🚨" bg="#FF8A8A" />}
    </AbsoluteFill>
  );
};
// 2-3: Mia's phone: the security camera video; Mia: "We have to go. Now."
const Clue: React.FC<ShotProps> = ({ t, t1 }) => {
  const showing = t < S(3) - 0.1;
  const cam = cuts(t, [[0, C(920, 640, 2.0), C(920, 630, 2.1)], [S(3) - 0.1, C(1000, 620, 2.3), C(1000, 610, 2.45)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Hallway t={t}>
          <Person x={1060} y={985} look={MIA} mood={showing ? "worried" : "determined"} t={t} p={showing ? pose("phone", { turn: -0.4 }) : pose("point", { turn: -0.3 })} flip lookX={0.6} {...say(t, "MIA")} seed={3} />
          <Person x={860} y={985} look={STUDENT} mood={t >= F(2, 0.5) ? "shocked" : "nervous"} t={t} p={pose({ turn: 0.5 })} lookX={0.6} seed={1} sweat={t >= F(2, 0.6)} />
        </Hallway>
      </VFrame>
      {showing && <PhoneCard t={t} at={S(2) - 0.05} title="📹 Mia · from last night" top={300} h={700} glow="#FF8A8A">
        <PhoneVideo t={t} at={S(2) + 0.6} />
      </PhoneCard>}
      {t >= F(2, 0.62) && showing && <Label t={t} at={F(2, 0.62)} y={1240} text="TYLER'S DAD 😳" bg="#FFD86B" />}
    </AbsoluteFill>
  );
};
// 4-6: midnight, the bank: you and Mia sneak in by the back; the dad, the paper; Walter tied to a chair
const Vault: React.FC<ShotProps> = ({ t, t1 }) => {
  const sneak = Math.min(1, ease(t, 0, S(5)));
  const cam = cuts(t, [[0, C(860, 600, 1.6), C(880, 590, 1.7)], [S(5) - 0.1, C(1140, 540, 2.3), C(1140, 525, 2.5)], [S(6) - 0.1, C(1400, 580, 2.1), C(1400, 565, 2.3)], [F(6, 0.62), C(1180, 600, 1.75), C(1180, 590, 1.85)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} tint={NIGHT} tintO={0.5} filter="brightness(0.75) saturate(0.85)">
        <BankLobby t={t}>
          <Counter x={760} y={1000} w={360} />
          <Person x={1400} y={985} look={OLD} mood={t >= S(6) ? "angry" : "sad"} t={t} p={pose("sit", { turn: -0.3 })} flip lookX={0.6} {...say(t, "WALTER")} seed={9} />
          <Ropes x={1400} y={985} />
          <Person x={1140} y={985} look={TDAD} mood={t >= F(6, 0.62) ? "shocked" : "angry"} t={t} p={pose("holdUp", { turn: 0.4 })} lookX={0.6} {...say(t, "TDAD")} seed={7} hold={<Deed />} />
          <Person x={560 + 140 * sneak} y={985} look={MIA} mood="worried" t={t} p={sneak < 1 ? pose(walk(t * 0.7), { turn: 0.6, y: 30 }) : pose({ turn: 0.6, y: 30 })} lookX={0.6} seed={3} />
          <Person x={720 + 140 * sneak} y={985} look={STUDENT} mood={t >= F(6, 0.62) ? "shocked" : "nervous"} t={t} p={sneak < 1 ? pose(walk(t * 0.7), { turn: 0.6, y: 30 }) : pose({ turn: 0.6, y: 30 })} lookX={0.6} seed={1} />
        </BankLobby>
      </VFrame>
      {t >= F(4, 0.2) && t < S(5) && <Label t={t} at={F(4, 0.2)} y={1240} text="MIDNIGHT · THE BANK 🌙" bg="#9AB8FF" />}
      {t >= F(5, 0.5) && t < S(6) && <Label t={t} at={F(5, 0.5)} y={1240} text="THE BANK = $2.1 BILLION" bg="#6BFFA6" />}
    </AbsoluteFill>
  );
};
// 7-8: Mia's phone rings; the dad spins round: "Who's there?"
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(780, 580, 2.3), C(780, 565, 2.5)], [S(8) - 0.1, C(1140, 520, 2.7), C(1140, 505, 2.95)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} tint={NIGHT} tintO={0.5} filter="brightness(0.75) saturate(0.85)">
        <BankLobby t={t}>
          <Counter x={760} y={1000} w={360} />
          <Person x={1400} y={985} look={OLD} mood="shocked" t={t} p={pose("sit", { turn: -0.3 })} flip lookX={0.6} seed={9} />
          <Ropes x={1400} y={985} />
          <Person x={1140} y={985} look={TDAD} mood={t >= S(8) ? "angry" : "shocked"} t={t} p={t >= S(8) ? pose("point", { turn: 0.4 }) : pose({ turn: 0.4 })} lookX={-0.6} {...say(t, "TDAD")} seed={7} hold={t >= S(8) ? undefined : <Deed />} />
          <Person x={700} y={985} look={MIA} mood="shocked" t={t} p={pose("phone", { turn: 0.6, y: 30 })} lookX={0.6} seed={3} sweat />
          <Person x={860} y={985} look={STUDENT} mood="shocked" t={t} p={pose({ turn: 0.6, y: 30 })} lookX={-0.6} seed={1} sweat />
          {t < S(8) && <Ring t={t} x={740} y={700} />}
        </BankLobby>
      </VFrame>
      {t >= F(7, 0.35) && t < S(8) && <Label t={t} at={F(7, 0.35)} y={1240} text="📱 RING RING" bg="#FFE14A" />}
    </AbsoluteFill>
  );
};
// 9: the vote, options on screen from the first frame; the dad walking toward the counter you hide behind
const End: React.FC<ShotProps> = ({ t, t1 }) => {
  const yt = React.useContext(YT);
  const come = Math.min(1, ease(t, 0, E(9) - S(9)));
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(900, 620, 1.4), C(900, 610, 1.5)]], t1)} tint={NIGHT} tintO={0.5} filter="brightness(0.75) saturate(0.85)">
        <BankLobby t={t}>
          <Person x={1200} y={985} look={OLD} mood="worried" t={t} p={pose("sit", { turn: -0.3 })} flip lookX={0.6} seed={9} />
          <Ropes x={1200} y={985} />
          <Person x={1010 - 50 * come} y={985} look={TDAD} mood="angry" t={t} p={pose(walk(t * 0.6), { turn: -0.5 })} flip lookX={0.6} seed={7} />
          <Person x={600} y={985} look={MIA} mood="shocked" t={t} p={pose({ turn: 0.6, y: 60 })} lookX={-0.6} seed={3} />
          <Person x={750} y={985} look={STUDENT} mood="determined" t={t} p={pose({ turn: 0.6 * Math.sin(t * 1.5), y: 60 })} lookX={0.6 * Math.sin(t * 1.5)} seed={1} />
          <Counter x={660} y={1000} w={360} />
        </BankLobby>
      </VFrame>
      <div style={{ position: "absolute", top: 1180, left: 50, right: 50, display: "flex", gap: 30, fontFamily: font, fontWeight: 900, transform: `scale(${Math.min(1, pop(t, S(9) - 0.15))})` }}>
        {([["RUN FOR HELP 🏃", "#9AB8FF"], ["SAVE WALTER NOW 👴", "#FFD86B"]] as const).map(([l, c]) => <div key={l} style={{ flex: 1, padding: "22px 10px", borderRadius: 30, background: "rgba(11,14,26,0.92)", border: `6px solid ${c}`, textAlign: "center", fontSize: 46, color: "#FFFFFF", lineHeight: 1.0 }}>{l}</div>)}
      </div>
      <Pill t={t} at={F(9, 0.4)} text={yt ? "WHICH ONE WOULD YOU PICK? 👇" : "LIKE THE COMMENT YOU PICK 👇"} top={1430} c="#FFE14A" size={44} />
      <Follow t={t} at={F(9, 0.5)} text={yt ? "Subscribe for Part 4" : "+ Follow for Part 4"} top={110} />
    </AbsoluteFill>
  );
};

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, clue: Clue, vault: Vault, twist: Twist, end: End };
// the HUD: your bank account ($1,000,000) until Walter names you; then "YOU INHERIT" climbs to the bank's $2.1 billion
const will = (t: number) => t >= F(6, 0.45);
const money = (t: number) => will(t) ? keys(t, [[F(6, 0.45), 1000000], [F(6, 0.45) + 0.9, 2100000000]]) : 1000000;
export const Short: React.FC = () => (
  <VShell titles={{}} timeline={TL} name="tip3" shots={shots} colors={{ YOU: "#7FE3DD", MIA: "#FFB3D9", TYLER: "#FF8A8A", TDAD: "#FFD86B", WALTER: "#C9B8FF" }} bg="#14182A"
    hud={(t, scene) => scene === "end" || (scene === "clue" && t < S(3) - 0.1) ? null
      : <TopCounter t={t} label={will(t) ? "YOU INHERIT" : "YOUR BANK ACCOUNT"} value={money(t)} moving={will(t) && t < F(6, 0.45) + 1} c="#6BFFA6" />} />
);
export const ShortYT: React.FC = () => <YT.Provider value><Short /></YT.Provider>;
