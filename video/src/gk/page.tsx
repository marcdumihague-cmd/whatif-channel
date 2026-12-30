// Ghost's comic page for new stories (from kd/Film.tsx): grey scenes, and one or two colours that MEAN something.
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { Stage, Plane, Cam, DAY, INK, clamp, ease, easeOut, lerp, lipAt, Light, noise, rnd } from "../hq/core";
import { Actor, ActorProps } from "../hq/body";
import * as FX from "../hq/fx";
import { P, Panel, Tag, drift } from "../kd/Film";

export type Line = { id: string; who: string; text: string; start: number; end: number; at?: number[]; scene: string };
export const timing = (tl: { lines: unknown }, lips: Parameters<typeof lipAt>[0]) => {
  const L = tl.lines as Line[], li = (id: string) => { const l = L.find((x) => x.id === id); if (!l) throw new Error(`no line "${id}"`); return l; };
  const s = (id: string) => li(id).start, e = (id: string) => li(id).end, f = (id: string, k: number) => lerp(s(id), e(id), k);
  return { L, s, e, f,
    w: (id: string, i: number) => li(id).at?.[i] ?? f(id, i / li(id).text.split(" ").length), // the moment word i is said
    pre: (id: string) => { const i = L.indexOf(li(id)); return i ? (L[i - 1].end + L[i].start) / 2 : 0; },
    say: (t: number, who: string) => L.some((l) => l.who === who && t >= l.start && t <= l.end) ? { talk: true, lip: lipAt(lips, Math.round(t * 30)) } : { talk: false } };
};
export const GREY = "grayscale(1) contrast(1.5) brightness(1.15)", PARTY = "grayscale(1) contrast(1.25) brightness(1.9)", DIM = "grayscale(1) contrast(1.35) brightness(0.62)", BLACK = "grayscale(1) contrast(1.3) brightness(0.34)";
// grey everywhere except one hue: alpha = how blue / how red a pixel is, laid over its grey copy
const keep = (id: string, m: string) => <filter id={id} colorInterpolationFilters="sRGB" x="-20%" y="-20%" width="140%" height="140%"><feColorMatrix in="SourceGraphic" type="matrix" values="0.36 0.92 0.12 0 -0.13 0.36 0.92 0.12 0 -0.13 0.36 0.92 0.12 0 -0.13 0 0 0 1 0" result="g" /><feColorMatrix in="SourceGraphic" type="matrix" values={`1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 ${m}`} result="c" /><feComposite in="c" in2="SourceAlpha" operator="in" result="c2" /><feMerge><feMergeNode in="g" /><feMergeNode in="c2" /></feMerge></filter>;
// two-colour print: everything becomes navy to ice blue, only fire and gold keep their orange
// old photo: brown to cream; "sepiaB" also keeps blue, for the moment colour comes back
const sepia = (id: string, m: string) => <filter key={id} id={id} colorInterpolationFilters="sRGB" x="0" y="0" width="100%" height="100%"><feColorMatrix in="SourceGraphic" type="matrix" values="0.42 0.85 0.18 0 -0.16 0.42 0.85 0.18 0 -0.16 0.42 0.85 0.18 0 -0.16 0 0 0 1 0" result="g" /><feComponentTransfer in="g" result="n"><feFuncR type="table" tableValues="0.1 0.36 0.68 0.91 1" /><feFuncG type="table" tableValues="0.06 0.24 0.52 0.81 0.97" /><feFuncB type="table" tableValues="0.05 0.15 0.36 0.62 0.88" /></feComponentTransfer><feColorMatrix in="SourceGraphic" type="matrix" values={`1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 ${m}`} result="c" /><feMerge><feMergeNode in="n" /><feMergeNode in="c" /></feMerge></filter>;
const duo = <filter id="duo" colorInterpolationFilters="sRGB" x="0" y="0" width="100%" height="100%"><feColorMatrix in="SourceGraphic" type="matrix" values="0.42 0.85 0.18 0 -0.16 0.42 0.85 0.18 0 -0.16 0.42 0.85 0.18 0 -0.16 0 0 0 1 0" result="g" /><feComponentTransfer in="g" result="n"><feFuncR type="table" tableValues="0.03 0.1 0.36 0.72 0.98" /><feFuncG type="table" tableValues="0.05 0.18 0.5 0.83 0.99" /><feFuncB type="table" tableValues="0.16 0.42 0.78 0.96 1" /></feComponentTransfer><feColorMatrix in="SourceGraphic" type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 6 0 -6 0 -2.9" result="c" /><feMerge><feMergeNode in="n" /><feMergeNode in="c" /></feMerge></filter>;
export const Filters = <svg width={0} height={0} style={{ position: "absolute" }}><defs>{keep("kBlue", "-5 0 5 0 -1.5")}{keep("kRed", "6 -6 0 0 -2.6")}{keep("kOrange", "6 0 -6 0 -3")}{duo}{sepia("sepia", "0 0 0 0 0")}{sepia("sepiaB", "-6 0 6 0 -1.6")}</defs></svg>;
// a person; ink = which colour of their clothes stays
export const Who: React.FC<ActorProps & { ink?: "kBlue" | "kRed" | "kOrange"; dark?: number }> = ({ ink, dark = 1, ...p }) => <g style={{ filter: `${ink ? `url(#${ink})` : GREY}${dark < 1 ? ` brightness(${dark})` : ""}` }}><Actor light={DAY} {...p} /></g>;
export const Shot: React.FC<{ t: number; a: number; from: Cam; to: Cam; set: React.ReactNode; look?: string; children?: React.ReactNode }> = ({ t, a, from, to, set, look = GREY, children }) => <Stage cam={drift(t, a, from, to)}><AbsoluteFill style={{ filter: look }}>{set}</AbsoluteFill><Plane>{children}</Plane></Stage>;
export const Small: React.FC<{ t: number; at: number; text: string; c: string; x?: number; y?: number }> = ({ t, at, text, c, x = 230, y = 60 }) => <AbsoluteFill style={{ transform: `translate(${x}px, ${y}px) scale(0.42)`, transformOrigin: "50% 420px" }}><FX.Slam t={t} at={at} until={1e6} text={text} c={c} y={420} /></AbsoluteFill>;
export const T: React.FC<{ x: number; y: number; s: number; c?: string; a?: "start" | "middle"; w?: number; children: React.ReactNode }> = ({ x, y, s, c = INK, a = "middle", w = 900, children }) => <text x={x} y={y} fontSize={s} fill={c} textAnchor={a} fontWeight={w} fontFamily={FX.font} stroke="none" letterSpacing={-1}>{children}</text>;
export const svg = (n: React.ReactNode) => <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{n}</svg>;
// a phone that fills a panel; children are drawn on its 700x1300 screen, 0,0 = the middle
export const Phone: React.FC<{ t: number; bg?: string; back?: string; r?: number; z?: number; children: React.ReactNode }> = ({ t, bg = "#FFFFFF", back = "#8E8E9C", r = -3, z = 1, children }) => svg(<g>
  <rect x={-300} y={-300} width={1700} height={2600} fill={back} />{Array.from({ length: 18 }, (_, i) => <path key={i} d={`M${-500 + i * 130} -300L${-900 + i * 130} 2300`} stroke="#FFFFFF" strokeWidth={30} opacity={0.12} />)}
  <g transform={`translate(${540 + noise(t * 0.7, 2) * 8} ${960 + noise(t * 0.7, 5) * 8}) rotate(${r}) scale(${z})`}><rect x={-392} y={-712} width={784} height={1424} rx={96} fill="#17171F" stroke={INK} strokeWidth={12} /><rect x={-350} y={-660} width={700} height={1320} rx={58} fill={bg} /><rect x={-90} y={-694} width={180} height={20} rx={10} fill="#3A3A48" />{children}</g></g>);

export const film = (o: { ep: string; L: Line[]; pages: [number, React.FC<P>][]; duration: number; title: [string, string]; titleUntil: number; hit: number[]; accent: string; titleC?: string; night?: (t: number) => number; part: [number, number]; label?: string }): React.FC => () => {
  const t = useCurrentFrame() / 30, pages = o.pages; let k = 0; pages.forEach(([a], i) => { if (t >= a) k = i; });
  const [a, Page] = pages[k], b = k + 1 < pages.length ? pages[k + 1][0] : o.duration, n = o.night?.(t) ?? 0;
  const slam = [...o.hit, a].reduce((q, x) => (t >= x && t < x + 0.35 ? q + Math.exp(-(t - x) * 12) * (x === a ? 6 : 22) : q), 0);
  return (
    <AbsoluteFill style={{ background: "#FFFFFF" }}>
      <Audio src={staticFile(`${o.ep}/mix.wav`)} />{Filters}
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(circle, #D5D5DE 22%, transparent 26%)", backgroundSize: "22px 22px" }} />
      {n > 0 && <AbsoluteFill style={{ background: "#0D0D14", backgroundImage: "radial-gradient(circle, #2A2A36 22%, transparent 26%)", backgroundSize: "22px 22px", opacity: n }} />}
      <AbsoluteFill style={{ transform: `translate(${Math.sin(t * 90) * slam}px, ${Math.cos(t * 77) * slam}px) scale(${1 + ease(t, a, b) * 0.025})` }}><Page t={t} a={a} b={b} /></AbsoluteFill>
      {t < o.titleUntil && <AbsoluteFill style={{ transform: "scale(0.72)", transformOrigin: "50% 200px" }}><FX.HookTitle t={t} l1={o.title[0]} l2={o.title[1]} until={1e6} y={300} c={o.titleC ?? o.accent} /></AbsoluteFill>}
      {t >= o.part[0] && t < o.part[1] && <div style={{ position: "absolute", left: 60, top: 226, fontFamily: FX.font, fontWeight: 900, fontSize: 46, color: "#FFF", background: INK, border: "4px solid #FFF", padding: "8px 22px", transform: "rotate(-2deg)" }}>{o.label ?? "PART 1"}</div>}
      <FX.Captions t={t} lines={o.L} colors={Object.fromEntries(o.L.map((l) => [l.who, o.accent]))} />
    </AbsoluteFill>
  );
};
export { Panel, Tag, clamp, easeOut, rnd };
export type { Light };
