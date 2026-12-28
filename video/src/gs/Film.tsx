// scholar1 "I Gave Her My $200,000 Scholarship" Part 1: soft matte look, one person per shot.
import React from "react";
import { AbsoluteFill, Audio, getInputProps, staticFile, useCurrentFrame } from "remotion";
import tl from "../../public/scholar1/timeline.json";
import lipsJson from "../../public/scholar1/lips.json";
import { Captions, LookCtx, Person, PersonProps, Shot, Tag, Title, Txt, Vol, Vote, clamp, easeOut, lerp, rr } from "../rig/kit";
import { Bedroom, Box, Call, Counter, Diner, Dorm, Drops, Hall, Kitchen, Letter, Office, Paper, Party, Signatures, Tray } from "./sets";
const L = tl.lines as { id: string; start: number; end: number; text: string; who: string }[], lips = lipsJson as any;
const li = (id: string) => { const l = L.find((x) => x.id === id); if (!l) throw new Error(id); return l; };
const s = (id: string) => li(id).start, e = (id: string) => li(id).end, f = (id: string, k: number) => lerp(s(id), e(id), k);
const pre = (id: string) => { const i = L.indexOf(li(id)); return i ? (L[i - 1].end + L[i].start) / 2 : 0; };
export const duration = e("vote") + 0.75;
const Pn: React.FC<Omit<PersonProps, "lips"> & { say?: string }> = ({ say, ...p }) => { const t = p.t, on = say && L.some((l) => l.who === say && t >= l.start - 0.03 && t <= l.end + 0.03); return <Person {...p} lips={on ? lips : undefined} />; };
type S = { t: number; a: number; b: number };
const TITLE = 2.65;
const Phone: React.FC = () => <Vol c="#2F2A3A" d={rr(-34, -78, 68, 150, 16)} />;

const ZA = f("paid", 0.52), ZB = f("paid", 0.82); // she believes him: a cut inside the first 3 s
const Paid: React.FC<S> = ({ t, a, b }) => t > ZA && t < ZB ? <Shot t={t} a={ZA} b={ZB} from={[540, 850, 1.2]} to={[540, 830, 1.32]} back={<Hall />}><Pn who="ZOE" t={t} x={540} y={930} s={1.12} mood={[[0, "shock"], [ZA + 0.35, "love"]]} turn={-0.2} look={[-0.4, 0]} L={[[0, [-110, 200, 30, "open"]], [ZA + 0.4, [-50, 280, 40, "open"]]]} R={[[0, [110, 200, -30, "open"]], [ZA + 0.4, [60, 300, -40, "open"]]]} /></Shot> : <Shot t={t} a={a} b={b} from={[540, 890, 1.06]} to={[540, 860, 1.22]} back={<Hall />}>
  <Pn who="GRANT" say="GRANT" t={t} x={540} y={890} s={1.18} mood={[[0, "smug"], [f("paid", 0.45), "fake"]]} turn={-0.12} L={[[0, [-250, 200, -20, "open"]], [f("paid", 0.4), [-40, 330, 40, "open"]]]} R={[190, 380, -10]} over={<Letter t={t} x={250} y={300} r={8} s={0.42} name="ZOE" />} /></Shot>;
const Lying: React.FC<S> = ({ t, a, b }) => { const m = f("lying", 0.3); return t < m ? <Shot t={t} a={a} b={m} from={[540, 860, 1.15]} to={[540, 840, 1.26]} back={<Hall />}><Pn who="ELI" t={t} x={540} y={910} s={1.16} mood={[[0, "hurt"], [a + 0.25, "doubt"]]} turn={0.35} look={[0.8, 0]} L={[-190, 500, 0]} R={[190, 500, 0]} /></Shot>
  : <Shot t={t} a={m} b={b} from={[540, 960, 1.0]} to={[540, 970, 1.14]} back={<Bedroom />}><Letter t={t} x={540} y={900} r={-3} s={1.5} name="ELI" /></Shot>; };
