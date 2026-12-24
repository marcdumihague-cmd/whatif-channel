// New misterwhatif Part 1 (2026-12-24): "I Found $1,000,000 In My Locker". Brad (rich kid) shoves you into your locker:
// "Move, broke boy." The door pops open and cash pours out at Lena's feet: $1,000,000 and a note with your name on it:
// "To the kindest kid in school." Brad: "That's my dad's money. He stole it!" The principal: "Brad's family pays for
// this school. Hand it over." Then Brad rips up your note: "Thanks for the million, broke boy." Vote (targets Brad):
// steal it back, or expose him? Script: episodes/locker1/script.json; plan: research/next-part1-plan-2026-12-24.md
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/locker1/timeline.json";
import lips from "../../public/locker1/lips.json";
import { ease, pop } from "../ll/kit";
import { keys, Person, pose, YOU, font, Look, walk, GroundShadow } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { TopCounter, Follow, Label, PhoneCard } from "../v2/shortkit";
import { Hallway, Crowd } from "../tw/sets";

const TL = timeline as Timeline;
const { S, E, F, say } = lines(TL, lips);
export const DURATION = TL.duration;
const YT = React.createContext(false);

const LENA: Look = { skin: "#F6D2BC", hair: "#E8C25A", hairStyle: "pony", top: "#8A5ACF", outfit: "tee", pants: "#3A4A7A", shoes: "#F2F2F2", iris: "#3F7FB8", lashes: true, freckles: true };
const BRAD: Look = { skin: "#E9B694", hair: "#2A1D17", hairStyle: "slick", top: "#C0413A", outfit: "jacket", under: "#F2F2F2", pants: "#2A2D3C", shoes: "#F2F2F2", iris: "#4A3A2A", tall: 1.1 };
const PRINC: Look = { skin: "#8A5A40", hair: "#B8B8C2", hairStyle: "buzz", top: "#4A505E", outfit: "suit", under: "#DDE2EA", pants: "#4A505E", shoes: "#0B0B10", iris: "#4A3A2A", tall: 1.12, glasses: true };

