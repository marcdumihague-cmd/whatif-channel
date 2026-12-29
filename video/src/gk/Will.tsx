// "My Stepmom Threw Me Out Of My Own House", Part 1. Two-colour print, full-screen shots: navy and ice blue, and GOLD for what your dad left you (the light inside, the money, the fire).
import React from "react";
import { AbsoluteFill } from "remotion";
import tl from "../../public/will1/timeline.json";
import lips from "../../public/will1/lips.json";
import { Cam, INK, NIGHT, Plane, Stage, easeOut, lerp, spring } from "../hq/core";
import { Actor } from "../hq/body";
import * as FX from "../hq/fx";
import { C, P, drift } from "../kd/Film";
import { film, timing } from "./page";
import { Clock, Envelope, GOLD, LetterFire, Manor, Paper2, Portrait, Salon, Wet, Will } from "./sets";

const { L, s, e, f, w, pre, say } = timing(tl, lips as never), LIT = { ...NIGHT, dim: 0 };
export const duration = e("vote") + 0.55;
type A = Partial<React.ComponentProps<typeof Actor>> & { t: number; x: number };
const Kit: React.FC<A> = (p) => <Actor who="KIT" light={LIT} pose="stand" emo="sad" {...p} />, Vera: React.FC<A> = (p) => <Actor who="VERA" s={1.07} light={LIT} pose="handsOnHips" emo="smug" {...p} />, June: React.FC<A> = (p) => <Actor who="JUNE" light={LIT} pose="handOnChest" emo="worried" {...p} />;
const Print: React.FC<{ children: React.ReactNode }> = ({ children }) => <AbsoluteFill style={{ filter: "url(#duo)", transform: "scale(1.03)" }}>{children}</AbsoluteFill>;
const Shot: React.FC<{ t: number; a: number; from: Cam; to: Cam; set: "door" | "party" | "still"; children?: React.ReactNode }> = ({ t, a, from, to, set, children }) => <Print><Stage cam={drift(t, a, from, to)}>{set === "door" ? <Manor t={t} /> : <Salon t={t} still={set === "still"} />}<Plane>{children}</Plane>{set === "door" && <Wet t={t} />}</Stage></Print>;
// black bars that snap shut and open on a cut inside a page
const Card: React.FC<{ t: number; at: number; until: number; y: number; text: string; gold?: boolean; size?: number }> = ({ t, at, until, y, text, gold, size = 84 }) => t < at || t > until ? null : <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center" }}><div style={{ background: gold ? GOLD : "#0B1230", color: gold ? INK : "#FFF", border: `7px solid ${gold ? INK : "#DDE8FF"}`, padding: "10px 34px", fontFamily: FX.font, fontWeight: 900, fontSize: size, letterSpacing: -2, whiteSpace: "nowrap", transform: `rotate(-2deg) scale(${spring(t, at, 0.3)})` }}>{text}</div></div>;
const Case: React.FC<{ x: number; y: number; r: number; s?: number }> = ({ x, y, r, s: z = 1 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${z})`} stroke={INK} strokeWidth={9} strokeLinejoin="round"><path d="M-46 -124v-46h92v46" fill="none" strokeWidth={18} /><rect x={-170} y={-124} width={340} height={248} rx={24} fill="#8FA0C8" /><path d="M-96 -124V124M96 -124V124" strokeWidth={16} /><path d="M170 -20l90 -40l20 60l-70 30ZM170 60l80 30l-20 50l-60 -20Z" fill="#E4E9F5" /></g>;

const Hook: React.FC<P> = ({ t }) => { const c = w("out", 7) - 0.08, d = w("out", 9) - 0.06, u = easeOut(t, c, c + 0.6); return <>{t < c
  ? <Shot t={t} a={-1} from={C(540, 800, 1.45, 2)} to={C(540, 760, 1.7, -1)} set="door"><Vera t={t} x={560} face={-0.2} pose="thumbToSelf" emo="furious" {...say(t, "VERA")} /></Shot>
  : t < d ? <Shot t={t} a={c} from={C(540, 860, 1.15, 2)} to={C(540, 830, 1.25, -1)} set="door"><Vera t={t} x={600} face={-0.35} pose="pointAt" emo="furious" {...say(t, "VERA")} /><Case x={lerp(600, 130, u)} y={lerp(1050, 1360, u) - Math.sin(u * 3.14) * 210} r={-u * 200} s={0.85 + u * 0.5} /></Shot>
  : <Shot t={t} a={d} from={C(560, 780, 1.6, -2)} to={C(550, 750, 1.8, 0)} set="door"><Vera t={t} x={840} face={-0.45} pose="crossArms" emo="furious" {...say(t, "VERA")} /><Kit t={t} x={400} face={0.35} pose="slump" emo="scared" /></Shot>}
  <Card t={t} at={w("out", 2) - 0.05} until={c} y={1290} text="$12,000,000" gold /></>; };
const Mid: React.FC<P> = ({ t, a }) => { const c = w("mid", 2) - 0.08; return <>{t < c
  ? <Shot t={t} a={a} from={C(540, 960, 1.18)} to={C(540, 900, 0.98)} set="door"><Kit t={t} x={540} pose="slump" emo="sad" /><Case x={860} y={1700} r={-14} s={0.8} /></Shot>
  : <Shot t={t} a={c} from={C(540, 770, 1.7)} to={C(540, 730, 2.05)} set="door"><Kit t={t} x={540} emo={[[0, "sad"], [c + 0.25, "determined"], [w("mid", 7), "smug"]]} pose="fists" /></Shot>}
  <Card t={t} at={w("mid", 3)} until={1e6} y={330} text="MIDNIGHT" gold /></>; };
const Dad: React.FC<P> = ({ t, a }) => { const c = w("dad", 3) - 0.06, k = 1 + (t - a) * 0.035; return <Print><AbsoluteFill style={{ transform: `scale(${k})` }}>{t < c ? <Portrait t={t} /> : t >= w("dad", 5) - 0.08 && t < w("dad", 7) - 0.08 ? <Manor t={t} /> : <Will t={t} money={spring(t, w("dad", 7) - 0.1, 0.35)} age={spring(t, w("dad", 12) - 0.1, 0.35)} />}</AbsoluteFill></Print>; };
const Hour: React.FC<P> = ({ t, a }) => { const c = w("hour", 4) - 0.08; return t < c
  ? <Print><AbsoluteFill style={{ transform: `scale(${1 + (t - a) * 0.06})` }}><Clock t={t} m={0} /></AbsoluteFill></Print>
  : <Shot t={t} a={c} from={C(420, 800, 1.35)} to={C(440, 770, 1.55)} set="party"><Vera t={t} x={420} pose="cheer" emo="laugh" face={0.2} /></Shot>; };
const JuneP: React.FC<P> = ({ t, a }) => { const c = w("june", 3) - 0.08; return <>{t < c
  ? <Shot t={t} a={a} from={C(540, 780, 1.6)} to={C(540, 750, 1.8)} set="door"><June t={t} x={540} face={0.25} emo="angry" {...say(t, "JUNE")} /></Shot>
  : <Shot t={t} a={c} from={C(550, 830, 1.2)} to={C(550, 800, 1.32)} set="door"><Vera t={t} x={860} face={-0.4} /><Kit t={t} x={210} face={0.35} pose="slump" emo="worried" /><June t={t} x={530} face={0.45} pose="reachOut" emo="angry" {...say(t, "JUNE")} /></Shot>}
  <Card t={t} at={a + 0.15} until={c} y={330} text="YOUR CRUSH" size={64} /></>; };
const Shame: React.FC<P> = ({ t, a }) => { const c = w("shame", 5) - 0.05; return t < c
  ? <Shot t={t} a={a} from={C(540, 770, 1.7, -2)} to={C(540, 735, 2.05, 1)} set="door"><Vera t={t} x={540} face={-0.25} pose="handOnChest" emo="smug" {...say(t, "VERA")} /></Shot>
  : <Shot t={t} a={c} from={C(540, 770, 1.8)} to={C(540, 740, 2.2)} set="door"><Kit t={t} x={540} emo={[[0, "shocked"], [c + 0.3, "cry"]]} tears /></Shot>; };
const HIT = e("clock") - 0.12;
const ClockP: React.FC<P> = ({ t, a }) => <><Print><AbsoluteFill style={{ transform: `scale(${1 + (t - a) * 0.05})` }}><Clock t={t} m={t < HIT ? 58 + Math.floor((2 * (t - a)) / (HIT - a) * 2) / 2 : 60} hot={t < HIT ? 0 : 1} /></AbsoluteFill></Print><Card t={t} at={HIT + 0.03} until={1e6} y={1330} text="YOU'RE 18" gold /></>;
const Party: React.FC<P> = ({ t, a }) => { const c = w("party", 3) - 0.08; return t < c
  ? <Shot t={t} a={a} from={C(400, 900, 1.02)} to={C(400, 860, 1.14)} set="still"><Kit t={t} x={330} face={0.4} pose="handsOnHips" emo="determined" {...say(t, "YOU")} /><Vera t={t} x={800} face={-0.4} pose="stand" emo="shocked" /></Shot>
  : <Shot t={t} a={c} from={C(480, 780, 1.6, 2)} to={C(480, 750, 1.85, 0)} set="still"><Kit t={t} x={440} face={0.35} pose="pointAt" emo="furious" {...say(t, "YOU")} /></Shot>; };
const Smile: React.FC<P> = ({ t, a }) => <Shot t={t} a={a} from={C(560, 770, 1.6)} to={C(550, 730, 2.3)} set="still"><Vera t={t} x={560} face={-0.15} pose="stand" emo={[[0, "neutral"], [a + 0.55, "smug"]]} /></Shot>;
const held = <g transform="rotate(170) translate(0 -40)"><Envelope x={0} y={0} s={0.5} /></g>;
const Letter: React.FC<P> = ({ t, a }) => { const c = w("letter", 4) - 0.08, d = w("letter", 9) - 0.08, g = w("letter", 13) - 0.1; return t < c
  ? <Shot t={t} a={a} from={C(520, 780, 1.6)} to={C(520, 750, 1.8)} set="still"><Vera t={t} x={520} face={-0.2} pose="crossArms" {...say(t, "VERA")} /></Shot>
  : t < d ? <Print><LetterFire t={t} low={0} burn={0} /></Print>
  : t < g ? <Shot t={t} a={d} from={C(560, 800, 1.35)} to={C(560, 770, 1.5)} set="still"><Kit t={t} x={250} face={0.4} emo="shocked" /><Vera t={t} x={760} face={-0.35} pose="holdPhone" holdR={held} emo="smug" {...say(t, "VERA")} /></Shot>
  : <Print><LetterFire t={t} low={easeOut(t, g, e("letter"))} burn={0} /></Print>; };
const Never: React.FC<P> = ({ t, a }) => { const c = w("never", 4) - 0.08; return t < c
  ? <Shot t={t} a={a} from={C(540, 770, 1.7)} to={C(540, 735, 2.1)} set="still"><Kit t={t} x={540} face={0.25} pose="handOnChest" emo="cry" tears /></Shot>
  : <Print><AbsoluteFill style={{ transform: `scale(${1 + (t - c) * 0.05})` }}><LetterFire t={t} low={1} burn={0} /></AbsoluteFill></Print>; };
const Half: React.FC<{ t: number; at: number; side: 0 | 1; children: React.ReactNode }> = ({ t, at, side, children }) => <div style={{ position: "absolute", left: side * 540, top: 0, width: 540, height: 1110, overflow: "hidden", borderLeft: side ? "8px solid #DDE8FF" : undefined, boxSizing: "border-box", transform: `translateY(${-1200 * (1 - spring(t, at, 0.34))}px)` }}><div style={{ position: "absolute", left: -270, top: -270, width: 1080, height: 1920, transform: "scale(0.72)", transformOrigin: "50% 45%" }}>{children}</div></div>;
const Vote: React.FC<P> = ({ t, a }) => { const b = w("vote", 8); return <>
  <Shot t={t} a={a} from={C(540, 350, 1.12)} to={C(540, 370, 1.2)} set="still"><Kit t={t} x={270} face={0.4} pose="fists" emo={[[0, "cry"], [b, "angry"]]} tears /><Vera t={t} x={790} face={-0.35} pose="holdPhone" holdR={held} emo="smug" /></Shot>
  <Print><Half t={t} at={a} side={0}><Paper2 t={t} /></Half><Half t={t} at={a + 0.12} side={1}><LetterFire t={t} low={1} burn={t < b ? 0 : easeOut(t, b, b + 2.6) * 0.75} /></Half><div style={{ position: "absolute", left: 0, top: 1104, width: 1080, height: 8, background: "#DDE8FF" }} /></Print>
  <FX.VoteCards t={t} at={s("vote") + 0.1} a={["SIGN THE HOUSE", "read dad's letter"]} b={["LET IT BURN", "keep 12 million"]} />
  <AbsoluteFill style={{ top: -215 }}><FX.FollowPill t={t} at={f("vote", 0.62)} text="Follow for Part 2" /></AbsoluteFill></>; };
export const Film = film({ ep: "will1", L, duration, accent: "#FFC24A", title: ["SHE THREW ME OUT", "OF MY OWN HOUSE"], titleUntil: pre("mid") - 0.3, hit: [HIT, w("shame", 6)], part: [pre("dad"), pre("june")], night: () => 1,
  pages: [[0, Hook], [pre("mid"), Mid], [pre("dad"), Dad], [pre("hour"), Hour], [pre("june"), JuneP], [pre("shame"), Shame], [pre("clock"), ClockP], [pre("party"), Party], [pre("smile"), Smile], [pre("letter"), Letter], [pre("never"), Never], [pre("vote"), Vote]] });
