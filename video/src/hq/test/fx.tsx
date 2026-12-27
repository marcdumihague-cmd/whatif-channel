// Preview of every effect on a stand-in scene. Each demo owns a stretch of the timeline (start second in the comments).
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { Cam, dark, noise, Plane, Stage, WIDE } from "../core";
import * as X from "../fx";

const Fake: React.FC<{ cam?: Cam; t: number; alt?: boolean; children?: React.ReactNode }> = ({ cam = WIDE, t, alt, children }) => {
  const a = alt ? "#C9743F" : "#3A3278", b = alt ? "#5A2A5C" : "#141030";
  return (
    <Stage cam={cam}>
      <Plane d={0.6}><defs><linearGradient id="bg" x2="0" y2="1"><stop stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs><rect x={-700} y={-300} width={2480} height={2520} fill="url(#bg)" />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-500 + i * 460} y={300} width={280} height={560} rx={10} fill={dark(alt ? "#FFC27A" : "#8FA8FF", 0.25)} />)}</Plane>
      <Plane><rect x={-700} y={1500} width={2480} height={800} fill={dark(b, 0.3)} /><path d="M250 1920Q260 1280 430 1230Q400 1000 540 960Q690 1000 650 1230Q830 1290 840 1920Z" fill="#22305E" stroke="#1A1428" strokeWidth={12} transform={`translate(${noise(t, 1) * 8} 0)`} /><circle cx={540} cy={960} r={150} fill="#F2BE9A" stroke="#1A1428" strokeWidth={12} /><path d="M380 960Q370 760 560 770Q730 790 700 960Q640 860 540 880Q430 880 380 960Z" fill="#4A2E22" stroke="#1A1428" strokeWidth={10} />{children}</Plane>
    </Stage>
  );
};
const LINES = [
  { start: 0.1, end: 2.4, text: "They told her it would cost $200,000.", who: "N" },
  { start: 2.5, end: 4.6, text: "Get this trash out of my daughter's room!", who: "HALE" },
  { start: 4.7, end: 5.6, text: "Congratulations.", who: "IVY" },
];
const said = X.captionGroups(LINES[0]).flat(); // self-check: no word lost, timing covers the line
if (said.map((w) => w.w).join(" ") !== LINES[0].text || Math.abs(said[said.length - 1].b - LINES[0].end) > 1e-6) throw new Error("captionGroups");
const COL = { N: "#FFD23F", HALE: "#FF6B5C", IVY: "#C99BFF" };
const KINDS = ["whip", "ink", "flash", "iris", "shatter"] as const, MOODS = ["sunset", "night", "emergency", "golden", "cold", "flash"] as const;
type Demo = [number, (t: number) => React.ReactNode];
const SHOW: Demo[] = [ // [length, picture]
  [6, (t) => <><Fake t={t} /><X.Grade mood="night" /><X.Hud t={t} amount={t < 1 ? 0 : 200000} paidAt={t < 1 ? undefined : 1} label="SECRETLY PAID" /><X.PartBadge t={t} text="PART 1" at={0.2} until={4} /><X.Captions t={t} lines={LINES} colors={COL} /></>], // 0
  [4, (t) => <><Fake t={t} alt /><X.Grade mood="sunset" /><X.HookTitle t={t} l1="I secretly paid for" l2="my crush's dad's surgery" until={2.5} /><X.Hud t={t} amount={123456 + t * 9000} label="LEFT TO PAY" /></>], // 6
  [3, (t) => <><Fake t={t} alt cam={X.kick(t, X.handheld(t, WIDE, 1), [0.5])}><X.ImpactLines x={540} y={960} t={t} at={0.6} c="#FFFFFF" /></Fake><X.Grade mood="sunset" /><X.ImpactFrame t={t} at={0.5} /><X.Slam t={t} at={0.5} until={2} text="TRASH" c="#FF3B4E" /></>], // 10
  [3, (t) => <><Fake t={t} /><X.Grade mood="cold" /><X.Slam t={t} at={0.5} until={2} text="A HERO?" c="#FFD23F" y={700} /></>], // 13
  [3, (t) => <><Fake t={t} alt /><X.Grade mood="flash" /><X.TimeCard t={t} at={0.2} until={2} text="2 YEARS AGO" /></>], // 16
  [4, (t) => <><Fake t={t} /><X.Grade mood="golden" /><X.NameTag t={t} at={0.2} until={3} text="BRETT" x={540} y={740} c="#E0364A" /><X.VoteCards t={t} at={0.4} a={["Tell her the truth", "in front of Brett"]} b={["Stay silent", "and let him win"]} /><X.FollowPill t={t} at={1} text="Follow for Part 2" /><X.Captions t={t} lines={[{ start: 0, end: 4, text: "What would you do? Comment", who: "N" }]} colors={COL} /></>], // 19
  [3, (t) => <Fake t={t}><X.Shockwave x={540} y={1680} t={t} at={0.2} flat={0.25} /><X.Shockwave x={540} y={700} t={t} at={0.2} c="#FFD98A" r={420} /><X.Sparks x={540} y={700} t={t} at={0.2} /><X.Dust x={540} y={1690} t={t} at={0.2} s={1.3} /><X.HeartBits x={250} y={1200} t={t} at={0.2} /><X.CrackedHeart x={830} y={420} t={t} at={0.5} s={1.4} /></Fake>], // 23
  [3, (t) => <><Fake t={t} cam={X.handheld(t, WIDE, 3)}><X.SpeedLines t={t} /></Fake><X.Grade mood="emergency" /></>], // 26
  [3, (t) => <><Fake t={t} alt><X.LightShaft x={250} y={-60} t={t} w={340} /><X.Embers t={t} /></Fake><X.Grade mood="golden" /></>], // 29
  ...KINDS.map((k): Demo => [1, (t) => <><Fake t={t} alt={t >= 0.5 - 1e-6} cam={k === "whip" ? X.whip(t, WIDE, 0.5, 650) : WIDE} /><X.Transition t={t} at={0.5} kind={k} /></>]), // 32..36
  ...MOODS.map((m): Demo => [1, (t) => <><Fake t={t} alt={m === "sunset" || m === "golden" || m === "flash"} /><X.Grade mood={m} /></>]), // 37..42
];
const Reel: React.FC = () => {
  let t = useCurrentFrame() / 30; const s = SHOW.find(([d]) => t < d - 1e-6 || ((t -= d), false));
  return <AbsoluteFill style={{ background: "#0B0918" }}>{s?.[1](t)}</AbsoluteFill>;
};
registerRoot(() => <Composition id="Fx" component={Reel} width={1080} height={1920} fps={30} durationInFrames={SHOW.reduce((a, [d]) => a + d, 0) * 30} />);
