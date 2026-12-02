// Shared episode helpers for v2 episodes (10 on). Episode 9 (tw/Episode.tsx) has its own copies of the same code.
// An episode file does: const tl = lines(timeline, lips); then writes one component per scene and passes them
// to <Shell>. See .claude/skills/whatif-episode/kit-reference.md.
import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { ease, pop, Lip, useT } from "../ll/kit";
import { World, Vignette, Grain, Cam, lerp, font, Captions, rnd } from "./kit";
import { T } from "../tw/sets";

export type TLine = { scene: string; who: string; text: string; start: number; end: number };
export type Timeline = { duration: number; lines: TLine[]; estimated?: boolean };
export type Lips = { open: string; shape: string };
export type ShotProps = { t: number; t0: number; t1: number };

export const lines = (timeline: Timeline, lips: Lips) => {
  const L = timeline.lines;
  const S = (i: number) => L[i].start;
  const E = (i: number) => L[i].end;
  const F = (i: number, f: number) => S(i) + (E(i) - S(i)) * f; // a fraction of the way through line i
  const first = (scene: string) => L.findIndex((l) => l.scene === scene);
  const find = (text: string) => { const i = L.findIndex((l) => l.text.startsWith(text)); if (i < 0) throw new Error(`no line starts with "${text}"`); return i; };
  const speaking = (t: number, who: string) => L.some((l) => l.who === who && t >= l.start && t <= l.end);
  const say = (t: number, who: string): { talk: boolean; lip?: Lip } => {
    const on = speaking(t, who), f = Math.round(t * 30);
    if (!on || !lips.shape[f]) return { talk: on };
    return { talk: on, lip: { o: Number(lips.open[f]) / 9, v: lips.shape[f] } };
  };
  return { L, S, E, F, first, find, say, speaking };
};

export const at = <V,>(t: number, list: [number, V][]): V => { let v = list[0][1]; for (const [a, x] of list) if (t >= a) v = x; return v; };
export type Seg = [number, Cam, Cam?];
// hard cuts between framings; each framing drifts (a slow push-in by default) so nothing is ever still
export const cuts = (t: number, segs: Seg[], end: number): Cam => {
  let k = 0;
  for (let i = 0; i < segs.length; i++) if (t >= segs[i][0]) k = i;
  const [a0, a, b = { x: a.x, y: a.y, z: a.z * 1.07 }] = segs[k], a1 = k + 1 < segs.length ? segs[k + 1][0] : end;
  const q = Math.min(1, Math.max(0, (t - a0) / Math.max(0.1, a1 - a0)));
  return { x: lerp(a.x, b.x, q), y: lerp(a.y, b.y, q), z: lerp(a.z, b.z, q) };
};
export const C = (x: number, y: number, z: number): Cam => ({ x, y, z });
export const WIDE = C(960, 540, 1);

