// GHOST account, new Part 1 premise (1080x1920): "My Crush Threw Away a $10 Million Lottery Ticket (Part 1)".
// A different engine from own1 (hotel1/car1 copied own1's "hidden rich kid" and were dropped): found money and a
// temptation. She insults you and throws her ticket in your tip jar; it wins $10,000,000; she comes back with her
// boyfriend and insults you again; then the TV says the winner was sold here, and she asks about the jar.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/lotto1/timeline.json";
import lips from "../../public/lotto1/lips.json";
import { ease } from "../ll/kit";
import { Person, pose, walk, font, extra, Layer, Grad, Bloom, Dust, Look, YOU, THEO } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell, LongCtx } from "../v2/vertical";
import { TopCounter, BigWord, HookCard, Follow, Label, Vote } from "../v2/shortkit";
import { Counter } from "../tw/sets";

const TL = timeline as Timeline;
const { S, F, say } = lines(TL, lips);
export const DURATION = TL.duration;

export const ME: Look = { ...YOU, outfit: "apron", top: "#C8343F", under: "#2E3F73" };
export const MIA: Look = { ...YOU, skin: "#F1C6A8", hair: "#E0A33A", hairStyle: "pony", top: "#FF7FB0", outfit: "jacket", under: "#FFFFFF", lashes: true, iris: "#4E7A4A", pants: "#3A3F5C" };
export const CHAD: Look = { ...THEO, skin: "#E9B694", hair: "#C9A24A", hairStyle: "slick", top: "#F2F4F8", outfit: "jacket", under: "#1B1E2B", glasses: false, tall: 1.1, pants: "#2A2F45" };
const NUMS = [7, 14, 22, 31, 45, 9];

