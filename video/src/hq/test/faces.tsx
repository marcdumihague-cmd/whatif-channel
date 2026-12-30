// Every emotion, old (left of each pair) against BigFaces (right), in colour: ENTRY=src/hq/test/faces.tsx, comp Faces; one page (4 emotions) per second. The last pair is talking.
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { DAY, Emo, Who } from "../core";
import { Actor } from "../body";
import { font } from "../fx";
import { BigFaces } from "../head";

const EMOS: Emo[] = ["neutral", "happy", "love", "smug", "angry", "furious", "sad", "cry", "shocked", "scared", "worried", "determined", "laugh"];
const CAST: Who[] = ["ME", "ME", "IVY", "IVY", "BRETT", "BRETT"];
const Faces: React.FC = () => { const f = useCurrentFrame(), t = 3 + (f % 30) / 30, page = Math.floor(f / 30); return <AbsoluteFill style={{ background: "#BFE3F5" }}>
  {EMOS.slice(page * 7, page * 7 + 7).map((e, r) => <React.Fragment key={e}>{CAST.map((who, c) => <svg key={who} viewBox="400 470 280 400" width={180} height={257} preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", left: c * 180, top: r * 280 }}>
    <BigFaces.Provider value={c % 2 > 0}><Actor who={who} t={t} x={540} face={0.15} pose="stand" emo={e} light={DAY} tears={e === "cry"} talk={c > 3} lip={c > 3 ? { o: 0.7, v: "C" } : undefined} /></BigFaces.Provider></svg>)}
    <div style={{ position: "absolute", left: 10, top: r * 280 + 6, fontFamily: font, fontWeight: 900, fontSize: 34, background: "#FFF", padding: "2px 10px" }}>{e}</div></React.Fragment>)}</AbsoluteFill>; };
registerRoot(() => <Composition id="Faces" component={Faces} durationInFrames={60} fps={30} width={1080} height={1920} />);
