// New misterwhatif series (2026-12-21): "A Stranger Tipped Me $1,000,000", Part 1. You wait tables at Le Grand. Tyler
// (rich kid) tips you a penny; the old man at table 9 has just left you a $1,000,000 check: "cash it tonight, tell no
// one". Mia (crush, waitress) says Tyler asked her to prom. At closing you run to the only bank still open: Tyler's
// dad's. "It's stolen. Call the police." Twist: the check is signed Walter Price, the bank's owner: Tyler's grandpa.
// Vote: cash it, or find the old man? Script + research: episodes/tip1/script.json, research/series-tip-2026-12-21.md
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/tip1/timeline.json";
import lips from "../../public/tip1/lips.json";
import { ease, pop } from "../ll/kit";
import { keys, Person, pose, walk, YOU, font, Look } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell, Fill } from "../v2/vertical";
import { TopCounter, Follow, Label, PhoneCard, Bubble } from "../v2/shortkit";
import { Restaurant, BankLobby, Table, Counter, CheckProp, BigCheck } from "./sets";

const TL = timeline as Timeline;
const { S, E, F, say } = lines(TL, lips);
export const DURATION = TL.duration;
// the YouTube cut (no votes on YouTube, user rule 2026-12-04): the end line is already a 2-option question, so the
// YouTube cut only swaps the on-screen chips (see End)
const YT = React.createContext(false);

const WAITER: Look = { ...YOU, top: "#F2F2F2", outfit: "apron", under: "#1B1E2B" };
const MIA: Look = { skin: "#C98B62", hair: "#2A1D17", hairStyle: "long", top: "#F2F2F2", outfit: "apron", under: "#1B1E2B", pants: "#1B1E2B", shoes: "#1B1E2B", iris: "#4A3A2A", lashes: true, freckles: true };
const TYLER: Look = { skin: "#F3CDB0", hair: "#E8C25A", hairStyle: "slick", top: "#7A1E2E", outfit: "jacket", under: "#F2F2F2", pants: "#2A2D3C", shoes: "#5A3A22", iris: "#3F7FB8", tall: 1.08 };
const TDAD: Look = { skin: "#F3CDB0", hair: "#B8A060", hairStyle: "slick", top: "#1E2A44", outfit: "suit", under: "#C9A24A", pants: "#1E2A44", shoes: "#0B0B10", iris: "#3F7FB8", tall: 1.12, glasses: true };
const OLD: Look = { skin: "#E9B694", hair: "#D8D8DE", hairStyle: "bald", beard: "#E8E8EE", top: "#3A3F52", outfit: "coat", under: "#E0D6C2", pants: "#3A3F52", shoes: "#1B1E2B", iris: "#4A6A8A", tall: 0.98 };
const DINERS = [{ skin: "#E2A27A", hair: "#3A2A24", hairStyle: "bob", top: "#5E78C9", outfit: "blouse", pants: "#2A2D3C", shoes: "#1B1E2B", iris: "#4A3A2A", lashes: true }, { skin: "#8A5A40", hair: "#17131A", hairStyle: "buzz", top: "#3A3F52", outfit: "suit", under: "#F2F2F2", pants: "#2A2D3C", shoes: "#1B1E2B", iris: "#4A3A2A" }] as Look[];

