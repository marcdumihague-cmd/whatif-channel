// deal1: "My Crush's Mom Paid Me $50,000 to Disappear". Cut-paper look: visible edges, shadows, a few big shapes. Bodies move in 12 steps a second, mouths stay smooth.
import React from "react";
import { registerRoot } from "remotion";
import tl from "../../public/deal1/timeline.json";
import lipData from "../../public/deal1/lips.json";
import { lipsFor, makeFilm, ShotFn, useTimes } from "./film";
import { easeOut, HandAt, lerp, Lips, Person, Shot, Vol } from "./kit";
import { Bg, Cheque, Crowd, Finger, Paper, rr, Txt, Violin } from "./props";

const { s, e, f } = useTimes(tl), lp = lipsFor(tl, lipData as unknown as Lips), step = (t: number) => Math.floor(t * 12) / 12;
const down: HandAt = [-190, 640, 0], downR: HandAt = [190, 640, 0], LJ: [string, string] = ["#D9743F", "#D9743F"], CD: [string, string] = ["#4E6FA8", "#4E6FA8"], SC: [string, string] = ["#26324E", "#26324E"];
const Door: React.FC = () => <g><Bg c="#7FB6A8" /><Vol c="#F4E6CC" d={rr(200, 160, 680, 1900, 20)} /><Vol c="#A8433F" d={rr(270, 240, 540, 1900, 12)} /><Vol c="#C2605A" d={rr(330, 310, 190, 420, 10)} /><Vol c="#C2605A" d={rr(560, 310, 190, 420, 10)} /><circle cx={750} cy={1000} r={26} fill="#F2C25E" /></g>;
const Home: React.FC = () => <g><Bg c="#EBC9A0" /><Vol c="#F6E3C6" d={rr(110, 220, 330, 430, 12)} /><Vol c="#7FB6A8" d={rr(150, 260, 250, 350, 6)} /><Vol c="#C98A5A" d="M-300 1420H1500V2400H-300Z" /><Vol c="#5E7F9A" d={rr(720, 860, 520, 640, 60)} /><Vol c="#F2C25E" d="M800 420L870 260H990L1060 420Z" /><path d="M930 420V860" stroke="#6B4630" strokeWidth={16} /></g>;
const Night: React.FC = () => <g><Bg c="#33456E" /><Vol c="#F6E3C6" d="M820 330A110 110 0 1 0 930 470A130 130 0 0 1 820 330Z" />{[0, 1, 2, 3, 4].map((i) => <Vol key={i} c={i % 2 ? "#26324E" : "#2C3B5E"} d={rr(-80 + i * 240, 900 + (i % 3) * 120, 220, 1500, 6)} />)}{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-20 + (i % 3) * 480} y={1080 + Math.floor(i / 3) * 170} width={54} height={74} fill="#F2C25E" />)}</g>;
const Hall: React.FC = () => <g><Bg c="#5A2F4E" /><Vol c="#A8433F" d="M-300 -300H260Q200 700 60 1600H-300Z" /><Vol c="#A8433F" d="M1400 -300H820Q880 700 1020 1600H1400Z" /><Vol c="#C98A5A" d="M-300 1500H1500V2400H-300Z" /><circle cx={540} cy={820} r={430} fill="#F2C25E" opacity={0.28} /></g>;
const Contract: React.FC<{ x: number; y: number; k?: number; r?: number; sign?: number }> = ({ x, y, k = 1, r = 0, sign = 1 }) => <g transform={`translate(${x} ${y}) scale(${k}) rotate(${r})`}><Paper x={0} y={0} w={560} h={720}><Txt x={0} y={-265} s={62} c="#26324E">AGREEMENT</Txt>{[0, 1, 2].map((i) => <path key={i} d={`M-220 ${-190 + i * 46}H${200 - i * 60}`} stroke="#B9AFA0" strokeWidth={12} />)}<Txt x={0} y={60} s={110} c="#A8433F">$50,000</Txt><path d="M-200 270H200" stroke="#26324E" strokeWidth={6} /><path d="M-150 255C-120 170 -90 170 -100 240C-60 180 -30 190 -30 245C0 190 30 200 40 240C80 180 110 210 150 230" fill="none" stroke="#2F5BB5" strokeWidth={12} strokeLinecap="round" strokeDasharray="700" strokeDashoffset={700 * (1 - sign)} /></Paper></g>;
const Receipt: React.FC<{ x: number; y: number; k?: number; r?: number }> = ({ x, y, k = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`}><Paper x={0} y={0} w={330} h={420}><Txt x={0} y={-130} s={46} c="#26324E">RECEIPT</Txt><Txt x={0} y={-30} s={72} c="#22402A">$50,000</Txt><Txt x={0} y={50} s={40} c="#26324E" w={700}>music school</Txt><g transform="rotate(-12 0 130)"><path d={rr(-100, 95, 200, 74, 12)} fill="none" stroke="#A8433F" strokeWidth={8} /><Txt x={0} y={153} s={56} c="#A8433F">PAID</Txt></g></Paper></g>;
const P: React.FC<React.ComponentProps<typeof Person>> = ({ t, ...o }) => <Person {...o} t={step(t)} mt={t} />;
const mom = (o: Partial<React.ComponentProps<typeof Person>> & { t: number }) => <P who="MOM" x={540} y={930} s={1.15} mood="calm" outfit="blazer" L={down} R={downR} {...o} />;
const clara = (o: Partial<React.ComponentProps<typeof Person>> & { t: number }) => <P who="CLARA" x={540} y={930} s={1.15} mood="calm" outfit="dress" col={CD} L={down} R={downR} {...o} />;
const leo = (o: Partial<React.ComponentProps<typeof Person>> & { t: number }) => <P who="LEO" x={540} y={930} s={1.15} mood="calm" outfit="jacket" col={LJ} L={down} R={downR} {...o} />;
const sh = (from: [number, number, number], to: [number, number, number], back: React.ReactNode, body: (t: number, a: number) => React.ReactNode): ShotFn => (t, a, b) => <Shot t={t} a={Math.max(0, a)} b={b} from={from} to={to} back={back} blur={0}>{body(t, a)}</Shot>;
const Half: React.FC<{ S: number; off: number }> = ({ S, off }) => <g transform={`translate(${540 + S * off} ${860 + off * 0.3}) rotate(${S * off * 0.05})`}><clipPath id={"hf" + S}><path d={S < 0 ? "M-400 -470H0L-24 -300L14 -120L-20 90L16 280L0 470H-400Z" : "M400 -470H0L-24 -300L14 -120L-20 90L16 280L0 470H400Z"} /></clipPath><g clipPath={`url(#hf${S})`}><rect x={-360} y={-440} width={720} height={880} fill="#FFFBF2" /><rect x={-320} y={-400} width={640} height={700} fill="#F2C25E" /><Person who="LEO" t={0.6} x={-160} y={60} s={0.82} mood="joy" outfit="jacket" col={LJ} L={down} R={downR} /><Person who="CLARA" t={0.6} x={165} y={80} s={0.8} mood="joy" outfit="dress" col={CD} L={down} R={downR} /><rect x={-360} y={300} width={720} height={160} fill="#FFFBF2" /></g></g>;

registerRoot(makeFilm({
  id: "Deal1", ep: "deal1", tl, look: { kind: "paper" }, tint: "#F2C25E", title: ["HER MOM PAID ME", "TO DISAPPEAR"], titleUntil: 2.4,
  vote: { line: "vote", at: [0.02, 0.4], a: "Expose her mom right now", b: "Hide the receipt in her violin case" },
  shots: [
    [-1, sh([540, 930, 1.1], [540, 900, 1.22], <Door />, (t) => <>{mom({ t, y: 960, mood: "smug", lips: lp("MOM", t), L: [-262, 400, 10], R: [262, 385, -10], front: <Cheque x={0} y={300} s={0.86} r={-3} amount="$50,000" /> })}</>)],
    [s("price") - 0.1, sh([540, 890, 1.4], [540, 850, 1.6], <Door />, (t) => mom({ t, mood: "smug", turn: 0.25, lips: lp("MOM", t) }))],
    [s("take") - 0.05, sh([540, 890, 1.3], [540, 860, 1.42], <Bg c="#7FB6A8" />, (t) => leo({ t, mood: "sad", turn: -0.2 }))],
    [f("take", 0.58), sh([540, 960, 1], [540, 960, 1.08], <Bg c="#7FB6A8" />, (t, a) => { const k = easeOut(step(t), a + 0.35, a + 1) * 420; return <g transform={`translate(${-k * 0.28} ${-k * 0.4})`}><Cheque x={520} y={760} s={1.4} r={-4} amount="$50,000" /><Finger x={700} y={860} skin="#C98A62" sleeve="#D9743F" /></g>; })],
    [s("sold") - 0.1, sh([540, 900, 1.25], [540, 870, 1.4], <Home />, (t) => mom({ t, mood: "fake", turn: -0.25, lips: lp("MOM", t), R: [215, 300, 0], front: <g transform="translate(215 190) scale(0.42) rotate(6)"><Contract x={0} y={0} /></g> }))],
    [s("cut") - 0.05, sh([540, 960, 1], [540, 940, 1.14], <Bg c="#EBC9A0" />, (t, a) => <Contract x={540} y={800} k={1.25} r={-3} sign={easeOut(step(t), a + 0.1, a + 0.9)} />)],
    [f("cut", 0.5), sh([540, 940, 1], [540, 930, 1.06], <Bg c="#EBC9A0" />, (t, a) => <><Half S={-1} off={easeOut(step(t), a + 0.35, a + 1) * 90} /><Half S={1} off={easeOut(step(t), a + 0.35, a + 1) * 90} /></>)],
    [s("dream") - 0.05, sh([540, 900, 1.2], [540, 870, 1.32], <Night />, (t) => clara({ t, mood: "sad", turn: 0.2, L: [-120, 420, 20], R: [110, 330, -10], front: <Violin x={10} y={350} r={-18} s={1.1} /> }))],
    [f("dream", 0.44), sh([540, 890, 1.35], [540, 860, 1.5], <Home />, (t, a) => mom({ t, mood: "angry", turn: -0.2, L: [[0, down], [a + 0.1, [-230, 180, -15, true]]] }))],
    [s("paid") - 0.05, sh([540, 890, 1.3], [540, 860, 1.42], <Night />, (t) => leo({ t, mood: "calm", turn: 0.2, L: [-225, 290, 10], R: [225, 280, -10], front: <Cheque x={0} y={205} s={0.72} r={-3} amount="$50,000" to="SCHOOL" /> }))],
    [f("paid", 0.42), sh([540, 900, 1], [540, 890, 1.12], <Bg c="#33456E" />, () => <Receipt x={540} y={820} k={2} r={-4} />)],
    [s("who") - 0.1, sh([540, 890, 1.3], [540, 850, 1.45], <Home />, (t) => clara({ t, mood: "joy", turn: 0.25, lips: lp("CLARA", t), L: [-240, 140, -15, true], R: [240, 140, 15, true] }))],
    [s("lie") - 0.1, sh([540, 890, 1.35], [540, 840, 1.7], <Home />, (t, a) => mom({ t, mood: [[0, "shock"], [a + 0.25, "smug"]], turn: -0.25, lips: lp("MOM", t), L: [[0, down], [a + 0.2, [10, 250, 60, true]]] }))],
    [s("concert") - 0.05, sh([540, 960, 1], [540, 940, 1.1], <Hall />, (t) => <>{clara({ t, y: 900, s: 1.05, mood: "calm", turn: -0.3, lean: Math.sin(t * 2.4) * 3, L: [-250, 190, -30], R: [120 + Math.sin(t * 3.2) * 50, 330, -20], front: <Violin x={-60} y={215} r={-72} s={0.8} bow={Math.sin(t * 3.2) * 6} /> })}<Crowd t={t} y={1510} c="#2A1A2E" n={7} up={0} s={1.15} /></>)],
    [f("concert", 0.38), sh([540, 890, 1.25], [540, 860, 1.36], <Hall />, (t) => clara({ t, mood: "moved", turn: 0.2, L: [20, 250, 60, true], R: downR }))],
    [f("concert", 0.6), sh([540, 900, 1.2], [540, 860, 1.36], <Bg c="#3A2438" />, (t) => leo({ t, mood: "sad", turn: -0.25, L: down, R: [150, 330, -10], front: <Receipt x={140} y={205} k={0.62} r={7} /> }))],
    [s("double") - 0.1, sh([540, 880, 1.5], [540, 840, 1.8], <Bg c="#3A2438" />, (t) => mom({ t, col: SC, mood: "angry", turn: 0.3, lips: lp("MOM", t) }))],
    [s("vote") - 0.05, sh([540, 960, 1], [540, 940, 1.05], <Hall />, (t) => <>{mom({ t, x: 205, y: 810, s: 0.95, mood: "smug", turn: 0.3 })}{clara({ t, x: 880, y: 820, s: 0.93, mood: "calm", turn: -0.3 })}{leo({ t, y: 1080, s: 1.1, mood: "worry", turn: t < f("vote", 0.4) ? -0.35 : 0.35, R: [215, 170, -10, true], front: <Receipt x={225} y={20} k={0.5} r={6} /> })}</>)],
  ],
}));
void e; void lerp;
