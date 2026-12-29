// GHOST account, own series Part 4 (1080x1920): "My Crush's Dad Doesn't Know I Own His Company (Part 4)".
// The vote said A: go on TV and tell your side. Payoff beat (playbook B): he calls you a thief live, you play the clip
// Ella recorded ("Date him. Or we lose the house."), his face drains on 2 million screens, the host turns on him, Ella
// stands up in the audience, his Part 1 insult comes back, the studio boos him off his own show. Then a new problem:
// backstage, your grandpa's son says the will is fake (the counter drops to $0?).
// Curve lessons (2026-12-20): the recap is 2 lines over action, the spoken vote line is ~2.5 s with the options on screen.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/own4/timeline.json";
import lips from "../../public/own4/lips.json";
import timelineYT from "../../public/own4yt/timeline.json";
import lipsYT from "../../public/own4yt/lips.json";
import { ease } from "../ll/kit";
import { Person, pose, walk, font, Layer, Grad, Bloom, Dust, extra, HOST, TEACHER, Look } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell, LongCtx } from "../v2/vertical";
import { TopCounter, BigWord, HookCard, Follow, Label, Vote } from "../v2/shortkit";
import { T } from "../tw/sets";
import { ME, ELLA, DAD } from "../ow/Short";
import { Office, pale } from "../o3/Short";

const SUIT: Look = { ...ME, outfit: "suit", top: "#6B5B4A", under: "#D7434F" }; // the "borrowed suit" of the TV night
const TL = timeline as Timeline, TLY = timelineYT as Timeline;
const IG = lines(TL, lips), YTL = lines(TLY, lipsYT);
// shortcut: module-level cut switch (YT = the TikTok/YouTube cut, no vote card), set by each export before it renders; fine while each render shows one composition
let YT = false;
const cur = () => (YT ? YTL : IG);
const S = (i: number) => cur().S(i), F = (i: number, k: number) => cur().F(i, k);
const say = (t: number, who: string) => cur().say(t, who);
export const DURATION = TL.duration, DURATION_YT = TLY.duration;

const ANCHOR: Look = { ...TEACHER, top: "#C8343F", outfit: "blouse", under: "#F7F3EA", hairStyle: "bob", glasses: false, hair: "#2A1D17" };
const UNCLE: Look = { ...HOST, skin: "#E2B08F", hair: "#B8BCC6", hairStyle: "slick", top: "#24242C", under: "#8E1F2A", tall: 1.14, glasses: true };
const PHONE = <g transform="rotate(-8)"><rect x={-24} y={-46} width={48} height={86} rx={8} fill="#1B1E2B" /><rect x={-19} y={-40} width={38} height={70} rx={4} fill="#FF6B6B" /><circle cx={0} cy={-6} r={8} fill="#FFFFFF" /></g>;

