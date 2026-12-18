// The $100 series, Part 4 (the vote on Part 3, likes: B 18 / A 2: keep it up, team up with Ava). Frame 1: Ava, ring box
// up, "48,000 people saw you take down Max. Let's sell them my rings." Catch-up (the bet, the live expose + fired + lease,
// the vote), the drop in Ava's living room on Jake's live: 100 rings at $25 sell out in 9 minutes, $2,114 -> $4,614, Ava
// lights up. Two escalations: her dad walks in ("You're done with him"), then mom's text: 7 days to leave. Ends A go live
// on his dad's lawn / B bet all $4,614 on a prom drop. Bible: youtube/crush-series.md
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/hundred4/timeline.json";
import lips from "../../public/hundred4/lips.json";
import { pop, ease } from "../ll/kit";
import { keys, Person, pose, walk, Mood, Look, YOU, THEO, AVA, PRINCIPAL, font } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell, Wide, Fill } from "../v2/vertical";
import { PlusMoney, TopCounter, BigWord, Vote, Follow, PhoneCard, Bubble, Label } from "../v2/shortkit";
import { PhoneUp, Street, Bedroom, LivingRoom, Couch } from "../tw/sets";
import { Diner, DinerCounter, BillUp } from "../mi/sets";
import { MAX, UNIFORM, MenuBoard } from "../h1/Short";
import { JAKE, Basement, Table, grade } from "../h2/Short";

const TL = timeline as Timeline;
const { S, E, F, say } = lines(TL, lips);
export const DURATION = TL.duration;
export const DAD: Look = { ...PRINCIPAL, skin: "#E2A27A", hair: "#5A2A1A", hairStyle: "slick", beard: "#5A2A1A", top: "#2F3A52", under: "#E8E8F0", pants: "#2F3A52" };
const money = (t: number) => keys(t, [[F(1, 0.3), 100], [F(1, 0.7), 2114], [F(8, 0.2), 2114], [F(8, 0.6), 4614]]);
const live = (t: number) => Math.round(keys(t, [[S(5), 120], [F(5, 0.8), 900], [S(6), 2400], [E(6), 9012], [E(7), 21480]]));
const sold = (t: number) => Math.round(keys(t, [[S(7), 0], [F(7, 0.22), 10], [F(7, 0.45), 50], [F(7, 0.8), 100]]));
const past = { filter: "sepia(0.45) saturate(0.9)", tint: "#FFC27A", tintO: 0.2 };
const cozy = { filter: "saturate(1.05)", tint: "#FFB070", tintO: 0.08 };

