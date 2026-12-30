// Ghost's profile picture (GhostPic, 1080x1080, checked as a circle) and YouTube banner (GhostBanner, 2560x1440; phones show only the
// middle 1546x423, computers the middle 2560x423). The ghost is the channel's mascot: no characters and no drawing style of any one
// series, so it stays true whatever comes next (user, 2026-12-30). ENTRY=src/brand/ghost.tsx
import React from "react";
import { AbsoluteFill, Still, registerRoot } from "remotion";
import { INK } from "../hq/core";
import { font } from "../hq/fx";

const RED = "#F01530", SHADE = "#C9C9D8";
const Dots: React.FC<{ s: number }> = ({ s }) => <AbsoluteFill style={{ backgroundImage: "radial-gradient(circle, #8E0218 30%, transparent 34%)", backgroundSize: `${s}px ${s}px`, WebkitMaskImage: "linear-gradient(200deg, transparent 30%, #000 100%)", opacity: 0.55 }} />;
const SHEET = "M-410 455 C-420 330 -352 150 -346 -40 C-338 -300 -190 -448 0 -448 C190 -448 338 -300 346 -40 C352 150 420 330 410 455 C360 395 300 395 262 455 C220 505 160 505 122 455 C86 405 24 405 -14 455 C-54 505 -112 505 -150 455 C-190 405 -240 405 -278 455 C-316 505 -376 505 -410 455 Z";
type Mood = "sly" | "shock" | "love" | "angry";
const line = { fill: "none", stroke: INK, strokeWidth: 26, strokeLinecap: "round" as const };
const Eye: React.FC<{ x: number; rx?: number; ry?: number }> = ({ x, rx = 52, ry = 82 }) => <g><ellipse cx={x} cy={-95} rx={rx} ry={ry} fill={INK} /><ellipse cx={x + 16} cy={-95 - ry * 0.42} rx={rx * 0.32} ry={rx * 0.38} fill="#FFF" /></g>;
const HEART = "M0 62 C-90 0 -84 -66 -40 -66 C-14 -66 0 -44 0 -30 C0 -44 14 -66 40 -66 C84 -66 90 0 0 62 Z";
const FACE: Record<Mood, React.ReactNode> = {
  sly: <><Eye x={-122} /><Eye x={122} /><path d="M-206 -214 L-60 -196" {...line} /><path d="M56 -232 C100 -274 160 -276 206 -240" {...line} /><path d="M-96 92 C-20 150 90 140 146 44" {...line} /><path d="M126 34 C142 34 158 42 166 54" {...line} strokeWidth={20} /></>,
  shock: <><Eye x={-122} rx={62} ry={96} /><Eye x={122} rx={62} ry={96} /><path d="M-200 -250 C-160 -290 -110 -290 -76 -262 M76 -262 C110 -290 160 -290 200 -250" {...line} /><ellipse cx={0} cy={108} rx={58} ry={84} fill={INK} /></>,
  love: <><path d={HEART} transform="translate(-122 -95) scale(1.25)" fill={RED} stroke={INK} strokeWidth={14} /><path d={HEART} transform="translate(122 -95) scale(1.25)" fill={RED} stroke={INK} strokeWidth={14} /><path d="M-92 70 C-60 176 60 176 92 70 Z" fill={INK} stroke={INK} strokeWidth={22} strokeLinejoin="round" /></>,
  angry: <><Eye x={-122} ry={68} /><Eye x={122} ry={68} /><path d="M-226 -226 L-58 -164 M226 -226 L58 -164" {...line} strokeWidth={32} /><path d="M-88 126 C-50 70 50 70 88 126" {...line} /></>,
};
const Ghost: React.FC<{ x: number; y: number; z: number; r?: number; mood: Mood }> = ({ x, y, z, r = 0, mood }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${z})`}>
  <path d={SHEET} fill="#FFF" stroke={INK} strokeWidth={26} strokeLinejoin="round" />
  <clipPath id={"c" + mood}><path d={SHEET} /></clipPath>
  <path clipPath={`url(#c${mood})`} d="M190 -420 C290 -260 300 -60 296 120 C292 260 310 380 340 560 L480 560 L480 -420 Z" fill={SHADE} />
  <path d={SHEET} fill="none" stroke={INK} strokeWidth={26} strokeLinejoin="round" />
  {FACE[mood]}
</g>;

const Pic: React.FC = () => <AbsoluteFill style={{ background: RED }}><Dots s={34} />
  <svg viewBox="0 0 1080 1080" width={1080} height={1080} style={{ position: "absolute" }}><Ghost x={540} y={525} z={0.93} mood="sly" /></svg></AbsoluteFill>;

const Banner: React.FC = () => <AbsoluteFill style={{ background: RED }}><Dots s={30} />
  <svg viewBox="0 0 2560 1440" width={2560} height={1440} style={{ position: "absolute" }}>
    <Ghost x={262} y={730} z={0.33} r={-7} mood="angry" /><Ghost x={682} y={716} z={0.38} mood="sly" />
    <Ghost x={1880} y={716} z={0.38} mood="shock" /><Ghost x={2300} y={730} z={0.33} r={7} mood="love" />
  </svg>
  <div style={{ position: "absolute", left: 850, width: 860, top: 560, textAlign: "center", fontFamily: font, fontWeight: 900, color: "#FFF", paintOrder: "stroke fill", lineHeight: 1 }}>
    <div style={{ fontSize: 210, letterSpacing: -4, WebkitTextStroke: `30px ${INK}` }}>GHOST</div>
    <div style={{ display: "inline-block", marginTop: 14, padding: "10px 30px", fontSize: 58, background: INK, transform: "rotate(-1.5deg)" }}>ANIMATED STORIES</div>
  </div></AbsoluteFill>;

registerRoot(() => <><Still id="GhostPic" component={Pic} width={1080} height={1080} /><Still id="GhostBanner" component={Banner} width={2560} height={1440} /></>);
