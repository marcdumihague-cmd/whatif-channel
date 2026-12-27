import React from "react";
import { Composition, registerRoot, useCurrentFrame, useVideoConfig } from "remotion";
import { Cam, Stage, WIDE } from "../core";
import { Corridor, CorridorSide, FlatlineInsert, Gurney, Ward } from "../hospital";
import { Actor } from "../body";
import { WARD_LIGHT } from "../hospital";

const useT = () => useCurrentFrame() / useVideoConfig().fps;
// grey stand-in, 1000 tall, to judge faces against the set
const Dummy: React.FC<{ x: number; col?: string }> = ({ x, col = "#5A5478" }) => <g transform={`translate(${x} 1690)`} fill={col} stroke="#1A1428" strokeWidth={5}><path d="M-80 0 L-70 -470 H70 L80 0 H20 L0 -400 L-20 0 Z" /><path d="M-120 -430 Q-130 -760 0 -770 Q130 -760 120 -430 Z" /><ellipse cy={-880} rx={95} ry={118} /></g>;
const HCor: React.FC<{ cams?: Cam[]; speed?: number; em?: boolean }> = ({ cams = [WIDE], speed = 0, em }) => { const t = useT(); return <Stage cam={cams[Math.floor(t) % cams.length]}><Corridor t={t} speed={speed} emergency={em} behind={<Dummy x={260} col="#5F9AA8" />}><Dummy x={300} /><Dummy x={760} /></Corridor></Stage>; };
const HGur: React.FC<{ cam?: Cam }> = ({ cam = WIDE }) => { const t = useT(); return <Stage cam={cam}><Corridor t={t} speed={5} emergency behind={<Dummy x={700} />}><Dummy x={800} /><Gurney t={t} x={540} y={1700} lying="HALE" /></Corridor></Stage>; };
const HSide: React.FC<{ em?: boolean; cam?: Cam }> = ({ em = true, cam = WIDE }) => { const t = useT(); return <Stage cam={cam}><CorridorSide t={t} speed={5} emergency={em} behind={<Dummy x={860} />}><Dummy x={780} /><Gurney t={t} x={500} y={1700} lying="HALE" /></CorridorSide></Stage>; };
const Sit: React.FC<{ x: number }> = ({ x }) => <g transform={`translate(${x} 1240)`} fill="#8FB4CC" stroke="#1A1428" strokeWidth={6}><path d="M-130 20 Q-150 -330 0 -340 Q150 -330 130 20 Z" /><ellipse cy={-430} rx={92} ry={118} fill="#B8794F" /></g>;
const HWard: React.FC<{ cams?: Cam[] }> = ({ cams = CAMW }) => { const t = useT(); const k = Math.floor(t) % cams.length; return <Stage cam={cams[k]}><Ward t={t} patient={<Sit x={400} />}>{k > 0 && <Dummy x={850} />}</Ward></Stage>; };
const HAct: React.FC = () => { const t = useT(); return t < 2
  ? <Stage cam={t < 1 ? WIDE : { x: 440, y: 860, z: 1.7 }}><Ward t={t} patient={<Actor who="HALE" t={t} x={400} y={1240} inBed outfit="gown" face={0.5} pose={{ R: { x: -128, y: 356, h: 34, s: "flat" }, L: { x: 330, y: 90, h: 84, s: "point" } }} emo="furious" light={WARD_LIGHT} />}><Actor who="ME" t={t} x={860} face={-0.6} pose="stand" emo="sad" light={WARD_LIGHT} /></Ward></Stage>
  : <Stage cam={WIDE}><CorridorSide t={t} speed={5} emergency behind={<Actor who="DOCTOR" t={t} x={330} face={1} pose="stand" emo="worried" run={1} />}><Actor who="IVY" t={t} x={800} face={-0.4} pose="stand" emo="cry" run={1} /><Gurney t={t} x={480} y={1720} lying="HALE" /></CorridorSide></Stage>; };
const HFlat: React.FC = () => { const t = useT(); return <Stage cam={WIDE}><FlatlineInsert t={t} from={2} /></Stage>; };
const CAMX: Cam[] = [{ x: 180, y: 960, z: 1.3 }, { x: 900, y: 900, z: 1.3 }, { x: 540, y: 1300, z: 1.8 }];
const CAMW: Cam[] = [WIDE, WIDE, { x: 400, y: 900, z: 1.6 }, { x: 820, y: 860, z: 2.3 }, { x: 330, y: 960, z: 1.15, r: -2 }, { x: 780, y: 960, z: 1.15 }];
const CAMS: Cam[] = [WIDE, { x: 420, y: 860, z: 1.6 }, { x: 760, y: 820, z: 2.3, r: 2 }, { x: 760, y: 960, z: 1.2 }];
const C = (id: string, component: React.FC<any>, defaultProps = {}) => <Composition key={id} id={id} component={component} width={1080} height={1920} fps={30} durationInFrames={300} defaultProps={defaultProps} />;
registerRoot(() => <>{C("HCor", HCor, { cams: CAMS })}{C("HRun", HCor, { speed: 5, em: true })}{C("HGur", HGur)}{C("HGurC", HGur, { cam: { x: 330, y: 1130, z: 2.1 } })}{C("HSide", HSide)}{C("HSideN", HSide, { em: false, cam: { x: 540, y: 1000, z: 1.35 } })}{C("HWard", HWard)}{C("HWardX", HWard, { cams: CAMX })}{C("HCorX", HCor, { cams: CAMX })}{C("HAct", HAct)}{C("HFlat", HFlat)}</>);