export const TICKET = <g transform="rotate(-10)"><rect x={-40} y={-24} width={80} height={48} rx={4} fill="#FFE9F2" stroke="#0B0E1A" strokeWidth={3} /><rect x={-40} y={-24} width={80} height={12} fill="#FF5CA8" />{[0, 1, 2].map((i) => <rect key={i} x={-30} y={-4 + i * 8} width={60} height={4} fill="#8A8FA3" />)}</g>;
// the tip jar on the counter; ticket = 0 (empty) .. 1 (in the jar)
const Jar: React.FC<{ ticket: number; glow?: number }> = ({ ticket, glow = 0 }) => (
  <g transform="translate(110 0)">
    {glow > 0 && <Bloom x={0} y={-50} r={140} color="#FFE14A" o={0.5 * glow} />}
    <rect x={-34} y={-96} width={68} height={96} rx={10} fill="#BFE6F5" opacity={0.55} stroke="#F7FBFF" strokeWidth={4} />
    <text x={0} y={-104} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={20} fill="#FFE14A">TIPS</text>
    <rect x={-22} y={-26} width={30} height={16} rx={3} fill="#5FA86A" />
    {ticket > 0 && <g transform={`translate(${6} ${-120 + 76 * ticket}) scale(0.55)`}>{TICKET}</g>}
  </g>
);
// the TV on the wall: lottery balls, or the news line
const TV: React.FC<{ t: number; mode: "balls" | "news" | "off" | "cam" }> = ({ t, mode }) => mode === "off" ? null : mode === "cam" ? <Cam t={t} /> : (
  <g transform="translate(960 250)">
    <rect x={-190} y={-110} width={380} height={220} rx={14} fill="#11131E" />
    <rect x={-176} y={-96} width={352} height={192} rx={6} fill={mode === "balls" ? "#2A3A8A" : "#8A1F2A"} />
    <Bloom x={0} y={0} r={360} color={mode === "balls" ? "#9FC8FF" : "#FF8A8A"} o={0.3 + 0.05 * Math.sin(t * 9)} />
    {mode === "balls" ? (
      <>
        <text x={0} y={-56} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={30} fill="#FFE14A">JACKPOT $10,000,000</text>
        {NUMS.map((n, i) => <g key={i} transform={`translate(${-140 + i * 56} 14)`}><circle r={24} fill={i === 5 ? "#FF5C5C" : "#FFFFFF"} /><text y={9} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={24} fill="#0B0E1A">{n}</text></g>)}
        <text x={0} y={74} textAnchor="middle" fontFamily={font} fontWeight={800} fontSize={22} fill="#FFFFFF">LIVE DRAW</text>
      </>
    ) : (
      <>
        <rect x={-176} y={30} width={352} height={50} fill="#FFE14A" />
        <text x={0} y={-20} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={34} fill="#FFFFFF">$10M WINNER</text>
        <text x={0} y={64} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={26} fill="#0B0E1A">SOLD AT 24/7 MART</text>
      </>
    )}
  </g>
);
// the security camera replay: grey screen, REC, a pink figure flicking a ticket into the jar (loops)
const Cam: React.FC<{ t: number }> = ({ t }) => {
  const k = (t * 0.8) % 1;
  return (
    <g transform="translate(960 250)">
      <rect x={-190} y={-110} width={380} height={220} rx={14} fill="#11131E" />
      <rect x={-176} y={-96} width={352} height={192} rx={6} fill="#5E6A62" />
      <text x={-160} y={-66} fontFamily={font} fontWeight={900} fontSize={22} fill="#FFFFFF">CAM 1 · FRI 9:14 PM</text>
      <circle cx={150} cy={-74} r={9} fill="#FF4A4A" opacity={Math.sin(t * 8) > 0 ? 1 : 0.2} /><text x={136} y={-66} textAnchor="end" fontFamily={font} fontWeight={900} fontSize={20} fill="#FF4A4A">REC</text>
      <rect x={-150} y={30} width={170} height={56} fill="#8A6A4A" /><rect x={-40} y={0} width={26} height={30} rx={4} fill="#BFE6F5" opacity={0.7} />
      <g transform="translate(80 -20)"><circle r={16} fill="#E0A33A" /><rect x={-16} y={14} width={32} height={60} rx={8} fill="#FF7FB0" /><line x1={-14} y1={30} x2={-44} y2={20} stroke="#FF7FB0" strokeWidth={10} strokeLinecap="round" /></g>
      <rect x={-50 + 30 * (1 - k)} y={-10 + 22 * k} width={16} height={10} fill="#FFE9F2" transform={`rotate(${-20 + 40 * k})`} />
    </g>
  );
};
// the store: shelves, the sign, the TV, the counter (you behind it, the jar on it)
export const Mart: React.FC<{ t: number; tv?: "balls" | "news" | "off" | "cam"; jar?: number; glow?: number; behind?: React.ReactNode; children?: React.ReactNode }> = ({ t, tv = "off", jar = 0, glow = 0, behind, children }) => (
  <>
    <Layer d={0.55} blur={2}>
      <Grad id="martW" x={-200} y={0} w={2320} h={1000} from="#2E3A58" to="#465A80" />
      {[0, 1, 2].map((r) => <g key={r}><rect x={-100} y={420 + r * 130} width={2120} height={16} rx={6} fill="#1E2740" />{Array.from({ length: 26 }, (_, i) => <rect key={i} x={-80 + i * 80} y={340 + r * 130 + (i % 3) * 10} width={64} height={80 - (i % 3) * 10} rx={6} fill={["#E0A53C", "#5E78C9", "#D9607A", "#5FA86A", "#9A76CC", "#4BA7B8", "#FF8A5C"][(i + r * 2) % 7]} />)}</g>)}
    </Layer>
    <Layer>
      <Grad id="martF" x={-200} y={780} w={2320} h={320} from="#C9CFDA" to="#8E96A8" />
      <TV t={t} mode={tv} />
      {behind}
      <Counter x={850} y={1000} w={300}>
        <rect x={-120} y={-70} width={90} height={70} rx={8} fill="#2A2F45" /><rect x={-108} y={-62} width={66} height={30} rx={4} fill="#6BFFA6" />
        <Jar ticket={jar} glow={glow} />
      </Counter>
      {children}
    </Layer>
    <Layer d={1.25} blur={4}><Dust t={t} n={12} color="#DDE8FF" /></Layer>
  </>
);
// you behind the counter (cut at the counter top so the counter hides your legs)
const Me: React.FC<{ t: number; mood?: any; p?: ReturnType<typeof pose>; hold?: React.ReactNode; sweat?: boolean }> = ({ t, mood = "neutral", p = pose("stand", { turn: 0.4 }), hold, sweat }) => (
  <Person x={850} y={985} look={ME} mood={mood} t={t} p={p} {...say(t, "YOU")} seed={1} hold={hold} sweat={sweat} />
);

