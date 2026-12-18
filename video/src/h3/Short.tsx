// The $100 series, Part 3, B version (the vote, 4 to 3: go live and expose Max). Max's threat (his car against
// everything you have), a 4-line catch-up over action (the bet, $1,514 + his keys, the hidden button, the vote with the
// real B voters), you turn Jake's camera under the table: the button and the wire, live. Ava backs you, Max blusters,
// the live hits 48,000 and pays $600 in tips; the room wants its money back from Max. Twist: your boss fires you, then
// Max's dad texts: delete the video for $2,000 or your mom's lease is over. Ends A take the $2,000 / B keep it up, team
// up with Ava. Bible: youtube/crush-series.md
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/hundred3/timeline.json";
import lips from "../../public/hundred3/lips.json";
import { pop, ease } from "../ll/kit";
import { keys, Person, pose, walk, Mood, Tag, YOU, THEO, AVA, MOM, Look, font, rnd } from "../v2/kit";
import { lines, at, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell, Wide, Fill } from "../v2/vertical";
import { PlusMoney, TopCounter, BigWord, Vote, Follow, PhoneCard, Bubble, Label } from "../v2/shortkit";
import { PhoneUp, Street, Bedroom } from "../tw/sets";
import { Diner, DinerCounter, BillUp } from "../mi/sets";
import { MAX, UNIFORM, MenuBoard } from "../h1/Short";
import { JAKE, Basement, Table, grade } from "../h2/Short";

const TL = timeline as Timeline;
const { S, E, F, say } = lines(TL, lips);
export const DURATION = TL.duration;
// real Part 2 comments only (API, 2026-12-05 18:30 UTC: B 4, A 3; no likes, so no like counts shown)
const TOP = { user: "@barudo_tn", text: "B", likes: "" };
const money = (t: number) => keys(t, [[F(2, 0.3), 100], [F(2, 0.7), 1514], [S(10), 1514], [F(10, 0.5), 2114]]);
const live = (t: number) => Math.round(keys(t, [[S(5), 214], [S(6), 900], [S(8), 9400], [S(9), 48213]]));
const past = { filter: "sepia(0.45) saturate(0.9)", tint: "#FFC27A", tintO: 0.2 };

