// Thumbnail: the gala; Max laughs and points, you stand there smug while +$1,000 notifications stack up; THEY LAUGHED.
import React from "react";
import { Person, pose, YOU, extra, Look, font } from "../v2/kit";
import { ThumbFrame, Big } from "../v2/thumb";
import { Gala } from "./sets";

const MAX: Look = { ...extra(3), hair: "#E9C46A", hairStyle: "slick", top: "#F2F4F8", outfit: "jacket", under: "#7FB8FF", skin: "#F2C4A4", iris: "#4F86C6" };
const Note: React.FC<{ top: number; rot: number }> = ({ top, rot }) => (
  <div style={{ position: "absolute", right: 70, top, width: 560, padding: "18px 26px", borderRadius: 28, background: "#FFFFFF", border: "8px solid #0B0E1A", fontFamily: font, fontWeight: 900, display: "flex", alignItems: "center", gap: 20, transform: `rotate(${rot}deg)` }}>
    <div style={{ width: 80, height: 80, borderRadius: 18, background: "#3BA55C", color: "#FFF", fontSize: 60, textAlign: "center", lineHeight: "80px" }}>$</div>
    <div style={{ fontSize: 90, color: "#1F9A4A", lineHeight: 1 }}>+$1,000</div>
  </div>
);

export const Thumb: React.FC = () => (
  <ThumbFrame cam={{ x: 900, y: 600, z: 1.55 }} filter="saturate(1.2) contrast(1.05)"
    over={<><Big text="THEY" c="#FFFFFF" left={50} top={10} size={190} /><Big text="LAUGHED" c="#FFE14A" left={50} top={200} size={190} /><Note top={420} rot={-4} /><Note top={600} rot={3} /><Note top={780} rot={-2} /></>}>
    <Gala t={2} spot={1}>
      <Person x={560} y={1000} look={MAX} mood="laugh" t={2.5} s={1.15} p={pose("point", { turn: 0.5 })} lookX={0.8} blink={false} seed={3} />
      <Person x={1000} y={1000} look={{ ...YOU, outfit: "suit", top: "#1B1E2B", under: "#F2F4F8" }} mood="smug" t={2.5} s={1.2} p={pose("hips", { turn: -0.2 })} blink={false} seed={1} />
    </Gala>
  </ThumbFrame>
);
