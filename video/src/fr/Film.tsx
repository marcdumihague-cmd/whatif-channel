// fire1 "I Carried Her Out of the Fire" Part 1: black-and-white comic look, only the fire has colour.
import React from "react";
import { AbsoluteFill, Audio, getInputProps, staticFile, useCurrentFrame } from "remotion";
import tl from "../../public/fire1/timeline.json";
import lipsJson from "../../public/fire1/lips.json";
import { Captions, LookCtx, Person, PersonProps, Shot, Tag, Title, Vote, clamp, lerp } from "../rig/kit";
import { Alley, Burnt, Cat, Cheque, Crowd, Embers, Flame, House, Inside, Lighter, Mic, Room, Stage, Street, Tv } from "./sets";
const L = tl.lines as { id: string; start: number; end: number; text: string; who: string }[], lips = lipsJson as any;
const li = (id: string) => { const l = L.find((x) => x.id === id); if (!l) throw new Error(id); return l; };
const s = (id: string) => li(id).start, e = (id: string) => li(id).end, f = (id: string, k: number) => lerp(s(id), e(id), k);
const pre = (id: string) => { const i = L.indexOf(li(id)); return i ? (L[i - 1].end + L[i].start) / 2 : 0; };
export const duration = e("vote") + 0.75;
const Pn: React.FC<Omit<PersonProps, "lips"> & { say?: string }> = ({ say, ...p }) => { const t = p.t, on = say && L.some((l) => l.who === say && t >= l.start - 0.03 && t <= l.end + 0.03); return <Person {...p} lips={on ? lips : undefined} />; };
type S = { t: number; a: number; b: number };
const TITLE = 1.9;

const TvS: React.FC<S> = ({ t, a, b }) => <><Shot t={t} a={a} b={b} from={[540, 860, 1.08]} to={[540, 830, 1.24]} back={<House t={t} />} front={<Embers t={t} n={16} />}>
  <Pn who="KYLE" say="KYLE" t={t} x={540} y={840} s={1.12} soot mood={[[0, "fake"], [f("tv", 0.55), "smug"]]} turn={-0.1} L={[[0, [-60, 270, 40, "open"]], [f("tv", 0.5), [-250, 190, -20, "open"]]]} R={[190, 520, 0]} /><g transform="translate(720 1210) rotate(14)"><Mic /></g></Shot><Tv t={t} /></>;
const Lying: React.FC<S> = ({ t, a, b }) => { const m = f("lying", 0.2), q = f("lying", 0.66); return t < m ? <Shot t={t} a={a} b={m} from={[540, 850, 1.2]} to={[540, 840, 1.3]} back={<House t={t} />}><Pn who="JAY" t={t} x={540} y={920} s={1.14} soot mood="doubt" L={[-190, 520, 0]} R={[190, 520, 0]} /></Shot>
  : t < q ? <Shot t={t} a={m} b={q} from={[540, 940, 1.0]} to={[540, 900, 1.16]} back={<Inside t={t} />} front={<><Embers t={t} /><Flame t={t} x={60} y={2000} h={620} i={21} /><Flame t={t} x={1010} y={2020} h={700} i={22} /></>}>
    <Pn who="JAY" t={t} x={560} y={800} s={0.92} soot legs="run" mood="angry" turn={0.3} /><g transform={`translate(520 ${1090 - Math.abs(Math.sin(t * 11)) * 36})`}><g transform="rotate(-84) translate(0 -210)"><Pn who="RUBY" t={t} x={0} y={0} s={0.62} mood="asleep" soot L={[-70, 330, 30]} R={[70, 330, -30]} /></g></g></Shot>
  : <Shot t={t} a={q} b={b} from={[540, 960, 1.05]} to={[540, 930, 1.3]} back={<Inside t={t} />} front={<Embers t={t} />}><Pn who="JAY" t={t} x={540} y={760} s={1.25} soot burn mood="hurt" look={[0, 0.8]} L={[-110, 330, 14, "open"]} R={[110, 330, -14, "open"]} /></Shot>; };
const Wake: React.FC<S> = ({ t, a, b }) => <Shot t={t} a={a} b={b} from={[540, 890, 1.06]} to={[540, 850, 1.24]} back={<House t={t} />} front={<Embers t={t} n={18} />}>
  <Pn who="JAY" say="YOU" t={t} x={540} y={840} s={1.1} soot burn mood={[[0, "shock"], [f("wake", 0.45), "worry"]]} look={[0, 0.8]} lean={noise3(t)} L={[-120, 500, 40, "open"]} R={[120, 500, -40, "open"]} /><g transform="translate(850 1470) rotate(-80)"><Pn who="RUBY" t={t} x={0} y={0} s={0.86} soot mood="asleep" /></g></Shot>;
