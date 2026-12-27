// Film engine for the simple looks: shots timed from line ids, one title, plain captions, two vote cards. One thing on top of the picture at a time.
import React from "react";
import { AbsoluteFill, Audio, Composition, staticFile, useCurrentFrame } from "remotion";
import { captionGroups } from "../hq/fx";
import { clamp, easeOut, lerp, Lips, Look, LookCtx } from "./kit";

type Line = { id: string; who: string; start: number; end: number; text: string; at?: number[] };
// captions start when the word is really said (`at`, from tts/wordtimes.py), not by letter count
const groups = (l: Line) => { let i = 0; return captionGroups(l as any).map((g) => g.map((q) => ({ ...q, a: l.at?.[i++] ?? q.a }))); };
export const useTimes = (tl: any) => {
  const L = tl.lines as Line[], li = (id: string) => { const l = L.find((x) => x.id === id); if (!l) throw new Error("no line " + id); return l; };
  return { L, s: (id: string) => li(id).start, e: (id: string) => li(id).end, f: (id: string, k: number) => lerp(li(id).start, li(id).end, k) };
};
export type ShotFn = (t: number, a: number, b: number) => React.ReactNode;
export const F = "'Inter Display', Inter, sans-serif";
const Title: React.FC<{ t: number; until: number; a: string; b: string; tint: string }> = ({ t, until, a, b, tint }) => <div style={{ position: "absolute", left: 60, right: 60, top: 215, textAlign: "center", fontFamily: F, fontWeight: 900, lineHeight: 1.02, letterSpacing: -2, opacity: clamp((until - t) / 0.2) }}>
  <div style={{ display: "inline-block", background: "#17131F", color: "#FFF9F0", fontSize: 84, padding: "14px 34px 18px", borderRadius: 22 }}>{a}</div><br /><div style={{ display: "inline-block", background: tint, color: "#17131F", fontSize: 84, padding: "14px 34px 18px", borderRadius: 22, marginTop: 10 }}>{b}</div></div>;
const Cap: React.FC<{ text: string; k: number }> = ({ text, k }) => <div style={{ position: "absolute", left: 70, right: 70, top: 1440, textAlign: "center", opacity: clamp(k * 2) }}><span style={{ display: "inline-block", fontFamily: F, fontWeight: 800, fontSize: 70, lineHeight: 1.1, color: "#FFF9F0", letterSpacing: -1, background: "rgba(23,19,31,0.78)", padding: "10px 30px 16px", borderRadius: 24 }}>{text}</span></div>;
const Vote: React.FC<{ t: number; at: [number, number]; a: string; b: string; tint: string }> = ({ t, at, a, b, tint }) => <>{[a, b].map((x, i) => { const k = easeOut(t, at[i], at[i] + 0.3); return <div key={x} style={{ position: "absolute", left: i ? 550 : 60, width: 470, top: 1290, minHeight: 250, borderRadius: 30, background: i ? tint : "#17131F", color: i ? "#17131F" : "#FFF9F0", fontFamily: F, textAlign: "center", padding: "16px 22px 24px", boxSizing: "border-box", opacity: k, transform: `translateY(${(1 - k) * 60}px)` }}><div style={{ fontSize: 100, fontWeight: 900, lineHeight: 1 }}>{i ? "B" : "A"}</div><div style={{ fontSize: 52, fontWeight: 800, lineHeight: 1.08, letterSpacing: -1 }}>{x}</div></div>; })}</>;

export const makeFilm = (o: { id: string; ep: string; tl: any; look: Look; tint: string; title: [string, string]; titleUntil: number; vote: { line: string; at: [number, number]; a: string; b: string }; shots: [number, ShotFn][] }) => {
  const L = o.tl.lines as Line[], dur = Math.ceil((L[L.length - 1].end + 0.55) * 30), vs = L.find((l) => l.id === o.vote.line)!, end = L[L.length - 1].end + 0.6;
  o.shots.forEach(([a], i) => { if (i && a <= o.shots[i - 1][0]) throw new Error(`${o.ep}: shot ${i} starts before the one before it`); });
  const Film: React.FC = () => {
    const t = useCurrentFrame() / 30, i = Math.max(0, o.shots.findIndex((_, k) => k + 1 === o.shots.length || t < o.shots[k + 1][0])), [a, draw] = o.shots[i], b = o.shots[i + 1]?.[0] ?? end;
    const l = L.find((q) => t >= q.start && t < q.end + 0.12), g = l && t > o.titleUntil && groups(l).reverse().find((q) => t >= q[0].a), va = o.vote.at.map((k) => lerp(vs.start, vs.end, k)) as [number, number];
    return <AbsoluteFill style={{ background: "#111" }}><Audio src={staticFile(`${o.ep}/mix.wav`)} />
      <LookCtx.Provider value={o.look}>{draw(t, a, b)}</LookCtx.Provider>
      {t < o.titleUntil && <Title t={t} until={o.titleUntil} a={o.title[0]} b={o.title[1]} tint={o.tint} />}
      {g && t < va[0] && <Cap text={g.map((q: any) => q.w).join(" ")} k={easeOut(t, g[0].a - 0.04, g[0].a + 0.1)} />}
      {t >= va[0] && <Vote t={t} at={va} a={o.vote.a} b={o.vote.b} tint={o.tint} />}
    </AbsoluteFill>;
  };
  return () => <Composition id={o.id} component={Film} durationInFrames={dur} fps={30} width={1080} height={1920} />;
};
// a mouth only moves on that person's own lines
export const lipsFor = (tl: any, lips: Lips) => (who: string, t: number) => (tl.lines as Line[]).some((l) => l.who === who && t >= l.start - 0.1 && t < l.end + 0.1) ? lips : undefined;
