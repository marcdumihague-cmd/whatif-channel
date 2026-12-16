// GHOST Part 10 (1080x1920): vote B won (call Zoe's lawyer dad; 35 to 1, one vote per person). Dramatic irony: the
// viewer hears Dad's price (break up with Zoe) while Zoe, outside the door, plans prom with GHOST. Beat map: the debt
// drains to $0 in frame 1 (0) -> recap (1) -> "a minor's loan? gone", VOID stamp (2-3) -> "I owe Jace nothing?!" $0 (4)
// -> "My price? Break up with Zoe. Tonight." (5) -> Zoe outside with a PROM? sign (6) -> she bursts in (7) -> A/B vote,
// both lead on (A: secret dating under a lawyer dad; B: 30 days to find $300,000).
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/ghost10/timeline.json";
import lips from "../../public/ghost10/lips.json";
import timelineYT from "../../public/ghost10yt/timeline.json";
import lipsYT from "../../public/ghost10yt/lips.json";
import { ease } from "../ll/kit";
import { Person, pose, font, HOST, Look, Layer, Grad, Dust, Bloom } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell, LongCtx } from "../v2/vertical";
import { TopCounter, BigWord, HookCard, Follow, Label, Vote } from "../v2/shortkit";
import { T } from "../tw/sets";
import { LawOffice } from "../me/sets";
import { ME, ZOE, Mask } from "../gh/Short";

export const DAD: Look = { ...HOST, skin: "#F2C4A4", hair: "#B8A06A", glasses: true, iris: "#4F86C6" };

// Dad's big desk (subject plane): drawn after Dad so it hides his legs
const BigDesk: React.FC<{ x: number }> = ({ x }) => (
  <g>
    <rect x={x - 300} y={760} width={600} height={34} rx={8} fill="#5A3A22" stroke="#2A1A0E" strokeWidth={6} />
    <rect x={x - 280} y={794} width={560} height={200} fill="#6E4A2C" stroke="#2A1A0E" strokeWidth={6} />
    <rect x={x - 230} y={830} width={460} height={120} rx={6} fill="#7E5634" opacity={0.6} />
    <rect x={x + 150} y={700} width={90} height={60} rx={6} fill="#2A2D3C" /><rect x={x + 190} y={690} width={10} height={14} fill="#2A2D3C" />
    <rect x={x - 240} y={740} width={120} height={20} rx={3} fill="#FBFAF5" stroke="#B8BCC8" strokeWidth={3} />
  </g>
);
// the corridor outside the office: frosted glass door with the firm's name, a bench, a plant
const Corridor: React.FC<{ t: number; children?: React.ReactNode }> = ({ t, children }) => (
  <>
    <Layer d={0.6} blur={1.8}>
      <Grad id="corW" x={-200} y={0} w={2320} h={1000} from="#C9D2E0" to="#AAB6C8" />
      {[300, 1720].map((x) => <g key={x}><rect x={x - 70} y={40} width={140} height={22} rx={8} fill="#FFFDF2" /><Bloom x={x} y={70} r={260} color="#FFF6D8" o={0.35} /></g>)}
      <g transform="translate(1010 0)">
        <rect x={-230} y={180} width={460} height={620} rx={6} fill="#5A3A22" />
        <rect x={-200} y={210} width={400} height={560} rx={4} fill="#DCE6F2" opacity={0.92} />
        <T x={0} y={330} s={34} w={900} c="#1E2A44" ls={3}>HALE &amp; MORROW LLP</T>
        <T x={0} y={380} s={26} w={800} c="#4A5570">PRIVATE OFFICE</T>
        <rect x={150} y={500} width={30} height={10} rx={4} fill="#C9A24A" />
        {/* two shadows behind the frosted glass: you and Dad */}
        <ellipse cx={-70} cy={520} rx={60} ry={150} fill="#5A6680" opacity={0.35} /><circle cx={-70} cy={360} r={44} fill="#5A6680" opacity={0.35} />
        <ellipse cx={80} cy={530} rx={70} ry={160} fill="#5A6680" opacity={0.35} /><circle cx={80} cy={355} r={48} fill="#5A6680" opacity={0.35} />
      </g>
      <g transform="translate(420 760)"><rect x={-60} y={-120} width={120} height={120} rx={14} fill="#B86A3A" /><ellipse cx={-30} cy={-190} rx={50} ry={90} fill="#3BA55C" /><ellipse cx={40} cy={-200} rx={46} ry={96} fill="#2E8A4A" /></g>
    </Layer>
    <Layer>
      <Grad id="corF" x={-200} y={770} w={2320} h={330} from="#7A8296" to="#545B6E" />
      {children}
    </Layer>
    <Layer d={1.25} blur={4}><Dust t={t} n={12} o={0.3} /></Layer>
  </>
);
// a paper card in screen space with a VOID stamp
const Loan: React.FC<{ t: number; at: number; stamp: number; top?: number }> = ({ t, at, stamp, top = 1080 }) => t < at ? null : (
  <div style={{ position: "absolute", top, left: 140, right: 140, padding: "26px 36px", background: "#FBFAF5", border: "5px solid #0B0E1A", borderRadius: 10, fontFamily: font, transform: `rotate(-2deg) scale(${Math.min(1, ease(t, at, at + 0.3))})`, zIndex: 2 }}>
    <div style={{ fontSize: 34, fontWeight: 900, color: "#6B7390", letterSpacing: 3 }}>LOAN · $300,000</div>
    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 50, fontWeight: 900, color: "#0B0E1A", marginTop: 12 }}><span>Signed by</span><span>GHOST</span></div>
    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 50, fontWeight: 900, color: "#C8343F", marginTop: 12 }}><span>Age</span><span>16</span></div>
    {t >= stamp && <div style={{ position: "absolute", top: 40, left: 120, padding: "4px 30px", border: "10px solid #D93A3A", borderRadius: 14, color: "#D93A3A", fontSize: 130, fontWeight: 900, letterSpacing: 8, transform: `rotate(-14deg) scale(${1 + 1.5 * (1 - ease(t, stamp, stamp + 0.25))})`, opacity: 0.9 }}>VOID</div>}
  </div>
);