// a set seen through the camera, with a colour grade (CSS filter + a soft-light tint), vignette and grain
export const Frame: React.FC<{ t: number; cam: Cam; filter?: string; tint?: string; tintO?: number; shake?: number; children: React.ReactNode; over?: React.ReactNode }> = ({ t, cam, filter, tint, tintO = 0.15, shake = 0, children, over }) => (
  <AbsoluteFill>
    <AbsoluteFill style={{ filter }}><World cam={cam} shake={shake} t={t}>{children}</World></AbsoluteFill>
    {tint && <AbsoluteFill style={{ background: tint, mixBlendMode: "soft-light", opacity: tintO }} />}
    <Vignette o={0.45} /><Grain t={t} o={0.09} />
    {over}
  </AbsoluteFill>
);
export const Flash: React.FC<{ t: number; at: number; c?: string; d?: number }> = ({ t, at: a, c = "#FFFFFF", d = 0.35 }) => (t < a || t > a + d ? null : <AbsoluteFill style={{ background: c, opacity: 1 - (t - a) / d }} />);
// a card that pops over the scene (screen space): fact cards, phone videos, emails
export const Card: React.FC<{ t: number; from: number; to?: number; x: number; y: number; w: number; h: number; rot?: number; bg?: string; children: React.ReactNode }> = ({ t, from, to = 1e9, x, y, w, h, rot = 0, bg = "#FFFFFF", children }) => {
  if (t < from || t > to) return null;
  const k = pop(t, from), out = ease(t, to - 0.2, to);
  return (
    <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
      <g transform={`translate(${x} ${y + (1 - k) * 60 + out * 40}) rotate(${rot}) scale(${0.7 + 0.3 * k})`} opacity={Math.min(1, k * 2) * (1 - out)}>
        <rect x={-w / 2 + 10} y={-h / 2 + 16} width={w} height={h} rx={28} fill="#05060F" opacity={0.45} />
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={28} fill={bg} stroke="#0B0E1A" strokeWidth={7} />
        {children}
      </g>
    </svg>
  );
};
export const VideoCard: React.FC<{ t: number; from: number; to: number; x: number; y: number; title: string; views: string; children: React.ReactNode; s?: number }> = ({ t, from, to, x, y, title, views, children, s = 1 }) => (
  <Card t={t} from={from} to={to} x={x} y={y} w={760 * s} h={560 * s} rot={-2} bg="#11131E">
    <g transform={`scale(${s})`}>
      <rect x={-350} y={-250} width={700} height={360} rx={16} fill="#1F2440" />
      <g>{children}</g>
      <rect x={-350} y={96} width={700} height={10} fill="#3A3F52" /><rect x={-350} y={96} width={700 * Math.min(1, (t - from) / Math.max(0.1, to - from))} height={10} fill="#FF3B3B" />
      <circle cx={-316} cy={176} r={30} fill="#5E78C9" /><T x={-270} y={166} s={34} w={900} a="start">{title}</T><T x={-270} y={212} s={28} w={700} c="#9AA3B5" a="start">{views}</T>
    </g>
  </Card>
);
export const Chip: React.FC<{ t: number; from: number; to?: number; text: string; left?: number }> = ({ t, from, to = 1e9, text, left = 60 }) => {
  if (t < from || t > to) return null;
  const k = pop(t, from);
  return <div style={{ position: "absolute", left, top: 50, padding: "10px 26px", borderRadius: 20, background: "rgba(11,14,26,0.88)", color: "#FFFFFF", fontFamily: font, fontWeight: 900, fontSize: 36, letterSpacing: 2, transform: `translateX(${(1 - k) * -60}px)`, opacity: Math.min(1, k * 2) }}>{text}</div>;
};
// dark gradient card background for rules, plans, numbers
export const Dark: React.FC<{ t: number; children: React.ReactNode; c?: string }> = ({ t, children, c = "#1B1F4A" }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 42%, ${c} 0%, #090B1C 78%)` }}>
    <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
      {Array.from({ length: 26 }, (_, i) => <circle key={i} cx={(rnd(i) * 1920 + t * (8 + rnd(i + 2) * 16)) % 1920} cy={rnd(i + 30) * 1080} r={3 + rnd(i + 9) * 8} fill="#FFFFFF" opacity={0.05 + 0.08 * Math.abs(Math.sin(t + i))} />)}
      {children}
    </svg>
    <Vignette /><Grain t={t} />
  </AbsoluteFill>
);
export const Split: React.FC<{ left: React.ReactNode; right: React.ReactNode }> = ({ left, right }) => (
  <AbsoluteFill>
    <AbsoluteFill style={{ clipPath: "polygon(0 0, 54% 0, 46% 100%, 0 100%)" }}>{left}</AbsoluteFill>
    <AbsoluteFill style={{ clipPath: "polygon(54% 0, 100% 0, 100% 100%, 46% 100%)" }}>{right}</AbsoluteFill>
    <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}><line x1={1037} y1={-10} x2={883} y2={1090} stroke="#FFFFFF" strokeWidth={14} /></svg>
  </AbsoluteFill>
);
// a running number top-right (money, views): green when still, yellow and bigger while it climbs
export const Counter: React.FC<{ t: number; value: (t: number) => number; show: boolean; label?: string; prefix?: string }> = ({ t, value, show, label, prefix = "$" }) => {
  if (!show) return null;
  const v = value(t), moving = Math.abs(value(t + 0.05) - v) > 0.5;
  return (
    <div style={{ position: "absolute", right: 44, top: 40, textAlign: "right", fontFamily: font, fontWeight: 900 }}>
      {label && <div style={{ fontSize: 22, letterSpacing: 3, color: "#B8F5CF", marginBottom: 4 }}>{label}</div>}
      <div style={{ display: "inline-block", padding: "10px 30px", borderRadius: 26, background: "rgba(11,14,26,0.9)", border: `5px solid ${moving ? "#FFE14A" : "#3BE07A"}`, fontSize: 56,
        color: moving ? "#FFE14A" : "#6BFFA6", fontVariantNumeric: "tabular-nums", transform: `scale(${moving ? 1.12 : 1})`, transformOrigin: "right top" }}>{prefix}{Math.round(v).toLocaleString("en-US")}</div>
    </div>
  );
};

