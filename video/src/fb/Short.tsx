// lockedin series Part 1 #3 (100K deadline), GHOST Part 1 engine + the 2026-12-18 lesson: the first 15 s stay on you,
// Chloe, the deal and the secret (you've liked her since 7th grade); Tyler is on screen only from line 6.
// Money climbs on screen (her $500 a week, then Tyler's $5,000 bribe); ends on love vs money at prom.
// Camera note: at low zoom the kit clamps x near 960, so people stand near 960 and close-ups use zoom >= 2.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/fake1/timeline.json";
import lips from "../../public/fake1/lips.json";
import { keys, Person, pose, walk, Mood, Look, font, Layer, Grad, Bloom } from "../v2/kit";
import { lines, at, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { TopCounter, BigWord, Label, Follow, PlusMoney } from "../v2/shortkit";
import { Hallway, Cafeteria, LunchTable, Street } from "../tw/sets";

const TL = timeline as Timeline;
const { S, F, say } = lines(TL, lips);
export const DURATION = TL.duration;

const base = { pants: "#2B2F45", shoes: "#F2F4F8", iris: "#6B4A2E" };
const ME: Look = { ...base, skin: "#EFC2A0", hair: "#3A2418", hairStyle: "messy", top: "#3B6EA8", outfit: "hoodie", under: "#F2F4F8" };
const CHLOE: Look = { ...base, skin: "#F6D2B8", hair: "#1E1410", hairStyle: "long", top: "#E0485A", outfit: "blouse", under: "#FFFFFF", lashes: true, iris: "#4E8A5E", pants: "#2E3550" };
const CHLOE_PROM: Look = { ...CHLOE, top: "#C2185B", pants: "#C2185B", shoes: "#C2185B" };
const ME_PROM: Look = { ...ME, top: "#1B1E2B", outfit: "suit", under: "#FFFFFF", pants: "#1B1E2B", shoes: "#1B1E2B" };
const TYLER: Look = { ...base, skin: "#E9BE98", hair: "#D9B45A", hairStyle: "buzz", top: "#2E7D5B", outfit: "jacket", under: "#FFFFFF", pants: "#C9B48A", shoes: "#6B4A2E" };

// what you've been paid: her $500 a week (3 weeks), Tyler's $5,000, her last $500
const paid = () => [[0, 0], [F(2, 0.3), 0], [F(2, 0.7), 500], [S(7), 500], [F(7, 0.3), 1500], [F(9, 0.5), 1500], [F(9, 0.9), 6500], [F(14, 0.2), 6500], [F(14, 0.5), 7000]] as [number, number][];

const Cash: React.FC<{ n?: number; s?: number }> = ({ n = 3, s = 1 }) => (
  <g transform={`scale(${s}) rotate(-14)`}>
    {Array.from({ length: n }, (_, i) => <g key={i} transform={`rotate(${(i - (n - 1) / 2) * 12})`}><rect x={-12} y={-84} width={60} height={92} rx={5} fill="#7FCB7A" stroke="#1F5A2A" strokeWidth={4} /><circle cx={18} cy={-38} r={13} fill="none" stroke="#1F5A2A" strokeWidth={3} /><text x={18} y={-32} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={18} fill="#1F5A2A">$</text></g>)}
  </g>
);
const Week: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: "absolute", top: 300, left: 0, right: 0, textAlign: "center" }}>
    <span style={{ display: "inline-block", padding: "8px 30px", borderRadius: 40, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 48, color: "#0B0E1A" }}>{text}</span>
  </div>
);
const Part: React.FC = () => (
  <div style={{ position: "absolute", top: 34, left: 30, padding: "6px 22px", borderRadius: 16, background: "#FF4D6D", border: "5px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 38, color: "#FFFFFF" }}>PART 1</div>
);
// floating hearts over you: the secret
const Hearts: React.FC<{ t: number; x: number; y: number }> = ({ t, x, y }) => (
  <g>{[0, 1, 2].map((i) => { const k = ((t * 0.8 + i / 3) % 1); return <text key={i} x={x + (i - 1) * 60 + Math.sin(t * 3 + i) * 14} y={y - k * 160} textAnchor="middle" fontSize={56} opacity={1 - k} fill="#FF4D6D">♥</text>; })}</g>
);
// the prom: a dark gym, string lights, a mirror ball and a banner
export const Prom: React.FC<{ t: number; children: React.ReactNode; banner?: boolean }> = ({ t, children, banner = true }) => (
  <>
    <Layer d={0.6} blur={1.6}>
      <Grad id="promW" x={-200} y={0} w={2320} h={800} from="#1A1240" to="#3A1F6A" />
      {Array.from({ length: 24 }, (_, i) => { const x = -150 + i * 95, y = 330 + 40 * Math.sin(i * 0.9); return <g key={i}><circle cx={x} cy={y} r={9} fill={["#FFD24A", "#FF7AB6", "#7FD8FF"][i % 3]} opacity={0.6 + 0.4 * Math.sin(t * 5 + i)} /><Bloom x={x} y={y} r={60} color="#FFE6A8" o={0.25} /></g>; })}
      {banner && <><rect x={680} y={170} width={560} height={100} rx={14} fill="#FF4D9A" stroke="#0B0E1A" strokeWidth={6} />
      <text x={960} y={242} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={66} fill="#FFFFFF">PROM NIGHT</text></>}
      <circle cx={1250} cy={120} r={50} fill="#C9D2E8" stroke="#0B0E1A" strokeWidth={4} />
      {Array.from({ length: 6 }, (_, i) => <line key={i} x1={1250 + 50 * Math.cos(t + i)} y1={78} x2={1250 + 50 * Math.cos(t + i)} y2={162} stroke="#8A93AA" strokeWidth={3} />)}
      <Bloom x={1250} y={120} r={420} color="#B48CFF" o={0.3 + 0.08 * Math.sin(t * 4)} />
    </Layer>
    <Layer>
      <Grad id="promF" x={-200} y={780} w={2320} h={320} from="#3A2A5A" to="#1E1630" />
      {Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={(i * 340 + t * 120) % 2300 - 200} cy={900} rx={120} ry={22} fill={["#FF7AB6", "#7FD8FF", "#FFD24A"][i % 3]} opacity={0.16} />)}
      {children}
    </Layer>
  </>
);

// 0-3: the hallway. Her offer; your secret; the deal; why.
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(960, 600, 1.45), C(960, 590, 1.55)], [F(0, 0.45), C(820, 560, 2.3), C(820, 550, 2.5)], [S(1) - 0.1, C(1120, 540, 2.6), C(1120, 530, 2.8)], [S(2) - 0.1, C(960, 600, 1.5), C(960, 590, 1.6)], [S(3) - 0.1, C(820, 560, 2.3), C(820, 550, 2.5)]], t1);
  const handed = t >= F(2, 0.45);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)">
        <Hallway t={t}>
          <Person x={800} y={985} look={CHLOE} mood={at<Mood>(t, [[0, "smug"], [S(3), "deadpan"]])} t={t} p={pose(handed ? (t >= S(3) ? "pointL" : "hips") : "reach", { turn: 0.5 })} lookX={0.7} {...say(t, "CHLOE")} hold={!handed ? <Cash /> : undefined} seed={4} />
          <Person x={1120} y={985} look={ME} mood={at<Mood>(t, [[0, "shocked"], [S(1), "love"], [S(2), "smug"], [S(3), "nervous"]])} t={t} p={pose(handed ? "holdUp" : "stand", { turn: -0.5 })} flip lookX={0.7} {...say(t, "YOU")} hold={handed ? <Cash /> : undefined} seed={1} />
          {t >= S(1) && t < S(2) && <Hearts t={t} x={1120} y={470} />}
        </Hallway>
      </VFrame>
      <Label t={t} at={F(0, 0.2)} until={S(1) - 0.1} y={1330} text="CHLOE: MY CRUSH" bg="#FFB3D1" />
      <Label t={t} at={F(1, 0.3)} until={S(2) - 0.1} y={1330} text="SINCE 7TH GRADE ♥" bg="#FFB3D1" />
      <PlusMoney t={t} at={F(2, 0.5)} text="+$500" y={1180} />
      <Label t={t} at={F(3, 0.4)} until={S(4) - 0.1} y={1330} text="THE PLAN: MAKE HER EX JEALOUS" bg="#FFFFFF" />
    </AbsoluteFill>
  );
};

