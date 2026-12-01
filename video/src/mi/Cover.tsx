// Vertical cover for the episode 10 Short: you, shocked, the cash stack turning to smoke; NOT FOR YOU.
import React from "react";
import { Person, pose, YOU } from "../v2/kit";
import { Bedroom } from "../tw/sets";
import { BedCash, CashPile, Strap, Smoke } from "./sets";
import { Cover as V, Word } from "../v2/cover";

export const Cover: React.FC = () => (
  <V cam={{ x: 1060, y: 600, z: 1.0 }} bg="#1F6A44" filter="saturate(1.2) contrast(1.05)"
    over={<><Word top={70} size={150}>$1,000,000</Word><Word top={225} size={86} c="#FFE14A" rot={-2}>EVERY MORNING</Word><Word top={1680} size={160} c="#FF5C5C">NOT FOR YOU</Word></>}
    scene={<Bedroom t={2} clock="7:00" day="MONDAY">
      <BedCash n={54} t={2} />
      <CashPile x={760} y={830} n={14} s={1} glow />
      <Person x={1220} y={1000} look={YOU} mood="shocked" t={2.5} s={1.15} p={pose("holdUp", { turn: -0.4, aR: 120 })} flip lookX={0.7} lookY={-0.3} blink={false} sweat seed={1} hold={<g opacity={0.5} transform="scale(-1 1)"><Strap s={1.6} /></g>} />
      <Smoke t={1.1} at={0} x={1080} y={430} s={1.5} d={2.2} />
    </Bedroom>} />
);