// what the big screen shows: the chyron, the clip Ella recorded on the porch (phone video: dark side bars, REC), or the new chyron
type Screen = "thief" | "clip" | "used";
const ScreenInner: React.FC<{ t: number; mode: Screen; talk?: ReturnType<typeof say> }> = ({ t, mode, talk }) => (
  <g>
    {mode === "clip" ? (
      <g>
        <rect width={520} height={320} fill="#0B0E1A" />
        <rect x={120} width={280} height={320} fill="#FFE2A8" /><rect x={150} y={30} width={220} height={290} fill="#FFD08A" />
        <Person x={300} y={360} s={0.42} look={DAD} mood="smug" t={t} p={pose("point", { turn: -0.4, lean: -6 })} flip seed={5} {...(talk ?? {})} shadow={false} />
        <Person x={200} y={360} s={0.4} look={ELLA} mood="cry" t={t} p={pose("holdBoth", { turn: 0.4, head: -8 })} seed={3} tear shadow={false} />
        <circle cx={150} cy={28} r={9} fill="#FF3B3B" opacity={0.5 + 0.5 * Math.sin(t * 6)} /><T x={196} y={36} s={22} w={900} c="#FFFFFF">REC</T>
      </g>
    ) : (
      <g>
        <rect width={520} height={320} fill="#1A2A5A" />
        {Array.from({ length: 6 }, (_, i) => <rect key={i} x={i * 96 - ((t * 30) % 96)} y={40} width={60} height={170} fill="#25397A" />)}
        <rect y={214} width={520} height={106} fill={mode === "used" ? "#C8343F" : "#F2B33D"} />
        <T x={260} y={258} s={30} w={900} c={mode === "used" ? "#FFFFFF" : "#0B0E1A"} ls={1}>{mode === "used" ? "DAD USED HIS" : "16 YEARS OLD:"}</T>
        <T x={260} y={300} s={36} w={900} c={mode === "used" ? "#FFE14A" : "#0B0E1A"} ls={1}>{mode === "used" ? "OWN DAUGHTER" : "BILLIONAIRE OR THIEF?"}</T>
      </g>
    )}
    <rect x={12} y={12} width={96} height={38} rx={6} fill="#C8343F" /><T x={60} y={40} s={24} w={300} c="#FFFFFF" ls={2}>LIVE</T>
  </g>
);

// the talk show: blue walls with light strips, the big screen above the stage (main layer, so it stays where the
// camera points), the host's desk on the left, the guest sofa on the right; the kit clamps the camera, so all of it
// sits between x 560 and 1320
const TalkShow: React.FC<{ t: number; children?: React.ReactNode; screen: React.ReactNode; boo?: number }> = ({ t, children, screen, boo = 0 }) => (
  <>
    <Layer d={0.5} blur={1.6}>
      <Grad id="tsW" x={-200} y={0} w={2320} h={1100} from="#0D1640" to="#1E2F78" />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-120 + i * 260} y={0} width={12} height={800} fill="#5BC8F0" opacity={0.14 + 0.06 * Math.sin(t * 2 + i)} />)}
      {[300, 1620].map((x, i) => <g key={x} style={{ mixBlendMode: "screen" }}><polygon points={`${x - 24},0 ${x + 24},0 ${x + 240 + Math.sin(t * 0.7 + i * 2) * 140},1000 ${x - 240 + Math.sin(t * 0.7 + i * 2) * 140},1000`} fill="#BFE0FF" opacity={0.08} /></g>)}
    </Layer>
    <Layer>
      <rect x={752} y={132} width={406} height={256} rx={16} fill="#0A0C1A" stroke="#5BC8F0" strokeWidth={8} />
      <g transform="translate(765 145) scale(0.75)"><clipPath id="tsclip"><rect width={507} height={307} rx={10} /></clipPath><g clipPath="url(#tsclip)">{screen}</g></g>
      <Bloom x={955} y={260} r={420} color="#8FC8FF" o={0.25} />
      <Grad id="tsF" x={-200} y={800} w={2320} h={300} from="#2A3A8A" to="#121A44" />
      <ellipse cx={960} cy={930} rx={620} ry={90} fill="#5BC8F0" opacity={0.14} />
      {children}
      <rect x={-200} y={0} width={2320} height={1100} fill="#3A0010" opacity={boo * 0.12} />
    </Layer>
    <Layer d={1.25} blur={4}><Dust t={t} n={8} o={0.2} /></Layer>
  </>
);
// in front of the host (drawn after her): the desk with the show's name
const Desk: React.FC = () => (
  <g><rect x={640} y={800} width={250} height={190} rx={14} fill="#16204F" /><rect x={660} y={830} width={210} height={10} rx={5} fill="#5BC8F0" opacity={0.7} /></g>
);
const Sofa: React.FC = () => (
  <g><rect x={880} y={710} width={340} height={160} rx={40} fill="#C8343F" /><rect x={862} y={800} width={70} height={170} rx={30} fill="#A82A34" /><rect x={1168} y={800} width={70} height={170} rx={30} fill="#A82A34" /><rect x={898} y={850} width={304} height={110} rx={26} fill="#E04A55" /></g>
);

