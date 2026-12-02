// The $100 series, Part 1 (1080x1920, full screen). At the burger place, Max tips you $100: "more than you'll ever
// make". You bet him $10,000 in 30 days. Ava (a girl in his group you've never talked to) thinks he's mean, nothing more.
// Garage-sale games -> one sealed -> $757. Monday: Ava asks if it's true, walks away, looks back. Comments decide.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/hundred1/timeline.json";
import lips from "../../public/hundred1/lips.json";
import { pop, ease } from "../ll/kit";
import { keys, Person, pose, walk, Mood, Tag, YOU, THEO, AVA, extra, Look, font } from "../v2/kit";
import { lines, at, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { PlusMoney, TopCounter, BandCard, BigWord } from "../v2/shortkit";
import { Hallway, Bedroom, Street, PhoneUp, T } from "../tw/sets";
import { Diner, DinerCounter, BillUp } from "../mi/sets";

const TL = timeline as Timeline;
const { S, E, F, say } = lines(TL, lips);
export const DURATION = TL.duration;
export const MAX: Look = { skin: "#F3CDB0", hair: "#E8C25A", hairStyle: "slick", top: "#F2F2F2", outfit: "tee", under: "#FF8AB0", pants: "#3A4868", shoes: "#FFFFFF", iris: "#4A7AB0", tall: 1.08 };
export const UNIFORM: Look = { ...YOU, top: "#C2464E", outfit: "tee" };
const FRIEND: Look = { ...extra(6), tall: 1.04 };
const SELLER: Look = { skin: "#E8B48E", hair: "#CFCFD6", hairStyle: "bald", beard: "#CFCFD6", top: "#6A5A8A", outfit: "tee", pants: "#4A4A5A", shoes: "#2A2D3C", iris: "#5A4A3A", tall: 1.02 };
const money = (t: number) => keys(t, [[F(0, 0.5), 0], [F(0, 0.8), 100], [F(7, 0.5), 100], [F(7, 0.8), 0], [F(10, 0.5), 0], [F(10, 0.8), 640], [F(12, 0.6), 640], [F(12, 0.9), 757]]);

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
const Src: React.FC<{ t: number; at: number; text: string }> = ({ t, at, text }) => t < at ? null : (
  <div style={{ position: "absolute", top: 560, left: 60, right: 60, textAlign: "center", fontFamily: font, fontWeight: 900, fontSize: 34, color: "#0B0E1A", transform: `scale(${Math.min(1, pop(t, at))})` }}><span style={{ background: "#FFFFFF", border: "5px solid #0B0E1A", borderRadius: 14, padding: "6px 18px" }}>{text}</span></div>
);

// the burger place: you behind the counter, Max at it, Ava and a friend behind him
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(960, 560, 1.42), C(960, 560, 1.6)], [S(1) - 0.1, C(1080, 520, 3.0), C(1080, 510, 3.3)], [S(2) - 0.1, C(800, 520, 3.0)], [S(3) - 0.1, C(1080, 520, 2.6), C(1080, 510, 2.9)],
    [S(4) - 0.1, C(1250, 520, 3.0), C(1250, 510, 3.4)], [S(6) - 0.1, C(1080, 520, 3.0)]], t1);
  const tip = ease(t, 0.1, 0.9);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)" tint="#FFC27A" tintO={0.15}>
        <Diner t={t}>
          <Person x={1380} y={985} look={FRIEND} mood="laugh" t={t} p={pose("hips", { turn: -0.5 })} flip lookX={0.7} seed={16} />
          <Person x={1250} y={985} look={AVA} mood={at<Mood>(t, [[0, "laugh"], [F(4, 0.5), "neutral"], [S(5), "worried"], [S(6), "deadpan"]])} t={t} p={pose("hold", { turn: -0.5 })} flip lookX={0.7} {...say(t, "AVA")} seed={3} />
          <Person x={800} y={985} look={UNIFORM} mood={at<Mood>(t, [[0, "shocked"], [S(1), "angry"], [S(2), "determined"]])} t={t} p={pose(t >= S(2) && t < S(3) ? "point" : "stand", { turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} cut={-220} />
          <DinerCounter x={800} y={985} w={520} />
          <Person x={1080} y={985} look={MAX} mood={t < S(5) ? "smug" : "laugh"} t={t} p={pose(t < 1 ? "reach" : "hips", { turn: -0.5 })} flip lookX={0.7} {...say(t, "MAX")} seed={12} />
          {t < 1.2 && <g transform={`translate(${1040 - tip * 220} ${700 - Math.sin(tip * Math.PI) * 120}) rotate(${tip * 400})`}><BillUp s={1.6} /></g>}
          {t >= 1.2 && t < S(4) && <g transform="translate(830 752)"><BillUp s={1.4} /></g>}
        </Diner>
      </VFrame>
      {t < S(1) && <BigWord t={t} at={0.9} text="A $100 TIP" c="#6BFFA6" top={330} size={120} />}
      {t >= S(3) && t < S(4) - 0.1 && <BigWord t={t} at={F(3, 0.15)} text="WIN: HIS CAR" c="#6BFFA6" top={330} size={96} />}
      {t >= S(3) && t < S(4) - 0.1 && <BigWord t={t} at={F(3, 0.55)} text="LOSE: PROM IN UNIFORM" c="#FF8A8A" top={450} size={70} />}
      {t >= S(4) && t < S(5) && <BigWord t={t} at={F(4, 0.75)} text="AVA" c="#C9B0FF" top={330} size={120} />}
    </AbsoluteFill>
  );
};
const Day1: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(960, 560, 1.42), C(980, 560, 1.55)], [S(8) - 0.1, C(1140, 520, 3.0)], [S(9) - 0.1, C(760, 560, 2.2)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.12)" tint="#FFC27A" tintO={0.15}>
        <Street t={t} light="green">
          <Person x={1100} y={985} look={SELLER} mood="happy" t={t} p={pose("reach", { turn: -0.5 })} flip lookX={0.7} seed={9} hold={t >= F(7, 0.6) && t < S(8) ? <BillUp s={1.3} /> : undefined} />
          <SaleTable x={900} y={985} n={24} />
          <Person x={1140} y={985} look={THEO} mood={t < S(9) ? "laugh" : "shocked"} t={t} p={pose(t >= S(8) && t < S(9) ? "point" : "stand", { turn: -0.5 })} flip lookX={0.7} {...say(t, "THEO")} seed={2} />
          <Person x={720} y={985} look={YOU} mood={t < S(9) ? "determined" : "smug"} t={t} p={t >= S(9) ? pose("holdUp", { turn: 0.5, aR: 120 }) : t >= S(7) && t < F(7, 0.6) ? pose("reach", { turn: 0.5 }) : pose("hold", { turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} hold={t >= S(9) ? <Game x={0} y={-50} c="#C2464E" s={0.7} sealed t={t} /> : t >= S(7) && t < F(7, 0.6) ? <BillUp s={1.3} /> : undefined} />
          {t >= S(7) && t < S(8) && <Tag t={t} at={F(7, 0.4)} x={900} y={560} text="40 GAMES × $2.50" bg="#FFE14A" size={36} />}
        </Street>
      </VFrame>
      {t >= F(9, 0.4) && <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <g transform={`translate(780 700) scale(${pop(t, F(9, 0.4)) * 3.2}) rotate(8)`}><Game x={0} y={0} c="#C2464E" sealed t={t} /></g>
        <g transform={`translate(780 920) scale(${pop(t, F(9, 0.6))})`}><rect x={-170} y={-50} width={340} height={90} rx={24} fill="#FFE14A" stroke="#0B0E1A" strokeWidth={6} /><T x={0} y={16} s={52} w={900} c="#0B0E1A">SEALED</T></g>
      </svg>}
    </AbsoluteFill>
  );
};
const Sold: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(900, 640, 1.6), C(900, 640, 1.8)], [S(11) - 0.1, C(1000, 600, 1.42)]], t1)} filter="saturate(0.95)" tint="#3A5FC8" tintO={0.18}>
      <Bedroom t={t} clock="9:41" day="SUNDAY" night>
        {t >= S(11) - 0.1 && <Person x={1150} y={985} look={THEO} mood="laugh" t={t} p={pose("cheer")} flip lookX={0.6} {...say(t, "THEO")} seed={2} />}
        <Person x={900} y={1094} look={YOU} mood={t < F(10, 0.5) ? "nervous" : "laugh"} t={t} p={pose(t < F(10, 0.5) ? "sit" : "cheer", { hL: 74, kL: -74, hR: 62, kR: -62 })} shadow={false} lookY={0.3} seed={1} hold={t < F(10, 0.5) ? <PhoneUp /> : undefined} />
        {t >= S(12) && Array.from({ length: 8 }, (_, i) => <g key={i} transform={`translate(${620 + (i % 4) * 70} ${1000 - Math.floor(i / 4) * 60}) scale(${pop(t, S(12) + i * 0.12)})`}><rect x={-30} y={-26} width={60} height={52} fill="#C99A62" stroke="#8A6A3C" strokeWidth={3} /><rect x={-30} y={-6} width={60} height={10} fill="#E8C99C" /></g>)}
      </Bedroom>
    </VFrame>
    {t >= F(10, 0.45) && t < S(11) && <BigWord t={t} at={F(10, 0.45)} text="SOLD: $640" c="#6BFFA6" top={340} size={130} />}
    {t >= F(10, 0.45) && t < S(11) && <Src t={t} at={F(10, 0.7)} text="Sealed Mario 64 sold for $1.56M (Heritage Auctions, 2021)" />}
    <PlusMoney t={t} at={F(12, 0.6)} text="+$117" y={880} />
  </AbsoluteFill>
);
// Monday: Ava comes to your locker, asks, walks away, looks back
const Monday: React.FC<ShotProps> = ({ t, t1 }) => {
  const inK = Math.min(1, Math.max(0, (t - S(13)) / 0.9));
  const leave = ease(t, S(17), F(17, 0.55));
  const back = t >= F(17, 0.55);
  const cam = cuts(t, [[0, C(960, 560, 1.42)], [S(14) - 0.1, C(1100, 520, 3.0), C(1100, 510, 3.3)], [S(15) - 0.1, C(820, 520, 3.0)], [S(16) - 0.1, C(1100, 520, 3.2)], [S(17) - 0.1, C(1000, 560, 1.42)], [F(17, 0.55), C(1300, 520, 3.0)]], t1);
  return (
    <VFrame t={t} cam={cam} filter="saturate(1.08)">
      <Hallway t={t}>
        <Person x={1100 + (1 - inK) * 400 + leave * 200} y={985} look={AVA} mood={at<Mood>(t, [[0, "neutral"], [S(16), "shocked"], [F(17, 0.55), "smug"]])} t={t}
          p={inK < 1 ? pose(walk(t), { turn: -0.6 }) : leave > 0 && leave < 1 ? pose(walk(t), { turn: 0.6 }) : back ? pose("hold", { turn: -0.3 }) : pose("hold", { turn: -0.5 })}
          flip={!(leave > 0 && leave < 1)} lookX={0.7} {...say(t, "AVA")} seed={3} />
        <Person x={820} y={985} look={YOU} mood={at<Mood>(t, [[0, "neutral"], [S(14), "shocked"], [S(15), "smug"], [S(17), "love"]])} t={t} p={pose({ turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
      </Hallway>
    </VFrame>
  );
};
// line 18: you, Max laughing, Ava watching from further, a progress bar; line 19: the vote card
const End: React.FC<ShotProps> = ({ t, t0 }) => {
  if (t < S(19) - 0.1) {
    const fill = 0.0757 * Math.min(1, pop(t, F(18, 0.3)));
    return (
      <AbsoluteFill>
        <VFrame t={t} cam={cuts(t, [[0, C(960, 560, 1.42), C(960, 560, 1.7)]], S(19))} filter="saturate(1.08)">
          <Hallway t={t}>
            <Person x={1150} y={985} look={MAX} mood="laugh" t={t} p={pose("point", { turn: -0.5, aR: 80 })} flip lookX={0.7} seed={12} />
            <Person x={780} y={985} look={AVA} mood="neutral" t={t} p={pose("hold", { turn: 0.5 })} lookX={0.7} seed={3} s={0.92} />
            <Person x={960} y={985} look={YOU} mood="determined" t={t} p={pose("hips", { turn: 0 })} seed={1} />
          </Hallway>
        </VFrame>
        <BigWord t={t} at={t0 + 0.1} text="29 DAYS LEFT" c="#FFFFFF" top={300} size={110} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 1280, textAlign: "center", fontFamily: font, fontWeight: 900, fontSize: 64, color: "#6BFFA6", WebkitTextStroke: "10px #0B0E1A", paintOrder: "stroke fill" }}>$757 / $10,000</div>
        <div style={{ position: "absolute", left: 90, right: 90, top: 1380, height: 70, borderRadius: 35, background: "#0B0E1A", border: "6px solid #FFFFFF", overflow: "hidden" }}><div style={{ width: `${fill * 100}%`, height: "100%", background: "#6BFFA6" }} /></div>
      </AbsoluteFill>
    );
  }
  return (
    <BandCard t={t} at={S(19)} bg="#11131E">
      <div style={{ fontSize: 76, color: "#FFFFFF", lineHeight: 1.1 }}>THE MOST LIKED<br /><span style={{ color: "#FFE14A" }}>COMMENT DECIDES</span><br />WHAT I DO NEXT</div>
      <div style={{ fontSize: 140, transform: `translateY(${Math.abs(Math.sin(t * 5)) * 40}px)` }}>👇</div>
    </BandCard>
  );
};
const Part: React.FC = () => (
  <div style={{ position: "absolute", top: 70, left: 40, padding: "8px 22px", borderRadius: 16, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 40, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 1</div>
);

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, day1: Day1, sold: Sold, monday: Monday, end: End };
export const Short: React.FC = () => (
  <VShell titles={{ day1: "SATURDAY", sold: "SOLD", monday: "MONDAY" }} timeline={TL} name="hundred1" shots={shots} colors={{ THEO: "#FFB37A", YOU: "#7FE3DD", AVA: "#C9B0FF", MAX: "#FF8AB0" }} bg="#1E3A2A"
    hud={(t, scene) => <>{scene !== "end" && <TopCounter t={t} label="GOAL: $10,000 IN 30 DAYS" value={money(t)} moving={Math.abs(money(t + 0.05) - money(t)) > 1} />}<Part /></>} />
);
