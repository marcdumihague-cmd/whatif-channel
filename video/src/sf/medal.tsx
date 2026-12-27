// medal1: "I Saved My Crush's Brother. He Took the Medal". Ink look: black, white, grey, and orange only for fire, burns and the medal.
import React from "react";
import { registerRoot } from "remotion";
import tl from "../../public/medal1/timeline.json";
import lipData from "../../public/medal1/lips.json";
import { lipsFor, makeFilm, useTimes } from "./film";
import { easeOut, HandAt, lerp, Lips, LookCtx, Person, Shot, Vol } from "./kit";
import { Bg, Cheque, Crowd, Flames, Hand, Medal, Mic, noise, rr } from "./props";

const { s, e, f } = useTimes(tl), lp = lipsFor(tl, lipData as unknown as Lips), O = "#F2701D";
const down: HandAt = [-190, 640, 0], downR: HandAt = [190, 640, 0], GREY: [string, string] = ["#6E6A72", "#6E6A72"], TEE: [string, string] = ["#CFCBC4", "#CFCBC4"], KID: [string, string] = ["#A8A4AC", "#A8A4AC"];
const Burning: React.FC<{ t: number }> = ({ t }) => <g><Bg c="#E4E0DA" /><path d="M150 1500V760L540 470L930 760V1500Z" fill="#8F8B90" /><path d="M90 790L540 430L990 790" fill="none" stroke="#3A3640" strokeWidth={50} /><rect x={270} y={860} width={190} height={210} fill={O} /><rect x={620} y={860} width={190} height={210} fill={O} /><Flames t={t} y={760} h={520} n={5} /></g>;
const Inside: React.FC<{ t: number }> = ({ t }) => <g><Bg c="#3A3640" /><Flames t={t} y={2000} h={1500} c="#8A4A26" seed={3} /><rect x={390} y={420} width={300} height={600} fill="#1D1B22" opacity={0.4} /></g>;
const Stage: React.FC = () => <g><Bg c="#DAD6D0" /><path d="M380 -200L120 2000H960L700 -200Z" fill="#F4F1EB" /><rect x={-100} y={180} width={1300} height={150} fill="#8F8B90" /></g>;
const Kid: React.FC<{ t: number; mood?: any; lips?: Lips }> = ({ t, mood = "worry", lips }) => <Person who="ELI" t={t} x={0} y={330} s={0.66} mood={mood} lips={lips} outfit="tee" col={KID} L={[-120, 330, 0]} R={[120, 330, 0]} />;
const HANDS = (t: number, burned: boolean, skin: string, col: string) => <g>{[-1, 1].map((S) => <g key={S} transform={`translate(${540 + S * 262} ${900 + noise(t * 1.4, S + 4) * 14}) scale(${S} 1)`}><Vol c={col} d={rr(-95, 210, 190, 900, 40)} /><LookCtx.Provider value={{ kind: "ink", spot: O, lw: 2 }}><Hand x={0} y={90} r={0} c={skin} s={4.4} open /></LookCtx.Provider>{burned && <g fill={O}><path d="M-70 40C-40 -20 30 0 50 50C80 90 20 150 -20 130C-70 120 -90 80 -70 40Z" /><path d="M-90 -150Q-70 -180 -58 -140L-66 -80Q-90 -80 -90 -150ZM40 -170Q62 -200 70 -150L62 -90Q36 -90 40 -170Z" /></g>}</g>)}</g>;

