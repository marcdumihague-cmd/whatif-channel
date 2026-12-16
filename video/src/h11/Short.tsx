// The $100 series, Part 11 (the vote on Part 10: B, tell her dad the truth, live; 4 likes + 2 typed vs 0).
// Lessons applied: line 1 states the question (Ava: "Don't tell him. He'll never let me sell another ring." -> will her
// dad listen?), the LIVE count ticks up from frame 1, the money climbs on screen in visible tip steps
// ($4,314 -> $5,000 -> $5,500 -> $5,814) and her dad answers the question ("Ava made all that?"). Twist: he raises the
// bet: "10,000 by prom. Miss it, and Ava changes schools." Ends A 1,000 real rings by hand / B sell the fakes as
// "Max's Fake Rings", live. One setting: Max's basement (Parts 9-10). Bible: youtube/crush-series.md
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/hundred11/timeline.json";
import lips from "../../public/hundred11/lips.json";
import { ease } from "../ll/kit";
import { Person, pose, YOU, THEO, AVA, font } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell, Wide } from "../v2/vertical";
import { PlusMoney, TopCounter, BigWord, Vote, Follow, Label, PhoneCard, Bubble } from "../v2/shortkit";
import { PhoneUp } from "../tw/sets";
import { grade } from "../h2/Short";
import { MAX } from "../h1/Short";
import { DAD } from "../h4/Short";
import { Room } from "../h9/Short";

const TL = timeline as Timeline;
const { S, E, F, say } = lines(TL, lips);
export const DURATION = TL.duration;
// the tips land on the spoken numbers of line 3 (Whisper word times)
const STEPS = () => [F(3, 0.385), F(3, 0.49), F(3, 0.72)];
const money = (t: number) => [4314, 5000, 5500, 5814][STEPS().filter((s) => t >= s).length];
const viewers = (t: number) => Math.round(40000 + 1800 * Math.min(1, t / 20) + 60 * t);