// a small velvet box with a ring, held in a hand
const RingBox: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <rect x={-22} y={-18} width={44} height={30} rx={6} fill="#5B2A7A" stroke="#0B0E1A" strokeWidth={3} />
    <path d="M -22 -18 L -18 -44 L 18 -44 L 22 -18 Z" fill="#7C3FA6" stroke="#0B0E1A" strokeWidth={3} />
    <circle cy={-14} r={11} fill="none" stroke="#FFD34A" strokeWidth={5} /><path d="M -6 -26 L 0 -34 L 6 -26 Z" fill="#9FE8FF" stroke="#0B0E1A" strokeWidth={2} />
  </g>
);
// the coffee table with trays of rings that empty as they sell
const RingTable: React.FC<{ t: number; left: number }> = ({ left }) => (
  <g>
    <rect x={760} y={900} width={400} height={26} rx={8} fill="#8A5A3C" /><rect x={790} y={926} width={18} height={60} fill="#5E3A26" /><rect x={1112} y={926} width={18} height={60} fill="#5E3A26" />
    {[0, 1].map((k) => <rect key={k} x={790 + k * 180} y={880} width={160} height={22} rx={6} fill="#2A2140" />)}
    {Array.from({ length: 10 }, (_, i) => i < Math.ceil(left / 10) && <g key={i}><circle cx={806 + (i % 5) * 32 + (i >= 5 ? 180 : 0)} cy={884} r={9} fill="none" stroke="#FFD34A" strokeWidth={4} /><circle cx={806 + (i % 5) * 32 + (i >= 5 ? 180 : 0)} cy={875} r={4} fill={i % 2 ? "#9FE8FF" : "#FF8AB0"} /></g>)}
  </g>
);
// the TV shows Jake's stream with the SOLD counter
const Tv: React.FC<{ t: number }> = ({ t }) => {
  const n = sold(t), on = t >= S(5);
  return (
    <g>
      <rect width={660} height={374} fill={on ? "#1B1430" : "#0B0E1A"} />
      {on && <>
        <text x={330} y={80} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={44} fill="#FF3B3B">● LIVE: AVA'S RINGS</text>
        <text x={330} y={230} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={n >= 100 ? 120 : 140} fill={n >= 100 ? "#6BFFA6" : "#FFFFFF"}>{n >= 100 ? "SOLD OUT" : `${n}/100`}</text>
        <text x={330} y={320} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={40} fill="#FFD34A">$25 EACH</text>
      </>}
    </g>
  );
};
const Part: React.FC = () => React.useContext(Wide) ? null : ( // the long 16:9 cut has its own chapter cards
  <div style={{ position: "absolute", top: 225, left: 36, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 4</div>
);
const HookText: React.FC<{ t: number; until: number }> = ({ t, until }) => t > until ? null : (
  <div style={{ position: "absolute", top: 1180, left: 50, right: 50, padding: "22px 10px 26px", borderRadius: 36, background: "rgba(11,14,26,0.92)", border: "6px solid #6BFFA6", textAlign: "center", fontFamily: font, fontWeight: 900, lineHeight: 1.0, opacity: t > until - 0.3 ? (until - t) / 0.3 : 1 }}>
    <div style={{ fontSize: 100, color: "#6BFFA6" }}>48,000 FANS</div>
    <div style={{ fontSize: 76, color: "#FFFFFF", marginTop: 8 }}>100 RINGS</div>
  </div>
);
const Ago: React.FC<{ text: string }> = ({ text }) => (
  <div data-r="" style={{ position: "absolute", top: 240, right: 40, padding: "8px 22px", borderRadius: 14, background: "#FFF3D6", border: "5px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 44, color: "#8A5A3A", transform: "rotate(3deg)" }}>{text}</div>
);
const Live: React.FC<{ t: number }> = ({ t }) => t < S(5) ? null : (
  <div data-r="" style={{ position: "absolute", top: 1240, right: 40, padding: "8px 22px", borderRadius: 16, background: "rgba(11,14,26,0.85)", border: "4px solid #FF3B3B", fontFamily: font, fontWeight: 900, fontSize: 40, color: "#FFFFFF", fontVariantNumeric: "tabular-nums" }}>
    <span style={{ color: "#FF3B3B" }}>● LIVE</span> {live(t).toLocaleString("en-US")} watching
  </div>
);

// Ava's living room: the cast around the coffee table, the TV on the wall
const Room: React.FC<{ t: number; ava?: Mood; you?: Mood; theo?: Mood; avaP?: ReturnType<typeof pose>; youP?: ReturnType<typeof pose>; theoP?: ReturnType<typeof pose>; avaHold?: React.ReactNode; jake?: boolean; dad?: number; dadMood?: Mood; dadP?: ReturnType<typeof pose>; dadHold?: React.ReactNode; children?: React.ReactNode }> = ({ t, ava = "smug", you = "determined", theo = "worried", avaP, youP, theoP, avaHold, jake, dad, dadMood = "angry", dadP, dadHold, children }) => (
  <LivingRoom t={t} tv={<Tv t={t} />}>
    <Couch x={560} y={985} />
    {jake && <Person x={1500} y={985} look={JAKE} mood="laugh" t={t} p={pose("holdUp", { turn: -0.5, aR: 125 })} flip seed={21} s={0.95} hold={<g transform="translate(0 -8) rotate(18)"><PhoneUp /></g>} />}
    <Person x={600} y={985} look={THEO} mood={theo} t={t} p={theoP ?? pose({ turn: 0.5 })} lookX={0.7} {...say(t, "THEO")} seed={2} />
    <Person x={820} y={985} look={YOU} mood={you} t={t} p={youP ?? pose({ turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
    <Person x={1100} y={985} look={AVA} mood={ava} t={t} p={avaP ?? pose({ turn: -0.5 })} flip lookX={0.7} {...say(t, "AVA")} seed={3} hold={avaHold} />
    {children}
    {dad !== undefined && <Person x={dad} y={985} look={DAD} mood={dadMood} t={t} p={dadP ?? pose({ turn: -0.5 })} flip lookX={0.7} {...say(t, "DAD")} seed={8} s={1.04} hold={dadHold} />}
  </LivingRoom>
);

// 0: frame 1 = Ava holds the ring box up to you; the trays of rings on the table
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1000, 600, 1.8), C(1010, 590, 2.0)], [F(0, 0.6), C(960, 640, 1.9), C(960, 630, 2.1)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...cozy}>
        <Room t={t} ava="laugh" you="shocked" avaP={pose("holdUp", { turn: -0.5, aR: 112 })} avaHold={<RingBox s={1.4} />}>
          <RingTable t={t} left={100} />
        </Room>
      </VFrame>
      <Part />
      <HookText t={t} until={E(0)} />
    </AbsoluteFill>
  );
};
// 1: the burger place, back then: Max slaps $100 on the counter
const BetFlash: React.FC<ShotProps> = ({ t, t1 }) => {
  const slap = F(1, 0.3);
  const cam = cuts(t, [[0, C(860, 600, 1.8), C(860, 600, 2.0)], [slap - 0.1, C(850, 680, 2.0), C(850, 670, 2.15)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...past}>
        <Diner t={t}>
          <MenuBoard />
          <Person x={640} y={985} look={UNIFORM} mood={t >= slap ? "shocked" : "angry"} t={t} p={pose({ turn: 0.5 })} lookX={0.7} seed={1} />
          <DinerCounter x={740} y={985} w={460} />
          {t >= slap && <g transform="translate(900 752)"><BillUp s={1.4} /></g>}
          <Person x={1050} y={985} look={MAX} mood={t >= F(1, 0.7) ? "laugh" : "smug"} t={t} p={pose(t >= slap - 0.3 && t < slap + 0.4 ? "holdBoth" : "hips", { turn: -0.5, lean: 10 })} flip lookX={0.7} seed={12} />
        </Diner>
      </VFrame>
      <Ago text="THE BET" />
      {t >= slap && t < slap + 0.12 && <Fill style={{ background: "#FFFFFF", opacity: 0.5 }} />}
      {t >= slap && <BigWord t={t} at={slap + 0.1} text="$100 → $10,000" c="#FFE14A" top={360} size={110} />}
    </AbsoluteFill>
  );
};
// 2: last time: the button under his table, live; then FIRED and the lease
const LastTime: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1190, 880, 3.2), C(1200, 880, 3.5)], [F(2, 0.4), C(1000, 700, 2.0), C(1000, 700, 2.15)]], t1);
  const wide = t >= F(2, 0.4);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...grade}>
        <Basement t={t}>
          <Person x={840} y={985} look={YOU} mood={wide ? "shocked" : "determined"} t={t} p={wide ? pose("phone", { turn: 0.5 }) : pose("holdUp", { turn: 0.5, aR: 115 })} lookX={0.7} seed={1} hold={wide ? <PhoneUp /> : undefined} />
          <Person x={1200} y={985} look={MAX} mood={wide ? "laugh" : "shocked"} t={t} p={pose("hips", { turn: -0.5 })} flip lookX={0.7} seed={5} />
          <Table t={t} chips={-1} keys={0} button={1} />
        </Basement>
      </VFrame>
      <Ago text="PART 3" />
      {!wide && <Label t={t} at={F(2, 0.05)} y={1150} text="RIGGED, LIVE" bg="#FF6B6B" />}
      {wide && t < F(2, 0.72) && <BigWord t={t} at={F(2, 0.42)} text="FIRED" c="#FF6B6B" top={420} size={150} />}
      {t >= F(2, 0.72) && <BigWord t={t} at={F(2, 0.72)} text="MOM'S LEASE" c="#FFE14A" top={420} size={110} />}
    </AbsoluteFill>
  );
};
// 3: the vote: the B comment's likes
const Comments: React.FC<ShotProps> = ({ t, t0, t1 }) => {
  const rows: [string, number][] = [["B = keep it up, team up with Ava 💍", 18], ["A = take the $2,000, delete the video 💸", 2]];
  const hi = t >= F(3, 0.45);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(900, 640, 1.6), C(900, 640, 1.8)]], t1)} filter="saturate(0.95)" tint="#3A5FC8" tintO={0.18}>
        <Bedroom t={t} clock="11:48" day="SUNDAY" night>
          <Person x={900} y={1094} look={YOU} mood={hi ? "laugh" : "nervous"} t={t} p={pose("sit", { hL: 74, kL: -74, hR: 62, kR: -62 })} shadow={false} lookY={0.3} seed={1} hold={<PhoneUp />} />
        </Bedroom>
      </VFrame>
      <div style={{ position: "absolute", left: 80, right: 80, top: 330, borderRadius: 40, background: "#FFFFFF", border: "10px solid #0B0E1A", transform: `scale(${Math.min(1, pop(t, t0 + 0.1))}) rotate(-2deg)`, fontFamily: font, fontWeight: 900, overflow: "hidden", boxShadow: "0 24px 0 rgba(0,0,0,0.3)" }}>
        <div style={{ padding: "18px 28px", fontSize: 36, color: "#0B0E1A", borderBottom: "4px solid #E8E8F0" }}>Comments · Part 3</div>
        {rows.map(([c, l], i) => (
          <div key={c} style={{ display: "flex", alignItems: "center", padding: "18px 28px", background: i === 0 && hi ? "#E4FFEE" : "transparent", transform: `scale(${i === 0 && hi ? 1 + 0.04 * Math.min(1, pop(t, F(3, 0.45))) : 1})` }}>
            <div style={{ flex: 1, fontSize: i === 0 ? 38 : 32, color: i === 0 ? "#1E8F52" : "#0B0E1A" }}>{c}</div>
            <div style={{ fontSize: 34, color: "#E0245E", marginLeft: 16 }}>♥ {Math.round(l * Math.min(1, ease(t, t0 + 0.2, F(3, 0.45))))}</div>
          </div>
        ))}
      </div>
      {hi && <BigWord t={t} at={F(3, 0.5)} text="YOU VOTED: B" c="#6BFFA6" top={1060} size={110} />}
    </AbsoluteFill>
  );
};
// 4-9: the drop: Ava's doubt, you set the price, Jake goes live, the rings sell out, the money jumps, Ava lights up
const Drop: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [
    [0, C(1080, 620, 2.6), C(1090, 610, 2.8)],
    [S(5) - 0.1, C(960, 600, 1.42), C(960, 600, 1.55)],
    [S(6) - 0.1, C(620, 600, 2.6), C(620, 590, 2.9)],
    [S(7) - 0.1, C(1010, 560, 1.9), C(1010, 550, 2.1)],
    [F(7, 0.85), C(960, 600, 1.42), C(960, 600, 1.55)],
    [S(9) - 0.1, C(960, 620, 2.4), C(960, 610, 2.7)],
  ], t1);
  const left = 100 - sold(t), out = sold(t) >= 100, wide = React.useContext(Wide); // wide: the TV already shows the count
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...cozy}>
        <Room t={t} jake={t >= S(5) - 0.1}
          ava={t < S(5) ? "sad" : t >= S(7) ? "laugh" : "nervous"} avaP={t < S(5) ? pose("holdUp", { turn: -0.5, aR: 70, head: -8 }) : t >= S(9) ? pose("cheer", { turn: -0.5 }) : undefined} avaHold={t < S(5) ? <RingBox /> : undefined}
          you={out ? "laugh" : "determined"} youP={t >= S(5) && t < S(6) ? pose("point", { turn: 0.5 }) : out ? pose("cheer", { turn: 0.5 }) : undefined}
          theo={t >= S(6) ? (out ? "laugh" : "shocked") : "worried"} theoP={t >= S(6) ? pose("holdUp", { turn: 0.5, aR: 125 }) : undefined}>
          <RingTable t={t} left={left} />
        </Room>
      </VFrame>
      {t < S(5) && <Label t={t} at={F(4, 0.3)} y={1150} text="AVA MAKES THESE" bg="#C9B0FF" />}
      {t >= S(5) && t < S(6) && <BigWord t={t} at={F(5, 0.2)} text="$25 EACH" c="#FFE14A" top={400} size={120} />}
      {t >= S(6) && t < S(7) && <BigWord t={t} at={F(6, 0.3)} text="9,000 WATCHING" c="#FF8A8A" top={400} size={100} />}
      {!wide && t >= S(7) && t < F(7, 0.82) && <div style={{ position: "absolute", top: 400, left: 0, right: 0, textAlign: "center", fontFamily: font, fontWeight: 900, fontSize: 150, color: "#FFFFFF", WebkitTextStroke: "8px #0B0E1A", paintOrder: "stroke", fontVariantNumeric: "tabular-nums", transform: `scale(${1 + 0.06 * Math.max(0, Math.sin((t - S(7)) * 14))})` }}>SOLD {sold(t)}/100</div>}
      {t >= S(7) && t < S(8) && <BigWord t={t} at={F(7, 0.82)} text="SOLD OUT: 9 MIN" c="#6BFFA6" top={1290} size={96} />}
      <PlusMoney t={t} at={F(8, 0.2)} text="+$2,500" y={1200} />
      <Live t={t} />
    </AbsoluteFill>
  );
};
// 10-12: the front door opens: her dad, the box; then mom's text: 7 days
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  const walkIn = ease(t, S(10) + 0.2, S(10) + 1.4);
  const cam = cuts(t, [[0, C(1200, 600, 1.8), C(1210, 600, 1.95)], [S(11) - 0.1, C(1320, 520, 2.7), C(1320, 510, 3.0)], [S(12) - 0.1, C(940, 620, 2.4), C(940, 610, 2.6)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...cozy}>
        <Room t={t} jake ava={t >= S(11) ? "sad" : "shocked"} you={t >= S(12) ? "shocked" : "worried"} youP={t >= S(12) ? pose("phone", { turn: 0.5 }) : undefined} theo="shocked"
          dad={1360 + (1 - walkIn) * 500} dadMood="angry" dadP={walkIn < 1 ? pose(walk(t), { turn: -0.6 }) : t >= S(11) ? pose("holdBoth", { turn: -0.5, lean: 6 }) : pose("hips", { turn: -0.5 })} dadHold={t >= S(11) ? <RingBox s={1.3} /> : undefined}>
          <RingTable t={t} left={0} />
        </Room>
      </VFrame>
      {t < S(11) && <Label t={t} at={F(10, 0.5)} y={460} text="AVA'S DAD" bg="#FF8A8A" />}
      {t >= S(11) && t < S(12) && <BigWord t={t} at={F(11, 0.5)} text="DONE WITH HIM" c="#FF6B6B" top={1290} size={100} />}
      <PhoneCard t={t} at={S(12) + 0.1} title="Mom" top={420} glow="#FF8A8A">
        <Bubble t={t} at={F(12, 0.2)}>There's a notice on our door.</Bubble>
        <Bubble t={t} at={F(12, 0.6)}>7 days to leave.</Bubble>
      </PhoneCard>
      {t >= F(12, 0.65) && <BigWord t={t} at={F(12, 0.65)} text="7 DAYS" c="#FFE14A" top={1250} size={150} />}
    </AbsoluteFill>
  );
};
// 13: outside at dusk, you and Ava walk off together; the two options ride the shot
const End: React.FC<ShotProps> = ({ t, t0, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(960, 640, 1.42), C(980, 630, 1.55)]], t1)} filter="saturate(1.05)">
      <Street t={t} light="green" dusk>
        <Person x={800 + (t - t0) * 30} y={1000} look={YOU} mood="determined" t={t} p={pose(walk(t), { turn: 0.6 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
        <Person x={1010 + (t - t0) * 30} y={1000} look={AVA} mood="smug" t={t} p={pose(walk(t + 0.2), { turn: 0.6 })} lookX={0.7} seed={3} />
      </Street>
    </VFrame>
    <Vote t={t} at={S(13) + 0.2} a={["GO LIVE ON HIS DAD'S LAWN", "48,000 watching"]} b={["BET ALL $4,614", "on a prom-night drop"]} />
    <Follow t={t} at={F(13, 0.75)} text="+ Follow for Part 5" top={1250} />
  </AbsoluteFill>
);

const Recap: React.FC<ShotProps> = (p) => p.t < S(2) - 0.05 ? <BetFlash {...p} /> : p.t < S(3) - 0.05 ? <LastTime {...p} /> : <Comments {...p} t0={S(3) - 0.05} />;
const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, recap: Recap, drop: Drop, twist: Twist, end: End };
export const Short: React.FC = () => (
  <VShell titles={{ recap: "THE STORY SO FAR", drop: "THE DROP", twist: "WAIT..." }} timeline={TL} name="hundred4" shots={shots} colors={{ THEO: "#FFB37A", YOU: "#7FE3DD", AVA: "#C9B0FF", DAD: "#FF8A8A" }} bg="#2E1F4A"
    hud={(t, scene) => (scene === "hook" || (scene === "recap" && t < S(2))) ? null : <TopCounter t={t} label="GOAL: $10,000 BY PROM" value={money(t)} moving={Math.abs(money(t + 0.05) - money(t)) > 1} />} />
);
