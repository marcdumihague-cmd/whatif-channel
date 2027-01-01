// Flicked away through two walls, then the wall he jumps from: cracks when he lands, bursts when he pushes off. A test of smash.tsx, no story. ENTRY=src/hq/smashtest.tsx, comp SmashTest
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { Actor, Pose } from "./body";
import { BigFaces } from "./head";
import { INK, Plane, Stage, clamp, easeOut, lerp, noise, rnd } from "./core";
import { Dust, SpeedLines, kick } from "./fx";
import { BLOWS, Gust, Smear, calm } from "./fight";
import { Smash, allFours, folded, through, unfold } from "./smash";

export const T = { flick: 0.8, go: 0.88, fly: 1.08, w1: 1.34, w2: 1.84, turn: 2.2, land: 2.5, jump: 3.7, touch: 4.02, push: 4.3, pass: 4.62, drop: 5.5, end: 7 };
const K = { stroke: INK, strokeWidth: 8, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const many = (n: number, g: (i: number) => React.ReactNode) => Array.from({ length: n }, (_, i) => g(i));
const Yard: React.FC<{ dx?: number }> = ({ dx = 0 }) => <><rect x={-1400} y={-700} width={3900} height={2500} fill="#FBD9A6" /><circle cx={760} cy={620} r={190} fill="#FFF3CF" /><g transform={`translate(${dx * 0.25 % 620} 0)`}>{many(9, (i) => <path key={i} d={`M${-1900 + i * 620} 1500V${760 + 170 * rnd(i % 3)}H${-1560 + i * 620}V${980 + 120 * rnd(i % 3 + 5)}H${-1280 + i * 620}V1500Z`} fill="#E9B98D" />)}</g>
  <rect x={-1400} y={1500} width={3900} height={1100} fill="#C9A27C" /><path d="M-1400 1500H2500" {...K} /><g transform={`translate(${dx % 460} 0)`}>{many(13, (i) => <path key={i} d={`M${-1860 + i * 460} 1620h150M${-1700 + i * 460} 1900h210M${-1900 + i * 460} 2120h120`} stroke="#A67F5C" strokeWidth={9} strokeLinecap="round" />)}</g></>;
const Bricks: React.FC<{ w: number; h: number }> = ({ w, h }) => <g stroke={INK} strokeWidth={4} opacity={0.5} fill="none">{many(Math.floor(h / 70), (j) => <path key={j} d={`M0 ${(j + 1) * 70}H${w}` + Array.from({ length: Math.ceil(w / 130) }, (_, i) => `M${i * 130 + (j % 2 ? 65 : 128)} ${j * 70}v70`).join("")} />)}</g>;
const hero = (t: number, x: number, pose: any, emo: any, e: any = {}) => <Actor who="FINN" t={t} x={x} y={1790} s={1.02} face={-0.55} pose={pose} emo={emo} {...e} />;
const bully = (t: number, x: number, y: number, pose: any, emo: any, e: any = {}) => <Actor who="COLT" t={t} x={x} y={y} s={1.06} face={0.6} pose={pose} emo={emo} {...e} />;
const flick: Partial<Pose> = { ...calm, lean: 3, L: { x: 395, y: -215, h: 112, s: "point", z: 1, hs: 1.4 } };

const Flick: React.FC<{ t: number }> = ({ t }) => { const gone = t > T.go ? through(t, T.go, 7200, []) : 0, j = noise(t * 26) * 5 * (t < T.flick ? 1 : 0);
  return <Stage cam={{ x: 520, y: 1030, z: 0.9 + 0.05 * easeOut(t, 0, T.flick) }}><Plane d={0.6}><Yard /></Plane><Plane>
    <Smear on={gone > 0} draw={(b) => bully(t - b, 40 + j - Math.max(0, t - b > T.go ? through(t - b, T.go, 7200, []) : 0), 1790 - 60 * clamp((t - T.go) / 0.15), [[-9, BLOWS.straight[1]], [T.go - 0.03, { ...folded, move: "hit" }]], [[0, "furious"], [T.flick - 0.3, "shocked"]], { shadow: !b, face: 0.9 })} />
    {hero(t, 905, [[-9, calm], [T.flick - 0.42, { ...flick, L: { ...flick.L!, x: 320, y: -190, s: "fist" } }], [T.flick, { ...flick, move: "snap" }]], [[0, "neutral"]])}
    <Gust t={t} at={T.flick + 0.02} x={560} y={840} s={0.9} /></Plane></Stage>; };
const Fly: React.FC<{ t: number }> = ({ t }) => { const D = (s: number) => through(s, T.fly - 0.2, 5200, [T.w1, T.w2], 1.3), d = D(t), v = (D(t) - D(t - 0.02)) / 0.02, slow = easeOut(t, T.land, T.land + 0.7), X = 560; // the camera flies along: he stays in the picture, the world comes past
  const wall = (at: number, seed: number) => <Smash t={t} seed={seed} x={X - 500 + (d - D(at))} y={560} w={270} h={1230} hit={[250, 640]} burst={at} dir={[-3600, 0]} hang={0.34} floor={1235 + 560}><Bricks w={270} h={1230} /></Smash>;
  const y = 1640 - 60 * Math.sin(clamp((t - T.fly) / (T.land - T.fly)) * 3.14) + 150 * easeOut(t, T.turn, T.land);
  return <Stage cam={kick(t, { x: 560 - 60 * clamp(v / 5000), y: 1080 + 60 * slow, z: 0.92 + 0.14 * slow }, [T.w1, T.w2, T.land])}><Plane d={0.6}><Yard dx={d} /></Plane><Plane>{t > T.w1 - 0.5 && wall(T.w1, 3)}{wall(T.w2, 11)}
    {t > T.land && many(6, (i) => <Dust key={i} t={t} at={T.land + i * 0.07} x={700 + i * 70} y={1806} s={1 - i * 0.1} dir={1} c="#E8C79A" />)}
    <Smear on={v > 1500} draw={(b) => bully(t - b, X, y, [[-9, folded], [T.turn, { ...unfold, move: "snap" }], [T.land, { ...allFours, move: "hit" }]], [[0, "shocked"], [T.land + 0.55, "furious"]], { shadow: !b && t > T.land })} /></Plane>{v > 1200 && <Plane d={0}><SpeedLines t={t} o={clamp(v / 5000) * 0.8} n={24} dir={1} h={1920} /></Plane>}</Stage>; };
// on the wall his feet are where the wall is: the whole figure is turned 90 degrees around them
const Jump: React.FC<{ t: number }> = ({ t }) => { const WX = 150, fy = 930, land = clamp((t - T.jump) / (T.touch - T.jump)), off = t - T.push, go = Math.max(0, off) * 3300, late = clamp((t - T.pass - 0.1) / 0.3);
  const crouched: Partial<Pose> = { lean: 20, hip: -10, crouch: 330, head: -24, feet: [-120, 120], R: { x: -230, y: 210, h: 200, s: "open", z: -1, hs: 1.15 }, L: { x: 240, y: 190, h: 120, s: "open", z: 1, hs: 1.25 } }, long: Partial<Pose> = { lean: 4, hip: 0, crouch: -6, head: -30, feet: [-60, 70], heel: [40, 40], R: { x: -90, y: -330, h: 185, s: "open", z: -1, hs: 1.15 }, L: { x: 130, y: -340, h: 170, s: "open", z: 1, hs: 1.3 } };
  return <Stage cam={kick(t, { x: 530 + 60 * late, y: 980, z: 0.7 + 0.04 * late }, [T.touch, T.push])}><Plane d={0.6}><Yard /></Plane><Plane>
    <Smash t={t} seed={5} x={WX - 420} y={260} w={440} h={1540} hit={[405, 680]} crack={T.touch} burst={T.push} dir={[-900, 0]} hang={T.drop - T.push}><Bricks w={440} h={1540} /></Smash>
    {t < T.pass + 0.2 && <Smear on={off > 0 || t < T.touch} draw={(b) => <g transform={`translate(${WX + 20 + (1 - land) * 900 + Math.max(0, off - b) * 3300} ${fy + (1 - land) * 200 - 240 * clamp(off / 0.3)}) rotate(${lerp(15, 90, land)}) scale(0.84)`}>{bully(t - b, 0, 0, [[-9, unfold], [T.touch - 0.12, { ...crouched, move: "hit" }], [T.push - 0.05, { ...long, move: "snap" }]], [[0, "furious"]], { shadow: false })}</g>} />}
    {t > T.drop && many(9, (i) => <Dust key={i} t={t} at={T.drop + 0.42 + rnd(i) * 0.12} x={-120 + i * 105} y={1806} s={1.1} dir={i % 2 ? 1 : -1} c="#E0B092" />)}
    {hero(t, 1060, [[-9, calm], [T.pass - 0.16, { ...calm, lean: -24, hip: 26, head: 8, hx: -20, move: "hit" }], [T.pass + 0.45, calm]], [[0, "neutral"], [T.pass + 0.5, "smug"]], { turn: [[0, -0.5], [T.pass - 0.02, 0.45], [T.drop - 0.25, -0.5]] })}</Plane></Stage>; };
const Film: React.FC = () => { const t = useCurrentFrame() / 30, S = t < T.fly ? Flick : t < T.jump ? Fly : Jump; return <BigFaces.Provider value={true}><AbsoluteFill style={{ background: "#FBD9A6" }}><S t={t} /></AbsoluteFill></BigFaces.Provider>; };
registerRoot(() => <Composition id="SmashTest" component={Film} durationInFrames={Math.round(T.end * 30)} fps={30} width={1080} height={1920} />);
