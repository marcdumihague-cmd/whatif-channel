// GHOST account, new start #1 (1080x1920): "My Crush's Dad Doesn't Know I Own His Company (Part 1)". Built on GHOST
// Part 1's engine (research/ghost1-why-it-worked-2026-12-05.md): an insult to "you" at 0.0 s; the secret by second 3
// (the viewer knows you own his company, he doesn't); a money number climbing in the first 2 s; two escalations in the
// last 20 s (his name is #1 on the layoff list; he walks in to beg the new owner); ends at the worst moment on a
// question with an obvious 2-word answer ("fire him"); "the most liked comment decides".
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/own1/timeline.json";
import lips from "../../public/own1/lips.json";
import timelineYT from "../../public/own1yt/timeline.json";
import lipsYT from "../../public/own1yt/lips.json";
import { ease } from "../ll/kit";
import { Person, pose, walk, extra, font, Layer, Grad, Dust, Bloom, Shafts, YOU, HOST, TEACHER, Look } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell, LongCtx } from "../v2/vertical";
import { TopCounter, BigWord, HookCard, Follow, Label } from "../v2/shortkit";
import { T, Bedroom } from "../tw/sets";
import { LawOffice } from "../me/sets";

const TL = timeline as Timeline, TLY = timelineYT as Timeline;
const IG = lines(TL, lips), YTL = lines(TLY, lipsYT);
// shortcut: module-level cut switch (yt = the YouTube/TikTok cut, no comment vote), set by each export before it renders; fine while each render shows one composition
let YT = false;
const cur = () => (YT ? YTL : IG);
const S = (i: number) => cur().S(i), F = (i: number, k: number) => cur().F(i, k);
const say = (t: number, who: string) => cur().say(t, who);
export const DURATION = TL.duration, DURATION_YT = TLY.duration;

export const ME: Look = { ...YOU, top: "#3B4A66", hair: "#2A1D17" };
export const ELLA: Look = { ...extra(5), hair: "#2A1D17", hairStyle: "long", top: "#F2B33D", outfit: "jacket", under: "#FFFFFF", lashes: true, skin: "#C98B62", iris: "#6B4A2E", pants: "#2B2F45", shoes: "#F2F4F8" };
export const DAD: Look = { ...extra(3), skin: "#E9B694", hair: "#5A4632", hairStyle: "buzz", beard: "#5A4632", top: "#5F7A5A", outfit: "jacket", under: "#D9D2C0", pants: "#3A3F52", iris: "#4F86C6", tall: 1.05 };
export const LAWYER: Look = { ...HOST, skin: "#D9A07A", hair: "#8C8F99", glasses: true };
export const ASSIST: Look = { ...TEACHER, top: "#20264A", outfit: "suit", under: "#F2F4F8" };

