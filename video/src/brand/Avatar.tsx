// Instagram/profile picture (1080x1080, shown as a circle): you, wide-eyed, under a glowing "?", and WHAT IF?
import React from "react";
import { AbsoluteFill } from "remotion";
import { World, Layer, Person, pose, YOU, font } from "../v2/kit";
import { C } from "../v2/episode";

export const Avatar: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 42%, #6A3FD0 0%, #2A1E5E 55%, #0B0E1A 100%)" }}>
    <div style={{ position: "absolute", left: -420, top: 60, width: 1920, height: 1080 }}>
      <World cam={C(960, 600, 2.1)} t={0}>
        <Layer><Person x={960} y={985} look={YOU} mood="shocked" t={0} p={pose("stand", { turn: 0 })} lookY={-0.6} seed={1} /></Layer>
      </World>
    </div>
    <div style={{ position: "absolute", top: 40, left: 0, right: 0, textAlign: "center", fontFamily: font, fontWeight: 900, fontSize: 300, color: "#FFE14A", WebkitTextStroke: "40px #0B0E1A", paintOrder: "stroke fill", textShadow: "0 0 80px #FFE14A" }}>?</div>
    <div style={{ position: "absolute", top: 800, left: 0, right: 0, textAlign: "center", fontFamily: font, fontWeight: 900, fontSize: 150, letterSpacing: -4, color: "#FFFFFF", WebkitTextStroke: "22px #0B0E1A", paintOrder: "stroke fill", transform: "rotate(-3deg)" }}>WHAT <span style={{ color: "#FFE14A" }}>IF?</span></div>
  </AbsoluteFill>
);