// the studio audience, seen from the stage (reverse shot): 3 rows, people react; Ella stands in the front row
type Mood = "neutral" | "laugh" | "shocked" | "angry";
const Audience: React.FC<{ t: number; mood: Mood; ella?: React.ReactNode; children?: React.ReactNode }> = ({ t, mood, ella, children }) => {
  const m = (i: number) => (mood === "angry" ? (i % 3 === 1 ? "shocked" : "angry") : mood === "neutral" ? (i % 4 === 0 ? "happy" : "neutral") : mood);
  const p = (i: number) => (mood === "angry" ? pose(i % 2 ? "point" : "stand", { turn: 0 }) : mood === "laugh" ? pose(i % 3 === 0 ? "cheer" : "stand") : mood === "shocked" ? pose(i % 3 === 0 ? "holdBoth" : "stand") : pose("stand"));
  const row = (y: number, s: number, xs: number[], k: number) => xs.map((x, i) => <g key={`${k}${i}`}>
    <Person x={x} y={y} s={s} look={extra(i * 3 + k)} mood={m(i + k) as any} t={t + i * 0.13} p={p(i + k)} seed={40 + i + k * 7} shadow={false} />
    <rect x={x - 70 * s} y={y - 250 * s} width={140 * s} height={250 * s} rx={20} fill={k === 2 ? "#3A2A6A" : "#2C2058"} />
  </g>);
  return (
    <>
      <Layer d={0.5} blur={2}><Grad id="auW" x={-200} y={0} w={2320} h={1100} from="#0A0E28" to="#1A2458" />
        {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={-100 + i * 170} cy={120} r={16} fill="#FFE9B8" opacity={0.5} />)}
      </Layer>
      <Layer>
        {row(760, 0.62, [740, 840, 940, 1040, 1140], 0)}
        {row(870, 0.78, [720, 830, 1090, 1200], 1)}
        {row(990, 0.95, [760, 1160], 2)}
        {ella}
        {children}
      </Layer>
    </>
  );
};

// backstage: a dark corridor, the ON AIR light by the door, one lamp over the man in the suit
const Backstage: React.FC<{ t: number; children?: React.ReactNode; lamp?: number }> = ({ t, children, lamp = 1 }) => (
  <>
    <Layer d={0.5} blur={1.5}><Grad id="bsW" x={-200} y={0} w={2320} h={1100} from="#121320" to="#23253A" />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-100 + i * 300} y={120} width={14} height={700} fill="#0A0B14" />)}
    </Layer>
    <Layer>
      <rect x={600} y={340} width={240} height={480} rx={6} fill="#2E3150" stroke="#0A0B14" strokeWidth={10} />
      <rect x={640} y={270} width={160} height={50} rx={8} fill={Math.sin(t * 3) > -0.6 ? "#E0303A" : "#6A1A20"} /><T x={720} y={306} s={28} w={900} c="#FFFFFF" ls={2}>ON AIR</T>
      <Bloom x={720} y={295} r={160} color="#FF4040" o={0.35} />
      <Grad id="bsF" x={-200} y={800} w={2320} h={300} from="#2A2C40" to="#101120" />
      <g style={{ mixBlendMode: "screen" }}><polygon points="1110,180 1170,180 1340,990 940,990" fill="#FFE9B8" opacity={0.16 * lamp} /></g>
      <rect x={1105} y={160} width={70} height={26} rx={8} fill="#0A0B14" />
      {children}
    </Layer>
    <Layer d={1.25} blur={4}><Dust t={t} n={10} o={0.25} /></Layer>
  </>
);

