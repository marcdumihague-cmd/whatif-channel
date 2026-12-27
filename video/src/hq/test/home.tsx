import React from "react";
import { Composition, registerRoot, useCurrentFrame } from "remotion";
import { Stage, Cam } from "../core";
import { Bedroom, Hall, PayInsert, BillInsert } from "../home";

// stand-in actor, only to judge scale and how a head reads
const Dummy: React.FC<{ x?: number; y?: number }> = ({ x = 540, y = 0 }) => <g transform={`translate(${x} ${y})`} stroke="#1A1428" strokeWidth={6}><path d="M-90 1690L-70 1160H70L90 1690H20L0 1300L-20 1690Z" fill="#2B3A6B" /><path d="M-130 1200Q-150 900 -60 870H60Q150 900 130 1200Z" fill="#24366E" /><ellipse cy={745} rx={98} ry={122} fill="#F0BC96" /><path d="M-108 740Q-120 600 0 600T108 740Q60 660 0 680T-108 740Z" fill="#3A241C" /></g>;
const CAMS: Cam[] = [{ x: 540, y: 960, z: 1 }, { x: 540, y: 900, z: 1.6 }, { x: 560, y: 760, z: 2.3 }];
const Test: React.FC = () => {
  const f = useCurrentFrame(), k = Math.floor(f / 90), t = (f % 90) / 30 + 1, set = Math.floor(k / 3);
  const cam = CAMS[k % 3], m = (["night", "rain", "cash"] as const)[set] ?? "night";
  if (set === 3) return <Stage cam={cam}><Hall t={t}><Dummy x={230} /><Dummy x={820} /></Hall></Stage>;
  return <Stage cam={cam}><Bedroom t={t} mode={m} desk={set !== 1}><Dummy x={set === 1 ? 600 : 540} y={set !== 1 ? 110 : 0} /></Bedroom></Stage>;
};
const Ins: React.FC = () => { const t = useCurrentFrame() / 30; return t < 5 ? <PayInsert t={t} from={0} press={1.6} /> : <BillInsert t={t} from={5} />; };
const Empty: React.FC = () => { const t = useCurrentFrame() / 30; return <Stage cam={CAMS[0]}>{t < 5 ? <Hall t={t} /> : t < 10 ? <Bedroom t={t} mode="night" /> : <Bedroom t={t} mode="cash" />}</Stage>; };
const Pan: React.FC = () => { const k = useCurrentFrame() / 30, t = k + 12, cam = [{ x: 330, y: 960, z: 1.3 }, { x: 800, y: 900, z: 1.35, r: 2 }][Math.floor(k) % 2]; return <Stage cam={cam}>{k < 2 ? <Hall t={t} /> : <Bedroom t={t} mode={k < 4 ? "rain" : "cash"} desk={k >= 4} />}</Stage>; };
const Root: React.FC = () => <><Composition id="Ins" component={Ins} width={1080} height={1920} fps={30} durationInFrames={300} /><Composition id="Pan" component={Pan} width={1080} height={1920} fps={30} durationInFrames={180} /><Composition id="Empty" component={Empty} width={1080} height={1920} fps={30} durationInFrames={450} /><Composition id="Home" component={Test} width={1080} height={1920} fps={30} durationInFrames={2700} /></>;
registerRoot(Root);