// flowers in your hand (subject plane, hand space)
export const Flowers: React.FC = () => (
  <g transform="translate(0 -20)">
    <path d="M -8 0 L -30 -90 M 0 0 L 0 -100 M 8 0 L 30 -90" stroke="#3BA55C" strokeWidth={7} />
    {[[-30, -95, "#FF6B8A"], [0, -108, "#FFE14A"], [30, -95, "#F7A8C8"]].map(([x, y, c]) => <circle key={String(x)} cx={x as number} cy={y as number} r={20} fill={c as string} stroke="#0B0E1A" strokeWidth={4} />)}
    <path d="M -22 -10 L 22 -10 L 12 30 L -12 30 Z" fill="#9FD3F0" stroke="#0B0E1A" strokeWidth={4} />
  </g>
);
// her house at night: siding, a warm open door, a porch light, a lit window
export const Porch: React.FC<{ t: number; children?: React.ReactNode; day?: boolean }> = ({ t, children, day }) => (
  <>
    <Layer d={0.5} blur={2}>
      <Grad id="pSky" x={-200} y={0} w={2320} h={1000} from={day ? "#7FB8F0" : "#0E1638"} to={day ? "#DCEBFA" : "#26306A"} />
      {!day && Array.from({ length: 30 }, (_, i) => <circle key={i} cx={(i * 337) % 2300 - 200} cy={(i * 97) % 300 + 20} r={3} fill="#FFFFFF" opacity={0.4 + 0.5 * Math.abs(Math.sin(t * 2 + i))} />)}
    </Layer>
    <Layer d={0.8} blur={1}>
      <rect x={-200} y={140} width={2320} height={860} fill="#C9B79A" />
      {Array.from({ length: 22 }, (_, i) => <rect key={i} x={-200} y={160 + i * 38} width={2320} height={4} fill="#A8977A" />)}
      <g transform="translate(400 300)"><rect width={340} height={300} rx={8} fill="#5A4632" /><rect x={14} y={14} width={312} height={272} fill="#FFD98A" /><Bloom x={170} y={150} r={260} color="#FFC870" o={0.35} /><path d="M 14 14 Q 80 150 40 286 L 14 286 Z M 326 14 Q 260 150 300 286 L 326 286 Z" fill="#C8343F" /></g>
      <g transform="translate(1600 300)"><rect width={300} height={300} rx={8} fill="#5A4632" /><rect x={14} y={14} width={272} height={272} fill="#2A3058" /></g>
    </Layer>
    <Layer>
      {/* the doorway: Dad stands in it */}
      <rect x={880} y={330} width={340} height={660} rx={6} fill="#5A3A22" />
      <rect x={900} y={350} width={300} height={640} fill="#FFE2A8" />
      <Bloom x={1050} y={620} r={360} color="#FFD08A" o={0.4} />
      <rect x={1240} y={420} width={34} height={60} rx={8} fill="#2A2D3C" /><circle cx={1257} cy={470} r={18} fill="#FFF2C0" /><Bloom x={1257} y={470} r={200} color="#FFE6A0" o={0.5} />
      <Grad id="pFloor" x={-200} y={980} w={2320} h={120} from="#8A6A4C" to="#5E4630" />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-200 + i * 200} y={980} width={6} height={120} fill="#4A3424" />)}
      <ellipse cx={560} cy={960} rx={160} ry={60} fill="#3BA55C" /><ellipse cx={1500} cy={960} rx={180} ry={64} fill="#2E8A4A" />
      {children}
    </Layer>
    <Layer d={1.25} blur={4}><Dust t={t} n={10} o={0.25} /></Layer>
  </>
);
// the boardroom: city windows, a VANCE MOTORS screen, a long table with the board seated behind it
export const Board: React.FC<{ t: number; children?: React.ReactNode; screen?: string }> = ({ t, children, screen = "VANCE MOTORS" }) => (
  <>
    <Layer d={0.5} blur={1.8}>
      <Grad id="bW" x={-200} y={0} w={2320} h={1000} from="#2A3048" to="#1E2236" />
      <rect x={-200} y={80} width={900} height={620} fill="#1E2A44" /><Grad id="bCity" x={-180} y={100} w={860} h={580} from="#5E86C8" to="#C8D8F0" />
      {Array.from({ length: 10 }, (_, i) => <rect key={i} x={-170 + i * 86} y={330 + (i % 4) * 50} width={66} height={350 - (i % 4) * 50} fill="#3A4A70" />)}
      <Shafts x={-180} y={100} w={860} h={800} skew={-260} t={t} o={0.18} />
      <g transform="translate(960 350) scale(0.8)">
        <rect x={-380} y={-200} width={760} height={400} rx={14} fill="#0B0E1A" /><rect x={-360} y={-180} width={720} height={360} rx={8} fill="#14203A" />
        <T x={0} y={-80} s={64} w={900} c="#FFFFFF" ls={6}>{screen}</T>
        {screen && <T x={0} y={0} s={36} w={900} c="#9FD3F0" ls={4}>4,000 WORKERS</T>}
        <path d="M -280 140 L -140 100 L 0 120 L 140 40 L 280 60" stroke="#6BFFA6" strokeWidth={8} fill="none" />
      </g>
    </Layer>
    <Layer d={0.8} blur={0.8}>
      {[300, 560, 1360, 1620].map((x, i) => <Person key={x} x={x} y={860} s={0.82} look={extra(i * 3 + 2)} mood={i % 2 ? "deadpan" : "neutral"} t={t} p={pose("sit")} seed={40 + i} shadow={false} />)}
      <rect x={-200} y={760} width={2320} height={40} rx={10} fill="#4A3424" /><rect x={-200} y={800} width={2320} height={120} fill="#3A2818" />
    </Layer>
    <Layer>
      <Grad id="bF" x={-200} y={960} w={2320} h={140} from="#3A3F56" to="#262A3C" />
      {children}
    </Layer>
    <Layer d={1.25} blur={4}><Dust t={t} n={10} o={0.25} /></Layer>
  </>
);
// the CEO chair seen from behind: hides you at the end
export const Chair: React.FC<{ x: number }> = ({ x }) => (
  <g transform={`translate(${x} 0)`}>
    <rect x={-150} y={480} width={300} height={420} rx={60} fill="#1B1E2B" stroke="#0B0E1A" strokeWidth={6} />
    <rect x={-120} y={510} width={240} height={360} rx={44} fill="#2A2D3C" />
    <rect x={-12} y={900} width={24} height={60} fill="#1B1E2B" /><rect x={-110} y={960} width={220} height={18} rx={9} fill="#1B1E2B" />
  </g>
);
// the layoff list: a paper card in screen space, name #1 lights up
export const List: React.FC<{ t: number; at: number; hi: number }> = ({ t, at, hi }) => t < at ? null : (
  <div style={{ position: "absolute", top: 380, left: 120, right: 120, padding: "26px 36px", background: "#FBFAF5", border: "5px solid #0B0E1A", borderRadius: 10, fontFamily: font, transform: `rotate(2deg) scale(${Math.min(1, ease(t, at, at + 0.3))})`, zIndex: 2 }}>
    <div style={{ fontSize: 36, fontWeight: 900, color: "#6B7390", letterSpacing: 3 }}>LAYOFF LIST · 300 NAMES</div>
    {["RICK DAWSON", "M. ALVAREZ", "J. CHEN"].map((n, i) => <div key={n} style={{ display: "flex", gap: 20, fontSize: 52, fontWeight: 900, marginTop: 10, color: i === 0 && t >= hi ? "#C8343F" : "#0B0E1A", background: i === 0 && t >= hi ? "#FFE14A" : "transparent", borderRadius: 8, padding: "0 10px" }}><span>{i + 1}.</span><span>{n}</span></div>)}
  </div>
);
// the will: a paper card in screen space
export const Will: React.FC<{ t: number; at: number }> = ({ t, at }) => t < at ? null : (
  <div style={{ position: "absolute", top: 380, left: 140, right: 140, padding: "26px 36px", background: "#FBF4E2", border: "5px solid #0B0E1A", borderRadius: 10, fontFamily: font, transform: `rotate(-2deg) scale(${Math.min(1, ease(t, at, at + 0.3))})`, zIndex: 2, textAlign: "center" }}>
    <div style={{ fontSize: 36, fontWeight: 900, color: "#8A6A4C", letterSpacing: 4 }}>LAST WILL</div>
    <div style={{ fontSize: 50, fontWeight: 900, color: "#0B0E1A", marginTop: 10 }}>Everything goes to</div>
    <div style={{ fontSize: 64, fontWeight: 900, color: "#2FA39B" }}>my grandson</div>
  </div>
);