let HOOK: [string, string] = ["I EXPOSED HER DAD", "ON LIVE TV"];
// 0-1: live: he jumps up and points at you, the host recoils; then the wide studio with the 2 million counter
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [
    [0, C(955, 600, 1.3), C(955, 585, 1.4)],
    [S(1) - 0.1, C(955, 540, 1.2), C(955, 530, 1.3)],
  ], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <TalkShow t={t} screen={<ScreenInner t={t} mode="thief" />}>
          <Person x={770} y={985} s={0.92} look={ANCHOR} mood="shocked" t={t} p={pose("holdBoth", { turn: 0.4 })} seed={7} cut={800} />
          <Desk />
          <Sofa />
          <Person x={1140} y={985} s={0.92} look={SUIT} mood="smug" t={t} p={pose("sit", { turn: -0.4 })} flip seed={1} cut={900} />
          <Person x={960} y={985} s={0.92} look={DAD} mood="angry" t={t} p={pose("point", { turn: 0.4, lean: 6 })} {...say(t, "DAD")} seed={5} sweat />
        </TalkShow>
      </VFrame>
      <HookCard t={t} l1={HOOK[0]} l2={HOOK[1]} c="#FF6B6B" until={S(1) - 0.1} top={1130} />
      {!React.useContext(LongCtx).on && <div style={{ position: "absolute", top: 1020, left: 50, zIndex: 3, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)", display: t > S(1) - 0.1 ? "none" : "block" }}>PART 4</div>}
      {t >= S(1) && <Label t={t} at={S(1) + 0.2} y={1250} text={`LIVE · ${(2 + 0.4 * ease(t, S(1), t1)).toFixed(1)} MILLION WATCHING`} bg="#FF6B6B" />}
      {t >= S(1) && <BigWord t={t} at={F(1, 0.62)} text="HER DAD" c="#FFE14A" top={420} size={140} />}
    </AbsoluteFill>
  );
};

// 2-3: catch-up over action: yesterday's firing (his name falling off the door), then you walk onto the set under the ON AIR light
const Recap: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(3)) {
    const fall = ease(t, F(2, 0.55), F(2, 0.55) + 1.2), out = ease(t, F(2, 0.5), S(3));
    return (
      <AbsoluteFill>
        <VFrame t={t} cam={cuts(t, [[S(2), C(1060, 560, 1.6), C(1040, 545, 1.75)]], t1)}>
          <Office t={t} crowd on={1} fall={fall} mood="laugh">
            <Person x={760} y={985} look={ME} mood="determined" t={t} p={pose("hips", { turn: 0.4 })} seed={1} />
            <Person x={1000 + 260 * out} y={985} look={pale(1)} mood="cry" t={t} p={out > 0 && out < 1 ? pose(walk(t, 0.7), "holdBoth", { turn: 0.4, head: -14 }) : pose("slump", { turn: -0.4 })} flip={out === 0} seed={5} sweat />
          </Office>
        </VFrame>
        <Label t={t} at={S(2) + 0.3} y={1250} text="16 · SECRETLY OWNS HIS COMPANY" bg="#6BFFA6" />
        {t >= F(2, 0.6) && <BigWord t={t} at={F(2, 0.62)} text="FIRED" c="#FF6B6B" top={420} size={170} />}
      </AbsoluteFill>
    );
  }
  const k = ease(t, S(3) + 0.1, S(3) + 0.9), w = ease(t, S(3), t1), bar = (n: number) => `${Math.round((n / 1008) * 100 * k)}%`;
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(3), C(800, 560, 1.5), C(860, 545, 1.6)]], t1)}>
        <Backstage t={t} lamp={0}>
          <Person x={640 + 300 * w} y={985} look={ME} mood="determined" t={t} p={pose(walk(t), { turn: 0.4 })} seed={1} />
        </Backstage>
      </VFrame>
      {YT && <BigWord t={t} at={S(3) + 0.2} text="LIVE TV" c="#FF6B6B" top={420} size={160} />}
      {!YT && <div style={{ position: "absolute", left: 70, right: 70, top: 380, borderRadius: 40, background: "#FFFFFF", border: "10px solid #0B0E1A", transform: `scale(${Math.min(1, ease(t, S(3), S(3) + 0.3))}) rotate(-2deg)`, fontFamily: font, fontWeight: 900, padding: "24px 30px" }}>
        <div style={{ fontSize: 38, color: "#6B7390" }}>YOUR VOTE · PART 3</div>
        {([["A  GO ON TV", 1008, "#6BFFA6"], ["B  FIND ELLA", 221, "#9FD3F0"]] as const).map(([l, n, c]) => (
          <div key={l} style={{ marginTop: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 50, color: "#0B0E1A" }}><span>{l}</span><span>{Math.round(n * k)}</span></div>
            <div style={{ height: 34, borderRadius: 17, background: "#E8E8F0" }}><div style={{ width: bar(n), height: 34, borderRadius: 17, background: c }} /></div>
          </div>
        ))}
      </div>}
    </AbsoluteFill>
  );
};

