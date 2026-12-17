// The $100 series, Part 9 (the vote on Part 8: A, crash Max's party and get our money back; 3 likes + 1 typed vs 2).
// One setting (Max's basement, Part 2's party) and one number racing the whole middle (Part 8's lesson: 7 and 8 split
// into 4-5 places and held 35% watch; Part 6 held 59% with one place and one climbing count). Frame 1: Ava points at
// the cash guy counting OUR money behind Max's couch. He leaves the bag; Theo: 60 seconds; a giant 0:60 runs down while
// you count back exactly $3,600 ($714 -> $4,314). Twist: Max on the stairs, Jake filming: "Smile, Burger Boy. You're
// live." 40,000 watching, cops already called. Ends A run with the $3,600 / B stay and show the cops the fake rings.
// Bible: youtube/crush-series.md
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/hundred9/timeline.json";
import lips from "../../public/hundred9/lips.json";
import { ease } from "../ll/kit";
import { keys, Person, pose, YOU, THEO, AVA, font } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell, Wide } from "../v2/vertical";
import { PlusMoney, TopCounter, BigWord, Vote, Follow, Label } from "../v2/shortkit";
import { Couch, PhoneUp } from "../tw/sets";
import { Basement, JAKE, grade } from "../h2/Short";
import { MAX } from "../h1/Short";
import { GUY } from "../h8/Short";

const TL = timeline as Timeline;
const { S, E, F, say } = lines(TL, lips);
export const DURATION = TL.duration;
// the four counted steps land on the narrator's "1,000 / 2,000 / 3,000 / 3,600"
const STEPS = () => [F(3, 0.34), F(3, 0.51), F(3, 0.66), F(3, 0.81)];
const taken = (t: number) => STEPS().filter((s) => t >= s).length;
const money = (t: number) => 714 + [0, 1000, 2000, 3000, 3600][taken(t)];
const GO = () => F(2, 0.75);
const secs = (t: number) => Math.max(0, Math.ceil(keys(t, [[GO(), 60], [S(5), 14]])));
const live = (t: number) => Math.round(keys(t, [[S(5), 6200], [S(6), 12400], [E(6), 40000]]));

const Part: React.FC = () => React.useContext(Wide) ? null : ( // the long 16:9 cut has its own chapter cards
  <div style={{ position: "absolute", top: 300, left: 36, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 9</div>
);
// the giant countdown: the one number that runs through the middle of the part
const Countdown: React.FC<{ t: number }> = ({ t }) => {
  if (t < GO() || t > S(5) + 0.3) return null;
  const n = secs(t), frozen = t >= S(5);
  return <div style={{ position: "absolute", top: 250, left: 0, right: 0, textAlign: "center", fontFamily: font, fontWeight: 900, fontSize: 170, color: frozen || n <= 20 ? "#FF6B6B" : "#FFFFFF", WebkitTextStroke: "12px #0B0E1A", paintOrder: "stroke", fontVariantNumeric: "tabular-nums", transform: `scale(${1 + 0.06 * Math.max(0, 1 - ((t - GO()) % 1) * 4)})` }}>0:{String(n).padStart(2, "0")}</div>;
};
const Live: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: "absolute", top: 1180, left: 0, right: 0, textAlign: "center" }}>
    <span style={{ padding: "10px 28px", borderRadius: 18, background: "rgba(11,14,26,0.9)", border: "5px solid #FF3B3B", fontFamily: font, fontWeight: 900, fontSize: 62, color: "#FFFFFF", fontVariantNumeric: "tabular-nums" }}>
      <span style={{ color: "#FF3B3B", opacity: Math.sin(t * 6) > -0.3 ? 1 : 0.3 }}>● LIVE</span> {live(t).toLocaleString("en-US")}
    </span>
  </div>
);
// red/blue police light washing over the room once the cops are called
export const Siren: React.FC<{ t: number; from: number }> = ({ t, from }) => t < from ? null : (
  <AbsoluteFill style={{ background: Math.sin(t * 9) > 0 ? "#FF2A2A" : "#2A5BFF", opacity: 0.16 * Math.min(1, (t - from) / 0.4), mixBlendMode: "screen" }} />
);
export const Brick: React.FC = () => (
  <g><rect x={-40} y={-19} width={80} height={38} rx={5} fill="#5BBF73" stroke="#1E5A2E" strokeWidth={4} /><rect x={-9} y={-19} width={18} height={38} fill="#E9E4D8" /></g>
);
// the cash guy's duffel on the couch seat: bricks on top, fewer as you take yours
const Duffel: React.FC<{ t: number }> = ({ t }) => (
  <g transform="translate(1080 872) scale(0.8)">
    <rect x={-120} y={-50} width={240} height={100} rx={40} fill="#1E2233" stroke="#0B0E1A" strokeWidth={5} />
    <path d="M -60 -50 Q 0 -100 60 -50" fill="none" stroke="#0B0E1A" strokeWidth={9} />
    {Array.from({ length: 8 - taken(t) }, (_, i) => <g key={i} transform={`translate(${-75 + (i % 4) * 50} ${-58 - Math.floor(i / 4) * 30}) scale(0.62)`}><Brick /></g>)}
    <circle cx={0} cy={-60} r={130} fill="#6BFFA6" opacity={0.1 + 0.04 * Math.sin(t * 4)} />
  </g>
);
// stairs up to the house, right of the couch
const Stairs: React.FC = () => (
  <g>{Array.from({ length: 7 }, (_, i) => <rect key={i} x={1260 + i * 50} y={985 - (i + 1) * 62} width={420 - i * 50} height={62} fill={i % 2 ? "#3A2A55" : "#45336A"} stroke="#21183A" strokeWidth={3} />)}
    <rect x={1240} y={520} width={10} height={465} fill="#21183A" /><path d="M 1245 600 L 1600 300" stroke="#21183A" strokeWidth={10} /></g>
);
export const Room: React.FC<{ t: number; children: React.ReactNode; guy?: React.ReactNode; cheer?: boolean }> = ({ t, children, guy, cheer }) => (
  <Basement t={t} cheer={cheer} sign={false}>
    <Stairs />
    {guy}
    <g transform="translate(1080 985) scale(0.45) translate(-1080 -985)"><Couch x={1080} y={985} /></g>
    <Duffel t={t} />
    {children}
  </Basement>
);

