// GHOST Part 11 (1080x1920): vote A won (take the deal, date Zoe in secret; 48 to 20, one vote per person). Dramatic
// irony: the viewer knows Dad's deal (debt gone if you dump Zoe); Zoe doesn't, and Dad doesn't know who's under the mask.
// Beat map: the debt drains to $0 in frame 1 while you slow dance with Zoe (0) -> recap (1) -> masquerade, 400 masks (2)
// -> "my dad thinks I came with Dev" (3) -> she has no idea (4) -> the chaperone walks in: her dad (5) -> "who's behind
// that mask?", the debt climbs back (6) -> Jace: "I know who it is" (7) -> A/B vote, both lead on (A: unmask in front of
// him, the debt is back and Zoe learns the deal; B: run with Zoe, Dad and Jace chase).
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/ghost11/timeline.json";
import lips from "../../public/ghost11/lips.json";
import timelineYT from "../../public/ghost11yt/timeline.json";
import lipsYT from "../../public/ghost11yt/lips.json";
import { ease } from "../ll/kit";
import { Person, pose, walk, extra, font, Layer, Grad, Dust, Bloom } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell, LongCtx } from "../v2/vertical";
import { TopCounter, BigWord, HookCard, Follow, Label, Vote } from "../v2/shortkit";
import { T } from "../tw/sets";
import { ME, ZOE, JACE } from "../gh/Short";
import { DAD } from "../g10/Short";

// a masquerade eye mask in head space, with holes so the eyes still act (dy lifts it onto the forehead)
export const EyeMask: React.FC<{ c: string; dy?: number }> = ({ c, dy = 0 }) => (
  <g transform={`translate(0 ${dy})`}>
    <path fillRule="evenodd" fill={c} stroke="#0B0E1A" strokeWidth={4}
      d="M -78 -20 Q -40 -44 0 -24 Q 40 -44 78 -20 Q 74 18 40 20 Q 14 20 0 6 Q -14 20 -40 20 Q -74 18 -78 -20 Z M -31 -27 a 19 22 0 1 0 0.1 0 Z M 31 -27 a 19 22 0 1 0 0.1 0 Z" />
    <path d="M 70 -22 Q 96 -70 84 -100 M 74 -20 Q 112 -56 110 -86" stroke={c} strokeWidth={7} fill="none" strokeLinecap="round" />
  </g>
);
const MASKS = ["#7C5CD6", "#2FA39B", "#E9C46A", "#D8607A", "#3F7FB8", "#C8343F"];