let HOOK: [string, string] = ["SHE THREW AWAY A", "$10,000,000 TICKET"];
// 0: she tosses her ticket into your jar ("Keep my trash"), cut in mid-line to her face; 1: the TV draw, the jar glows
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(1) - 0.1) {
    const toss = ease(t, F(0, 0.7), F(0, 0.9));
    const close = t >= F(0, 0.4);
    return (
      <AbsoluteFill>
        <VFrame t={t} cam={cuts(t, [[0, C(950, 580, 1.6), C(950, 570, 1.7)], [F(0, 0.4), C(1060, 520, 2.3), C(1060, 505, 2.5)]], t1)}>
          <Mart t={t} jar={toss} behind={<Me t={t} mood="sad" />}>
            <Person x={1090} y={985} look={MIA} mood="smug" t={t} p={pose(toss < 0.5 ? "reach" : "hips", { turn: -0.4 })} flip {...say(t, "MIA")} seed={7} hold={toss < 0.3 ? TICKET : undefined} />
          </Mart>
        </VFrame>
        <HookCard t={t} l1={HOOK[0]} l2={HOOK[1]} c="#6BFFA6" until={S(1) - 0.1} top={1130} />
        {!React.useContext(LongCtx).on && !close && <div style={{ position: "absolute", top: 1020, left: 50, zIndex: 3, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 1</div>}
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(1) - 0.1, C(960, 330, 2.2), C(960, 320, 2.4)]], t1)}>
        <Mart t={t} tv="balls" jar={1} />
      </VFrame>
      <BigWord t={t} at={F(1, 0.45)} text="WINNER" c="#6BFFA6" top={1150} size={190} />
    </AbsoluteFill>
  );
};

// 2: you with the ticket and the numbers card, ticks popping; 3: she walks out, you hold it, sweating
const Check: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(3)) {
    const ticks = Math.min(6, Math.floor(ease(t, S(2) + 0.2, F(2, 0.95)) * 6.99));
    return (
      <AbsoluteFill>
        <VFrame t={t} cam={cuts(t, [[S(2), C(850, 520, 2.4), C(850, 505, 2.6)]], t1)}>
          <Mart t={t} jar={0} behind={<Me t={t} mood="shocked" p={pose("holdBoth", { turn: 0.2 })} hold={TICKET} sweat />} />
        </VFrame>
        <div style={{ position: "absolute", left: 90, right: 90, top: 1120, padding: "20px 30px 26px", borderRadius: 34, background: "#FFFFFF", border: "10px solid #0B0E1A", fontFamily: font, fontWeight: 900, transform: `rotate(-2deg) scale(${Math.min(1, ease(t, S(2), S(2) + 0.25) * 1.1)})` }}>
          <div style={{ fontSize: 36, color: "#6B7390", letterSpacing: 3 }}>HER TICKET</div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10 }}>
            {NUMS.map((n, i) => <div key={i} style={{ width: 120, height: 120, borderRadius: 60, background: i < ticks ? "#6BFFA6" : "#E8E8F0", border: "6px solid #0B0E1A", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 54, color: "#0B0E1A" }}>{n}</div>)}
          </div>
          <div style={{ fontSize: 44, color: ticks >= 6 ? "#1FA463" : "#0B0E1A", marginTop: 12, textAlign: "center" }}>{ticks >= 6 ? "6 OF 6 · CHECKED 3 TIMES" : `${ticks} OF 6`}</div>
        </div>
      </AbsoluteFill>
    );
  }
  const go = ease(t, S(3), t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(3), C(960, 590, 1.5), C(960, 580, 1.6)]], t1)}>
        <Mart t={t} jar={1} glow={1} behind={<Me t={t} mood="nervous" p={pose("hips", { turn: 0.4 })} sweat />}>
          <Person x={1070 + 260 * go} y={985} look={MIA} mood="neutral" t={t} p={pose(walk(t, 0.8), "phone", { turn: 0.4 })} seed={7} />
        </Mart>
      </VFrame>
      <BigWord t={t} at={S(3) + 0.3} text="SHE HAS NO IDEA" c="#FFE14A" top={420} size={120} />
    </AbsoluteFill>
  );
};

// 4: next morning, she walks in with her boyfriend; 5: his close-up; 6: hers; the ticket glows in the jar
const Back: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(5) - 0.1) {
    const w = ease(t, S(4), F(4, 0.9));
    return (
      <AbsoluteFill>
        <VFrame t={t} cam={cuts(t, [[S(4), C(980, 590, 1.45), C(980, 580, 1.55)]], t1)}>
          <Mart t={t} jar={1} glow={0.6} behind={<Me t={t} mood="nervous" />}>
            <Person x={1300 - 230 * w} y={985} look={MIA} mood="happy" t={t} p={w < 1 ? pose(walk(t, 0.8), { turn: -0.4 }) : pose("stand", { turn: -0.4 })} flip seed={7} />
            <Person x={1420 - 230 * w} y={985} look={CHAD} mood="smug" t={t} p={w < 1 ? pose(walk(t, 0.8), { turn: -0.4 }) : pose("hips", { turn: -0.4 })} flip seed={9} />
          </Mart>
        </VFrame>
        <Label t={t} at={S(4) + 0.2} y={1250} text="NEXT MORNING · HER BOYFRIEND" bg="#9FD3F0" />
      </AbsoluteFill>
    );
  }
  const him = t < S(6) - 0.1;
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(5) - 0.1, C(1140, 530, 1.9), C(1140, 520, 2.05)], [S(6) - 0.1, C(1040, 540, 1.9), C(1040, 530, 2.05)]], t1)}>
        <Mart t={t} jar={1} glow={0.6} behind={<Me t={t} mood="deadpan" />}>
          <Person x={1070} y={985} look={MIA} mood={him ? "happy" : "smug"} t={t} p={pose(him ? "stand" : "hips", { turn: -0.4 })} flip {...say(t, "MIA")} seed={7} />
          <Person x={1190} y={985} look={CHAD} mood="smug" t={t} p={pose("hips", { turn: -0.4 })} flip {...say(t, "CHAD")} seed={9} />
        </Mart>
      </VFrame>
      {!him && <BigWord t={t} at={F(6, 0.6)} text="AT 40?" c="#FF6B6B" top={420} size={170} />}
    </AbsoluteFill>
  );
};