// 4-6: the question, his "broke kid" line with the audience laughing, you calmly hand over your phone
const Studio: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t >= S(5) + 0.1 && t < F(5, 0.55)) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(5), C(970, 600, 1.75), C(970, 585, 1.9)]], t1)}>
        <TalkShow t={t} screen={<ScreenInner t={t} mode="thief" />}>
          <Sofa />
          <Person x={1140} y={985} s={0.92} look={SUIT} mood="deadpan" t={t} p={pose("sit", { turn: -0.4 })} flip seed={1} cut={900} />
          <Person x={960} y={985} s={0.92} look={DAD} mood="smug" t={t} p={pose("sit", { turn: 0.4, aR: 70, eR: 40 })} {...say(t, "DAD")} seed={5} cut={900} />
        </TalkShow>
      </VFrame>
      <BigWord t={t} at={F(5, 0.3)} text="BROKE KID" c="#FFE14A" top={1330} size={140} />
    </AbsoluteFill>
  );
  if (t >= F(5, 0.55) && t < S(6)) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[F(5, 0.55), C(960, 600, 1.4), C(960, 590, 1.5)]], t1)}>
        <Audience t={t} mood="laugh" />
      </VFrame>
      <Label t={t} at={F(5, 0.6)} y={1250} text="THE AUDIENCE LAUGHS AT YOU" bg="#FFE14A" />
    </AbsoluteFill>
  );
  const cam = cuts(t, [
    [S(4), C(800, 600, 1.8), C(800, 585, 1.95)],
    [S(6) - 0.1, C(1120, 600, 1.9), C(1120, 585, 2.05)],
  ], t1);
  const v = (2400000000 * ease(t, F(4, 0.5), F(4, 0.5) + 1)).toLocaleString("en-US", { maximumFractionDigits: 0 });
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <TalkShow t={t} screen={<ScreenInner t={t} mode="thief" />}>
          <Person x={770} y={985} s={0.92} look={ANCHOR} mood={t < S(6) ? "deadpan" : "worried"} t={t} p={pose(t < S(6) ? "point" : "stand", { turn: 0.4 })} {...say(t, "HOST")} seed={7} cut={800} />
          <Desk />
          <Sofa />
          <Person x={1140} y={985} s={0.92} look={SUIT} mood={t >= S(6) ? "determined" : "neutral"} t={t} p={t >= S(6) ? pose("sit", { turn: -0.4, aR: 120, eR: 30 }) : pose("sit", { turn: -0.4 })} flip {...say(t, "YOU")} seed={1} cut={900}
            hold={t >= F(6, 0.4) ? PHONE : undefined} />
          <Person x={960} y={985} s={0.92} look={DAD} mood="smug" t={t} p={pose("sit", { turn: 0.4 })} seed={5} cut={900} />
        </TalkShow>
      </VFrame>
      {t < S(5) && t >= F(4, 0.5) && <div style={{ position: "absolute", top: 1240, left: 0, right: 0, textAlign: "center", fontFamily: font, fontWeight: 900, fontSize: 92, color: "#6BFFA6", textShadow: "0 6px 0 #0B0E1A" }}>${v}</div>}
      {t >= S(6) && <BigWord t={t} at={F(6, 0.55)} text="PLAY IT" c="#6BFFA6" top={420} size={150} />}
    </AbsoluteFill>
  );
};

