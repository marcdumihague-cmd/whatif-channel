// Thumbnail: a wrecked sports car, the gold fix sweeping across it from your hand; 3 SECONDS.
import React from "react";
import { Person, pose, YOU } from "../v2/kit";
import { SportsCar, FixGlow, Salvage } from "./sets";
import { ThumbFrame, Big, Arrow } from "../v2/thumb";

export const Thumb: React.FC = () => (
  <ThumbFrame cam={{ x: 1000, y: 700, z: 1.5 }} filter="saturate(1.2) contrast(1.05)"
    over={<><Big text="3" c="#FFD24A" left={60} top={10} size={320} /><Big text="SECONDS" c="#FFFFFF" left={60} top={300} size={150} /><Arrow d="M 700 760 C 820 840 960 840 1060 760" head="M 1010 710 L 1110 740 L 1040 820 Z" /></>}>
    <Salvage t={2}>
      <g><clipPath id="thl"><rect x={-200} y={0} width={1200} height={1100} /></clipPath><g clipPath="url(#thl)"><SportsCar x={1150} y={985} damage={0} t={2} /></g></g>
      <g><clipPath id="thr"><rect x={1200} y={0} width={1200} height={1100} /></clipPath><g clipPath="url(#thr)"><SportsCar x={1150} y={985} damage={1} t={0} /></g></g>
      <FixGlow t={1.0} at={0} x={1150} y={880} w={700} h={280} d={1.6} />
      <Person x={720} y={1000} look={YOU} mood="shocked" t={2.5} s={1.2} p={pose("reach", { turn: 0.5, aR: 80, eR: 10 })} lookX={0.8} blink={false} seed={1} />
    </Salvage>
  </ThumbFrame>
);
