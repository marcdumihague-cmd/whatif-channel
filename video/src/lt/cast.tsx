// Preview of this channel's own cast (Milo, Nora, Tanner): faces in every emotion, then bodies.
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { DAY, Emo, NIGHT, Plane, Stage, Who } from "../hq/core";
import { Actor } from "../hq/body";

const CAST: Who[] = ["MILO", "LNORA", "TANNER"], EMO: Emo[] = ["neutral", "love", "smug", "shocked", "cry", "determined"];
const Sheet: React.FC = () => {
  const p = Math.floor(useCurrentFrame() / 30), t = 1.4;
  return <Stage cam={{ x: 540, y: 960, z: 1 }}><AbsoluteFill style={{ background: p % 2 ? "linear-gradient(#4A447C,#1E1B40)" : "linear-gradient(#C98F6A,#6A5A92)" }} /><Plane>
    {p < 2 && CAST.map((w, r) => EMO.slice(p * 3, p * 3 + 3).map((e, c) => <Actor key={w + e} who={w} t={t} x={180 + c * 360} y={1530 + r * 620} s={1.25} pose="stand" emo={e} face={[-0.4, 0, 0.5][c]} light={p ? NIGHT : DAY} />))}
    {p === 2 && CAST.map((w, i) => <Actor key={w} who={w} t={t} x={200 + i * 340} y={1000} s={0.85} pose={(["holdPhone", "handsClasped", "crossArms"] as const)[i]} emo="happy" face={0.25} />)}
    {p === 2 && CAST.map((w, i) => <Actor key={w} who={w} t={t} x={200 + i * 340} y={1880} s={0.85} outfit="prom" pose={(["fists", "handOnChest", "handsPockets"] as const)[i]} emo="worried" face={-0.3} />)}
    {p === 3 && <Actor who="MILO" t={t} x={540} y={2200} s={2.2} pose="stand" emo="smug" face={0.2} light={DAY} />}
  </Plane></Stage>;
};
registerRoot(() => <Composition id="Cast" component={Sheet} durationInFrames={120} fps={30} width={1080} height={1920} />);