// 4-6: week 1, hand in hand down the hallway; Tyler sees it.
const Week1: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(960, 600, 1.45), C(960, 590, 1.55)], [S(5) - 0.1, C(900, 560, 2.3), C(900, 550, 2.5)], [S(6) - 0.1, C(1180, 560, 2.3), C(1180, 550, 2.5)]], t1);
  const w = t < S(5) ? walk(t) : {};
  const dx = keys(t, [[S(4), -90], [S(5), 0]]);
  const tyX = keys(t, [[S(6) - 0.6, 1500], [S(6) + 0.2, 1200]]);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.05)">
        <Hallway t={t}>
          <Person x={850 + dx} y={985} look={CHLOE} mood={at<Mood>(t, [[0, "happy"], [S(5), "smug"]])} t={t} p={pose("pointL", { aR: 20, eR: 0, turn: 0.5 }, w)} lookX={0.7} {...say(t, "CHLOE")} seed={4} />
          <Person x={1010 + dx} y={985} look={ME} mood="love" t={t} p={pose({ aL: 20, eL: 0, turn: 0.5 }, w)} lookX={0.7} seed={1} sweat />
          {t >= S(6) - 0.6 && <Person x={tyX} y={985} look={TYLER} mood="angry" t={t} p={pose("point", { turn: -0.5 })} flip lookX={0.7} {...say(t, "TYLER")} seed={3} />}
        </Hallway>
      </VFrame>
      <Week text="WEEK 1" />
      <Label t={t} at={F(6, 0.2)} y={1330} text="TYLER: HER EX" bg="#FFFFFF" />
    </AbsoluteFill>
  );
};

