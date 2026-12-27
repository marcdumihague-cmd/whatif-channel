// song1: "My Best Friend Stole the Song I Wrote for My Crush". Soft look, concert light. One person per shot.
import React from "react";
import { registerRoot } from "remotion";
import tl from "../../public/song1/timeline.json";
import lipData from "../../public/song1/lips.json";
import { lipsFor, makeFilm, useTimes } from "./film";
import { easeOut, HandAt, lerp, Lips, Person, Room, Shot, Tube, Vol } from "./kit";
import { Bg, Crowd, Finger, Guitar, Mic, mix, noise, PhoneBig, rr, Txt } from "./props";

const { s, e, f } = useTimes(tl), lp = lipsFor(tl, lipData as unknown as Lips);
const HOOD: [string, string] = ["#4F7A78", "#4F7A78"], TEE: [string, string] = ["#E2B94F", "#E2B94F"];
const down: HandAt = [-190, 640, 0], downR: HandAt = [190, 640, 0];
const Lights: React.FC<{ t: number; c?: string }> = ({ t, c = "#3B2A5E" }) => <g><Bg c={c} />{[[180, "#FF9E6B"], [540, "#FFD08A"], [900, "#E36FA0"]].map(([x, k], i) => <path key={i} d={`M${x} -200L${Number(x) - 230 + noise(t * 0.5, i) * 120} 1700H${Number(x) + 230 + noise(t * 0.5, i) * 120}Z`} fill={k as string} opacity={0.3} />)}{Array.from({ length: 14 }, (_, i) => <circle key={i} cx={(i * 211) % 1080} cy={120 + ((i * 97) % 520)} r={26 + (i % 3) * 14} fill={["#FFD08A", "#E36FA0", "#FF9E6B"][i % 3]} opacity={0.35 + 0.25 * Math.sin(t * 2 + i)} />)}</g>;
const Garage: React.FC = () => <g><Bg c="#D9BFA6" /><rect x={-400} y={1380} width={2000} height={1000} fill="#A88474" /><rect x={90} y={330} width={330} height={420} rx={14} fill="#EAD9C4" /><circle cx={255} cy={540} r={96} fill="#C2705E" /><rect x={700} y={900} width={330} height={480} rx={20} fill="#6B5560" /><circle cx={865} cy={1180} r={110} fill="#4E3E4C" /><circle cx={865} cy={990} r={52} fill="#4E3E4C" /><circle cx={820} cy={330} r={120} fill="#FFE9B8" /></g>;
const Hall: React.FC = () => <g><Bg c="#C9CFC9" /><rect x={-400} y={1420} width={2000} height={1000} fill="#9FA6A6" />{[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><rect x={-60 + i * 210} y={420} width={190} height={1000} rx={10} fill={i % 2 ? "#7FA09A" : "#8CADA6"} /><rect x={-20 + i * 210} y={500} width={110} height={16} fill="#5F7F7A" /></g>)}</g>;
const count = (t: number, a: number, b: number, to: number) => Math.round(to * easeOut(t, a, b)).toLocaleString("en-US");
// the clip as it sits on a phone: guitar player, date, views
const Clip: React.FC<{ t: number; who: "SAM" | "COLE" }> = ({ t, who }) => <g><rect x={-300} y={-588} width={600} height={1176} fill={who === "SAM" ? "#CDB094" : "#4B3570"} /><Person who={who} t={t} x={0} y={-70} s={0.95} mood={who === "SAM" ? "calm" : "smug"} outfit={who === "SAM" ? "hoodie" : "leather"} col={who === "SAM" ? HOOD : undefined} L={[-200, 640, 0]} R={[200, 640, 0]} front={<Guitar x={30} y={430} r={58} s={0.95} />} /></g>;

