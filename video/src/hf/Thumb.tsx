// Thumbnail for the long cut (1280x720): the payoff, not the premise (research/packaging-2026-11-12.md: thumbnails that
// show the consequence in 2-3 words won). You hold Max's car keys up in the prom gym; Max can't believe it. Text: "$100 ->
// HIS CAR"; the title carries the "$10,000" (title and thumbnail text never repeat each other).
import React from "react";
import { AbsoluteFill } from "remotion";
import { Person, pose, YOU, AVA, font, World } from "../v2/kit";
import { C } from "../v2/episode";
import { Gym, MaxCar, Keys } from "../h12/Short";
import { MAX } from "../h1/Short";

export const Thumb: React.FC = () => (
  <AbsoluteFill style={{ background: "#0D1030" }}>
    <div style={{ position: "absolute", width: 1920, height: 1080, transform: "scale(0.6667)", transformOrigin: "0 0" }}>
      <World cam={C(980, 560, 1.45)} t={0.4}>
        <Gym t={0.4} cheer>
          <MaxCar t={0} won sign={false} />
          <Person x={1420} y={985} look={MAX} mood="shocked" t={0.4} p={pose("hips", { turn: -0.5 })} flip lookX={0.4} seed={5} />
          <Person x={560} y={985} look={AVA} mood="love" t={0.4} p={pose({ turn: 0.4 })} lookX={0.7} seed={3} />
          <Person x={760} y={985} look={YOU} mood="happy" t={0.4} p={pose("holdUp", { turn: 0.3, aR: 140 })} lookX={0.8} seed={1} s={1.08} hold={<g transform="scale(3)"><Keys /></g>} />
        </Gym>
      </World>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 26, textAlign: "center", fontFamily: font, fontWeight: 900, fontSize: 132, letterSpacing: -2, WebkitTextStroke: "16px #0B0E1A", paintOrder: "stroke fill", textShadow: "0 8px 0 #0B0E1A" }}>
      <span style={{ color: "#6BFFA6" }}>$100</span> <span style={{ color: "#FFE14A" }}>→ HIS CAR</span>
    </div>
  </AbsoluteFill>
);
