// New misterwhatif series (2026-12-23): "I Fed A Homeless Man For 200 Days. He Was A Billionaire", Part 1. Every day you
// give your lunch to the old man at the school gate; Chase (rich kid) mocks you and throws food at him. Day 200: a limo
// stops; the driver: "Mr. Crane, your car." Lena (crush): "Victor Crane? The billionaire?" Chase: "My dad works for
// Victor Crane." Next morning Crane sits in the principal's chair: he was looking for one kind person; here's
// $1,000,000. Twist: Chase walks in with his dad; Crane: "you decide, kid: does his dad keep his job?"
// Script + research: episodes/crane1/script.json, research/series-crane-2026-12-23.md
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/crane1/timeline.json";
import lips from "../../public/crane1/lips.json";
import { ease, pop } from "../ll/kit";
import { keys, Person, pose, walk, YOU, font, Look } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { TopCounter, Follow, Label } from "../v2/shortkit";
import { SchoolGate, Limo, Office, BigDesk, Briefcase, Cup, Sandwich } from "./sets";

const TL = timeline as Timeline;
const { S, F, say } = lines(TL, lips);
export const DURATION = TL.duration;
const YT = React.createContext(false);

const LENA: Look = { skin: "#F6D2BC", hair: "#B84A2A", hairStyle: "pony", top: "#F2B640", outfit: "tee", pants: "#3A4A7A", shoes: "#F2F2F2", iris: "#4E8E52", lashes: true, freckles: true };
const CHASE: Look = { skin: "#E9B694", hair: "#2A1D17", hairStyle: "slick", top: "#1E3A5A", outfit: "jacket", under: "#F2F2F2", pants: "#C9B48A", shoes: "#5A3A22", iris: "#4A3A2A", tall: 1.08 };
const POOR: Look = { skin: "#D9A27E", hair: "#9A9AA6", hairStyle: "messy", beard: "#9A9AA6", top: "#6A5A44", outfit: "coat", under: "#8A7A5E", pants: "#4A4434", shoes: "#2A2418", iris: "#4A6A8A" };
const RICH: Look = { ...POOR, hair: "#C9C9D2", hairStyle: "slick", beard: "#C9C9D2", top: "#1B1E2B", outfit: "suit", under: "#F2F2F2", pants: "#1B1E2B", shoes: "#0B0B10" };
const DRIVER: Look = { skin: "#8A5A40", hair: "#17131A", hairStyle: "buzz", top: "#1B1E2B", outfit: "suit", under: "#F2F2F2", pants: "#1B1E2B", shoes: "#0B0B10", iris: "#4A3A2A" };
const CDAD: Look = { skin: "#E9B694", hair: "#5A4A3A", hairStyle: "slick", top: "#4A505E", outfit: "suit", under: "#DDE2EA", pants: "#4A505E", shoes: "#0B0B10", iris: "#4A3A2A", tall: 1.1, glasses: true };

