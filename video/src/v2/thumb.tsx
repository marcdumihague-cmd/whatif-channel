// Shared thumbnail frame (1280x720): a 1920x1080 world scaled down, big outlined words, a red arrow.
import React from "react";
import { AbsoluteFill } from "remotion";
import { World, Vignette, font, Cam } from "./kit";

export const ThumbFrame: React.FC<{ cam: Cam; filter?: string; children: React.ReactNode; over?: React.ReactNode }> = ({ cam, filter, children, over }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    <div style={{ position: "absolute", width: 1920, height: 1080, transform: "scale(0.66667)", transformOrigin: "0 0" }}>
      <AbsoluteFill style={{ filter }}><World cam={cam}>{children}</World></AbsoluteFill>
      <Vignette o={0.35} />
      {over}
    </div>
  </AbsoluteFill>
);
export const Big: React.FC<{ text: string; c: string; left?: number; right?: number; top?: number; size?: number; rot?: number }> = ({ text, c, left, right, top = 24, size = 220, rot = -3 }) => (
  <div style={{ position: "absolute", top, left, right, fontFamily: font, fontWeight: 900, fontSize: size, letterSpacing: -6, lineHeight: 0.95, color: c, WebkitTextStroke: `${size * 0.14}px #0B0E1A`, paintOrder: "stroke fill", textShadow: `0 ${size * 0.07}px 0 #0B0E1A`, transform: `rotate(${rot}deg)` }}>{text}</div>
);
export const Arrow: React.FC<{ d: string; head: string }> = ({ d, head }) => (
  <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
    <path d={d} stroke="#0B0E1A" strokeWidth={54} fill="none" strokeLinecap="round" /><path d={head} fill="#0B0E1A" stroke="#0B0E1A" strokeWidth={30} strokeLinejoin="round" />
    <path d={d} stroke="#FF3B3B" strokeWidth={30} fill="none" strokeLinecap="round" /><path d={head} fill="#FF3B3B" />
  </svg>
);