// the gym on prom night: purple walls, a MASQUERADE banner, string lights, a spinning disco ball, an EXIT door, and
// masked couples swaying in the back plane
export const Prom: React.FC<{ t: number; children?: React.ReactNode }> = ({ t, children }) => (
  <>
    <Layer d={0.6} blur={1.6}>
      <Grad id="gymW" x={-200} y={0} w={2320} h={1000} from="#2A1846" to="#4A2A6E" />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-200 + i * 280} y={0} width={14} height={1000} fill="#1E1034" opacity={0.6} />)}
      <path d="M -200 120 Q 280 220 760 120 Q 1240 220 1720 120 Q 2000 180 2120 140" stroke="#1B1E2B" strokeWidth={3} fill="none" />
      {Array.from({ length: 30 }, (_, i) => { const x = -180 + i * 77, y = 120 + 60 * Math.abs(Math.sin(((x + 200) / 960) * Math.PI)) * 0.9; return <circle key={i} cx={x} cy={y + 10} r={9} fill={MASKS[i % 6]} opacity={0.55 + 0.45 * Math.abs(Math.sin(t * 3 + i))} />; })}
      <g transform="translate(1010 300)">
        <rect x={-520} y={-70} width={1040} height={140} rx={18} fill="#1B1032" stroke="#F7A8C8" strokeWidth={6} />
        <T x={0} y={22} s={78} w={1000} c="#F7A8C8" ls={6}>PROM · MASQUERADE</T>
      </g>
      <g transform="translate(1640 0)">
        <rect x={-130} y={430} width={260} height={480} rx={6} fill="#1B1E2B" />
        <rect x={-112} y={448} width={108} height={462} fill="#3A2A55" /><rect x={4} y={448} width={108} height={462} fill="#3A2A55" />
        <rect x={-90} y={370} width={180} height={50} rx={6} fill="#3BA55C" /><T x={0} y={407} s={36} w={300} c="#FFFFFF" ls={4}>EXIT</T>
      </g>
      {[300, 1010, 1640].map((x, i) => <Bloom key={x} x={x + 140 * Math.sin(t * 0.9 + i * 2)} y={560} r={260} color={MASKS[(i * 2) % 6]} o={0.35} />)}
    </Layer>
    <Layer d={0.85} blur={0.9}>
      {[260, 520, 1300, 1560, 1840].map((x, i) => {
        const sw = Math.sin(t * 1.6 + i) * 8;
        return <g key={x}>
          <Person x={x - 70 + sw} y={905} s={0.78} look={extra(i * 2 + 1)} mood="love" t={t} p={pose("hug", { turn: 0.4 })} seed={20 + i} shadow={false} face={<EyeMask c={MASKS[i % 6]} />} />
          <Person x={x + 70 + sw} y={905} s={0.78} look={extra(i * 2 + 6)} mood="happy" t={t} p={pose("hug", { turn: 0.4 })} flip seed={30 + i} shadow={false} face={<EyeMask c={MASKS[(i + 3) % 6]} />} />
        </g>;
      })}
    </Layer>
    <Layer>
      <Grad id="gymF" x={-200} y={930} w={2320} h={170} from="#6E4A2C" to="#4A3020" />
      {Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx={(i * 211 + t * 90 * (i % 2 ? 1 : -1)) % 2300 - 200} cy={990 + (i % 3) * 30} rx={70} ry={14} fill={MASKS[i % 6]} opacity={0.35} />)}
      {children}
    </Layer>
    <Layer d={1.25} blur={4}><Dust t={t} n={14} o={0.35} color="#FFE6F4" /></Layer>
  </>
);
const make = (TL: Timeline, lp: Parameters<typeof lines>[1], yt: boolean, hook: [string, string] = ["SNEAKING MY CRUSH", "PAST HER DAD"], alt = false) => {
const { S, F, say } = lines(TL, lp);
// the debt: drains to $0 over line 0 (the deal), comes back while Dad asks who's behind the mask (line 6)
const debt = (t: number) => t < S(6) ? 300088 * (1 - ease(t, 0.3, F(0, 0.45))) : 300088 * ease(t, S(6) + 0.2, F(6, 0.95));
const moving = (t: number) => (t > 0.3 && t < F(0, 0.45)) || (t > S(6) + 0.2 && t < F(6, 0.95));
const Part: React.FC<{ t: number }> = ({ t }) => React.useContext(LongCtx).on || t > S(1) - 0.1 ? null : (
  <div style={{ position: "absolute", top: 300, left: 50, zIndex: 3, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 11</div>
);
const sway = (t: number) => Math.sin(t * 1.4) * 10;
// the couple, slow dancing mid-floor
const Couple: React.FC<{ t: number; you?: string; zoe?: string; youM?: "love" | "nervous" | "shocked" | "worried"; zoeM?: "love" | "laugh" | "shocked" | "smug" }> = ({ t, you = "hug", zoe = "hug", youM = "love", zoeM = "love" }) => (
  <>
    <Person x={860 + sway(t)} y={985} look={ME} mood={youM} t={t} p={pose(you, { turn: 0.5 })} {...say(t, "YOU")} seed={1} face={<EyeMask c="#1B1E2B" />} />
    <Person x={1060 + sway(t)} y={985} look={ZOE} mood={zoeM} t={t} p={pose(zoe, { turn: 0.5 })} flip {...say(t, "ZOE")} seed={3} face={<EyeMask c="#F27BA8" />} />
  </>
);

// 0-4: the dance floor
const Floor: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [
    [0, C(960, 560, 1.75), C(960, 550, 1.95)],
    [S(1) - 0.1, C(960, 620, 1.42), C(960, 610, 1.5)],
    [S(2) - 0.1, C(960, 640, 1.42), C(960, 640, 1.42)],
    [S(3) - 0.1, C(1060, 500, 2.0), C(1060, 490, 2.15)],
    [S(4) - 0.1, C(860, 520, 2.0), C(860, 510, 2.2)],
  ], t1);
  const zoeM = t >= S(3) && t < S(4) ? "laugh" : "love";
  const youM = t >= S(4) ? "nervous" : "love";
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Prom t={t}><Couple t={t} youM={youM} zoeM={zoeM} /></Prom>
      </VFrame>
      <HookCard t={t} l1={hook[0]} l2={hook[1]} c="#F7A8C8" until={S(1) - 0.1} top={390} />
      <Part t={t} />
      {t >= S(1) - 0.05 && t < S(2) && <BigWord t={t} at={S(1) + 0.2} text={yt ? "SECRET DATE" : "YOU VOTED A"} c="#FFE14A" top={430} ltop={590} size={130} />}
      {t >= S(1) - 0.05 && t < S(2) && <Label t={t} at={F(1, 0.45)} y={1250} text="THE DEAL: DUMP ZOE" bg="#FF8A8A" />}
      {t >= S(2) && t < S(3) && <BigWord t={t} at={S(2) + 0.3} text="400 MASKS" c="#9FD3F0" top={430} ltop={590} size={150} />}
      {t >= S(3) && t < S(4) && <Label t={t} at={F(3, 0.5)} y={1250} text="DAD THINKS: DEV" bg="#8EE59B" />}
      {t >= S(4) && <BigWord t={t} at={S(4) + 0.3} text="SHE HAS NO IDEA" c="#FF6B6B" top={430} ltop={590} size={120} />}
      {t >= S(4) && <Label t={t} at={F(4, 0.55)} y={1250} text="$300,000 DEAL · DUMP HER" bg="#FFE14A" />}
    </AbsoluteFill>
  );
};