registerRoot(makeFilm({
  id: "Medal1", ep: "medal1", tl, look: { kind: "ink", spot: O }, tint: O, title: ["I SAVED HER BROTHER", "HE GOT THE MEDAL"], titleUntil: 2.6,
  vote: { line: "vote", at: [0.02, 0.34], a: "Expose Dean right now", b: "Find out who started the fire" },
  shots: [
    [-1, (t, a, b) => <Shot t={t} a={0} b={b} from={[540, 960, 1.1]} to={[540, 930, 1.22]} back={<Inside t={t} />} blur={8}>
      <Person who="FINN" t={t} x={540} y={900 + Math.abs(Math.sin(t * 7)) * -16} s={1.05} mood="worry" outfit="hoodie" col={GREY} L={[-60, 470, 30]} R={[110, 560, -30]} lean={Math.sin(t * 7) * 2} front={<Kid t={t} />} /><Flames t={t} y={2060} h={620} /></Shot>],
    [f("medal", 0.66), (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 890, 1.3]} to={[540, 860, 1.42]} back={<Stage />}>
      <Person who="DEAN" t={t} x={540} y={930} s={1.15} mood="smug" outfit="varsity" letter="D" L={down} R={downR} front={<Medal x={0} y={215} s={0.95} />} /></Shot>],
    [s("eli") - 0.1, (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 890, 1.25]} to={[540, 850, 1.42]} back={<Burning t={t} />}>
      <Person who="RUBY" t={t} x={540} y={930} s={1.15} mood="shock" turn={0.15} lips={lp("RUBY", t)} outfit="tee" col={TEE} L={[-250, 150, -20, true]} R={[250, 150, 20, true]} /></Shot>],
    [s("run") - 0.05, (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 890, 1.3]} to={[540, 870, 1.36]} back={<Burning t={t} />}>
      <Person who="DEAN" t={t} x={540} y={930} s={1.15} mood="shock" turn={-0.2} outfit="varsity" letter="D" L={down} R={downR} /></Shot>],
    [f("run", 0.7), (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 900, 1]} to={[540, 860, 1.1]} back={<Burning t={t} />}>
      <Person who="FINN" t={t} x={540} y={940 - Math.abs(Math.sin(t * 11)) * 34} s={lerp(1.05, 1.6, easeOut(t, a, b))} mood="angry" outfit="hoodie" col={GREY} lean={Math.sin(t * 11) * 5} L={[-170 + Math.sin(t * 11) * 70, 260 + Math.sin(t * 11) * 90, 10]} R={[170 + Math.sin(t * 11) * 70, 260 - Math.sin(t * 11) * 90, -10]} /></Shot>],
    [s("smoke") - 0.05, (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 940, 1.1]} to={[540, 930, 1.2]} back={<Inside t={t} />}>
      <Person who="FINN" t={t} x={540 + Math.sin(t * 2) * 20} y={890 + Math.abs(Math.sin(t * 5)) * -14} s={1.05} mood="worry" outfit="hoodie" col={GREY} L={[-60, 470, 30]} R={[110, 560, -30]} lean={Math.sin(t * 5) * 3} front={<Kid t={t} />} /><Flames t={t} y={2060} h={560} /></Shot>],
    [f("smoke", 0.5), (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 960, 1.05]} to={[540, 930, 1.12]} back={<g><Bg c="#3A3640" /><rect x={330} y={260} width={420} height={760} fill="#FAF8F4" /><path d="M330 1020H750L1100 2000H-20Z" fill="#8F8B90" /></g>} blur={3}>
      <g transform={`rotate(${lerp(0, 16, easeOut(t, a, a + 0.5))} 540 1500)`}><Person who="FINN" t={t} x={500} y={lerp(1040, 1240, easeOut(t, a, a + 0.5))} s={1.1} mood="sad" outfit="hoodie" col={GREY} lean={-6} L={[-160, 470, 20]} R={[[0, [150, 470, -20]], [a + 0.7, [230, -200, 10, true]]]} /></g><Flames t={t} y={2080} h={520} /></Shot>],
    [s("grab") - 0.05, (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 930, 1.15]} to={[540, 890, 1.24]} back={<g><Bg c="#3A3640" /><rect x={200} y={160} width={680} height={2000} fill="#FAF8F4" /></g>} blur={3}>
      <Person who="DEAN" t={t} x={540} y={890} s={1.1} mood={[[0, "angry"], [f("grab", 0.45), "smug"]]} outfit="varsity" letter="D" L={[-60, 470, 30]} R={[110, 560, -30]} front={<Kid t={t} mood="shock" />} /></Shot>],
    [f("grab", 0.62), (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 1100, 1.25]} to={[540, 1080, 1.12]} back={<Inside t={t} />}>
      <g transform="rotate(14 540 1500)"><Person who="FINN" t={t} x={500} y={1220} s={1.1} mood="sad" outfit="hoodie" col={GREY} L={[-160, 470, 20]} R={[230, -140, 10, true]} /></g><Flames t={t} y={2080} h={lerp(560, 900, easeOut(t, a, b))} /></Shot>],
    [s("got") - 0.1, (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 900, 1.15]} to={[540, 870, 1.28]} back={<Burning t={t} />}>
      <Person who="DEAN" t={t} x={540} y={900} s={1.1} mood="joy" lips={lp("DEAN", t)} outfit="varsity" letter="D" L={[-60, 470, 30]} R={[[0, [110, 560, -30]], [a + 0.15, [300, -130, 15, true]]]} front={<Kid t={t} mood="sad" />} /></Shot>],
    [s("prize") - 0.05, (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 860, 1]} to={[540, 850, 1.1]} back={<Stage />}><Medal x={540} y={840} s={lerp(3.4, 4.2, easeOut(t, a, a + 0.4))} /></Shot>],
    [f("prize", 0.2), (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 860, 1]} to={[540, 850, 1.08]} back={<Stage />}><Cheque x={540} y={820} s={1.45} r={-3} amount="$100,000" to="SCHOLARSHIP" /></Shot>],
    [f("prize", 0.52), (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 900, 1.1]} to={[540, 880, 1.16]} back={<Stage />}>
      <Person who="DEAN" t={t} x={330} y={900} s={1.05} mood="smug" turn={0.3} outfit="varsity" letter="D" L={down} R={downR} front={<Medal x={0} y={270} />} /><Person who="RUBY" t={t} x={765} y={950} s={1.02} mood="joy" turn={-0.4} outfit="tee" col={TEE} L={[-140, 220, -30, true]} R={downR} /></Shot>],
    [f("prize", 0.68), (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 960, 1]} to={[540, 930, 1.08]} back={<Bg c="#8F8B90" />} blur={0}>{HANDS(t, true, "#EFC6A6", "#6E6A72")}</Shot>],
    [s("coward") - 0.1, (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 890, 1.3]} to={[540, 850, 1.55]} back={<Stage />}>
      <Person who="DEAN" t={t} x={540} y={930} s={1.15} mood={[[0, "smug"], [f("coward", 0.7), "angry"]]} turn={0.25} lips={lp("DEAN", t)} outfit="varsity" letter="D" L={down} R={[[0, downR], [a + 0.1, [230, 180, 15, true]]]} front={<Medal x={0} y={215} s={0.95} />} /></Shot>],
    [s("mic") - 0.05, (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 960, 1]} to={[540, 930, 1.14]} back={<Stage />}>
      <Person who="ELI" t={t} x={540} y={1040} s={0.98} mood="worry" outfit="tee" col={KID} L={down} R={[80, 240, -10]} front={<Mic x={70} y={150} s={1.1} />} /><Crowd t={t} y={1520} c="#77747A" n={7} up={0} s={1.1} /></Shot>],
    [s("hands") - 0.1, (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 940, 1.35]} to={[540, 910, 1.55]} back={<Stage />}>
      <Person who="ELI" t={t} x={540} y={1000} s={1.02} mood={[[0, "angry"], [f("hands", 0.4), "sad"]]} lips={lp("ELI", t)} outfit="tee" col={KID} L={[[0, down], [a + 0.1, [-240, 170, -15, true]]]} R={[90, 270, -10]} front={<Mic x={76} y={180} s={1} />} /></Shot>],
    [s("clean") - 0.05, (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 960, 1]} to={[540, 930, 1.1]} back={<Stage />}>{HANDS(t, false, "#F0C09A", "#EADFCF")}</Shot>],
    [f("clean", 0.62), (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 880, 1.4]} to={[540, 850, 1.55]} back={<Stage />}>
      <Person who="DEAN" t={t} x={540} y={930} s={1.15} mood="shock" outfit="varsity" letter="D" L={down} R={downR} front={<Medal x={0} y={215} s={0.95} />} /></Shot>],
    [s("threat") - 0.1, (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 860, 1.6]} to={[540, 840, 1.85]} back={<Bg c="#3A3640" />}>
      <Person who="DEAN" t={t} x={540} y={940} s={1.15} mood="angry" turn={0.35} lips={lp("DEAN", t)} outfit="varsity" letter="D" L={down} R={downR} /></Shot>],
    [s("vote") - 0.05, (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 960, 1]} to={[540, 930, 1.05]} back={<Stage />}>
      <Person who="DEAN" t={t} x={205} y={800} s={0.95} mood="smug" turn={0.3} outfit="varsity" letter="D" L={down} R={downR} front={<Medal x={0} y={270} />} /><Person who="RUBY" t={t} x={880} y={820} s={0.93} mood="worry" turn={-0.3} outfit="tee" col={TEE} L={down} R={downR} />
      <Person who="FINN" t={t} x={540} y={1090} s={1.12} mood={[[0, "angry"], [f("vote", 0.34), "worry"]]} turn={t < f("vote", 0.34) ? -0.35 : 0} outfit="hoodie" col={GREY} L={down} R={downR} /></Shot>],
  ],
}));
void e;
