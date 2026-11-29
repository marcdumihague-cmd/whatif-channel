// Shared vertical teaser (1080x1920) for Shorts, TikTok and Reels: pieces of an episode (with its own sound)
// in a phone frame, the title question on top, word-by-word captions under it, then an end card with a
// spoken call to action. One file works on every platform (no "link below" / "link in bio" in the video).
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { ease, pop } from "../ll/kit";
import { Captions, font, Vignette, Grain } from "./kit";
import { TLine } from "./episode";

const FPS = 30;
export const teaserLength = (segs: [number, number][], ctaDuration: number) => segs.reduce((s, [a, b]) => s + b - a, 0) + ctaDuration + 1.2;

const Header: React.FC<{ t: number; words: string; accent: string[] }> = ({ t, words, accent }) => (
  <div style={{ position: "absolute", top: 240, left: 50, right: 50, textAlign: "center", fontFamily: font, fontWeight: 900, fontSize: 88, lineHeight: 1.04, letterSpacing: -2 }}>
    {words.split(" ").map((w, i) => { const p = pop(t, 0.05 + i * 0.05); return <span key={i} style={{ display: "inline-block", margin: "0 0.14em", opacity: Math.min(1, p * 2), transform: `translateY(${(1 - p) * 30}px)`, color: accent.includes(w) ? "#FFE14A" : "#FFFFFF", WebkitTextStroke: "12px #0B0E1A", paintOrder: "stroke fill" }}>{w}</span>; })}
  </div>
);
const Piece: React.FC<{ et0: number; et1: number; Episode: React.FC<{ captions?: boolean }>; lines: TLine[]; colors: Record<string, string>; zoom: boolean }> = ({ et0, et1, Episode, lines, colors, zoom }) => {
  const frame = useCurrentFrame(), et = et0 + frame / FPS;
  const s = zoom ? 0.7 : 0.5625, h = 1080 * s;
  const fade = Math.min(zoom ? 1 : ease(frame / FPS, 0, 0.15), 1 - ease(et, et1 - 0.15, et1));
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 610, left: 0, width: 1080, height: h, overflow: "hidden", borderRadius: 40, background: "#0B0E1A", opacity: fade, boxShadow: "0 30px 80px rgba(0,0,0,0.6)" }}>
        <div style={{ position: "absolute", left: 540 - 960 * s, top: 0, width: 1920, height: 1080, transform: `scale(${s})`, transformOrigin: "0 0" }}>
          <Sequence from={-Math.round(et0 * FPS)}><Episode captions={false} /></Sequence>
        </div>
      </div>
      <Captions t={et} lines={lines} colors={colors} y={610 + h + 70} />
    </AbsoluteFill>
  );
};
export const Teaser: React.FC<{ Episode: React.FC<{ captions?: boolean }>; lines: TLine[]; colors: Record<string, string>; segs: [number, number][]; header: string; accent: string[]; ctaAudio: string; bg: string; cta: (t: number) => React.ReactNode }> = ({ Episode, lines, colors, segs, header, accent, ctaAudio, bg, cta }) => {
  const frame = useCurrentFrame();
  let from = 0;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 42%, ${bg} 0%, #090B1C 78%)` }}>
      {segs.map(([a, b], i) => { const start = from, n = Math.round((b - a) * FPS); from += n; return <Sequence key={i} from={start} durationInFrames={n}><Piece et0={a} et1={b} Episode={Episode} lines={lines} colors={colors} zoom={i === 0} /></Sequence>; })}
      {frame < from && <Header t={frame / FPS} words={header} accent={accent} />}
      <Sequence from={from}><CtaClock render={cta} /><Audio src={staticFile(ctaAudio)} /></Sequence>
      <Vignette o={0.35} /><Grain t={frame / FPS} o={0.06} />
    </AbsoluteFill>
  );
};
const CtaClock: React.FC<{ render: (t: number) => React.ReactNode }> = ({ render }) => <AbsoluteFill>{render(useCurrentFrame() / FPS)}</AbsoluteFill>;
// the end card's text blocks
export const CtaText: React.FC<{ t: number; at: number; top: number; size: number; children: React.ReactNode }> = ({ t, at, top, size, children }) => (
  <div style={{ position: "absolute", top, left: 50, right: 50, textAlign: "center", fontFamily: font, fontWeight: 900, fontSize: size, lineHeight: 1.06, color: "#FFFFFF", opacity: Math.min(1, pop(t, at) * 2), transform: `scale(${0.85 + 0.15 * Math.min(1, pop(t, at))})`, WebkitTextStroke: "12px #0B0E1A", paintOrder: "stroke fill" }}>{children}</div>
);
