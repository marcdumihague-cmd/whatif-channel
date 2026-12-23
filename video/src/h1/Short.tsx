// The $100 series, Part 1 (1080x1920, full screen). At the burger place you work at, Max (his dad owns the mall) humiliates
// the new waitress; you stand up to him in front of everyone; to save face he bets you $100 -> $10,000 by prom (win:
// his car; lose: fired). Ava, in his booth, calls him a jerk. Garage-sale games -> $757. Monday: Ava asks if it's
// true, almost smiles. Max posts the bet (40,000 views). "The most liked comment decides." Bible: youtube/crush-series.md
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/hundred1/timeline.json";
import lips from "../../public/hundred1/lips.json";
import { pop, ease } from "../ll/kit";
import { keys, Person, pose, walk, Mood, Tag, YOU, THEO, AVA, MOM, extra, Look, font } from "../v2/kit";
import { lines, at, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell, Wide, Fill } from "../v2/vertical";
import { PlusMoney, TopCounter, BandCard, BigWord } from "../v2/shortkit";
import { Hallway, Bedroom, Street, Kitchen, PhoneUp, T } from "../tw/sets";
import { Diner, DinerCounter, BillUp } from "../mi/sets";

const TL = timeline as Timeline;
const { S, E, F, say } = lines(TL, lips);
export const DURATION = TL.duration;
export const MAX: Look = { skin: "#F3CDB0", hair: "#E8C25A", hairStyle: "slick", top: "#F2F2F2", outfit: "tee", under: "#FF8AB0", pants: "#3A4868", shoes: "#FFFFFF", iris: "#4A7AB0", tall: 1.08 };
export const UNIFORM: Look = { ...YOU, top: "#C2464E", outfit: "tee" };
const FRIEND: Look = { ...extra(6), tall: 1.04 };
const SELLER: Look = { skin: "#E8B48E", hair: "#CFCFD6", hairStyle: "bald", beard: "#CFCFD6", top: "#6A5A8A", outfit: "tee", pants: "#4A4A5A", shoes: "#2A2D3C", iris: "#5A4A3A", tall: 1.02 };
const money = (t: number) => keys(t, [[F(7, 0.55), 0], [F(7, 0.8), 100], [F(19, 0.5), 100], [F(19, 0.8), 0], [F(23, 0.25), 0], [F(23, 0.45), 640], [F(23, 0.75), 640], [F(23, 0.95), 757]]);

