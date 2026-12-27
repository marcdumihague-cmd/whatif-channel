// model sheet: every person in their film's look. ENTRY=src/sf/cast.tsx node sheet.mjs SfCast 0.5,1.5,2.5 <dir>
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { CAST, Look, LookCtx, Mood, Name, Person } from "./kit";
const ROWS: [Look, string, [Name, any, [string, string] | undefined][]][] = [
  [{ kind: "soft" }, "#CDB9C4", [["SAM", "hoodie", ["#4F7A78", "#4F7A78"]], ["COLE", "leather", undefined], ["MIA", "tee", ["#E2B94F", "#E2B94F"]]]],
  [{ kind: "ink", spot: "#F2701D" }, "#FAF8F4", [["FINN", "hoodie", undefined], ["DEAN", "varsity", undefined], ["RUBY", "tee", undefined], ["ELI", "tee", undefined]]],
  [{ kind: "print", spot: "#2F6BFF" }, "#FFD9C9", [["REED", "suit", undefined], ["JACE", "suit", undefined], ["ZOE", "dress", undefined]]],
  [{ kind: "night" }, "#3A2A8C", [["THEO", "hoodie", undefined], ["MAYA", "jacket", undefined], ["RYDER", "leather", undefined], ["TEACH", "blazer", undefined]]],
  [{ kind: "paper" }, "#7FB6A8", [["LEO", "jacket", ["#D9743F", "#D9743F"]], ["CLARA", "dress", ["#4E6FA8", "#4E6FA8"]], ["MOM", "blazer", undefined]]],
];
const Sheet: React.FC = () => { const t = useCurrentFrame() / 30, moods: Mood[] = ["calm", "angry", "joy"], md = moods[Math.floor(t) % 3];
  return <AbsoluteFill style={{ background: "#222" }}><svg viewBox="0 0 1600 2000">{ROWS.map(([L, bg, ps], r) => <LookCtx.Provider key={r} value={L}><svg x={0} y={r * 400} width={1600} height={400}><rect width={1600} height={400} fill={bg} />{ps.map(([w, o, col], i) => <Person key={w} who={w} t={t} x={200 + i * 400} y={235} s={0.62} mood={md} outfit={o} col={col} L={[-200, 420, 0]} R={[90, 190, -20, true]} />)}</svg></LookCtx.Provider>)}</svg></AbsoluteFill>; };
void CAST; registerRoot(() => <Composition id="SfCast" component={Sheet} durationInFrames={90} fps={30} width={1600} height={2000} />);
