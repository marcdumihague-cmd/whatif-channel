// The $100 series, Part 3 (1080x1920, full screen). The vote: take the bet, Ava cuts the wire. Stake first (one spin:
// his car or everything), a 4-line catch-up over action (the bet, $1,514 + Max's keys, the hidden button, the vote with
// the real top commenter), Ava slips under the table while you keep Max talking, Theo takes side bets, the wheel spins,
// Max presses the button: nothing. RED: his car + $600. Twist: the car is in his dad's name (can't sell it) and your
// boss texts: you're fired (half your mom's rent). Ends A: delivery hustle in Max's car / B: team up with Ava.
// Bible: youtube/crush-series.md
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/hundred3/timeline.json";
import lips from "../../public/hundred3/lips.json";
import { pop, ease } from "../ll/kit";
import { keys, Person, pose, walk, Mood, Tag, YOU, THEO, AVA, MOM, Look, font, rnd } from "../v2/kit";
import { lines, at, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { PlusMoney, TopCounter, BigWord, Vote, Follow, PhoneCard, Bubble, Label } from "../v2/shortkit";
import { PhoneUp, Street, Kitchen, Bedroom } from "../tw/sets";
import { Diner, DinerCounter, BillUp } from "../mi/sets";
import { SportsCar } from "../fx/sets";
import { MAX, UNIFORM, MenuBoard } from "../h1/Short";
import { JAKE, Basement, Table, WheelTop, grade } from "../h2/Short";

const TL = timeline as Timeline;
const { S, E, F, say } = lines(TL, lips);
export const DURATION = TL.duration;
// the real top comment of Part 2 (A side); set from the API before the final render
const TOP = { user: "@sheluvvlex", text: "TAKE THE BET. GO BIG OR GO HOME", likes: "9.8K" };
const money = (t: number) => keys(t, [[F(2, 0.3), 100], [F(2, 0.7), 1514], [S(13), 1514], [F(13, 0.5), 2114]]);
const live = (t: number) => Math.round(keys(t, [[S(5), 214], [S(9), 3100], [S(12), 12400], [S(13), 48213]]));
const snip = () => F(8, 0.85);
const past = { filter: "sepia(0.45) saturate(0.9)", tint: "#FFC27A", tintO: 0.2 };
const MOMW: Look = { ...MOM, top: "#5B8FD8", outfit: "tee" };

const Scissors: React.FC<{ t: number; open: boolean }> = ({ t, open }) => {
  const a = open ? 18 + 8 * Math.sin(t * 20) : 2;
  return <g>{[a, -a].map((r, i) => <g key={i} transform={`rotate(${r})`}><path d="M 0 0 L 56 -4 L 56 4 Z" fill="#D9DEE8" stroke="#6A7288" strokeWidth={2} /><circle cx={-14} cy={i ? 8 : -8} r={9} fill="none" stroke="#FF6B9A" strokeWidth={5} /></g>)}</g>;
};
// the cast at the table; Ava is under it (crouched, low) from the "under" scene until the snip
const People: React.FC<{ t: number; you?: Mood; max?: Mood; theo?: Mood; youP?: ReturnType<typeof pose>; maxP?: ReturnType<typeof pose>; theoP?: ReturnType<typeof pose>; ava?: "under" | number; avaMood?: Mood; theoHold?: React.ReactNode }> = ({ t, you = "determined", max = "smug", theo = "worried", youP, maxP, theoP, ava, avaMood = "determined", theoHold }) => (
  <>
    <Person x={1440} y={985} look={JAKE} mood="laugh" t={t} p={pose("holdUp", { turn: -0.5, aR: 125 })} flip seed={21} s={0.95} hold={<g transform="translate(0 -8) rotate(18)"><PhoneUp /></g>} />
    <Person x={680} y={985} look={THEO} mood={theo} t={t} p={theoP ?? pose({ turn: 0.5 })} lookX={0.7} {...say(t, "THEO")} seed={2} hold={theoHold} />
    {typeof ava === "number" && <Person x={ava} y={985} look={AVA} mood={avaMood} t={t} p={pose({ turn: 0.4 })} lookX={0.7} {...say(t, "AVA")} seed={3} />}
    <Person x={840} y={985} look={YOU} mood={you} t={t} p={youP ?? pose({ turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
    <Person x={1200} y={985} look={MAX} mood={max} t={t} p={maxP ?? pose("hips", { turn: -0.5 })} flip lookX={0.7} {...say(t, "MAX")} seed={5} />
  </>
);
// Ava crouched under the table, drawn after the table top so she reads in front of its legs
const AvaUnder: React.FC<{ t: number; x?: number; cutting?: boolean }> = ({ t, x = 1110, cutting }) => (
  <Person x={x} y={1060} look={AVA} mood={cutting ? "determined" : "worried"} t={t} s={0.62} p={pose("sit", { turn: 0.3, lean: 26, head: 10, aR: 55, eR: -40 })} shadow={false} lookX={0.8} {...say(t, "AVA")} seed={3} hold={<g transform="translate(6 0)"><Scissors t={t} open={!!cutting} /></g>} />
);

const Part: React.FC = () => (
  <div style={{ position: "absolute", top: 225, left: 36, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 3</div>
);
const HookText: React.FC<{ t: number; until: number }> = ({ t, until }) => t > until ? null : (
  <div style={{ position: "absolute", top: 400, left: 50, right: 50, padding: "22px 10px 26px", borderRadius: 36, background: "rgba(11,14,26,0.92)", border: "6px solid #6BFFA6", textAlign: "center", fontFamily: font, fontWeight: 900, lineHeight: 1.0, opacity: t > until - 0.3 ? (until - t) / 0.3 : 1 }}>
    <div style={{ fontSize: 100, color: "#6BFFA6" }}>HIS CAR</div>
    <div style={{ fontSize: 76, color: "#FFFFFF", marginTop: 8 }}>OR EVERYTHING</div>
  </div>
);
const Ago: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: "absolute", top: 240, right: 40, padding: "8px 22px", borderRadius: 14, background: "#FFF3D6", border: "5px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 44, color: "#8A5A3A", transform: "rotate(3deg)" }}>{text}</div>
);
// Jake's livestream: a red LIVE pill with a viewer count that climbs all night
const Live: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: "absolute", top: 1240, right: 40, padding: "8px 22px", borderRadius: 16, background: "rgba(11,14,26,0.85)", border: "4px solid #FF3B3B", fontFamily: font, fontWeight: 900, fontSize: 40, color: "#FFFFFF", fontVariantNumeric: "tabular-nums" }}>
    <span style={{ color: "#FF3B3B" }}>● LIVE</span> {live(t).toLocaleString("en-US")} watching
  </div>
);

// 0: frame 1 = the keys and your chips on the felt; Max grins; a low cut to Ava's scissors at the button
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const low = F(0, 0.55);
  const cam = cuts(t, [[0, C(1000, 760, 2.4), C(1000, 760, 2.7)], [low, C(1150, 880, 3.0), C(1160, 880, 3.4)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...grade}>
        <Basement t={t}>
          <People t={t} youP={pose("hold", { turn: 0.5 })} />
          <Table t={t} chips={1} keys={0} button={1} />
          {t >= low && <AvaUnder t={t} cutting />}
          <Tag t={t} at={0.3} until={low} x={1040} y={700} text="HIS CAR" bg="#6BFFA6" size={40} />
        </Basement>
      </VFrame>
      <Part />
      <HookText t={t} until={E(0)} />
    </AbsoluteFill>
  );
};
// 1: the burger place, back then: Max slaps $100 on the counter
const BetFlash: React.FC<ShotProps> = ({ t, t1 }) => {
  const slap = F(1, 0.35);
  const cam = cuts(t, [[0, C(860, 600, 1.8), C(860, 600, 2.0)], [slap - 0.1, C(850, 680, 2.0), C(850, 670, 2.15)], [F(1, 0.72), C(1050, 520, 2.8), C(1050, 510, 3.1)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...past}>
        <Diner t={t}>
          <MenuBoard />
          <Person x={640} y={985} look={UNIFORM} mood={t >= slap ? "shocked" : "angry"} t={t} p={pose({ turn: 0.5 })} lookX={0.7} seed={1} />
          <DinerCounter x={740} y={985} w={460} />
          {t >= slap && <g transform="translate(900 752)"><BillUp s={1.4} /></g>}
          <Person x={1050} y={985} look={MAX} mood={t >= F(1, 0.72) ? "laugh" : "smug"} t={t} p={pose(t >= slap - 0.3 && t < slap + 0.4 ? "holdBoth" : "hips", { turn: -0.5, lean: 10 })} flip lookX={0.7} seed={12} />
          <Tag t={t} at={0.3} until={slap} x={990} y={520} text="MAX" bg="#FF8AB0" size={44} />
        </Diner>
      </VFrame>
      <Ago text="THE BET" />
      {t >= slap && t < slap + 0.12 && <AbsoluteFill style={{ background: "#FFFFFF", opacity: 0.5 }} />}
      {t >= slap && t < F(1, 0.72) && <BigWord t={t} at={slap + 0.1} text="$100 → $10,000" c="#FFE14A" top={360} size={110} />}
      {t >= F(1, 0.72) && <BigWord t={t} at={F(1, 0.72)} text="LOSE: FIRED" c="#FF8A8A" top={380} size={100} />}
    </AbsoluteFill>
  );
};
// 2-3: tonight: the stack climbs to $1,514, Max slams his keys down; then low under the table: the hidden button
const TableFlash: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1080, 700, 2.2), C(1080, 690, 2.5)], [S(3) - 0.1, C(1190, 880, 3.2), C(1200, 880, 3.6)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...grade}>
        <Basement t={t}>
          <People t={t} max={t >= F(2, 0.55) ? "angry" : "smug"} maxP={t >= F(2, 0.5) && t < F(2, 0.8) ? pose("holdBoth", { turn: -0.5, lean: 8 }) : undefined} you="smug" />
          <Table t={t} chips={1} keys={F(2, 0.55)} button={t >= S(3) ? 1 : 0} />
          {t >= F(2, 0.6) && t < S(3) && <Tag t={t} at={F(2, 0.65)} x={1080} y={700} text="HIS CAR KEYS" bg="#6BFFA6" size={36} />}
        </Basement>
      </VFrame>
      {t >= S(3) && <Label t={t} at={F(3, 0.35)} y={1150} text="HIDDEN BUTTON" bg="#FF8A8A" />}
    </AbsoluteFill>
  );
};
// 4: Part 2's comments: the top one lights up
const Comments: React.FC<ShotProps> = ({ t, t0, t1 }) => {
  const rows: [string, string, string][] = [[TOP.user, TOP.text, TOP.likes], ["@shisui._j", "go live AND cut the button", "2.2K"], ["@theo_fan", "B. expose him", "1.4K"], ["@kayla.mp4", "Ava is the real one", "880"]];
  const hi = t >= F(4, 0.4);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(900, 640, 1.6), C(900, 640, 1.8)]], t1)} filter="saturate(0.95)" tint="#3A5FC8" tintO={0.18}>
        <Bedroom t={t} clock="11:48" day="SATURDAY" night>
          <Person x={900} y={1094} look={YOU} mood={hi ? "smug" : "nervous"} t={t} p={pose("sit", { hL: 74, kL: -74, hR: 62, kR: -62 })} shadow={false} lookY={0.3} seed={1} hold={<PhoneUp />} />
        </Bedroom>
      </VFrame>
      <div style={{ position: "absolute", left: 90, right: 90, top: 330, borderRadius: 40, background: "#FFFFFF", border: "10px solid #0B0E1A", transform: `scale(${Math.min(1, pop(t, t0 + 0.1))}) rotate(-2deg)`, fontFamily: font, fontWeight: 900, overflow: "hidden", boxShadow: "0 24px 0 rgba(0,0,0,0.3)" }}>
        <div style={{ padding: "18px 28px", fontSize: 36, color: "#0B0E1A", borderBottom: "4px solid #E8E8F0" }}>Comments · Part 2</div>
        {rows.map(([u, c, l], i) => (
          <div key={u} style={{ display: "flex", alignItems: "center", padding: "16px 28px", background: i === 0 && hi ? "#E2FFE9" : "transparent", transform: `scale(${i === 0 && hi ? 1 + 0.04 * Math.min(1, pop(t, F(4, 0.4))) : 1})` }}>
            <div style={{ flex: 1 }}><div style={{ fontSize: 26, color: "#8A90A8" }}>{u}</div><div style={{ fontSize: i === 0 ? 44 : 34, color: i === 0 ? "#1F9A4A" : "#0B0E1A" }}>{c}</div></div>
            <div style={{ fontSize: 30, color: "#E0245E" }}>♥ {l}</div>
          </div>
        ))}
      </div>
      {hi && <BigWord t={t} at={F(4, 0.45)} text="YOU VOTED: A" c="#6BFFA6" top={1060} size={110} />}
    </AbsoluteFill>
  );
};
// 5-8: Ava slips under the table; you keep Max talking; Theo takes side bets; snip
const Under: React.FC<ShotProps> = ({ t, t0, t1 }) => {
  const crawl = ease(t, t0, F(5, 0.6));
  const cam = cuts(t, [[0, C(1100, 860, 2.8), C(1110, 860, 3.1)], [S(6) - 0.1, C(1040, 560, 2.4), C(1040, 550, 2.7)], [S(7) - 0.1, C(1200, 540, 2.8), C(1200, 530, 3.1)], [S(8) - 0.1, C(700, 560, 2.6), C(700, 550, 2.9)], [snip() - 0.25, C(1180, 880, 3.4), C(1185, 880, 3.6)]], t1);
  const fan = <g transform="translate(0 -30)">{[-20, 0, 20].map((r) => <g key={r} transform={`rotate(${r})`}><BillUp s={0.9} /></g>)}</g>;
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...grade}>
        <Basement t={t}>
          <People t={t} you={t >= S(6) ? "smug" : "nervous"} max={t >= S(7) ? "angry" : "smug"} maxP={t >= S(7) && t < S(8) ? pose("holdBoth", { turn: -0.5, lean: 10 }) : undefined}
            theo={t >= S(8) ? "laugh" : "worried"} theoP={t >= S(8) ? pose("holdUp", { turn: 0.5, aR: 120 }) : undefined} theoHold={t >= S(8) ? fan : undefined} />
          <Table t={t} chips={1} keys={0} button={1} cut={t >= snip()} />
          {(t < S(6) - 0.1 || t >= snip() - 0.25) && <AvaUnder t={t} x={1110 - (1 - crawl) * 300} cutting={t >= S(8)} />}
          {t < S(6) && <Tag t={t} at={t0 + 0.3} x={1000} y={760} text="AVA" bg="#C9B0FF" size={40} />}
        </Basement>
      </VFrame>
      {t >= F(8, 0.3) && t < snip() - 0.25 && <BigWord t={t} at={F(8, 0.3)} text="40 BET ON MAX" c="#FFE14A" top={380} size={100} />}
      {t >= snip() && t < snip() + 0.1 && <AbsoluteFill style={{ background: "#FFFFFF", opacity: 0.45 }} />}
      {t >= snip() && <BigWord t={t} at={snip()} text="SNIP" c="#FF6B9A" top={420} size={150} />}
      <Live t={t} />
    </AbsoluteFill>
  );
};
// 9-11: the wheel; a cut to Max's knee pressing the dead button; his face; Theo can't watch; the ball drops
const t0spin = () => S(9) - 0.2, land = () => S(12) - 0.15;
const Spin: React.FC<ShotProps> = ({ t, t1 }) => {
  const knee = t >= F(9, 0.45) && t < S(10);
  const face = t >= S(10) - 0.05 && t < S(11);
  const theo = t >= S(11) && t < land() - 0.9;
  if (knee || face || theo) return (
    <AbsoluteFill>
      <VFrame t={t} cam={knee ? C(1190, 870, 3.4) : face ? C(1200, 520, 3.0) : C(760, 540, 2.6)} {...grade}>
        <Basement t={t}>
          <People t={t} max={face ? "shocked" : "smug"} maxP={pose("hips", { turn: -0.5, kL: knee ? -30 : 0, hL: knee ? 30 : 0 })} theo="nervous" theoP={pose("facepalm", { turn: 0.5 })} you="nervous" />
          <Table t={t} chips={1} keys={0} button={1} cut />
        </Basement>
      </VFrame>
      {knee && <Label t={t} at={F(9, 0.7)} y={1150} text="NOTHING HAPPENS" bg="#FFE14A" />}
      <Live t={t} />
    </AbsoluteFill>
  );
  return <WheelTop t={t} t0={t0spin()} land={land()} />;
};
// 12-13: RED; the room explodes; Theo collects the side bets (+$600)
const Win: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(12) + 0.5) return <WheelTop t={t} t0={t0spin()} land={land()} />;
  const cam = cuts(t, [[0, C(960, 600, 1.42), C(960, 600, 1.6)], [S(13) - 0.1, C(760, 560, 2.4), C(760, 550, 2.7)]], t1);
  const fan = <g transform="translate(0 -30)">{[-30, -10, 10, 30].map((r) => <g key={r} transform={`rotate(${r})`}><BillUp s={0.9} /></g>)}</g>;
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...grade}>
        <Basement t={t} cheer>
          <People t={t} ava={1010} avaMood="happy" theo="laugh" theoP={pose("holdUp", { turn: 0.5, aR: 140 })} theoHold={t >= S(13) ? fan : undefined} you="laugh" youP={pose("cheer")} max="angry" maxP={pose("facepalm", { turn: -0.5 })} />
          <Table t={t} chips={1} keys={0} button={1} cut />
          {Array.from({ length: 24 }, (_, i) => <rect key={i} x={660 + rnd(i) * 600} y={((t - S(12)) * (260 + rnd(i + 7) * 200) + rnd(i + 3) * 300) % 700 + 300} width={14} height={8} fill={["#FFE14A", "#FF6B9A", "#6BFFA6"][i % 3]} transform={`rotate(${t * 200 + i * 40} ${660 + rnd(i) * 600} 500)`} />)}
        </Basement>
      </VFrame>
      {t < S(13) && <BigWord t={t} at={S(12) + 0.5} text="HIS CAR!" c="#6BFFA6" top={380} size={150} />}
      <PlusMoney t={t} at={F(13, 0.5)} text="+$600" y={900} />
      <Live t={t} />
    </AbsoluteFill>
  );
};
// 14-17: outside: his car, your keys, "my dad's name"; Max holds up his phone; the boss's text; mom asleep, the rent notice
const NOTICE = (t: number, a: number) => <g transform={`translate(1240 470) scale(${Math.min(1, pop(t, a))})`}><rect x={-80} y={-100} width={160} height={200} rx={6} fill="#FFFDF2" stroke="#C2464E" strokeWidth={6} /><text x={0} y={-50} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={30} fill="#C2464E">RENT DUE</text><text x={0} y={10} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={40} fill="#0B0E1A">$1,400</text><circle cx={0} cy={-92} r={10} fill="#3B7BE0" /></g>;
const KeysUp = <g transform="translate(0 -40)"><circle r={12} fill="none" stroke="#C9C9D6" strokeWidth={5} /><rect x={4} y={-4} width={34} height={20} rx={7} fill="#1B1E2B" /><circle cx={22} cy={6} r={4} fill="#FF4B4B" /></g>;
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t >= S(17) - 0.05) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(960, 600, 1.42), C(980, 600, 1.6)], [F(17, 0.5), C(1240, 480, 3.0), C(1240, 470, 3.4)]], t1)} filter="saturate(0.7) brightness(0.72)" tint="#2A3F8A" tintO={0.45}>
        <Kitchen t={t} night>
          <g transform="translate(1240 985)"><rect x={-130} y={-640} width={260} height={640} rx={20} fill="#DDE3EE" stroke="#9AA4B8" strokeWidth={6} /><rect x={-130} y={-430} width={260} height={8} fill="#9AA4B8" /></g>
          {NOTICE(t, S(17) + 0.2)}
          <Person x={820} y={1094} look={MOMW} mood="sleepy" t={t} p={pose("sit", { lean: 28, head: 20, aL: 60, aR: 60, eL: -90, eR: -90 })} shadow={false} lookX={0.6} seed={4} />
          <rect x={640} y={860} width={380} height={24} rx={8} fill="#8A5A3A" /><rect x={660} y={884} width={18} height={180} fill="#6A4A2A" /><rect x={980} y={884} width={18} height={180} fill="#6A4A2A" />
        </Kitchen>
      </VFrame>
      <Label t={t} at={S(17) + 0.3} until={F(17, 0.5)} y={300} text="MOM, AFTER A DOUBLE SHIFT" bg="#C9D8FF" />
      {t >= F(17, 0.55) && <BigWord t={t} at={F(17, 0.55)} text="HALF THE RENT: GONE" c="#FF8A8A" top={1380} size={70} />}
    </AbsoluteFill>
  );
  const cam = cuts(t, [[0, C(960, 620, 1.42), C(960, 620, 1.55)], [F(14, 0.45), C(1180, 540, 2.6), C(1180, 530, 2.9)], [S(15) - 0.1, C(1230, 520, 2.8), C(1230, 510, 3.1)], [S(16) - 0.1, C(820, 560, 2.6), C(820, 550, 2.8)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.05)">
        <Street t={t} light="red" dusk>
          <SportsCar x={1000} y={985} damage={0} t={0} c="#E8C25A" />
          <Person x={760} y={1000} look={YOU} mood={t >= S(16) ? "shocked" : t >= F(14, 0.45) ? "worried" : "laugh"} t={t} p={t >= S(16) ? pose("phone", { turn: 0.5 }) : pose("holdUp", { turn: 0.5, aR: 130 })} lookX={0.7} {...say(t, "YOU")} seed={1} hold={t >= S(16) ? <PhoneUp /> : KeysUp} />
          <Person x={1240} y={1000} look={MAX} mood={t >= S(15) ? "laugh" : "smug"} t={t} p={t >= S(15) ? pose("holdUp", { turn: -0.5, aR: 120 }) : pose("hips", { turn: -0.5 })} flip lookX={0.7} {...say(t, "MAX")} seed={5} hold={t >= S(15) ? <PhoneUp /> : undefined} />
          
        </Street>
      </VFrame>
      {t < F(14, 0.45) && <Label t={t} at={S(14) + 0.1} y={460} text="HIS CAR. YOUR KEYS." bg="#6BFFA6" />}
      {t >= F(14, 0.45) && t < S(15) && <Label t={t} at={F(14, 0.5)} y={1180} text="OWNER: MAX'S DAD" bg="#FF8A8A" />}
      <PhoneCard t={t} at={S(16) + 0.1} title="Boss (Big Bun Burgers)" top={420}>
        <Bubble t={t} at={S(16) + 0.4}>Don't come in Monday.</Bubble>
        <Bubble t={t} at={F(16, 0.6)}>You're fired.</Bubble>
      </PhoneCard>
      {t >= F(16, 0.7) && <BigWord t={t} at={F(16, 0.7)} text="FIRED" c="#FF6B6B" top={1420} size={170} />}
    </AbsoluteFill>
  );
};
// 18: you and Ava by his car at night; the two options ride the last shot
const End: React.FC<ShotProps> = ({ t, t0, t1 }) => {
  const w = ease(t, t0, t0 + 1.2);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(960, 640, 1.42), C(960, 630, 1.55)]], t1)} filter="saturate(1.05)">
        <Street t={t} light="green" dusk>
          <SportsCar x={1000} y={985} damage={0} t={0} c="#E8C25A" />
          <Person x={760} y={1000} look={YOU} mood="determined" t={t} p={pose("holdUp", { turn: 0.5, aR: 120 })} lookX={0.7} seed={1} hold={KeysUp} />
          <Person x={1180 + (1 - w) * 400} y={1000} look={AVA} mood="smug" t={t} p={w < 1 ? pose(walk(t), { turn: -0.6 }) : pose("hips", { turn: -0.5 })} flip lookX={0.7} seed={3} />
        </Street>
      </VFrame>
      <Vote t={t} at={S(18) + 0.3} a={["DELIVERY HUSTLE", "in Max's own car"]} b={["TEAM UP WITH AVA", "sell her jewelry"]} />
      <Follow t={t} at={S(18) + 1.3} text="+ Follow for Part 4" top={700} />
    </AbsoluteFill>
  );
};

const Recap: React.FC<ShotProps> = (p) => p.t < S(2) - 0.05 ? <BetFlash {...p} /> : p.t < S(4) - 0.05 ? <TableFlash {...p} /> : <Comments {...p} t0={S(4) - 0.05} />;
const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, recap: Recap, under: Under, spin: Spin, win: Win, twist: Twist, end: End };
export const Short: React.FC = () => (
  <VShell titles={{ recap: "THE STORY SO FAR", under: "UNDER THE TABLE", spin: "THE SPIN", twist: "WAIT..." }} timeline={TL} name="hundred3" shots={shots} colors={{ THEO: "#FFB37A", YOU: "#7FE3DD", AVA: "#C9B0FF", MAX: "#FF8AB0" }} bg="#2E1F4A"
    hud={(t, scene) => (scene === "hook" || scene === "spin" || (scene === "recap" && t < S(2)) || (scene === "win" && t < S(12) + 0.5)) ? null : <TopCounter t={t} label="GOAL: $10,000 BY PROM" value={money(t)} moving={Math.abs(money(t + 0.05) - money(t)) > 1} />} />
);
