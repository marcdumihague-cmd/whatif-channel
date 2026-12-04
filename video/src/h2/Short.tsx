// The $100 series, Part 2 (1080x1920, full screen). The comments voted: roulette, everything on red. Max runs a
// roulette table at his party (he's 17: no casino). All $757 on red, the wheel spins, red: $1,514. Max wants double
// or nothing; then you see a button under the table by his knee, and Ava whispers that he does this every party.
// Ends on two options + "Vote in the comments". Bible: youtube/crush-series.md
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/hundred2/timeline.json";
import lips from "../../public/hundred2/lips.json";
import { pop, ease } from "../ll/kit";
import { keys, Person, pose, walk, Mood, Tag, YOU, THEO, AVA, extra, Look, font, Layer, Grad, Bloom, Dust, rnd } from "../v2/kit";
import { lines, at, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { PlusMoney, TopCounter, BigWord } from "../v2/shortkit";
import { Crowd, PhoneUp, T } from "../tw/sets";
import { MAX } from "../h1/Short";

const TL = timeline as Timeline;
const { S, E, F, say } = lines(TL, lips);
export const DURATION = TL.duration;
const JAKE: Look = { ...extra(6), tall: 1.04 };
const money = (t: number) => keys(t, [[F(8, 0.1), 757], [F(8, 0.5), 1514]]);

// ---------- Max's basement: string lights, a neon sign, the roulette table ----------
const Basement: React.FC<{ t: number; children?: React.ReactNode; cheer?: boolean; fg?: React.ReactNode }> = ({ t, children, cheer, fg }) => (
  <>
    <Layer d={0.6} blur={2}>
      <Grad id="bsW" x={-200} y={0} w={2320} h={1000} from="#1E1433" to="#2E1F4A" />
      {/* string lights */}
      <path d="M -200 120 Q 360 230 960 130 T 2120 140" stroke="#3A2D55" strokeWidth={4} fill="none" />
      {Array.from({ length: 26 }, (_, i) => { const x = -180 + i * 88, y = 120 + Math.sin((i / 25) * Math.PI * 2) * 40 + 40; const on = 0.6 + 0.4 * Math.sin(t * 3 + i); return <g key={i}><circle cx={x} cy={y} r={9} fill={["#FFE14A", "#FF6B9A", "#6BFFA6", "#8FB7FF"][i % 4]} opacity={on} /><Bloom x={x} y={y} r={40} color="#FFE9B8" o={0.25 * on} /></g>; })}
      {/* neon sign */}
      <rect x={700} y={230} width={520} height={130} rx={24} fill="#0B0E1A" />
      <T x={960} y={290} s={50} w={900} c="#FF6B9A">MAX'S</T><T x={960} y={340} s={40} w={900} c="#FFE14A" ls={4}>CASINO NIGHT</T>
      <Bloom x={960} y={300} r={340} color="#FF6B9A" o={0.35} />
      {/* couches and a TV */}
      <rect x={1380} y={250} width={420} height={240} rx={14} fill="#0B0E1A" /><rect x={1394} y={264} width={392} height={212} rx={8} fill="#2F5DD0" opacity={0.5 + 0.2 * Math.sin(t * 5)} />
      <Crowd t={t} n={9} x0={-120} x1={2040} y={780} s={0.62} phones={!cheer} cheer={cheer} mood={cheer ? "laugh" : "shocked"} seed={3} />
    </Layer>
    <Layer>
      <Grad id="bsF" x={-200} y={800} w={2320} h={300} from="#3A2A55" to="#21183A" />
      {children}
    </Layer>
    <Layer d={1.25} blur={4}>{fg}<Dust t={t} n={12} o={0.25} color="#FFD9F0" /></Layer>
  </>
);
// the table, drawn after the people behind it so it hides their legs; open legs so the space under it shows
const Table: React.FC<{ t: number; chips: number; button?: number }> = ({ t, chips, button = 0 }) => (
  <g>
    <rect x={600} y={790} width={720} height={34} rx={10} fill="#1F7A4A" stroke="#5A3A22" strokeWidth={10} />
    <rect x={610} y={824} width={700} height={22} fill="#5A3A22" />
    {[630, 1270].map((x) => <rect key={x} x={x} y={846} width={22} height={140} fill="#3E2716" />)}
    {/* the red / black betting boxes on the felt edge */}
    <rect x={820} y={796} width={110} height={20} rx={4} fill="#D9434F" /><rect x={940} y={796} width={110} height={20} rx={4} fill="#1B1E2B" />
    {/* wheel seen from the side */}
    <g transform="translate(700 786)"><ellipse rx={78} ry={18} fill="#5A3A22" /><ellipse cy={-4} rx={66} ry={13} fill="#2A1A10" />{Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2 + t * 4; return <ellipse key={i} cx={Math.cos(a) * 54} cy={-4 + Math.sin(a) * 9} rx={6} ry={3} fill={i % 2 ? "#D9434F" : "#1B1E2B"} />; })}<rect x={-4} y={-30} width={8} height={26} fill="#E8C25A" /></g>
    {/* the stack of chips: from your side onto red */}
    {chips >= 0 && Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx={780 + chips * 95} cy={794 - i * 7} rx={24} ry={7} fill={i % 2 ? "#FFE14A" : "#FFFFFF"} stroke="#0B0E1A" strokeWidth={2} />)}
    {/* the button under the table at Max's knee */}
    {button > 0 && <g transform="translate(1200 852)"><rect x={-22} y={-6} width={44} height={20} rx={4} fill="#2A2D3C" /><circle cy={2} r={10} fill="#FF3B3B" /><circle cy={2} r={10 + 20 * ((t * 1.5) % 1)} fill="none" stroke="#FF3B3B" strokeWidth={4} opacity={(1 - ((t * 1.5) % 1)) * button} /><path d="M 22 4 Q 60 10 70 120" stroke="#2A2D3C" strokeWidth={4} fill="none" /></g>}
  </g>
);

