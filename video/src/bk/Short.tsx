// New misterwhatif series (2026-12-20): "I Can See Everyone's Bank Balance", Part 1. Since Monday you see a real bank
// balance over every head. Chase (the rich bully) takes Lily's seat: his balance is -$48,000. Lily ($3) says her dad
// sells their diner tonight; the buyer is Chase's dad: a $300,000 check, but -$2,000,000 over his head (it will bounce).
// Twist: an old man in the corner booth, $9,000,000. Vote: expose them, or ask the millionaire for help?
// Script + research: episodes/bank1/script.json, research/series-bank-2026-12-20.md
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/bank1/timeline.json";
import lips from "../../public/bank1/lips.json";
import { ease, pop } from "../ll/kit";
import { keys, Person, pose, walk, YOU, MOM, font, Look, Tag, extra } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { TopCounter, BigWord, Follow, Label } from "../v2/shortkit";
import { Cafeteria, Hallway, Kitchen } from "../tw/sets";
import { Diner, DinerCounter } from "../mi/sets";

const TL = timeline as Timeline;
const { S, E, F, say } = lines(TL, lips);
export const DURATION = TL.duration;
// the YouTube cut (no votes on YouTube, user rule 2026-12-04): ends just after "...for help?" (Whisper: "help" ends ~43.3 s)
export const YT_DURATION = 43.45;
const YT = React.createContext(false);

const LILY: Look = { skin: "#F3CDB0", hair: "#E8C25A", hairStyle: "pony", top: "#F28AB0", outfit: "jacket", under: "#FFF3E0", pants: "#3A4868", shoes: "#FFFFFF", iris: "#3F7FB8", lashes: true, freckles: true };
const CHASE: Look = { skin: "#EBC0A4", hair: "#2A1D17", hairStyle: "slick", top: "#1E2A4A", outfit: "jacket", under: "#F2F2F2", pants: "#C9B48A", shoes: "#5A3A22", iris: "#4A3A2A", tall: 1.08 };
const CDAD: Look = { skin: "#EBC0A4", hair: "#4A4A52", hairStyle: "slick", top: "#15161F", outfit: "suit", under: "#E0A53C", pants: "#15161F", shoes: "#0B0B10", iris: "#4A3A2A", tall: 1.12 };
const LDAD: Look = { skin: "#F0BE9C", hair: "#B8863C", hairStyle: "curly", beard: "#B8863C", top: "#3D6BA8", outfit: "apron", under: "#F2F2F2", pants: "#2A2D3C", shoes: "#2A2D3C", iris: "#3F7FB8", tall: 1.06 };
const OLD: Look = { skin: "#E9B694", hair: "#D8D8DE", hairStyle: "bald", beard: "#E8E8EE", top: "#7A5A3C", outfit: "coat", under: "#E0D6C2", pants: "#4A4038", shoes: "#2A2D3C", iris: "#4A6A8A", glasses: true, tall: 0.98 };

