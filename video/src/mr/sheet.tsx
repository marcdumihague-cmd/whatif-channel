// model sheet of the whole cast and the sets in 16:9
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { Stage, Plane, DAY, Who, Screen } from "../hq/core";
import { Actor } from "../hq/body";
import { BigFaces } from "../hq/head";
import * as MK from "../mk/sets"; import * as GK from "../gk/sets"; import * as GS from "../gs/sets"; import { Bedroom, Hall } from "../hq/home"; import { Yard } from "../pt/sets";
const ALL: Who[] = ["ME","IVY","HALE","BRETT","NURSE","DOCTOR","NOAH","NORA","COLE","MILO","LNORA","TANNER","REED","JACE","ZOE","SAM","COLT","MIA","FINN","DEAN","LIA","GWEN","KIT","VERA","JUNE","MAYA","THEO","ELI","CARLA"];
const Sets: React.FC<{ t: number }>[] = [({ t }) => <MK.Kitchen t={t} />, ({ t }) => <MK.Street t={t} house={900} />, ({ t }) => <MK.Bookie t={t} />, () => <Plane><GS.Diner /></Plane>, ({ t }) => <GK.Salon t={t} />, ({ t }) => <Hall t={t} />, () => <Plane><GS.Kitchen /></Plane>, ({ t }) => <Bedroom t={t} mode="night" />, ({ t }) => <MK.Arena t={t} />];
const Sheet: React.FC = () => { const f = useCurrentFrame(), t = 1.4;
  return <Screen.Provider value={{ w: 1920, h: 1080 }}><BigFaces.Provider value={true}><AbsoluteFill>{f === 0 ? <Stage cam={{ x: 2400, y: 1800, z: 0.33 }}><Plane><rect x={-3000} y={-3000} width={9000} height={9000} fill="#AEBAC8" />{ALL.map((w, i) => <g key={w}><Actor who={w} t={t} x={(i % 10) * 560 - 110} y={1100 + Math.floor(i / 10) * 1060} s={0.72} pose="stand" emo="happy" light={DAY} /><text x={(i % 10) * 560 - 110} y={1180 + Math.floor(i / 10) * 1060} fontSize={70} textAnchor="middle" fontWeight={900}>{w}</text></g>)}</Plane></Stage>
    : <AbsoluteFill style={{ display: "flex", flexWrap: "wrap", flexDirection: "row" }}>{Sets.map((S, i) => <div key={i} style={{ width: 640, height: 360, position: "relative", overflow: "hidden" }}><div style={{ position: "absolute", width: 1920, height: 1080, transform: "scale(0.3333)", transformOrigin: "0 0" }}><Stage cam={{ x: 540, y: 1150, z: 0.85 }}><S t={t} /><Plane><Actor who="MILO" t={t} x={540} pose="stand" emo="happy" light={DAY} /></Plane></Stage></div></div>)}</AbsoluteFill>}</AbsoluteFill></BigFaces.Provider></Screen.Provider>; };
registerRoot(() => <Composition id="Sheet" component={Sheet} durationInFrames={2} fps={30} width={1920} height={1080} />);