const Part: React.FC = () => React.useContext(Wide) ? null : ( // the long 16:9 cut has its own chapter cards
  <div style={{ position: "absolute", top: 300, left: 36, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 11</div>
);
const Live: React.FC<{ t: number; top?: number }> = ({ t, top = 1240 }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center" }}>
    <span style={{ padding: "8px 24px", borderRadius: 16, background: "rgba(11,14,26,0.9)", border: "5px solid #FF3B3B", fontFamily: font, fontWeight: 900, fontSize: 50, color: "#FFFFFF", fontVariantNumeric: "tabular-nums" }}>
      <span style={{ color: "#FF3B3B", opacity: Math.sin(t * 6) > -0.3 ? 1 : 0.3 }}>● LIVE</span> {viewers(t).toLocaleString("en-US")}
    </span>
  </div>
);
const MaxLive: React.FC<{ t: number; x?: number; mood?: "smug" | "shocked" | "nervous" }> = ({ t, x = 1290, mood = "smug" }) => (
  <Person x={x} y={985} look={MAX} mood={mood} t={t} p={pose("holdUp", { turn: -0.5, aR: 70 })} flip lookX={0.7} {...say(t, "MAX")} seed={5} hold={<g transform="rotate(-10) scale(1.3)"><PhoneUp /></g>} />
);

// 0: frame 1 = you step between Ava and her pointing dad; Ava grabs your arm; the live count ticks up
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const step = Math.min(1, ease(t, 0, 0.7));
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(980, 690, 1.6), C(980, 685, 1.72)]], t1)} {...grade}>
        <Room t={t}>
          <MaxLive t={t} />
          <Person x={1150} y={985} look={DAD} mood="angry" t={t} p={pose("point", { turn: -0.5 })} flip lookX={0.7} {...say(t, "DAD")} seed={8} s={1.04} />
          <Person x={820 + 150 * step} y={985} look={YOU} mood="determined" t={t} p={pose({ turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
          <Person x={800} y={985} look={AVA} mood="worried" t={t} p={pose("point", { turn: 0.4, aR: 40 })} lookX={0.7} {...say(t, "AVA")} seed={3} />
        </Room>
      </VFrame>
      <Part />
      <Live t={t} />
    </AbsoluteFill>
  );
};
// 1: everyone in one shot: Theo, Ava, you facing her dad, Max filming
const Recap: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(960, 650, 1.42), C(960, 640, 1.5)]], t1)} {...grade}>
      <Room t={t}>
        <MaxLive t={t} x={1215} />
        <Person x={1090} y={985} look={DAD} mood="angry" t={t} p={pose("hips", { turn: -0.5 })} flip lookX={0.7} seed={8} s={1.04} />
        <Person x={725} y={985} look={THEO} mood="worried" t={t} p={pose({ turn: 0.4 })} lookX={0.7} seed={2} />
        <Person x={815} y={985} look={AVA} mood="worried" t={t} p={pose({ turn: 0.4 })} lookX={0.7} seed={3} />
        <Person x={950} y={985} look={YOU} mood="determined" t={t} p={pose({ turn: 0.5 })} lookX={0.7} seed={1} />
      </Room>
    </VFrame>
    {t >= 0.3 && <Label t={t} at={0.3} y={1240} text="TELL HER DAD THE TRUTH" bg="#FF8A8A" />}
  </AbsoluteFill>
);
// 2-5: you tell him; the live tips pour in; her dad looks at Ava; Ava answers
const Truth: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1060, 640, 2.05), C(1060, 635, 2.17)], [S(3) - 0.1, C(1180, 600, 2.2), C(1180, 595, 2.32)], [S(4) - 0.1, C(1130, 610, 2.15), C(1130, 605, 2.27)], [S(5) - 0.1, C(820, 630, 2.1), C(820, 625, 2.22)]], t1);
  const soft = t >= S(4);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...grade}>
        <Room t={t}>
          <MaxLive t={t} mood={t >= S(3) ? "shocked" : "smug"} />
          <Person x={1150} y={985} look={DAD} mood={soft ? "shocked" : "angry"} t={t} p={soft ? pose({ turn: 0.3 }) : pose("hips", { turn: -0.5 })} flip={!soft} lookX={0.7} {...say(t, "DAD")} seed={8} s={1.04} />
          <Person x={690} y={985} look={THEO} mood={t >= S(3) ? "happy" : "worried"} t={t} p={pose({ turn: 0.4 })} lookX={0.7} seed={2} />
          <Person x={800} y={985} look={AVA} mood={t >= S(5) ? "determined" : "worried"} t={t} p={t >= S(5) ? pose("holdUp", { turn: 0.4, aR: 120 }) : pose({ turn: 0.4 })} lookX={0.7} {...say(t, "AVA")} seed={3} hold={t >= S(5) ? <circle r={12} fill="none" stroke="#FFD86B" strokeWidth={6} /> : undefined} />
          <Person x={970} y={985} look={YOU} mood={t >= S(3) ? "happy" : "determined"} t={t} p={t < S(3) ? pose("holdUp", { turn: 0.5, aR: 70 }) : pose({ turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} hold={t < S(3) ? <g transform="rotate(10) scale(1.3)"><PhoneUp /></g> : undefined} />
        </Room>
      </VFrame>
      {t < S(3) && t >= F(2, 0.6) && <Label t={t} at={F(2, 0.6)} y={1240} text="1,700 SOLD IN ONE DAY" bg="#FFD86B" />}
      <PhoneCard t={t} at={S(3) + 0.1} until={S(4) + 0.3} title="Max's live 🔴" top={690} h={470} glow="#FF8A8A">
        {t < STEPS()[2] - 0.2 && <Bubble t={t} at={STEPS()[0] - 0.4}>💸 +$686 "free Ava"</Bubble>}
        <Bubble t={t} at={STEPS()[1] - 0.2}>💸 +$500 "Max is done 😂"</Bubble>
        <Bubble t={t} at={STEPS()[2] - 0.2}>💸 +$314 "I want one"</Bubble>
      </PhoneCard>
      {STEPS().map((s, i) => (i === 2 || t < STEPS()[i + 1]) && <PlusMoney key={i} t={t} at={s} text={["+$686", "+$500", "+$314"][i]} y={1300} />)}
      {t >= S(4) && <Live t={t} top={1240} />}
    </AbsoluteFill>
  );
};
// 6-7: he turns to you and raises the bet
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  const turn = Math.min(1, ease(t, S(6) + 0.2, S(6) + 0.9));
  const cam = cuts(t, [[0, C(1150, 590, 2.25), C(1150, 600, 2.4)], [S(7) - 0.1, C(1060, 620, 1.9), C(1060, 615, 2.0)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...grade}>
        <Room t={t}>
          <MaxLive t={t} mood="smug" />
          <Person x={1150 - 30 * turn} y={985} look={DAD} mood={t >= S(7) ? "determined" : "neutral"} t={t} p={t >= S(7) ? pose("point", { turn: -0.5 }) : pose({ turn: -0.5 })} flip lookX={0.7} {...say(t, "DAD")} seed={8} s={1.04} />
          <Person x={800} y={985} look={AVA} mood={t >= F(7, 0.6) ? "shocked" : "worried"} t={t} p={pose({ turn: 0.4 })} lookX={0.7} {...say(t, "AVA")} seed={3} />
          <Person x={970} y={985} look={YOU} mood={t >= S(7) ? "shocked" : "nervous"} t={t} p={pose({ turn: 0.5 })} lookX={0.7} seed={1} />
        </Room>
      </VFrame>
      {t >= F(7, 0.1) && <BigWord t={t} at={F(7, 0.1)} text="$10,000 BY PROM" c="#FFE14A" top={300} size={100} />}
      {t >= F(7, 0.55) && <BigWord t={t} at={F(7, 0.55)} text="OR SHE CHANGES SCHOOLS" c="#FF6B6B" top={1250} size={60} />}
    </AbsoluteFill>
  );
};
// 8: the options
const End: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(960, 600, 1.42), C(960, 595, 1.5)]], t1)} {...grade}>
      <Room t={t}>
        <Person x={1150} y={985} look={DAD} mood="determined" t={t} p={pose("hips", { turn: -0.5 })} flip lookX={0.7} seed={8} s={1.04} />
        <Person x={800} y={985} look={AVA} mood="determined" t={t} p={pose({ turn: 0.4 })} lookX={0.7} seed={3} />
        <Person x={970} y={985} look={YOU} mood="determined" t={t} p={pose({ turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
      </Room>
    </VFrame>
    <Vote t={t} at={S(8) + 0.2} a={["1,000 REAL RINGS", "by hand, with Ava, by Friday"]} b={["SELL THE FAKES", "as \"Max's Fake Rings\", live"]} />
    <Follow t={t} at={F(8, 0.75)} text="+ Follow for Part 12" top={1250} />
  </AbsoluteFill>
);

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, recap: Recap, truth: Truth, twist: Twist, end: End };
export const Short: React.FC = () => (
  <VShell titles={{}} timeline={TL} name="hundred11" shots={shots} colors={{ THEO: "#FFB37A", YOU: "#7FE3DD", AVA: "#C9B0FF", MAX: "#FFE14A", DAD: "#FF8A8A" }} bg="#2E1F4A"
    hud={(t) => <TopCounter t={t} label="GOAL: $10,000 BY PROM" value={money(t)} moving={STEPS().some((s) => t >= s - 0.1 && t < s + 0.3)} />} />
);
