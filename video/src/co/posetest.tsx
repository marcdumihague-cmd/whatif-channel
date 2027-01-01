// Poses of the coach1 fight, big and next to each other: ENTRY=src/co/posetest.tsx, comp Poses; one pose per second.
import React from "react";
import { Composition, registerRoot, useCurrentFrame } from "remotion";
import { Plane, Stage } from "../hq/core";
import { BLOWS, braced, calm, guard } from "../hq/fight";
import { BigFaces } from "../hq/head";
import { Brock, You, gl } from "./cast";
import { Gym } from "./sets";
const P = [guard, gl(BLOWS.straight[0]), gl(BLOWS.straight[1]), gl(BLOWS.hook[0]), gl(BLOWS.hook[1]), gl(BLOWS.over[0]), gl(BLOWS.over[1]), gl(braced)];
const F: React.FC = () => { const t = useCurrentFrame() / 30, i = Math.floor(t) % P.length; return <BigFaces.Provider value={true}><Stage cam={{ x: 540, y: 960, z: 0.9 }}><Gym t={t} sign={false}>
  <You t={t} x={900} face={-0.55} turn={-0.45} pose={calm} emo="neutral" /><Brock t={t} x={150} s={1.04} face={i % 2 ? 0.25 : 0.9} turn={0.6} pose={P[i]} emo="angry" /></Gym></Stage></BigFaces.Provider>; };
registerRoot(() => <Composition id="Poses" component={F} durationInFrames={240} fps={30} width={1080} height={1920} />);
