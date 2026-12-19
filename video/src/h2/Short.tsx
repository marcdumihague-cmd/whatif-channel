// The $100 series, Part 2 (1080x1920, full screen). v2 (user 2026-12-04: v1 was too short and jumped into the roulette
// before new viewers knew the story): the stake, a 4-line catch-up told over action (the bet at the burger place, the
// stakes, $100 -> $757, the vote), arriving at Max's party, the bet, a longer spin, red: $1,514. Max slams down his car keys
// (his car vs your $1,514, one spin); the button under his table; Ava: "He let you win the first one." Ends on A (take the
// bet, Ava cuts the button) / B (go live, expose Max) + "Vote in the comments".
// Bible: youtube/crush-series.md
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/hundred2/timeline.json";
import lips from "../../public/hundred2/lips.json";
import { pop, ease } from "../ll/kit";
import { keys, Person, pose, walk, Mood, Tag, YOU, THEO, AVA, extra, Look, font, Layer, Grad, Bloom, Dust, rnd } from "../v2/kit";
import { lines, at, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell, Wide, Fill } from "../v2/vertical";
import { PlusMoney, TopCounter, BigWord } from "../v2/shortkit";
import { Crowd, PhoneUp, T, Street, Bedroom } from "../tw/sets";
import { Diner, DinerCounter, BillUp } from "../mi/sets";
import { MAX, UNIFORM, Game, SaleTable, MenuBoard } from "../h1/Short";

const TL = timeline as Timeline;
const { S, E, F, say } = lines(TL, lips);
export const DURATION = TL.duration;
export const JAKE: Look = { ...extra(6), tall: 1.04 };
const money = (t: number) => keys(t, [[F(3, 0.2), 100], [F(3, 0.8), 757], [F(16, 0.1), 757], [F(16, 0.5), 1514]]);