// the episode: picks the scene component by time, adds the HUD, captions and audio
// title card (user tip 2026-12-02): a slammed ribbon with the scene's name, 1.4 s at the scene change (the mix puts
// an airy swoosh there). Over the picture, never a still screen.
export const TitleCard: React.FC<{ t: number; at: number; text: string; top: number; size?: number }> = ({ t, at, text, top, size = 84 }) => {
  if (t < at || t > at + 1.4) return null;
  const k = pop(t, at), out = ease(t, at + 1.1, at + 1.4);
  return <div style={{ position: "absolute", top, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: 1 - out, transform: `translateX(${out * 400}px) rotate(-3deg) scale(${1.6 - 0.6 * Math.min(1, k)})` }}>
    <div style={{ background: "#FFE14A", border: "8px solid #0B0E1A", borderRadius: 18, padding: "6px 34px", fontFamily: font, fontWeight: 900, fontSize: size, color: "#0B0E1A", letterSpacing: 2, boxShadow: "0 12px 0 rgba(0,0,0,0.35)" }}>{text}</div>
  </div>;
};
export const sceneTitles = (L: TLine[], titles: Record<string, string> | undefined, t: number, top: number, size?: number) => titles ? L.map((l, i) => i > 0 && l.scene !== L[i - 1].scene && titles[l.scene] ? <TitleCard key={i} t={t} at={(L[i - 1].end + l.start) / 2} text={titles[l.scene]} top={top} size={size} /> : null) : null;
export const Shell: React.FC<{ timeline: Timeline; name: string; shots: Record<string, React.FC<ShotProps>>; colors: Record<string, string>; hud?: (t: number, scene: string) => React.ReactNode; captions?: boolean; titles?: Record<string, string> }> = ({ timeline, name, shots, colors, hud, titles, captions = true }) => {
  const { t } = useT();
  const L = timeline.lines;
  const SHOTS: { name: string; a: number; b: number }[] = [];
  L.forEach((l, i) => { const last = SHOTS[SHOTS.length - 1]; if (last && last.name === l.scene) last.b = i; else SHOTS.push({ name: l.scene, a: i, b: i }); });
  const shotStart = (k: number) => (k === 0 ? 0 : (L[SHOTS[k - 1].b].end + L[SHOTS[k].a].start) / 2);
  let k = 0;
  while (k + 1 < SHOTS.length && t >= shotStart(k + 1)) k++;
  const Shot = shots[SHOTS[k].name];
  if (!Shot) throw new Error(`no component for scene "${SHOTS[k].name}"`);
  const t0 = shotStart(k), t1 = k + 1 < SHOTS.length ? shotStart(k + 1) : timeline.duration;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Shot t={t} t0={t0} t1={t1} />
      {hud?.(t, SHOTS[k].name)}
      {sceneTitles(L, titles, t, 150)}
      {captions && <Captions t={t} lines={L} colors={colors} />}
      {!("estimated" in timeline) && <Audio src={staticFile(`${name}/mix.wav`)} />}
    </AbsoluteFill>
  );
};
