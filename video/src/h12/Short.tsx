// The $100 series, Part 12: THE FINALE (the vote on Part 11: A, make 1,000 real rings by hand; 5 likes vs 0; the user
// asked to end the series here, 2026-12-16). Night kitchen: "1,000 real rings by Friday. We've made 12." Everyone comes
// to help (Theo, Mom, the waitress from Part 1) and a RINGS MADE counter races 12 -> 1,000. Prom: Max's car in the
// middle of the gym under "BURGER BOY LOSES". Ava's live sale: $5,814 -> 7,000 -> 8,500 -> 9,975, $25 short, 10 seconds
// to midnight; Ava's dad buys the last ring: $10,000. Max hands you his keys. Ends on a question, no vote: keep Max's
// car or give it back? Bible: youtube/crush-series.md
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/hundred12/timeline.json";
import lips from "../../public/hundred12/lips.json";
import { ease, pop } from "../ll/kit";
import { keys, Person, pose, walk, YOU, THEO, AVA, MOM, font, Layer, Grad, Bloom, Dust, rnd } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell, Wide } from "../v2/vertical";
import { TopCounter, BigWord, Follow, Label, PhoneCard, Bubble, PlusMoney } from "../v2/shortkit";
import { Kitchen, Car, Crowd, PhoneUp, T } from "../tw/sets";
import { MAX, WAITRESS } from "../h1/Short";
import { DAD } from "../h4/Short";

const TL = timeline as Timeline;
const { S, E, F, say } = lines(TL, lips);
export const DURATION = TL.duration;
// the money lands on the spoken numbers of line 6 (Whisper word times); the last $25 at the end of the dad's line
const STEPS = () => [F(6, 0.444), F(6, 0.689), F(6, 0.786), E(8) - 0.2];
const money = (t: number) => [5814, 7000, 8500, 9975, 10000][STEPS().filter((s) => t >= s).length];
// rings made: 11 -> 12 in the first second, then racing to 1,000 on Theo's "1,000"
const RING_DONE = () => F(3, 0.33);
const rings = (t: number) => Math.round(keys(t, [[0.3, 11], [0.5, 12], [S(2) + 0.3, 12], [RING_DONE(), 1000]]));

