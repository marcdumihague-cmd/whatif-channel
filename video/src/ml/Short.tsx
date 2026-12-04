// Lion-account series "Locked in the Mall Overnight With My Crush", Part 1 (1080x1920, full screen).
// Its own cast (Kai, Lily, the night guard) and its own set: a mall at night. Rules: payoff + text hook in frame 1,
// a new place every few seconds (entrance, food court, fountain, balcony, camera room), every line over action,
// the vote rides the last shot.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/mall1/timeline.json";
import lips from "../../public/mall1/lips.json";
import { pop, ease } from "../ll/kit";
import { keys, Person, pose, walk, Mood, Tag, Look, font, Layer, Grad, Bloom, Dust, World, rnd } from "../v2/kit";
import { lines, at, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { BigWord } from "../v2/shortkit";
import { PhoneUp, T } from "../tw/sets";

const TL = timeline as Timeline;
const { S, E, F, say } = lines(TL, lips);
export const DURATION = TL.duration;

const base = { pants: "#2B2F45", shoes: "#F2F4F8", iris: "#6B4A2E" };
const KAI: Look = { ...base, skin: "#E9B694", hair: "#B8762E", hairStyle: "messy", top: "#E2513F", outfit: "hoodie" };
const LILY: Look = { ...base, skin: "#C98B62", hair: "#1D1614", hairStyle: "pony", top: "#F5C431", outfit: "jacket", under: "#FFFFFF", lashes: true, pants: "#3A4868" };
const GUARD: Look = { ...base, skin: "#E2A27A", hair: "#6D6F78", hairStyle: "buzz", beard: "#6D6F78", top: "#24305A", outfit: "jacket", under: "#9FB0D8", tall: 1.08, pants: "#1B2140", shoes: "#15161F" };

// clock in the corner: 10:10 PM at the start, a minute every ~4 s
const Clock: React.FC<{ t: number }> = ({ t }) => {
  const m = 10 + Math.floor(t / 4), hh = 10 + Math.floor(m / 60), mm = m % 60;
  return (
    <div style={{ position: "absolute", top: 90, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ padding: "12px 34px", borderRadius: 26, background: "rgba(11,14,26,0.85)", border: "5px solid #8FB7FF", fontFamily: font, fontWeight: 900, fontSize: 52, color: "#FFFFFF" }}>
        <span style={{ color: "#FF6B6B" }}>●</span> LOCKED IN · {hh}:{String(mm).padStart(2, "0")} PM
      </div>
      <div style={{ position: "absolute", top: 92, fontFamily: font, fontWeight: 700, fontSize: 28, color: "#FFFFFF", opacity: 0.55 }}>@lockedin.animatedstories</div>
    </div>
  );
};

// ---------- the mall at night ----------
const STORES: [string, string][] = [["PIZZA", "#FF8A3C"], ["SNEAKERS", "#4ADFFF"], ["GAMES", "#B46BFF"], ["SHADES", "#FF5FA8"]];
const Store: React.FC<{ i: number; t: number; lit: number }> = ({ i, t, lit }) => {
  const [name, c] = STORES[i], x = -170 + i * 540, flick = name === "GAMES" ? 0.75 + 0.25 * Math.sin(t * 9) : 1;
  return (
    <g>
      <rect x={x} y={410} width={500} height={480} fill="#141936" />
      <Grad id={`st${i}`} x={x + 20} y={520} w={460} h={360} from={c} to="#141936" o={0.12 + 0.3 * lit} />
      {name === "PIZZA" && <g><rect x={x + 60} y={720} width={380} height={160} rx={10} fill="#5A3A2A" />{[0, 1, 2].map((k) => <g key={k} transform={`translate(${x + 130 + k * 120} 705)`}><ellipse rx={50} ry={16} fill="#F2B640" /><ellipse rx={42} ry={12} fill="#E0603C" /></g>)}</g>}
      {name === "SNEAKERS" && [0, 1, 2].map((r) => <g key={r}><rect x={x + 50} y={580 + r * 100} width={400} height={10} fill="#3A4570" />{[0, 1, 2, 3].map((k) => <path key={k} transform={`translate(${x + 100 + k * 95} ${578 + r * 100})`} d="M -30 0 L -30 -22 Q -10 -26 0 -14 L 30 -8 Q 34 0 30 0 Z" fill={["#FFFFFF", "#FF5F5F", "#4ADFFF", "#F5C431"][(k + r) % 4]} />)}</g>)}
      {name === "GAMES" && [0, 1, 2].map((k) => <g key={k} transform={`translate(${x + 100 + k * 150} 600)`}><rect x={-50} y={0} width={100} height={280} rx={10} fill="#2A1F55" /><rect x={-38} y={20} width={76} height={70} rx={6} fill={c} opacity={0.5 * flick + 0.2} /></g>)}
      {name === "SHADES" && [0, 1].map((k) => <g key={k} transform={`translate(${x + 170 + k * 170} 880)`}><rect x={-6} y={-100} width={12} height={100} fill="#C9C2D6" /><ellipse cx={0} cy={-200} rx={46} ry={110} fill="#D8D0E4" /><circle cx={0} cy={-330} r={34} fill="#D8D0E4" /><rect x={-30} y={-340} width={60} height={14} rx={6} fill="#1B1E2B" /></g>)}
      <rect x={x} y={410} width={500} height={480} fill="none" stroke="#3A4570" strokeWidth={14} />
      <rect x={x + 90} y={426} width={320} height={80} rx={16} fill="#0B0E1A" />
      <Bloom x={x + 250} y={466} r={220} color={c} o={0.5 * flick} />
      <T x={x + 250} y={486} s={56} w={900} c={c} o={flick}>{name}</T>
    </g>
  );
};
type MallProps = { t: number; children?: React.ReactNode; lit?: number; shift?: number; fountain?: boolean; upstairs?: React.ReactNode; fg?: React.ReactNode; far?: React.ReactNode };
const Mall: React.FC<MallProps> = ({ t, children, lit = 0.3, shift = 0, fountain, upstairs, fg, far }) => (
  <>
    <Layer d={0.6} blur={2}>
      <Grad id="mallW" x={-200} y={0} w={2320} h={1000} from="#121738" to="#252B5C" />
      {/* skylight with the moon */}
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-180 + i * 290} y={-20} width={270} height={110} fill="#0A0E28" stroke="#3A4570" strokeWidth={8} />)}
      <circle cx={1480} cy={40} r={38} fill="#F4F0D8" /><Bloom x={1480} y={40} r={200} color="#DDE6FF" o={0.4} />
      {/* upper floor + glass railing */}
      {Array.from({ length: 6 }, (_, i) => <g key={i}><rect x={-190 + i * 380} y={130} width={340} height={200} fill="#181E44" /><rect x={-150 + i * 380} y={146} width={260} height={40} rx={8} fill="#0B0E1A" /><T x={-20 + i * 380} y={176} s={26} c={["#8FB7FF", "#FFB37A", "#6BFFA6"][i % 3]} o={0.7}>{["BOOKS", "TOYS", "PHONES", "CANDY", "SPORTS", "MUSIC"][i]}</T></g>)}
      <rect x={-200} y={330} width={2320} height={14} fill="#5A6698" />
      <rect x={-200} y={344} width={2320} height={56} fill="#8FB7FF" opacity={0.12} />
      <rect x={-200} y={398} width={2320} height={10} fill="#3A4570" />
      {upstairs}
      <g transform={`translate(${shift} 0)`}>{STORES.map((_, i) => <Store key={i} i={i} t={t} lit={lit} />)}</g>
      {/* emergency ceiling lights */}
      {[300, 960, 1620].map((x) => <g key={x}><rect x={x - 60} y={404} width={120} height={10} rx={4} fill="#FFF6D8" opacity={0.3 + lit} /></g>)}
      {far}
    </Layer>
    <Layer>
      <Grad id="mallF" x={-200} y={880} w={2320} h={220} from="#2A3062" to="#141936" />
      {Array.from({ length: 12 }, (_, i) => <line key={i} x1={-200 + i * 220} y1={880} x2={-600 + i * 300} y2={1100} stroke="#8FB7FF" strokeWidth={3} opacity={0.12} />)}
      {STORES.map(([, c], i) => <ellipse key={i} cx={80 + i * 540} cy={940} rx={200} ry={20} fill={c} opacity={0.1} />)}
      {fountain && <Fountain t={t} />}
      {children}
    </Layer>
    <Layer d={1.25} blur={4}>{fg}<Dust t={t} n={10} o={0.25} color="#BFD4FF" /></Layer>
  </>
);
// the wishing fountain: coins twinkle, water arcs move
const Fountain: React.FC<{ t: number }> = ({ t }) => (
  <g transform="translate(960 930)">
    <ellipse cx={0} cy={0} rx={330} ry={56} fill="#5A6698" />
    <ellipse cx={0} cy={-6} rx={300} ry={44} fill="#2F6FA8" />
    {Array.from({ length: 40 }, (_, i) => <ellipse key={i} cx={(rnd(i) - 0.5) * 520} cy={-6 + (rnd(i + 40) - 0.5) * 60} rx={8} ry={4} fill="#F5C431" opacity={0.55 + 0.45 * Math.sin(t * 4 + i)} />)}
    <rect x={-24} y={-200} width={48} height={190} rx={10} fill="#8A96C8" />
    {[-1, 1].map((s) => [0, 1, 2].map((k) => { const ph = (t * 1.2 + k / 3) % 1; return <circle key={`${s}${k}`} cx={s * ph * 160} cy={-200 + Math.pow(ph * 2 - 0.4, 2) * 110 - 40} r={10 - ph * 4} fill="#BFE4FF" opacity={0.8 - ph * 0.5} />; }))}
    <path d="M -330 0 Q -330 50 0 56 Q 330 50 330 0 L 330 30 Q 330 80 0 86 Q -330 80 -330 30 Z" fill="#46507E" />
    <Tag t={t} at={0} x={0} y={-250} text="WISHING FOUNTAIN" bg="#8FB7FF" size={30} rot={0} />
  </g>
);
// the entrance: glass doors onto the parking lot, a steel shutter down in front of them
const Entrance: React.FC<{ t: number; rattle: number }> = ({ t, rattle }) => (
  <g transform={`translate(${Math.sin(t * 60) * 4 * rattle} 0)`}>
    <rect x={560} y={380} width={800} height={510} fill="#0A0E28" />
    <rect x={580} y={400} width={760} height={490} fill="#1B2A55" />
    <circle cx={700} cy={470} r={10} fill="#FFF6D8" /><Bloom x={700} y={470} r={120} color="#FFE9B8" o={0.5} />
    <rect x={697} y={470} width={6} height={420} fill="#3A4570" />
    {Array.from({ length: 21 }, (_, i) => <rect key={i} x={560} y={380 + i * 24} width={800} height={20} fill={i % 2 ? "#8A93B0" : "#9AA3C0"} />)}
    <rect x={560} y={870} width={800} height={20} fill="#5A6380" />
    <rect x={820} y={560} width={280} height={110} rx={10} fill="#D9434F" stroke="#0B0E1A" strokeWidth={6} />
    <T x={960} y={610} s={44} w={900}>CLOSED</T><T x={960} y={650} s={28}>OPENS 10 AM</T>
    <rect x={720} y={320} width={480} height={56} rx={10} fill="#0B0E1A" /><T x={960} y={360} s={34} w={900} c="#6BFFA6">MAIN ENTRANCE</T>
  </g>
);
const Flashlight: React.FC = () => <g transform="rotate(-20)"><rect x={-10} y={-50} width={20} height={50} rx={5} fill="#2A2F3A" /><rect x={-14} y={-60} width={28} height={14} rx={4} fill="#5A6380" /></g>;
// a cone of torchlight from the balcony down to the floor
const Beam: React.FC<{ from: [number, number]; to: number; o?: number }> = ({ from, to, o = 1 }) => (
  <g opacity={o}>
    <defs><linearGradient id="beamG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF4C2" stopOpacity={0.85} /><stop offset="1" stopColor="#FFF4C2" stopOpacity={0.3} /></linearGradient></defs>
    <path d={`M ${from[0]} ${from[1]} L ${to - 190} 1000 L ${to + 190} 1000 Z`} fill="url(#beamG)" />
    <ellipse cx={to} cy={990} rx={200} ry={34} fill="#FFF4C2" opacity={0.4} />
  </g>
);
const PartBadge: React.FC<{ t: number }> = ({ t }) => t > 3 ? null : (
  <div style={{ position: "absolute", top: 225, left: 36, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 1</div>
);
const HookText: React.FC<{ t: number }> = ({ t }) => t > 3 ? null : (
  <div style={{ position: "absolute", top: 380, left: 50, right: 50, padding: "24px 10px 28px", borderRadius: 36, background: "rgba(11,14,26,0.92)", border: "6px solid #8FB7FF", textAlign: "center", fontFamily: font, fontWeight: 900, lineHeight: 1.0, opacity: t > 2.7 ? (3 - t) / 0.3 : 1 }}>
    <div style={{ fontSize: 84, color: "#FFFFFF" }}>LOCKED IN THE MALL</div>
    <div style={{ fontSize: 92, color: "#FF8AB8", marginTop: 8 }}>WITH MY CRUSH</div>
  </div>
);
const grade = { filter: "saturate(1.1)", tint: "#4A5CFF", tintO: 0.16 };

// 0-3: the shutter is down. Lily rattles it, turns: "phone?" Kai's phone: 3%, dies. "Amazing."
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(900, 560, 1.6), C(900, 560, 1.8)], [S(1) - 0.1, C(1060, 520, 2.6), C(1060, 510, 2.9)], [S(2) - 0.1, C(860, 540, 2.4), C(860, 530, 2.7)], [S(3) - 0.1, C(940, 560, 1.9)]], t1);
  const dead = t > F(2, 0.7);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...grade}>
        <Mall t={t} far={<Entrance t={t} rattle={t < S(1) ? 1 : 0} />}>
          <Person x={1060} y={985} look={LILY} mood={at<Mood>(t, [[0, "worried"], [S(1), "nervous"], [S(3), "deadpan"]])} t={t} p={t < S(1) ? pose("holdUp", { aR: 150 + Math.sin(t * 30) * 6, turn: 0.2 }) : t >= S(3) ? pose("facepalm", { turn: -0.5 }) : pose("hips", { turn: -0.5 })} flip={t >= S(1)} lookX={0.7} {...say(t, "LILY")} seed={4} />
          <Person x={820} y={985} look={KAI} mood={at<Mood>(t, [[0, "shocked"], [S(1), "nervous"], [F(2, 0.7), "shocked"], [S(3), "nervous"]])} t={t} p={pose(t >= S(2) && t < S(3) ? "holdUp" : "stand", { turn: 0.5, aR: t >= S(2) && t < S(3) ? 120 : undefined })} lookX={0.7} {...say(t, "KAI")} seed={1}
            hold={t >= S(2) && t < S(3) ? <g transform="translate(0 -8) rotate(10)"><PhoneUp glow={!dead} /></g> : undefined} />
          <Tag t={t} at={F(2, 0.15)} until={F(2, 0.7)} x={960} y={470} text="3%" bg="#FF6B6B" size={40} />
          <Tag t={t} at={F(2, 0.7)} until={S(3)} x={960} y={470} text="DEAD" bg="#3A3F55" fg="#FFFFFF" size={40} />
        </Mall>
      </VFrame>
      <PartBadge t={t} />
      <HookText t={t} />
    </AbsoluteFill>
  );
};
// 4-6: Kai walks into the food court (every store still lit, nobody there), Lily runs to the pizza counter
const Food: React.FC<ShotProps> = ({ t, t1 }) => {
  const w = ease(t, S(4), E(4));
  const cam = cuts(t, [[0, C(960, 600, 1.42), C(960, 600, 1.6)], [S(5) - 0.1, C(780, 540, 2.4), C(780, 530, 2.7)], [S(6) - 0.1, C(900, 560, 2.0), C(900, 550, 2.3)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...grade}>
        <Mall t={t} lit={0.6} shift={830}>
          <Person x={1180 - w * 200} y={985} look={KAI} mood={t >= S(6) ? "laugh" : "smug"} t={t} p={w > 0 && w < 1 ? pose(walk(t), { turn: -0.5 }) : pose(t >= S(6) ? "cheer" : "stand", { turn: -0.5 })} flip lookX={0.7} {...say(t, "KAI")} seed={1} />
          <Person x={t >= S(5) ? 780 : 1040 - w * 160} y={985} look={LILY} mood={t >= S(5) ? "laugh" : "nervous"} t={t} p={t >= S(5) ? pose("holdUp", { turn: 0.4, aR: 110 }) : w > 0 && w < 1 ? pose(walk(t), { turn: -0.5 }) : pose({ turn: -0.5 })} flip={t < S(5)} lookX={0.7} {...say(t, "LILY")} seed={4}
            hold={t >= S(5) ? <path d="M -6 -10 L 40 -60 Q 50 -40 30 -10 Z" fill="#F2B640" stroke="#C97A2A" strokeWidth={4} /> : undefined} />
          {t >= S(6) && <Tag t={t} at={S(6)} x={1000} y={470} text="FREE" bg="#6BFFA6" size={56} rot={-6} />}
        </Mall>
      </VFrame>
    </AbsoluteFill>
  );
};
// 7-11: the fountain full of coins ($500?), Kai reaches in, Lily stops him, throws one coin and wishes; "Not telling."
const FountainShot: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(960, 640, 1.6), C(960, 660, 2.0)], [S(8) - 0.1, C(800, 560, 2.6)], [S(9) - 0.1, C(1120, 540, 2.4), C(1120, 530, 2.7)], [S(10) - 0.1, C(940, 580, 1.8)], [S(11) - 0.1, C(1120, 520, 3.0), C(1120, 510, 3.4)]], t1);
  const toss = (t - F(9, 0.6)) / 0.7;
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...grade}>
        <Mall t={t} fountain lit={0.4}>
          <Person x={780} y={985} look={KAI} mood={at<Mood>(t, [[0, "shocked"], [S(8), "smug"], [S(9), "nervous"], [S(10), "happy"], [S(11), "love"]])} t={t} p={t >= S(8) && t < S(9) ? pose("reach", { turn: 0.5, aR: 60 }) : pose({ turn: 0.5 })} lookX={0.7} {...say(t, "KAI")} seed={1} />
          <Person x={1120} y={985} look={LILY} mood={at<Mood>(t, [[0, "shocked"], [S(9), "angry"], [F(9, 0.55), "love"], [S(11), "smug"]])} t={t} p={at(t, [[0, pose("point", { turn: -0.5 })], [S(8), pose("hips", { turn: -0.5 })], [S(9), pose("point", { turn: -0.5 })], [F(9, 0.55), pose("holdUp", { turn: -0.5 })], [S(10), pose("hold", { turn: -0.5 })]])} flip lookX={0.7} {...say(t, "LILY")} seed={4} />
          {toss > 0 && toss < 1 && <circle cx={1080 - toss * 140} cy={600 + Math.pow(toss * 2 - 0.6, 2) * 300 - 110} r={12} fill="#F5C431" stroke="#9A6E1A" strokeWidth={3} />}
          {t >= S(11) && [0, 1, 2].map((i) => <path key={i} transform={`translate(${960 + Math.sin(t * 2 + i * 2) * 120} ${560 - ((t * 60 + i * 70) % 210)}) scale(1.4)`} d="M 0 8 C -14 -4 -8 -16 0 -9 C 8 -16 14 -4 0 8 Z" fill="#FF6B9A" opacity={0.85} />)}
        </Mall>
      </VFrame>
      {t < S(8) && <BigWord t={t} at={F(7, 0.55)} text="$500?" c="#FFE14A" top={360} size={170} />}
    </AbsoluteFill>
  );
};
// 12-13: torchlight from the balcony, the guard shouts; Lily grabs Kai's hand
const Guard: React.FC<ShotProps> = ({ t, t1 }) => {
  const sweep = 1500 - ease(t, S(12), E(12) + 0.6) * 380;
  const cam = cuts(t, [[0, C(1180, 600, 2.0), C(1180, 590, 2.2)], [F(12, 0.75), C(1000, 600, 1.6)], [S(13) - 0.1, C(960, 640, 2.6), C(960, 640, 3.0)]], t1);
  const grab = ease(t, S(13), F(13, 0.4));
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...grade}>
        <Mall t={t} fountain={t >= F(12, 0.75)} lit={0.2} upstairs={t >= F(12, 0.75) && <Person x={1300} y={340} look={GUARD} mood="angry" t={t} s={0.75} p={pose("holdUp", { turn: -0.3, aR: 110 })} flip {...say(t, "GUARD")} seed={9} hold={<Flashlight />} />}
          fg={t >= F(12, 0.75) && <Beam from={[1440, 360]} to={sweep} />}>
          {t < F(12, 0.75) && <g>
            <Person x={1180} y={985} look={GUARD} mood="angry" t={t} p={pose("holdUp", { turn: -0.3, aR: 100 })} flip {...say(t, "GUARD")} seed={9} hold={<Flashlight />} />
            <rect x={700} y={800} width={1000} height={200} fill="#8FB7FF" opacity={0.25} /><rect x={700} y={790} width={1000} height={16} rx={6} fill="#C9D4F0" />
            <path d="M 1100 600 L 700 1100 L 1060 1100 Z" fill="#FFF4C2" opacity={0.35} />
          </g>}
          {t >= F(12, 0.75) && <><Person x={1000 - grab * 40} y={985} look={KAI} mood={t >= S(13) ? "love" : "shocked"} t={t} p={pose(t >= S(13) ? { turn: 0.4 } : { turn: 0.3, aL: 30, aR: 30, eR: 40 })} lookX={0.7} {...say(t, "KAI")} seed={1} />
          <Person x={1150 - grab * 60} y={985} look={LILY} mood={t >= S(13) ? "nervous" : "shocked"} t={t} p={t >= S(13) ? pose("reach", { turn: -0.3, aR: 40 + grab * 20 }) : pose("holdBoth", { turn: -0.3 })} flip lookX={0.7} seed={4} /></>}
          {t >= F(13, 0.45) && <Tag t={t} at={F(13, 0.45)} x={1030} y={620} text="♥" bg="#FF6B9A" size={60} rot={0} />}
        </Mall>
      </VFrame>
    </AbsoluteFill>
  );
};
// 14: the guard's camera screen: CAM 4, two kids by the fountain... and a dark shape behind them. 15: they turn.
const Cctv: React.FC<{ t: number; t0: number }> = ({ t, t0 }) => {
  const z = 1.25 + (t - t0) * 0.06, shape = ease(t, F(14, 0.55), F(14, 0.8));
  return (
    <AbsoluteFill style={{ background: "#0B0E1A" }}>
      <div style={{ position: "absolute", left: 40, right: 40, top: 600, height: 580, borderRadius: 28, border: "14px solid #2A2F3A", overflow: "hidden", background: "#000" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: "scale(0.5146)", transformOrigin: "0 0", filter: "grayscale(1) contrast(1.3) brightness(1.1) sepia(0.4) hue-rotate(60deg)" }}>
          <World cam={C(1080, 640, z)}>
            <Mall t={t} fountain lit={0.2}>
              <Person x={890} y={985} look={KAI} mood="neutral" t={t} p={pose({ turn: 0.4 })} lookX={0.7} seed={1} />
              <Person x={1020} y={985} look={LILY} mood="neutral" t={t} p={pose("reach", { turn: -0.3, aR: 50 })} flip lookX={0.7} seed={4} />
              <g opacity={shape} transform="translate(1250 990)"><ellipse cx={0} cy={-210} rx={70} ry={190} fill="#05060C" /><circle cx={0} cy={-420} r={52} fill="#05060C" /><circle cx={-16} cy={-424} r={6} fill="#FFFFFF" /><circle cx={16} cy={-424} r={6} fill="#FFFFFF" /><rect x={-120} y={-500} width={240} height={520} rx={14} fill="none" stroke="#FFFFFF" strokeWidth={8} opacity={Math.sin(t * 8) > -0.3 ? 1 : 0.3} /></g>
            </Mall>
          </World>
        </div>
        <div style={{ position: "absolute", left: 30, top: 24, fontFamily: "monospace", fontWeight: 900, fontSize: 52, color: "#FFFFFF" }}>CAM 4</div>
        <div style={{ position: "absolute", right: 30, top: 24, fontFamily: "monospace", fontWeight: 900, fontSize: 52, color: "#FF4B4B", opacity: Math.sin(t * 6) > 0 ? 1 : 0.2 }}>● REC</div>
        <div style={{ position: "absolute", left: 30, bottom: 20, fontFamily: "monospace", fontSize: 40, color: "#FFFFFF" }}>FOUNTAIN · 10:{String(10 + Math.floor(t / 4)).padStart(2, "0")} PM</div>
      </div>
    </AbsoluteFill>
  );
};
const Twist: React.FC<ShotProps> = ({ t, t0, t1 }) => {
  if (t < S(15) - 0.1) return <Cctv t={t} t0={t0} />;
  const turn = ease(t, S(15), E(15));
  const cam = cuts(t, [[S(15) - 0.1, C(1000, 560, 2.4), C(1000, 560, 2.8)], [S(16) - 0.1, C(960, 600, 1.42), C(960, 600, 1.55)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...grade}>
        <Mall t={t} fountain lit={0.15} far={<g opacity={0.5 + 0.3 * Math.sin(t * 2)}><circle cx={1200} cy={640} r={6} fill="#FFFFFF" /><circle cx={1222} cy={640} r={6} fill="#FFFFFF" /></g>}>
          <Person x={900} y={985} look={KAI} mood={t >= S(16) ? "determined" : "shocked"} t={t} p={pose({ turn: 0.5 - turn })} lookX={0.7} {...say(t, "KAI")} seed={1} />
          <Person x={1060} y={985} look={LILY} mood="shocked" t={t} p={pose("holdBoth", { turn: -0.5 + turn })} flip={turn < 0.5} lookX={0.7} {...say(t, "LILY")} seed={4} />
        </Mall>
      </VFrame>
      {t >= S(16) - 0.1 && <div style={{ position: "absolute", left: 50, right: 50, top: 360, padding: "22px 10px", borderRadius: 30, background: "rgba(11,14,26,0.92)", border: "6px solid #FFE14A", textAlign: "center", fontFamily: font, fontWeight: 900, fontSize: 64, lineHeight: 1.05, color: "#FFFFFF", transform: `scale(${Math.min(1, pop(t, S(16)))})` }}>
        TOP COMMENT<br /><span style={{ color: "#FFE14A" }}>DECIDES WHAT'S NEXT</span>
      </div>}
      {/* a small Instagram-style follow button under the vote box: one quiet nudge, at the moment viewers decide */}
      {t >= S(16) + 0.9 && <div style={{ position: "absolute", left: 0, right: 0, top: 560, display: "flex", justifyContent: "center", transform: `translateY(${Math.sin(t * 3) * 6}px) scale(${Math.min(1, pop(t, S(16) + 0.9))})` }}>
        <div style={{ padding: "12px 34px", borderRadius: 18, background: "#0095F6", fontFamily: font, fontWeight: 800, fontSize: 40, color: "#FFFFFF", boxShadow: "0 6px 0 rgba(0,0,0,0.3)" }}>+ Follow for Part 2</div>
      </div>}
    </AbsoluteFill>
  );
};

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, food: Food, fountain: FountainShot, guard: Guard, twist: Twist, end: Twist };
export const Short: React.FC = () => (
  <VShell titles={{ food: "THE FOOD COURT", fountain: "THE FOUNTAIN", guard: "UPSTAIRS", twist: "CAMERA 4" }} timeline={TL} name="mall1" shots={shots} colors={{ KAI: "#FFB37A", LILY: "#FFE14A", GUARD: "#8FB7FF" }} bg="#1E2558"
    hud={(t) => <Clock t={t} />} />
);

// profile picture for the lion account's series (1080x1080): Kai and Lily in the dark mall under a neon sign
export const Avatar: React.FC = () => (
  <AbsoluteFill style={{ background: "#121738" }}>
    <div style={{ position: "absolute", left: -420, top: 0, width: 1920, height: 1080 }}><World cam={C(960, 640, 2.3)}>
      <Mall t={1} fountain lit={0.5}>
        <Person x={850} y={985} look={KAI} mood="shocked" t={1} p={pose({ turn: 0.4 })} lookX={0.7} seed={1} />
        <Person x={1070} y={985} look={LILY} mood="smug" t={1} p={pose("hips", { turn: -0.4 })} flip lookX={0.7} seed={4} />
      </Mall>
    </World></div>
    <div style={{ position: "absolute", top: 760, left: 0, right: 0, textAlign: "center", fontFamily: font, fontWeight: 900, fontSize: 140, color: "#FF8AB8", WebkitTextStroke: "16px #0B0E1A", paintOrder: "stroke fill", textShadow: "0 0 40px #FF5FA8" }}>LOCKED IN</div>
  </AbsoluteFill>
);
