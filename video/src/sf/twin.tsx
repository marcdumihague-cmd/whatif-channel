// twin1: "My Twin Stole My Crush With My Own Face". Print look: flat, two inks. Blue is always you, orange is always your twin.
import React from "react";
import { registerRoot } from "remotion";
import tl from "../../public/twin1/timeline.json";
import lipData from "../../public/twin1/lips.json";
import { lipsFor, makeFilm, useTimes } from "./film";
import { easeOut, HandAt, lerp, Lips, LookCtx, Mood, Person, Shot, Keyed } from "./kit";
import { Bg, Crowd, noise, PhoneBig, rr, Txt } from "./props";

const { s, e, f } = useTimes(tl), lp = lipsFor(tl, lipData as unknown as Lips);
const BLUE = "#2F6BFF", ORANGE = "#FF6B2C", PINK = "#E8407A", INKY = "#1C1B3A", CREAM = "#FFE9CF";
const down: HandAt = [-190, 640, 0], downR: HandAt = [190, 640, 0];
type G = { t: number; x?: number; y?: number; s?: number; mood: Keyed<Mood>; turn?: number; lips?: Lips; L?: Keyed<HandAt>; R?: Keyed<HandAt>; suit?: boolean; lean?: number; front?: React.ReactNode };
const Reed: React.FC<G> = ({ x = 540, y = 930, s: k = 1.15, suit, L = down, R = downR, ...o }) => <LookCtx.Provider value={{ kind: "print", spot: BLUE }}><Person who="REED" x={x} y={y} s={k} outfit={suit ? "suit" : "hoodie"} col={suit ? undefined : [BLUE, BLUE]} L={L} R={R} {...o} /></LookCtx.Provider>;
const Jace: React.FC<G> = ({ x = 540, y = 930, s: k = 1.15, suit, L = down, R = downR, ...o }) => <LookCtx.Provider value={{ kind: "print", spot: ORANGE }}><Person who="JACE" x={x} y={y} s={k} outfit={suit ? "suit" : "jacket"} col={suit ? undefined : [ORANGE, ORANGE]} L={L} R={R} {...o} /></LookCtx.Provider>;
const Zoe: React.FC<G> = ({ x = 540, y = 930, s: k = 1.15, L = down, R = downR, suit, ...o }) => <LookCtx.Provider value={{ kind: "print", spot: PINK }}><Person who="ZOE" x={x} y={y} s={k} outfit={suit ? "dress" : "tee"} col={[PINK, PINK]} L={L} R={R} {...o} /></LookCtx.Provider>;
const Dots: React.FC<{ c: string }> = ({ c }) => <g fill={c} opacity={0.5}>{Array.from({ length: 170 }, (_, i) => <circle key={i} cx={-60 + (i % 10) * 130 + (Math.floor(i / 10) % 2) * 65} cy={-60 + Math.floor(i / 10) * 125} r={15 - Math.floor(i / 10) * 0.75} />)}</g>;
const Flat: React.FC<{ c: string; d: string }> = ({ c, d }) => <><Bg c={c} /><Dots c={d} /></>;
const Lift: React.FC<{ open: number; children?: React.ReactNode }> = ({ open, children }) => <g><Bg c={CREAM} /><rect x={150} y={330} width={780} height={1500} fill="#7E86C9" />{children}<rect x={150 - open * 370} y={330} width={390} height={1500} fill="#B9C4DA" /><rect x={540 + open * 370} y={330} width={390} height={1500} fill="#B9C4DA" /><path d={`M${540 - open * 370} 330V1830M${540 + open * 370} 330V1830`} stroke={INKY} strokeWidth={10} /><rect x={-600} y={-600} width={750} height={3400} fill={CREAM} /><rect x={930} y={-600} width={900} height={3400} fill={CREAM} /><rect x={-600} y={1790} width={2400} height={900} fill="#D9A877" /><rect x={400} y={170} width={280} height={120} rx={20} fill={INKY} /><Txt x={540} y={262} s={90} c={ORANGE}>7</Txt></g>;
const Dark: React.FC<{ children: React.ReactNode }> = ({ children }) => <LookCtx.Provider value={{ kind: "night" }}>{children}</LookCtx.Provider>;
const Disco: React.FC<{ t: number }> = ({ t }) => <g><Bg c="#5A2A8C" />{Array.from({ length: 26 }, (_, i) => <circle key={i} cx={(i * 197 + t * 60) % 1240 - 80} cy={(i * 331) % 1500} r={34 + (i % 3) * 16} fill={[PINK, "#FFC45E", "#7F6BFF"][i % 3]} opacity={0.5} />)}<path d="M540 -100V240" stroke={CREAM} strokeWidth={8} /><circle cx={540} cy={330} r={100} fill={CREAM} />{[0, 1, 2].map((i) => <path key={i} d={`M440 ${290 + i * 40}H640M${490 + i * 50} 240V420`} stroke="#B9A6D8" strokeWidth={6} />)}</g>;