const make = (TL: Timeline, lp: Parameters<typeof lines>[1], yt: boolean, hook: [string, string] = ["HER DAD CAN ERASE", "MY $300,000 DEBT"], alt = false) => {
const { S, F, say } = lines(TL, lp);
const Prom: React.FC<{ t: number; at: number; top?: number }> = ({ t, at, top = 430 }) => <BigWord t={t} at={at} text="PROM? ♥ GHOST" c="#F7A8C8" top={top} size={120} />;
// the debt: drains to $0 over line 0 (the promise), snaps back at the recap, drains for real on line 4
const debt = (t: number) => t < S(1) ? 300088 * (1 - ease(t, 0.3, F(0, 0.9))) : t < S(4) ? 300088 : 300088 * (1 - ease(t, S(4) + 0.2, F(4, 0.9)));
const draining = (t: number) => (t > 0.3 && t < F(0, 0.9)) || (t > S(4) + 0.2 && t < F(4, 0.9));
const Part: React.FC<{ t: number }> = ({ t }) => React.useContext(LongCtx).on || t > S(1) - 0.1 ? null : (
  <div style={{ position: "absolute", top: 300, left: 50, zIndex: 3, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 10</div>
);
const zoeIn = (t: number) => 1 - ease(t, S(7) - 0.1, S(7) + 0.7);

// 0-5 and 7: the law office: Dad behind his desk, you (masked) in front of it; Zoe bursts in on line 7
const Office: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [
    [0, C(1010, 560, 1.75), C(1010, 550, 1.9)],
    [S(1) - 0.1, C(1010, 620, 1.45), C(1010, 610, 1.55)],
    [S(2) - 0.1, C(1140, 440, 1.9), C(1140, 430, 2.05)],
    [S(3) - 0.1, C(1010, 640, 1.45), C(1010, 630, 1.5)],
    [S(4) - 0.1, C(860, 540, 1.9), C(860, 530, 2.05)],
    [S(5) - 0.1, C(1150, 500, 2.1), C(1150, 490, 2.3)],
    [S(7) - 0.1, C(770, 600, 1.8), C(770, 590, 1.9)],
  ], t1);
  const youP = t >= S(4) && t < S(5) ? "cheer" : t >= S(5) ? "stand" : t >= S(2) ? "think" : "hips";
  const dadP = t < 2.2 ? "point" : t < S(2) ? "hold" : t < S(4) ? "point" : t < S(5) ? "hips" : t < S(7) ? "point" : "shrug";
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <LawOffice t={t}>
          <Person x={1150} y={985} look={DAD} mood={t >= S(7) ? "shocked" : t >= S(5) ? "deadpan" : "smug"} t={t} p={pose(dadP, { turn: -0.4 })} flip {...say(t, "DAD")} seed={12} />
          <BigDesk x={1150} />
          <Person x={860} y={985} look={ME} mood={t >= S(5) ? "shocked" : t >= S(4) ? "laugh" : "determined"} t={t} p={pose(youP, { turn: 0.4 })} {...say(t, "YOU")} seed={1} face={<Mask />} />
          {t >= S(7) - 0.1 && <Person x={640 - zoeIn(t) * 600} y={985} look={ZOE} mood="love" t={t} p={pose("cheer", { turn: 0.4 })} {...say(t, "ZOE")} seed={3} />}
        </LawOffice>
      </VFrame>
      <HookCard t={t} l1={hook[0]} l2={hook[1]} c="#6BFFA6" until={S(1) - 0.1} top={390} />
      <Part t={t} />
      {t >= S(1) - 0.05 && t < S(2) && <BigWord t={t} at={S(1) + 0.2} text={yt ? "HER DAD" : "YOU VOTED B"} c="#FFE14A" top={430} size={130} />}
      {t >= S(1) - 0.05 && t < S(2) && <Label t={t} at={F(1, 0.4)} y={1250} text="ZOE'S DAD · LAWYER" bg="#FFE14A" />}
      {t >= S(2) && t < S(4) && <Loan t={t} at={S(2) + 0.3} stamp={F(2, 0.75)} top={380} />}
      {t >= S(3) && t < S(4) && <Label t={t} at={S(3) + 0.2} y={1250} text="MOST US STATES · INFANCY RULE" bg="#9FD3F0" />}
      {t >= S(4) && t < S(5) && <BigWord t={t} at={F(4, 0.5)} text="$0?!" c="#6BFFA6" top={430} size={170} />}
      {t >= S(5) && t < S(6) && <BigWord t={t} at={F(5, 0.35)} text="BREAK UP" c="#FF6B6B" top={430} size={170} />}
      {t >= S(5) && t < S(6) && <Label t={t} at={F(5, 0.55)} y={1250} text="WITH ZOE · TONIGHT" bg="#FF8A8A" />}
      {t >= S(7) && <Prom t={t} at={S(7) + 0.3} />}
      {t >= S(7) && <Label t={t} at={F(7, 0.6)} y={1250} text="SHE HEARD NOTHING" bg="#F7A8C8" />}
    </AbsoluteFill>
  );
};