const Part: React.FC = () => (
  <div style={{ position: "absolute", top: 300, left: 36, padding: "10px 30px", borderRadius: 20, background: "#FFD86B", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 62, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 1</div>
);
const Pill: React.FC<{ t: number; at: number; text: string; top: number; c?: string; size?: number }> = ({ t, at, text, top, c = "#FFE14A", size = 54 }) => t < at ? null : (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", transform: `scale(${Math.min(1, pop(t, at))})` }}>
    <span style={{ padding: "8px 26px", borderRadius: 18, background: "rgba(11,14,26,0.9)", border: `5px solid ${c}`, fontFamily: font, fontWeight: 900, fontSize: size, color: c }}>{text}</span>
  </div>
);
// Chase's thrown crust: an arc from his hand to the old man's head, then on the ground
const Crust: React.FC<{ t: number; from: number }> = ({ t, from }) => {
  if (t < from) return null;
  const q = Math.min(1, (t - from) / 0.45), x = 800 + 340 * q, y = 560 + 120 * q - Math.sin(q * Math.PI) * 220 + Math.max(0, t - from - 0.45) * 0;
  return <g transform={`translate(${q < 1 ? x : 1180} ${q < 1 ? y : 975}) rotate(${t * 600}) scale(1.4)`}><rect x={-16} y={-8} width={32} height={16} rx={6} fill="#C98A4A" stroke="#8A5A2A" strokeWidth={3} /></g>;
};
const GIVE = 0.45, LIMO_IN = () => F(1, 0.6);

// 0-1: frame 1 = you hand the old man your lunch; Chase mocks you and throws a crust; day 200; the limo arrives
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const close = S(1) - 0.1;
  const cam = cuts(t, [[0, C(950, 600, 1.45), C(950, 590, 1.55)], [F(0, 0.72), C(780, 600, 2.4), C(780, 590, 2.55)], [close, C(1110, 640, 2.5), C(1110, 625, 2.7)], [LIMO_IN(), C(1060, 600, 1.55), C(1080, 590, 1.62)]], t1);
  const limo = Math.min(1, ease(t, LIMO_IN() - 0.2, LIMO_IN() + 1.1));
  const given = t >= GIVE;
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <SchoolGate t={t}>
          {t >= LIMO_IN() - 0.3 && <Limo x={1500 + 1100 * (1 - limo)} y={990} t={limo < 1 ? t : 0} />}
          <Person x={600} y={985} look={LENA} mood="worried" t={t} p={pose({ turn: 0.3 })} lookX={0.6} seed={3} />
          <Person x={770} y={985} look={CHASE} mood={t >= F(0, 0.5) ? "laugh" : "smug"} t={t} p={t >= F(0, 0.45) && t < F(0, 0.45) + 0.5 ? pose("holdUp", { turn: 0.4, aR: 60 }) : pose("hips", { turn: 0.4 })} lookX={0.6} {...say(t, "CHASE")} seed={5} />
          <Person x={950} y={985} look={YOU} mood={limo > 0 ? "shocked" : "happy"} t={t} p={given ? pose({ turn: 0.5 }) : pose("reach", { turn: 0.5 })} lookX={0.6} seed={1} hold={given ? undefined : <Sandwich />} />
          <g transform="translate(1270 985)"><Cup /></g>
          <Person x={1140} y={985} look={POOR} mood={limo > 0 ? "smug" : "happy"} t={t} p={pose("sit", { turn: -0.4 })} flip lookX={0.6} seed={9} hold={given ? <Sandwich s={0.8} /> : undefined} />
          <Crust t={t} from={F(0, 0.5)} />
        </SchoolGate>
      </VFrame>
      <Part />
      {t >= close + 0.3 && t < LIMO_IN() && <Label t={t} at={close + 0.3} y={1240} text="DAY 200 🥪" bg="#FFD86B" />}
    </AbsoluteFill>
  );
};
// 2-4: the driver opens the door: "Mr. Crane"; Lena: "the billionaire?"; Chase: "my dad works for Victor Crane"
const LimoShot: React.FC<ShotProps> = ({ t, t1 }) => {
  const door = Math.min(1, ease(t, S(2), S(2) + 0.6)), up = t >= F(2, 0.5);
  const cam = cuts(t, [[0, C(1180, 580, 1.9), C(1180, 570, 2.0)], [S(3) - 0.1, C(720, 580, 1.9), C(720, 570, 2.0)], [S(4) - 0.1, C(800, 560, 2.2), C(800, 550, 2.35)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <SchoolGate t={t}>
          <Limo x={1500} y={990} t={0} door={door} />
          <Person x={1320} y={985} look={DRIVER} mood="neutral" t={t} p={pose("point", { turn: -0.3 })} flip lookX={0.6} {...say(t, "DRIVER")} seed={12} />
          <Person x={600} y={985} look={LENA} mood={t >= S(3) ? "shocked" : "worried"} t={t} p={t >= S(3) ? pose("phone", { turn: 0.4 }) : pose({ turn: 0.4 })} lookX={0.6} {...say(t, "LENA")} seed={3} />
          <Person x={770} y={985} look={CHASE} mood={t >= S(4) ? "nervous" : "shocked"} t={t} p={pose({ turn: 0.4 })} lookX={0.6} {...say(t, "CHASE")} seed={5} sweat={t >= S(4)} />
          <Person x={950} y={985} look={YOU} mood="shocked" t={t} p={pose({ turn: 0.5 })} lookX={0.6} seed={1} />
          <Person x={1140} y={985} look={POOR} mood="smug" t={t} p={up ? pose({ turn: -0.3 }) : pose("sit", { turn: -0.4 })} flip lookX={-0.6} seed={9} />
        </SchoolGate>
      </VFrame>
      {t >= F(3, 0.5) && t < S(4) && <Label t={t} at={F(3, 0.5)} y={1240} text="NET WORTH: $4.2 BILLION" bg="#6BFFA6" />}
      {t >= F(4, 0.55) && <Label t={t} at={F(4, 0.55)} y={1240} text="CHASE'S DAD WORKS FOR HIM" bg="#FF8A8A" />}
    </AbsoluteFill>
  );
};
// 5-7: the principal's office: Crane in the big chair, in a suit; "one kind person"; the briefcase: $1,000,000
const OfficeShot: React.FC<ShotProps> = ({ t, t1 }) => {
  const open = Math.min(1, ease(t, F(7, 0.3), F(7, 0.3) + 0.4));
  const cam = cuts(t, [[0, C(960, 580, 1.55), C(960, 570, 1.65)], [S(6) - 0.1, C(1080, 540, 2.4), C(1080, 525, 2.6)], [S(7) - 0.1, C(1040, 600, 1.7), C(1040, 590, 1.8)]], t1);
  const walkIn = Math.min(1, ease(t, S(5) - 0.2, S(5) + 1.6));
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Office t={t}>
          <Person x={1080} y={985} look={RICH} mood={t >= S(7) ? "happy" : "smug"} t={t} p={pose({ turn: -0.3 })} flip lookX={0.6} {...say(t, "CRANE")} seed={9} cut={713} />
          <BigDesk x={1080} y={1000}><g transform="translate(150 0) scale(1.4)">{t >= S(7) - 0.1 && <Briefcase open={open} />}</g></BigDesk>
          <Person x={420 + 340 * walkIn} y={985} look={YOU} mood={t >= F(7, 0.35) ? "shocked" : "nervous"} t={t} p={walkIn < 1 ? pose(walk(t), { turn: 0.6 }) : pose({ turn: 0.5 })} lookX={0.6} seed={1} />
        </Office>
      </VFrame>
      {t >= F(5, 0.55) && t < S(6) && <Label t={t} at={F(5, 0.55)} y={1240} text="THE OLD MAN 😳" bg="#FFD86B" />}
    </AbsoluteFill>
  );
};
// 8-9: Chase and his dad walk in; Crane: "your son threw food at me for 200 days... does his dad keep his job?"
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  const door = Math.min(1, ease(t, S(8) - 0.2, S(8) + 0.4)), inn = Math.min(1, ease(t, S(8) + 0.2, S(8) + 1.6));
  const cam = cuts(t, [[0, C(860, 590, 1.45), C(870, 580, 1.55)], [F(9, 0.4), C(660, 540, 2.4), C(660, 525, 2.6)], [F(9, 0.72), C(1060, 540, 2.3), C(1060, 525, 2.5)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Office t={t} door={door}>
          <Person x={1080} y={985} look={RICH} mood={t >= F(9, 0.72) ? "smug" : "angry"} t={t} p={t >= F(9, 0.72) ? pose("point", { turn: -0.3 }) : pose({ turn: -0.3 })} flip lookX={0.6} {...say(t, "CRANE")} seed={9} cut={713} />
          <BigDesk x={1080} y={1000}><g transform="translate(230 0) scale(1.1)"><Briefcase open={1} /></g></BigDesk>
          <Person x={330 + 260 * inn} y={985} look={CDAD} mood={t >= S(9) ? "worried" : "nervous"} t={t} p={inn < 1 ? pose(walk(t), { turn: 0.6 }) : pose({ turn: 0.4 })} lookX={0.6} seed={14} sweat={t >= S(9)} />
          <Person x={200 + 480 * inn} y={985} look={CHASE} mood={t >= S(9) ? "shocked" : "nervous"} t={t} p={inn < 1 ? pose(walk(t), { turn: 0.6 }) : pose({ turn: 0.4, y: t >= F(9, 0.4) ? 8 : 0 })} lookX={0.6} seed={5} sweat={t >= F(9, 0.4)} />
          <Person x={880} y={985} look={YOU} mood="shocked" t={t} p={pose({ turn: -0.3 })} flip lookX={0.6} seed={1} />
        </Office>
      </VFrame>
      {t >= S(8) + 0.4 && t < S(9) && <Label t={t} at={S(8) + 0.4} y={1240} text="CHASE + HIS DAD" bg="#FF8A8A" />}
      {t >= F(9, 0.72) && <Label t={t} at={F(9, 0.72)} y={1240} text="YOU DECIDE 👀" bg="#FFD86B" />}
    </AbsoluteFill>
  );
};
// 10: the vote, options on screen from the first frame; everyone looks at you
const End: React.FC<ShotProps> = ({ t, t1 }) => {
  const yt = React.useContext(YT);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(830, 600, 1.42), C(830, 590, 1.5)]], t1)}>
        <Office t={t} door={1}>
          <Person x={1080} y={985} look={RICH} mood="smug" t={t} p={pose({ turn: -0.3 })} flip lookX={0.6} seed={9} cut={713} />
          <BigDesk x={1080} y={1000}><g transform="translate(230 0) scale(1.1)"><Briefcase open={1} /></g></BigDesk>
          <Person x={590} y={985} look={CDAD} mood="worried" t={t} p={pose({ turn: 0.4 })} lookX={0.6} seed={14} sweat />
          <Person x={680} y={985} look={CHASE} mood="nervous" t={t} p={pose({ turn: 0.4 })} lookX={0.6} seed={5} sweat />
          <Person x={880} y={985} look={YOU} mood="determined" t={t} p={pose({ turn: -0.3 + 0.3 * Math.sin(t * 1.5) })} flip lookX={0.6 * Math.sin(t * 1.5)} seed={1} />
        </Office>
      </VFrame>
      <div style={{ position: "absolute", top: 1180, left: 50, right: 50, display: "flex", gap: 30, fontFamily: font, fontWeight: 900, transform: `scale(${Math.min(1, pop(t, S(10) - 0.15))})` }}>
        {([["SAVE HIS DAD 🙏", "#6BFFA6"], ["FIRE HIM 🔥", "#FF8A8A"]] as const).map(([l, c]) => <div key={l} style={{ flex: 1, padding: "22px 10px", borderRadius: 30, background: "rgba(11,14,26,0.92)", border: `6px solid ${c}`, textAlign: "center", fontSize: 46, color: "#FFFFFF", lineHeight: 1.0 }}>{l}</div>)}
      </div>
      <Pill t={t} at={F(10, 0.4)} text={yt ? "WHICH ONE WOULD YOU PICK? 👇" : "LIKE THE COMMENT YOU PICK 👇"} top={1430} c="#FFE14A" size={44} />
      <Follow t={t} at={F(10, 0.5)} text={yt ? "Subscribe for Part 2" : "+ Follow for Part 2"} top={110} />
    </AbsoluteFill>
  );
};

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, limo: LimoShot, office: OfficeShot, twist: Twist, end: End };
// the HUD: your lunch money: $3.50 -> $0.00 when you hand over the sandwich -> $1,000,000.00 when the briefcase opens
const money = (t: number) => keys(t, [[GIVE - 0.01, 3.5], [GIVE + 0.3, 0], [F(7, 0.35), 0], [F(7, 0.35) + 0.9, 1000000]]);
export const Short: React.FC = () => (
  <VShell titles={{}} timeline={TL} name="crane1" shots={shots} colors={{ YOU: "#7FE3DD", LENA: "#FFB3D9", CHASE: "#FF8A8A", CRANE: "#FFD86B", DRIVER: "#C9D2DE" }} bg="#2A3A5A"
    hud={(t, scene) => scene === "end" ? null
      : <TopCounter t={t} label="YOUR MONEY" value={money(t)} cents moving={(t > GIVE - 0.05 && t < GIVE + 0.35) || (t > F(7, 0.35) - 0.05 && t < F(7, 0.35) + 1)} c={t < F(7, 0.35) && t > GIVE ? "#FF8A8A" : "#6BFFA6"} />} />
);
export const ShortYT: React.FC = () => <YT.Provider value><Short /></YT.Provider>;