// 5-6: the chaperone walks in from the right: her dad. He walks to the couple and points.
const Door: React.FC<ShotProps> = ({ t, t1 }) => {
  const k = ease(t, S(5) + 0.2, S(5) + 1.8), dx = 1540 - 270 * k;
  const cam = cuts(t, [
    [0, C(1140, 560, 1.75), C(1140, 560, 1.85)],
    [S(6) - 0.1, C(1060, 600, 1.6), C(1060, 590, 1.75)],
  ], t1);
  const dp = k < 1 ? pose(walk(t, 0.9), { turn: -0.4 }) : pose(t >= S(6) ? "hips" : "stand", { turn: -0.4, lean: t >= S(6) ? -4 : 0 });
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Prom t={t}>
          <Couple t={t} you={t >= S(6) ? "shrug" : "hug"} zoe={t >= S(6) ? "shrug" : "hug"} youM={t >= S(6) ? "shocked" : "love"} zoeM={t >= S(6) ? "shocked" : "love"} />
          <Person x={dx} y={985} look={DAD} mood={t >= S(6) ? "angry" : "deadpan"} t={t} p={dp} flip {...say(t, "DAD")} seed={12} lookX={t >= S(6) ? 0.6 : 0.3} />
        </Prom>
      </VFrame>
      {t < S(6) && <Label t={t} at={S(5) + 1.0} y={1250} text="CHAPERONE · HER DAD" bg="#FFE14A" />}
      {t >= S(6) && <BigWord t={t} at={F(6, 0.5)} text="WHO IS IT?" c="#FF6B6B" top={430} ltop={590} size={150} />}
      {t >= S(6) && <Label t={t} at={F(6, 0.75)} y={1250} text="IF HE KNOWS: DEBT IS BACK" bg="#FF8A8A" />}
    </AbsoluteFill>
  );
};

// 7: Jace, mask pushed up, at the edge of the floor
const Jace: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(740, 540, 1.9), C(760, 530, 2.1)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Prom t={t}>
          <Person x={680} y={985} look={JACE} mood="smug" t={t} p={pose(t > S(7) + 0.4 ? "point" : "wave", { turn: 0.4 })} {...say(t, "JACE")} seed={7} face={<EyeMask c="#C8343F" dy={-78} />} />
          <Couple t={t} you="shrug" zoe="hug" youM="shocked" zoeM="shocked" />
        </Prom>
      </VFrame>
      <Label t={t} at={S(7) + 0.3} y={1100} text="JACE · LOST $300,000" bg="#FF8A8A" />
      <BigWord t={t} at={F(7, 0.6)} text="HE KNOWS" c="#FF6B6B" top={430} ltop={590} size={160} />
    </AbsoluteFill>
  );
};

// 8: the vote: you between Zoe and her dad
const End: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(960, 620, 1.42), C(960, 610, 1.5)]], t1)}>
      <Prom t={t}>
        <Person x={770} y={985} look={ZOE} mood="worried" t={t} p={pose("hug", { turn: 0.4 })} seed={3} face={<EyeMask c="#F27BA8" />} />
        <Person x={960} y={985} look={ME} mood="nervous" t={t} p={pose("shrug")} seed={1} face={<EyeMask c="#1B1E2B" />} />
        <Person x={1150} y={985} look={DAD} mood="angry" t={t} p={pose("hips", { turn: -0.4 })} flip seed={12} />
      </Prom>
    </VFrame>
    <Vote t={t} at={S(8) + 0.2} a={alt ? ["UNMASK", "in front of her dad"] : ["PULL OFF THE MASK", "right in front of him"]} b={alt ? ["RUN", "grab Zoe, go"] : ["GRAB ZOE", "and run"]} top={360} />
    <Follow t={t} at={F(8, 0.55)} text={yt ? "Subscribe for Part 12" : alt ? "+ Follow · Part 12 tomorrow" : "+ Follow for Part 12"} top={690} />
  </AbsoluteFill>
);

const shots: Record<string, React.FC<ShotProps>> = { hook: Floor, recap: Floor, floor: Floor, door: Door, jace: Jace, end: End };
const Short: React.FC = () => (
  <VShell titles={{ door: "10 PM" }} timeline={TL} name={yt ? "ghost11yt" : "ghost11"} shots={shots} colors={{ ZOE: "#F7A8C8", YOU: "#7FE3DD", DAD: "#FFE14A", JACE: "#FF8A8A" }} bg="#2A1846"
    hud={(t) => { const v = Math.round(debt(t)); return <TopCounter t={t} label="GHOST · DEBT" value={v} unit={v ? "-$" : "$"} moving={moving(t)} c={v ? "#FF6B6B" : "#6BFFA6"} />; }} />
);
return Short;
};
export const Short = make(timeline as Timeline, lips, false);
export const ShortTrial = make(timeline as Timeline, lips, false, ["$300,000 IF I", "DUMP MY CRUSH"]);
export const ShortFollow = make(timeline as Timeline, lips, false, ["HER DAD IS", "THE CHAPERONE"], true);
export const DURATION = (timeline as Timeline).duration;
export const ShortYT = make(timelineYT as Timeline, lipsYT, true);
export const DURATION_YT = (timelineYT as Timeline).duration;