// 6: the corridor: Zoe on the other side of the door, practising her prom ask
const Hall: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1010, 600, 1.55), C(1010, 590, 1.7)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Corridor t={t}>
          <Person x={1010} y={985} look={ZOE} mood="love" t={t} p={pose(t > S(6) + 1.6 ? "cheer" : "hips", { turn: 0.2 })} seed={3} />
        </Corridor>
      </VFrame>
      <Label t={t} at={S(6) + 1.0} y={1100} text="ZOE DOESN'T KNOW" bg="#FF8A8A" />
      <Prom t={t} at={S(6) + 1.6} />
      <Label t={t} at={F(6, 0.5)} y={1250} text="THE DEBT · THE DEAL" bg="#F7A8C8" />
    </AbsoluteFill>
  );
};

// 8: the vote, over the three of them
const End: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(1010, 620, 1.25), C(1010, 610, 1.35)]], t1)}>
      <LawOffice t={t}>
        <Person x={1160} y={985} look={DAD} mood="deadpan" t={t} p={pose("hips", { turn: -0.4 })} flip seed={12} />
        <BigDesk x={1160} />
        <Person x={960} y={985} look={ME} mood="nervous" t={t} p={pose("shrug")} seed={1} face={<Mask />} />
        <Person x={760} y={985} look={ZOE} mood="love" t={t} p={pose("hips", { turn: 0.4 })} seed={3} />
      </LawOffice>
    </VFrame>
    <Vote t={t} at={S(8) + 0.2} a={alt ? ["SECRET LOVE", "take the deal"] : ["TAKE THE DEAL", "date Zoe in secret"]} b={alt ? ["KEEP ZOE", "owe $300,000"] : ["SAY NO", "owe Jace $300,000"]} top={360} />
    <Follow t={t} at={F(8, 0.55)} text={yt ? "Subscribe for Part 11" : alt ? "+ Follow · Part 11 tomorrow" : "+ Follow for Part 11"} top={690} />
  </AbsoluteFill>
);

const shots: Record<string, React.FC<ShotProps>> = { hook: Office, recap: Office, office: Office, hall: Hall, burst: Office, end: End };
const Short: React.FC = () => (
  <VShell titles={{ hall: "OUTSIDE THE DOOR" }} timeline={TL} name={yt ? "ghost10yt" : "ghost10"} shots={shots} colors={{ ZOE: "#F7A8C8", YOU: "#7FE3DD", DAD: "#FFE14A" }} bg="#1E2A44"
    hud={(t) => { const v = Math.round(debt(t)); return <TopCounter t={t} label="GHOST · DEBT" value={v} unit={v ? "-$" : "$"} moving={draining(t)} c={v ? "#FF6B6B" : "#6BFFA6"} />; }} />
);
return Short;
};
export const Short = make(timeline as Timeline, lips, false);
export const ShortTrial = make(timeline as Timeline, lips, false, ["MY CRUSH'S DAD", "WANTS ONE THING"]);
export const ShortFollow = make(timeline as Timeline, lips, false, ["$300,000 GONE", "IF I DUMP HER"], true);
export const DURATION = (timeline as Timeline).duration;
export const ShortYT = make(timelineYT as Timeline, lipsYT, true);
export const DURATION_YT = (timelineYT as Timeline).duration;
