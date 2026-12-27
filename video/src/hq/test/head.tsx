// Preview of head.tsx. t: 0 grid A, 1 grid B, 2 close-ups, 3 turn strip, 4 mouths, 5+ motion strip
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { DAY, Emo, INK, NIGHT, Who, dark, mix } from "../core";
import { Head, HeadBack, HeadProps, SKIN } from "../head";

const One: React.FC<HeadProps & { x: number; y: number; z?: number; label?: string }> = ({ x, y, z = 1, label, ...p }) => (
  <g transform={`translate(${x} ${y}) scale(${z})`}>
    <HeadBack {...p} /><path d="M-34 -50L-38 30Q-90 44 -130 80L130 80Q90 44 38 30L34 -50Z" fill={mix(dark(SKIN[p.who], 0.22), "#8A3A4C", 0.25)} stroke={INK} strokeWidth={4} /><Head {...p} />
    {label && <text y={74} fontSize={30} textAnchor="middle" fontFamily="sans-serif" fontWeight={700} fill="#FFF" stroke="#1A1428" strokeWidth={6} paintOrder="stroke">{label}</text>}
  </g>);
const ALL: Emo[] = ["neutral", "happy", "love", "smug", "angry", "furious", "sad", "cry", "shocked", "scared", "worried", "determined", "laugh", "asleep"];
const CAST: Who[] = ["ME", "IVY", "HALE", "BRETT", "NURSE", "DOCTOR"];
export const Sheet: React.FC<{ page: number; tt?: number; who?: Who }> = ({ page, tt = 0.9, who = "IVY" }) => (
  <AbsoluteFill style={{ background: page === 3 ? "#2C2850" : "linear-gradient(#C98F6A,#6A5A92)" }}><svg viewBox="0 0 1080 1920" width={1080} height={1920}>
    {page < 2 && CAST.map((w, r) => ALL.slice(page * 7, page * 7 + 7).map((em, c) => <One key={w + em} who={w} t={tt} emo={em} turn={c % 2 ? 0.45 : -0.35} x={80 + c * 153} y={250 + r * 312} z={0.78} label={em} />))}
    {page === 2 && ([["ME", "determined", 0.4], ["IVY", "love", -0.4], ["HALE", "furious", 0.5], ["BRETT", "smug", -0.35]] as [Who, Emo, number][]).map(([w, em, tu], i) => <One key={w} who={w} t={tt} emo={em} turn={tu} x={270 + (i % 2) * 540} y={760 + floor2(i) * 900} z={2.1} light={tt > 1.5 ? NIGHT : DAY} />)}
    {page === 9 && ([["neutral", 0], ["smug", -0.5], ["angry", 0.5], ["happy", 0.35]] as [Emo, number][]).map(([em, tu], i) => <One key={em} who={who} t={tt} emo={em} turn={tu} x={270 + (i % 2) * 540} y={760 + floor2(i) * 900} z={2.3} />)}
    {page === 8 && (["neutral", "smug", "angry", "sad", "cry", "happy"] as Emo[]).map((em, r) => [-0.5, 0, 0.5].map((tu, c) => <One key={em + tu} who={who} t={tt} emo={em} turn={tu} x={180 + c * 360} y={310 + r * 318} z={0.98} label={c ? undefined : em} />))}
    {page === 7 && ([["HALE", "asleep", 0.35], ["DOCTOR", "worried", -0.4], ["NURSE", "determined", 0.5], ["BRETT", "laugh", -0.35]] as [Who, Emo, number][]).map(([w, em, tu], i) => <One key={w} who={w} t={tt} emo={em} turn={tu} outfit="gown" x={270 + (i % 2) * 540} y={760 + floor2(i) * 900} z={2.1} />)}
    {page === 3 && CAST.map((w, r) => [-1, -0.6, -0.25, 0, 0.35, 0.7, 1].map((tu, c) => <One key={w + tu} who={w} t={tt} emo="neutral" turn={tu} light={r % 2 ? NIGHT : DAY} x={80 + c * 153} y={250 + r * 312} z={0.78} />))}
    {page === 4 && (["neutral", "angry", "sad", "happy", "furious"] as Emo[]).map((em, r) => ["X", "A", "B", "C", "D", "E", "F", "G", "H"].map((v, c) => <One key={em + v} who={CAST[r === 4 ? 2 : r]} t={tt} emo={em} turn={0.25} lip={{ o: v === "X" ? 0 : 0.95, v }} x={64 + c * 119} y={260 + r * 370} z={0.62} label={v} />))}
    {page === 5 && Array.from({ length: 12 }, (_, i) => { const u = tt + i * 0.1; return <One key={i} who={who} t={u} emo={[[0, "happy"], [0.35, "shocked"], [0.8, "cry"], [2, "furious"], [2.6, "laugh"]]} talk={u > 1.6} swing={Math.sin(u * 5) * 1.6} turn={Math.sin(u * 2) * 0.6} light={u > 3 ? NIGHT : DAY} x={180 + (i % 3) * 360} y={400 + Math.floor(i / 3) * 460} z={1.35} label={u.toFixed(1)} />; })}
    {page === 6 && ALL.slice(0, 12).map((em, i) => <One key={em} who={who} t={tt} emo={em} turn={i % 2 ? 0.4 : -0.3} x={180 + (i % 3) * 360} y={400 + Math.floor(i / 3) * 460} z={1.35} label={em} />)}
  </svg></AbsoluteFill>
);
const floor2 = (i: number) => Math.floor(i / 2);
const Live = () => { const t = useCurrentFrame() / 30; return <Sheet page={t < 5 ? Math.floor(t) : 5} tt={t < 5 ? 0.9 : t - 5} />; };
const isRemotion = typeof window !== "undefined";
if (isRemotion) registerRoot(() => <Composition id="HeadTest" component={Live} width={1080} height={1920} fps={30} durationInFrames={240} />);
