// The $100 series, Part 1 (1080x1920, full screen). At the burger place you work at, Max (his dad owns the mall) humiliates
// the new waitress; you stand up to him in front of everyone; to save face he bets you $100 -> $10,000 by prom (win:
// his car; lose: fired). Ava, in his booth, calls him a jerk. Garage-sale games -> $757. Monday: Ava asks if it's
// true, almost smiles. Max posts the bet (40,000 views). "The most liked comment decides." Bible: youtube/crush-series.md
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
const money = (t: number) => keys(t, [[F(7, 0.55), 0], [F(7, 0.8), 100], [F(13, 0.5), 100], [F(13, 0.8), 0], [F(17, 0.25), 0], [F(17, 0.45), 640], [F(17, 0.75), 640], [F(17, 0.95), 757]]);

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

const WAITRESS: Look = { skin: "#C98B62", hair: "#2A1D17", hairStyle: "pony", top: "#C2464E", outfit: "tee", pants: "#2A2D3C", shoes: "#2A2D3C", iris: "#4A3A2A", lashes: true, tall: 0.98 };
const CUST1: Look = { ...extra(2), tall: 1.0 }, CUST2: Look = { ...extra(7), tall: 0.98 }, CUST3: Look = { ...extra(10), tall: 1.0 }, CUST4: Look = { ...extra(13), tall: 0.96 };
const Burger: React.FC = () => <g transform="translate(0 -14)"><ellipse rx={20} ry={9} fill="#E0A04A" /><rect x={-20} y={0} width={40} height={6} fill="#5A3A22" /><ellipse cy={9} rx={20} ry={6} fill="#E0A04A" /></g>;
// a background diner who eats, chats, and turns to stare when something happens (never just stands blinking)
const Diner1: React.FC<{ t: number; x: number; look: Look; seed: number; flip?: boolean; react: number; mood: Mood; film?: boolean; y?: number; s?: number }> = ({ t, x, look, seed, flip, react, mood, film, y = 858, s = 0.66 }) => {
  const eating = t < react ? 30 + 40 * Math.max(0, Math.sin(t * 2 + seed)) : 0;
  return <Person x={x} y={y} s={s} look={look} mood={t < react ? (Math.sin(t + seed) > 0 ? "happy" : "neutral") : mood} t={t} talk={t < react && Math.sin(t * 0.7 + seed) > 0.3}
    p={film && t >= react ? pose("holdUp", { turn: flip ? -0.4 : 0.4, aR: 130 }) : pose("sit", { aR: eating, eR: -60 - eating, turn: flip ? -0.4 : 0.4 })} flip={flip} lookX={t >= react ? (flip ? 0.8 : 0.8) : Math.sin(t * 0.5 + seed) * 0.4} seed={seed} shadow={false}
    hold={film && t >= react ? <g transform="scale(-1 1)"><PhoneUp /></g> : t < react ? <Burger /> : undefined} />;
};
// the burger place, busy: booths of diners behind, the counter, you, the new waitress, Max; Ava and his friend in the front booth
const Restaurant: React.FC<{ t: number; react: number; you: Mood; max: Mood; ava: Mood; crowd: Mood; waitress?: Mood; maxPose?: string; youPose?: string; bill?: boolean; sign?: boolean; avaUp?: boolean; plate?: number }> = ({ t, react, you, max, ava, crowd, waitress = "sad", maxPose = "hips", youPose = "stand", bill, sign, avaUp, plate = -1 }) => {
  const fly = plate >= 0 ? Math.min(1, Math.max(0, (t - plate) / 0.5)) : 1;
  return (
    <Diner t={t}>
      <rect x={560} y={712} width={820} height={18} rx={6} fill="#8A5A3A" />
      <Diner1 t={t} x={640} look={CUST1} seed={21} react={react} mood={crowd} />
      <Diner1 t={t} x={860} look={CUST2} seed={23} flip react={react + 0.2} mood={crowd} />
      <Diner1 t={t} x={1000} look={CUST4} seed={25} react={react + 0.15} mood={crowd} />
      <Diner1 t={t} x={1180} look={FRIEND} seed={16} flip react={react + 0.3} mood={crowd === "laugh" ? "laugh" : "shocked"} film />
      <Diner1 t={t} x={1340} look={CUST3} seed={24} flip react={react + 0.1} mood={crowd} />
      <Person x={1250} y={avaUp ? 985 : 1060} look={AVA} mood={ava} t={t} p={avaUp ? pose("hips", { turn: -0.5 }) : pose("sit", { turn: -0.5 })} flip lookX={0.7} {...say(t, "AVA")} seed={3} shadow={avaUp} />
      <Person x={760} y={985} look={UNIFORM} mood={you} t={t} p={pose(youPose, { turn: 0.5, lean: youPose === "holdBoth" ? 14 : 0 })} lookX={0.7} {...say(t, "YOU")} seed={1} cut={-220} />
      <DinerCounter x={760} y={985} w={460} />
      {bill && <g transform="translate(860 752)"><BillUp s={1.4} /></g>}
      {/* the cold burger, slammed on the counter; fries fly */}
      {plate >= 0 && <g transform={`translate(${840 - fly * 30} ${752 - Math.sin(fly * Math.PI) * 30})`}><g transform="scale(1.8)"><ellipse rx={46} ry={12} fill="#FFFFFF" stroke="#C9C9D6" strokeWidth={3} /><Burger /></g></g>}
      {plate >= 0 && fly < 1 && Array.from({ length: 9 }, (_, i) => <rect key={i} x={830 + (i - 4) * 18 * fly * 6} y={740 - Math.sin(fly * Math.PI) * (60 + i * 12) + fly * 40} width={8} height={30} rx={3} fill="#F2C14E" transform={`rotate(${i * 40 + fly * 300} ${830 + (i - 4) * 18 * fly * 6} ${740})`} />)}
      <Person x={920} y={985} look={WAITRESS} mood={waitress} t={t} p={pose("holdBoth", { turn: 0.3 })} lookX={0.6} {...say(t, "WAITRESS")} seed={22} tear={waitress === "cry"} />
      <Person x={1090} y={985} look={MAX} mood={max} t={t} p={pose(maxPose, { turn: -0.5, aR: 80, lean: maxPose === "reach" ? 12 : 0 })} flip lookX={0.7} {...say(t, "MAX")} seed={12} />
    </Diner>
  );
};
const REC: React.FC<{ t: number; at: number }> = ({ t, at }) => t < at ? null : (
  <div style={{ position: "absolute", top: 210, right: 40, padding: "6px 18px", borderRadius: 14, background: "rgba(11,14,26,0.85)", border: "4px solid #FF4B4B", fontFamily: font, fontWeight: 900, fontSize: 34, color: "#FFFFFF" }}><span style={{ color: "#FF4B4B", opacity: Math.sin(t * 6) > 0 ? 1 : 0.3 }}>●</span> REC · Max's friend</div>
);
// hook: pure dialogue. Line 0 opens on the slammed plate (shake, fries, every head turns)
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(860, 720, 2.6), C(860, 710, 2.9)], [0.75, C(1060, 560, 1.42), C(1060, 560, 1.55)], [S(1) - 0.1, C(920, 520, 3.2), C(920, 510, 3.5)], [S(2) - 0.1, C(1090, 520, 3.0), C(1090, 510, 3.4)], [S(3) - 0.1, C(760, 520, 2.8), C(760, 510, 3.2)],
    [S(4) - 0.1, C(1000, 560, 1.42), C(1000, 560, 1.55)], [S(5) - 0.1, C(1090, 520, 3.2)], [S(6) - 0.1, C(760, 520, 3.0), C(760, 510, 3.4)]], t1);
  const shake = Math.max(0, 1 - t / 0.5) * 14 + (t >= S(3) && t < S(3) + 0.35 ? 8 : 0);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} shake={shake} filter="saturate(1.12)" tint="#FFC27A" tintO={0.15}>
        <Restaurant sign t={t} react={0.25} plate={0} you={at<Mood>(t, [[0, "shocked"], [S(3), "angry"], [S(5), "determined"], [S(6), "smug"]])} max={at<Mood>(t, [[0, "angry"], [S(2), "smug"], [S(4), "smug"], [S(6), "shocked"]])}
          ava={at<Mood>(t, [[0, "neutral"], [S(3), "shocked"], [S(6), "laugh"]])} crowd={t >= S(6) ? "laugh" : "shocked"} waitress={t < S(3) ? "cry" : "shocked"}
          maxPose={t < 0.6 ? "reach" : t >= S(2) && t < S(3) ? "point" : "hips"} youPose={t >= S(3) && t < S(4) ? "holdBoth" : "stand"} />
      </VFrame>
      <REC t={t} at={S(3) + 0.3} />
      {t >= S(4) && t < S(5) && <BigWord t={t} at={F(4, 0.2)} text="HIS DAD OWNS THE MALL" c="#FFFFFF" top={330} size={68} />}
      {t >= S(6) && <BigWord t={t} at={F(6, 0.6)} text="OHHHH" c="#FFE14A" top={330} size={130} />}
    </AbsoluteFill>
  );
};
const Bet: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1090, 520, 3.0), C(1090, 510, 3.4)], [F(7, 0.5), C(900, 760, 2.4)], [S(8) - 0.1, C(1090, 520, 2.6), C(1090, 510, 2.9)], [S(9) - 0.1, C(920, 520, 3.2)],
    [S(10) - 0.1, C(760, 520, 3.0), C(760, 510, 3.4)], [S(11) - 0.1, C(1250, 520, 2.6), C(1250, 510, 2.9)], [S(12) - 0.1, C(1090, 520, 3.0)]], t1);
  const slap = F(7, 0.55);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} shake={t >= slap && t < slap + 0.3 ? 10 : 0} filter="saturate(1.12)" tint="#FFC27A" tintO={0.15}>
        <Restaurant t={t} react={-1} you={at<Mood>(t, [[0, "smug"], [S(8), "nervous"], [S(9), "worried"], [S(10), "determined"]])} max={at<Mood>(t, [[0, "angry"], [S(8), "smug"], [S(12), "laugh"]])}
          ava={at<Mood>(t, [[0, "neutral"], [S(10), "shocked"], [S(11), "angry"], [S(12), "deadpan"]])} crowd="shocked" waitress={t >= S(9) && t < S(10) ? "worried" : "shocked"}
          maxPose={t >= F(7, 0.3) && t < S(8) ? "reach" : t >= S(8) && t < S(9) ? "point" : "hips"} bill={t >= slap} avaUp={t >= S(11)} />
      </VFrame>
      <REC t={t} at={0} />
      {t >= slap && t < slap + 0.15 && <AbsoluteFill style={{ background: "#FFFFFF", opacity: 0.6 }} />}
      {t >= S(8) && t < S(9) - 0.1 && <BigWord t={t} at={F(8, 0.15)} text="WIN: HIS CAR" c="#6BFFA6" top={330} size={96} />}
      {t >= S(8) && t < S(9) - 0.1 && <BigWord t={t} at={F(8, 0.45)} text="LOSE: FIRED" c="#FF8A8A" top={450} size={90} />}
      {t >= S(10) && t < S(11) && <BigWord t={t} at={S(10) + 0.05} text="DEAL." c="#FFE14A" top={330} size={160} />}
      {t >= S(12) && <BigWord t={t} at={F(12, 0.15)} text="AVA" c="#C9B0FF" top={330} size={130} />}
    </AbsoluteFill>
  );
};
const Day1: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(960, 560, 1.42), C(980, 560, 1.55)], [S(14) - 0.1, C(1140, 520, 3.0)], [S(15) - 0.1, C(720, 520, 3.0)], [S(16) - 0.1, C(760, 560, 2.2)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.12)" tint="#FFC27A" tintO={0.15}>
        <Street t={t} light="green">
          <Person x={1100} y={985} look={SELLER} mood="happy" t={t} p={pose("reach", { turn: -0.5 })} flip lookX={0.7} seed={9} hold={t >= F(13, 0.5) && t < S(14) ? <BillUp s={1.3} /> : undefined} />
          <SaleTable x={900} y={985} n={24} />
          <Person x={1140} y={985} look={THEO} mood={t < S(16) ? "laugh" : "shocked"} t={t} p={pose(t >= S(14) && t < S(16) ? "point" : "stand", { turn: -0.5 })} flip lookX={0.7} {...say(t, "THEO")} seed={2} />
          <Person x={720} y={985} look={YOU} mood={t < S(16) ? "determined" : "smug"} t={t} p={t >= S(16) ? pose("holdUp", { turn: 0.5, aR: 120 }) : t >= S(13) && t < F(13, 0.5) ? pose("reach", { turn: 0.5 }) : pose("hold", { turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} hold={t >= S(16) ? <Game x={0} y={-50} c="#C2464E" s={0.7} sealed t={t} /> : t >= S(13) && t < F(13, 0.5) ? <BillUp s={1.3} /> : undefined} />
          {t < S(14) && <Tag t={t} at={F(13, 0.55)} x={900} y={560} text="40 GAMES × $2.50" bg="#FFE14A" size={36} />}
        </Street>
      </VFrame>
      {t >= F(16, 0.4) && <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <g transform={`translate(780 700) scale(${pop(t, F(16, 0.4)) * 3.2}) rotate(8)`}><Game x={0} y={0} c="#C2464E" sealed t={t} /></g>
        <g transform={`translate(780 920) scale(${pop(t, F(16, 0.6))})`}><rect x={-170} y={-50} width={340} height={90} rx={24} fill="#FFE14A" stroke="#0B0E1A" strokeWidth={6} /><T x={0} y={16} s={52} w={900} c="#0B0E1A">SEALED</T></g>
      </svg>}
    </AbsoluteFill>
  );
};
const Sold: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(900, 640, 1.6), C(900, 640, 1.8)]], t1)} filter="saturate(0.95)" tint="#3A5FC8" tintO={0.18}>
      <Bedroom t={t} clock="9:41" day="SUNDAY" night>
        <Person x={900} y={1094} look={YOU} mood={t < F(17, 0.3) ? "nervous" : "laugh"} t={t} p={pose(t < F(17, 0.3) ? "sit" : "cheer", { hL: 74, kL: -74, hR: 62, kR: -62 })} shadow={false} lookY={0.3} seed={1} hold={t < F(17, 0.3) ? <PhoneUp /> : undefined} />
        {t >= F(17, 0.6) && Array.from({ length: 8 }, (_, i) => <g key={i} transform={`translate(${620 + (i % 4) * 70} ${1000 - Math.floor(i / 4) * 60}) scale(${pop(t, F(17, 0.6) + i * 0.1)})`}><rect x={-30} y={-26} width={60} height={52} fill="#C99A62" stroke="#8A6A3C" strokeWidth={3} /><rect x={-30} y={-6} width={60} height={10} fill="#E8C99C" /></g>)}
      </Bedroom>
    </VFrame>
    {t < F(17, 0.7) && <BigWord t={t} at={F(17, 0.25)} text="SOLD: $640" c="#6BFFA6" top={340} size={130} />}
    <Src t={t} at={F(17, 0.3)} text="Sealed Mario 64 sold for $1.56M (Heritage Auctions, 2021)" />
    <PlusMoney t={t} at={F(17, 0.75)} text="+$117" y={880} />
  </AbsoluteFill>
);
// Monday: Ava stops at your locker; close-ups back and forth; she almost smiles
const Monday: React.FC<ShotProps> = ({ t, t1 }) => {
  const inK = Math.min(1, Math.max(0, (t - S(18)) / 0.9));
  const cam = cuts(t, [[0, C(960, 560, 1.42)], [S(19) - 0.1, C(1100, 520, 3.0), C(1100, 510, 3.3)], [S(20) - 0.1, C(820, 520, 3.0)], [S(21) - 0.1, C(1100, 520, 3.0)], [S(22) - 0.1, C(820, 520, 3.0), C(820, 510, 3.3)], [S(23) - 0.1, C(1100, 520, 3.4), C(1100, 510, 3.8)]], t1);
  return (
    <VFrame t={t} cam={cam} filter="saturate(1.08)">
      <Hallway t={t}>
        <Person x={1100 + (1 - inK) * 400} y={985} look={AVA} mood={at<Mood>(t, [[0, "neutral"], [S(20), "shocked"], [S(21), "deadpan"], [S(23), "happy"]])} t={t} p={inK < 1 ? pose(walk(t), { turn: -0.6 }) : pose("hold", { turn: -0.5 })} flip lookX={0.7} {...say(t, "AVA")} seed={3} />
        <Person x={820} y={985} look={YOU} mood={at<Mood>(t, [[0, "neutral"], [S(19), "shocked"], [S(20), "smug"], [S(22), "determined"]])} t={t} p={pose({ turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
      </Hallway>
    </VFrame>
  );
};
// line 27: Max's post, the views racing to 40,000 over the hallway; line 28: $757 bar + the vote
const End: React.FC<ShotProps> = ({ t, t0 }) => {
  if (t < S(25) - 0.1) {
    const views = Math.round(keys(t, [[S(24) + 0.4, 120], [E(24), 40000]]));
    return (
      <AbsoluteFill>
        <VFrame t={t} cam={C(960, 560, 1.6)} filter="saturate(1.05)">
          <Hallway t={t}><Person x={960} y={985} look={YOU} mood="shocked" t={t} p={pose("phone")} seed={1} /><Person x={760} y={985} look={CUST1} mood="laugh" t={t} p={pose("phone", { turn: 0.5 })} seed={21} s={0.95} /><Person x={1160} y={985} look={CUST2} mood="laugh" t={t} p={pose("phone", { turn: -0.5 })} flip seed={23} s={0.95} /></Hallway>
        </VFrame>
        <div style={{ position: "absolute", left: 120, right: 120, top: 380, borderRadius: 44, background: "#FFFFFF", border: "10px solid #0B0E1A", transform: `scale(${Math.min(1, pop(t, t0 + 0.1))}) rotate(-2deg)`, fontFamily: font, fontWeight: 900, overflow: "hidden", boxShadow: "0 24px 0 rgba(0,0,0,0.3)" }}>
          <div style={{ padding: "22px 28px", fontSize: 34, color: "#0B0E1A", borderBottom: "4px solid #E8E8F0" }}>@max.rich</div>
          <div style={{ padding: "26px 28px", fontSize: 58, color: "#0B0E1A", lineHeight: 1.1 }}>Burger Boy has 29 days to make $10,000 😂</div>
          <div style={{ padding: "0 28px 26px", fontSize: 50, color: "#E0245E" }}>👁 {views.toLocaleString("en-US")} views</div>
        </div>
      </AbsoluteFill>
    );
  }
  return (
    <BandCard t={t} at={S(25) - 0.12} bg="#11131E">
      <div style={{ fontSize: 60, color: "#6BFFA6" }}>$757 / $10,000</div>
      <div style={{ width: 760, height: 56, borderRadius: 28, background: "#0B0E1A", border: "6px solid #FFFFFF", overflow: "hidden" }}><div style={{ width: `${7.57 * Math.min(1, pop(t, S(25) + 0.2))}%`, height: "100%", background: "#6BFFA6" }} /></div>
      <div style={{ fontSize: 72, color: "#FFFFFF", lineHeight: 1.1, marginTop: 30 }}>THE MOST LIKED<br /><span style={{ color: "#FFE14A" }}>COMMENT DECIDES</span><br />WHAT I DO NEXT</div>
      <div style={{ fontSize: 130, transform: `translateY(${Math.abs(Math.sin(t * 5)) * 40}px)` }}>👇</div>
    </BandCard>
  );
};
const Part: React.FC = () => (
  <div style={{ position: "absolute", top: 70, left: 40, padding: "8px 22px", borderRadius: 16, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 40, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 1</div>
);

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, bet: Bet, day1: Day1, sold: Sold, monday: Monday, end: End };
export const Short: React.FC = () => (
  <VShell titles={{ day1: "SATURDAY", sold: "SOLD", monday: "MONDAY" }} timeline={TL} name="hundred1" shots={shots} colors={{ THEO: "#FFB37A", YOU: "#7FE3DD", AVA: "#C9B0FF", MAX: "#FF8AB0", WAITRESS: "#FFD9A0" }} bg="#1E3A2A"
    hud={(t, scene) => <>{scene !== "end" && t >= F(7, 0.55) && <TopCounter t={t} label="GOAL: $10,000 BY PROM" value={money(t)} moving={Math.abs(money(t + 0.05) - money(t)) > 1} />}<Part /></>} />
);