const Part: React.FC = () => (
  <div style={{ position: "absolute", top: 300, left: 36, padding: "10px 30px", borderRadius: 20, background: "#FFD86B", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 62, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 1</div>
);
const Pill: React.FC<{ t: number; at: number; text: string; top: number; c?: string; size?: number }> = ({ t, at, text, top, c = "#FFE14A", size = 54 }) => t < at ? null : (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", transform: `scale(${Math.min(1, pop(t, at))})` }}>
    <span style={{ padding: "8px 26px", borderRadius: 18, background: "rgba(11,14,26,0.9)", border: `5px solid ${c}`, fontFamily: font, fontWeight: 900, fontSize: size, color: c }}>{text}</span>
  </div>
);
const Tray: React.FC = () => <g><ellipse cx={0} cy={-8} rx={60} ry={10} fill="#C9CED8" /><rect x={-8} y={-44} width={20} height={36} rx={4} fill="#CFE8F0" opacity={0.85} /></g>;
// the penny: flicked from Tyler's hand into your water glass
const Penny: React.FC<{ t: number; from: number; x0: number; x1: number; y0: number; y1: number }> = ({ t, from, x0, x1, y0, y1 }) => {
  const q = Math.min(1, Math.max(0, (t - from) / 0.6));
  if (t < from) return null;
  return <circle cx={x0 + (x1 - x0) * q} cy={y0 + (y1 - y0) * q - Math.sin(q * Math.PI) * 120} r={9} fill="#C87533" stroke="#7A4420" strokeWidth={3} />;
};
const PENNY = 0.35, LAND = PENNY + 0.6;

// 0-1: frame 1 = Tyler flicks a penny onto your tray; then table 9: the old man leaves, a check under his glass
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const nine = F(1, 0.3);
  const cam = cuts(t, [[0, C(930, 560, 1.75), C(930, 550, 1.85)], [F(0, 0.6), C(800, 540, 2.3), C(800, 530, 2.45)], [nine, C(960, 560, 1.7), C(960, 550, 1.8)], [F(1, 0.72), C(990, 720, 2.8), C(990, 715, 3.0)]], t1);
  const leave = Math.min(1, ease(t, nine, nine + 2));
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} tint="#FFB46A" tintO={0.15}>
        <Restaurant t={t}>
          {t < nine ? (<>
            <Table x={1130} y={985} t={t} />
            <Person x={770} y={985} look={WAITER} mood={t >= LAND ? "deadpan" : "neutral"} t={t} p={pose("hold", { turn: 0.4 })} lookX={0.6} {...say(t, "YOU")} seed={1} hold={<Tray />} />
            <Person x={1060} y={985} look={TYLER} mood="smug" t={t} p={t < LAND + 0.4 ? pose("holdUp", { turn: -0.4, aR: 70 }) : pose("hips", { turn: -0.3 })} flip lookX={0.6} {...say(t, "TYLER")} seed={5} />
            <Penny t={t} from={PENNY} x0={990} x1={815} y0={640} y1={700} />
            {t >= LAND && <circle cx={815} cy={700} r={9} fill="#C87533" stroke="#7A4420" strokeWidth={3} />}
          </>) : (<>
            <Table x={960} y={985} t={t} n={9} />
            <g transform="translate(990 823)"><CheckProp /></g>
            <Person x={1060 + 200 * leave} y={985} look={OLD} mood="happy" t={t} p={pose(walk(t), { turn: 0.6 })} lookX={0.4} seed={9} />
          </>)}
        </Restaurant>
      </VFrame>
      <Part />
      {t >= LAND && t < nine && <Label t={t} at={LAND} y={1240} text="1 PENNY" bg="#C87533" />}
      {t >= nine && t < F(1, 0.72) && <Label t={t} at={nine + 0.2} y={1240} text="TABLE 9" bg="#FFD86B" />}
    </AbsoluteFill>
  );
};
// 2: the check, full screen, then the note
const Check: React.FC<ShotProps> = ({ t }) => {
  const k = Math.min(1, ease(t, S(2) - 0.2, S(2) + 0.4)), note = F(2, 0.42);
  return (
    <AbsoluteFill>
      <Fill style={{ background: "radial-gradient(ellipse at 50% 40%, #4A2C24 0%, #1A1210 80%)" }} />
      <BigCheck k={k} rot={-3 + Math.sin(t * 1.4) * 1.2} />
      {t >= note && <div style={{ position: "absolute", top: 1100, left: 170, right: 170, padding: "26px 30px", background: "#FFF6C8", border: "6px solid #0B0E1A", borderRadius: 10, fontFamily: "cursive", fontSize: 58, color: "#1E2A44", textAlign: "center", transform: `rotate(4deg) scale(${Math.min(1, pop(t, note))})` }}>Cash it tonight.<br />Tell no one.</div>}
    </AbsoluteFill>
  );
};
// 3-5: Mia shows you Tyler's text; "you make 2 dollars an hour"
const Mia: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1040, 560, 1.9), C(1040, 550, 2.0)], [F(3, 0.5), C(920, 560, 1.6), C(920, 550, 1.7)], [S(4) - 0.1, C(900, 560, 1.75), C(900, 550, 1.85)], [S(5) - 0.1, C(1040, 530, 2.3), C(1040, 520, 2.45)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} tint="#FFB46A" tintO={0.15}>
        <Restaurant t={t}>
          <Person x={1500} y={985} look={DINERS[0]} mood="happy" t={t} p={pose("wave", { turn: -0.4 })} flip seed={21} />
          <Person x={800} y={985} look={WAITER} mood={t >= S(5) ? "sad" : t >= S(4) ? "determined" : "worried"} t={t} p={pose("hold", { turn: 0.4 })} lookX={0.6} {...say(t, "YOU")} seed={1} hold={<Tray />} />
          <Person x={1040} y={985} look={MIA} mood={t >= S(5) ? "laugh" : "nervous"} t={t} p={t < S(4) ? pose("phone", { turn: -0.3 }) : pose({ turn: -0.4 })} flip lookX={0.6} {...say(t, "MIA")} seed={3} />
        </Restaurant>
      </VFrame>
      <PhoneCard t={t} at={S(3) + 0.2} until={S(4) - 0.1} title="Tyler 💎" top={300} h={440} glow="#FF8AB0">
        <Bubble t={t} at={S(3) + 0.5}>prom with me? 😏</Bubble>
        <Bubble t={t} at={F(3, 0.6)}>my dad owns a bank btw</Bubble>
      </PhoneCard>
      {t >= F(5, 0.45) && <Label t={t} at={F(5, 0.45)} y={1240} text="$2.13/HOUR: REAL US TIPPED WAGE" bg="#FF8A8A" />}
    </AbsoluteFill>
  );
};
// 6-8: the bank at closing: you run in; Tyler's dad calls it stolen; Tyler steps out from behind him
const Bank: React.FC<ShotProps> = ({ t, t1 }) => {
  const run = Math.min(1, ease(t, S(6) - 0.2, S(6) + 1.6));
  const tIn = Math.min(1, ease(t, S(8) - 0.5, S(8) + 0.5));
  const cam = cuts(t, [[0, C(900, 560, 1.5), C(960, 560, 1.58)], [F(6, 0.55), C(1100, 540, 2.2), C(1100, 530, 2.3)], [S(7) - 0.1, C(1000, 560, 1.75), C(1000, 550, 1.85)], [S(8) - 0.1, C(1150, 540, 2.0), C(1150, 530, 2.1)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <BankLobby t={t} alarm={t >= F(7, 0.75) ? 1 : 0}>
          <Person x={1100} y={985} look={TDAD} mood={t >= S(7) ? "angry" : "deadpan"} t={t} p={t >= S(7) ? pose("point", { turn: -0.4 }) : pose("hips", { turn: -0.3 })} flip lookX={0.6} {...say(t, "TDAD")} seed={7} />
          <Counter x={1050} y={1000} w={420}>{run >= 1 && <g transform="translate(-60 -4)"><CheckProp /></g>}</Counter>
          <Person x={1460 - 210 * tIn} y={985} look={TYLER} mood="smug" t={t} p={tIn < 1 ? pose(walk(t), { turn: -0.6 }) : pose("hips", { turn: -0.3 })} flip lookX={0.6} {...say(t, "TYLER")} seed={5} />
          <Person x={420 + 380 * run} y={985} look={WAITER} mood={t >= S(7) ? "shocked" : "determined"} t={t} p={run < 1 ? pose(walk(t * 1.6), { turn: 0.6 }) : pose("reach", { turn: 0.5 })} lookX={0.6} {...say(t, "YOU")} seed={1} hold={run < 1 ? <CheckProp s={0.7} /> : undefined} />
        </BankLobby>
      </VFrame>
      {t >= F(6, 0.55) && t < S(7) && <Label t={t} at={F(6, 0.55)} y={1240} text="TYLER'S DAD" bg="#FFD86B" />}
      {t >= F(7, 0.75) && <Pill t={t} at={F(7, 0.75)} text="🚨 CALLING THE POLICE" top={1240} c="#FF6B6B" size={50} />}
    </AbsoluteFill>
  );
};
// 9-10: the signature: Walter Price; then the dad's face
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  const face = S(10) - 0.1;
  const k = Math.min(1, ease(t, S(9) - 0.2, S(9) + 0.3)), sig = Math.min(1, ease(t, F(9, 0.3), F(9, 0.45)));
  return (
    <AbsoluteFill>
      {t < face ? (<>
        <Fill style={{ background: "radial-gradient(ellipse at 50% 40%, #E6E0D2 0%, #8A8270 90%)" }} />
        <BigCheck k={k} sig={sig} rot={2 + Math.sin(t * 1.4)} />
        {t >= F(9, 0.62) && <Label t={t} at={F(9, 0.62)} y={1180} text="OWNER OF PRICE NATIONAL BANK" bg="#FFD86B" />}
      </>) : (<>
        <VFrame t={t} cam={cuts(t, [[face, C(1060, 500, 2.6), C(1060, 485, 2.85)]], t1)}>
          <BankLobby t={t} alarm={1}>
            <Person x={1060} y={985} look={TDAD} mood="shocked" t={t} p={pose({ turn: -0.2 })} flip lookX={0.2} {...say(t, "TDAD")} seed={7} sweat />
            <Person x={1250} y={985} look={TYLER} mood="shocked" t={t} p={pose({ turn: -0.3 })} flip lookX={-0.4} seed={5} />
          </BankLobby>
        </VFrame>
        {t >= F(10, 0.5) && <Label t={t} at={F(10, 0.5)} y={1240} text="TYLER'S GRANDPA" bg="#FFD86B" />}
      </>)}
    </AbsoluteFill>
  );
};
// 11: the vote over the moving scene: you, the check, the flashing lights; options on screen from the first frame
const End: React.FC<ShotProps> = ({ t, t1 }) => {
  const yt = React.useContext(YT);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(960, 560, 1.5), C(960, 550, 1.62)], [F(11, 0.5), C(990, 540, 1.62), C(990, 530, 1.72)]], t1)}>
        <BankLobby t={t} alarm={1}>
          <Person x={1180} y={985} look={TDAD} mood="worried" t={t} p={pose("phone", { turn: -0.3 })} flip lookX={0.4} seed={7} />
          <Person x={800} y={985} look={WAITER} mood="determined" t={t} p={pose("holdUp", { turn: 0.3 * Math.sin(t * 1.5), aR: 120 })} lookX={0.6 * Math.sin(t * 1.5)} {...say(t, "YOU")} seed={1} hold={<g transform="translate(10 -46)"><CheckProp s={0.9} /></g>} />
        </BankLobby>
      </VFrame>
      <div style={{ position: "absolute", top: 1180, left: 50, right: 50, display: "flex", gap: 30, fontFamily: font, fontWeight: 900, transform: `scale(${Math.min(1, pop(t, S(11) - 0.15))})` }}>
        {([["CASH IT 💰", "#6BFFA6"], ["FIND THE OLD MAN 👴", "#FFD86B"]] as const).map(([l, c]) => <div key={l} style={{ flex: 1, padding: "22px 10px", borderRadius: 30, background: "rgba(11,14,26,0.92)", border: `6px solid ${c}`, textAlign: "center", fontSize: 54, color: "#FFFFFF", lineHeight: 1.0 }}>{l}</div>)}
      </div>
      <Pill t={t} at={F(11, 0.4)} text={yt ? "WHICH ONE WOULD YOU PICK? 👇" : "LIKE THE COMMENT YOU PICK 👇"} top={1430} c="#FFE14A" size={44} />
      <Follow t={t} at={F(11, 0.5)} text={yt ? "Subscribe for Part 2" : "+ Follow for Part 2"} top={110} />
    </AbsoluteFill>
  );
};

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, check: Check, mia: Mia, bank: Bank, twist: Twist, end: End };
// the HUD: your tips tonight: $0.00 -> $0.01 when the penny lands -> $1,000,000.01 on "1 million dollars"
const MILLION = () => F(1, 0.72);
const tips = (t: number) => keys(t, [[LAND - 0.01, 0], [LAND, 0.01], [MILLION(), 0.01], [MILLION() + 0.9, 1000000.01]]);
export const Short: React.FC = () => (
  <VShell titles={{}} timeline={TL} name="tip1" shots={shots} colors={{ YOU: "#7FE3DD", MIA: "#FFB3D9", TYLER: "#FF8A8A", TDAD: "#FFD86B" }} bg="#2A1A18"
    hud={(t, scene) => scene === "end" || scene === "check" || (scene === "twist" && t < S(10) - 0.1) ? null
      : <TopCounter t={t} label="YOUR TIPS TONIGHT" value={tips(t)} cents moving={(t > LAND - 0.1 && t < LAND + 0.3) || (t > MILLION() - 0.1 && t < MILLION() + 1)} c={scene === "bank" && t >= S(7) ? "#FF6B6B" : "#6BFFA6"} />} />
);
export const ShortYT: React.FC = () => <YT.Provider value><Short /></YT.Provider>;