// 7: the TV news, then all three look up; 8: her face; 9: she leans in, sweet now, eyes on the jar
const News: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < F(7, 0.55)) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(7) - 0.1, C(960, 330, 2.2), C(960, 320, 2.4)]], t1)}>
        <Mart t={t} tv="news" jar={1} />
      </VFrame>
      <Label t={t} at={S(7) + 0.4} y={1150} text="BREAKING" bg="#FF6B6B" />
    </AbsoluteFill>
  );
  const s9 = t >= S(9) - 0.1, s8 = t >= S(8) - 0.1 && !s9;
  const cam = cuts(t, [[F(7, 0.55), C(980, 560, 1.6), C(980, 550, 1.7)], [S(8) - 0.1, C(1070, 530, 2.0), C(1070, 520, 2.15)], [S(9) - 0.1, C(960, 560, 1.75), C(960, 545, 1.9)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Mart t={t} jar={1} glow={s9 ? 1 : 0.6} behind={<Me t={t} mood={s9 ? "nervous" : "shocked"} p={pose("stand", { turn: 0.4, head: s9 ? 0 : 10 })} sweat={s9} />}>
          <Person x={s9 ? 1030 : 1070} y={985} look={MIA} mood={s9 ? "love" : s8 ? "shocked" : "shocked"} t={t} p={pose(s9 ? "point" : s8 ? "holdBoth" : "stand", { turn: -0.4, head: s9 ? 0 : 10 })} flip {...say(t, "MIA")} seed={7} />
          <Person x={1190} y={985} look={CHAD} mood="shocked" t={t} p={pose("stand", { turn: -0.4, head: 10 })} flip seed={9} />
        </Mart>
      </VFrame>
      {s8 && <BigWord t={t} at={F(8, 0.4)} text="SOLD HERE?!" c="#FFE14A" top={420} size={150} />}
      {s9 && <BigWord t={t} at={F(9, 0.55)} text="THE JAR" c="#6BFFA6" top={420} size={170} />}
    </AbsoluteFill>
  );
};

// 10: the vote rides the last story shot: her smiling at you, the ticket glowing in the jar between you
const End: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(960, 600, 1.6), C(960, 590, 1.7)]], t1)}>
      <Mart t={t} jar={1} glow={1} behind={<Me t={t} mood="nervous" sweat />}>
        <Person x={1030} y={985} look={MIA} mood="love" t={t} p={pose("reach", { turn: -0.4 })} flip seed={7} />
        <Person x={1190} y={985} look={CHAD} mood="worried" t={t} p={pose("stand", { turn: -0.4 })} flip seed={9} />
      </Mart>
    </VFrame>
    <Vote t={t} at={S(10) - 0.1} a={["TELL HER", "the truth"]} b={["CASH IT IN", "yourself"]} top={330} />
    <Follow t={t} at={F(10, 0.6)} text="+ Follow for Part 2" top={1430} />
  </AbsoluteFill>
);

const win = () => F(1, 0.4);
const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, check: Check, back: Back, tv: News, end: End };
const Main: React.FC = () => (
  <VShell titles={{ back: "NEXT MORNING", tv: "THEN" }} timeline={TL} name="lotto1" shots={shots} colors={{ MIA: "#FF7FB0", CHAD: "#9FD3F0", YOU: "#7FE3DD" }} bg="#1E2740"
    hud={(t) => <TopCounter t={t} label="IN MY TIP JAR" value={t < win() ? 3 : Math.round(3 + 10000000 * ease(t, win(), win() + 1.4))} moving={t >= win() && t < win() + 1.4} c={t < win() ? "#FF6B6B" : "#6BFFA6"} />} />
);
export const Short: React.FC = () => <Main />;
