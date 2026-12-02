// The $100 series, Part 1 (1080x1920, full screen). Max bets you can't turn $100 into $10,000 by prom; Ava hears it.
// Garage-sale games -> one is sealed -> $757. Ends: "The most liked comment decides." Counter = your money vs the goal.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/hundred1/timeline.json";
import lips from "../../public/hundred1/lips.json";
import { pop } from "../ll/kit";
import { keys, Person, pose, Mood, Tag, YOU, THEO, AVA, extra, Look, font } from "../v2/kit";
import { lines, at, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { PlusMoney, TopCounter, BandCard, BigWord } from "../v2/shortkit";
import { Hallway, Bedroom, Street, PhoneUp, T } from "../tw/sets";
import { BillUp } from "../mi/sets";

const TL = timeline as Timeline;
const { S, E, F, say } = lines(TL, lips);
export const DURATION = TL.duration;
export const MAX: Look = { skin: "#F3CDB0", hair: "#E8C25A", hairStyle: "slick", top: "#F2F2F2", outfit: "tee", under: "#FF8AB0", pants: "#3A4868", shoes: "#FFFFFF", iris: "#4A7AB0", tall: 1.08 };
const SELLER: Look = { skin: "#E8B48E", hair: "#CFCFD6", hairStyle: "bald", beard: "#CFCFD6", top: "#6A5A8A", outfit: "tee", pants: "#4A4A5A", shoes: "#2A2D3C", iris: "#5A4A3A", tall: 1.02 };
const money = (t: number) => keys(t, [[F(4, 0.55), 100], [F(4, 0.8), 0], [F(8, 0.5), 0], [F(8, 0.8), 640], [F(9, 0.6), 640], [F(9, 0.9), 757]]);

// one boxed game: colored cover; `sealed` adds shrink-wrap shine
const Game: React.FC<{ x: number; y: number; c: string; s?: number; sealed?: boolean; t?: number }> = ({ x, y, c, s = 1, sealed, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-34} y={-46} width={68} height={92} rx={6} fill={c} stroke="#0B0E1A" strokeWidth={4} />
    <rect x={-24} y={-36} width={48} height={30} rx={4} fill="#FFFFFF" opacity={0.85} /><circle cx={0} cy={18} r={12} fill="#FFE14A" />
    {sealed && <path d={`M ${-30 + ((t * 60) % 80)} -44 l 18 0 l -30 88 l -18 0 Z`} fill="#FFFFFF" opacity={0.55} />}
  </g>
);
const COLORS = ["#C2464E", "#2F5DD0", "#3BA55C", "#8A4FD0", "#F08A3C", "#1F8A8A"];
const SaleTable: React.FC<{ x: number; y: number; n: number }> = ({ x, y, n }) => (
  <g>
    <rect x={x - 300} y={y - 190} width={600} height={24} rx={6} fill="#C99A62" />
    <rect x={x - 280} y={y - 166} width={14} height={166} fill="#8A6A3C" /><rect x={x + 266} y={y - 166} width={14} height={166} fill="#8A6A3C" />
    {Array.from({ length: n }, (_, i) => <Game key={i} x={x - 250 + (i % 8) * 72} y={y - 236 - Math.floor(i / 8) * 26} c={COLORS[i % 6]} s={0.8} />)}
    <g transform={`translate(${x + 200} ${y - 330})`}><rect x={-110} y={-40} width={220} height={80} rx={8} fill="#FFFFFF" stroke="#0B0E1A" strokeWidth={4} /><T x={0} y={12} s={34} w={900} c="#C2464E">$2.50 EACH</T></g>
  </g>
);

const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1050, 540, 2.0), C(1050, 530, 2.2)], [S(1) - 0.1, C(1160, 520, 3.0), C(1160, 510, 3.3)], [S(2) - 0.1, C(760, 520, 2.6)], [S(3) - 0.1, C(760, 520, 3.0), C(760, 510, 3.4)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.08)">
        <Hallway t={t}>
          <Person x={760} y={985} look={AVA} mood={t < S(3) ? "shocked" : "determined"} t={t} p={pose("hold", { turn: 0.5 })} lookX={0.7} {...say(t, "AVA")} seed={3} />
          <Person x={1160} y={985} look={MAX} mood="smug" t={t} p={pose("point", { turn: -0.5, aR: 80 })} flip lookX={0.7} {...say(t, "MAX")} seed={12} />
          <Person x={960} y={985} look={YOU} mood={t < S(2) ? "angry" : "determined"} t={t} p={pose("hips", { turn: 0.4 })} lookX={0.6} seed={1} />
        </Hallway>
      </VFrame>
      {t < S(1) && <BigWord t={t} at={0.15} text="$100 → $10,000" c="#6BFFA6" top={360} size={120} />}
      {t >= S(1) && t < S(2) - 0.1 && <BigWord t={t} at={F(1, 0.1)} text="WIN: HIS CAR" c="#6BFFA6" top={360} size={96} />}
      {t >= S(1) && t < S(2) - 0.1 && <BigWord t={t} at={F(1, 0.55)} text="LOSE: HIS BUTLER" c="#FF8A8A" top={480} size={84} />}
    </AbsoluteFill>
  );
};
const Day1: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(960, 560, 1.42), C(980, 560, 1.55)], [S(5) - 0.1, C(900, 760, 2.0)], [S(6) - 0.1, C(1140, 520, 3.0)], [S(7) - 0.1, C(900, 760, 2.2)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.12)" tint="#FFC27A" tintO={0.15}>
        <Street t={t} light="green">
          <Person x={1100} y={985} look={SELLER} mood="happy" t={t} p={pose("reach", { turn: -0.5 })} flip lookX={0.7} seed={9} hold={t >= F(4, 0.6) && t < S(5) ? <BillUp s={1.3} /> : undefined} />
          <SaleTable x={900} y={985} n={24} />
          <Person x={1140} y={985} look={THEO} mood="laugh" t={t} p={pose(t >= S(6) ? "point" : "stand", { turn: -0.5 })} flip lookX={0.7} {...say(t, "THEO")} seed={2} />
          <Person x={720} y={985} look={YOU} mood={t < S(7) ? "determined" : "shocked"} t={t} p={t >= S(4) && t < F(4, 0.6) ? pose("reach", { turn: 0.5 }) : pose("hold", { turn: 0.5 })} lookX={0.7} seed={1} hold={t >= S(4) && t < F(4, 0.6) ? <BillUp s={1.3} /> : undefined} />
          {t >= S(5) && t < S(6) && <Tag t={t} at={S(5) + 0.3} x={900} y={560} text="40 GAMES × $2.50" bg="#FFE14A" size={36} />}
        </Street>
      </VFrame>
      {t >= S(7) && <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <g transform={`translate(540 860) scale(${pop(t, S(7) + 0.1) * 5}) rotate(-6)`}><Game x={0} y={0} c="#C2464E" sealed t={t} /></g>
        <g transform={`translate(540 1250) scale(${pop(t, F(7, 0.5))})`}><rect x={-200} y={-55} width={400} height={100} rx={26} fill="#FFE14A" stroke="#0B0E1A" strokeWidth={6} /><T x={0} y={18} s={56} w={900} c="#0B0E1A">SEALED</T></g>
      </svg>}
    </AbsoluteFill>
  );
};
const Sold: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(900, 640, 1.6), C(900, 640, 1.8)]], t1)} filter="saturate(0.9)" tint="#3A5FC8" tintO={0.2}>
      <Bedroom t={t} clock="9:41" day="SATURDAY" night>
        <Person x={900} y={1094} look={YOU} mood={t < F(8, 0.5) ? "nervous" : "laugh"} t={t} p={pose(t < F(8, 0.5) ? "sit" : "cheer", { hL: 74, kL: -74, hR: 62, kR: -62 })} shadow={false} lookY={0.3} seed={1} hold={t < F(8, 0.5) ? <PhoneUp /> : undefined} />
        {t >= S(9) && Array.from({ length: 8 }, (_, i) => <g key={i} transform={`translate(${620 + (i % 4) * 70} ${1000 - Math.floor(i / 4) * 60}) scale(${pop(t, S(9) + i * 0.12)})`}><rect x={-30} y={-26} width={60} height={52} fill="#C99A62" stroke="#8A6A3C" strokeWidth={3} /><rect x={-30} y={-6} width={60} height={10} fill="#E8C99C" /></g>)}
      </Bedroom>
    </VFrame>
    {t >= F(8, 0.45) && t < S(9) && <BigWord t={t} at={F(8, 0.45)} text="SOLD: $640" c="#6BFFA6" top={360} size={130} />}
    {t >= F(8, 0.45) && t < S(9) && <Tag2 t={t} at={F(8, 0.7)} text="Sealed Mario 64 sold for $1.56M (Heritage Auctions, 2021)" />}
    <PlusMoney t={t} at={F(9, 0.6)} text="+$117" y={880} />
  </AbsoluteFill>
);
// a small source line in screen space
const Tag2: React.FC<{ t: number; at: number; text: string }> = ({ t, at, text }) => t < at ? null : (
  <div style={{ position: "absolute", top: 560, left: 60, right: 60, textAlign: "center", fontFamily: font, fontWeight: 900, fontSize: 34, color: "#0B0E1A", transform: `scale(${Math.min(1, pop(t, at))})` }}><span style={{ background: "#FFFFFF", border: "5px solid #0B0E1A", borderRadius: 14, padding: "6px 18px" }}>{text}</span></div>
);
const Day2: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(11) - 0.1) return (
    <AbsoluteFill style={{ background: "#11131E" }}>
      <VFrame t={t} cam={C(960, 560, 1.42)} filter="saturate(0.8) blur(6px)"><Hallway t={t}><Person x={960} y={985} look={YOU} mood="sad" t={t} p={pose("phone")} seed={1} /></Hallway></VFrame>
      <div style={{ position: "absolute", left: 140, right: 140, top: 420, height: 1000, borderRadius: 50, background: "#FFFFFF", border: "10px solid #0B0E1A", transform: `scale(${Math.min(1, pop(t, S(10) + 0.1))})`, fontFamily: font, fontWeight: 900, overflow: "hidden" }}>
        <div style={{ padding: "26px 30px", fontSize: 34, color: "#0B0E1A", borderBottom: "4px solid #E8E8F0" }}>@max.rich</div>
        <svg viewBox="0 0 800 560" style={{ width: "100%", height: 560, background: "#BFE0FF" }}>
          <rect x={0} y={420} width={800} height={140} fill="#9AA46A" />
          <SaleTableMini /><circle cx={560} cy={260} r={60} fill={YOU.skin} /><rect x={510} y={320} width={100} height={130} rx={30} fill={YOU.top} /><path d="M 500 240 q 60 -70 120 0" fill={YOU.hair} />
        </svg>
        <div style={{ padding: "18px 30px", fontSize: 44, color: "#0B0E1A" }}>GARAGE SALE KID 😂</div>
        <div style={{ padding: "0 30px", fontSize: 40, color: "#E0245E" }}>♥ {Math.round(keys(t, [[S(10) + 0.4, 12], [E(10), 2000]])).toLocaleString("en-US")}</div>
      </div>
    </AbsoluteFill>
  );
  const cam = cuts(t, [[0, C(1160, 520, 3.0)], [S(12) - 0.1, C(760, 520, 3.0), C(760, 510, 3.3)]], t1);
  return (
    <VFrame t={t} cam={cam} filter="saturate(1.08)">
      <Hallway t={t}>
        <Person x={760} y={985} look={AVA} mood="love" t={t} p={pose("hold", { turn: 0.5 })} lookX={0.7} {...say(t, "AVA")} seed={3} />
        <Person x={1160} y={985} look={MAX} mood="laugh" t={t} p={pose("phone", { turn: -0.5 })} flip lookX={0.7} {...say(t, "MAX")} seed={12} />
      </Hallway>
    </VFrame>
  );
};
const SaleTableMini: React.FC = () => (
  <g><rect x={120} y={380} width={320} height={16} fill="#C99A62" />{Array.from({ length: 6 }, (_, i) => <rect key={i} x={135 + i * 50} y={330} width={40} height={50} rx={4} fill={COLORS[i]} stroke="#0B0E1A" strokeWidth={3} />)}</g>
);
// line 13: you, Max laughing, Ava watching, a progress bar filling to 7.6%; line 14: the vote card with a bouncing arrow
const End: React.FC<ShotProps> = ({ t, t0 }) => {
  if (t < S(14) - 0.1) {
    const fill = 0.0757 * Math.min(1, pop(t, F(13, 0.45)));
    return (
      <AbsoluteFill>
        <VFrame t={t} cam={cuts(t, [[0, C(960, 560, 1.42), C(960, 560, 1.7)]], S(14))} filter="saturate(1.08)">
          <Hallway t={t}>
            <Person x={1150} y={985} look={MAX} mood="laugh" t={t} p={pose("point", { turn: -0.5, aR: 80 })} flip lookX={0.7} seed={12} />
            <Person x={790} y={985} look={AVA} mood="love" t={t} p={pose("hold", { turn: 0.5 })} lookX={0.7} seed={3} />
            <Person x={960} y={985} look={YOU} mood="determined" t={t} p={pose("hips", { turn: 0 })} seed={1} />
          </Hallway>
        </VFrame>
        <BigWord t={t} at={t0 + 0.1} text="29 DAYS LEFT" c="#FFFFFF" top={300} size={110} />
        <div style={{ position: "absolute", left: 90, right: 90, top: 1380, height: 70, borderRadius: 35, background: "#0B0E1A", border: "6px solid #FFFFFF", overflow: "hidden" }}>
          <div style={{ width: `${fill * 100}%`, height: "100%", background: "#6BFFA6" }} />
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 1280, textAlign: "center", fontFamily: font, fontWeight: 900, fontSize: 64, color: "#6BFFA6", WebkitTextStroke: "10px #0B0E1A", paintOrder: "stroke fill" }}>$757 / $10,000</div>
        {t > F(13, 0.7) && <BigWord t={t} at={F(13, 0.7)} text="$9,243 TO GO" c="#FF8A8A" top={440} size={96} />}
      </AbsoluteFill>
    );
  }
  return (
    <BandCard t={t} at={S(14)} bg="#11131E">
      <div style={{ fontSize: 76, color: "#FFFFFF", lineHeight: 1.1 }}>THE MOST LIKED<br /><span style={{ color: "#FFE14A" }}>COMMENT DECIDES</span><br />WHAT I DO NEXT</div>
      <div style={{ fontSize: 140, transform: `translateY(${Math.abs(Math.sin(t * 5)) * 40}px)` }}>👇</div>
    </BandCard>
  );
};
const Part: React.FC = () => (
  <div style={{ position: "absolute", top: 70, left: 40, padding: "8px 22px", borderRadius: 16, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 40, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 1</div>
);

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, day1: Day1, sold: Sold, day2: Day2, end: End };
export const Short: React.FC = () => (
  <VShell titles={{ day1: "DAY 1", sold: "SOLD", day2: "DAY 2" }} timeline={TL} name="hundred1" shots={shots} colors={{ THEO: "#FFB37A", YOU: "#7FE3DD", AVA: "#C9B0FF", MAX: "#FF8AB0" }} bg="#1E3A2A"
    hud={(t, scene) => <>{scene !== "end" && <TopCounter t={t} label="GOAL: $10,000 BY PROM" value={money(t)} moving={Math.abs(money(t + 0.05) - money(t)) > 1} />}<Part /></>} />
);