export const Game: React.FC<{ x: number; y: number; c: string; s?: number; sealed?: boolean; t?: number }> = ({ x, y, c, s = 1, sealed, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-34} y={-46} width={68} height={92} rx={6} fill={c} stroke="#0B0E1A" strokeWidth={4} />
    <rect x={-24} y={-36} width={48} height={30} rx={4} fill="#FFFFFF" opacity={0.85} /><circle cx={0} cy={18} r={12} fill="#FFE14A" />
    {sealed && <path d={`M ${-30 + ((t * 60) % 80)} -44 l 18 0 l -30 88 l -18 0 Z`} fill="#FFFFFF" opacity={0.55} />}
  </g>
);
const COLORS = ["#C2464E", "#2F5DD0", "#3BA55C", "#8A4FD0", "#F08A3C", "#1F8A8A"];
export const SaleTable: React.FC<{ x: number; y: number; n: number }> = ({ x, y, n }) => (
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

export const WAITRESS: Look = { skin: "#C98B62", hair: "#2A1D17", hairStyle: "pony", top: "#C2464E", outfit: "tee", pants: "#2A2D3C", shoes: "#2A2D3C", iris: "#4A3A2A", lashes: true, tall: 0.98 };
const CUST1: Look = { ...extra(2), tall: 1.0 }, CUST2: Look = { ...extra(7), tall: 0.98 }, CUST3: Look = { ...extra(10), tall: 1.0 }, CUST4: Look = { ...extra(13), tall: 0.96 };
const Burger: React.FC = () => <g transform="translate(0 -14)"><ellipse rx={20} ry={9} fill="#E0A04A" /><rect x={-20} y={0} width={40} height={6} fill="#5A3A22" /><ellipse cy={9} rx={20} ry={6} fill="#E0A04A" /></g>;
// the menu board over the counter: says "burger place" at a glance
export const MenuBoard: React.FC = () => (
  <g transform="translate(560 290) scale(0.82)">
    <rect x={-260} y={-110} width={520} height={230} rx={14} fill="#1B1E2B" stroke="#C99A62" strokeWidth={10} />
    <text x={0} y={-58} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={44} fill="#FFE14A">BIG BUN BURGERS</text>
    {[["CLASSIC BURGER", "$6.99"], ["FRIES", "$2.99"], ["SHAKE", "$3.99"]].map(([n, p], i) => <g key={n} transform={`translate(0 ${-6 + i * 40})`}>
      <circle cx={-210} cy={-10} r={12} fill={["#E0A04A", "#F2C14E", "#FF8AB0"][i]} />
      <text x={-185} y={0} fontFamily={font} fontWeight={800} fontSize={28} fill="#FFFFFF">{n}</text>
      <text x={225} y={0} textAnchor="end" fontFamily={font} fontWeight={800} fontSize={28} fill="#6BFFA6">{p}</text></g>)}
  </g>
);
// the burger place: menu board, the kitchen door, the counter with the waitress (and you, once you step in) behind
// it, Max in front, and Max's friend Jake in the booth filming. Ava is NOT here: she sees Jake's video later.
const Restaurant: React.FC<{ t: number; youX: number; youWalk?: boolean; you: Mood; max: Mood; jake: Mood; waitress?: Mood; maxPose?: string; youPose?: string; bill?: boolean; plate?: number; filming?: boolean; maxTurn?: number }> = ({ t, youX, youWalk, you, max, jake, waitress = "sad", maxPose = "hips", youPose = "stand", bill, plate = -1, filming, maxTurn = -0.5 }) => {
  const drop = plate >= 0 ? Math.min(1, Math.max(0, (t - plate) / 0.35)) : 1;
  return (
    <Diner t={t}>
      <MenuBoard />
      {/* kitchen door behind the counter: you come out of here */}
      <g transform="translate(440 985)"><rect x={-80} y={-420} width={160} height={420} fill="#8A5A3A" stroke="#5A3A22" strokeWidth={6} /><rect x={-50} y={-380} width={100} height={70} rx={8} fill="#BFE0FF" /><text x={0} y={-430} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={30} fill="#5A3A22">KITCHEN</text></g>
      <Person x={youX} y={985} look={UNIFORM} mood={you} t={t} p={youWalk ? pose(walk(t), { turn: 0.6 }) : pose(youPose, { turn: 0.5, lean: youPose === "holdBoth" ? 14 : 0 })} lookX={0.7} {...say(t, "YOU")} seed={1} cut={-220} />
      <Person x={850} y={985} look={WAITRESS} mood={waitress} t={t} p={pose(waitress === "cry" ? "think" : "hold", { turn: 0.4 })} lookX={0.6} {...say(t, "WAITRESS")} seed={22} tear={waitress === "cry"} cut={-220} />
      <DinerCounter x={740} y={985} w={460} />
      <g transform="translate(560 752)"><rect x={-40} y={-60} width={80} height={60} rx={6} fill="#3A3F52" /><rect x={-30} y={-52} width={60} height={22} fill="#6BFFA6" opacity={0.7} /></g>
      {bill && <g transform="translate(900 752)"><BillUp s={1.4} /></g>}
      {plate >= 0 && <g transform={`translate(890 ${690 + drop * 62})`}><g transform="scale(1.6)"><ellipse rx={46} ry={12} fill="#FFFFFF" stroke="#C9C9D6" strokeWidth={3} /><g transform={`translate(0 ${drop >= 1 ? -Math.max(0, Math.sin((t - plate - 0.35) * 14)) * 8 * Math.max(0, 1 - (t - plate - 0.35) * 2) : 0})`}><Burger /></g></g></g>}
      {/* the booth: Max's friend Jake, filming on his phone */}
      <rect x={1150} y={760} width={240} height={24} rx={8} fill="#8A5A3A" />
      <Person x={1260} y={1060} look={FRIEND} mood={jake} t={t} p={filming ? pose("holdUp", { turn: -0.4, aR: 130 + Math.sin(t * 1.3) * 6 }) : pose("sit", { turn: -0.4 })} flip lookX={0.8} seed={16} shadow={false} hold={filming ? <g transform="scale(-1 1)"><PhoneUp /></g> : undefined} />
      <Person x={1050} y={985} look={MAX} mood={max} t={t} p={pose(maxPose, { turn: maxTurn, aR: 80, lean: maxPose === "holdBoth" ? 12 : 0 })} flip={maxTurn < 0} lookX={0.7} {...say(t, "MAX")} seed={12} />
    </Diner>
  );
};
const REC: React.FC<{ t: number; at: number }> = ({ t, at }) => t < at ? null : (
  <div data-r="" style={{ position: "absolute", top: 250, right: 40, padding: "6px 18px", borderRadius: 14, background: "rgba(11,14,26,0.85)", border: "4px solid #FF4B4B", fontFamily: font, fontWeight: 900, fontSize: 34, color: "#FFFFFF" }}><span style={{ color: "#FF4B4B", opacity: Math.sin(t * 6) > 0 ? 1 : 0.3 }}>●</span> REC · Jake</div>
);
// the text hook: readable in frame 1, before the voice lands (TikTok viewers read first)
const HookText: React.FC<{ t: number; until: number }> = ({ t, until }) => t >= until ? null : (
  <div style={{ position: "absolute", top: 380, left: 50, right: 50, padding: "26px 10px 30px", borderRadius: 36, background: "rgba(11,14,26,0.92)", border: "6px solid #FFE14A", textAlign: "center", fontFamily: font, fontWeight: 900, lineHeight: 1.0, opacity: t > until - 0.3 ? (until - t) / 0.3 : 1 }}>
    <div style={{ fontSize: 96, color: "#FFFFFF", WebkitTextStroke: "16px #0B0E1A", paintOrder: "stroke fill" }}>$100 → $10,000</div>
    <div style={{ fontSize: 84, color: "#FF5C5C", WebkitTextStroke: "14px #0B0E1A", paintOrder: "stroke fill", marginTop: 10 }}>OR I'M FIRED</div>
  </div>
);
// hook: Max and the waitress alone in frame; on "Leave her alone" the camera turns and you step out of the kitchen
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const enterA = S(3) - 0.4, enterB = S(3) + 0.9;
  const youX = keys(t, [[enterA, 420], [enterB, 640]]);
  const cam = cuts(t, [[0, C(950, 580, 2.0), C(950, 570, 2.15)], [S(1) - 0.1, C(850, 520, 3.2), C(850, 510, 3.5)], [S(2) - 0.1, C(1050, 520, 3.0), C(1050, 510, 3.4)],
    [enterA, C(960, 580, 2.0), C(700, 580, 2.0)], [S(4) - 0.1, C(1050, 520, 3.0), C(1050, 510, 3.3)], [S(5) - 0.1, C(1050, 520, 3.4)], [S(6) - 0.1, C(640, 520, 3.0), C(640, 510, 3.4)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.12)" tint="#FFC27A" tintO={0.15}>
        <Restaurant t={t} plate={0} youX={t < enterA ? 420 : youX} youWalk={t >= enterA && t < enterB} you={at<Mood>(t, [[0, "angry"], [S(5), "determined"], [S(6), "smug"]])}
          max={at<Mood>(t, [[0, "angry"], [S(2), "smug"], [S(3), "shocked"], [S(4), "smug"], [S(6), "angry"]])} jake={t >= S(6) ? "laugh" : t >= S(3) ? "smug" : "happy"} filming={t >= F(3, 0.5)}
          waitress={t < S(3) ? "cry" : t < S(6) ? "worried" : "happy"} maxPose={t < 0.7 ? "holdBoth" : t >= S(2) && t < S(3) ? "point" : "hips"} />
      </VFrame>
      <HookText t={t} until={S(1) + 0.2} />
      <REC t={t} at={F(3, 0.6)} />
    </AbsoluteFill>
  );
};
const Bet: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1050, 520, 3.0), C(1050, 510, 3.4)], [F(7, 0.5), C(920, 740, 2.4)], [S(8) - 0.1, C(1050, 520, 2.6), C(1050, 510, 2.9)], [S(9) - 0.1, C(850, 520, 3.2)],
    [S(10) - 0.1, C(640, 520, 3.0), C(640, 510, 3.4)], [S(11) - 0.1, C(1150, 560, 2.2), C(1150, 550, 2.4)]], t1);
  const slap = F(7, 0.55);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.12)" tint="#FFC27A" tintO={0.15}>
        <Restaurant t={t} youX={640} filming you={at<Mood>(t, [[0, "smug"], [S(8), "nervous"], [S(9), "worried"], [S(10), "determined"]])} max={at<Mood>(t, [[0, "angry"], [S(8), "smug"], [S(11), "laugh"]])}
          jake={t >= S(11) ? "laugh" : "smug"} waitress={t >= S(9) && t < S(10) ? "worried" : "neutral"}
          maxPose={t >= F(7, 0.3) && t < S(8) ? "holdBoth" : t >= S(8) && t < S(9) ? "point" : t >= S(11) ? "point" : "hips"} maxTurn={t >= S(11) ? 0.5 : -0.5} bill={t >= slap} />
      </VFrame>
      <REC t={t} at={0} />
      {t >= slap && t < slap + 0.12 && <Fill style={{ background: "#FFFFFF", opacity: 0.5 }} />}
      {t >= S(8) && t < S(9) - 0.1 && <BigWord t={t} at={F(8, 0.15)} text="WIN: HIS CAR" c="#6BFFA6" top={330} size={96} />}
      {t >= S(8) && t < S(9) - 0.1 && <BigWord t={t} at={F(8, 0.45)} text="LOSE: FIRED" c="#FF8A8A" top={450} size={90} />}
      {t >= S(10) && t < S(11) && <BigWord t={t} at={S(10) + 0.05} text="DEAL." c="#FFE14A" top={330} size={160} />}
    </AbsoluteFill>
  );
};
// the stakes: home at night. Mom asleep at the kitchen table in her uniform; the rent notice on the fridge; you lie
// that work was good; you stare at Max's $100.
const NOTICE = (t: number, at: number) => <g transform={`translate(1240 470) scale(${Math.min(1, pop(t, at))})`}><rect x={-80} y={-100} width={160} height={200} rx={6} fill="#FFFDF2" stroke="#C2464E" strokeWidth={6} /><text x={0} y={-50} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={30} fill="#C2464E">RENT DUE</text><text x={0} y={10} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={40} fill="#0B0E1A">$1,400</text><text x={0} y={60} textAnchor="middle" fontFamily={font} fontWeight={800} fontSize={24} fill="#5A6070">FRIDAY</text><circle cx={0} cy={-92} r={10} fill="#3B7BE0" /></g>;
const MOMW: Look = { ...MOM, top: "#5B8FD8", outfit: "tee" };
const Home: React.FC<ShotProps> = ({ t, t1 }) => {
  const inK = ease(t, S(12), S(12) + 1.4);
  const awake = t >= S(13) - 0.3;
  const cam = cuts(t, [[0, C(960, 600, 1.42), C(980, 600, 1.55)], [S(13) - 0.1, C(820, 660, 2.6), C(820, 650, 2.9)], [S(14) - 0.1, C(1120, 520, 3.0)], [S(15) - 0.1, C(1240, 480, 3.2), C(1240, 470, 3.6)],
    [S(16) - 0.1, C(820, 660, 2.6), C(820, 650, 2.9)], [S(17) - 0.1, C(1120, 520, 3.2), C(1120, 510, 3.5)], [S(18) - 0.1, C(1060, 560, 2.2), C(1060, 550, 2.6)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(0.7) brightness(0.72)" tint="#2A3F8A" tintO={0.45}>
        <Kitchen t={t} night>
          {/* fridge with the rent notice */}
          <g transform="translate(1240 985)"><rect x={-130} y={-640} width={260} height={640} rx={20} fill="#DDE3EE" stroke="#9AA4B8" strokeWidth={6} /><rect x={-130} y={-430} width={260} height={8} fill="#9AA4B8" /><rect x={90} y={-600} width={14} height={120} rx={6} fill="#9AA4B8" /></g>
          {NOTICE(t, S(15))}
          {/* the table, mom slumped on it, then sitting up */}
          <Person x={820} y={1094} look={MOMW} mood={awake ? (t >= S(16) ? "worried" : "happy") : "sleepy"} t={t} p={awake ? pose("sit", { turn: 0.4 }) : pose("sit", { lean: 28, head: 20, aL: 60, aR: 60, eL: -90, eR: -90 })} shadow={false} lookX={0.6} {...say(t, "MOM")} seed={4} />
          <rect x={640} y={860} width={380} height={24} rx={8} fill="#8A5A3A" /><rect x={660} y={884} width={18} height={180} fill="#6A4A2A" /><rect x={980} y={884} width={18} height={180} fill="#6A4A2A" />
          <g transform="translate(900 850)"><rect x={-26} y={-34} width={52} height={34} rx={6} fill="#FFFFFF" stroke="#C9C9D6" strokeWidth={3} /><path d="M 26 -26 q 16 6 0 18" stroke="#C9C9D6" strokeWidth={4} fill="none" /></g>
          <Person x={1500 - inK * 380} y={985} look={UNIFORM} mood={at<Mood>(t, [[0, "sad"], [S(14), "happy"], [F(14, 0.8), "sad"], [S(18), "determined"]])} t={t} p={inK < 1 ? pose(walk(t), { turn: -0.6 }) : t >= S(18) ? pose("holdUp", { turn: -0.4, aR: 110 }) : pose({ turn: -0.5 })} flip lookX={0.6} {...say(t, "YOU")} seed={1} hold={t >= S(18) ? <g transform="scale(-1 1)"><BillUp s={1.4} /></g> : undefined} />
        </Kitchen>
      </VFrame>
      {t >= F(15, 0.4) && t < S(16) && <BigWord t={t} at={F(15, 0.4)} text="PAYCHECK = HALF" c="#FF8A8A" top={1180} size={84} />}
    </AbsoluteFill>
  );
};
const Day1: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(960, 560, 1.42), C(980, 560, 1.55)], [S(20) - 0.1, C(1140, 520, 3.0)], [S(21) - 0.1, C(720, 520, 3.0)], [S(22) - 0.1, C(760, 560, 2.2)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.12)" tint="#FFC27A" tintO={0.15}>
        <Street t={t} light="green">
          <Person x={1100} y={985} look={SELLER} mood="happy" t={t} p={pose("reach", { turn: -0.5 })} flip lookX={0.7} seed={9} hold={t >= F(19, 0.5) && t < S(20) ? <BillUp s={1.3} /> : undefined} />
          <SaleTable x={900} y={985} n={24} />
          <Person x={1140} y={985} look={THEO} mood={t < S(22) ? "laugh" : "shocked"} t={t} p={pose(t >= S(20) && t < S(22) ? "point" : "stand", { turn: -0.5 })} flip lookX={0.7} {...say(t, "THEO")} seed={2} />
          <Person x={720} y={985} look={YOU} mood={t < S(22) ? "determined" : "smug"} t={t} p={t >= S(22) ? pose("holdUp", { turn: 0.5, aR: 120 }) : t >= S(19) && t < F(19, 0.5) ? pose("reach", { turn: 0.5 }) : pose("hold", { turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} hold={t >= S(22) ? <Game x={0} y={-50} c="#C2464E" s={0.7} sealed t={t} /> : t >= S(19) && t < F(19, 0.5) ? <BillUp s={1.3} /> : undefined} />
          {t < S(20) && <Tag t={t} at={F(19, 0.55)} x={900} y={560} text="40 GAMES × $2.50" bg="#FFE14A" size={36} />}
        </Street>
      </VFrame>
      {t >= F(22, 0.4) && <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <g transform={`translate(780 700) scale(${pop(t, F(22, 0.4)) * 3.2}) rotate(8)`}><Game x={0} y={0} c="#C2464E" sealed t={t} /></g>
        <g transform={`translate(780 920) scale(${pop(t, F(22, 0.6))})`}><rect x={-170} y={-50} width={340} height={90} rx={24} fill="#FFE14A" stroke="#0B0E1A" strokeWidth={6} /><T x={0} y={16} s={52} w={900} c="#0B0E1A">SEALED</T></g>
      </svg>}
    </AbsoluteFill>
  );
};
const Sold: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(900, 640, 1.6), C(900, 640, 1.8)]], t1)} filter="saturate(0.95)" tint="#3A5FC8" tintO={0.18}>
      <Bedroom t={t} clock="9:41" day="SUNDAY" night>
        <Person x={900} y={1094} look={YOU} mood={t < F(23, 0.3) ? "nervous" : "laugh"} t={t} p={pose(t < F(23, 0.3) ? "sit" : "cheer", { hL: 74, kL: -74, hR: 62, kR: -62 })} shadow={false} lookY={0.3} seed={1} hold={t < F(23, 0.3) ? <PhoneUp /> : undefined} />
        {t >= F(23, 0.6) && Array.from({ length: 8 }, (_, i) => <g key={i} transform={`translate(${620 + (i % 4) * 70} ${1000 - Math.floor(i / 4) * 60}) scale(${pop(t, F(23, 0.6) + i * 0.1)})`}><rect x={-30} y={-26} width={60} height={52} fill="#C99A62" stroke="#8A6A3C" strokeWidth={3} /><rect x={-30} y={-6} width={60} height={10} fill="#E8C99C" /></g>)}
      </Bedroom>
    </VFrame>
    {t < F(23, 0.7) && <BigWord t={t} at={F(23, 0.25)} text="SOLD: $640" c="#6BFFA6" top={340} size={130} />}
    <Src t={t} at={F(23, 0.3)} text="Sealed Mario 64 sold for $1.56M (Heritage Auctions, 2021)" />
    <PlusMoney t={t} at={F(23, 0.75)} text="+$117" y={880} />
  </AbsoluteFill>
);
// Monday: Ava (never really talked to you) stops at your locker, holding up Jake's video on her phone
const Monday: React.FC<ShotProps> = ({ t, t1 }) => {
  const inK = Math.min(1, Math.max(0, (t - S(24)) / 0.9));
  const cam = cuts(t, [[0, C(960, 560, 1.42)], [S(25) - 0.1, C(1100, 520, 3.0), C(1100, 510, 3.3)], [S(26) - 0.1, C(820, 520, 3.0)], [S(27) - 0.1, C(1100, 520, 3.0)], [S(28) - 0.1, C(820, 520, 3.0), C(820, 510, 3.3)],
    [S(29) - 0.1, C(1100, 520, 3.0)], [S(30) - 0.1, C(820, 520, 3.0), C(820, 510, 3.3)], [S(31) - 0.1, C(1100, 520, 3.4), C(1100, 510, 3.8)]], t1);
  const phone = t >= S(25) && t < S(26);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.08)">
        <Hallway t={t}>
          <Person x={1100 + (1 - inK) * 400} y={985} look={AVA} mood={at<Mood>(t, [[0, "neutral"], [S(25), "smug"], [S(28), "shocked"], [S(29), "deadpan"], [S(31), "happy"]])} t={t} p={inK < 1 ? pose(walk(t), { turn: -0.6 }) : phone ? pose("holdUp", { turn: -0.5, aR: 120 }) : pose("hold", { turn: -0.5 })} flip lookX={0.7} {...say(t, "AVA")} seed={3} hold={phone ? <g transform="scale(-1 1)"><PhoneUp /></g> : undefined} />
          <Person x={820} y={985} look={YOU} mood={at<Mood>(t, [[0, "neutral"], [S(25), "shocked"], [S(26), "smug"], [S(30), "determined"]])} t={t} p={pose({ turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
        </Hallway>
      </VFrame>
      {t >= S(24) && t < S(25) && <BigWord t={t} at={F(24, 0.7)} text="AVA" c="#C9B0FF" top={330} size={130} />}
      {phone && <div style={{ position: "absolute", left: 640, top: 250, width: 320, height: 460, borderRadius: 40, background: "#0B0E1A", border: "8px solid #3A3F52", transform: `scale(${Math.min(1, pop(t, S(25) + 0.1))}) rotate(4deg)`, overflow: "hidden", fontFamily: font, fontWeight: 900 }}>
        <div style={{ position: "absolute", inset: 20, borderRadius: 24, background: "#FFC27A" }} />
        <div style={{ position: "absolute", left: 40, top: 40, color: "#FF4B4B", fontSize: 30 }}>● @jake</div>
        <div style={{ position: "absolute", left: 30, right: 30, bottom: 60, color: "#0B0E1A", fontSize: 38, textAlign: "center" }}>BURGER BOY vs MAX 😂</div>
        <div style={{ position: "absolute", left: 30, right: 30, bottom: 24, color: "#5A3A22", fontSize: 26, textAlign: "center" }}>👁 31K</div>
      </div>}
    </AbsoluteFill>
  );
};
// line 25: Max posts the bet, views race to 40,000; line 26: $757 bar + the vote
const End: React.FC<ShotProps> = ({ t, t0 }) => {
  if (t < S(33) - 0.1) {
    const views = Math.round(keys(t, [[S(32) + 0.4, 120], [E(32), 40000]]));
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
    <BandCard t={t} at={S(33) - 0.12} bg="#11131E">
      <div style={{ fontSize: 60, color: "#6BFFA6" }}>$757 / $10,000</div>
      <div style={{ width: 760, height: 56, borderRadius: 28, background: "#0B0E1A", border: "6px solid #FFFFFF", overflow: "hidden" }}><div style={{ width: `${7.57 * Math.min(1, pop(t, S(33) + 0.2))}%`, height: "100%", background: "#6BFFA6" }} /></div>
      <div style={{ fontSize: 72, color: "#FFFFFF", lineHeight: 1.1, marginTop: 30 }}>THE MOST LIKED<br /><span style={{ color: "#FFE14A" }}>COMMENT DECIDES</span><br />WHAT I DO NEXT</div>
      <div style={{ fontSize: 130, transform: `translateY(${Math.abs(Math.sin(t * 5)) * 40}px)` }}>👇</div>
    </BandCard>
  );
};
const Part: React.FC = () => React.useContext(Wide) ? null : ( // the long 16:9 cut has its own chapter cards
  <div style={{ position: "absolute", top: 225, left: 36, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 1</div>
);

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, bet: Bet, home: Home, day1: Day1, sold: Sold, monday: Monday, end: End };
export const Short: React.FC = () => (
  <VShell titles={{ home: "THAT NIGHT", day1: "SATURDAY", sold: "SOLD", monday: "MONDAY" }} timeline={TL} name="hundred1" shots={shots} colors={{ MOM: "#FFB3C8", THEO: "#FFB37A", YOU: "#7FE3DD", AVA: "#C9B0FF", MAX: "#FF8AB0", WAITRESS: "#FFD9A0" }} bg="#1E3A2A"
    hud={(t, scene) => <>{scene !== "end" && t >= F(7, 0.55) && <TopCounter t={t} label="GOAL: $10,000 BY PROM" value={money(t)} moving={Math.abs(money(t + 0.05) - money(t)) > 1} />}<Part /></>} />
);