// ---------- Max's basement: string lights, a neon sign, the roulette table ----------
export const Basement: React.FC<{ t: number; children?: React.ReactNode; cheer?: boolean; fg?: React.ReactNode; sign?: boolean }> = ({ t, children, cheer, fg, sign = true }) => (
  <>
    <Layer d={0.6} blur={2}>
      <Grad id="bsW" x={-200} y={0} w={2320} h={1000} from="#1E1433" to="#2E1F4A" />
      {/* string lights */}
      <path d="M -200 120 Q 360 230 960 130 T 2120 140" stroke="#3A2D55" strokeWidth={4} fill="none" />
      {Array.from({ length: 26 }, (_, i) => { const x = -180 + i * 88, y = 120 + Math.sin((i / 25) * Math.PI * 2) * 40 + 40; const on = 0.6 + 0.4 * Math.sin(t * 3 + i); return <g key={i}><circle cx={x} cy={y} r={9} fill={["#FFE14A", "#FF6B9A", "#6BFFA6", "#8FB7FF"][i % 4]} opacity={on} /><Bloom x={x} y={y} r={40} color="#FFE9B8" o={0.25 * on} /></g>; })}
      {/* neon sign */}
      {sign && <>
      <rect x={700} y={230} width={520} height={130} rx={24} fill="#0B0E1A" />
      <T x={960} y={290} s={50} w={900} c="#FF6B9A">MAX'S</T><T x={960} y={340} s={40} w={900} c="#FFE14A" ls={4}>CASINO NIGHT</T>
      <Bloom x={960} y={300} r={340} color="#FF6B9A" o={0.35} />
      </>}
      {/* couches and a TV */}
      <rect x={1380} y={250} width={420} height={240} rx={14} fill="#0B0E1A" /><rect x={1394} y={264} width={392} height={212} rx={8} fill="#2F5DD0" opacity={0.5 + 0.2 * Math.sin(t * 5)} />
      <Crowd t={t} n={9} x0={-120} x1={2040} y={780} s={0.62} phones={!cheer} cheer={cheer} mood={cheer ? "laugh" : "shocked"} seed={3} />
    </Layer>
    <Layer>
      <Grad id="bsF" x={-200} y={800} w={2320} h={300} from="#3A2A55" to="#21183A" />
      {children}
    </Layer>
    <Layer d={1.25} blur={4}>{fg}<Dust t={t} n={12} o={0.25} color="#FFD9F0" /></Layer>
  </>
);
// the table, drawn after the people behind it so it hides their legs; open legs so the space under it shows
export const Table: React.FC<{ t: number; chips: number; button?: number; keys?: number; cut?: boolean }> = ({ t, chips, button = 0, keys: kk = -1, cut }) => (
  <g>
    <rect x={600} y={790} width={720} height={34} rx={10} fill="#1F7A4A" stroke="#5A3A22" strokeWidth={10} />
    <rect x={610} y={824} width={700} height={22} fill="#5A3A22" />
    {[630, 1270].map((x) => <rect key={x} x={x} y={846} width={22} height={140} fill="#3E2716" />)}
    {/* the red / black betting boxes on the felt edge */}
    <rect x={820} y={796} width={110} height={20} rx={4} fill="#D9434F" /><rect x={940} y={796} width={110} height={20} rx={4} fill="#1B1E2B" />
    {/* wheel seen from the side */}
    <g transform="translate(700 786)"><ellipse rx={78} ry={18} fill="#5A3A22" /><ellipse cy={-4} rx={66} ry={13} fill="#2A1A10" />{Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2 + t * 4; return <ellipse key={i} cx={Math.cos(a) * 54} cy={-4 + Math.sin(a) * 9} rx={6} ry={3} fill={i % 2 ? "#D9434F" : "#1B1E2B"} />; })}<rect x={-4} y={-30} width={8} height={26} fill="#E8C25A" /></g>
    {/* the stack of chips: from your side onto red */}
    {chips >= 0 && Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx={780 + chips * 95} cy={794 - i * 7} rx={24} ry={7} fill={i % 2 ? "#FFE14A" : "#FFFFFF"} stroke="#0B0E1A" strokeWidth={2} />)}
    {/* Max's car keys, slammed onto the felt: drop from above at kk (a time), bounce once */}
    {kk >= 0 && t >= kk && <g transform={`translate(1130 ${786 - Math.max(0, 1 - (t - kk) / 0.2) * 260 - (t - kk > 0.2 && t - kk < 0.4 ? Math.sin(((t - kk - 0.2) / 0.2) * Math.PI) * 14 : 0)})`}>
      <circle r={14} fill="none" stroke="#C9C9D6" strokeWidth={5} /><rect x={6} y={-6} width={40} height={24} rx={8} fill="#1B1E2B" /><circle cx={26} cy={6} r={5} fill="#FF4B4B" /><rect x={-34} y={-4} width={24} height={8} rx={3} fill="#E8C25A" /></g>}
    {/* the button under the table at Max's knee */}
    {button > 0 && <g transform="translate(1200 852)"><rect x={-22} y={-6} width={44} height={20} rx={4} fill="#2A2D3C" /><circle cy={2} r={10} fill="#FF3B3B" />{!cut && <circle cy={2} r={10 + 20 * ((t * 1.5) % 1)} fill="none" stroke="#FF3B3B" strokeWidth={4} opacity={(1 - ((t * 1.5) % 1)) * button} />}<path d={cut ? "M 22 4 Q 50 8 56 50 M 62 80 L 70 120" : "M 22 4 Q 60 10 70 120"} stroke="#2A2D3C" strokeWidth={4} fill="none" /></g>}
  </g>
);

