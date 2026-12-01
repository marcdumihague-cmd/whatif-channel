// Vertical cover (1080x1920) for a Short: the scene in the world band, big outlined words above and below it.
import React from "react";
import { AbsoluteFill } from "remotion";
import { font, Cam } from "./kit";
import { VFrame } from "./vertical";

export const Word: React.FC<{ children: React.ReactNode; top: number; size: number; c?: string; rot?: number }> = ({ children, top, size, c = "#FFFFFF", rot = -3 }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", fontFamily: font, fontWeight: 900, fontSize: size, letterSpacing: -4, lineHeight: 0.95, color: c, WebkitTextStroke: `${size * 0.14}px #0B0E1A`, paintOrder: "stroke fill", transform: `rotate(${rot}deg)` }}>{children}</div>
);
export const Cover: React.FC<{ cam: Cam; bg: string; filter?: string; scene: React.ReactNode; over: React.ReactNode }> = ({ cam, bg, filter, scene, over }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, ${bg} 0%, #090B1C 85%)` }}>
    <VFrame t={2} cam={cam} filter={filter}>{scene}</VFrame>
    {over}
  </AbsoluteFill>
);
