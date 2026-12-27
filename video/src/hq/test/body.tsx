// Preview of the character rig. Scenes: line-up, every pose, run / walk cycles, a pose change, hands close up.
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { Actor, ActorProps, TouchHand, POSES, PoseName } from "../body";
import { DAY, INK, NIGHT, Plane, Stage, Who } from "../core";

const Bg = ({ c = "#8C86A8", c2 = "#5B5378" }) => <AbsoluteFill style={{ background: `linear-gradient(${c}, ${c2})` }} />;
const Sheet: React.FC<{ z?: number; x?: number; y?: number; children: React.ReactNode; c?: string; c2?: string }> = ({ z = 1, x = 540, y = 960, children, c, c2 }) => <Stage cam={{ x, y, z }}><Bg c={c} c2={c2} /><Plane>{children}</Plane></Stage>;
const names = Object.keys(POSES) as PoseName[], A = (p: Partial<ActorProps> & { t: number; x: number }) => <Actor who="ME" pose="stand" emo="neutral" {...p} />;
const grid = (t: number, list: PoseName[], who: Who, face: number, p: Partial<ActorProps> = {}) => <Sheet>{list.map((n, i) => <g key={n}>{A({ t: t + i, x: 190 + (i % 3) * 350, y: 640 + Math.floor(i / 3) * 630, s: 0.5, who, pose: n, face, turn: face, ...p })}<text x={190 + (i % 3) * 350} y={680 + Math.floor(i / 3) * 630 - 10} fontSize={26} textAnchor="middle" fill={INK} fontFamily="sans-serif">{n}</text></g>)}</Sheet>;
export const SCENES: Record<string, (t: number) => React.ReactNode> = {
  lineup: (t) => <Sheet>{(["ME", "IVY", "HALE"] as Who[]).map((w, i) => <g key={w}>{A({ t, x: 190 + i * 350, y: 930, s: 0.72, who: w, face: [0.4, -0.5, 0][i], pose: ["stand", "handsClasped", "stand"][i] as PoseName })}</g>)}{(["BRETT", "NURSE", "DOCTOR"] as Who[]).map((w, i) => <g key={w}>{A({ t, x: 190 + i * 350, y: 1880, s: 0.72, who: w, face: [-0.5, 0, 0.6][i], emo: i ? "worried" : "smug", pose: ["handsPockets", "stand", "handsOnHips"][i] as PoseName })}</g>)}</Sheet>,
  poses0: (t) => grid(t, names.slice(0, 9), "ME", 0.35), poses1: (t) => grid(t, names.slice(9, 18), "ME", 0.35), poses2: (t) => grid(t, names.slice(18), "BRETT", 0.35),
  poses0f: (t) => grid(t, names.slice(0, 9), "IVY", 0), poses1b: (t) => grid(t, names.slice(9, 18), "BRETT", -0.6), poses0h: (t) => grid(t, names.slice(0, 9), "HALE", 0.5, { outfit: "home" }),
  run: (t) => <Sheet>{[0, 1, 2, 3, 4, 5].map((i) => <g key={i}>{A({ t: t + i * 0.115, x: 200 + (i % 3) * 340, y: 860 + Math.floor(i / 3) * 900, s: 0.66, who: i < 3 ? "ME" : "IVY", face: 0.9, run: 1 })}</g>)}</Sheet>,
  runf: (t) => <Sheet>{[0, 1, 2, 3, 4, 5].map((i) => <g key={i}>{A({ t: t + i * 0.115, x: 200 + (i % 3) * 340, y: 860 + Math.floor(i / 3) * 900, s: 0.66, who: i < 3 ? "DOCTOR" : "NURSE", face: i < 3 ? 0 : 0.9, run: 1, pose: i < 3 ? "stand" : "leanPush" })}</g>)}</Sheet>,
  walk: (t) => <Sheet>{[0, 1, 2, 3, 4, 5].map((i) => <g key={i}>{A({ t: t + i * 0.175, x: 200 + (i % 3) * 340, y: 860 + Math.floor(i / 3) * 900, s: 0.66, who: i < 3 ? "BRETT" : "HALE", outfit: "home", face: i < 3 ? 0.8 : -0.8, walk: 1 })}</g>)}</Sheet>,
  change: (t) => <Sheet>{[0, 1, 2, 3, 4, 5].map((i) => <g key={i}>{A({ t: t + 1 + 0.04 + i * 0.07, x: 190 + (i % 3) * 340, y: 860 + Math.floor(i / 3) * 900, s: 0.66, who: "HALE", outfit: "home", face: 0.45, emo: [[0, "neutral"], [1, "furious"]], pose: [[0, "stand"], [1, "pointAt"]] })}</g>)}</Sheet>,
  change2: (t) => <Sheet>{(["cheer", "phoneToEar", "crossArms"] as PoseName[]).map((n, r) => [0, 1, 2, 3, 4].map((i) => <g key={n + i}>{A({ t: t + 1.13 + i * 0.07, x: 110 + i * 215, y: 600 + r * 640, s: 0.46, who: ["ME", "ME", "BRETT"][r] as Who, face: 0.3, pose: [[0, r === 2 ? "handsOnHips" : "stand"], [1, n]] })}</g>))}</Sheet>,
  mids: (t) => <Sheet z={1.5} y={1120}>{A({ t, x: 540, who: "ME", face: 0.3, pose: "handOnChest", emo: "worried", light: DAY })}</Sheet>,
  point: (t) => <Sheet z={1.15} y={1050} x={700}>{A({ t, x: 470, who: "HALE", face: 0.45, pose: "pointAt", emo: "furious", inBed: true, y: 1500 })}</Sheet>,
  brett: (t) => <Sheet z={1.5} y={1040}>{A({ t, x: 540, who: "BRETT", face: -0.35, pose: "thumbToSelf", emo: "smug" })}</Sheet>,
  ivy: (t) => <Sheet z={1.6} y={1160} c="#27305E" c2="#141334">{A({ t, x: 540, who: "IVY", face: 0.25, pose: "handsClasped", emo: "worried", light: NIGHT })}</Sheet>,
  phone: (t) => <Sheet z={1.4} y={1040} c="#27305E" c2="#141334">{A({ t, x: 540, who: "ME", face: 0.3, pose: "phoneToEar", emo: "shocked", light: NIGHT })}</Sheet>,
  doc: (t) => <Sheet z={1.4} y={1100}>{A({ t, x: 540, who: "DOCTOR", face: 0.2, pose: "holdPhone", emo: "worried" })}</Sheet>,
  bed: (t) => <Sheet z={1.3} y={1000}><g>{A({ t, x: 540, who: "HALE", face: 0.4, pose: "bed", emo: "sad", inBed: true, y: 1500 })}</g></Sheet>,
  pair: (t) => <Sheet z={1.25} y={1130}>{A({ t, x: 720, who: "BRETT", face: -0.4, emo: "smug" })}{A({ t, x: 400, who: "HALE", face: 0.4, pose: "hug", emo: "cry", tears: true, outfit: "home" })}</Sheet>,
  around: (t) => { const B = { who: "BRETT" as Who, t, x: 680, pose: "armAround" as PoseName, emo: "smug" as const, face: -0.2 }; return <Sheet z={1.45} y={850} x={560}><Actor {...B} />{A({ t, x: 400, who: "IVY", face: 0.35, turn: 0.5, pose: "handOnChest", emo: "love" })}<TouchHand {...B} /></Sheet>; },
  homehug: (t) => { const H = { who: "HALE" as Who, t, x: 560, outfit: "home" as const, pose: "hug" as PoseName, emo: "happy" as const, face: 0.2 }; return <Sheet z={1.25} y={940} x={650}><Actor {...H} />{A({ t, x: 880, who: "BRETT", face: -0.3, pose: "crossArms", emo: "smug" })}<TouchHand {...H} /></Sheet>; },
  shrug: (t) => <Sheet>{[0, 1, 2, 3, 4, 5].map((i) => <g key={i}>{A({ t: t + 1.08 + i * 0.06, x: 190 + (i % 3) * 350, y: 860 + Math.floor(i / 3) * 900, s: 0.66, who: "IVY", face: -0.35, pose: [[0, "handsClasped"], [1, "shrug"]] })}</g>)}</Sheet>,
  beds: (t) => <Sheet>{(["bed", "pointAt", "reachOut"] as PoseName[]).map((n, i) => <g key={n}>{A({ t, x: 330, y: 640 + i * 620, s: 0.9, who: "HALE", face: 0.45, pose: n, inBed: true })}<rect x={0} y={560 + i * 620} width={700} height={130} fill="#6DB4B4" /></g>)}</Sheet>,
  legs: (t) => <Sheet z={1.5} y={1420}>{A({ t, x: 330, who: "ME", face: 0.3 })}{A({ t, x: 760, who: "HALE", face: -0.4 })}</Sheet>,
  hands: (t) => <Sheet z={1}>{(["stand", "handsOnHips", "fists", "handsClasped", "pointAt", "holdPhone", "reachOut", "thumbToSelf", "crossArms"] as PoseName[]).map((n, i) => { const c = [[-160, -430], [-150, -560], [-200, -450], [0, -640], [440, -790], [-40, -610], [480, -740], [-20, -650], [0, -650]][i]; return <svg key={n} x={(i % 3) * 360} y={Math.floor(i / 3) * 640} width={356} height={636} viewBox={`${c[0] - 100} ${c[1] - 178} 200 357`}><rect x={-1000} y={-2000} width={3000} height={3000} fill="#8C86A8" />{A({ t: t + i, x: 0, y: 0, face: 0.3, pose: n, who: i % 2 ? "IVY" : "ME" })}</svg>; })}</Sheet>,
};
export { Actor };
const list = Object.keys(SCENES);
const View: React.FC = () => { const t = useCurrentFrame() / 30, i = Math.min(list.length - 1, Math.floor(t)); return <AbsoluteFill>{SCENES[list[i]](t % 1)}</AbsoluteFill>; }; // second n = scene n
registerRoot(() => <Composition id="Body" component={View} width={1080} height={1920} fps={30} durationInFrames={list.length * 30} />);