// 0-1: the porch: Dad in the doorway, you with flowers
let HOOK: [string, string] = ["HER DAD CALLED ME BROKE", "I OWN HIS COMPANY"];
const Door1: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [
    [0, C(1060, 520, 2.1), C(1060, 510, 2.25)],
    [S(1) - 0.1, C(860, 540, 2.0), C(860, 530, 2.2)],
  ], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Porch t={t}>
          <Person x={1060} y={985} look={DAD} mood="smug" t={t} p={pose(t < S(1) ? "point" : "hips", { turn: -0.4 })} flip {...say(t, "DAD")} seed={5} />
          <Person x={790} y={985} look={ME} mood={t >= S(1) ? "smug" : "nervous"} t={t} p={pose("stand", { turn: 0.4, aR: 14, eR: 30 })} hold={<Flowers />} {...say(t, "YOU")} seed={1} />
        </Porch>
      </VFrame>
      <HookCard t={t} l1={HOOK[0]} l2={HOOK[1]} c="#FFE14A" until={S(1) - 0.1} top={390} />
      {!React.useContext(LongCtx).on && <div style={{ position: "absolute", top: 300, left: 50, zIndex: 3, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)", display: t > S(1) - 0.1 ? "none" : "block" }}>PART 1</div>}
      {t >= S(1) && <BigWord t={t} at={S(1) + 0.3} text="HE WORKS FOR ME" c="#6BFFA6" top={430} size={104} />}
      {!React.useContext(LongCtx).on && t >= S(1) && <Label t={t} at={F(1, 0.5)} y={1250} text="HER DAD · VANCE MOTORS" bg="#FFE14A" />}
    </AbsoluteFill>
  );
};

