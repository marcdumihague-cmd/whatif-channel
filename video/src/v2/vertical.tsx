// Vertical (1080x1920) frame for standalone Shorts: the 1920x1080 world is shown at K = 1.25, so the phone sees
// an 864-px-wide window of it (two people at x +-300 around the camera fit). The world band sits between a top
// strip (counter, title) and the captions. Camera x/y/z work as in the 16:9 episodes.
import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { useT } from "../ll/kit";
import { World, Vignette, Grain, Cam, Captions } from "./kit";
import { ShotProps, Timeline } from "./episode";

export const K = 1.25, TOP = 300; // world band: y 300 .. 1650 on screen
export const VFrame: React.FC<{ t: number; cam: Cam; filter?: string; tint?: string; tintO?: number; shake?: number; children: React.ReactNode }> = ({ t, cam, filter, tint, tintO = 0.15, shake = 0, children }) => (
  <div style={{ position: "absolute", left: 540 - 960 * K, top: TOP, width: 1920, height: 1080, transform: `scale(${K})`, transformOrigin: "0 0", overflow: "hidden", filter }}>
    <World cam={cam} shake={shake} t={t}>{children}</World>
    {tint && <AbsoluteFill style={{ background: tint, mixBlendMode: "soft-light", opacity: tintO }} />}
    <Vignette o={0.4} /><Grain t={t} o={0.08} />
  </div>
);
// the Short: picks the scene by time; background, HUD (top strip), captions under the world band, audio
export const VShell: React.FC<{ timeline: Timeline; name: string; shots: Record<string, React.FC<ShotProps>>; colors: Record<string, string>; bg: string; hud?: (t: number, scene: string) => React.ReactNode }> = ({ timeline, name, shots, colors, bg, hud }) => {
  const { t } = useT();
  const L = timeline.lines;
  const SH: { name: string; a: number; b: number }[] = [];
  L.forEach((l, i) => { const last = SH[SH.length - 1]; if (last && last.name === l.scene) last.b = i; else SH.push({ name: l.scene, a: i, b: i }); });
  const start = (k: number) => (k === 0 ? 0 : (L[SH[k - 1].b].end + L[SH[k].a].start) / 2);
  let k = 0;
  while (k + 1 < SH.length && t >= start(k + 1)) k++;
  const Shot = shots[SH[k].name];
  if (!Shot) throw new Error(`no component for scene "${SH[k].name}"`);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, ${bg} 0%, #090B1C 80%)` }}>
      <Shot t={t} t0={start(k)} t1={k + 1 < SH.length ? start(k + 1) : timeline.duration} />
      {hud?.(t, SH[k].name)}
      <Captions t={t} lines={L} colors={colors} y={1690} />
      {!("estimated" in timeline) && <Audio src={staticFile(`${name}/mix.wav`)} />}
    </AbsoluteFill>
  );
};