// the wheel from above, full screen: wheel and ball spin opposite ways; the ball drops into a red pocket at `land`
const POCKETS = 38;
const pocketColor = (i: number) => (i === 0 || i === 19 ? "#2FA35A" : i % 2 ? "#D9434F" : "#1B1E2B");
const WheelTop: React.FC<{ t: number; t0: number; land: number }> = ({ t, t0, land }) => {
  const k = 7; // the red pocket the ball lands in
  const wA = 300 * 2.4 * (1 - Math.exp(-(t - t0) / 2.4)); // wheel angle, slowing down
  const rest = Math.max(0, land - t);
  const rel = (k + 0.5) * (360 / POCKETS) - 700 * Math.pow(rest, 1.3); // ball relative to the wheel, settles on pocket k
  const bA = ((wA + rel) * Math.PI) / 180;
  const r = rest > 0.35 ? 330 : 330 - (1 - rest / 0.35) * 80 + Math.abs(Math.sin(rest * 30)) * 10;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, #237A4E 0%, #0E3A24 80%)" }}>
      <svg viewBox="-540 -960 1080 1920" width={1080} height={1920} style={{ position: "absolute" }}>
        <g transform="scale(1.22)"><circle r={430} fill="#5A3A22" /><circle r={400} fill="#3E2716" />
        <g transform={`rotate(${wA})`}>
          {Array.from({ length: POCKETS }, (_, i) => { const a0 = (i / POCKETS) * Math.PI * 2, a1 = ((i + 1) / POCKETS) * Math.PI * 2; return <path key={i} d={`M ${Math.cos(a0) * 230} ${Math.sin(a0) * 230} L ${Math.cos(a0) * 300} ${Math.sin(a0) * 300} A 300 300 0 0 1 ${Math.cos(a1) * 300} ${Math.sin(a1) * 300} L ${Math.cos(a1) * 230} ${Math.sin(a1) * 230} A 230 230 0 0 0 ${Math.cos(a0) * 230} ${Math.sin(a0) * 230} Z`} fill={pocketColor(i)} stroke="#E8C25A" strokeWidth={2} />; })}
          <circle r={230} fill="#7A4F2E" /><circle r={120} fill="#5A3A22" />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={-8} y={-110} width={16} height={220} rx={6} fill="#E8C25A" transform={`rotate(${i * 45})`} />)}
          <circle r={26} fill="#F2D27A" />
        </g>
        <circle cx={Math.cos(bA) * r} cy={Math.sin(bA) * r} r={16} fill="#FFFFFF" stroke="#9AA3C0" strokeWidth={3} /></g>
      </svg>
      {t >= land && <div style={{ position: "absolute", top: 1380, left: 0, right: 0, textAlign: "center", fontFamily: font, fontWeight: 900, fontSize: 180, color: "#FF4B4B", WebkitTextStroke: "18px #0B0E1A", paintOrder: "stroke fill", transform: `scale(${Math.min(1, pop(t, land))})` }}>RED!</div>}
    </AbsoluteFill>
  );
};

