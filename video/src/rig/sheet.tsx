import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { Look, LookCtx, Mood, Name, Person, Shot, rr, Vol } from "./kit";
const G: [Look, string, Name[]][] = [["paper", "#8FB7C9", ["FINN", "MIA", "CHASE", "MDAD", "TOBY"]], ["soft", "#D8C2B4", ["ELI", "ZOE", "GRANT", "CLERK"]], ["ink", "#E8E8E8", ["JAY", "RUBY", "KYLE", "MAYOR"]]];
const M: Mood[] = ["smug", "love", "angry", "shock", "sad"];
const Sheet: React.FC = () => { const t = useCurrentFrame() / 30, i = Math.floor(t) % 3, [L, w, N] = G[i]; return <LookCtx.Provider value={L}><AbsoluteFill><Shot t={t} a={0} b={9} from={[540, 960, 1]} to={[540, 960, 1]} back={<><rect x={-400} y={-400} width={1900} height={2800} fill={w} /><Vol c="#FFF3DC" d={rr(560, 260, 420, 640)} /></>}>
  {N.map((n, k) => <Person key={n} who={n} t={t} x={200 + (k % 3) * 340} y={430 + Math.floor(k / 3) * 830} s={k === 4 ? 0.62 : 0.72} mood={M[(k + Math.floor(t * 2)) % 5]} turn={0.15} legs={k < 3 ? undefined : "stand"} L={[-60, 300, 60, "open"]} R={[210, -40, 10, "point"]} />)}</Shot></AbsoluteFill></LookCtx.Provider>; };
registerRoot(() => <Composition id="Sheet" component={Sheet} durationInFrames={270} fps={30} width={1080} height={1920} />);