const Why: React.FC<S> = ({ t, a, b }) => { const m = f("why", 0.58); return t < m ? <Shot t={t} a={a} b={m} from={[540, 900, 1.05]} to={[540, 860, 1.22]} back={<Bedroom />}><Pn who="ZOE" t={t} x={540} y={890} s={1.14} mood="sad" look={[0, 0.6]} L={[-215, 400, 30]} R={[215, 400, -30]} hold={<g transform="translate(0 300)"><Box /></g>} /></Shot>
  : <Shot t={t} a={m} b={b} from={[540, 960, 1.05]} to={[540, 1000, 1.2]} back={<Office />}><Letter t={t} x={540} y={900} r={2} s={1.5} name="ELI" cross={m + 0.3} to="ZOE" /></Shot>; };
const Sign: React.FC<S> = ({ t, a, b }) => <Shot t={t} a={a} b={b} from={[540, 900, 1.05]} to={[540, 850, 1.28]} back={<Office />}>
  <Pn who="ELI" say="YOU" t={t} x={540} y={870} s={1.14} mood={[[0, "worry"], [f("sign", 0.5), "hurt"], [f("sign", 0.8), "calm"]]} turn={0.12} L={[-150, 330, 30]} R={[150, 330, -30]} over={<Letter t={t} x={0} y={270} r={-3} s={0.56} name="ZOE" />} /><Counter c="#8E6B55" /></Shot>;
const Joy: React.FC<S> = ({ t, a, b }) => <Shot t={t} a={a} b={b} from={[540, 900, 1.02]} to={[540, 860, 1.18]} back={<Party />} front={<Drops t={t} />}>
  <Pn who="ZOE" say="ZOE" t={t} x={540} y={890} s={1.14} mood={[[0, "shock"], [f("joy", 0.3), "joy"]]} bounce={30} L={[[0, [-150, 420, 40, "open"]], [f("joy", 0.45), [-270, -40, -20, "open"]]]} R={[[0, [150, 420, -20]], [f("joy", 0.45), [270, -10, 12]]]} over={<g transform={`translate(${lerp(0, 285, easeOut(t, f("joy", 0.45), f("joy", 0.45) + 0.4))} ${lerp(330, -130, easeOut(t, f("joy", 0.45), f("joy", 0.45) + 0.4))})`}><Letter t={t} x={0} y={0} r={6} s={0.42} name="ZOE" /></g>} /></Shot>;
const Raise: React.FC<S> = ({ t, a, b }) => <Shot t={t} a={a} b={b} from={[540, 900, 1.0]} to={[540, 860, 1.14]} back={<Party />}>
  <Pn who="GRANT" t={t} x={520} y={930} s={1.12} mood={[[0, "calm"], [a + 0.4, "smug"]]} turn={0.1} look={[0.5, 0]} L={[-190, 540, 0]} R={[[0, [190, 540, 0]], [a + 0.2, [250, -190, 6, "open"]]]} /></Shot>;
const Guilty: React.FC<S> = ({ t, a, b }) => <Shot t={t} a={a} b={b} from={[540, 850, 1.2]} to={[540, 830, 1.36]} back={<Party />}>
  <Pn who="GRANT" say="GRANT" t={t} x={540} y={920} s={1.16} mood={[[0, "smug"], [f("guilty", 0.3), "fake"]]} turn={-0.1} L={[-190, 520, 0]} R={[[0, [250, -40, 10, "open"]], [f("guilty", 0.28), [40, 270, -50, "open"]]]} /></Shot>;
const Burger: React.FC<S> = ({ t, a, b }) => { const m = f("burger", 0.48); return t < m ? <Shot t={t} a={a} b={m} from={[540, 900, 1.0]} to={[540, 870, 1.12]} back={<Diner />}><Pn who="GRANT" t={t} x={720} y={960} s={0.98} mood="smug" turn={-0.3} look={[-0.7, 0]} L={[-240, 210, 30, "open"]} R={[180, 500, 0]} fit={{ kind: "hoodie", top: "#2F3E63" }} /><Pn who="ZOE" t={t} x={350} y={990} s={0.95} mood="joy" turn={0.3} look={[0.6, 0]} L={[-120, 430, 30]} R={[120, 430, -30]} /><Counter c="#E7D3B4" /></Shot>
  : <Shot t={t} a={m} b={b} from={[540, 900, 1.05]} to={[540, 880, 1.2]} back={<Kitchen />}><Pn who="ELI" t={t} x={540 + Math.sin(t * 7) * 8} y={880} s={1.12} bounce={12} mood="hurt" look={[0, 0.2]} L={[-190, 470, 60, "open"]} R={[190, 470, -60, "open"]} over={<g transform="translate(0 410)"><Tray t={t} /></g>} /></Shot>; };
