// Before / after of light.tsx: one still each second, `node sheet.mjs LightTest 0,1,2,3,4,5 out/light` with ENTRY=src/gk/lighttest.tsx
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { Stage, DAY } from "../hq/core";
import { Actor } from "../hq/body";
import { Corridor } from "../hq/hospital";
import { C } from "../kd/Film";
import { Air, Beam, Cast, Wipe } from "./light";
import { DIM, GREY } from "./page";
const Test: React.FC = () => { const t = useCurrentFrame() / 30, n = Math.floor(t);
  const B = <Actor who="BRETT" light={DAY} t={t} x={540} pose="handsOnHips" emo="smug" />, I = <Actor who="IVY" light={DAY} t={t} x={540} pose="handsClasped" emo="cry" tears />;
  const Set = ({ y = 760, z = 1.5, look = GREY, children }: { y?: number; z?: number; look?: string; children: React.ReactNode }) => <AbsoluteFill style={{ filter: look }}><Stage cam={C(540, y, z)}><Corridor t={t}>{children}</Corridor></Stage></AbsoluteFill>;
  return [<Set>{B}</Set>, <Set><Air />{B}</Set>, <Set><Air k={0.35} /><Cast x={540}>{B}</Cast>{B}</Set>, <Set y={900} z={1.1}>{I}</Set>,
    <Set y={900} z={1.1}><Air k={0.82} c="#15151F" /><Beam t={t} x={540} />{I}</Set>, <Wipe t={t} at={4.7} a={<Set><Air />{B}</Set>} b={<Set look={DIM}><Air k={0.3} /><Cast x={540}>{B}</Cast>{B}</Set>} />][Math.min(5, n)]; };
registerRoot(() => <Composition id="LightTest" component={Test} durationInFrames={180} fps={30} width={1080} height={1920} />);
