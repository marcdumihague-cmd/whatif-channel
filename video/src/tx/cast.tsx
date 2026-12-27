// model sheet of misterwhatif's cast and places: ENTRY=src/tx/cast.tsx node sheet.mjs Cast 0.5,1.5,2.5 <dir>
import React from "react";
import { Composition, registerRoot, useCurrentFrame } from "remotion";
import { Stage, WIDE, Emo } from "../hq/core";
import { Actor } from "../hq/body";
import { School, HerRoom, Field, Bench, Chat, Cash, SCHOOL_LIGHT, HER_LIGHT, FIELD_LIGHT } from "./sets";
const E: Emo[][] = [["shocked", "happy", "smug"], ["angry", "love", "laugh"], ["sad", "shocked", "furious"]];
const Cast: React.FC = () => { const t = useCurrentFrame() / 30, i = Math.floor(t), light = [SCHOOL_LIGHT, HER_LIGHT, FIELD_LIGHT][i % 3], S = [School, HerRoom, Field][i % 3];
  if (i === 3) return <Chat t={t} from={3} title="NORA" sub="writing as Cole" bubs={[{ at: 3.1, rows: ["who even are you?"] }]} draft={{ from: 3, to: 3.4, rows: ["Mondays are only", "good because you", "walk in"] }} tap={3.55} />;
  if (i === 4) return <Chat t={t} from={4} title="THE BET" sub="Cole + 4 others" head="#C2283F" bubs={[{ at: 4.1, rows: ["$10,000 if she says", "I LOVE YOU", "by midnight"] }, { at: 4.2, me: true, rows: ["Easy money"] }]} />;
  return <Stage cam={WIDE}><S t={t} bench={<Bench t={t} x={540} y={1500} on={2} />}>
  <Actor who="NOAH" t={t} x={200} pose="holdPhone" emo={E[i][0]} turn={0.3} light={light} />{i > 0 && <Actor who="NORA" t={t} x={520} pose="handsClasped" emo={E[i][1]} turn={0.1} light={light} />}<Actor who="COLE" t={t} x={860} pose="reachOut" holdL={<Cash />} emo={E[i][2]} turn={-0.3} face={-0.3} light={light} /></S></Stage>; };
registerRoot(() => <Composition id="Cast" component={Cast} durationInFrames={150} fps={30} width={1080} height={1920} />);