const Change: React.FC<S> = ({ t, a, b }) => { const u = clamp((t - f("change", 0.12)) / 0.6); return <Shot t={t} a={a} b={b} from={[540, 880, 1.08]} to={[540, 840, 1.28]} back={<Diner />}>
  <Pn who="GRANT" say="GRANT" t={t} x={540} y={890} s={1.14} fit={{ kind: "hoodie", top: "#2F3E63" }} mood={[[0, "smug"], [f("change", 0.6), "doubt"], [f("change", 0.85), "smug"]]} turn={-0.1} L={[-190, 480, 20]} R={[[0, [150, 330, -10]], [f("change", 0.12), [250, 210, 30, "open"]]]} /><Counter c="#E7D3B4" />
  {[0, 1, 2].map((i) => <Vol key={i} c="#D9A441" d={`M-34 0A34 ${10 + 24 * Math.abs(Math.cos(u * 9 + i))} 0 1 0 34 0A34 ${10 + 24 * Math.abs(Math.cos(u * 9 + i))} 0 1 0 -34 0Z`} tf={`translate(${lerp(800, 380 + i * 130, u)} ${lerp(1100, 1500 + i * 26, u) - Math.sin(u * Math.PI) * 180})`} />)}</Shot>; };
const Too: React.FC<S> = ({ t, a, b }) => <Shot t={t} a={a} b={b} from={[540, 850, 1.2]} to={[540, 830, 1.38]} back={<Diner />}>
  <Pn who="ZOE" say="ZOE" t={t} x={540} y={930} s={1.14} mood={[[0, "calm"], [f("too", 0.4), "worry"]]} turn={0.15} look={[0.2, -0.2]} L={[-190, 520, 0]} R={[[0, [190, 520, 0]], [f("too", 0.3), [190, 320, 20, "open"]]]} /></Shot>;
const Calls: React.FC<S> = ({ t, a, b }) => <Shot t={t} a={a} b={b} from={[540, 940, 0.98]} to={[540, 900, 1.12]} back={<Diner />}><Call t={t} /></Shot>;
const Clerk: React.FC<S> = ({ t, a, b }) => { const m = f("office", 0.76); return t < m ? <Shot t={t} a={a} b={m} from={[540, 880, 1.08]} to={[540, 840, 1.3]} back={<Office />}><Pn who="CLERK" say="OFFICE" t={t} x={540} y={890} s={1.14} mood={[[0, "calm"], [f("office", 0.45), "worry"]]} turn={0.1} L={[-150, 470, 50, "open"]} R={[150, -50, -14]} over={<g transform="translate(136 -74) rotate(-10)"><Phone /></g>} /><Counter c="#8E6B55" /></Shot>
  : <Shot t={t} a={m} b={b} from={[540, 850, 1.2]} to={[540, 830, 1.36]} back={<Diner />}><Pn who="ZOE" t={t} x={540} y={920} s={1.14} mood={[[0, "worry"], [m + 0.1, "shock"], [b - 0.5, "sad"]]} L={[[0, [-190, 520, 0]], [m + 0.2, [-110, 150, 30, "open"]]]} R={[150, -40, -14]} over={<g transform="translate(136 -64) rotate(-10)"><Phone /></g>} /></Shot>; };
const Match: React.FC<S> = ({ t, a, b }) => <Shot t={t} a={a} b={b} from={[540, 900, 1.0]} to={[540, 920, 1.1]} back={<Office />}><Signatures t={t} at={a} mid={f("match", 0.62)} /></Shot>;
const Under: React.FC<S> = ({ t, a, b }) => <Shot t={t} a={a} b={b} from={[540, 890, 1.08]} to={[540, 830, 1.34]} back={<Kitchen />}>
  <Pn who="GRANT" say="GRANT" t={t} x={540} y={890} s={1.16} fit={{ kind: "hoodie", top: "#2F3E63" }} mood={[[0, "angry"], [f("under", 0.45), "smug"]]} turn={-0.12} lean={-4} L={[[0, [-190, 520, 0]], [a + 0.1, [-260, 265, 20]]]} over={<g transform={`translate(0 ${lerp(260, 0, easeOut(t, a + 0.05, a + 0.45))})`}><Paper x={-130} y={225} r={-5} s={0.6} h={400}><Txt x={0} y={-90} s={76}>SIGN HERE</Txt><path d="M-170 90H170" stroke="#2A1C33" strokeWidth={9} /><Txt x={-150} y={76} s={80} c="#C8402F">X</Txt></Paper></g>} R={[[0, [190, 460, 0]], [f("under", 0.45), [200, 400, 60, "open"]]]} /><Counter c="#8F949E" /></Shot>;