const Part: React.FC = () => (
  <div style={{ position: "absolute", top: 225, left: 36, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 2</div>
);
const HookText: React.FC<{ t: number }> = ({ t }) => t > 3 ? null : (
  <div style={{ position: "absolute", top: 400, left: 50, right: 50, padding: "22px 10px 26px", borderRadius: 36, background: "rgba(11,14,26,0.92)", border: "6px solid #FF4B4B", textAlign: "center", fontFamily: font, fontWeight: 900, lineHeight: 1.0, opacity: t > 2.7 ? (3 - t) / 0.3 : 1 }}>
    <div style={{ fontSize: 64, color: "#FFFFFF" }}>YOU VOTED:</div>
    <div style={{ fontSize: 100, color: "#FF6B6B", marginTop: 8 }}>ALL $757 ON RED</div>
  </div>
);
const grade = { filter: "saturate(1.12)", tint: "#FF6BC8", tintO: 0.12 };
const People: React.FC<{ t: number; you?: Mood; max?: Mood; theo?: Mood; ava?: number; avaMood?: Mood; youP?: ReturnType<typeof pose>; maxP?: ReturnType<typeof pose>; theoP?: ReturnType<typeof pose> }> = ({ t, you = "determined", max = "smug", theo = "worried", ava = -1, avaMood = "neutral", youP, maxP, theoP }) => (
  <>
    <Person x={1440} y={985} look={JAKE} mood="laugh" t={t} p={pose("holdUp", { turn: -0.5, aR: 125 })} flip seed={21} s={0.95} hold={<g transform="translate(0 -8) rotate(18)"><PhoneUp /></g>} />
    <Person x={680} y={985} look={THEO} mood={theo} t={t} p={theoP ?? pose({ turn: 0.5 })} lookX={0.7} {...say(t, "THEO")} seed={2} />
    {ava >= 0 && <Person x={ava} y={985} look={AVA} mood={avaMood} t={t} p={pose({ turn: 0.4 })} lookX={0.7} {...say(t, "AVA")} seed={3} />}
    <Person x={840} y={985} look={YOU} mood={you} t={t} p={youP ?? pose({ turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
    <Person x={1200} y={985} look={MAX} mood={max} t={t} p={maxP ?? pose("hips", { turn: -0.5 })} flip lookX={0.7} {...say(t, "MAX")} seed={5} />
  </>
);

// 0-1: frame 1 = all the chips sliding onto red; Max laughs, Jake films
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const push = ease(t, 0.2, 1.2);
  const cam = cuts(t, [[0, C(860, 760, 2.4), C(860, 760, 2.6)], [S(1) - 0.1, C(1200, 560, 2.6), C(1200, 550, 2.9)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...grade}>
        <Basement t={t}>
          <People t={t} max={t >= S(1) ? "laugh" : "smug"} maxP={t >= S(1) ? pose("point", { turn: -0.5 }) : undefined} youP={pose("reach", { turn: 0.5, aR: 50 })} />
          <Table t={t} chips={push} />
          <Tag t={t} at={1.1} x={875} y={720} text="$757" bg="#FFE14A" size={40} />
        </Basement>
      </VFrame>
      <Part />
      <HookText t={t} />
    </AbsoluteFill>
  );
};
// 2-3: Theo grabs your shoulder; you don't blink
const TableShot: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(720, 560, 2.6), C(720, 550, 2.9)], [S(3) - 0.1, C(840, 540, 3.0), C(840, 530, 3.3)]], t1)} {...grade}>
      <Basement t={t}>
        <People t={t} theo="worried" theoP={pose("reach", { turn: 0.5, aR: 70 })} you={t >= S(3) ? "determined" : "nervous"} />
        <Table t={t} chips={1} />
      </Basement>
    </VFrame>
  </AbsoluteFill>
);
// 4-5: Ava walks up beside you (curious, still in Max's group)
const AvaShot: React.FC<ShotProps> = ({ t, t0, t1 }) => {
  const w = ease(t, t0, S(4) + 0.6);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(960, 600, 1.6), C(960, 600, 1.75)], [S(4) + 0.6, C(980, 540, 2.6), C(980, 530, 2.9)], [S(5) - 0.1, C(860, 540, 2.6), C(860, 530, 2.9)]], t1)} {...grade}>
        <Basement t={t}>
          <People t={t} ava={1060 - (1 - w) * 260} avaMood={t >= F(5, 0.6) ? "smug" : "worried"} you={t >= S(5) ? "smug" : "shocked"} />
          <Table t={t} chips={1} />
        </Basement>
      </VFrame>
    </AbsoluteFill>
  );
};
// 6-7: the wheel from above, full screen; the ball drops into red at the start of line 8
const Spin: React.FC<ShotProps> = ({ t }) => <WheelTop t={t} t0={TL.lines[6].start - 0.3} land={S(8) - 0.15} />;
// 8-10: the room explodes; +$757; Max slams the table: double or nothing
const Win: React.FC<ShotProps> = ({ t, t0, t1 }) => {
  if (t < S(8) + 0.5) return <WheelTop t={t} t0={TL.lines[6].start - 0.3} land={S(8) - 0.15} />;
  const cam = cuts(t, [[0, C(960, 600, 1.42), C(960, 600, 1.6)], [S(10) - 0.1, C(1200, 540, 2.6), C(1200, 530, 3.0)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...grade}>
        <Basement t={t} cheer={t < S(10)}>
          <People t={t} ava={1010} avaMood="happy" theo="laugh" theoP={pose("cheer")} you={t >= S(10) ? "smug" : "laugh"} youP={t < S(10) ? pose("cheer") : undefined} max="angry" maxP={t >= S(10) ? pose("point", { turn: -0.5, lean: 6 }) : pose("facepalm", { turn: -0.5 })} />
          <Table t={t} chips={1} />
          {t < S(10) && Array.from({ length: 24 }, (_, i) => <rect key={i} x={660 + rnd(i) * 600} y={((t - S(8)) * (260 + rnd(i + 7) * 200) + rnd(i + 3) * 300) % 700 + 300} width={14} height={8} fill={["#FFE14A", "#FF6B9A", "#6BFFA6"][i % 3]} transform={`rotate(${t * 200 + i * 40} ${660 + rnd(i) * 600} 500)`} />)}
        </Basement>
      </VFrame>
      <PlusMoney t={t} at={S(8) + 0.5} text="+$757" y={900} />
      {t >= S(9) && t < S(10) && <BigWord t={t} at={S(9)} text="$1,514" c="#6BFFA6" top={380} size={170} />}
    </AbsoluteFill>
  );
};
// 11-12: low under the table: Max's knee and a little red button. Ava, close to you, whispers.
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1180, 880, 3.0), C(1190, 880, 3.6)], [S(12) - 0.1, C(940, 540, 2.8), C(940, 530, 3.1)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...grade}>
        <Basement t={t}>
          <People t={t} ava={1010} avaMood="worried" you="shocked" max="smug" maxP={pose("hips", { turn: -0.5, kL: -20, hL: 20 })} />
          <Table t={t} chips={1} button={t >= F(11, 0.55) ? 1 : 0} />
          <Tag t={t} at={F(11, 0.7)} until={S(12)} x={1250} y={760} text="?!" bg="#FF3B3B" fg="#FFFFFF" size={44} />
        </Basement>
      </VFrame>
    </AbsoluteFill>
  );
};
// 13: everyone waits for your answer; the two options ride the last shot
const End: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(960, 600, 1.42), C(960, 600, 1.55)]], t1)} {...grade}>
      <Basement t={t}>
        <People t={t} ava={1010} avaMood="worried" you="determined" max="smug" maxP={pose("hips", { turn: -0.5 })} />
        <Table t={t} chips={1} button={1} />
      </Basement>
    </VFrame>
    <div style={{ position: "absolute", left: 50, right: 50, top: 380, display: "flex", gap: 30, fontFamily: font, fontWeight: 900, transform: `scale(${Math.min(1, pop(t, S(13) + 0.3))})` }}>
      {[["A", "WALK AWAY WITH $1,514", "#6BFFA6"], ["B", "EXPOSE MAX", "#FF6B6B"]].map(([k, l, c]) => <div key={k} style={{ flex: 1, padding: "20px 10px", borderRadius: 30, background: "rgba(11,14,26,0.92)", border: `6px solid ${c}`, textAlign: "center" }}><div style={{ fontSize: 70, color: c }}>{k}</div><div style={{ fontSize: 44, color: "#FFFFFF" }}>{l}</div></div>)}
    </div>
  </AbsoluteFill>
);

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, table: TableShot, ava: AvaShot, spin: Spin, win: Win, twist: Twist, end: End };
export const Short: React.FC = () => (
  <VShell titles={{ table: "MAX'S PARTY", spin: "THE SPIN", twist: "WAIT..." }} timeline={TL} name="hundred2" shots={shots} colors={{ THEO: "#FFB37A", YOU: "#7FE3DD", AVA: "#C9B0FF", MAX: "#FF8AB0" }} bg="#2E1F4A"
    hud={(t, scene) => scene === "spin" || (scene === "win" && t < S(8) + 0.5) ? null : <TopCounter t={t} label="GOAL: $10,000 BY PROM" value={money(t)} moving={Math.abs(money(t + 0.05) - money(t)) > 1} />} />
);