// 7-8: week 3, lunch; she laughs even when he isn't looking.
const Week3: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(960, 600, 1.45), C(960, 590, 1.55)], [F(7, 0.55), C(1120, 560, 2.4), C(1120, 550, 2.6)], [S(8) - 0.1, C(820, 560, 2.5), C(820, 550, 2.7)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)">
        <Cafeteria t={t}>
          <LunchTable x={960} y={650} />
          <Person x={800} y={985} look={CHLOE} mood={at<Mood>(t, [[0, "laugh"], [S(8), "love"]])} t={t} p={pose(t < S(8) ? "cheer" : "holdBoth", { turn: 0.5 })} lookX={0.7} {...say(t, "CHLOE")} seed={4} />
          <Person x={1120} y={985} look={ME} mood={at<Mood>(t, [[0, "laugh"], [S(8), "shocked"]])} t={t} p={pose(t < S(8) ? "wave" : "stand", { turn: -0.5 })} flip lookX={0.7} seed={1} />
        </Cafeteria>
      </VFrame>
      <Week text="WEEK 3" />
      <Label t={t} at={F(7, 0.55)} until={S(8) - 0.1} y={1330} text="TYLER ISN'T EVEN HERE" bg="#FFE14A" />
    </AbsoluteFill>
  );
};