const noise3 = (t: number) => Math.sin(t * 9) * 3;
const CatS: React.FC<S> = ({ t, a, b }) => { const m = f("cat", 0.42); return t < m ? <Shot t={t} a={a} b={m} from={[540, 930, 1.0]} to={[540, 900, 1.18]} back={<Inside t={t} />} front={<Embers t={t} />}><Pn who="JAY" t={t} x={540} y={850} s={1.1} soot burn bounce={24} mood="worry" L={[-130, 420, 50, "open"]} R={[130, 420, -50, "open"]} over={<g transform="translate(0 320)"><Cat t={t} /></g>} /></Shot>
  : <Shot t={t} a={m} b={b} from={[540, 890, 1.05]} to={[540, 850, 1.22]} back={<Street t={t} amb />}><Pn who="KYLE" t={t} x={660} y={850} s={1.08} mood={[[0, "smug"], [m + 0.9, "fake"]]} turn={-0.35} look={[-0.6, 0.6]} L={[-300, 420, 60, "open"]} R={[180, 500, 0]} /><g transform="translate(380 1130) rotate(12)"><Pn who="RUBY" t={t} x={0} y={0} s={0.92} soot mood={[[0, "asleep"], [f("cat", 0.62), "calm"]]} turn={0.35} look={[0.6, -0.5]} /></g></Shot>; };
const Me: React.FC<S> = ({ t, a, b }) => <Shot t={t} a={a} b={b} from={[540, 850, 1.2]} to={[540, 830, 1.36]} back={<Street t={t} amb />}><Pn who="RUBY" say="RUBY" t={t} x={540} y={920} s={1.16} soot mood={[[0, "worry"], [f("me", 0.4), "love"]]} turn={0.2} look={[0.4, -0.3]} L={[-190, 520, 0]} R={[60, 290, -40, "open"]} /></Shot>;
const Course: React.FC<S> = ({ t, a, b }) => <Shot t={t} a={a} b={b} from={[540, 850, 1.2]} to={[540, 830, 1.36]} back={<Street t={t} amb />}><Pn who="KYLE" say="KYLE" t={t} x={540} y={920} s={1.16} mood={[[0, "fake"], [f("course", 0.55), "smug"]]} turn={-0.2} L={[40, 270, 40, "open"]} R={[190, 520, 0]} /></Shot>;
const Reward: React.FC<S> = ({ t, a, b }) => { const m = f("reward", 0.62); return t < m ? <Shot t={t} a={a} b={m} from={[540, 880, 1.06]} to={[540, 840, 1.24]} back={<Stage t={t} />}><Pn who="MAYOR" say="MAYOR" t={t} x={540} y={880} s={1.12} mood={[[0, "love"], [f("reward", 0.4), "joy"]]} turn={0.1} L={[-20, 310, 40, "open"]} R={[[0, [190, 500, 0]], [f("reward", 0.35), [270, 200, 30, "open"]]]} /></Shot>
  : <Shot t={t} a={m} b={b} from={[540, 900, 1.02]} to={[540, 880, 1.14]} back={<Stage t={t} />}><Pn who="KYLE" t={t} x={540} y={870} s={1.08} mood="joy" bounce={14} L={[-290, 440, 30]} R={[290, 440, -30]} over={<g transform="translate(0 440)"><Cheque /></g>} /></Shot>; };
const CrowdS: React.FC<S> = ({ t, a, b }) => <Shot t={t} a={a} b={b} from={[540, 900, 1.04]} to={[540, 870, 1.22]} back={<Stage t={t} />} front={<Crowd t={t} />}><Pn who="JAY" t={t} x={540} y={900} s={1.08} mood="sad" look={[0, 0.2]} burn L={[[0, [-120, 330, 10, "open"]], [f("crowd", 0.45), [-120, 540, 10]]]} R={[[0, [120, 330, -10, "open"]], [f("crowd", 0.45), [120, 540, -10]]]} /></Shot>;
const Threat: React.FC<S> = ({ t, a, b }) => <Shot t={t} a={a} b={b} from={[540, 870, 1.1]} to={[540, 820, 1.4]} back={<Alley />}><Pn who="KYLE" say="KYLE" t={t} x={540} y={890} s={1.18} fit={{ kind: "suit" }} mood={[[0, "angry"], [f("threat", 0.6), "smug"]]} turn={-0.1} lean={-4} L={[-190, 500, 0]} R={[[0, [170, 280, -10, "point"]], [f("threat", 0.5), [230, 170, 8, "point"]]]} /></Shot>;
const Knows: React.FC<S> = ({ t, a, b }) => { const m = f("knows", 0.6); return t < m ? <Shot t={t} a={a} b={m} from={[540, 850, 1.24]} to={[540, 800, 1.5]} back={<Inside t={t} />} front={<Embers t={t} n={14} />}><Pn who="KYLE" t={t} x={540} y={920} s={1.14} fit={{ kind: "suit" }} mood={[[0, "smug"], [a + 0.7, "worry"]]} look={[Math.sin(t * 4) * 0.8, 0]} L={[-190, 520, 0]} R={[190, 520, 0]} /></Shot>
  : <Shot t={t} a={m} b={b} from={[540, 850, 1.24]} to={[540, 820, 1.4]} back={<Alley />}><Pn who="JAY" t={t} x={540} y={920} s={1.14} mood={[[0, "doubt"], [m + 0.4, "angry"]]} L={[-190, 520, 0]} R={[190, 520, 0]} /></Shot>; };
