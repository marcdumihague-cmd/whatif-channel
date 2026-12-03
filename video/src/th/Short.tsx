// Standalone Short: "What If Your Crush's Thoughts Paid You $100?" (1080x1920, full screen). Built on the 2026-12-03
// rules: payoff + text hook in frame 1, a second example instead of a rule line, a new place every few seconds
// (hallway, cafeteria, library, school steps), every line over action, no end card (the vote rides the last shot).
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/thoughts/timeline.json";
import lips from "../../public/thoughts/lips.json";
import { pop, ease } from "../ll/kit";
import { keys, Person, pose, walk, Mood, Tag, YOU, THEO, AVA, extra, Look, font, Layer, Grad, Dust } from "../v2/kit";
import { lines, at, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { PlusMoney, TopCounter, BigWord } from "../v2/shortkit";
import { Hallway, Cafeteria, Street, LunchTable } from "../tw/sets";

const TL = timeline as Timeline;
const { S, E, F, say } = lines(TL, lips);
export const DURATION = TL.duration;
const KYLE: Look = { ...extra(7) };
const cash = (t: number) => keys(t, [[0.3, 0], [0.9, 100], [F(2, 0.3), 100], [F(2, 0.7), 200], [S(4), 200], [E(5), 2300], [S(7), 2300], [E(8), 9600], [F(14, 0.5), 9600], [F(14, 0.75), 9700]]);

// a thought bubble in screen space (it never zooms with the camera, so it always fits): pops in above the head
const Thought: React.FC<{ t: number; at: number; until?: number; x?: number; y?: number; text: string; w?: number; c?: string }> = ({ t, at, until = 1e9, text, c = "#FFFFFF" }) => {
  if (t < at || t > until) return null;
  const k = Math.min(1, pop(t, at));
  return (
    <div style={{ position: "absolute", top: 640, left: 80, right: 80, transform: `scale(${k})`, transformOrigin: "50% 100%" }}>
      <div style={{ padding: "26px 30px", borderRadius: 90, background: c, border: "7px solid #0B0E1A", textAlign: "center", fontFamily: font, fontWeight: 900, fontSize: 58, lineHeight: 1.1, color: "#0B0E1A", boxShadow: "0 14px 0 rgba(0,0,0,0.25)" }}>{text}</div>
      <div style={{ position: "absolute", left: "58%", top: "100%", marginTop: 10, width: 34, height: 34, borderRadius: 17, background: c, border: "6px solid #0B0E1A" }} />
      <div style={{ position: "absolute", left: "63%", top: "100%", marginTop: 54, width: 20, height: 20, borderRadius: 10, background: c, border: "5px solid #0B0E1A" }} />
    </div>
  );
};
const Library: React.FC<{ t: number; children: React.ReactNode }> = ({ t, children }) => (
  <>
    <Layer d={0.6} blur={2}>
      <Grad id="libW" x={-200} y={0} w={2320} h={1000} from="#E8D9B8" to="#D6C29A" />
      {Array.from({ length: 6 }, (_, s) => <g key={s} transform={`translate(${-100 + s * 360} 120)`}>
        <rect x={0} y={0} width={320} height={640} fill="#7A5534" />
        {Array.from({ length: 5 }, (_, r) => <g key={r} transform={`translate(14 ${20 + r * 124})`}>
          {Array.from({ length: 11 }, (_, b) => <rect key={b} x={b * 26} y={(b * 7 + r * 3 + s) % 3 * 6} width={22} height={100 - ((b * 7 + r * 3 + s) % 3) * 6} rx={3} fill={["#C2464E", "#2F5DD0", "#3BA55C", "#E8B04A", "#8A4FD0", "#1F8A8A"][(b + r + s) % 6]} />)}
          <rect x={-14} y={100} width={320} height={14} fill="#5A3A22" /></g>)}
      </g>)}
      <text x={960} y={90} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={54} fill="#5A3A22">LIBRARY · QUIET PLEASE</text>
    </Layer>
    <Layer><Grad id="libF" x={-200} y={780} w={2320} h={320} from="#9A6E48" to="#7A5434" />{children}</Layer>
    <Layer d={1.25} blur={4}><Dust t={t} n={12} /></Layer>
  </>
);
const Book: React.FC = () => <g transform="translate(0 -10)"><rect x={-40} y={-30} width={80} height={56} rx={4} fill="#2F5DD0" /><rect x={-2} y={-30} width={4} height={56} fill="#1B3A8A" /></g>;
const Text: React.FC<{ t: number }> = ({ t }) => t > 3 ? null : (
  <div style={{ position: "absolute", top: 300, left: 50, right: 50, padding: "24px 10px 28px", borderRadius: 36, background: "rgba(11,14,26,0.92)", border: "6px solid #FFE14A", textAlign: "center", fontFamily: font, fontWeight: 900, lineHeight: 1.0, opacity: t > 2.7 ? (3 - t) / 0.3 : 1 }}>
    <div style={{ fontSize: 88, color: "#FFFFFF", WebkitTextStroke: "14px #0B0E1A", paintOrder: "stroke fill" }}>HER THOUGHTS</div>
    <div style={{ fontSize: 96, color: "#6BFFA6", WebkitTextStroke: "14px #0B0E1A", paintOrder: "stroke fill", marginTop: 8 }}>= $100 EACH</div>
  </div>
);

// 0-3: hallway. Frame 1: Ava smiling, a thought bubble, +$100 already popping. "Nice shoes" / "hideous" (second example)
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1150, 520, 2.4), C(1150, 510, 2.7)], [S(1) - 0.1, C(980, 600, 1.42)], [S(2) - 0.1, C(1150, 520, 2.6), C(1150, 510, 2.9)], [S(3) - 0.1, C(800, 560, 2.2)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)">
        <Hallway t={t}>
          <Person x={1150} y={985} look={AVA} mood={t < S(2) ? "happy" : "deadpan"} t={t} p={pose("hold", { turn: -0.5 })} flip lookX={0.7} lookY={t >= S(1) && t < S(2) ? 0.8 : 0} {...say(t, "AVA")} seed={3} />
          <Person x={800} y={985} look={YOU} mood={at<Mood>(t, [[0, "shocked"], [S(1), "happy"], [S(2), "shocked"], [S(3), "smug"]])} t={t} p={pose(t >= S(3) ? "holdUp" : "stand", { turn: 0.5, aR: 120 })} lookX={0.7} seed={1} hold={t >= S(3) ? <g transform="rotate(-14)"><rect x={-46} y={-62} width={92} height={42} rx={4} fill="#7BC98A" stroke="#2F7A4A" strokeWidth={4} /></g> : undefined} />
          {t >= S(3) && <Person x={600} y={985} look={THEO} mood="shocked" t={t} p={pose("point", { turn: 0.5 })} lookX={0.7} {...say(t, "THEO")} seed={2} />}
        </Hallway>
      </VFrame>
          <Thought t={t} at={0} until={S(1)} x={1160} y={330} text="He's... okay I guess" />
          <Thought t={t} at={S(2)} until={S(3)} x={1160} y={330} text="Those shoes are HIDEOUS." />
      <Text t={t} />
      <PlusMoney t={t} at={0.3} text="+$100" y={860} />
      <PlusMoney t={t} at={F(2, 0.3)} text="+$100" y={860} />
    </AbsoluteFill>
  );
};
// 4-5: cafeteria, thoughts flying out of Ava's head one after another, the counter racing
const Lunch: React.FC<ShotProps> = ({ t, t1 }) => {
  const parts = ["Is this cheese?", "Text Mom.", "Why is Kyle SO loud?"];
  const seg = (E(4) - S(4)) / 3;
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(1060, 560, 2.0), C(1060, 550, 2.2)], [S(5) - 0.1, C(960, 600, 1.42), C(960, 600, 1.55)]], t1)} filter="saturate(1.1)" tint="#FFC27A" tintO={0.12}>
        <Cafeteria t={t}>
          <Person x={1300} y={985} look={KYLE} mood="laugh" t={t} p={pose("cheer", { turn: -0.5 })} flip talk seed={24} s={0.95} />
          <Person x={1060} y={1094} look={AVA} mood={at<Mood>(t, [[0, "deadpan"], [S(4) + seg * 2, "angry"]])} t={t} p={pose("sit", { turn: -0.4, aR: 40, eR: -90 })} flip shadow={false} seed={3} />
          <LunchTable x={1000} y={985} />
          <Person x={760} y={985} look={YOU} mood="smug" t={t} p={pose("hold", { turn: 0.5 })} lookX={0.7} seed={1} />
        </Cafeteria>
      </VFrame>
          {parts.map((p, i) => <Thought key={i} t={t} at={S(4) + i * seg} until={S(4) + (i + 1) * seg} x={1060 + (i - 1) * 90} y={360} text={p} w={480} />)}
      {parts.map((_, i) => <PlusMoney key={i} t={t} at={S(4) + i * seg + 0.2} text="+$100" y={880} />)}
      {t >= S(5) && <BigWord t={t} at={F(5, 0.5)} text="$2,300" c="#6BFFA6" top={360} size={150} />}
    </AbsoluteFill>
  );
};
// 6-8: library, you "reading" two tables away; tiny thought bubbles stream up; Friday: $9,600
const Lib: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(960, 600, 1.42), C(980, 600, 1.55)], [S(7) - 0.1, C(1120, 540, 2.4)], [S(8) - 0.1, C(800, 560, 2.2), C(800, 550, 2.5)]], t1)} filter="saturate(1.05)">
      <Library t={t}>
        <Person x={1120} y={1094} look={AVA} mood="deadpan" t={t} p={pose("sit", { turn: -0.3, aR: 40, eR: -100 })} flip shadow={false} seed={3} hold={<Book />} />
        <rect x={980} y={860} width={300} height={22} rx={8} fill="#8A5A3A" />
        <Person x={800} y={1094} look={YOU} mood={t >= S(8) ? "laugh" : "smug"} t={t} p={pose(t >= S(8) ? "cheer" : "sit", { turn: 0.4, aR: 40, eR: -100 })} shadow={false} seed={1} hold={t < S(8) ? <Book /> : undefined} />
        <rect x={660} y={860} width={300} height={22} rx={8} fill="#8A5A3A" />
        {t < S(8) && Array.from({ length: 8 }, (_, i) => { const ph = ((t - S(6)) * 0.7 + i / 8) % 1; return <g key={i} transform={`translate(${1120 + Math.sin(i * 2.3) * 120} ${520 - ph * 380}) scale(${0.5 + 0.3 * Math.sin(i)})`} opacity={1 - ph}><ellipse rx={60} ry={34} fill="#FFFFFF" stroke="#0B0E1A" strokeWidth={5} /><text x={0} y={12} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={34} fill="#3BA55C">+$100</text></g>; })}
      </Library>
    </VFrame>
        {t >= S(7) && t < S(8) && <Thought t={t} at={S(7) + 0.1} x={1120} y={360} text="Chapter 4. Why is it SO long?" w={520} />}
    {t >= S(8) && <BigWord t={t} at={F(8, 0.4)} text="FRIDAY: $9,600" c="#6BFFA6" top={360} size={110} />}
  </AbsoluteFill>
);
// 9-13: school steps. You walk up; her thoughts stop: an empty bubble, then nothing. Theo explains.
const Freeze: React.FC<ShotProps> = ({ t, t1 }) => {
  const walkK = ease(t, S(9), E(9));
  const cam = cuts(t, [[0, C(960, 560, 1.42)], [S(10) - 0.1, C(1150, 520, 2.8), C(1150, 510, 3.2)], [S(11) - 0.1, C(760, 560, 2.2)], [S(12) - 0.1, C(820, 520, 3.0)], [S(13) - 0.1, C(700, 520, 3.0), C(700, 510, 3.3)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.08)" tint="#FFC27A" tintO={0.12}>
        <Street t={t} light="green">
          <Person x={1150} y={985} look={AVA} mood={t < S(10) ? "neutral" : "shocked"} t={t} p={pose("hold", { turn: -0.5 })} flip lookX={0.7} seed={3} />
          <Person x={620 + walkK * 280} y={985} look={YOU} mood={at<Mood>(t, [[0, "determined"], [S(10), "shocked"], [S(12), "worried"], [S(13), "love"]])} t={t} p={walkK > 0 && walkK < 1 ? pose(walk(t), { turn: 0.5 }) : pose({ turn: t >= S(11) ? -0.5 : 0.5 })} flip={t >= S(11)} lookX={0.7} {...say(t, "YOU")} seed={1} />
          {t >= S(11) && <Person x={700} y={985} look={THEO} mood={t >= S(13) ? "laugh" : "smug"} t={t} p={pose(t >= S(13) ? "cheer" : "point", { turn: 0.5 })} lookX={0.7} {...say(t, "THEO")} seed={2} />}
        </Street>
      </VFrame>
          <Thought t={t} at={S(10) + 0.1} until={S(11)} x={1150} y={330} text="..." w={300} />
      {t >= S(10) && t < S(11) && <BigWord t={t} at={F(10, 0.55)} text="$0" c="#FF8A8A" top={360} size={200} />}
    </AbsoluteFill>
  );
};
// 14-16: Ava's one thought ("He's cute. Don't stare."), +$100, then "Did you just hear that?"; the vote rides the last shot
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1150, 520, 2.8), C(1150, 510, 3.1)], [S(15) - 0.1, C(940, 560, 1.6), C(940, 550, 1.75)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)" tint="#FFB3C8" tintO={0.14}>
        <Street t={t} light="green">
          <Person x={1150} y={985} look={AVA} mood={t < S(15) ? "love" : "shocked"} t={t} p={pose(t < S(15) ? "hold" : "point", { turn: -0.5 })} flip lookX={0.7} {...say(t, "AVA")} seed={3} />
          <Person x={900} y={985} look={YOU} mood={t < F(14, 0.6) ? "shocked" : t < S(15) ? "laugh" : "nervous"} t={t} p={pose({ turn: 0.5 })} lookX={0.7} seed={1} />
          {t >= F(14, 0.5) && [0, 1, 2].map((i) => <path key={i} transform={`translate(${1000 + Math.sin(t * 2 + i * 2) * 120} ${560 - ((t * 60 + i * 70) % 210)}) scale(1.4)`} d="M 0 8 C -14 -4 -8 -16 0 -9 C 8 -16 14 -4 0 8 Z" fill="#FF6B9A" opacity={0.85} />)}
        </Street>
      </VFrame>
          <Thought t={t} at={S(14)} until={S(15)} x={1150} y={330} text="He's cute. Don't stare." c="#FFE3EC" />
      <PlusMoney t={t} at={F(14, 0.6)} text="+$100" y={860} />
      {t >= S(16) - 0.1 && <div style={{ position: "absolute", left: 50, right: 50, top: 360, display: "flex", gap: 30, fontFamily: font, fontWeight: 900, transform: `scale(${Math.min(1, pop(t, S(16)))})` }}>
        {[["A", "TELL HER", "#FFB3C8"], ["B", "KEEP THE $", "#6BFFA6"]].map(([k, l, c]) => <div key={k} style={{ flex: 1, padding: "20px 10px", borderRadius: 30, background: "rgba(11,14,26,0.92)", border: `6px solid ${c}`, textAlign: "center" }}><div style={{ fontSize: 70, color: c }}>{k}</div><div style={{ fontSize: 46, color: "#FFFFFF" }}>{l}</div></div>)}
      </div>}
    </AbsoluteFill>
  );
};

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, lunch: Lunch, library: Lib, freeze: Freeze, twist: Twist, end: Twist };
export const Short: React.FC = () => (
  <VShell titles={{ lunch: "LUNCH", library: "THE LIBRARY", freeze: "THEN...", twist: "WAIT" }} timeline={TL} name="thoughts" shots={shots} colors={{ THEO: "#FFB37A", YOU: "#7FE3DD", AVA: "#C9B0FF", AVATHINK: "#FFB3C8" }} bg="#2A1E4A"
    hud={(t) => <TopCounter t={t} label="EVERY THOUGHT SHE HAS: $100" value={cash(t)} moving={Math.abs(cash(t + 0.05) - cash(t)) > 1} />} />
);