// the wheel from above, full screen: wheel and ball spin opposite ways; the ball drops into a red pocket at `land`
const POCKETS = 38;
const pocketColor = (i: number) => (i === 0 || i === 19 ? "#2FA35A" : i % 2 ? "#D9434F" : "#1B1E2B");
export const WheelTop: React.FC<{ t: number; t0: number; land: number }> = ({ t, t0, land }) => {
  const k = 7; // the red pocket the ball lands in
  const wA = 300 * 2.4 * (1 - Math.exp(-(t - t0) / 2.4)); // wheel angle, slowing down
  const rest = Math.max(0, land - t);
  const rel = (k + 0.5) * (360 / POCKETS) - 700 * Math.pow(rest, 1.3); // ball relative to the wheel, settles on pocket k
  const bA = ((wA + rel) * Math.PI) / 180;
  const r = rest > 0.35 ? 330 : 330 - (1 - rest / 0.35) * 80 + Math.abs(Math.sin(rest * 30)) * 10;
  return (
    <AbsoluteFill>
      <Fill style={{ background: "radial-gradient(ellipse at 50% 50%, #237A4E 0%, #0E3A24 80%)" }} />
      <svg viewBox="-540 -960 1080 1920" width={1080} height={1920} style={{ position: "absolute" }}>
        <g transform="scale(1.22)"><circle r={430} fill="#5A3A22" /><circle r={400} fill="#3E2716" />
        <g transform={`rotate(${wA})`}>
          {Array.from({ length: POCKETS }, (_, i) => { const a0 = (i / POCKETS) * Math.PI * 2, a1 = ((i + 1) / POCKETS) * Math.PI * 2; return <path key={i} d={`M ${Math.cos(a0) * 230} ${Math.sin(a0) * 230} L ${Math.cos(a0) * 300} ${Math.sin(a0) * 300} A 300 300 0 0 1 ${Math.cos(a1) * 300} ${Math.sin(a1) * 300} L ${Math.cos(a1) * 230} ${Math.sin(a1) * 230} A 230 230 0 0 0 ${Math.cos(a0) * 230} ${Math.sin(a0) * 230} Z`} fill={pocketColor(i)} stroke="#E8C25A" strokeWidth={2} />; })}
          <circle r={230} fill="#7A4F2E" /><circle r={120} fill="#5A3A22" />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={-8} y={-110} width={16} height={220} rx={6} fill="#E8C25A" transform={`rotate(${i * 45})`} />)}
          <circle r={26} fill="#F2D27A" />
        </g>
        <circle cx={Math.cos(bA) * r} cy={Math.sin(bA) * r} r={16} fill="#FFFFFF" stroke="#9AA3C0" strokeWidth={3} /></g>
      </svg>
      {t >= land && <div style={{ position: "absolute", top: 1380, left: 0, right: 0, textAlign: "center", fontFamily: font, fontWeight: 900, fontSize: 180, color: "#FF4B4B", WebkitTextStroke: "18px #0B0E1A", paintOrder: "stroke fill", transform: `scale(${Math.min(1, pop(t, land))})` }}>RED!</div>}
    </AbsoluteFill>
  );
};