const Part: React.FC = () => React.useContext(Wide) ? null : ( // the long 16:9 cut has its own chapter cards
  <div style={{ position: "absolute", top: 300, left: 36, padding: "10px 30px", borderRadius: 20, background: "#FF6B9A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 62, color: "#0B0E1A", transform: "rotate(-4deg)" }}>FINALE</div>
);
const Pill: React.FC<{ t: number; at: number; text: string; top: number; c?: string; size?: number }> = ({ t, at, text, top, c = "#FFE14A", size = 54 }) => t < at ? null : (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", transform: `scale(${Math.min(1, pop(t, at))})` }}>
    <span style={{ padding: "8px 26px", borderRadius: 18, background: "rgba(11,14,26,0.9)", border: `5px solid ${c}`, fontFamily: font, fontWeight: 900, fontSize: size, color: c, fontVariantNumeric: "tabular-nums" }}>{text}</span>
  </div>
);
// a ring: gold, or still bare wire while it's being bent
const Ring: React.FC<{ x: number; y: number; r?: number; c?: string }> = ({ x, y, r = 10, c = "#FFD86B" }) => <circle cx={x} cy={y} r={r} fill="none" stroke={c} strokeWidth={5} />;
// the work table: wire spools, pliers, and a pile of finished rings that grows with the count
const Workbench: React.FC<{ t: number; n: number }> = ({ t, n }) => {
  const shown = Math.min(60, Math.round(Math.sqrt(n) * 2));
  return (
    <g>
      <rect x={640} y={780} width={640} height={26} rx={8} fill="#8A5A3A" /><rect x={660} y={806} width={18} height={180} fill="#6A4A2E" /><rect x={1242} y={806} width={18} height={180} fill="#6A4A2E" />
      {[700, 760].map((x) => <g key={x}><ellipse cx={x} cy={766} rx={26} ry={16} fill="#B87333" /><ellipse cx={x} cy={766} rx={10} ry={6} fill="#5A3A22" /></g>)}
      <path d="M 1180 772 l 40 -20 l 8 6 l -40 20 Z M 1180 772 l 40 14 l -4 8 l -40 -14 Z" fill="#3A4868" />
      {Array.from({ length: shown }, (_, i) => <Ring key={i} x={900 + (rnd(i) - 0.5) * 220 + (i % 2) * 6} y={772 - Math.floor(i / 10) * 9 - rnd(i + 5) * 6} r={9} />)}
      <Bloom x={960} y={740} r={260} color="#FFD86B" o={0.25 + 0.05 * Math.sin(t * 3)} />
    </g>
  );
};
// the school gym on prom night: a disco ball throwing light spots, string lights, a dancing crowd (the scene title says PROM NIGHT)
export const Gym: React.FC<{ t: number; children?: React.ReactNode; cheer?: boolean }> = ({ t, children, cheer }) => (
  <>
    <Layer d={0.6} blur={2}>
      <Grad id="gymW" x={-200} y={0} w={2320} h={1000} from="#141A3E" to="#2A1E52" />
      {Array.from({ length: 22 }, (_, i) => { const a = t * 0.6 + i * 1.7; return <circle key={i} cx={960 + Math.cos(a) * (300 + (i % 5) * 160)} cy={300 + Math.sin(a * 1.3) * 180} r={10 + (i % 3) * 5} fill={["#FFFFFF", "#FFB3D9", "#B3E5FF"][i % 3]} opacity={0.35} />; })}
      <path d="M -200 130 Q 480 240 960 140 T 2120 150" stroke="#3A2D55" strokeWidth={4} fill="none" />
      {Array.from({ length: 26 }, (_, i) => { const x = -180 + i * 88, y = 170 + Math.sin((i / 25) * Math.PI * 2) * 40; return <circle key={i} cx={x} cy={y} r={9} fill={["#FFE14A", "#FF6B9A", "#6BFFA6", "#8FB7FF"][i % 4]} opacity={0.6 + 0.4 * Math.sin(t * 3 + i)} />; })}
      <line x1={960} y1={0} x2={960} y2={40} stroke="#C9CED8" strokeWidth={4} />
      <circle cx={960} cy={70} r={34} fill="#C9CED8" />{Array.from({ length: 8 }, (_, i) => <rect key={i} x={932 + (i % 4) * 14} y={48 + Math.floor(i / 4) * 22} width={10} height={10} fill={(i + Math.floor(t * 6)) % 3 ? "#FFFFFF" : "#8FB7FF"} />)}
      <Bloom x={960} y={70} r={220} color="#FFFFFF" o={0.3} />
      <Crowd t={t} n={10} x0={-160} x1={2080} y={790} s={0.6} cheer={cheer} mood={cheer ? "laugh" : "happy"} seed={5} />
    </Layer>
    <Layer>
      <Grad id="gymF" x={-200} y={800} w={2320} h={300} from="#C99A62" to="#8A6A3C" />
      <ellipse cx={960} cy={930} rx={420} ry={60} fill="none" stroke="#FFFFFF" strokeWidth={6} opacity={0.35} />
      {children}
    </Layer>
    <Layer d={1.25} blur={4}><Dust t={t} n={14} o={0.3} color="#FFD9F0" /></Layer>
  </>
);
// Max's car, parked in the gym with its sign; the sign flips to green when you win
export const MaxCar: React.FC<{ t: number; won?: boolean; sign?: boolean }> = ({ t, won, sign = true }) => (
  <g>
    <g transform="translate(0 -40)"><Car x={960} y={930} t={0} /></g>
    {sign && <g transform="translate(960 330) rotate(-3)">
      <rect x={-170} y={-70} width={340} height={140} rx={14} fill={won ? "#6BFFA6" : "#FFFFFF"} stroke="#0B0E1A" strokeWidth={7} />
      <T x={0} y={-10} s={48} w={900} c="#0B0E1A">BURGER BOY</T>
      <T x={0} y={48} s={52} w={900} c={won ? "#0B0E1A" : "#E8333A"}>{won ? "WINS" : "LOSES"}</T>
    </g>}
  </g>
);
export const Keys: React.FC = () => (
  <g><circle r={14} fill="none" stroke="#C9C9D6" strokeWidth={5} /><rect x={6} y={-6} width={40} height={24} rx={8} fill="#1B1E2B" /><circle cx={26} cy={6} r={5} fill="#FF4B4B" /><rect x={-34} y={-4} width={24} height={8} rx={3} fill="#E8C25A" /></g>
);
const Confetti: React.FC<{ t: number; from: number }> = ({ t, from }) => t < from ? null : (
  <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
    {Array.from({ length: 70 }, (_, i) => { const d = t - from, x = rnd(i) * 1080 + Math.sin(d * 3 + i) * 30, y = -40 + (d * (380 + rnd(i + 3) * 300) + rnd(i + 9) * 400) % 2000; return <rect key={i} x={x} y={y} width={18} height={10} rx={3} fill={["#FFE14A", "#FF6B9A", "#6BFFA6", "#8FB7FF"][i % 4]} transform={`rotate(${d * 200 + i * 37} ${x} ${y})`} />; })}
  </svg>
);
const clock = (t: number) => {
  if (t < S(7)) return "11:58 PM";
  const left = Math.max(0, Math.ceil(10 - (t - S(7)) * (10 / Math.max(0.1, E(8) - S(7)))));
  return `11:59:${String(60 - left).padStart(2, "0")}`;
};

// 0: frame 1 = 2 AM at the kitchen table: a ring drops onto the pile and the counter ticks 11 -> 12
const Hook: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(960, 680, 1.6), C(960, 675, 1.74)]], t1)} tint="#2A3A8A" tintO={0.25}>
      <Kitchen t={t}>
        <Person x={1080} y={985} look={YOU} mood="sleepy" t={t} p={pose("hold", { turn: -0.3 })} flip lookX={0.6} {...say(t, "YOU")} seed={1} />
        <Person x={840} y={985} look={AVA} mood="determined" t={t} p={pose({ turn: 0.3 })} lookX={0.6} {...say(t, "AVA")} seed={3} />
        <Workbench t={t} n={rings(t)} />
      </Kitchen>
    </VFrame>
    <Part />
    <Pill t={t} at={0.2} text="2:00 AM · 4 DAYS LEFT" top={1240} c="#8FB7FF" />
  </AbsoluteFill>
);
// 1: the vote, over the same table
const Recap: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(960, 650, 1.42), C(960, 640, 1.5)]], t1)} tint="#2A3A8A" tintO={0.25}>
      <Kitchen t={t}>
        <Person x={1080} y={985} look={YOU} mood="determined" t={t} p={pose("hold", { turn: -0.3 })} flip lookX={0.6} seed={1} />
        <Person x={840} y={985} look={AVA} mood="determined" t={t} p={pose({ turn: 0.3 })} lookX={0.6} seed={3} />
        <Workbench t={t} n={rings(t)} />
      </Kitchen>
    </VFrame>
    {t >= 0.3 && <Label t={t} at={0.3} y={1240} text="YOU VOTED A: REAL RINGS" bg="#6BFFA6" />}
  </AbsoluteFill>
);
// 2-3: everyone comes; the counter races to 1,000 over four days
const Make: React.FC<ShotProps> = ({ t, t1 }) => {
  const wIn = Math.min(1, ease(t, F(2, 0.62), F(2, 0.85)));
  const cam = cuts(t, [[0, C(960, 640, 1.45), C(960, 635, 1.55)], [F(2, 0.25), C(1180, 640, 2.0), C(1180, 635, 2.1)], [F(2, 0.6), C(1240, 630, 1.7), C(1240, 625, 1.8)], [S(3) - 0.1, C(800, 630, 1.6), C(800, 625, 1.72)]], t1);
  const day = ["TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY"][Math.min(3, Math.floor(Math.max(0, t - S(2)) / Math.max(0.1, (RING_DONE() - S(2)) / 4)))];
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} tint="#2A3A8A" tintO={0.2}>
        <Kitchen t={t}>
          <Person x={720} y={985} look={THEO} mood={t >= S(3) ? "sleepy" : "determined"} t={t} p={pose("hold", { turn: 0.4, eR: 70 + 20 * Math.sin(t * 9) })} lookX={0.6} {...say(t, "THEO")} seed={2} hold={<path d="M 0 0 l 26 -12 l 4 6 l -26 12 Z" fill="#3A4868" />} />
          <Person x={1180} y={985} look={MOM} mood="happy" t={t} p={pose("hold", { turn: -0.4, eR: 70 + 20 * Math.sin(t * 7 + 1) })} flip lookX={0.6} seed={4} />
          <Person x={1480 - 190 * wIn} y={985} look={WAITRESS} mood="happy" t={t} p={wIn < 1 ? pose(walk(t), { turn: -0.6 }) : pose("holdUp", { turn: -0.4, aR: 90 })} flip lookX={0.6} seed={6} hold={<g><rect x={-12} y={-30} width={24} height={30} rx={4} fill="#FFFFFF" stroke="#0B0E1A" strokeWidth={3} /><path d="M -6 -36 q 6 -10 0 -18" stroke="#FFFFFF" strokeWidth={3} fill="none" opacity={0.6} /></g>} />
          <Person x={1040} y={985} look={YOU} mood="determined" t={t} p={pose("hold", { turn: -0.2, eR: 70 + 20 * Math.sin(t * 8 + 2) })} flip lookX={0.6} seed={1} />
          <Person x={860} y={985} look={AVA} mood={t >= RING_DONE() ? "laugh" : "determined"} t={t} p={t >= RING_DONE() ? pose("cheer") : pose({ turn: 0.3 })} lookX={0.6} seed={3} />
          <Workbench t={t} n={rings(t)} />
        </Kitchen>
      </VFrame>
      {t >= F(2, 0.25) && t < F(2, 0.5) && <Label t={t} at={F(2, 0.25)} y={1240} text="YOUR MOM" bg="#FFB3C8" />}
      {t >= F(2, 0.62) && t < S(3) && <Label t={t} at={F(2, 0.62)} y={1240} text="THE WAITRESS FROM DAY 1" bg="#FFD86B" />}
      {t >= S(2) + 0.3 && <Pill t={t} at={S(2) + 0.3} text={day} top={1360} c="#8FB7FF" size={46} />}
      {t >= RING_DONE() && <BigWord t={t} at={RING_DONE()} text="1,000!" c="#FFD86B" top={1130} size={170} />}
    </AbsoluteFill>
  );
};
// 4-5: prom; Max's car in the middle of the gym
const Prom: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(960, 600, 1.42), C(960, 595, 1.5)], [S(5) - 0.1, C(1150, 600, 2.2), C(1150, 595, 2.35)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Gym t={t}>
          <MaxCar t={t} sign={t < S(5) - 0.1} />
          <Person x={1150} y={985} look={MAX} mood="smug" t={t} p={t >= S(5) ? pose("point", { turn: -0.5 }) : pose("hips", { turn: -0.4 })} flip lookX={0.7} {...say(t, "MAX")} seed={5} />
          <Person x={720} y={985} look={YOU} mood="determined" t={t} p={pose({ turn: 0.5 })} lookX={0.7} seed={1} />
          <Person x={850} y={985} look={AVA} mood="determined" t={t} p={pose("phone", { turn: 0.4 })} lookX={0.7} seed={3} hold={<PhoneUp />} />
        </Gym>
      </VFrame>
      {t < S(5) - 0.1 && <Pill t={t} at={0.2} text={t < S(4) + 1.6 ? "PROM NIGHT" : clock(t)} top={1440} c="#FF8A8A" size={46} />}
    </AbsoluteFill>
  );
};
// 6-7: Ava's live sale: the money climbs; then $25 short with 10 seconds left
const Sale: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(850, 600, 1.55), C(850, 600, 1.65)], [S(7) - 0.1, C(960, 620, 1.42), C(960, 620, 1.55)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Gym t={t} cheer={t < S(7)}>
          <MaxCar t={t} sign={t >= S(7) - 0.1} />
          <Person x={1150} y={985} look={MAX} mood={t >= S(7) ? "smug" : "nervous"} t={t} p={pose("hips", { turn: -0.4 })} flip lookX={0.7} seed={5} />
          <Person x={720} y={985} look={YOU} mood={t >= S(7) ? "worried" : "happy"} t={t} p={pose({ turn: 0.5 })} lookX={0.7} seed={1} />
          <Person x={850} y={985} look={AVA} mood={t >= S(7) ? "worried" : "happy"} t={t} p={pose("holdUp", { turn: 0.4, aR: 130 })} lookX={0.7} {...say(t, "AVA")} seed={3} hold={<g transform="scale(1.3)"><PhoneUp /></g>} />
        </Gym>
      </VFrame>
      <PhoneCard t={t} at={S(6) + 0.2} until={S(7)} title="Ava's live 🔴" top={280} h={370} glow="#FF8A8A">
        {t < STEPS()[2] - 0.2 && <Bubble t={t} at={S(6) + 1.3}>💍 x48 "sold out?"</Bubble>}
        <Bubble t={t} at={STEPS()[1] - 0.3}>💍 x60 "prom gift!"</Bubble>
        <Bubble t={t} at={STEPS()[2] - 0.3}>💍 x59 "go Ava!"</Bubble>
      </PhoneCard>
      {STEPS().slice(0, 3).map((s, i) => (i === 2 || t < STEPS()[i + 1]) && <PlusMoney key={i} t={t} at={s} text={["+$1,186", "+$1,500", "+$1,475"][i]} y={1300} />)}
      <Pill t={t} at={0.2} text={clock(t)} top={1460} c="#FF8A8A" size={t >= S(7) ? 64 : 46} />
      {t >= F(7, 0.05) && <BigWord t={t} at={F(7, 0.05)} text="$25 SHORT" c="#FF6B6B" top={1150} size={110} />}
    </AbsoluteFill>
  );
};
// 8-11: Ava's dad buys the last ring; $10,000; Max hands over the keys; Ava
const Win: React.FC<ShotProps> = ({ t, t1 }) => {
  const dIn = Math.min(1, ease(t, S(8) - 0.4, S(8) + 0.6));
  const hand = Math.min(1, ease(t, F(9, 0.55), F(9, 0.95)));
  const cam = cuts(t, [[0, C(800, 600, 2.0), C(800, 595, 2.12)], [E(8) - 0.25, C(960, 620, 1.42), C(960, 620, 1.52)], [S(10) - 0.1, C(1120, 600, 2.3), C(1120, 595, 2.45)], [S(11) - 0.1, C(830, 600, 2.3), C(830, 595, 2.45)]], t1);
  const won = t >= STEPS()[3];
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Gym t={t} cheer={won}>
          <MaxCar t={t} won={won} sign={t >= E(8) - 0.25 && t < S(10) - 0.1} />
          <Person x={1120} y={985} look={MAX} mood={won ? (t >= S(10) ? "sad" : "shocked") : "smug"} t={t} p={t >= F(9, 0.5) ? pose("holdUp", { turn: -0.5, aR: 80 - 20 * hand }) : pose("hips", { turn: -0.4 })} flip lookX={0.7} {...say(t, "MAX")} seed={5} hold={t >= F(9, 0.5) && hand < 1 ? <Keys /> : undefined} />
          <Person x={560 + 120 * dIn} y={985} look={DAD} mood={won ? "happy" : "determined"} t={t} p={dIn < 1 ? pose(walk(t), { turn: 0.6 }) : pose("holdUp", { turn: 0.5, aR: 110 })} lookX={0.7} {...say(t, "DAD")} seed={8} s={1.04} hold={dIn >= 1 && !won ? <g transform="scale(1.2)"><PhoneUp /></g> : undefined} />
          <Person x={960} y={985} look={YOU} mood={won ? "laugh" : "worried"} t={t} p={won && t < S(9) ? pose("cheer") : hand >= 1 ? pose("holdUp", { turn: -0.3, aR: 168 }) : pose({ turn: 0.3 })} lookX={0.7} {...say(t, "YOU")} seed={1} hold={hand >= 1 ? <Keys /> : undefined} />
          <Person x={850} y={985} look={AVA} mood={won ? (t >= S(11) ? "love" : "laugh") : "worried"} t={t} p={won && t < S(9) ? pose("cheer") : pose({ turn: 0.4 })} lookX={0.7} {...say(t, "AVA")} seed={3} />
        </Gym>
      </VFrame>
      {t < E(8) && <Label t={t} at={S(8) + 0.2} y={1240} text="AVA'S DAD" bg="#FF8A8A" />}
      <Confetti t={t} from={STEPS()[3]} />
      {won && t < S(10) && <BigWord t={t} at={STEPS()[3]} text="$10,000" c="#6BFFA6" top={1130} size={190} />}
      {t >= F(9, 0.95) && t < S(11) && <Label t={t} at={F(9, 0.95)} y={1240} text="MAX'S CAR KEYS" bg="#FFD86B" />}
    </AbsoluteFill>
  );
};
// 12-13: the end: you, Ava and the keys in front of Max's car; a question for the comments
const End: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(960, 600, 1.42), C(960, 595, 1.5)]], t1)}>
      <Gym t={t} cheer>
        <MaxCar t={t} won sign={false} />
        <Person x={1010} y={985} look={YOU} mood="happy" t={t} p={pose("holdUp", { turn: -0.3, aR: 120 })} flip lookX={0.6} {...say(t, "YOU")} seed={1} hold={<Keys />} />
        <Person x={900} y={985} look={AVA} mood="love" t={t} p={pose({ turn: 0.4 })} lookX={0.6} seed={3} />
      </Gym>
    </VFrame>
    <Confetti t={t + 3} from={0} />
    <div style={{ position: "absolute", top: 340, left: 50, right: 50, display: "flex", gap: 30, fontFamily: font, fontWeight: 900, transform: `scale(${Math.min(1, pop(t, 0.3))})` }}>
      {([["KEEP THE CAR", "#6BFFA6"], ["GIVE IT BACK", "#FF6B6B"]] as const).map(([l, c]) => <div key={l} style={{ flex: 1, padding: "22px 10px", borderRadius: 30, background: "rgba(11,14,26,0.92)", border: `6px solid ${c}`, textAlign: "center", fontSize: 58, color: "#FFFFFF", lineHeight: 1.0 }}>{l}</div>)}
    </div>
    <Pill t={t} at={0.5} text="WHAT WOULD YOU DO? 👇" top={600} c="#FFE14A" size={50} />
    {t >= S(13) && <BigWord t={t} at={S(13)} text="THE END" c="#FFE14A" top={1180} size={120} />}
    <Follow t={t} at={F(13, 0.5)} text="+ Follow for the next story" top={1380} />
  </AbsoluteFill>
);

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, recap: Recap, make: Make, prom: Prom, sale: Sale, win: Win, end: End };
export const Short: React.FC = () => (
  <VShell titles={{}} timeline={TL} name="hundred12" shots={shots} colors={{ THEO: "#FFB37A", YOU: "#7FE3DD", AVA: "#C9B0FF", MAX: "#FFE14A", DAD: "#FF8A8A" }} bg="#2E1F4A"
    hud={(t, scene) => ["hook", "recap", "make"].includes(scene)
      ? <TopCounter t={t} label="RINGS MADE (GOAL: 1,000)" value={rings(t)} unit="" moving={t > S(2) + 0.3 && t < RING_DONE() + 0.2} c="#FFD86B" />
      : <TopCounter t={t} label="GOAL: $10,000 BY PROM" value={money(t)} moving={STEPS().some((s) => t >= s - 0.1 && t < s + 0.3)} />} />
);
