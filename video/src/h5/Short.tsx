// The $100 series, Part 5 (the vote on Part 4, likes: B 6 / A 4 + a typed "bet it all": bet all $4,614 on a prom drop).
// Frame 1: Ava among 500 ring boxes, "You spent all 4,614 dollars? On 500 of my rings?" as the money drops to $114.
// One-line catch-up, the math (500 x $25 = $12,500 wins the bet), Theo's reality check ($114 left, 6 days), Ava's video:
// 480 reservations by midnight. Two escalations: Max's green-finger photo (480 -> 120), then Ava's dad: prom with you =
// don't come home. Ends A test the rings live, 24 h underwater / B crash Max's party and sell there. Bible:
// youtube/crush-series.md
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/hundred5/timeline.json";
import lips from "../../public/hundred5/lips.json";
import { pop, ease } from "../ll/kit";
import { keys, Person, pose, Mood, YOU, THEO, AVA, font } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell, Wide, Fill } from "../v2/vertical";
import { PlusMoney, TopCounter, BigWord, Vote, Follow, PhoneCard, Bubble, Label } from "../v2/shortkit";
import { PhoneUp, Bedroom } from "../tw/sets";
import { Diner, DinerCounter, BillUp } from "../mi/sets";
import { MAX, UNIFORM, MenuBoard } from "../h1/Short";

const TL = timeline as Timeline;
const { S, E, F, say } = lines(TL, lips);
export const DURATION = TL.duration;
const money = (t: number) => keys(t, [[0.6, 4614], [F(0, 0.6), 114]]);
const reserved = (t: number) => Math.round(keys(t, [[F(4, 0.25), 0], [F(4, 0.95), 480], [S(7), 480], [F(7, 0.3), 300], [F(7, 0.75), 120]]));
const past = { filter: "sepia(0.45) saturate(0.9)", tint: "#FFC27A", tintO: 0.2 };
const eve = { filter: "saturate(1.05)", tint: "#FFB070", tintO: 0.08 };

