// The $100 series, Part 10 (the vote on Part 9: B, stay and show the cops the fake rings; 6 likes + 1 typed vs 0).
// Part 9's lesson: one question stated in line 1 and answered near the end. Line 1 (Ava, frame 1, a police flashlight
// sweeping the basement): "Show them the rings. If they believe Max, we're done." One running number the whole middle:
// a "WHO DO 40,000 BELIEVE?" meter (THIEF 50 -> 90 on Max's accusation -> 45 on the green rings + "say hi to Max" text
// -> 30 -> 5 when the cop says "Kid, it's your money. Keep it."). Twist: Ava's dad walks down the stairs: "Ava. In the
// car. Now. Or don't come home." Ends A let her go, fix it tomorrow / B tell her dad the truth, live.
// One setting: Max's basement (Part 9's Room). Bible: youtube/crush-series.md
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/hundred10/timeline.json";
import lips from "../../public/hundred10/lips.json";
import { ease } from "../ll/kit";
import { keys, Person, pose, YOU, THEO, AVA, OWNER, font, Look } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell, Wide } from "../v2/vertical";
import { PlusMoney, TopCounter, BigWord, Vote, Follow, Label, PhoneCard, Bubble } from "../v2/shortkit";
import { PhoneUp } from "../tw/sets";
import { grade } from "../h2/Short";
import { MAX } from "../h1/Short";
import { DAD } from "../h4/Short";
import { Room, Siren } from "../h9/Short";

const TL = timeline as Timeline;
const { S, E, F, say } = lines(TL, lips);
export const DURATION = TL.duration;
const COP: Look = { ...OWNER, skin: "#B57A55", hair: "#1D1614", hairStyle: "buzz", beard: undefined, glasses: false, top: "#1E2A4A", outfit: "jacket", under: "#3A5590", pants: "#1E2A4A", shoes: "#14151F", tall: 1.08 };
// % of the 40,000 who think you're a thief
const thief = (t: number) => Math.round(keys(t, [[F(1, 0.5), 50], [F(2, 0.2), 50], [E(2), 90], [F(3, 0.35), 90], [E(3), 45], [E(4), 30], [F(5, 0.2), 30], [F(5, 0.7), 5]]));

