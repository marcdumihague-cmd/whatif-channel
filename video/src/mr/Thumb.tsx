// thumbnail 1280x720: one look = "his reflection already shows the winning number"
import React from "react";
import { AbsoluteFill } from "remotion";
import { Plane, Screen, Stage } from "../hq/core";
import { BigFaces } from "../hq/head";
import { font } from "../hq/fx";
import { LightCtx, You } from "./cast";
import { Ahead, Casino, Crowd, K, Mirror, Wheel } from "./sets";
const L = { side: 1 as const, key: "#FFE0A8", rim: "#FFB0D0", amb: "#4A1E6E" };
export const Thumb: React.FC = () => <Screen.Provider value={{ w: 1280, h: 720 }}><BigFaces.Provider value={true}><LightCtx.Provider value={L}><AbsoluteFill>
  <Stage cam={{ x: 540, y: 760, z: 1 }}><Casino t={1} crowd={<Crowd t={1} shock />} />
    <Plane><Mirror t={0.2} x={560} y={430} w={560} h={640} back="#8FD8E6" tag={false}><g transform="translate(840 1115) scale(0.86)"><Wheel t={9} n="17" at={0} /></g></Mirror>
    <You t={1.3} x={250} y={1920} s={1.24} face={0.3} turn={0.4} pose={{ lean: 4, L: { x: 262, y: 10, h: 78, s: "point", z: 2 } }} emo="smug" /></Plane></Stage>
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}><g transform="translate(940 92) scale(1.5)"><Ahead x={0} y={0} t={0} /></g><g transform="translate(940 395)"><circle r={88} fill="none" {...K} strokeWidth={30} /><circle r={88} fill="none" stroke="#FFD23F" strokeWidth={16} /></g></svg>
  <div style={{ position: "absolute", right: 30, bottom: 22, fontFamily: font, fontWeight: 900, fontSize: 128, letterSpacing: -4, color: "#FFD23F", WebkitTextStroke: "26px #17131F", paintOrder: "stroke" as never }}>BET ON 17</div>
</AbsoluteFill></LightCtx.Provider></BigFaces.Provider></Screen.Provider>;