const Part: React.FC = () => (
  <div style={{ position: "absolute", top: 300, left: 36, padding: "10px 30px", borderRadius: 20, background: "#FFD86B", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 62, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 1</div>
);
const Pill: React.FC<{ t: number; at: number; text: string; top: number; c?: string; size?: number }> = ({ t, at, text, top, c = "#FFE14A", size = 54 }) => t < at ? null : (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", transform: `scale(${Math.min(1, pop(t, at))})` }}>
    <span style={{ padding: "8px 26px", borderRadius: 18, background: "rgba(11,14,26,0.9)", border: `5px solid ${c}`, fontFamily: font, fontWeight: 900, fontSize: size, color: c }}>{text}</span>
  </div>
);
const Brick: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-30} y={-12} width={60} height={24} rx={3} fill="#5FB878" stroke="#2E6B40" strokeWidth={2} /><rect x={-8} y={-12} width={16} height={24} fill="#E8D9A0" /></g>
);
// your locker, front and close (world space; x = its middle, y = the floor); open 0..1 swings the door out to the left;
// inside: a wall of cash bricks and an envelope with YOUR name
const Locker: React.FC<{ x: number; y: number; open: number; empty?: boolean }> = ({ x, y, open, empty }) => (
  <g transform={`translate(${x} ${y})`}>
    <GroundShadow x={0} y={4} rx={140} />
    <rect x={-110} y={-700} width={220} height={700} rx={8} fill="#2F6A9E" />
    <rect x={-96} y={-686} width={192} height={672} fill="#1B2A44" />
    {!empty && open > 0 && Array.from({ length: 21 }, (_, i) => <Brick key={i} x={-62 + (i % 3) * 62} y={-560 + Math.floor(i / 3) * 30} />)}
    {!empty && open > 0 && <g transform="translate(0 -610)"><rect x={-60} y={-30} width={120} height={60} rx={4} fill="#F7F3EA" stroke="#C9BEA4" strokeWidth={3} /><text y={10} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={22} fill="#D9434F">YOU</text></g>}
    <g transform={`translate(-110 0) scale(${1 - 1.15 * open} 1)`}>
      <rect x={0} y={-700} width={220} height={700} rx={8} fill="#4A8BC6" stroke="#2F6A9E" strokeWidth={4} />
      {[0, 1, 2, 3].map((k) => <line key={k} x1={40} y1={-660 + k * 14} x2={180} y2={-660 + k * 14} stroke="#1B1E2B" strokeWidth={4} opacity={0.35} />)}
      <rect x={180} y={-380} width={16} height={56} rx={6} fill="#E9ECF2" />
      <text x={110} y={-520} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={40} fill="#FFFFFF" opacity={0.8}>117</text>
    </g>
  </g>
);
// cash pouring out onto the floor: bricks fall in a stream from the locker and pile up in a mound
const Spill: React.FC<{ t: number; from: number; x: number; y: number }> = ({ t, from, x, y }) => {
  if (t < from) return null;
  return <g>{Array.from({ length: 30 }, (_, i) => {
    const t0 = from + i * 0.04, q = Math.min(1, Math.max(0, (t - t0) / 0.45));
    if (t < t0) return null;
    const ex = x - 260 + (i * 97) % 520, ey = y - 14 - Math.floor(i / 8) * 20;
    return <Brick key={i} x={x + (ex - x) * q} y={y - 480 + (ey - y + 480) * q * q} r={(i * 37) % 60 - 30 + (1 - q) * 300} />;
  })}</g>;
};
// the note, ripped: two halves flying apart and falling
const RippedNote: React.FC<{ t: number; at: number; x: number; y: number }> = ({ t, at, x, y }) => {
  const q = Math.max(0, t - at);
  return <g>{[-1, 1].map((d) => <g key={d} transform={`translate(${x + d * (10 + q * 90)} ${y + q * q * 260}) rotate(${d * (10 + q * 120)})`}>
    <rect x={d < 0 ? -50 : 0} y={-34} width={50} height={68} fill="#F7F3EA" stroke="#C9BEA4" strokeWidth={2} /><rect x={d < 0 ? -40 : 6} y={-20} width={34} height={5} fill="#B8C0CC" /><rect x={d < 0 ? -40 : 6} y={-6} width={30} height={5} fill="#B8C0CC" /></g>)}</g>;
};
const Bag: React.FC = () => (
  <g><rect x={-60} y={-50} width={120} height={60} rx={20} fill="#2A2D3C" /><path d="M -30 -50 Q 0 -90 30 -50" stroke="#2A2D3C" strokeWidth={10} fill="none" /><text y={-12} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={30} fill="#6BFFA6">$</text></g>
);

