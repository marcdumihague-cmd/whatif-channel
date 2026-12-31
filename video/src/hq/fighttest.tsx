// The same punch the old way (top) and with fight.ts (bottom). ENTRY=src/hq/fighttest.tsx, comp FightTest; look at EVERY picture from 0.5 to 2 s, not at one still each second. FightFull = one fight as it would be in a film.
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { GUARD, Midnight, PUNCH, REEL, Rival, WINDUP } from "../mk/cast";
import { PUNCH_LANDS } from "./body";
import { hurt, punch, shove, twist } from "./fight";
import { ImpactFrame, kick } from "./fx";
import { Plane, Stage } from "./core";
const HIT = 1;
const Old: React.FC<{ t: number; y: number }> = ({ t, y }) => <>
  <Rival t={t} x={760} y={y} s={0.68} pose={[[0, GUARD], [HIT, REEL]] as any} emo={[[0, "angry"], [HIT, "shocked"]]} face={-0.4} turn={-0.4} />
  <Midnight t={t} x={400} y={y} s={0.66} pose={[[0, GUARD], [0.35, WINDUP], [HIT - PUNCH_LANDS, PUNCH], [HIT + 0.3, GUARD]] as any} emo="determined" face={0.5} turn={0.5} /></>;
const New: React.FC<{ t: number; y: number; s?: number; x?: number; gap?: number }> = ({ t, y, s = 0.66, x = 400, gap = 400 }) => <>
  <Rival t={t} x={x + gap + shove(t, HIT)} y={y} s={s * 1.03} pose={hurt(HIT)} emo={[[0, "angry"], [HIT, "shocked"]]} face={-0.4} turn={-0.4} />
  <Midnight t={t} x={x} y={y} s={s} pose={punch(HIT)} emo="determined" face={twist(t, HIT)} turn={0.5} /></>;
const Test: React.FC = () => { const t = useCurrentFrame() / 30; return <AbsoluteFill style={{ background: "#CFC8DE" }}><svg viewBox="0 0 1080 1920" width="100%" height="100%"><Old t={t} y={930} /><New t={t} y={1880} /></svg></AbsoluteFill>; };
const Full: React.FC = () => { const t = useCurrentFrame() / 30; return <AbsoluteFill style={{ background: "#3A2B4A" }}><Stage cam={kick(t, { x: 540, y: 960, z: 1 } as any, [HIT])}><Plane><rect x={-200} y={-200} width={1480} height={2400} fill="#6B5A86" /><rect x={-200} y={1600} width={1480} height={600} fill="#4B3F66" /><New t={t} y={1780} s={0.95} x={230} gap={500} /></Plane></Stage><ImpactFrame t={t} at={HIT} x={690} y={860} /></AbsoluteFill>; };
registerRoot(() => <><Composition id="FightTest" component={Test} durationInFrames={75} fps={30} width={1080} height={1920} /><Composition id="FightFull" component={Full} durationInFrames={75} fps={30} width={1080} height={1920} /></>);