const LightS: React.FC<S> = ({ t, a, b }) => <Shot t={t} a={a} b={b} from={[540, 960, 1.0]} to={[540, 950, 1.18]} back={<Burnt t={t} />}><Lighter t={t} at={a + 0.05} flip={f("lighter", 0.5)} /></Shot>;
const Hands: React.FC<S> = ({ t, a, b }) => { const m = f("hands", 0.5); return t < m ? <Shot t={t} a={a} b={m} from={[540, 850, 1.2]} to={[540, 830, 1.34]} back={<Room />}><Pn who="RUBY" say="RUBY" t={t} x={540} y={920} s={1.16} mood={[[0, "calm"], [a + 0.2, "shock"], [m - 0.5, "worry"]]} turn={0.1} look={[0.1, 0.7]} L={[-190, 520, 0]} R={[[0, [190, 520, 0]], [a + 0.3, [230, 190, 20, "point"]]]} /></Shot>
  : <Shot t={t} a={m} b={b} from={[540, 940, 1.1]} to={[540, 960, 1.36]} back={<Room />}><Pn who="JAY" t={t} x={540} y={760} s={1.25} burn mood="worry" look={[0, 0.8]} L={[[0, [-110, 330, 14, "open"]], [b - 0.45, [-190, 560, 0]]]} R={[[0, [110, 330, -14, "open"]], [b - 0.45, [190, 560, 0]]]} /></Shot>; };
const V1 = f("vote", 0.3), V2 = f("vote", 0.78);
const End: React.FC<S> = ({ t, a, b }) => <>{t < V1 ? <Shot t={t} a={a} b={V1} from={[540, 1000, 0.9]} to={[540, 980, 1.0]} back={<Room />}><g transform="translate(0 60)"><Lighter t={t} at={a - 1} flip={a - 1} /></g></Shot>
  : t < V2 ? <Shot t={t} a={V1} b={V2} from={[540, 760, 1.04]} to={[540, 740, 1.14]} back={<Alley />}><Pn who="JAY" t={t} x={540} y={980} s={1.08} burn mood={[[0, "hurt"], [f("vote", 0.55), "angry"]]} L={[[0, [-110, 330, 14, "open"]], [V1 + 0.4, [-130, 560, 10]]]} R={[[0, [110, 330, -14, "open"]], [V1 + 0.4, [130, 560, -10]]]} /></Shot>
  : <Shot t={t} a={V2} b={b} from={[540, 760, 1.04]} to={[540, 740, 1.12]} back={<Room />}><Pn who="RUBY" t={t} x={540} y={980} s={1.08} mood="worry" look={[0, 0.3]} L={[-190, 520, 0]} R={[60, 290, -40, "open"]} /></Shot>}
  <Vote t={t} at={a + 0.08} b2={V1 - 0.02} a={["SHOW HER", "the lighter"]} b={["HIDE IT", "catch him myself"]} ca="#FF7A1A" cb="#FFFFFF" follow={getInputProps().yt ? "Subscribe for Part 2" : "Follow for Part 2"} fat={V2 + 0.1} /></>;
const LIST: [number, React.FC<S>][] = [[0, TvS], [pre("lying"), Lying], [pre("wake"), Wake], [pre("cat"), CatS], [pre("me"), Me], [pre("course"), Course], [pre("reward"), Reward], [pre("crowd"), CrowdS], [pre("threat"), Threat], [pre("knows"), Knows], [pre("lighter"), LightS], [pre("hands"), Hands], [pre("vote"), End]];
export const CUTS = LIST.map((x) => x[0]);
export const Film: React.FC = () => {
  const t = useCurrentFrame() / 30; let k = 0; LIST.forEach((l, i) => { if (t >= l[0]) k = i; });
  const Sh = LIST[k][1], b = k + 1 < LIST.length ? LIST[k + 1][0] : duration, wipe = ["reward", "lighter"].map((i) => pre(i)).find((q) => Math.abs(t - q) < 0.24);
  return <LookCtx.Provider value="ink"><AbsoluteFill style={{ background: "#FFF" }}><Sh t={t} a={LIST[k][0]} b={b} />
    {wipe !== undefined && <div style={{ position: "absolute", top: -80, bottom: -80, width: 1500, left: lerp(-1700, 1300, clamp((t - wipe + 0.24) / 0.48)), background: "#17141C", borderRight: "26px solid #FF7A1A", transform: "rotate(4deg)" }} />}
    <Tag t={t} at={pre("me") + 0.1} until={pre("course") - 0.05} x={540} y={330} text="RUBY" c="#17141C" /><Tag t={t} at={pre("course") + 0.1} until={pre("reward") - 0.15} x={540} y={330} text="KYLE" c="#17141C" />
    <Title t={t} until={TITLE} a="I SAVED HER LIFE" b="HE SAID IT WAS HIM" c="#FF7A1A" y={130} />
    <Captions t={t} lines={L} from={TITLE - 0.15} /><Audio src={staticFile("fire1/mix.wav")} /></AbsoluteFill></LookCtx.Provider>;
};