const LX = 1060; // your locker
// 0-2: Brad shoves you into your locker; it pops open; the cash pours out at Lena's feet; the envelope with YOUR name
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const shove = 0.35, open = Math.min(1, ease(t, shove + 0.1, shove + 0.45)), spill = shove + 0.4;
  const cam = cuts(t, [[0, C(960, 640, 1.5), C(970, 630, 1.6)], [S(1) - 0.1, C(1220, 680, 2.1), C(1220, 670, 2.25)], [S(2) - 0.1, C(LX, 560, 2.3), C(LX, 545, 2.5)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Hallway t={t}>
          <Locker x={LX} y={985} open={open} />
          <Spill t={t} from={spill} x={LX + 60} y={985} />
          <Person x={1290} y={985} look={LENA} mood={t >= S(1) ? "shocked" : "worried"} t={t} p={t >= S(1) ? pose("reach", { turn: -0.3 }) : pose({ turn: -0.3 })} flip lookX={0.6} {...say(t, "LENA")} seed={3} />
          <Person x={880 - 40 * Math.min(1, ease(t, shove, shove + 0.2))} y={985} look={YOU} mood={t >= spill + 0.3 ? "shocked" : "nervous"} t={t} p={pose({ turn: 0.4, y: t < spill ? 6 : 0 })} lookX={0.6} seed={1} />
          <Person x={700} y={985} look={BRAD} mood={t >= spill + 0.3 ? "shocked" : "smug"} t={t} p={t < shove + 0.3 ? pose("reach", { turn: 0.5 }) : pose("hips", { turn: 0.5 })} lookX={0.6} {...say(t, "BRAD")} seed={5} />
        </Hallway>
      </VFrame>
      <Part />
      {t >= F(2, 0.55) && <Label t={t} at={F(2, 0.55)} y={1240} text="YOUR NAME ON IT 😳" bg="#FFD86B" />}
    </AbsoluteFill>
  );
};
// 3: the note in your hands
const Note: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(980, 640, 2.0), C(980, 630, 2.1)]], t1)}>
      <Hallway t={t}>
        <Locker x={LX} y={985} open={1} empty />
        <Spill t={t} from={-5} x={LX + 60} y={985} />
        <Person x={1290} y={985} look={LENA} mood="love" t={t} p={pose({ turn: -0.3 })} flip lookX={0.6} seed={3} />
        <Person x={860} y={985} look={YOU} mood="happy" t={t} p={pose("holdUp", { turn: 0.4 })} lookX={0.6} {...say(t, "YOU")} seed={1} />
      </Hallway>
    </VFrame>
    <PhoneCard t={t} at={S(3) - 0.1} title="✉️ For: YOU" top={330} h={440} glow="#FFD86B">
      <div style={{ fontFamily: font, fontWeight: 900, fontSize: 64, color: "#0B0E1A", textAlign: "center", marginTop: 30, lineHeight: 1.2 }}>To the kindest kid in school 💛</div>
    </PhoneCard>
  </AbsoluteFill>
);
// 4-5: Brad points at you: "my dad's money"; the principal walks in, hand out
const Claim: React.FC<ShotProps> = ({ t, t1 }) => {
  const inn = Math.min(1, ease(t, S(5) - 0.6, S(5) + 0.8));
  const cam = cuts(t, [[0, C(810, 600, 2.0), C(810, 590, 2.15)], [S(5) - 0.1, C(1320, 600, 1.9), C(1320, 590, 2.0)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Hallway t={t}>
          <Crowd t={t} n={5} x0={380} x1={1580} y={900} s={0.82} phones mood="shocked" seed={11} />
          <Locker x={LX} y={985} open={1} empty />
          <Spill t={t} from={-5} x={LX + 60} y={985} />
          <Person x={1660 - 260 * inn} y={985} look={PRINC} mood="angry" t={t} p={inn < 1 ? pose(walk(t), { turn: -0.6 }) : pose("reach", { turn: -0.4 })} flip lookX={0.6} {...say(t, "PRINCIPAL")} seed={8} />
          <Person x={1250} y={985} look={LENA} mood="worried" t={t} p={pose({ turn: -0.3 })} flip lookX={0.6} seed={3} />
          <Person x={940} y={985} look={YOU} mood={t >= S(5) ? "sad" : "shocked"} t={t} p={pose({ turn: 0.4 })} lookX={0.6} seed={1} sweat={t >= S(5)} />
          <Person x={680} y={985} look={BRAD} mood="angry" t={t} p={pose("hips", { turn: 0.5 })} lookX={0.6} {...say(t, "BRAD")} seed={5} />
        </Hallway>
      </VFrame>
      {t >= F(4, 0.5) && t < S(5) && <Label t={t} at={F(4, 0.5)} y={1240} text="HE'S LYING 😤" bg="#FF8A8A" />}
      {t >= F(5, 0.5) && <Label t={t} at={F(5, 0.5)} y={1240} text="BRAD'S DAD = $$$" bg="#FFD86B" />}
    </AbsoluteFill>
  );
};
// 6-7: Brad, holding the bag of your cash, rips up the note in your face: "Thanks for the million, broke boy."
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  const rip = S(6) + 0.6;
  const cam = cuts(t, [[0, C(840, 600, 2.1), C(840, 590, 2.25)], [S(7) - 0.1, C(720, 520, 2.8), C(720, 505, 3.05)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Hallway t={t}>
          <Locker x={LX} y={985} open={1} empty />
          <Person x={1390} y={985} look={PRINC} mood="deadpan" t={t} p={pose({ turn: -0.4 })} flip lookX={0.6} seed={8} />
          <Person x={1230} y={985} look={LENA} mood="sad" t={t} p={pose({ turn: -0.3 })} flip lookX={0.6} seed={3} />
          <Person x={940} y={985} look={YOU} mood={t >= rip ? "sad" : "shocked"} t={t} p={pose({ turn: -0.4 })} flip lookX={0.6} seed={1} sweat />
          <Person x={700} y={985} look={BRAD} mood="smug" t={t} p={pose("hips", { turn: 0.5 })} lookX={0.6} {...say(t, "BRAD")} seed={5} hold={<Bag />} />
          {t >= rip && <RippedNote t={t} at={rip} x={820} y={560} />}
        </Hallway>
      </VFrame>
      {t >= rip && t < S(7) && <Label t={t} at={rip} y={1240} text="YOUR ONLY PROOF ❌" bg="#FF8A8A" />}
    </AbsoluteFill>
  );
};
// 8: the vote, options on screen from the first frame; Brad walks off with the bag; you stare after him
const End: React.FC<ShotProps> = ({ t, t1 }) => {
  const yt = React.useContext(YT);
  const go = Math.min(1, ease(t, 0, E(8) - S(8) + 0.5));
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(920, 620, 1.45), C(920, 610, 1.55)]], t1)}>
        <Hallway t={t}>
          <Locker x={LX} y={985} open={1} empty />
          <Person x={1280} y={985} look={LENA} mood="worried" t={t} p={pose({ turn: -0.3 })} flip lookX={0.6} seed={3} />
          <Person x={920} y={985} look={YOU} mood="determined" t={t} p={pose({ turn: -0.4 })} flip lookX={0.6} seed={1} />
          <Person x={760 - 120 * go} y={985} look={BRAD} mood="laugh" t={t} p={pose(walk(t), { turn: -0.6 })} flip lookX={0.6} seed={5} hold={<Bag />} />
        </Hallway>
      </VFrame>
      <div style={{ position: "absolute", top: 1180, left: 50, right: 50, display: "flex", gap: 30, fontFamily: font, fontWeight: 900, transform: `scale(${Math.min(1, pop(t, S(8) - 0.15))})` }}>
        {([["STEAL IT BACK 💰", "#6BFFA6"], ["EXPOSE HIM 📱", "#FF8A8A"]] as const).map(([l, c]) => <div key={l} style={{ flex: 1, padding: "22px 10px", borderRadius: 30, background: "rgba(11,14,26,0.92)", border: `6px solid ${c}`, textAlign: "center", fontSize: 46, color: "#FFFFFF", lineHeight: 1.0 }}>{l}</div>)}
      </div>
      <Pill t={t} at={F(8, 0.4)} text={yt ? "WHICH ONE WOULD YOU PICK? 👇" : "LIKE THE COMMENT YOU PICK 👇"} top={1430} c="#FFE14A" size={44} />
      <Follow t={t} at={F(8, 0.5)} text={yt ? "Subscribe for Part 2" : "+ Follow for Part 2"} top={110} />
    </AbsoluteFill>
  );
};

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, note: Note, claim: Claim, twist: Twist, end: End };
// the HUD: your money: $0 -> $1,000,000 when the cash pours out -> $0 when the principal hands it to Brad
const money = (t: number) => keys(t, [[0.75, 0], [1.6, 1000000], [F(5, 0.75), 1000000], [E(5) + 0.4, 0]]);
export const Short: React.FC = () => (
  <VShell titles={{}} timeline={TL} name="locker1" shots={shots} colors={{ YOU: "#7FE3DD", LENA: "#D9B8FF", BRAD: "#FF8A8A", PRINCIPAL: "#C9D2DE" }} bg="#2A3A5A"
    hud={(t, scene) => scene === "end" || scene === "note" ? null
      : <TopCounter t={t} label="YOUR MONEY" value={money(t)} moving={(t > 0.7 && t < 1.65) || (t > F(5, 0.7) && t < E(5) + 0.45)} c={t > E(5) ? "#FF8A8A" : "#6BFFA6"} />} />
);
export const ShortYT: React.FC = () => <YT.Provider value><Short /></YT.Provider>;