const V1 = f("vote", 0.42), V2 = f("vote", 0.72);
const End: React.FC<S> = ({ t, a, b }) => <>{t < V1 ? <Shot t={t} a={a} b={V1} from={[540, 760, 1.04]} to={[540, 740, 1.14]} back={<Dorm />}><Pn who="ZOE" t={t} x={540} y={980} s={1.08} mood={[[0, "calm"], [a + 0.25, "shock"]]} look={[0, 0.5]} L={[-130, 250, 30]} R={[130, 250, -30]} over={<Letter t={t} x={0} y={135} r={-2} s={0.42} name="ELI" />} /></Shot>
  : t < V2 ? <Shot t={t} a={V1} b={V2} from={[540, 760, 1.04]} to={[540, 740, 1.14]} back={<Party />}><Pn who="GRANT" t={t} x={540} y={980} s={1.08} mood="smug" L={[-270, 60, -20, "open"]} R={[270, 60, 20, "open"]} /></Shot>
  : <Shot t={t} a={V2} b={b} from={[540, 770, 1.02]} to={[540, 750, 1.14]} back={<Kitchen />}><Pn who="ELI" t={t} x={540} y={980} s={1.1} mood="worry" look={[-0.1, 0.7]} L={[-160, 420, 40, "open"]} R={[110, 380, -20]} over={<g transform="translate(96 350) rotate(24)"><Vol c="#2F3E63" d={rr(-10, -110, 22, 190, 10)} /></g>} /><Counter c="#8F949E" /></Shot>}
  <Vote t={t} at={a + 0.08} b2={V1 - 0.02} a={["SHOW HER", "my name's on it"]} b={["SIGN IT", "keep the secret"]} ca="#C8503F" cb="#3F7F88" follow={getInputProps().yt ? "Subscribe for Part 2" : "Follow for Part 2"} fat={V2 + 0.1} /></>;
const LIST: [number, React.FC<S>][] = [[0, Paid], [pre("lying"), Lying], [pre("why"), Why], [pre("sign"), Sign], [pre("joy"), Joy], [pre("hand"), Raise], [pre("guilty"), Guilty], [pre("burger"), Burger], [pre("change"), Change], [pre("too"), Too], [pre("calls"), Calls], [pre("office"), Clerk], [pre("match"), Match], [pre("under"), Under], [pre("vote"), End]];
export const CUTS = LIST.map((x) => x[0]);
export const Film: React.FC = () => {
  const t = useCurrentFrame() / 30; let k = 0; LIST.forEach((l, i) => { if (t >= l[0]) k = i; });
  const Sh = LIST[k][1], b = k + 1 < LIST.length ? LIST[k + 1][0] : duration, dip = ["joy", "burger"].map((i) => pre(i)).reduce((q, c) => Math.max(q, 1 - Math.abs(t - c) / 0.2), 0);
  return <LookCtx.Provider value="soft"><AbsoluteFill style={{ background: "#E9DCC8" }}><Sh t={t} a={LIST[k][0]} b={b} />
    {dip > 0 && <AbsoluteFill style={{ background: "#FFF6E6", opacity: clamp(dip) }} />}
    <Tag t={t} at={pre("joy") + 0.3} until={pre("hand") - 0.1} x={540} y={330} text="ZOE" c="#5E9A6C" /><Tag t={t} at={pre("hand") + 0.2} until={pre("guilty")} x={420} y={330} text="GRANT" c="#2F3E63" />
    <Title t={t} until={TITLE} a="I GAVE HER $200,000" b="HE SAID IT WAS HIM" c="#C8503F" y={130} />
    <Captions t={t} lines={L} from={TITLE - 0.15} /><Audio src={staticFile("scholar1/mix.wav")} /></AbsoluteFill></LookCtx.Provider>;
};
