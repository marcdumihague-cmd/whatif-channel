// The puddle that knows the truth (2027-01-01): 0-1 s without, then with Puddle; the drop falls at 2.2 s. ENTRY=src/gk/mirrortest.tsx, comp MirrorTest
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { camMove, clamp, Stage } from "../hq/core";
import { BigFaces } from "../hq/head";
import { GUARD, Midnight, You } from "../mk/cast";
import { STREET, Street } from "../mk/sets";
import { Puddle } from "./light";
const AT = 2.2, X = 520, Y = 1330;
const Test: React.FC = () => { const t = useCurrentFrame() / 30, p = { t, x: X, y: Y, s: 0.86, light: STREET }, q = clamp((t - AT + 0.3) / 0.3);
  return <BigFaces.Provider value={true}><Stage cam={camMove(t, 1.2, 2.1, { x: 540, y: 1000, z: 1 }, { x: 530, y: 1140, z: 1.05 })}><Street t={t} house={800}>
    {t >= 1 && <Puddle t={t} x={X} y={Y} at={AT} lie={<You {...p} pose="stand" emo="sad" />} truth={<Midnight {...p} pose={GUARD} emo="determined" />} />}
    <You {...p} pose="stand" emo={[[0, "sad"], [AT + 0.5, "smug"]]} />
    {q > 0 && q < 1 && <path transform={`translate(${X + 40} ${500 + (Y - 300) * q * q})`} d="M0 -40Q26 4 0 22Q-26 4 0 -40Z" fill="#DDF0FF" stroke="#1A1428" strokeWidth={6} />}
  </Street></Stage></BigFaces.Provider>; };
registerRoot(() => <Composition id="MirrorTest" component={Test} durationInFrames={120} fps={30} width={1080} height={1920} />);
