// Shared film shell for the nk stories: hard cuts, one shot at a time, plain captions, a title for the first ~1.7 s.
import React from "react";
import { AbsoluteFill, Audio, Composition, staticFile, useCurrentFrame } from "remotion";
import { captionGroups } from "../hq/fx";
import { Caption, Lips, Look, LookName, Title, easeOut, lerp } from "./kit";

type Line = { id: string; who: string; text: string; start: number; end: number; at?: number[] }; // at = real start of every word (tts/wordtimes.py)
const groups = (l: Line) => { let i = 0; return captionGroups(l as any).map((g) => g.map((q) => ({ ...q, a: l.at?.[i++] ?? q.a }))); };
export type Beat = [number, (t: number, a: number, b: number) => React.ReactNode]; // start time, what it shows
export const times = (tl: { lines: unknown[] }) => { const L = tl.lines as Line[], at = (id: string) => { const l = L.find((x) => x.id === id); if (!l) throw new Error("no line " + id); return l; };
  const s = (id: string) => at(id).start, e = (id: string) => at(id).end;
  return { L, s, e, f: (id: string, k: number) => lerp(s(id), e(id), k), w: (id: string, i: number) => at(id).at?.[i] ?? s(id), /* when word i is said */ pre: (id: string) => { const i = L.indexOf(at(id)); return i ? (L[i - 1].end + L[i].start) / 2 : 0; }, end: L[L.length - 1].end + 0.55 }; };
export const film = (id: string, name: string, look: LookName, tl: { lines: unknown[] }, beats: Beat[], title: [string, string], titleEnd: number, hold = 0) => {
  const T = times(tl), { L } = T, end = T.end + hold; beats.forEach(([a], i) => { if (i && a <= beats[i - 1][0]) throw new Error(`beat ${i} starts at ${a}, before the one in front of it`); });
  const Film: React.FC = () => { const t = useCurrentFrame() / 30, i = beats.reduce((q, [a], j) => (t >= a - 1e-6 ? j : q), 0), a = beats[i][0], b = beats[i + 1]?.[0] ?? end;
    const l = L.find((q, j) => t >= q.start && t < Math.min(q.end + 0.12, L[j + 1]?.start ?? 1e9)), g = l ? groups(l).reverse().find((q) => t >= q[0].a) : undefined;
    return <Look.Provider value={look}><AbsoluteFill style={{ background: "#0B0918" }}><Audio src={staticFile(`${name}/mix.wav`)} />{beats[i][1](t, a, b)}
      {g && <Caption key={g[0].a} text={g.map((q) => q.w).join(" ")} k={easeOut(t, g[0].a - 0.04, g[0].a + 0.1)} />}<Title t={t} until={titleEnd} a={title[0]} b={title[1]} /></AbsoluteFill></Look.Provider>; };
  return () => <Composition id={id} component={Film} durationInFrames={Math.ceil(end * 30)} fps={30} width={1080} height={1920} />;
};
export const speak = (L: Line[], lips: Lips) => (t: number, who: string) => ({ lips: L.some((l) => l.who === who && t >= l.start - 0.05 && t <= l.end + 0.05) ? lips : undefined });