// 9-11: the parking lot at night; Tyler's bribe.
const Bribe: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(960, 600, 1.45), C(960, 590, 1.55)], [F(9, 0.5), C(820, 540, 2.5), C(820, 530, 2.7)], [S(10) - 0.1, C(1120, 560, 2.4), C(1120, 550, 2.6)], [S(11) - 0.1, C(820, 540, 2.6), C(820, 530, 2.8)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.0) brightness(0.9)" tint="#3A4BFF" tintO={0.18}>
        <Street t={t} light="red" dusk>
          <Person x={800} y={985} look={TYLER} mood={at<Mood>(t, [[0, "smug"], [S(11), "laugh"]])} t={t} p={pose(t < S(10) ? "reach" : "hips", { turn: 0.5 })} lookX={0.7} {...say(t, "TYLER")} hold={t < S(10) ? <Cash n={7} s={1.3} /> : undefined} seed={3} />
          <Person x={1120} y={985} look={ME} mood={at<Mood>(t, [[0, "shocked"], [S(10), "worried"], [S(11), "sad"]])} t={t} p={pose(t >= S(10) ? "holdUp" : "stand", { turn: -0.5 })} flip lookX={0.7} {...say(t, "YOU")} hold={t >= S(10) ? <Cash n={7} s={1.3} /> : undefined} seed={1} />
        </Street>
      </VFrame>
      <PlusMoney t={t} at={F(9, 0.6)} text="+$5,000" y={1180} />
      {t < S(10) && <Label t={t} at={F(9, 0.35)} y={420} text="DUMP HER AT PROM" bg="#FF4D6D" />}
    </AbsoluteFill>
  );
};

// 12-15: prom. She ends the deal; $500 in one hand, $5,000 in the other.
const PromScene: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(960, 600, 1.45), C(960, 590, 1.55)], [S(13) - 0.1, C(820, 540, 2.6), C(820, 530, 2.8)], [S(14) - 0.1, C(960, 600, 1.6), C(960, 590, 1.7)], [S(15) - 0.1, C(1120, 540, 2.6), C(1120, 530, 2.8)], [F(15, 0.5), C(1120, 560, 3.4), C(1120, 555, 3.6)]], t1);
  const given = t >= F(14, 0.3);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.15)">
        <Prom t={t}>
          <Person x={800} y={985} look={CHLOE_PROM} mood={at<Mood>(t, [[0, "nervous"], [S(13), "sad"], [S(14), "cry"]])} t={t} p={pose(given ? "slump" : t >= S(14) ? "reach" : "holdBoth", { turn: 0.5 })} lookX={0.7} {...say(t, "CHLOE")} tear={t >= S(13)} hold={t >= S(14) && !given ? <Cash /> : undefined} seed={4} />
          <Person x={1120} y={985} look={ME_PROM} mood={at<Mood>(t, [[0, "love"], [S(13), "shocked"], [S(14), "sad"], [S(15), "determined"]])} t={t} p={pose(given ? "holdBoth" : "stand", { turn: -0.5 }, given ? { aL: 40, eL: -10, aR: 40, eR: -10 } : {})} flip lookX={0.7} holdL={given ? <Cash /> : undefined} hold={given ? <Cash n={7} s={1.2} /> : undefined} seed={1} />
        </Prom>
      </VFrame>
      {given && t < S(15) && <>
        <Label t={t} at={F(14, 0.35)} y={1250} text="HER $500" bg="#FFB3D1" />
        <Label t={t} at={F(14, 0.6)} y={1330} text="TYLER'S $5,000" bg="#7FCB7A" />
      </>}
      {t >= S(15) && <BigWord t={t} at={S(15) + 0.1} text="TRUTH OR MONEY?" c="#FFE14A" top={400} size={100} />}
      <Follow t={t} at={F(15, 0.55)} text="+ Follow for Part 2" top={580} />
    </AbsoluteFill>
  );
};

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, week1: Week1, week3: Week3, bribe: Bribe, prom: PromScene };
export const Short: React.FC = () => (
  <VShell titles={{ week1: "SCHOOL", week3: "LUNCH", bribe: "THAT NIGHT", prom: "PROM" }} timeline={TL} name="fake1" shots={shots} colors={{ YOU: "#8FB8FF", TYLER: "#7FCB7A", CHLOE: "#FFB3D1" }} bg="#2A1040"
    hud={(t) => {
      const v = keys(t, paid());
      return <>
        <TopCounter t={t} label="MY FAKE-BOYFRIEND PAY" value={v} moving={Math.abs(keys(t + 0.05, paid()) - v) > 1} c="#7FCB7A" />
        <Part />
      </>;
    }} />
);