// 2-3: the lawyer reads the will
const WillShot: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [
    [0, C(960, 600, 1.42), C(960, 590, 1.6)],
    [S(3) - 0.1, C(860, 520, 2.0), C(860, 510, 2.2)],
  ], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <LawOffice t={t}>
          <Person x={1110} y={985} look={LAWYER} mood="deadpan" t={t} p={pose("hold", { turn: -0.4 })} flip seed={12} />
          <Person x={840} y={985} look={ME} mood={t >= S(3) ? "smug" : t > S(2) + 1.5 ? "shocked" : "sad"} t={t} p={pose(t > S(2) + 1.5 && t < S(3) ? "cheer" : "stand", { turn: 0.4 })} seed={1} />
        </LawOffice>
      </VFrame>
      {t < S(3) && <Will t={t} at={S(2) + 1.3} />}
      {t < S(3) && <Label t={t} at={F(2, 0.55)} y={1250} text="4,000 WORKERS · $2.4 BILLION" bg="#6BFFA6" />}
      {t >= S(3) && <BigWord t={t} at={S(3) + 0.3} text="AGE 16" c="#FFE14A" top={430} size={150} />}
      {t >= S(3) && <Label t={t} at={F(3, 0.5)} y={1250} text="NOBODY KNOWS · NOT EVEN HER" bg="#FF8A8A" />}
    </AbsoluteFill>
  );
};

// 4-5: Ella in the door beside her dad
const Door2: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [
    [0, C(950, 600, 1.42), C(950, 600, 1.5)],
    [S(5) - 0.1, C(980, 520, 1.9), C(980, 510, 2.05)],
  ], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Porch t={t}>
          <Person x={1130} y={985} look={ELLA} mood={t >= S(5) ? "sad" : "happy"} t={t} p={pose(t < S(5) ? "wave" : "stand", { turn: -0.4 })} flip {...say(t, "ELLA")} seed={3} />
          <Person x={960} y={985} look={DAD} mood="deadpan" t={t} p={pose("hips", { turn: -0.4 })} flip {...say(t, "DAD")} seed={5} />
          <Person x={770} y={985} look={ME} mood={t >= S(5) ? "smug" : "love"} t={t} p={pose("stand", { turn: 0.4, aR: 14, eR: 30 })} hold={<Flowers />} seed={1} />
        </Porch>
      </VFrame>
      {t >= S(4) && t < S(5) && <Label t={t} at={S(4) + 0.5} y={1250} text="ELLA · HIS DAUGHTER" bg="#F2B33D" />}
      {t >= S(5) && <BigWord t={t} at={F(5, 0.4)} text="FRIEND." c="#FF6B6B" top={430} size={150} />}
    </AbsoluteFill>
  );
};

// 6-8: Monday, the boardroom; the assistant hands you the layoff list
const BoardShot: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [
    [0, C(960, 600, 1.42), C(960, 590, 1.55)],
    [S(7) - 0.1, C(1060, 520, 2.0), C(1060, 510, 2.15)],
    [S(8) - 0.1, C(860, 540, 2.0), C(860, 530, 2.3)],
  ], t1);
  const k = ease(t, 0.1, 1.4);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Board t={t}>
          <Person x={1080} y={985} look={ASSIST} mood="deadpan" t={t} p={pose(t >= S(7) ? "reach" : "hold", { turn: -0.4 })} flip {...say(t, "ASSIST")} seed={8} />
          <Person x={620 + 220 * k} y={985} look={ME} mood={t >= S(8) ? "shocked" : "smug"} t={t} p={k < 1 ? pose(walk(t), { turn: 0.4 }) : pose(t >= S(8) ? "facepalm" : "hips", { turn: 0.4 })} seed={1} />
        </Board>
      </VFrame>
      {t < S(7) && <Label t={t} at={S(6) + 1.2} y={1250} text="THE OWNER · IN A HOODIE" bg="#9FD3F0" />}
      {t >= S(7) && t < S(8) && <BigWord t={t} at={F(7, 0.5)} text="300 JOBS" c="#FF6B6B" top={1180} size={130} />}
      {t >= S(7) && <List t={t} at={S(7) + 0.3} hi={S(8) + 0.3} />}
      {t >= S(8) && <BigWord t={t} at={S(8) + 0.6} text="HER DAD" c="#FF6B6B" top={1180} size={160} />}
    </AbsoluteFill>
  );
};

// 9: Ella on the phone in her room, crying
const Call: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(960, 540, 1.9), C(960, 520, 2.15)]], t1)}>
      <Bedroom t={t} clock="11:48" day="SUN" night>
        <Person x={960} y={985} look={ELLA} mood="cry" t={t} p={pose("phone", { turn: 0.2 })} {...say(t, "ELLA")} seed={3} tear />
      </Bedroom>
    </VFrame>
    <Label t={t} at={S(9) + 0.3} y={1250} text="ELLA · CALLING YOU" bg="#F2B33D" />
    <BigWord t={t} at={F(9, 0.6)} text="THE HOUSE" c="#FF6B6B" top={430} size={140} />
  </AbsoluteFill>
);