const Part: React.FC = () => React.useContext(Wide) ? null : ( // the long 16:9 cut has its own chapter cards
  <div style={{ position: "absolute", top: 300, left: 36, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 10</div>
);
// the one number of the part: who the live believes
const Meter: React.FC<{ t: number }> = ({ t }) => {
  if (t < F(1, 0.5) || t > E(5) + 0.6) return null;
  const v = thief(t), k = Math.min(1, (t - F(1, 0.5)) / 0.3);
  return (
    <div style={{ position: "absolute", top: 250, left: 60, right: 60, opacity: k, fontFamily: font, fontWeight: 900 }}>
      <div style={{ position: "relative", height: 86, borderRadius: 43, overflow: "hidden", border: "6px solid #0B0E1A", background: "#6BFFA6" }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${v}%`, background: "#FF5B5B" }} />
        <div style={{ position: "absolute", left: 24, top: 10, fontSize: 52, color: "#FFFFFF", WebkitTextStroke: "6px #0B0E1A", paintOrder: "stroke", fontVariantNumeric: "tabular-nums" }}>THIEF {v}%</div>
        <div style={{ position: "absolute", right: 24, top: 10, fontSize: 52, color: "#FFFFFF", WebkitTextStroke: "6px #0B0E1A", paintOrder: "stroke", fontVariantNumeric: "tabular-nums" }}>{100 - v}% YOU</div>
      </div>
      <div style={{ textAlign: "center", marginTop: 6, fontSize: 40, color: "#FFFFFF", WebkitTextStroke: "6px #0B0E1A", paintOrder: "stroke" }}>WHO DO 40,000 BELIEVE?</div>
    </div>
  );
};
const Live: React.FC<{ t: number; top?: number }> = ({ t, top = 1180 }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center" }}>
    <span style={{ padding: "8px 24px", borderRadius: 16, background: "rgba(11,14,26,0.9)", border: "5px solid #FF3B3B", fontFamily: font, fontWeight: 900, fontSize: 50, color: "#FFFFFF" }}>
      <span style={{ color: "#FF3B3B", opacity: Math.sin(t * 6) > -0.3 ? 1 : 0.3 }}>● LIVE</span> 40,000
    </span>
  </div>
);
// an open shipping box of the 1,200 rings, every one gone green
const RingBox: React.FC = () => (
  <g transform="translate(0 -10)">
    <rect x={-70} y={-40} width={140} height={80} rx={6} fill="#C99A62" stroke="#8A6A3C" strokeWidth={4} />
    <path d="M -70 -40 L -95 -70 L -30 -60 Z M 70 -40 L 95 -70 L 30 -60 Z" fill="#B8884F" stroke="#8A6A3C" strokeWidth={3} />
    {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={-48 + i * 19} cy={-38 + (i % 2) * 8} r={10} fill="none" stroke="#7BE07B" strokeWidth={5} />)}
  </g>
);
const Torch: React.FC<{ t: number }> = ({ t }) => {
  const a = -170 + 25 * Math.sin(t * 2.2);
  return <path d={`M 0 0 L ${900 * Math.cos(((a - 9) * Math.PI) / 180)} ${900 * Math.sin(((a - 9) * Math.PI) / 180)} L ${900 * Math.cos(((a + 9) * Math.PI) / 180)} ${900 * Math.sin(((a + 9) * Math.PI) / 180)} Z`} fill="#FFF6C8" opacity={0.22} />;
};
const Cops: React.FC<{ t: number; p?: ReturnType<typeof pose>; torch?: boolean; mood?: "neutral" | "determined" | "smug" }> = ({ t, p, torch, mood = "determined" }) => (
  <>
    {torch && <g transform="translate(1070 690)"><Torch t={t} /></g>}
    <Person x={1110} y={985} look={COP} mood={mood} t={t} p={p ?? pose("holdUp", { turn: -0.5, aR: 80 })} flip lookX={0.7} {...say(t, "COP")} seed={9} hold={<rect x={-10} y={-34} width={20} height={60} rx={6} fill="#2A2D3C" />} />
  </>
);

// 0: frame 1 = a police flashlight sweeps the basement, red/blue light; Ava, the box of rings in your hands
const Hook: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(960, 700, 1.55), C(960, 695, 1.68)]], t1)} {...grade}>
      <Room t={t}>
        <Cops t={t} torch />
        <Person x={890} y={985} look={YOU} mood="nervous" t={t} p={pose("holdUp", { turn: 0.5, aR: 70 })} lookX={0.7} {...say(t, "YOU")} seed={1} hold={<RingBox />} />
        <Person x={780} y={985} look={AVA} mood="determined" t={t} p={pose("point", { turn: 0.4 })} lookX={0.7} {...say(t, "AVA")} seed={3} />
      </Room>
    </VFrame>
    <Siren t={t} from={-1} />
    <Part />
    {t > 0.4 && <Label t={t} at={0.4} y={1240} text="THE COPS ARE HERE" bg="#8FB7FF" />}
  </AbsoluteFill>
);
// 1: everyone in one shot: Theo, you, Ava, the cop, Max filming
const Recap: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(960, 650, 1.42), C(960, 640, 1.5)]], t1)} {...grade}>
      <Room t={t}>
        <Cops t={t} />
        <Person x={1210} y={985} look={MAX} mood="smug" t={t} p={pose("holdUp", { turn: -0.5, aR: 70 })} flip lookX={0.7} {...say(t, "MAX")} seed={5} hold={<g transform="rotate(-10) scale(1.3)"><PhoneUp /></g>} />
        <Person x={690} y={985} look={THEO} mood="worried" t={t} p={pose({ turn: 0.4 })} lookX={0.7} {...say(t, "THEO")} seed={2} />
        <Person x={890} y={985} look={YOU} mood="nervous" t={t} p={pose("holdUp", { turn: 0.5, aR: 70 })} lookX={0.7} {...say(t, "YOU")} seed={1} hold={<RingBox />} />
        <Person x={780} y={985} look={AVA} mood="worried" t={t} p={pose({ turn: 0.4 })} lookX={0.7} {...say(t, "AVA")} seed={3} />
      </Room>
    </VFrame>
    <Siren t={t} from={-1} />
    <Meter t={t} />
    <Live t={t} />
  </AbsoluteFill>
);
// 2-5: Max accuses, the green rings + the text, Theo, the cop decides
const Case: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1200, 620, 2.2), C(1200, 615, 2.32)], [S(3) - 0.1, C(960, 640, 2.1), C(960, 635, 2.22)], [S(4) - 0.1, C(700, 620, 2.0), C(700, 615, 2.1)], [S(5) - 0.1, C(1090, 620, 2.1), C(1090, 615, 2.22)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...grade}>
        <Room t={t}>
          <Cops t={t} p={t >= S(5) ? pose("point", { turn: -0.5 }) : undefined} mood={t >= S(5) ? "smug" : "determined"} />
          <Person x={1210 + 90 * Math.min(1, ease(t, S(5) - 0.3, S(5) + 0.2))} y={985} look={MAX} mood={t >= S(5) ? "shocked" : t >= S(3) ? "nervous" : "angry"} t={t} p={t < S(3) ? pose("point", { turn: -0.5 }) : pose("holdUp", { turn: -0.5, aR: 70 })} flip lookX={0.7} {...say(t, "MAX")} seed={5} hold={t < S(3) ? undefined : <g transform="rotate(-10) scale(1.3)"><PhoneUp /></g>} />
          <Person x={890} y={985} look={YOU} mood={t >= S(5) ? "happy" : "determined"} t={t} p={pose("holdUp", { turn: 0.5, aR: 70 })} lookX={0.7} {...say(t, "YOU")} seed={1} hold={<RingBox />} />
          <Person x={780} y={985} look={AVA} mood={t >= S(5) ? "happy" : "determined"} t={t} p={pose({ turn: 0.4 })} lookX={0.7} {...say(t, "AVA")} seed={3} />
          <Person x={690} y={985} look={THEO} mood={t >= S(4) ? "angry" : "determined"} t={t} p={t >= S(3) + 1.5 && t < S(5) ? pose("holdUp", { turn: 0.5, aR: 130 }) : pose({ turn: 0.4 })} lookX={0.7} {...say(t, "THEO")} seed={2} hold={t >= S(3) + 1.5 && t < S(5) ? <PhoneUp /> : undefined} />
        </Room>
      </VFrame>
      <Siren t={t} from={-1} />
      <Meter t={t} />
      {t < S(3) && <Live t={t} top={1240} />}
      {t >= F(3, 0.3) && t < S(4) && <Label t={t} at={F(3, 0.3)} y={1240} text="ALL 1,200: GREEN" bg="#7BE07B" />}
      <PhoneCard t={t} at={F(3, 0.6)} until={S(4) + 0.2} title="Cash guy" top={760} h={300} glow="#FF8A8A">
        <Bubble t={t} at={F(3, 0.7)}>say hi to Max 😂</Bubble>
      </PhoneCard>
      {t >= F(5, 0.55) && <BigWord t={t} at={F(5, 0.55)} text="KEEP IT." c="#6BFFA6" top={1260} size={150} />}
    </AbsoluteFill>
  );
};
// 6-7: a man on the stairs; not Max's dad, Ava's
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  const down = Math.min(1, ease(t, S(6), E(6) - 0.2)), fwd = Math.min(1, ease(t, S(7) - 0.3, S(7) + 0.4));
  const step = 1.6 * (1 - down);
  const cam = cuts(t, [[0, C(1300, 500, 2.15), C(1300, 540, 2.25)], [S(7) - 0.1, C(1010, 640, 1.6), C(1010, 635, 1.7)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...grade}>
        <Room t={t}>
          <Person x={1290} y={985} look={MAX} mood="smug" t={t} p={pose({ turn: -0.5 })} flip lookX={0.7} seed={5} />
          <Person x={1300 + step * 50 - 150 * fwd} y={985 - step * 62} look={DAD} mood="angry" t={t} p={t >= S(7) ? pose("point", { turn: -0.5 }) : pose({ turn: -0.5 })} flip lookX={0.7} {...say(t, "DAD")} seed={8} s={1.04} />
          <Person x={890} y={985} look={YOU} mood="shocked" t={t} p={pose({ turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
          <Person x={780} y={985} look={AVA} mood={t >= S(7) ? "sad" : "shocked"} t={t} p={pose({ turn: 0.5 })} lookX={0.7} {...say(t, "AVA")} seed={3} />
        </Room>
      </VFrame>
      {t >= F(6, 0.6) && <Label t={t} at={F(6, 0.6)} y={1240} text="AVA'S DAD" bg="#FF8A8A" />}
      {t >= F(7, 0.75) && <BigWord t={t} at={F(7, 0.75)} text="OR DON'T COME HOME" c="#FF6B6B" top={300} size={92} />}
    </AbsoluteFill>
  );
};
// 8: the options
const End: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(960, 650, 1.42), C(960, 640, 1.52)]], t1)} {...grade}>
      <Room t={t}>
        <Person x={1150} y={985} look={DAD} mood="angry" t={t} p={pose("hips", { turn: -0.5 })} flip lookX={0.7} seed={8} s={1.04} />
        <Person x={890} y={985} look={YOU} mood="determined" t={t} p={pose({ turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
        <Person x={780} y={985} look={AVA} mood="sad" t={t} p={pose({ turn: 0.5 })} lookX={0.7} {...say(t, "AVA")} seed={3} />
      </Room>
    </VFrame>
    <Vote t={t} at={S(8) + 0.2} a={["LET HER GO", "fix it tomorrow"]} b={["TELL HER DAD THE TRUTH", "live, 40,000 watching"]} />
    <Follow t={t} at={F(8, 0.75)} text="+ Follow for Part 11" top={1250} />
  </AbsoluteFill>
);

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, recap: Recap, case: Case, twist: Twist, end: End };
export const Short: React.FC = () => (
  <VShell titles={{}} timeline={TL} name="hundred10" shots={shots} colors={{ THEO: "#FFB37A", YOU: "#7FE3DD", AVA: "#C9B0FF", MAX: "#FFE14A", COP: "#8FB7FF", DAD: "#FF8A8A" }} bg="#2E1F4A"
    hud={(t) => <><TopCounter t={t} label="GOAL: $10,000 BY PROM" value={4314} moving={false} /></>} />
);