// 7-8: the clip on the big screen in his own voice, then his face draining, 2 million watching
const Clip: React.FC<ShotProps> = ({ t, t1 }) => {
  const drain = ease(t, S(8) - 0.2, S(8) + 1.8);
  if (t < S(8)) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(7), C(955, 270, 2.6), C(955, 262, 2.8)]], t1)}>
        <TalkShow t={t} screen={<ScreenInner t={t} mode="clip" talk={say(t, "DAD")} />} />
      </VFrame>
      <Label t={t} at={S(7) + 0.1} y={1250} text="ELLA'S PHONE · 2 NIGHTS AGO" bg="#FF6B6B" />
    </AbsoluteFill>
  );
  const cam = cuts(t, [
    [S(8), C(960, 560, 2.5), C(960, 545, 2.8)],
    [F(8, 0.5), C(960, 600, 1.4), C(960, 590, 1.5)],
  ], t1);
  const wide = t >= F(8, 0.5);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        {!wide ? (
          <TalkShow t={t} screen={<ScreenInner t={t} mode="clip" />}>
            <Sofa />
            <Person x={960} y={985} s={0.92} look={pale(drain)} mood="shocked" t={t} p={pose("sit", { turn: 0.2, head: 8 })} seed={5} cut={900} sweat />
          </TalkShow>
        ) : <Audience t={t} mood="shocked" />}
      </VFrame>
      {!wide && <BigWord t={t} at={S(8) + 0.4} text="HIS OWN VOICE" c="#FFFFFF" top={420} size={120} />}
      {wide && <Label t={t} at={F(8, 0.5)} y={1250} text={`${(2.4 + 0.6 * ease(t, F(8, 0.5), t1)).toFixed(1)} MILLION HEARD IT`} bg="#FF6B6B" />}
    </AbsoluteFill>
  );
};

