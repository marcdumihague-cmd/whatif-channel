// Thumbnail: a sports car, wrecked on the right, brand new on the left, the gold fix line between; you touching it; 3 SECONDS.
import React from "react";
import { Person, pose, YOU, Bloom } from "../v2/kit";
import { SportsCar, Salvage } from "./sets";
import { ThumbFrame, Big, Arrow } from "../v2/thumb";

export const Thumb: React.FC = () => (
  <ThumbFrame cam={{ x: 1060, y: 760, z: 1.4 }} filter="saturate(1.2) contrast(1.05)"
    over={<><Big text="3" c="#FFD24A" left={60} top={0} size={300} /><Big text="SECONDS" c="#FFFFFF" left={60} top={280} size={140} /><Arrow d="M 1260 380 C 1380 300 1500 320 1580 420" head="M 1530 370 L 1620 450 L 1520 470 Z" /></>}>
    <Salvage t={2}>
      <g transform="translate(1270 985) scale(1.25) translate(-1270 -985)">
        <g><clipPath id="thl"><rect x={-200} y={0} width={1460} height={1100} /></clipPath><g clipPath="url(#thl)"><SportsCar x={1270} y={985} damage={0} t={2} /></g></g>
        <g><clipPath id="thr"><rect x={1260} y={0} width={1200} height={1100} /></clipPath><g clipPath="url(#thr)"><SportsCar x={1270} y={985} damage={1} t={0} /></g></g>
        <rect x={1252} y={700} width={16} height={300} fill="#FFE98A" /><Bloom x={1260} y={860} r={180} color="#FFD24A" o={0.6} />
      </g>
      <Person x={640} y={1000} look={YOU} mood="shocked" t={2.5} s={1.2} p={pose("reach", { turn: 0.5, aR: 80, eR: 10 })} lookX={0.8} blink={false} seed={1} />
    </Salvage>
  </ThumbFrame>
);
