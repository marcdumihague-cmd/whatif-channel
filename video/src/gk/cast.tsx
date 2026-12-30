import React from "react";
import { Composition, registerRoot, useCurrentFrame, AbsoluteFill } from "remotion";
import { Plane, Stage, DAY, Who, Emo } from "../hq/core";
import { Actor } from "../hq/body";
// model sheet: node sheet.mjs Cast 0.6,1.6,2.6
const W: [Who, string][] = [["FINN", "slump"], ["DEAN", "crossArms"], ["LIA", "handsClasped"], ["GWEN", "pointAt"], ["KIT", "fists"], ["VERA", "handsOnHips"], ["JUNE", "handOnChest"]];
const Sheet: React.FC = () => { const t = useCurrentFrame() / 30, e: Emo[] = t < 1 ? ["sad", "smug", "worried", "furious", "determined", "smug", "worried"] : t < 2 ? ["scared", "scared", "love", "cry", "shocked", "furious", "angry"] : ["happy", "angry", "cry", "neutral", "smug", "laugh", "happy"];
  return <AbsoluteFill style={{ background: "#9AA" }}><Stage cam={{ x: 1060, y: 1200, z: 0.5 }}><Plane><rect x={-900} y={-900} width={4000} height={4000} fill="#B8C0CC" />{W.map(([w, p], i) => <Actor key={w} who={w} t={t} x={200 + (i % 4) * 560} y={i < 4 ? 1000 : 2200} pose={p as never} emo={e[i]} light={DAY} face={0.2} />)}</Plane></Stage></AbsoluteFill>; };
registerRoot(() => <Composition id="Cast" component={Sheet} durationInFrames={90} fps={30} width={1080} height={1920} />);