// 9-12: the host turns on him; Ella stands up in the audience; your callback; the boos drive him off the stage
const Payoff: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t >= S(10) && t < S(11)) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(10), C(960, 640, 1.7), C(960, 600, 2.1)]], t1)}>
        <Audience t={t} mood="shocked" ella={<Person x={960} y={990} s={0.95} look={ELLA} mood="angry" t={t} p={pose(t > F(10, 0.4) ? "holdUp" : "stand", { turn: 0 })} {...say(t, "ELLA")} seed={3} tear hold={t > F(10, 0.4) ? PHONE : undefined} />} />
      </VFrame>
      <Label t={t} at={S(10) + 0.2} y={1250} text="ELLA · HIS DAUGHTER" bg="#F2B33D" />
      {t >= F(10, 0.45) && <BigWord t={t} at={F(10, 0.45)} text="I RECORDED YOU" c="#FF6B6B" top={420} size={110} />}
    </AbsoluteFill>
  );
  if (t >= S(12) && t < F(12, 0.45)) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(12), C(960, 600, 1.4), C(960, 590, 1.5)]], t1)}>
        <Audience t={t} mood="angry" />
      </VFrame>
      <BigWord t={t} at={S(12) + 0.3} text="BOOO" c="#FF6B6B" top={420} size={200} />
    </AbsoluteFill>
  );
  const off = ease(t, F(12, 0.45), t1);
  const cam = cuts(t, [
    [S(9), C(860, 590, 1.6), C(860, 575, 1.75)],
    [S(11) - 0.1, C(1120, 580, 2.1), C(1120, 565, 2.3)],
    [F(11, 0.6), C(970, 560, 2.3), C(970, 545, 2.5)],
    [F(12, 0.45), C(900, 580, 1.3), C(880, 570, 1.35)],
  ], t1);
  const dadX = t < F(12, 0.45) ? 960 : 960 - 380 * off;
  const dadP = t < S(9) + 0.4 ? pose("sit", { turn: 0.4 }) : t < F(12, 0.45) ? pose(t >= F(11, 0.6) ? "slump" : "holdBoth", { turn: 0.4 }) : pose(walk(t, 0.8), "slump", { turn: -0.4, head: -16 });
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <TalkShow t={t} screen={<ScreenInner t={t} mode={t >= S(11) ? "used" : "clip"} />} boo={t >= S(12) ? 1 : 0}>
          <Person x={770} y={985} s={0.92} look={ANCHOR} mood={t < S(11) ? "angry" : "deadpan"} t={t} p={pose(t < S(11) ? "point" : "hips", { turn: 0.4 })} {...say(t, "HOST")} seed={7} cut={800} />
          <Desk />
          <Sofa />
          <Person x={1140} y={985} s={0.92} look={SUIT} mood="determined" t={t} p={t >= S(11) ? pose("point", { turn: -0.4 }) : pose("sit", { turn: -0.4 })} flip {...say(t, "YOU")} seed={1} cut={t >= S(11) ? undefined : 900} />
          <Person x={dadX} y={985} s={0.92} look={pale(1)} mood={t >= F(11, 0.6) ? "cry" : "shocked"} t={t} p={dadP} flip={t >= F(12, 0.45)} seed={5} sweat tear={t >= S(11)} cut={t < S(9) + 0.4 ? 900 : undefined} />
        </TalkShow>
      </VFrame>
      {t < S(10) && <BigWord t={t} at={F(9, 0.45)} text="FOR MONEY?" c="#FF6B6B" top={420} size={140} />}
      {t >= S(11) && t < F(11, 0.6) && (
        <div style={{ position: "absolute", left: 80, right: 80, top: 380, padding: "22px 30px", borderRadius: 30, background: "#FBF4E2", border: "8px solid #0B0E1A", fontFamily: font, fontWeight: 900, transform: `scale(${Math.min(1, ease(t, S(11), S(11) + 0.3))}) rotate(2deg)` }}>
          <div style={{ fontSize: 34, color: "#8A6A4C", letterSpacing: 3 }}>HIS PORCH</div>
          <div style={{ fontSize: 56, color: "#0B0E1A", lineHeight: 1.15 }}>"Kid, you can't even afford her dinner."</div>
        </div>
      )}
      {t >= F(11, 0.6) && t < S(12) && <BigWord t={t} at={F(11, 0.62)} text="NEVER FOR SALE" c="#6BFFA6" top={1250} size={120} />}
      {t >= F(12, 0.45) && <Label t={t} at={F(12, 0.5)} y={1250} text="BOOED OFF HIS OWN INTERVIEW" bg="#FF6B6B" />}
    </AbsoluteFill>
  );
};