const Part: React.FC = () => React.useContext(Wide) ? null : ( // the long 16:9 cut has its own chapter cards
  <div style={{ position: "absolute", top: 225, left: 36, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 2</div>
);
const HookText: React.FC<{ t: number; until: number }> = ({ t, until }) => t > until ? null : (
  <div style={{ position: "absolute", top: 400, left: 50, right: 50, padding: "22px 10px 26px", borderRadius: 36, background: "rgba(11,14,26,0.92)", border: "6px solid #FF4B4B", textAlign: "center", fontFamily: font, fontWeight: 900, lineHeight: 1.0, opacity: t > until - 0.3 ? (until - t) / 0.3 : 1 }}>
    <div style={{ fontSize: 100, color: "#FF6B6B" }}>ALL $757</div>
    <div style={{ fontSize: 76, color: "#FFFFFF", marginTop: 8 }}>ON ONE SPIN</div>
  </div>
);
// the catch-up wears a "29 DAYS AGO" stamp so nobody mistakes it for tonight
const Ago: React.FC<{ text: string }> = ({ text }) => (
  <div data-r="" style={{ position: "absolute", top: 240, right: 40, padding: "8px 22px", borderRadius: 14, background: "#FFF3D6", border: "5px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 44, color: "#8A5A3A", transform: "rotate(3deg)" }}>{text}</div>
);
export const grade = { filter: "saturate(1.12)", tint: "#FF6BC8", tintO: 0.12 };
const past = { filter: "sepia(0.45) saturate(0.9)", tint: "#FFC27A", tintO: 0.2 };
export const People: React.FC<{ t: number; you?: Mood; max?: Mood; theo?: Mood; ava?: number; avaMood?: Mood; youP?: ReturnType<typeof pose>; maxP?: ReturnType<typeof pose>; theoP?: ReturnType<typeof pose>; youX?: number; theoX?: number; jake?: boolean }> = ({ t, you = "determined", max = "smug", theo = "worried", ava = -1, avaMood = "neutral", youP, maxP, theoP, youX = 840, theoX = 680, jake = true }) => (
  <>
    {jake && <Person x={1440} y={985} look={JAKE} mood="laugh" t={t} p={pose("holdUp", { turn: -0.5, aR: 125 })} flip seed={21} s={0.95} hold={<g transform="translate(0 -8) rotate(18)"><PhoneUp /></g>} />}
    <Person x={theoX} y={985} look={THEO} mood={theo} t={t} p={theoP ?? pose({ turn: 0.5 })} lookX={0.7} {...say(t, "THEO")} seed={2} />
    {ava >= 0 && <Person x={ava} y={985} look={AVA} mood={avaMood} t={t} p={pose({ turn: 0.4 })} lookX={0.7} {...say(t, "AVA")} seed={3} />}
    <Person x={youX} y={985} look={YOU} mood={you} t={t} p={youP ?? pose({ turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
    <Person x={1200} y={985} look={MAX} mood={max} t={t} p={maxP ?? pose("hips", { turn: -0.5 })} flip lookX={0.7} {...say(t, "MAX")} seed={5} />
  </>
);

// 0: frame 1 = your hand on the stack of chips at Max's table; Max grins, Jake films
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(860, 760, 2.4), C(860, 760, 2.7)], [1.9, C(1200, 560, 2.6), C(1200, 550, 2.9)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...grade}>
        <Basement t={t}>
          <People t={t} max={t >= 1.9 ? "laugh" : "smug"} maxP={t >= 1.9 ? pose("point", { turn: -0.5 }) : undefined} youP={pose("reach", { turn: 0.5, aR: 50 })} />
          <Table t={t} chips={0} />
          <Tag t={t} at={0.4} x={780} y={720} text="$757" bg="#FFE14A" size={40} />
        </Basement>
      </VFrame>
      <Part />
      <HookText t={t} until={E(0)} />
    </AbsoluteFill>
  );
};
// 1-2: 29 days ago at the burger place: Max slaps $100 on the counter; win his car / lose: fired
const BetFlash: React.FC<ShotProps> = ({ t, t1 }) => {
  const slap = F(1, 0.5);
  const cam = cuts(t, [[0, C(860, 600, 1.8), C(860, 600, 2.0)], [slap - 0.1, C(850, 680, 2.0), C(850, 670, 2.15)], [S(2) - 0.1, C(1050, 520, 2.8), C(1050, 510, 3.1)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...past}>
        <Diner t={t}>
          <MenuBoard />
          <Person x={640} y={985} look={UNIFORM} mood={t >= S(2) ? "nervous" : t >= slap ? "shocked" : "angry"} t={t} p={pose({ turn: 0.5 })} lookX={0.7} seed={1} cut={-220} />
          <DinerCounter x={740} y={985} w={460} />
          {t >= slap && <g transform="translate(900 752)"><BillUp s={1.4} /></g>}
          <Person x={1050} y={985} look={MAX} mood={t >= S(2) ? "laugh" : "smug"} t={t} p={pose(t >= slap - 0.3 && t < slap + 0.4 ? "holdBoth" : t >= S(2) ? "point" : "hips", { turn: -0.5, aR: 80, lean: 10 })} flip lookX={0.7} seed={12} />
          <Tag t={t} at={0.3} until={slap} x={990} y={520} text="MAX" bg="#FF8AB0" size={44} />
          <Tag t={t} at={0.7} until={slap} x={700} y={560} text="YOU" bg="#7FE3DD" size={44} />
        </Diner>
      </VFrame>
      <Ago text="29 DAYS AGO" />
      {t >= slap && t < slap + 0.12 && <Fill style={{ background: "#FFFFFF", opacity: 0.5 }} />}
      {t >= slap && t < S(2) - 0.1 && <BigWord t={t} at={slap + 0.1} text="$100 → $10,000" c="#FFE14A" top={360} size={110} />}
      {t >= S(2) && <BigWord t={t} at={F(2, 0.05)} text="WIN: HIS CAR" c="#6BFFA6" top={340} size={96} />}
      {t >= S(2) && <BigWord t={t} at={F(2, 0.5)} text="LOSE: FIRED" c="#FF8A8A" top={460} size={90} />}
    </AbsoluteFill>
  );
};
// 3: the garage sale: you buy the box of games, hold up the sealed one; the counter climbs 100 -> 757
const SaleFlash: React.FC<ShotProps> = ({ t, t0, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(960, 600, 1.6), C(960, 600, 1.75)], [F(3, 0.55), C(780, 560, 2.6), C(780, 550, 2.9)]], t1)} {...past}>
      <Street t={t} light="green">
        <SaleTable x={880} y={985} n={Math.max(0, 24 - Math.floor((t - t0) * 8))} />
        <Person x={780} y={985} look={YOU} mood={t >= F(3, 0.55) ? "laugh" : "determined"} t={t} p={t >= F(3, 0.55) ? pose("holdUp", { turn: 0.5, aR: 120 }) : pose("hold", { turn: 0.5 })} lookX={0.7} seed={1} hold={t >= F(3, 0.55) ? <Game x={0} y={-50} c="#C2464E" s={0.7} sealed t={t} /> : undefined} />
      </Street>
    </VFrame>
    <Ago text="LAST WEEK" />
    <PlusMoney t={t} at={F(3, 0.75)} text="+$657" y={900} />
  </AbsoluteFill>
);
// 4: your Part 1 video's comments: the top one, ROULETTE, lights up
const Comments: React.FC<ShotProps> = ({ t, t0, t1 }) => {
  const rows: [string, string, string][] = [["@mehmettahirpaker", "ROULETTE. ALL ON RED", "12.4K"], ["@deshawn22", "sneaker flips bro", "3.1K"], ["@mia_reads", "ask Ava for help", "2.7K"], ["@tobyyy", "buy more games", "901"]];
  const hi = t >= F(4, 0.45);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(900, 640, 1.6), C(900, 640, 1.8)]], t1)} filter="saturate(0.95)" tint="#3A5FC8" tintO={0.18}>
        <Bedroom t={t} clock="11:02" day="FRIDAY" night>
          <Person x={900} y={1094} look={YOU} mood={hi ? "shocked" : "nervous"} t={t} p={pose("sit", { hL: 74, kL: -74, hR: 62, kR: -62 })} shadow={false} lookY={0.3} seed={1} hold={<PhoneUp />} />
        </Bedroom>
      </VFrame>
      <div style={{ position: "absolute", left: 90, right: 90, top: 330, borderRadius: 40, background: "#FFFFFF", border: "10px solid #0B0E1A", transform: `scale(${Math.min(1, pop(t, t0 + 0.1))}) rotate(-2deg)`, fontFamily: font, fontWeight: 900, overflow: "hidden", boxShadow: "0 24px 0 rgba(0,0,0,0.3)" }}>
        <div style={{ padding: "18px 28px", fontSize: 36, color: "#0B0E1A", borderBottom: "4px solid #E8E8F0" }}>Comments · Part 1</div>
        {rows.map(([u, c, l], i) => (
          <div key={u} style={{ display: "flex", alignItems: "center", padding: "16px 28px", background: i === 0 && hi ? "#FFF0A8" : "transparent", transform: `scale(${i === 0 && hi ? 1 + 0.04 * Math.min(1, pop(t, F(4, 0.45))) : 1})` }}>
            <div style={{ flex: 1 }}><div style={{ fontSize: 26, color: "#8A90A8" }}>{u}</div><div style={{ fontSize: i === 0 ? 46 : 36, color: i === 0 ? "#D9434F" : "#0B0E1A" }}>{c}</div></div>
            <div style={{ fontSize: 30, color: "#E0245E" }}>♥ {l}</div>
          </div>
        ))}
      </div>
      {hi && <BigWord t={t} at={F(4, 0.5)} text="YOU VOTED" c="#FFE14A" top={1060} size={120} />}
    </AbsoluteFill>
  );
};
// 5-8: down the stairs into Max's basement party: you and Theo walk in, the crowd turns, Max points, Theo panics
const Arrive: React.FC<ShotProps> = ({ t, t0, t1 }) => {
  const w = ease(t, t0, S(6) - 0.2);
  const cam = cuts(t, [[0, C(960, 600, 1.42), C(960, 600, 1.6)], [S(6) - 0.1, C(1200, 560, 2.6), C(1200, 550, 2.9)], [S(7) - 0.1, C(720, 560, 2.6), C(720, 550, 2.9)], [S(8) - 0.1, C(840, 540, 3.0), C(840, 530, 3.3)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...grade}>
        <Basement t={t} cheer={t >= S(6) && t < S(7)}>
          <People t={t} youX={840 - (1 - w) * 560} theoX={680 - (1 - w) * 560} youP={w < 1 ? pose(walk(t), { turn: 0.6 }) : undefined} theoP={w < 1 ? pose(walk(t + 0.3), { turn: 0.6 }) : t >= S(7) && t < S(8) ? pose("reach", { turn: 0.5, aR: 70 }) : undefined}
            you={t >= S(8) ? "determined" : t >= S(7) ? "nervous" : "neutral"} theo={t >= S(7) ? "worried" : "shocked"} max={t >= S(6) ? "laugh" : "smug"} maxP={t >= S(6) && t < S(7) ? pose("point", { turn: -0.5 }) : undefined} />
          <Table t={t} chips={-1} />
          <Tag t={t} at={F(5, 0.55)} until={S(6)} x={960} y={700} text="REAL ROULETTE TABLE" bg="#FFE14A" size={34} />
        </Basement>
      </VFrame>
      {t >= S(7) && t < S(8) && <BigWord t={t} at={F(7, 0.2)} text="200 WATCHING" c="#FF8A8A" top={360} size={100} />}
    </AbsoluteFill>
  );
};
// 9-10: Ava walks up beside you (curious, still in Max's group)
const AvaShot: React.FC<ShotProps> = ({ t, t0, t1 }) => {
  const w = ease(t, t0, S(9) + 0.6);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(960, 600, 1.6), C(960, 600, 1.75)], [S(9) + 0.6, C(980, 540, 2.6), C(980, 530, 2.9)], [S(10) - 0.1, C(860, 540, 2.6), C(860, 530, 2.9)]], t1)} {...grade}>
        <Basement t={t}>
          <People t={t} ava={1060 - (1 - w) * 260} avaMood={t >= F(10, 0.6) ? "smug" : "worried"} you={t >= S(10) ? "smug" : "shocked"} />
          <Table t={t} chips={-1} />
          {t < S(10) && <Tag t={t} at={t0 + 0.4} x={1060} y={440} text="AVA" bg="#C9B0FF" size={40} />}
        </Basement>
      </VFrame>
    </AbsoluteFill>
  );
};
// 11-12: Max can't believe it; you push the whole stack onto red
const BetShot: React.FC<ShotProps> = ({ t, t1 }) => {
  const push = ease(t, F(12, 0.2), F(12, 0.9));
  const cam = cuts(t, [[0, C(1200, 560, 2.6), C(1200, 550, 2.9)], [S(12) - 0.1, C(860, 760, 2.4), C(860, 760, 2.7)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...grade}>
        <Basement t={t}>
          <People t={t} max={t >= S(12) ? "shocked" : "laugh"} maxP={pose("holdBoth", { turn: -0.5 })} youP={pose("reach", { turn: 0.5, aR: 50 })} />
          <Table t={t} chips={push} />
          <Tag t={t} at={S(12)} x={875} y={720} text="$757 ON RED" bg="#FF6B6B" fg="#FFFFFF" size={38} />
        </Basement>
      </VFrame>
    </AbsoluteFill>
  );
};
// 13-15: the wheel from above; on line 15 a cut to the faces (Theo can't watch), back to the wheel for the drop
const t0spin = () => TL.lines[13].start - 0.3, land = () => S(16) - 0.15;
const Spin: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t >= S(15) - 0.05 && t < land() - 0.7) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(840, 540, 2.6), C(840, 520, 3.2)]], t1)} {...grade}>
        <Basement t={t}>
          <People t={t} ava={1010} avaMood="worried" theo="nervous" theoP={pose("facepalm", { turn: 0.5 })} you="nervous" max="smug" />
          <Table t={t} chips={1} />
        </Basement>
      </VFrame>
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill>
      <WheelTop t={t} t0={t0spin()} land={land()} />
      {t >= F(13, 0.3) && t < S(14) && <BigWord t={t} at={F(13, 0.3)} text="18 RED OUT OF 38" c="#FF6B6B" top={300} size={90} />}
    </AbsoluteFill>
  );
};
// 16-18: the room explodes; +$757; Max slams the table: double or nothing
const Win: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(16) + 0.5) return <WheelTop t={t} t0={t0spin()} land={land()} />;
  const cam = cuts(t, [[0, C(960, 600, 1.42), C(960, 600, 1.6)], [S(18) - 0.1, C(1200, 540, 2.6), C(1200, 530, 3.0)], [F(18, 0.27), C(1060, 760, 2.4), C(1060, 750, 2.6)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...grade}>
        <Basement t={t} cheer={t < S(18)}>
          <People t={t} ava={1010} avaMood="happy" theo="laugh" theoP={pose("cheer")} you={t >= S(18) ? "smug" : "laugh"} youP={t < S(18) ? pose("cheer") : undefined} max="angry" maxP={t >= S(18) ? pose("point", { turn: -0.5, lean: 6 }) : pose("facepalm", { turn: -0.5 })} />
          <Table t={t} chips={1} keys={F(18, 0.3)} />
          {t >= F(18, 0.3) && <Tag t={t} at={F(18, 0.4)} x={1060} y={690} text="HIS CAR" bg="#6BFFA6" size={40} />}
          {t < S(18) && Array.from({ length: 24 }, (_, i) => <rect key={i} x={660 + rnd(i) * 600} y={((t - S(16)) * (260 + rnd(i + 7) * 200) + rnd(i + 3) * 300) % 700 + 300} width={14} height={8} fill={["#FFE14A", "#FF6B9A", "#6BFFA6"][i % 3]} transform={`rotate(${t * 200 + i * 40} ${660 + rnd(i) * 600} 500)`} />)}
        </Basement>
      </VFrame>
      <PlusMoney t={t} at={S(16) + 0.5} text="+$757" y={900} />
      {t >= S(17) && t < S(18) && <BigWord t={t} at={S(17)} text="$1,514" c="#6BFFA6" top={380} size={170} />}
      {t >= F(18, 0.3) && t < F(18, 0.3) + 0.1 && <Fill style={{ background: "#FFFFFF", opacity: 0.45 }} />}
      {t >= F(18, 0.45) && <BigWord t={t} at={F(18, 0.45)} text="$1,514 vs HIS CAR" c="#FFE14A" top={380} size={96} />}
    </AbsoluteFill>
  );
};
// 19-20: low under the table: Max's knee and a little red button. Ava, close to you, whispers.
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1180, 880, 3.0), C(1190, 880, 3.6)], [S(20) - 0.1, C(980, 520, 3.0), C(990, 510, 3.5)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...grade}>
        <Basement t={t}>
          <People t={t} ava={1010} avaMood="worried" you="shocked" max="smug" maxP={pose("hips", { turn: -0.5, kL: -20, hL: 20 })} />
          <Table t={t} chips={1} keys={0} button={t >= F(19, 0.6) ? 1 : 0} />
          <Tag t={t} at={F(19, 0.75)} until={S(20)} x={1250} y={760} text="?!" bg="#FF3B3B" fg="#FFFFFF" size={44} />
        </Basement>
      </VFrame>
    </AbsoluteFill>
  );
};
// 21: everyone waits for your answer; the two options ride the last shot
const End: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(960, 600, 1.42), C(960, 600, 1.55)]], t1)} {...grade}>
      <Basement t={t}>
        <People t={t} ava={1010} avaMood="worried" you="determined" max="smug" maxP={pose("hips", { turn: -0.5 })} />
        <Table t={t} chips={1} keys={0} button={1} />
      </Basement>
    </VFrame>
    <div style={{ position: "absolute", left: 50, right: 50, top: 380, display: "flex", gap: 30, fontFamily: font, fontWeight: 900, transform: `scale(${Math.min(1, pop(t, S(21) + 0.3))})` }}>
      {[["A", "TAKE THE BET", "Ava cuts his button", "#6BFFA6"], ["B", "EXPOSE MAX", "live, in front of 200", "#FF6B6B"]].map(([k, l, sub, c]) => <div key={k} style={{ flex: 1, padding: "18px 10px 22px", borderRadius: 30, background: "rgba(11,14,26,0.92)", border: `6px solid ${c}`, textAlign: "center" }}><div style={{ fontSize: 70, color: c }}>{k}</div><div style={{ fontSize: 58, color: "#FFFFFF", lineHeight: 1.0 }}>{l}</div><div style={{ fontSize: 32, color: "#C9CFE0", marginTop: 8 }}>{sub}</div></div>)}
    </div>
  </AbsoluteFill>
);

// one scene name, several shots: split the catch-up by line
const Recap: React.FC<ShotProps> = (p) => p.t < S(3) - 0.05 ? <BetFlash {...p} /> : p.t < S(4) - 0.05 ? <SaleFlash {...p} t0={S(3) - 0.05} /> : <Comments {...p} t0={S(4) - 0.05} />;
const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, recap: Recap, arrive: Arrive, ava: AvaShot, bet: BetShot, spin: Spin, win: Win, twist: Twist, end: End };
export const Short: React.FC = () => (
  <VShell titles={{ recap: "29 DAYS AGO", arrive: "MAX'S PARTY", spin: "THE SPIN", twist: "WAIT..." }} timeline={TL} name="hundred2" shots={shots} colors={{ THEO: "#FFB37A", YOU: "#7FE3DD", AVA: "#C9B0FF", MAX: "#FF8AB0" }} bg="#2E1F4A"
    hud={(t, scene) => (scene === "hook" || scene === "spin" || (scene === "recap" && t < S(3)) || (scene === "win" && t < S(16) + 0.5)) ? null : <TopCounter t={t} label="GOAL: $10,000 BY PROM" value={money(t)} moving={Math.abs(money(t + 0.05) - money(t)) > 1} />} />
);
