// Model sheet of the ten people, each in their own look: comp `Cast`, one page per story.
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { CAST, Look, LookName, Mood, Name, Person } from "./kit";
const PAGES: [LookName, string, Name[]][] = [["noir", "#1B2658", ["SAM", "MAYA", "DEREK"]], ["paper", "#F0C98E", ["FINN", "RUBY", "PRESTON", "SELLER"]], ["soft", "#EBC9C4", ["OLLIE", "LILA", "PAIGE"]]];
const MOODS: Mood[] = ["calm", "joy", "cry", "angry", "scared", "smug"];
const Cast: React.FC = () => { const f = useCurrentFrame(), t = f / 30, [look, bg, names] = PAGES[Math.floor(t) % 3]; return <Look.Provider value={look}><AbsoluteFill style={{ background: bg }}><svg viewBox="0 0 1080 1920">
  {names.map((n, i) => <Person key={n} who={n} t={t + 0.5} x={names.length === 4 ? 150 + i * 260 : 190 + i * 350} y={300} s={0.5} full mood={MOODS[i]} L={[-150, 560, 0]} R={i % 2 ? [40, 330, -60, "open"] : [176, 560, 0]} />)}
  {names.map((n, i) => <Person key={n + 2} who={n} t={t + 0.5} x={names.length === 4 ? 150 + i * 260 : 190 + i * 350} y={1290} s={0.95} mood={MOODS[i + 2]} turn={i % 2 ? 0.5 : -0.4} L={[-250, -60, -20, "open"]} R={[200, 300, 20, "point"]} />)}
</svg></AbsoluteFill></Look.Provider>; };
void CAST;
registerRoot(() => <Composition id="Cast" component={Cast} durationInFrames={90} fps={30} width={1080} height={1920} />);
