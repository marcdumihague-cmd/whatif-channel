// Vertical cover for the episode 11 Short: a wrecked sports car fixed in half, you touching it; 3 SECONDS.
import React from "react";
import { Person, pose, YOU, Bloom } from "../v2/kit";
import { SportsCar, Salvage } from "./sets";
import { Cover as V, Word } from "../v2/cover";

export const Cover: React.FC = () => (
  <V cam={{ x: 1230, y: 720, z: 0.85 }} bg="#7A4A1A" filter="saturate(1.2) contrast(1.05)"
    over={<><Word top={60} size={130}>FIX ANYTHING</Word><Word top={200} size={96} c="#FFD24A" rot={-2}>IN 3 SECONDS</Word><Word top={1680} size={150} c="#FF5C5C">$4,000,000?</Word></>}
    scene={<Salvage t={2}><g transform="translate(-280 0)">
      <g><clipPath id="cvl"><rect x={-200} y={0} width={1460} height={1100} /></clipPath><g clipPath="url(#cvl)"><SportsCar x={1270} y={985} damage={0} t={2} /></g></g>
      <g><clipPath id="cvr"><rect x={1260} y={0} width={1200} height={1100} /></clipPath><g clipPath="url(#cvr)"><SportsCar x={1270} y={985} damage={1} t={0} /></g></g>
      <rect x={1252} y={700} width={16} height={300} fill="#FFE98A" /><Bloom x={1260} y={860} r={180} color="#FFD24A" o={0.6} />
      <Person x={940} y={1000} look={YOU} mood="shocked" t={2.5} s={1.2} p={pose("reach", { turn: 0.5, aR: 80, eR: 10 })} lookX={0.8} blink={false} seed={1} />
    </g></Salvage>} />
);