// a small velvet box with a ring, held in a hand
export const RingBox: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <rect x={-22} y={-18} width={44} height={30} rx={6} fill="#5B2A7A" stroke="#0B0E1A" strokeWidth={3} />
    <path d="M -22 -18 L -18 -44 L 18 -44 L 22 -18 Z" fill="#7C3FA6" stroke="#0B0E1A" strokeWidth={3} />
    <circle cy={-14} r={11} fill="none" stroke="#FFD34A" strokeWidth={5} /><path d="M -6 -26 L 0 -34 L 6 -26 Z" fill="#9FE8FF" stroke="#0B0E1A" strokeWidth={2} />
  </g>
);
// the shipment: a stack of cartons stamped "RINGS x100"
export const Cartons: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g>
    {[[0, 0], [130, 0], [65, -100], [195, -100], [130, -200]].map(([dx, dy], i) => (
      <g key={i} transform={`translate(${x + dx} ${y + dy})`}>
        <rect x={-62} y={-96} width={124} height={96} rx={4} fill="#C9A26A" stroke="#8A6A3A" strokeWidth={3} /><rect x={-62} y={-60} width={124} height={14} fill="#B08850" />
        <rect x={-46} y={-40} width={92} height={28} rx={4} fill="#FFFFFF" /><text x={0} y={-19} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={18} fill="#5B2A7A">RINGS ×100</text>
      </g>
    ))}
  </g>
);
const Part: React.FC = () => React.useContext(Wide) ? null : ( // the long 16:9 cut has its own chapter cards
  <div style={{ position: "absolute", top: 300, left: 36, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 5</div>
);
const HookText: React.FC<{ t: number; until: number }> = ({ t, until }) => t > until ? null : (
  <div style={{ position: "absolute", top: 1180, left: 50, right: 50, padding: "22px 10px 26px", borderRadius: 36, background: "rgba(11,14,26,0.92)", border: "6px solid #6BFFA6", textAlign: "center", fontFamily: font, fontWeight: 900, lineHeight: 1.0, opacity: t > until - 0.3 ? (until - t) / 0.3 : 1 }}>
    <div style={{ fontSize: 100, color: "#6BFFA6" }}>$4,614 ALL IN</div>
    <div style={{ fontSize: 76, color: "#FFFFFF", marginTop: 8 }}>500 RINGS</div>
  </div>
);
const Ago: React.FC<{ text: string }> = ({ text }) => (
  <div data-r="" style={{ position: "absolute", top: 240, right: 40, padding: "8px 22px", borderRadius: 14, background: "#FFF3D6", border: "5px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 44, color: "#8A5A3A", transform: "rotate(3deg)" }}>{text}</div>
);
// the reservations bar: 0 -> 480 of 500, then the crash
const Reserved: React.FC<{ t: number }> = ({ t }) => {
  const n = reserved(t), down = t >= S(7);
  return (
    <div style={{ position: "absolute", top: 390, left: 70, right: 70, padding: "18px 26px 22px", borderRadius: 28, background: "rgba(11,14,26,0.9)", border: `6px solid ${down ? "#FF6B6B" : "#6BFFA6"}`, fontFamily: font, fontWeight: 900, color: "#FFFFFF", fontVariantNumeric: "tabular-nums" }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 54 }}><span>RESERVED</span><span style={{ color: down ? "#FF6B6B" : "#6BFFA6" }}>{n}/500</span></div>
      <div style={{ marginTop: 12, height: 30, borderRadius: 15, background: "#2A2D3C", overflow: "hidden" }}><div style={{ width: `${n / 5}%`, height: "100%", background: down ? "#FF6B6B" : "#6BFFA6" }} /></div>
    </div>
  );
};
// the green finger in Max's photo
const GreenFinger: React.FC = () => (
  <svg width={600} height={340} viewBox="0 0 300 170" style={{ display: "block", margin: "8px auto", borderRadius: 18, background: "#E8E2D8" }}>
    <rect x={40} y={70} width={200} height={60} rx={30} fill="#F0BE9C" /><rect x={60} y={58} width={70} height={40} rx={18} fill="#8FD14F" />
    <circle cx={95} cy={78} r={22} fill="none" stroke="#C9A040" strokeWidth={8} /><text x={210} y={50} fontSize={40}>🤢</text>
  </svg>
);

// your room: the cartons, the cast; night from the reservations on
const Room: React.FC<{ t: number; night?: boolean; ava?: Mood; you?: Mood; theo?: Mood; avaP?: ReturnType<typeof pose>; youP?: ReturnType<typeof pose>; theoP?: ReturnType<typeof pose>; avaHold?: React.ReactNode; youHold?: React.ReactNode; theoAt?: number; clock?: string }> = ({ t, night, ava = "smug", you = "determined", theo = "worried", avaP, youP, theoP, avaHold, youHold, theoAt, clock = "6:40" }) => (
  <Bedroom t={t} clock={clock} day="TUESDAY" night={night}>
    <Cartons x={500} y={985} />
    {theoAt !== undefined && <Person x={theoAt} y={985} look={THEO} mood={theo} t={t} p={theoP ?? pose({ turn: 0.5 })} lookX={0.7} {...say(t, "THEO")} seed={2} />}
    <Person x={880} y={985} look={YOU} mood={you} t={t} p={youP ?? pose({ turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} hold={youHold} />
    <Person x={1090} y={985} look={AVA} mood={ava} t={t} p={avaP ?? pose({ turn: -0.5 })} flip lookX={0.7} {...say(t, "AVA")} seed={3} hold={avaHold} />
  </Bedroom>
);

// 0: frame 1 = Ava in front of the cartons, ring box up, as your money drops to $114
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(990, 600, 1.8), C(995, 590, 2.0)], [F(0, 0.62), C(985, 620, 1.65), C(985, 610, 1.8)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...eve}>
        <Room t={t} ava="shocked" you="smug" avaP={pose("holdUp", { turn: -0.5, aR: 160, eR: 10 })} avaHold={<RingBox s={1.4} />} youP={pose("hips", { turn: 0.5 })} />
      </VFrame>
      <Part />
      <PlusMoney t={t} at={0.6} text="-$4,500" x={330} y={560} c="#FF6B6B" />
      <HookText t={t} until={E(0)} />
    </AbsoluteFill>
  );
};
// 1: the bet, back then; then the vote
const Recap: React.FC<ShotProps> = ({ t, t0, t1 }) => {
  const slap = F(1, 0.15), vote = F(1, 0.62);
  if (t < vote) {
    const cam = cuts(t, [[0, C(860, 600, 1.8), C(860, 600, 2.0)], [slap - 0.1, C(850, 680, 2.0), C(850, 670, 2.15)]], t1);
    return (
      <AbsoluteFill>
        <VFrame t={t} cam={cam} {...past}>
          <Diner t={t}>
            <MenuBoard />
            <Person x={640} y={985} look={UNIFORM} mood={t >= slap ? "shocked" : "angry"} t={t} p={pose({ turn: 0.5 })} lookX={0.7} seed={1} />
            <DinerCounter x={740} y={985} w={460} />
            {t >= slap && <g transform="translate(900 752)"><BillUp s={1.4} /></g>}
            <Person x={1050} y={985} look={MAX} mood={t >= F(1, 0.4) ? "laugh" : "smug"} t={t} p={pose(t >= slap - 0.3 && t < slap + 0.4 ? "holdBoth" : "hips", { turn: -0.5, lean: 10 })} flip lookX={0.7} seed={12} />
          </Diner>
        </VFrame>
        <Ago text="THE BET" />
        {t >= slap && t < slap + 0.12 && <Fill style={{ background: "#FFFFFF", opacity: 0.5 }} />}
        {t >= slap && <BigWord t={t} at={slap + 0.1} text="$100 → $10,000" c="#FFE14A" top={360} size={110} />}
      </AbsoluteFill>
    );
  }
  const rows: [string, string, number][] = [["misterwhatif12", "B = bet all $4,614 on a prom drop 💍", 6], ["misterwhatif12", "A = go live on his dad's lawn 🎥", 4], ["dapi_dapxyz", "bet it all", 2]];
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(900, 640, 1.6), C(900, 640, 1.75)]], t1)} filter="saturate(0.95)" tint="#3A5FC8" tintO={0.18}>
        <Bedroom t={t} clock="9:12" day="TUESDAY" night>
          <Person x={900} y={1094} look={YOU} mood="laugh" t={t} p={pose("sit", { hL: 74, kL: -74, hR: 62, kR: -62 })} shadow={false} lookY={0.3} seed={1} hold={<PhoneUp />} />
        </Bedroom>
      </VFrame>
      <div style={{ position: "absolute", left: 80, right: 80, top: 330, borderRadius: 40, background: "#FFFFFF", border: "10px solid #0B0E1A", transform: `scale(${Math.min(1, pop(t, vote))}) rotate(-2deg)`, fontFamily: font, fontWeight: 900, overflow: "hidden", boxShadow: "0 24px 0 rgba(0,0,0,0.3)" }}>
        <div style={{ padding: "18px 28px", fontSize: 36, color: "#0B0E1A", borderBottom: "4px solid #E8E8F0" }}>Comments · Part 4</div>
        {rows.map(([u, c, l], i) => (
          <div key={c} style={{ display: "flex", alignItems: "center", padding: "14px 28px", background: i === 0 ? "#E4FFEE" : "transparent" }}>
            <div style={{ flex: 1 }}><div style={{ fontSize: 24, color: "#8A90A8" }}>@{u}</div><div style={{ fontSize: i === 0 ? 38 : 32, color: i === 0 ? "#1E8F52" : "#0B0E1A" }}>{c}</div></div>
            <div style={{ fontSize: 34, color: "#E0245E", marginLeft: 16 }}>♥ {l}</div>
          </div>
        ))}
      </div>
      <BigWord t={t} at={vote + 0.2} text="YOU VOTED: BET IT ALL" c="#6BFFA6" top={1080} size={84} />
    </AbsoluteFill>
  );
};
// 2-5: the math, Theo's reality check, Ava's video, 480 by midnight
const Plan: React.FC<ShotProps> = ({ t, t1 }) => {
  const night = t >= S(4) - 0.1;
  const cam = cuts(t, [
    [0, C(985, 620, 1.75), C(985, 610, 1.9)],
    [S(3) - 0.1, C(800, 620, 1.55), C(800, 610, 1.7)],
    [S(4) - 0.1, C(985, 640, 1.6), C(985, 630, 1.75)],
    [S(5) - 0.1, C(1050, 600, 2.0), C(1050, 590, 2.2)],
  ], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...(night ? { filter: "saturate(0.95)", tint: "#3A5FC8", tintO: 0.16 } : eve)}>
        <Room t={t} night={night} clock={night ? (t >= F(4, 0.9) ? "11:59" : "10:30") : "6:41"} theoAt={t < S(4) ? 690 : undefined}
          you={t < S(3) ? "smug" : night ? "laugh" : "nervous"} youP={t < S(3) ? pose("holdUp", { turn: 0.5, aR: 120 }) : night && t >= S(5) ? pose("cheer", { turn: 0.5 }) : undefined} youHold={t < S(3) ? <RingBox s={1.2} /> : undefined}
          theo={t >= S(3) ? "worried" : "shocked"} theoP={t >= S(3) ? pose("holdUp", { turn: 0.5, aR: 125 }) : undefined}
          ava={night ? (t >= S(5) ? "laugh" : "determined") : "nervous"} avaP={night ? (t >= S(5) ? pose("cheer", { turn: -0.5 }) : pose("phone", { turn: -0.5 })) : undefined} avaHold={night && t < S(5) ? <PhoneUp /> : undefined} />
      </VFrame>
      {t >= S(2) + 1.3 && t < S(3) && <BigWord t={t} at={S(2) + 1.3} text="500 × $25" c="#FFFFFF" top={380} size={120} />}
      {t >= F(2, 0.55) && t < S(3) && <BigWord t={t} at={F(2, 0.55)} text="= $12,500" c="#6BFFA6" top={520} size={130} />}
      {t >= S(3) && t < S(4) && <Label t={t} at={F(3, 0.15)} y={420} text="$114 LEFT" bg="#FF8A8A" />}
      {t >= F(3, 0.6) && t < S(4) && <BigWord t={t} at={F(3, 0.6)} text="6 DAYS" c="#FFE14A" top={1250} size={140} />}
      {t >= S(4) && <Reserved t={t} />}
      {t >= F(4, 0.1) && t < S(5) && <Label t={t} at={F(4, 0.1)} y={1150} text="AVA'S VIDEO" bg="#C9B0FF" />}
    </AbsoluteFill>
  );
};
// 6-8: Max's photo, the reservations crash, Ava's dad
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(985, 640, 1.6), C(985, 630, 1.75)], [S(7) - 0.1, C(880, 600, 2.1), C(880, 590, 2.3)], [S(8) - 0.1, C(1070, 600, 2.1), C(1070, 590, 2.3)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(0.95)" tint="#3A5FC8" tintO={0.16}>
        <Room t={t} night clock="12:14" you={t >= S(7) ? "shocked" : "worried"} youP={t >= S(7) && t < S(8) ? pose("facepalm", { turn: 0.5 }) : undefined}
          ava={t >= S(8) ? "sad" : "shocked"} avaP={pose("phone", { turn: -0.5 })} avaHold={<PhoneUp />} />
      </VFrame>
      <PhoneCard t={t} at={S(6) + 0.1} until={S(7) - 0.05} title="@max.sterling" top={420} glow="#FF8A8A">
        <GreenFinger />
        <Bubble t={t} at={F(6, 0.55)}>Burger Boy's rings are FAKE. 🤢</Bubble>
      </PhoneCard>
      {t >= S(7) && t < S(8) && <Reserved t={t} />}
      {t >= S(7) && t < S(8) && <Label t={t} at={F(7, 0.2)} y={1150} text="CANCELLED" bg="#FF6B6B" />}
      <PhoneCard t={t} at={S(8) + 0.1} title="Dad" top={420} glow="#FF8A8A">
        <Bubble t={t} at={F(8, 0.3)}>Go to prom with him</Bubble>
        <Bubble t={t} at={F(8, 0.6)}>and don't come home.</Bubble>
      </PhoneCard>
      {t >= F(8, 0.7) && <BigWord t={t} at={F(8, 0.7)} text="DON'T COME HOME" c="#FF6B6B" top={1330} size={64} />}
    </AbsoluteFill>
  );
};
// 9: you and Ava among the cartons at night; the options ride the shot
const End: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(975, 640, 1.42), C(985, 630, 1.55)]], t1)} filter="saturate(0.95)" tint="#3A5FC8" tintO={0.14}>
      <Room t={t} night clock="12:20" you="determined" youP={pose("holdUp", { turn: 0.5, aR: 120 })} youHold={<RingBox s={1.2} />} ava="determined" avaP={pose("hips", { turn: -0.5 })} />
    </VFrame>
    <Vote t={t} at={S(9) + 0.2} a={["TEST THEM LIVE", "24 hours underwater"]} b={["CRASH MAX'S PARTY", "sell the rings there"]} />
    <Follow t={t} at={F(9, 0.75)} text="+ Follow for Part 6" top={1250} />
  </AbsoluteFill>
);

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, recap: Recap, room: Plan, twist: Twist, end: End };
export const Short: React.FC = () => (
  <VShell titles={{ room: "ALL IN", twist: "WAIT..." }} timeline={TL} name="hundred5" shots={shots} colors={{ THEO: "#FFB37A", YOU: "#7FE3DD", AVA: "#C9B0FF" }} bg="#2E1F4A"
    hud={(t, scene) => (scene === "recap" && t < F(1, 0.62)) ? null : <TopCounter t={t} label="GOAL: $10,000 BY PROM" value={money(t)} moving={Math.abs(money(t + 0.05) - money(t)) > 1} />} />
);