const thief = f("thief", 0), phoneIn = s("post"), dateIn = s("date");
registerRoot(makeFilm({
  id: "Song1", ep: "song1", tl, look: { kind: "soft" }, tint: "#FFC45E", title: ["HE STOLE MY SONG", "AND MY CRUSH"], titleUntil: 2.5,
  vote: { line: "vote", at: [0.02, 0.5], a: "Expose Cole on the big screen", b: "Show only Mia" },
  shots: [
    [-1, (t, a, b) => <Shot t={t} a={0} b={b} from={[540, 960, 1.04]} to={[540, 940, 1.14]} back={<Lights t={t} />} blur={14}>
      <Person who="COLE" t={t} x={540} y={960} s={1.12} mood="joy" turn={0.15} lean={Math.sin(t * 3.6) * 3} outfit="leather" L={[-330, -120, -30, true]} R={[60, 40, -20]} front={<Mic x={42} y={-20} r={-24} s={1.15} />} />
      <Crowd t={t} y={1420} c="#1F1838" n={7} s={1.15} /></Shot>],
    [f("crowd", 0.52), (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 900, 1.12]} to={[540, 860, 1.51]} back={<g><Bg c="#241D38" /><path d="M700 -100L1300 -100V2000H820Z" fill="#E36FA0" opacity={0.5} /></g>}>
      <Person who="SAM" t={t} x={500} y={960} s={1.15} mood="sad" turn={0.35} outfit="hoodie" col={HOOD} L={down} R={downR} /></Shot>],
    [thief, (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 900, 1.15]} to={[540, 860, 1.58]} back={<Lights t={t} c="#5A2F5E" />} blur={14}>
      <Person who="COLE" t={t} x={540} y={930} s={1.15} mood="smug" turn={-0.2} outfit="leather" L={[[0, down], [a + 0.1, [-60, 330, 20, true]]]} R={downR} /></Shot>],
    [s("wrote") - 0.1, (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 960, 1]} to={[540, 900, 1.14]} back={<Garage />}>
      <Person who="SAM" t={t} x={540} y={900} s={1.15} mood="worry" turn={0.2} lips={lp("YOU", t)} outfit="hoodie" col={HOOD} L={[-150, 520, 30]} R={[[0, [150, 420, -10]], [f("wrote", 0.45), [230, 180, 10, true]]]} front={<Guitar x={0} y={470} r={64} s={1} />} /></Shot>],
    [s("swear") - 0.1, (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 880, 1.38]} to={[540, 850, 1.51]} back={<Garage />}>
      <Person who="COLE" t={t} x={540} y={930} s={1.15} mood={[[0, "fake"], [e("swear") - 0.1, "smug"]]} turn={-0.25} lips={lp("COLE", t)} outfit="tee" L={[[0, down], [a + 0.1, [20, 240, 62, true]]]} R={downR} /></Shot>],
    [phoneIn - 0.05, (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 960, 1]} to={[540, 940, 1.06]} back={<Lights t={t} c="#5A2F5E" />} blur={16}>
      <PhoneBig y={740} s={0.98} r={-2}><Clip t={t} who="COLE" /><path d={rr(-300, 250, 600, 340, 0)} fill="#1B1426" opacity={0.92} /><Txt x={0} y={365} s={86} c="#FFF9F0">{count(t, f("post", 0.28), f("post", 0.62), 40000000)}</Txt><Txt x={0} y={425} s={42} c="#C9BBD8" w={700}>views</Txt>{t > f("post", 0.64) && <Txt x={0} y={540} s={96} c="#8FD98A">${count(t, f("post", 0.64), f("post", 0.9), 900000)}</Txt>}</PhoneBig></Shot>],
    [s("mia") - 0.1, (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 890, 1.34]} to={[540, 850, 1.54]} back={<Hall />}>
      <Person who="MIA" t={t} x={540} y={930} s={1.15} mood={[[0, "joy"], [f("mia", 0.5), "moved"]]} turn={0.1} lips={lp("MIA", t)} outfit="tee" col={TEE} L={[[0, [-60, 330, 20]], [f("mia", 0.5), [30, 240, 60, true]]]} R={[90, 340, -10]} front={<Vol c="#2E2A3A" d={rr(-30, 200, 120, 210, 20)} />} /></Shot>],
    [s("ask") - 0.1, (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 890, 1.38]} to={[540, 860, 1.49]} back={<Hall />}>
      <Person who="SAM" t={t} x={540} y={930} s={1.15} mood="angry" turn={0.3} lips={lp("YOU", t)} outfit="hoodie" col={HOOD} L={down} R={[[0, downR], [a + 0.1, [250, 230, 20, true]]]} /></Shot>],
    [s("nobody") - 0.1, (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 890, 1.38]} to={[540, 840, 1.70]} back={<Hall />}>
      <Person who="COLE" t={t} x={540} y={930} s={1.15} mood={[[0, "angry"], [f("nobody", 0.55), "smug"]]} turn={-0.3} lips={lp("COLE", t)} outfit="leather" L={[[0, down], [a + 0.1, [-250, 200, -20, true]]]} R={[[0, downR], [f("nobody", 0.55), [240, 200, 20, true]]]} /></Shot>],
    [dateIn - 0.05, (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 960, 1]} to={[540, 930, 1.05]} back={<Garage />} blur={16}>
      <PhoneBig y={730} s={0.98} r={2}><Clip t={t} who="SAM" /><circle cx={-235} cy={-510} r={17} fill="#E2504A" opacity={Math.sin(t * 6) > -0.3 ? 1 : 0.2} /><Txt x={-205} y={-493} s={46} c="#FFF9F0" a="start">REC</Txt>
        <g transform={`translate(0 ${lerp(700, 380, easeOut(t, f("date", 0.62), f("date", 0.72)))})`}><path d={rr(-270, -90, 540, 190, 30)} fill="#FFC45E" /><Txt x={0} y={-18} s={46} w={800}>filmed</Txt><Txt x={0} y={66} s={82}>March 3</Txt></g></PhoneBig></Shot>],
    [s("tonight") - 0.05, (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 890, 1.34]} to={[540, 860, 1.46]} back={<Lights t={t} />} blur={14}>
      <Crowd t={t} y={760} c="#3A2C5C" n={6} up={0.8} s={1.1} seed={5} /><Person who="MIA" t={t} x={540} y={960} s={1.15} mood="joy" lean={Math.sin(t * 3) * 3} outfit="tee" col={TEE} L={[-250, -60, -20, true]} R={[250, -60, 20, true]} /></Shot>],
    [f("tonight", 0.42), (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 960, 1.02]} to={[540, 920, 1.12]} back={<Bg c="#241D38" />} blur={0}>
      <Vol c="#4B3F66" d={rr(130, 330, 820, 480, 26)} /><clipPath id="bigs"><path d={rr(160, 360, 760, 420, 14)} /></clipPath><g clipPath="url(#bigs)"><rect x={160} y={360} width={760} height={420} fill="#8E5C8E" /><Person who="COLE" t={t} x={540} y={740} s={1.15} mood="joy" lean={Math.sin(t * 3.6) * 3} outfit="leather" L={down} R={[60, 40, -20]} front={<Mic x={42} y={-20} r={-24} s={1.15} />} /></g>
      <Person who="SAM" t={t} x={540} y={1130} s={0.95} mood="worry" outfit="hoodie" col={HOOD} L={[-150, 400, 10, true]} R={[150, 400, -10, true]} /><Vol c="#37304A" d="M-100 1560H1180L1240 2300H-160Z" />{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={200 + i * 170} cy={1650} r={30} fill={["#FFC45E", "#E36FA0", "#7FC4B8"][i % 3]} />)}</Shot>],
    [s("finger") - 0.05, (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 890, 1.38]} to={[540, 850, 1.56]} back={<Lights t={t} />} blur={14}>
      <Person who="COLE" t={t} x={540} y={940} s={1.15} mood="joy" lean={Math.sin(t * 3.6) * 3} outfit="leather" L={[-320, -40, -30, true]} R={[60, 40, -20]} front={<Mic x={42} y={-20} r={-24} s={1.15} />} /></Shot>],
    [f("finger", 0.46), (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 960, 1]} to={[520, 900, 1.12]} back={<Bg c="#37304A" />} blur={0}>
      <Vol c="#2A2438" d={rr(130, 480, 820, 820, 90)} /><Vol c="#8FD98A" d={rr(230, 580, 620, 620, 310)} /><path d="M460 730L700 890L460 1050Z" fill="#1B3A2A" /><Finger x={600 + noise(t * 4, 1) * 7} y={lerp(1130, 1010, easeOut(t, a, b)) + noise(t * 4, 2) * 7} skin="#D9A27A" sleeve="#4F7A78" /></Shot>],
    [s("vote") - 0.05, (t, a, b) => <Shot t={t} a={a} b={b} from={[540, 960, 1]} to={[540, 930, 1.05]} back={<Lights t={t} />} blur={14}>
      <Person who="COLE" t={t} x={200} y={800} s={0.95} mood={[[0, "smug"], [a + 0.7, "shock"]]} turn={0.3} outfit="leather" L={down} R={downR} /><Person who="MIA" t={t} x={885} y={800} s={0.95} mood="worry" turn={-0.3} outfit="tee" col={TEE} L={down} R={downR} />
      <Person who="SAM" t={t} x={540} y={1090} s={1.15} mood={[[0, "worry"], [f("vote", 0.45), "calm"]]} turn={t < f("vote", 0.45) ? -0.35 : 0.35} outfit="hoodie" col={HOOD} L={down} R={downR} /></Shot>],
  ],
}));
void Tube; void Room; void mix;