// 10-11: the door opens: her dad walks in to beg; you sit with your back to him in the big chair
const Beg: React.FC<ShotProps> = ({ t, t1 }) => {
  const k = ease(t, S(10) + 0.6, S(10) + 2.2), dx = 1500 - 420 * k;
  const cam = cuts(t, [
    [0, C(1000, 600, 1.6), C(1000, 590, 1.7)],
    [S(11) - 0.1, C(1080, 500, 2.2), C(1080, 490, 2.45)],
  ], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Board t={t} screen="LAYOFFS · 300">
          <Person x={850} y={985} look={ME} mood="worried" t={t} p={pose("sit")} seed={1} />
          <Chair x={850} />
          <Person x={dx} y={985} look={DAD} mood={t >= S(11) ? "cry" : "worried"} t={t} p={k < 1 ? pose(walk(t, 0.8), { turn: -0.4 }) : pose("holdBoth", { turn: -0.4, head: -6 })} flip {...say(t, "DAD")} seed={5} tear={t >= S(11)} />
        </Board>
      </VFrame>
      {t < S(11) && <Label t={t} at={S(10) + 1.6} y={1250} text="HE DOESN'T KNOW IT'S YOU" bg="#FF8A8A" />}
      {t >= S(11) && <BigWord t={t} at={F(11, 0.5)} text="BEGGING" c="#FFE14A" top={430} size={150} />}
    </AbsoluteFill>
  );
};

// 12: the question over the chair and her dad
const End: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(960, 480, 1.6), C(960, 480, 1.7)]], t1)}>
      <Board t={t} screen="">
        <Person x={850} y={985} look={ME} mood="smug" t={t} p={pose("sit")} seed={1} />
        <Chair x={850} />
        <Person x={1080} y={985} look={DAD} mood="cry" t={t} p={pose("holdBoth", { turn: -0.4, head: -6 })} flip seed={5} tear />
      </Board>
    </VFrame>
    <BigWord t={t} at={S(12) + 0.2} text="FIRE HIM?" c="#FF6B6B" top={330} size={120} />
    <BigWord t={t} at={F(12, 0.25)} text="SAVE HIM?" c="#6BFFA6" top={480} size={120} />
    {!React.useContext(LongCtx).on && <Label t={t} at={F(12, 0.55)} y={1250} text={YT ? "WHICH ONE WOULD YOU PICK?" : "MOST LIKED COMMENT DECIDES"} bg="#FFE14A" />}
    <Follow t={t} at={F(12, 0.7)} text={YT ? "Subscribe for Part 2" : "+ Follow for Part 2"} top={1430} />
  </AbsoluteFill>
);

const worth = (t: number) => 2400000000 * ease(t, 0.3, 1.9);
const shots: Record<string, React.FC<ShotProps>> = { porch: Door1, will: WillShot, porch2: Door2, board: BoardShot, call: Call, door: Beg, end: End };
const Main: React.FC = () => (
  <VShell titles={{ will: "LAST MONTH", board: "MONDAY", door: "THEN..." }} timeline={YT ? TLY : TL} name={YT ? "own1yt" : "own1"} shots={shots} colors={{ ELLA: "#F2B33D", DAD: "#9FD3F0", ASSIST: "#C9CFE0", YOU: "#7FE3DD" }} bg="#1E2236"
    hud={(t) => <TopCounter t={t} label="WHAT I SECRETLY OWN" value={Math.round(worth(t))} moving={t > 0.3 && t < 1.9} c="#6BFFA6" />} />
);
// the follower cut: same video, its own frame-1 card (never re-upload an identical file)
// shortcut: a module-level card, set by each export before it renders; fine while each render shows one composition
export const Short: React.FC = () => { YT = false; HOOK = ["HER DAD CALLED ME BROKE", "I OWN HIS COMPANY"]; return <Main />; };
export const ShortYT: React.FC = () => { YT = true; HOOK = ["HER DAD CALLED ME BROKE", "I OWN HIS COMPANY"]; return <Main />; };
export const ShortFollow: React.FC = () => { YT = false; HOOK = ["HE CALLED ME BROKE", "HE WORKS FOR ME"]; return <Main />; };