// the cast at the table
const People: React.FC<{ t: number; you?: Mood; max?: Mood; theo?: Mood; youP?: ReturnType<typeof pose>; maxP?: ReturnType<typeof pose>; theoP?: ReturnType<typeof pose>; ava?: "under" | number; avaMood?: Mood; theoHold?: React.ReactNode }> = ({ t, you = "determined", max = "smug", theo = "worried", youP, maxP, theoP, ava, avaMood = "determined", theoHold }) => (
  <>
    <Person x={1440} y={985} look={JAKE} mood="laugh" t={t} p={pose("holdUp", { turn: -0.5, aR: 125 })} flip seed={21} s={0.95} hold={<g transform="translate(0 -8) rotate(18)"><PhoneUp /></g>} />
    <Person x={680} y={985} look={THEO} mood={theo} t={t} p={theoP ?? pose({ turn: 0.5 })} lookX={0.7} {...say(t, "THEO")} seed={2} hold={theoHold} />
    {typeof ava === "number" && <Person x={ava} y={985} look={AVA} mood={avaMood} t={t} p={pose({ turn: 0.4 })} lookX={0.7} {...say(t, "AVA")} seed={3} />}
    <Person x={840} y={985} look={YOU} mood={you} t={t} p={youP ?? pose({ turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
    <Person x={1200} y={985} look={MAX} mood={max} t={t} p={maxP ?? pose("hips", { turn: -0.5 })} flip lookX={0.7} {...say(t, "MAX")} seed={5} />
  </>
);
const Part: React.FC = () => React.useContext(Wide) ? null : ( // the long 16:9 cut has its own chapter cards
  <div style={{ position: "absolute", top: 225, left: 36, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 3</div>
);
const HookText: React.FC<{ t: number; until: number }> = ({ t, until }) => t > until ? null : (
  <div style={{ position: "absolute", top: 720, left: 50, right: 50, padding: "22px 10px 26px", borderRadius: 36, background: "rgba(11,14,26,0.92)", border: "6px solid #6BFFA6", textAlign: "center", fontFamily: font, fontWeight: 900, lineHeight: 1.0, opacity: t > until - 0.3 ? (until - t) / 0.3 : 1 }}>
    <div style={{ fontSize: 100, color: "#6BFFA6" }}>HIS CAR</div>
    <div style={{ fontSize: 76, color: "#FFFFFF", marginTop: 8 }}>OR EVERYTHING</div>
  </div>
);
const Ago: React.FC<{ text: string }> = ({ text }) => (
  <div data-r="" style={{ position: "absolute", top: 240, right: 40, padding: "8px 22px", borderRadius: 14, background: "#FFF3D6", border: "5px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 44, color: "#8A5A3A", transform: "rotate(3deg)" }}>{text}</div>
);
// Jake's livestream: a red LIVE pill with a viewer count that climbs all night
const Live: React.FC<{ t: number }> = ({ t }) => (
  <div data-r="" style={{ position: "absolute", top: 1240, right: 40, padding: "8px 22px", borderRadius: 16, background: "rgba(11,14,26,0.85)", border: "4px solid #FF3B3B", fontFamily: font, fontWeight: 900, fontSize: 40, color: "#FFFFFF", fontVariantNumeric: "tabular-nums" }}>
    <span style={{ color: "#FF3B3B" }}>● LIVE</span> {live(t).toLocaleString("en-US")} watching
  </div>
);

// 0: frame 1 = Max over the keys and your chips; a low cut to the button under his table
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const low = F(0, 0.55);
  const cam = cuts(t, [[0, C(1110, 720, 2.4), C(1110, 720, 2.7)], [low, C(1150, 880, 3.0), C(1160, 880, 3.4)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...grade}>
        <Basement t={t}>
          <People t={t} youP={pose("hold", { turn: 0.5 })} />
          <Table t={t} chips={1} keys={0} button={1} />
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
      {t >= slap && t < slap + 0.12 && <Fill style={{ background: "#FFFFFF", opacity: 0.5 }} />}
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
  const rows: [string, string, string][] = [[TOP.user, TOP.text, TOP.likes], ["@joshfarhall", "B", ""], ["@breckfast4", "B", ""], ["@shadow_slayer2202", "B", ""]];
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
          <div key={u} style={{ display: "flex", alignItems: "center", padding: "16px 28px", background: i === 0 && hi ? "#FFE4E4" : "transparent", transform: `scale(${i === 0 && hi ? 1 + 0.04 * Math.min(1, pop(t, F(4, 0.4))) : 1})` }}>
            <div style={{ flex: 1 }}><div style={{ fontSize: 26, color: "#8A90A8" }}>{u}</div><div style={{ fontSize: i === 0 ? 44 : 34, color: i === 0 ? "#D9434F" : "#0B0E1A" }}>{c}</div></div>
            {l && <div style={{ fontSize: 30, color: "#E0245E" }}>♥ {l}</div>}
          </div>
        ))}
      </div>
      {hi && <BigWord t={t} at={F(4, 0.45)} text="YOU VOTED: B" c="#FF8A8A" top={1060} size={110} />}
    </AbsoluteFill>
  );
};
// 5-10: you turn Jake's camera under the table: the button and the wire, live; Ava backs you; Max blusters; the live
// explodes; the room turns on Max
const Expose: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(960, 600, 1.6), C(960, 600, 1.75)], [S(6) - 0.1, C(1190, 880, 3.4), C(1195, 880, 3.6)], [F(6, 0.6), C(960, 600, 1.42), C(960, 600, 1.55)], [S(7) - 0.1, C(940, 560, 2.4), C(940, 550, 2.7)], [S(8) - 0.1, C(1210, 540, 2.8), C(1210, 530, 3.1)], [S(9) - 0.1, C(720, 560, 2.6), C(720, 550, 2.9)], [S(10) - 0.1, C(960, 600, 1.42), C(960, 600, 1.55)]], t1);
  const angry = t >= S(10);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...grade}>
        <Basement t={t} cheer={t >= S(9) && t < S(10)}>
          <People t={t} ava={t >= S(7) - 0.1 ? 1010 : undefined} avaMood="determined" you={t >= S(9) ? "laugh" : "determined"} youP={t < S(7) ? pose("holdUp", { turn: 0.5, aR: 115 }) : undefined}
            max={t >= S(8) ? (angry ? "worried" : "angry") : "shocked"} maxP={t >= S(8) && t < S(9) ? pose("holdBoth", { turn: -0.5, lean: 10 }) : angry ? pose("facepalm", { turn: -0.5 }) : undefined}
            theo={t >= S(9) ? "laugh" : "shocked"} theoP={t >= S(9) ? pose("holdUp", { turn: 0.5, aR: 125 }) : undefined} theoHold={t >= S(9) ? <PhoneUp /> : undefined} />
          <Table t={t} chips={1} keys={0} button={1} />
        </Basement>
      </VFrame>
      {t < S(6) && <Label t={t} at={F(5, 0.3)} y={460} text="LIVE ON JAKE'S PHONE" bg="#FF8A8A" />}
      {t >= S(6) && t < F(6, 0.6) && <Label t={t} at={F(6, 0.3)} y={1150} text="RIGGED" bg="#FF6B6B" />}
      {t >= F(6, 0.6) && t < S(7) && <BigWord t={t} at={F(6, 0.62)} text="RIGGED. LIVE." c="#FF6B6B" top={1340} size={100} />}
      {t >= S(9) && t < S(10) && <BigWord t={t} at={F(9, 0.3)} text="48,000 WATCHING" c="#FFE14A" top={380} size={96} />}
      {angry && <Label t={t} at={F(10, 0.55)} y={460} text="40 PEOPLE WANT A REFUND" bg="#FFE14A" />}
      <PlusMoney t={t} at={F(10, 0.3)} text="+$600" y={900} />
      <Live t={t} />
    </AbsoluteFill>
  );
};
// 11-13: Max holds up his phone; your boss's text; Max's dad's text
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1210, 540, 2.8), C(1210, 530, 3.0)], [S(12) - 0.1, C(860, 560, 2.6), C(860, 550, 2.8)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...grade}>
        <Basement t={t}>
          <People t={t} ava={1010} avaMood="worried" max={t >= S(12) ? "smug" : "laugh"} maxP={pose("hips", { turn: -0.5 })} you={t >= S(12) ? "shocked" : "worried"} youP={t >= S(12) ? pose("phone", { turn: 0.5 }) : undefined} />
          <Table t={t} chips={-1} keys={0} button={1} />
        </Basement>
      </VFrame>
      <PhoneCard t={t} at={S(12) + 0.1} until={S(13) - 0.05} title="Boss (Big Bun Burgers)" top={420}>
        <Bubble t={t} at={S(12) + 0.4}>Don't come in Monday.</Bubble>
        <Bubble t={t} at={F(12, 0.6)}>You're fired.</Bubble>
      </PhoneCard>
      {t >= F(12, 0.7) && t < S(13) && <BigWord t={t} at={F(12, 0.7)} text="FIRED" c="#FF6B6B" top={1420} size={170} />}
      <PhoneCard t={t} at={S(13)} title="Max's Dad" top={420} glow="#FF8A8A">
        <Bubble t={t} at={F(13, 0.25)}>Delete the video. $2,000.</Bubble>
        <Bubble t={t} at={F(13, 0.65)}>Or your mom's lease is over.</Bubble>
      </PhoneCard>
      {t >= F(13, 0.75) && <BigWord t={t} at={F(13, 0.75)} text="$2,000 OR MOM'S LEASE" c="#FFE14A" top={1420} size={70} />}
    </AbsoluteFill>
  );
};
// 14: outside, you and Ava under the streetlights; the two options ride the last shot
const End: React.FC<ShotProps> = ({ t, t0, t1 }) => {
  const w = ease(t, t0, t0 + 1.2);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(960, 640, 1.42), C(960, 630, 1.55)]], t1)} filter="saturate(1.05)">
        <Street t={t} light="green" dusk>
          <Person x={800} y={1000} look={YOU} mood="determined" t={t} p={pose("phone", { turn: 0.5 })} lookX={0.7} seed={1} hold={<PhoneUp />} />
          <Person x={1150 + (1 - w) * 400} y={1000} look={AVA} mood="smug" t={t} p={w < 1 ? pose(walk(t), { turn: -0.6 }) : pose("hips", { turn: -0.5 })} flip lookX={0.7} seed={3} />
        </Street>
      </VFrame>
      <Vote t={t} at={S(14) + 0.3} a={["TAKE THE $2,000", "delete the video"]} b={["TEAM UP WITH AVA", "keep it up, sell her jewelry"]} />
      <Follow t={t} at={S(14) + 1.3} text="+ Follow for Part 4" top={700} />
    </AbsoluteFill>
  );
};

const Recap: React.FC<ShotProps> = (p) => p.t < S(2) - 0.05 ? <BetFlash {...p} /> : p.t < S(4) - 0.05 ? <TableFlash {...p} /> : <Comments {...p} t0={S(4) - 0.05} />;
const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, recap: Recap, expose: Expose, twist: Twist, end: End };
export const Short: React.FC = () => (
  <VShell titles={{ recap: "THE STORY SO FAR", expose: "WE'RE LIVE", twist: "WAIT..." }} timeline={TL} name="hundred3" shots={shots} colors={{ THEO: "#FFB37A", YOU: "#7FE3DD", AVA: "#C9B0FF", MAX: "#FF8AB0" }} bg="#2E1F4A"
    hud={(t, scene) => (scene === "hook" || (scene === "recap" && t < S(2))) ? null : <TopCounter t={t} label="GOAL: $10,000 BY PROM" value={money(t)} moving={Math.abs(money(t + 0.05) - money(t)) > 1} />} />
);