// 13-14: backstage, the man under the lamp; he turns: your grandpa's son, with "the real will"
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [
    [S(13), C(900, 560, 1.4), C(980, 545, 1.5)],
    [S(14) - 0.1, C(1140, 520, 2.2), C(1140, 505, 2.4)],
    [F(14, 0.6), C(980, 560, 1.6), C(980, 550, 1.7)],
  ], t1);
  const turned = t >= S(14) - 0.1, w = ease(t, S(13), S(13) + 2);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Backstage t={t}>
          <Person x={640 + 200 * w} y={985} look={SUIT} mood={turned ? "shocked" : "happy"} t={t} p={w > 0 && w < 1 ? pose(walk(t), { turn: 0.4 }) : pose("stand", { turn: 0.4 })} seed={1} />
          <Person x={1140} y={985} look={UNCLE} mood={turned ? "smug" : "deadpan"} t={t} p={pose(turned ? "holdUp" : "stand", { turn: turned ? -0.4 : 0.8 })} flip={turned} {...say(t, "UNCLE")} seed={21}
            hold={turned ? <g transform="rotate(-6)"><rect x={-40} y={-56} width={80} height={104} rx={4} fill="#F7F3EA" stroke="#0B0E1A" strokeWidth={4} />{[0, 1, 2, 3].map((i) => <rect key={i} x={-28} y={-38 + i * 18} width={56} height={6} fill="#8A8FA3" />)}<rect x={-28} y={30} width={30} height={8} fill="#C8343F" /></g> : undefined} />
        </Backstage>
      </VFrame>
      {!turned && <Label t={t} at={S(13) + 0.6} y={1250} text="BACKSTAGE · WHO IS THAT?" bg="#FFE14A" />}
      {turned && t < F(14, 0.6) && <Label t={t} at={S(14) + 0.2} y={1250} text="YOUR GRANDPA'S SON" bg="#FF6B6B" />}
      {t >= F(14, 0.6) && <BigWord t={t} at={F(14, 0.62)} text="FAKE WILL?" c="#FF6B6B" top={1290} size={150} />}
    </AbsoluteFill>
  );
};

// 15: the vote rides the last story shot (you and him face to face), short line, options on screen
const End: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(980, 560, 1.6), C(980, 545, 1.75)]], t1)}>
      <Backstage t={t}>
        <Person x={840} y={985} look={SUIT} mood="determined" t={t} p={pose("hips", { turn: 0.4 })} seed={1} />
        <Person x={1140} y={985} look={UNCLE} mood="smug" t={t} p={pose("hips", { turn: -0.4 })} flip seed={21} />
      </Backstage>
    </VFrame>
    <Vote t={t} at={S(15) - 0.1} a={["FIGHT HIM", "in court"]} b={["ASK HER DAD", "for help"]} top={330} />
    <Follow t={t} at={F(15, 0.6)} text="+ Follow for Part 5" top={1430} />
  </AbsoluteFill>
);

const worth = (t: number) => (t >= F(14, 0.55) ? 0 : 2400000000 * ease(t, 0.2, 1.6));
const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, recap: Recap, studio: Studio, clip: Clip, payoff: Payoff, twist: Twist, end: End };
const Main: React.FC = () => (
  <VShell titles={{ recap: "PREVIOUSLY", studio: "LIVE", twist: "BACKSTAGE" }} timeline={YT ? TLY : TL} name={YT ? "own4yt" : "own4"} shots={shots} colors={{ ELLA: "#F2B33D", DAD: "#9FD3F0", YOU: "#7FE3DD", HOST: "#FF9FB0", UNCLE: "#FF6B6B" }} bg="#1E2236"
    hud={(t) => <TopCounter t={t} label="WHAT I OWN" value={Math.round(worth(t))} moving={(t > 0.2 && t < 1.6) || (t >= F(14, 0.55) && t < F(14, 0.55) + 0.6)} c={t >= F(14, 0.55) ? "#FF6B6B" : "#6BFFA6"} />} />
);
// shortcut: a module-level card, set by each export before it renders; fine while each render shows one composition
export const ShortYT: React.FC = () => { YT = true; HOOK = ["I EXPOSED HER DAD", "ON LIVE TV"]; return <Main />; };
export const Short: React.FC = () => { YT = false; HOOK = ["I EXPOSED HER DAD", "ON LIVE TV"]; return <Main />; };
export const ShortFollow: React.FC = () => { YT = false; HOOK = ["YOU VOTED: GO ON TV", "SO I DID"]; return <Main />; };
