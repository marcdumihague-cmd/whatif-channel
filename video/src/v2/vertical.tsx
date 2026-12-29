// Vertical (1080x1920) frame for Shorts. The world fills the WHOLE screen (user rule 2026-12-02: no bands): it is
// scaled by K = 1920/1080, so at zoom 1 the phone sees a 607-px-wide, full-height slice of the 1920x1080 world.
// A shot's cam.z is divided by Z0 so a camera written for the old 864-px window keeps its width where it can;
// the zoom never drops below 1 (nothing outside the set shows) and y is clamped inside the set.
// Counter and captions are laid over the picture.
import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { useT } from "../ll/kit";
import { World, Vignette, Grain, Cam, Captions } from "./kit";
import { ShotProps, Timeline, sceneTitles } from "./episode";

export const K = 1920 / 1080, TOP = 0, Z0 = K / 1.25;
// Wide: the Short is drawn inside the long 16:9 cut (HundredFull), which shows the whole 3413-px-wide band,
// so x is kept inside the set (no off-set area) and the Short's own audio is left out.
export const Wide = React.createContext(false);
// a full-screen overlay (flash, blackout, full-screen close-up background) that also covers the 16:9 sides in Wide mode
export const Fill: React.FC<{ style?: React.CSSProperties; children?: React.ReactNode }> = ({ style, children }) => (
  <AbsoluteFill style={{ ...style, ...(React.useContext(Wide) ? { left: -1170, right: -1170, width: "auto" } : {}) }}>{children}</AbsoluteFill>
);
// wide: never below 1.3, so a phone "wide shot" becomes a medium shot in 16:9 (people stay big)
// when wide zooms in past the shot's own zoom, the view moves up (keeps the point 30% from the top fixed) so heads stay in
const fit = (c: Cam, wide: boolean): Cam => { const z0 = Math.max(1, c.z / Z0), z = Math.max(wide ? 1.3 : 1, z0), h = 540 / z, w = wide ? 960 / z : 540 / K / z, m = wide ? 0 : 200, y = c.y - 0.4 * (540 / z0 - h); return { x: Math.min(1920 + m - w, Math.max(-m + w, c.x)), y: Math.min(1080 - h, Math.max(h, y)), z }; };
// The long 16:9 cut (video/src/gl) plays a Short's shots twice: pass "world" draws only the VFrame, full-frame at the
// same zoom (16:9 then shows the set's full width); pass "over" draws only the screen-space overlays, in a 1080x1920 box
// scaled by OV.s around the screen centre. t = the Short's own time, set by the long cut.
// quiet: hide the part's scene titles (a chapter card is up); subs: added to a SUBSCRIBERS counter so parts join up
export const LongCtx = React.createContext<{ on: boolean; pass?: "world" | "over"; t?: number; quiet?: boolean; subs?: number }>({ on: false });
export const OV = { s: 0.64, ox: 960 - 540 * 0.64, oy: -70 }; // vertical y 150..1600 lands inside the 16:9 frame
const VFrameLong: React.FC<{ t: number; cam: Cam; filter?: string; tint?: string; tintO?: number; shake?: number; children: React.ReactNode }> = ({ t, cam, filter, tint, tintO = 0.15, shake = 0, children }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, overflow: "hidden", filter, visibility: "visible" }}>
    <World cam={{ ...cam, z: Math.max(1, 1.25 * cam.z / Z0) }} shake={shake} t={t}>{children}</World>
    {tint && <AbsoluteFill style={{ background: tint, mixBlendMode: "soft-light", opacity: tintO }} />}
    <Vignette o={0.4} /><Grain t={t} o={0.08} />
  </div>
);
export const VFrame: React.FC<{ t: number; cam: Cam; filter?: string; tint?: string; tintO?: number; shake?: number; children: React.ReactNode }> = (props) => {
  const lc = React.useContext(LongCtx);
  const wide = React.useContext(Wide);
  if (lc.on) return lc.pass === "world" ? <VFrameLong {...props} /> : null;
  const { t, cam, filter, tint, tintO = 0.15, shake = 0, children } = props;
  return <div style={{ position: "absolute", left: 540 - 960 * K, top: TOP, width: 1920, height: 1080, transform: `scale(${K})`, transformOrigin: "0 0", overflow: "hidden", filter }}>
    <World cam={fit(cam, wide)} shake={shake} t={t}>{children}</World>
    {tint && <AbsoluteFill style={{ background: tint, mixBlendMode: "soft-light", opacity: tintO }} />}
    <Vignette o={0.4} /><Grain t={t} o={0.08} />
  </div>;
};
// the Short: picks the scene by time; background, HUD (top strip), captions under the world band, audio
export const VShell: React.FC<{ timeline: Timeline; name: string; shots: Record<string, React.FC<ShotProps>>; colors: Record<string, string>; bg: string; hud?: (t: number, scene: string) => React.ReactNode; titles?: Record<string, string> }> = ({ timeline, name, shots, colors, bg, hud, titles }) => {
  const lc = React.useContext(LongCtx);
  const ft = useT().t, t = lc.on ? lc.t! : ft;
  const wide = React.useContext(Wide);
  const L = timeline.lines;
  const SH: { name: string; a: number; b: number }[] = [];
  L.forEach((l, i) => { const last = SH[SH.length - 1]; if (last && last.name === l.scene) last.b = i; else SH.push({ name: l.scene, a: i, b: i }); });
  const start = (k: number) => (k === 0 ? 0 : (L[SH[k - 1].b].end + L[SH[k].a].start) / 2);
  let k = 0;
  while (k + 1 < SH.length && t >= start(k + 1)) k++;
  const Shot = shots[SH[k].name];
  if (!Shot) throw new Error(`no component for scene "${SH[k].name}"`);
  if (lc.on) return (
    <AbsoluteFill>
      <Shot t={t} t0={start(k)} t1={k + 1 < SH.length ? start(k + 1) : timeline.duration} />
      {lc.pass === "over" && hud?.(name.startsWith("own1") ? t : Math.max(t, 1.7), SH[k].name)} {/* later parts: no counting up again at a cut */}
      {lc.pass === "over" && !lc.quiet && sceneTitles(L, titles && Object.fromEntries(Object.entries(titles).filter(([, v]) => v !== "PREVIOUSLY")), t, 330, 90)}
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, ${bg} 0%, #090B1C 80%)` }}>
      <Shot t={t} t0={start(k)} t1={k + 1 < SH.length ? start(k + 1) : timeline.duration} />
      {hud?.(t, SH[k].name)}
      {/* wide: scene titles go to the top-left corner under the counter, off the signs and faces */}
      <div style={wide ? { position: "absolute", inset: 0, transform: "translate(-1290px, -40px) scale(0.8)", transformOrigin: "540px 330px" } : undefined}>{sceneTitles(L, titles, t, 330, 90)}</div>
      <div style={wide ? { position: "absolute", inset: 0, transform: "scale(1.35)", transformOrigin: "540px 1600px" } : undefined}><Captions t={t} lines={L} colors={colors} y={1560} /></div>
      {!wide && !("estimated" in timeline) && <Audio src={staticFile(`${name}/mix.wav`)} />}
    </AbsoluteFill>
  );
};
