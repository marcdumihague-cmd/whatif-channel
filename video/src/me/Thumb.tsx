// Thumbnail: the casino boss pointing at you; you smug, a fan of glowing cards; BANNED.
import React from "react";
import { Person, pose, YOU, Look } from "../v2/kit";
import { Casino, CardFan } from "./sets";
import { ThumbFrame, Big, Arrow } from "../v2/thumb";

const BOSS: Look = { skin: "#C98B62", hair: "#2A1D17", hairStyle: "bald", beard: "#2A1D17", top: "#161A28", outfit: "suit", under: "#B8343C", tall: 1.12, pants: "#161A28", shoes: "#0B0E1A", iris: "#3A2A1A" };
export const Thumb: React.FC = () => (
  <ThumbFrame cam={{ x: 980, y: 560, z: 1.5 }} filter="saturate(1.2) contrast(1.05)"
    over={<><Big text="BANNED" c="#FF5C5C" right={50} top={30} size={210} rot={4} /><Arrow d="M 1300 380 C 1200 460 1100 470 1000 420" head="M 1040 370 L 950 410 L 1030 470 Z" /></>}>
    <Casino t={2}>
      <Person x={760} y={1000} look={YOU} mood="smug" t={2.5} s={1.2} p={pose("holdUp", { turn: 0.4, aR: 125 })} lookX={0.7} blink={false} seed={1} hold={<g transform="translate(0 -60)"><CardFan t={5} at={0} n={9} s={0.9} /></g>} />
      <Person x={1320} y={1000} look={BOSS} mood="angry" t={2.5} s={1.15} p={pose("point", { turn: -0.5, aR: 88 })} flip lookX={0.7} blink={false} seed={9} />
    </Casino>
  </ThumbFrame>
);