const fmt = (v: number) => (v < 0 ? "-$" : "$") + Math.abs(Math.round(v)).toLocaleString("en-US");
// the power: a glowing balance tag over a head (world space). Red = in debt, gold = rich, green = normal
const Bal: React.FC<{ t: number; at?: number; until?: number; x: number; y: number; v: number; size?: number }> = ({ t, at = -1, until, x, y, v, size = 40 }) => {
  const bg = v < 0 ? "#FF5C5C" : v >= 1e6 ? "#FFD86B" : "#6BFFA6";
  return <Tag t={t} at={at} until={until} x={x} y={y - 600 + 6 * Math.sin(t * 3 + x)} text={fmt(v)} bg={bg} fg="#0B0E1A" size={size} rot={0} />;
};
const Part: React.FC = () => (
  <div style={{ position: "absolute", top: 300, left: 36, padding: "10px 30px", borderRadius: 20, background: "#6BFFA6", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 62, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 1</div>
);
const Pill: React.FC<{ t: number; at: number; text: string; top: number; c?: string; size?: number }> = ({ t, at, text, top, c = "#FFE14A", size = 54 }) => t < at ? null : (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", transform: `scale(${Math.min(1, pop(t, at))})` }}>
    <span style={{ padding: "8px 26px", borderRadius: 18, background: "rgba(11,14,26,0.9)", border: `5px solid ${c}`, fontFamily: font, fontWeight: 900, fontSize: size, color: c }}>{text}</span>
  </div>
);
const Tray: React.FC = () => <g><rect x={-50} y={-14} width={100} height={14} rx={5} fill="#4BA7B8" /><ellipse cx={-16} cy={-20} rx={22} ry={9} fill="#F2B640" /><rect x={14} y={-38} width={20} height={26} rx={4} fill="#F7F3EA" /></g>;
const Check: React.FC<{ big?: boolean }> = ({ big }) => (
  <g transform={`scale(${big ? 1.6 : 1})`}><rect x={-70} y={-34} width={140} height={60} rx={5} fill="#E8F4E0" stroke="#0B0E1A" strokeWidth={3} />
    <text x={0} y={2} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={22} fill="#0B0E1A">$300,000</text>
    <line x1={-50} y1={14} x2={40} y2={14} stroke="#0B0E1A" strokeWidth={2} /></g>
);
const Pen: React.FC = () => <rect x={-4} y={-34} width={8} height={36} rx={3} fill="#1B1E2B" />;
const Coffee: React.FC<{ t: number }> = ({ t }) => <g><rect x={-14} y={-26} width={28} height={26} rx={5} fill="#FFFFFF" stroke="#0B0E1A" strokeWidth={3} /><path d={`M -4 -32 q ${4 + Math.sin(t * 3) * 3} -10 0 -20`} stroke="#FFFFFF" strokeWidth={3} fill="none" opacity={0.6} /></g>;

// 0-1: the hook. Chase takes Lily's seat; the balances are over every head from frame 1; his: -$48,000
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(990, 560, 1.9), C(990, 550, 2.0)], [F(0, 0.55), C(740, 560, 2.1), C(740, 555, 2.2)], [S(1) - 0.1, C(1030, 500, 2.3), C(1030, 485, 2.55)]], t1);
  const reveal = F(1, 0.72);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Cafeteria t={t}>
          <Person x={680} y={985} look={YOU} mood={t >= S(1) ? "smug" : "shocked"} t={t} p={pose("hold", { turn: 0.4 })} lookX={0.6} {...say(t, "YOU")} seed={1} hold={<Tray />} />
          <Person x={1010} y={985} look={CHASE} mood={t >= S(1) ? "smug" : "angry"} t={t} p={t < S(1) ? pose("point", { turn: -0.4 }) : pose("hips", { turn: -0.3 })} flip lookX={0.6} {...say(t, "CHASE")} seed={5} />
          <Person x={1220} y={985} look={LILY} mood="worried" t={t} p={pose({ turn: -0.3 })} flip lookX={0.6} seed={3} />
          <Bal t={t} x={680} y={985} v={41} />
          <Bal t={t} x={1010} y={955} v={-48000} size={t >= reveal ? 46 + 6 * Math.max(0, 1 - (t - reveal) * 2) : 40} />
          <Bal t={t} x={1220} y={1000} v={3} />
        </Cafeteria>
      </VFrame>
      <Part />
    </AbsoluteFill>
  );
};
// 2: since Monday, a number over every head; then Mom at home: $212
const Power: React.FC<ShotProps> = ({ t, t1 }) => {
  const home = F(2, 0.68);
  const cam = cuts(t, [[0, C(960, 540, 1.45), C(1010, 540, 1.55)], [F(2, 0.25), C(1080, 480, 2.4), C(1080, 470, 2.55)], [home, C(960, 510, 1.9), C(960, 500, 2.05)]], t1);
  const kids = [{ x: 640, v: 12, i: 0 }, { x: 860, v: 1250, i: 2 }, { x: 1080, v: -300, i: 4 }, { x: 1300, v: 0.5, i: 5 }];
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        {t < home ? (
          <Hallway t={t}>
            {kids.map((k, j) => <Person key={j} x={k.x + 30 * Math.sin(t * 0.8 + j)} y={985} look={extra(k.i)} mood="neutral" t={t} p={pose(walk(t + j * 0.3), { turn: j % 2 ? -0.5 : 0.5 })} flip={j % 2 === 1} seed={10 + j} />)}
            {kids.map((k, j) => <Bal key={j} t={t} at={0.15 + j * 0.35} x={k.x + 30 * Math.sin(t * 0.8 + j)} y={985} v={k.v} />)}
            <Person x={960} y={985} look={YOU} mood="shocked" t={t} p={pose({ turn: 0 })} seed={1} />
          </Hallway>
        ) : (
          <Kitchen t={t}>
            <Person x={1000} y={985} look={MOM} mood="happy" t={t} p={pose("hold", { turn: -0.3, eR: 70 + 15 * Math.sin(t * 8) })} flip lookX={0.5} seed={4} hold={<Coffee t={t} />} />
            <Bal t={t} at={home + 0.4} x={1000} y={965} v={212} size={50} />
          </Kitchen>
        )}
      </VFrame>
      {t < home && <Pill t={t} at={0.2} text="SINCE MONDAY" top={1260} c="#8FB7FF" size={50} />}
      {t >= home && <Label t={t} at={home + 0.1} y={1260} text="YOUR MOM" bg="#FFB3C8" />}
    </AbsoluteFill>
  );
};
// 3-5: Lily ($3) at lunch: her dad sells their diner tonight
const Cafe: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1040, 570, 1.9), C(1040, 560, 2.0)], [S(4) - 0.1, C(900, 540, 1.9), C(900, 530, 2.0)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Cafeteria t={t}>
          <Person x={800} y={985} look={YOU} mood={t >= S(5) ? "worried" : "neutral"} t={t} p={pose("hold", { turn: 0.4 })} lookX={0.6} {...say(t, "YOU")} seed={1} hold={<Tray />} />
          <Person x={1040} y={985} look={LILY} mood={t >= S(5) ? "sad" : "deadpan"} t={t} p={t >= S(5) ? pose("hold", { turn: -0.3 }) : pose({ turn: -0.4 })} flip lookX={0.6} {...say(t, "LILY")} seed={3} hold={t >= S(5) ? <g transform="scale(1.1)"><rect x={-22} y={-40} width={44} height={70} rx={8} fill="#1B1E2B" /><rect x={-18} y={-34} width={36} height={56} rx={4} fill="#FFE14A" /></g> : undefined} />
          <Bal t={t} x={800} y={985} v={41} />
          <Bal t={t} x={1040} y={1000} v={3} size={t >= S(5) ? 46 : 40} />
        </Cafeteria>
      </VFrame>
      {t >= F(5, 0.35) && <Label t={t} at={F(5, 0.35)} y={1260} text="SOLD TONIGHT" bg="#FF8A8A" />}
    </AbsoluteFill>
  );
};
// 6-8: the diner at night. The buyer is Chase's dad: $300,000 check; over his head, -$2,000,000
const DinerShot: React.FC<ShotProps> = ({ t, t1 }) => {
  const walkIn = Math.min(1, ease(t, 0, 1.4));
  const flip = S(8) + 0.5;
  const cam = cuts(t, [[0, C(900, 560, 1.45), C(960, 560, 1.52)], [F(6, 0.6), C(1130, 550, 2.2), C(1130, 540, 2.3)], [S(8) - 0.1, C(1130, 500, 2.3), C(1130, 485, 2.55)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Diner t={t} night>
          <Person x={880} y={985} look={LDAD} mood="worried" t={t} p={pose({ turn: 0.4 })} lookX={0.6} {...say(t, "LDAD")} seed={6} />
          <Person x={1130} y={985} look={CDAD} mood="smug" t={t} p={t >= S(7) ? pose("holdUp", { turn: -0.4, aR: 110 }) : pose("hips", { turn: -0.4 })} flip lookX={0.6} {...say(t, "CDAD")} seed={7} hold={t >= S(7) ? <g transform="scale(-1 1)"><Check big /></g> : undefined} />
          <DinerCounter x={1000} y={1000} w={700} />
          <Person x={520 + 120 * walkIn} y={985} look={YOU} mood={t >= flip ? "smug" : "determined"} t={t} p={walkIn < 1 ? pose(walk(t), { turn: 0.6 }) : pose({ turn: 0.5 })} lookX={0.6} seed={1} />
          <Bal t={t} x={880} y={965} v={1140} />
          <Bal t={t} x={640} y={985} v={41} />
          <Bal t={t} at={S(8)} x={1130} y={935} v={t >= flip ? -2000000 : 300000} size={46} />
        </Diner>
      </VFrame>
      {t >= F(6, 0.6) && t < S(7) && <Label t={t} at={F(6, 0.6)} y={1260} text="CHASE'S DAD" bg="#FFD86B" />}
      {t >= flip && <BigWord t={t} at={flip} text="CHECK WILL BOUNCE" c="#FF5C5C" top={1170} size={100} />}
    </AbsoluteFill>
  );
};
// 9-11: Lily's dad reaches for the pen; Chase walks in; the old man in the corner booth: $9,000,000
const Sign: React.FC<ShotProps> = ({ t, t1 }) => {
  const cIn = Math.min(1, ease(t, S(10) - 0.6, S(10) + 0.6));
  const corner = S(11) - 0.1;
  const cam = cuts(t, [[0, C(1000, 580, 2.0), C(1000, 570, 2.1)], [S(10) - 0.1, C(1150, 560, 2.0), C(1150, 550, 2.1)], [corner, C(960, 540, 1.9), C(960, 530, 2.05)], [F(11, 0.6), C(960, 500, 2.5), C(960, 485, 2.7)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Diner t={t} night>
          {t >= corner ? (<>
            {/* reverse shot: the corner booth, the old man and his coffee */}
            <g transform="translate(960 0)"><rect x={-220} y={760} width={440} height={230} rx={20} fill="#8A2A34" /><rect x={-200} y={820} width={400} height={24} rx={6} fill="#E9E9E9" /></g>
            <Person x={960} y={985} look={OLD} mood={t >= F(11, 0.6) ? "smug" : "neutral"} t={t} p={pose("hold", { turn: -0.2, eR: 60 + 10 * Math.sin(t * 2) })} flip lookX={-0.3} seed={9} hold={<Coffee t={t} />} />
            <Bal t={t} at={F(11, 0.62)} x={960} y={1000} v={9000000} size={44} />
          </>) : (<>
          <Person x={840} y={985} look={LDAD} mood="sad" t={t} p={pose("reach", { turn: 0.4 })} lookX={0.6} {...say(t, "LDAD")} seed={6} hold={<Pen />} />
          <Person x={1040} y={985} look={CDAD} mood="smug" t={t} p={pose("hips", { turn: -0.4 })} flip lookX={0.6} seed={7} />
          <DinerCounter x={1000} y={1000} w={700}><g transform="translate(-40 -6)"><Check /></g></DinerCounter>
          <Person x={640} y={985} look={YOU} mood={t >= S(10) ? "nervous" : "worried"} t={t} p={pose({ turn: 0.5 })} lookX={0.6} seed={1} />
          <Person x={1460 - 200 * cIn} y={985} look={CHASE} mood="angry" t={t} p={cIn < 1 ? pose(walk(t), { turn: -0.6 }) : pose("point", { turn: -0.4 })} flip lookX={0.6} {...say(t, "CHASE")} seed={5} />
          <Bal t={t} x={840} y={965} v={1140} />
          <Bal t={t} x={1040} y={935} v={-2000000} size={t >= S(10) - 0.6 ? 26 : 34} />
          <Bal t={t} x={640} y={985} v={41} />
          {cIn > 0 && <Bal t={t} x={1460 - 200 * cIn} y={955} v={-48000} size={34} />}
          </>)}
        </Diner>
      </VFrame>
      {t < S(10) && <Label t={t} at={F(9, 0.3)} y={1400} text="SIGNING TONIGHT" bg="#FF8A8A" />}
    </AbsoluteFill>
  );
};
// 12: the vote, over the diner: you between the deal and the old man
const End: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(980, 560, 1.42), C(980, 555, 1.45)], [F(12, 0.45), C(995, 545, 1.55), C(995, 540, 1.62)]], t1)}>
      <Diner t={t} night>
        <g transform="translate(1135 0)"><rect x={-130} y={760} width={260} height={230} rx={20} fill="#8A2A34" /><rect x={-115} y={820} width={230} height={24} rx={6} fill="#E9E9E9" /></g>
        <Person x={1135} y={985} look={OLD} mood="smug" t={t} p={pose("hold", { turn: -0.4 })} flip lookX={-0.6} seed={9} hold={<Coffee t={t} />} />
        <Person x={850} y={985} look={CDAD} mood="smug" t={t} p={pose("hips", { turn: -0.4 })} flip lookX={0.6} seed={7} />
        <DinerCounter x={820} y={1000} w={280} />
        <Person x={995} y={985} look={YOU} mood="determined" t={t} p={pose("think", { turn: 0.3 * Math.sin(t * 1.5) })} lookX={0.6 * Math.sin(t * 1.5)} seed={1} />
        <Bal t={t} x={850} y={935} v={-2000000} size={32} />
        <Bal t={t} x={1135} y={1000} v={9000000} size={32} />
      </Diner>
    </VFrame>
    <div style={{ position: "absolute", top: 1180, left: 50, right: 50, display: "flex", gap: 30, fontFamily: font, fontWeight: 900, transform: `scale(${Math.min(1, pop(t, 0.3))})` }}>
      {([["EXPOSE THEM", "#FF6B6B"], ["ASK THE MILLIONAIRE", "#FFD86B"]] as const).map(([l, c]) => <div key={l} style={{ flex: 1, padding: "22px 10px", borderRadius: 30, background: "rgba(11,14,26,0.92)", border: `6px solid ${c}`, textAlign: "center", fontSize: 54, color: "#FFFFFF", lineHeight: 1.0 }}>{l}</div>)}
    </div>
    {React.useContext(YT)
      ? <><Pill t={t} at={F(12, 0.3)} text="WHICH ONE WOULD YOU PICK? 👇" top={1430} c="#FFE14A" size={44} /><Follow t={t} at={F(12, 0.35)} text="Subscribe for Part 2" top={110} /></>
      : <><Pill t={t} at={F(12, 0.45)} text="MOST LIKED COMMENT DECIDES 👇" top={1430} c="#FFE14A" size={44} /><Follow t={t} at={F(12, 0.7)} text="+ Follow for Part 2" top={110} /></>}
  </AbsoluteFill>
);

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, power: Power, cafe: Cafe, diner: DinerShot, sign: Sign, end: End };
// the HUD: the balance you are looking at, rolling to its value
const hud = (t: number): [string, number, number] | null => {
  if (t < S(2)) return ["CHASE'S REAL BANK BALANCE", -48000, 0.15];
  if (t < S(3)) return t >= F(2, 0.68) ? ["YOUR MOM'S BANK BALANCE", 212, F(2, 0.68)] : null;
  if (t < S(6)) return ["LILY'S BANK BALANCE", 3, S(3) - 0.2];
  if (t < S(8) + 0.5) return t >= S(7) ? ["THE OFFER", 300000, S(7)] : null;
  if (t < F(11, 0.62)) return ["HIS REAL BALANCE", -2000000, S(8) + 0.5];
  if (t < S(12)) return ["THE OLD MAN'S BALANCE", 9000000, F(11, 0.62)];
  return null;
};
export const Short: React.FC = () => (
  <VShell titles={{}} timeline={TL} name="bank1" shots={shots} colors={{ YOU: "#7FE3DD", LILY: "#FFB3D9", CHASE: "#FF8A8A", CDAD: "#FFD86B", LDAD: "#8FB7FF" }} bg="#1F2E3A"
    hud={(t) => {
      const h = hud(t);
      if (!h) return null;
      const [label, v, at] = h, roll = keys(t, [[at, 0], [at + 0.8, 1]]);
      return <TopCounter t={t} label={label} value={Math.abs(v) * roll} unit={v < 0 && Math.abs(v) * roll >= 0.5 ? "-$" : "$"} moving={roll < 1} c={v < 0 ? "#FF5C5C" : v >= 1e6 ? "#FFD86B" : "#6BFFA6"} />;
    }} />
);
export const ShortYT: React.FC = () => <YT.Provider value><Short /></YT.Provider>;