// 0: frame 1 = Ava points; the cash guy behind Max's couch, flicking through a brick of OUR cash
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const enter = Math.min(1, ease(t, 0, 0.7));
  const cam = cuts(t, [[0, C(1060, 720, 1.55), C(1060, 715, 1.68)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...grade}>
        <Room t={t} guy={<Person x={1150} y={960} look={GUY} mood="laugh" t={t} p={pose("holdUp", { turn: -0.4, aR: 70 })} flip lookX={0.7} seed={4} hold={<g transform={`rotate(${8 * Math.sin(t * 9)})`}><Brick /></g>} />}>
          <Person x={650 + 90 * enter} y={985} look={YOU} mood="angry" t={t} p={pose({ turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
          <Person x={740 + 100 * enter} y={985} look={AVA} mood="angry" t={t} p={t > 0.3 ? pose("point", { turn: 0.5 }) : pose({ turn: 0.5 })} lookX={0.7} {...say(t, "AVA")} seed={3} />
        </Room>
      </VFrame>
      <Part />
      {t < 1.2 && <Label t={t} at={0} y={1240} text="MAX'S PARTY" bg="#FF8AB0" />}
      {t >= 1.2 && <Label t={t} at={1.2} y={1240} text="OUR $3,600" bg="#6BFFA6" />}
    </AbsoluteFill>
  );
};
// 1: he drops the bag on the couch and heads up the stairs
const Recap: React.FC<ShotProps> = ({ t, t1 }) => {
  const go = Math.min(1, ease(t, F(1, 0.55), F(1, 1) + 0.3));
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(960, 700, 1.45), C(960, 690, 1.52)]], t1)} {...grade}>
        <Room t={t} guy={<Person x={1150 + 300 * go} y={960} look={GUY} mood="smug" t={t} p={go > 0 ? pose({ turn: 0.5 }) : pose("phone", { turn: -0.4 })} flip={go <= 0} lookX={0.7} seed={4} hold={go > 0 ? undefined : <PhoneUp />} />}>
          <Person x={780} y={985} look={YOU} mood="determined" t={t} p={pose({ turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
          <Person x={885} y={985} look={AVA} mood="determined" t={t} p={pose({ turn: 0.5 })} lookX={0.7} {...say(t, "AVA")} seed={3} />
        </Room>
      </VFrame>
      {t >= F(1, 0.3) && t < F(1, 0.6) && <Label t={t} at={F(1, 0.3)} y={1240} text="HE WORKS FOR MAX" bg="#FF8A8A" />}
      {t >= F(1, 0.65) && <Label t={t} at={F(1, 0.65)} y={1240} text="...AND LEFT THE BAG" bg="#FFE14A" />}
    </AbsoluteFill>
  );
};
// 2-4: Theo at the stairs, 60 seconds; you count back exactly $3,600 into Ava's bag; she zips it
const Grab: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1240, 640, 2.2), C(1240, 635, 2.35)], [S(3) - 0.1, C(940, 630, 2.0), C(940, 625, 2.12)], [S(4) - 0.1, C(960, 700, 1.5), C(960, 695, 1.58)]], t1);
  const fly = STEPS().map((s) => Math.min(1, ease(t, s - 0.25, s)));
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...grade}>
        <Room t={t}>
          <Person x={1220} y={985} look={THEO} mood={t >= S(3) ? "nervous" : "shocked"} t={t} p={t < S(3) ? pose("point", { turn: -0.3, aR: 150 }) : pose({ turn: 0.6 })} flip={t < S(3)} lookX={0.7} {...say(t, "THEO")} seed={2} />
          <Person x={790} y={985} look={AVA} mood={t >= S(4) ? "determined" : "nervous"} t={t} p={pose("holdUp", { turn: 0.5, aR: 60 })} lookX={0.7} {...say(t, "AVA")} seed={3} hold={<g transform="translate(0 6)"><rect x={-46} y={-28} width={92} height={56} rx={14} fill="#1E2233" stroke="#0B0E1A" strokeWidth={3} /><path d="M -22 -28 Q 0 -52 22 -28" fill="none" stroke="#0B0E1A" strokeWidth={6} /></g>} />
          <Person x={900} y={985} look={YOU} mood={t >= S(3) ? "determined" : "shocked"} t={t} p={pose("reach", { turn: 0.5, aR: 40 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
          {fly.map((k, i) => k > 0 && k < 1 && <g key={i} transform={`translate(${1080 - 280 * k} ${830 - 120 * Math.sin(k * Math.PI)})`}><Brick /></g>)}
        </Room>
      </VFrame>
      <Countdown t={t} />
      {STEPS().map((s, i) => <PlusMoney key={i} t={t} at={s} text={["+$1,000", "+$2,000", "+$3,000", "+$3,600"][i]} x={540} y={1250} />)}
      {t >= S(4) && <BigWord t={t} at={S(4)} text="NOT A DOLLAR MORE" c="#6BFFA6" top={1260} size={96} />}
    </AbsoluteFill>
  );
};
// 5-6: Max on the stairs, Jake filming; the live count races, the cops are called
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1170, 600, 2.2), C(1170, 595, 2.32)], [S(6) - 0.1, C(960, 650, 1.42), C(960, 645, 1.5)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...grade}>
        <Room t={t}>
          <Person x={1390} y={985} look={JAKE} mood="laugh" t={t} p={pose("holdUp", { turn: -0.5, aR: 125 })} flip seed={21} s={0.95} hold={<g transform="translate(0 -8) rotate(18)"><PhoneUp /></g>} />
          <Person x={1250 - 50 * Math.min(1, ease(t, S(6) - 0.4, S(6)))} y={985} look={MAX} mood="laugh" t={t} p={pose("holdUp", { turn: -0.5, aR: 70 })} flip lookX={0.7} {...say(t, "MAX")} seed={5} hold={<g transform="rotate(-10) scale(1.3)"><PhoneUp /></g>} />
          <Person x={680} y={985} look={THEO} mood="shocked" t={t} p={pose({ turn: 0.4 })} lookX={0.7} {...say(t, "THEO")} seed={2} />
          <Person x={790} y={985} look={AVA} mood="shocked" t={t} p={pose("holdUp", { turn: 0.5, aR: 60 })} lookX={0.7} {...say(t, "AVA")} seed={3} />
          <Person x={900} y={985} look={YOU} mood="shocked" t={t} p={pose({ turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
        </Room>
      </VFrame>
      <Siren t={t} from={F(6, 0.7)} />
      <Countdown t={t} />
      <Live t={t} />
      {t >= F(6, 0.72) && <BigWord t={t} at={F(6, 0.72)} text="COPS CALLED" c="#FF6B6B" top={1330} size={120} />}
    </AbsoluteFill>
  );
};
// 7: the options, sirens still washing the room
const End: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(960, 650, 1.42), C(960, 640, 1.52)]], t1)} {...grade}>
      <Room t={t}>
        <Person x={1200} y={985} look={MAX} mood="smug" t={t} p={pose("hips", { turn: -0.5 })} flip lookX={0.7} seed={5} />
        <Person x={680} y={985} look={THEO} mood="worried" t={t} p={pose({ turn: 0.4 })} lookX={0.7} {...say(t, "THEO")} seed={2} />
        <Person x={790} y={985} look={AVA} mood="worried" t={t} p={pose("holdUp", { turn: 0.5, aR: 60 })} lookX={0.7} {...say(t, "AVA")} seed={3} />
        <Person x={900} y={985} look={YOU} mood="determined" t={t} p={pose({ turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
      </Room>
    </VFrame>
    <Siren t={t} from={-1} />
    <Vote t={t} at={S(7) + 0.2} a={["RUN WITH THE $3,600", "before the cops get here"]} b={["SHOW THE COPS", "the 1,200 fake rings"]} />
    <Follow t={t} at={F(7, 0.75)} text="+ Follow for Part 10" top={1250} />
  </AbsoluteFill>
);

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, recap: Recap, grab: Grab, twist: Twist, end: End };
export const Short: React.FC = () => (
  <VShell titles={{ grab: "60 SECONDS" }} timeline={TL} name="hundred9" shots={shots} colors={{ THEO: "#FFB37A", YOU: "#7FE3DD", AVA: "#C9B0FF", MAX: "#FFE14A" }} bg="#2E1F4A"
    hud={(t) => <TopCounter t={t} label="GOAL: $10,000 BY PROM" value={money(t)} moving={STEPS().some((s) => t >= s - 0.1 && t < s + 0.3)} />} />
);
