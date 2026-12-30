// Ghost's profile picture (GhostPic, 1080x1080, checked as a circle) and YouTube banner (GhostBanner, 2560x1440; phones show only the
// middle 1546x423, computers the middle 2560x423). House style: black-and-white comic, red is the only colour. ENTRY=src/brand/ghost.tsx
import React from "react";
import { AbsoluteFill, Still, registerRoot } from "remotion";
import { Actor, ActorProps } from "../hq/body";
import { DAY, INK } from "../hq/core";
import { font } from "../hq/fx";

const BW = "grayscale(1) contrast(1.55) brightness(1.16)", RED = "#F01530";
const Dots: React.FC<{ s?: number }> = ({ s = 26 }) => <AbsoluteFill style={{ backgroundImage: "radial-gradient(circle, #8E0218 30%, transparent 34%)", backgroundSize: `${s}px ${s}px`, WebkitMaskImage: "linear-gradient(200deg, transparent 30%, #000 100%)", opacity: 0.55 }} />;
// one person, bust height: (x, y) = where the middle of the face lands
const Bust: React.FC<{ x: number; y: number; z: number } & Omit<ActorProps, "t" | "x">> = ({ x, y, z, ...p }) =>
  <g transform={`translate(${x} ${y}) scale(${z}) translate(-540 -760)`} style={{ filter: BW }}><Actor t={1.42} x={540} light={DAY} shadow={false} {...p} /></g>;
// "you" under a ghost sheet: the face looks out of the hole, the ghost's own eyes sit on the hood. Face at 0,0
const sheet = (h: number) => `M-410 ${h} C-420 420 -352 150 -346 -40 C-338 -300 -190 -448 0 -448 C190 -448 338 -300 346 -40 C352 150 420 420 410 ${h} C360 ${h-60} 300 ${h-60} 262 ${h} C220 ${h+50} 160 ${h+50} 122 ${h} C86 ${h-50} 24 ${h-50} -14 ${h} C-54 ${h+50} -112 ${h+50} -150 ${h} C-190 ${h-50} -240 ${h-50} -278 ${h} C-316 ${h+50} -376 ${h+50} -410 ${h} Z`; // h = how far the wavy hem hangs
const Ghost: React.FC<{ x: number; y: number; z: number; h?: number }> = ({ x, y, z, h = 700 }) => <g transform={`translate(${x} ${y}) scale(${z})`}>
  <path d={sheet(h)} fill="#FFF" stroke={INK} strokeWidth={22} strokeLinejoin="round" />
  <clipPath id="sheet"><path d={sheet(h)} /></clipPath>
  <path clipPath="url(#sheet)" d="M170 -420 C290 -260 300 -60 290 120 C284 260 300 440 330 760 L480 760 L480 -420 Z" fill="#C9C9D8" />
  {h > 600 && <path d="M-250 330 C-236 420 -240 500 -262 590 M-120 360 C-104 460 -108 560 -122 640 M110 360 C100 460 104 540 118 620" fill="none" stroke="#C9C9D8" strokeWidth={14} strokeLinecap="round" />}
  <ellipse cx={-78} cy={-322} rx={32} ry={48} fill={INK} /><ellipse cx={78} cy={-322} rx={32} ry={48} fill={INK} />
  <clipPath id="hole"><ellipse cx={0} cy={10} rx={222} ry={246} /></clipPath>
  <g clipPath="url(#hole)"><rect x={-300} y={-300} width={600} height={700} fill="#24202F" /><Bust who="ME" x={0} y={78} z={1.72} pose="stand" emo="smug" turn={0.06} /></g>
  <ellipse cx={0} cy={10} rx={222} ry={246} fill="none" stroke={INK} strokeWidth={18} />
</g>;

const Pic: React.FC = () => <AbsoluteFill style={{ background: RED }}><Dots s={34} />
  <svg viewBox="0 0 1080 1080" width={1080} height={1080} style={{ position: "absolute" }}><Ghost x={540} y={508} z={0.93} h={455} /></svg></AbsoluteFill>;

const Banner: React.FC = () => <AbsoluteFill style={{ background: RED }}><Dots s={30} />
  <svg viewBox="0 0 2560 1440" width={2560} height={1440} style={{ position: "absolute" }}>
    <Bust who="HALE" outfit="home" x={250} y={842} z={1} pose="crossArms" emo="furious" face={0.25} />
    <Bust who="BRETT" x={2320} y={872} z={1} pose="crossArms" emo="smug" face={-0.25} />
    <Bust who="IVY" x={1895} y={770} z={1.08} pose="handOnChest" emo="shocked" face={-0.2} />
    <Ghost x={690} y={752} z={0.5} />
  </svg>
  <div style={{ position: "absolute", left: 860, width: 860, top: 560, textAlign: "center", fontFamily: font, fontWeight: 900, color: "#FFF", paintOrder: "stroke fill", lineHeight: 1 }}>
    <div style={{ fontSize: 210, letterSpacing: -4, WebkitTextStroke: `30px ${INK}` }}>GHOST</div>
    <div style={{ display: "inline-block", marginTop: 14, padding: "10px 30px", fontSize: 58, background: INK, transform: "rotate(-1.5deg)" }}>ANIMATED STORIES</div>
  </div></AbsoluteFill>;

registerRoot(() => <><Still id="GhostPic" component={Pic} width={1080} height={1080} /><Still id="GhostBanner" component={Banner} width={2560} height={1440} /></>);