registerRoot(makeFilm({
  id: "Twin1", ep: "twin1", tl, look: { kind: "print", spot: BLUE }, tint: "#FFC45E", title: ["MY TWIN STOLE HER", "WITH MY FACE"], titleUntil: 2.5,
  vote: { line: "vote", at: [0.02, 0.44], a: "Expose his bet to everyone", b: "Lights off. Take her hand" },
  shots: [
    [-1, (t, a, b) => <Shot t={t} a={0} b={b} from={[540, 940, 1.02]} to={[540, 920, 1.12]} back={<Flat c="#FFB98F" d="#FF9A66" />} blur={0}>
      <Jace t={t} x={320} y={960} s={1.1} mood="smug" turn={0.35} /><Zoe t={t} x={775} y={1010} s={1.05} mood="joy" turn={-0.4} L={[-130, 220, -20, true]} /></Shot>],
    [f("open", 0.58), (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 890, 1.3]} to={[540, 860, 1.42]} back={<Flat c="#A9C4FF" d="#8BAEFF" />} blur={0}><Reed t={t} mood="sad" turn={0.25} /></Shot>],
    [s("lift") - 0.05, (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 960, 1]} to={[540, 940, 1.08]} back={<Bg c={CREAM} />} blur={0}><g transform={`translate(${t > f("lift", 0.24) ? Math.sin(t * 70) * 22 * Math.max(0, 1 - (t - f("lift", 0.24)) * 1.4) : 0} 0)`}><Lift open={lerp(0.75, 0, easeOut(t, a + 0.1, a + 0.7))}><Zoe t={t} x={540} y={970} s={0.8} mood="calm" /></Lift></g></Shot>],
    [f("lift", 0.42), (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 930, 1.05]} to={[540, 910, 1.15]} back={<Bg c="#080B22" />} blur={0}>
      <Dark><Person who="REED" t={t} x={315} y={960} s={1.1} mood="worry" turn={0.4} outfit="hoodie" L={down} R={[160, 520, 0]} /><Person who="ZOE" t={t} x={775} y={1010} s={1.05} mood="worry" turn={-0.4} outfit="tee" L={[-160, 520, 0]} R={downR} /></Dark></Shot>],
    [s("hand") - 0.1, (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 890, 1.35]} to={[540, 850, 1.52]} back={<Bg c="#080B22" />} blur={0}><Dark><Person who="ZOE" t={t} x={540} y={930} s={1.15} mood="moved" turn={-0.2} lips={lp("ZOE", t)} outfit="tee" L={[-100, 260, 20, true]} R={downR} /></Dark></Shot>],
    [s("name") - 0.05, (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 900, 1.15]} to={[540, 880, 1.24]} back={<Flat c={CREAM} d="#FFD9AE" />} blur={0}>
      <Crowd t={t} y={760} c="#B9C4DA" n={6} up={0} s={1.15} seed={3} /><Zoe t={t} y={960} mood="worry" turn={Math.sin((t - a) * 2.4) * 0.8} /></Shot>],
    [f("name", 0.6), (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 960, 1]} to={[540, 950, 1.06]} back={<Flat c={CREAM} d="#FFD9AE" />} blur={0}>
      <Reed t={t} x={290} y={1040} s={0.98} mood="calm" turn={0.1} /><Jace t={t} x={790} y={1040} s={0.98} mood="calm" turn={-0.1} />{[290, 790].map((x, i) => <g key={x}><path d={rr(x - 170, 560, 340, 140, 30)} fill={i ? ORANGE : BLUE} /><Txt x={x} y={664} s={96} c="#FFF9F0">REED</Txt></g>)}</Shot>],
    [s("was") - 0.1, (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 890, 1.35]} to={[540, 850, 1.5]} back={<Flat c="#FFC9DA" d="#FFB0C9" />} blur={0}><Zoe t={t} mood="joy" turn={0.2} lips={lp("ZOE", t)} L={[-230, 170, -15, true]} /></Shot>],
    [s("me") - 0.1, (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 890, 1.35]} to={[540, 845, 1.6]} back={<Flat c="#FFB98F" d="#FF9A66" />} blur={0}><Jace t={t} mood="smug" turn={-0.25} lips={lp("JACE", t)} L={[[0, down], [a + 0.1, [-10, 260, 60, true]]]} /></Shot>],
    [s("truth") - 0.1, (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 890, 1.35]} to={[540, 860, 1.48]} back={<Flat c="#A9C4FF" d="#8BAEFF" />} blur={0}><Reed t={t} mood="angry" turn={0.3} lips={lp("YOU", t)} R={[[0, downR], [a + 0.1, [240, 200, 15, true]]]} /></Shot>],
    [s("face") - 0.1, (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 890, 1.35]} to={[540, 860, 1.42]} back={<Flat c="#FFB98F" d="#FF9A66" />} blur={0}><Jace t={t} mood="smug" turn={-0.3} lips={lp("JACE", t)} R={[230, 190, 15, true]} /></Shot>],
    [f("face", 0.38), (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 960, 1]} to={[540, 950, 1.06]} back={<g><rect x={-600} y={-600} width={1140} height={3400} fill="#A9C4FF" /><rect x={540} y={-600} width={1400} height={3400} fill="#FFB98F" /></g>} blur={0}>
      <Reed t={t} x={280} y={1000} s={1.12} mood="sad" /><Jace t={t} x={805} y={1000} s={1.12} mood="smug" lips={lp("JACE", t)} /></Shot>],
    [s("bet") - 0.05, (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 960, 1]} to={[540, 930, 1.07]} back={<Flat c="#FFB98F" d="#FF9A66" />} blur={0}>
      <PhoneBig y={740} s={0.98}><path d={rr(-300, -588, 600, 150, 0)} fill={INKY} /><Txt x={0} y={-485} s={60} c="#FFF9F0">The Boys</Txt>
        <path d={rr(-265, -390, 400, 130, 34)} fill="#E4DFEE" /><Txt x={-65} y={-305} s={54} c={INKY} w={700}>no way, bro</Txt>
        <g opacity={easeOut(t, f("bet", 0.18), f("bet", 0.26))}><path d={rr(-215, -210, 480, 400, 40)} fill={ORANGE} /><Txt x={25} y={-85} s={124} c="#FFF9F0">$5,000</Txt><Txt x={25} y={15} s={58} c="#FFF9F0" w={800}>she falls for me</Txt><Txt x={25} y={95} s={58} c="#FFF9F0" w={800}>by Friday</Txt></g></PhoneBig></Shot>],
    [s("dance") - 0.05, (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 890, 1.2]} to={[540, 860, 1.36]} back={<Disco t={t} />} blur={3}><Reed t={t} suit mood="calm" turn={0.15} /></Shot>],
    [f("dance", 0.6), (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 960, 1.02]} to={[540, 940, 1.1]} back={<Disco t={t} />} blur={3}><Reed t={t} suit x={280} y={980} s={1.12} mood="angry" turn={0.45} /><Jace t={t} suit x={805} y={980} s={1.12} mood="shock" turn={-0.45} /></Shot>],
    [s("two") - 0.1, (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 890, 1.35]} to={[540, 845, 1.62]} back={<Disco t={t} />} blur={3}><Zoe t={t} suit mood="shock" lips={lp("ZOE", t)} turn={Math.sin((t - a) * 3) * 0.6} L={[-230, 170, -15, true]} R={[230, 170, 15, true]} /></Shot>],
    [s("vote") - 0.05, (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 960, 1]} to={[540, 930, 1.05]} back={<Disco t={t} />} blur={3}>
      <Reed t={t} suit x={205} y={810} s={0.95} mood="worry" turn={0.4} /><Jace t={t} suit x={875} y={810} s={0.95} mood={[[0, "smug"], [a + 0.7, "shock"]]} turn={-0.4} /><Zoe t={t} suit x={540} y={1090} s={1.12} mood="worry" turn={t < f("vote", 0.44) ? 0.4 : -0.4} /></Shot>],
  ],
}));
void e; void noise;
