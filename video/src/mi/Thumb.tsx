// Thumbnail: you, shocked, a stack of cash turning to smoke in your hand; NOT FOR YOU.
import React from "react";
import { Person, pose, YOU } from "../v2/kit";
import { Bedroom } from "../tw/sets";
import { BedCash, CashPile, Strap, Smoke } from "./sets";
import { ThumbFrame, Big, Arrow } from "../v2/thumb";

export const Thumb: React.FC = () => (
  <ThumbFrame cam={{ x: 1000, y: 560, z: 1.45 }} filter="saturate(1.2) contrast(1.05)"
    over={<><Big text="NOT FOR" c="#FFFFFF" left={60} top={20} size={190} /><Big text="YOU" c="#FF5C5C" left={60} top={210} size={230} /><Arrow d="M 620 640 C 760 760 900 760 1010 660" head="M 960 610 L 1060 640 L 990 720 Z" /></>}>
    <Bedroom t={2} clock="7:00" day="MONDAY">
      <BedCash n={54} t={2} />
      <CashPile x={560} y={830} n={14} s={1} glow />
      <Person x={1280} y={1000} look={YOU} mood="shocked" t={2.5} s={1.25} p={pose("holdUp", { turn: -0.4, aR: 120 })} flip lookX={0.7} lookY={-0.3} blink={false} sweat seed={1} hold={<g opacity={0.5} transform="scale(-1 1)"><Strap s={1.6} /></g>} />
      <Smoke t={1.1} at={0} x={1120} y={420} s={1.6} d={2.2} />
    </Bedroom>
  </ThumbFrame>
);
