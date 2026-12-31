// "My Stepdad Bet Our House Against Me" (lockedin, HQ style): who is who. Recolours the kit's people for this story only (import before Film).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DAY, Plane, Stage } from "../hq/core";
import { BigFaces, Boxer, CAST } from "../hq/head";
import { Actor, BUILD, FIT, PROM } from "../hq/body";
export const BLUE = "#1FA8FF"; // belongs to Midnight only: mask, gloves, plaster, envelopes
// Rick, the stepdad: bald, black beard, big belly in an undershirt, gold chain (user, 2026-12-31: not the moustache man of the other channels)
Object.assign(CAST.HALE, { skin: "#EDB08C", hair: "#2C2228", brow: "#2C2228", iris: "#6E7F3A", age: 1, bald: true, bw: 17 });
Object.assign(BUILD.HALE, { sw: 160, cw: 160, ww: 186, hw: 152, k: 1.24, nw: 50 });
Object.assign(FIT.HALE, { kind: "tee", top: "#F6F1E6", sleeve: "#F6F1E6", rib: "#C2322E", under: "#F6F1E6", pants: "#B32A2A", belt: "#C2322E", chain: "#FFD23F", shoe: "#F7F2E8", sole: "#FFFFFF", short: true });
// Mom: same skin and hair as you
Object.assign(CAST.GWEN, { skin: "#BC8258", hair: "#3A2522", brow: "#2A1A19", iris: "#7A4A26", age: 0.2 });
Object.assign(FIT.GWEN, { kind: "cardigan", top: "#F29BB2", sleeve: "#F29BB2", rib: "#D97C96", under: "#FFF6E4", pants: "#4A5C8C", shoe: "#FFFFFF", sole: "#F2E8DA" });
// Nana, 74, your coach: yellow beanie, yellow tracksuit
Object.assign(CAST.DOCTOR, { skin: "#A86E48", hair: "#E9E6EE", brow: "#C9C4D2", iris: "#5A351C", age: 1, lash: 0.4, lips: 0.6, bw: 8, bare: true, cap: "#FFC928" });
Object.assign(FIT.DOCTOR, { kind: "jacket", top: "#FFC928", sleeve: "#FFC928", rib: "#D99E10", under: "#FFFFFF", pants: "#D99E10", shoe: "#FF5C5C", sole: "#FFFFFF", short: false, glove: undefined, apron: undefined });
// the referee and the man in the other corner
Object.assign(CAST.NURSE, { });
Object.assign(FIT.NURSE, { kind: "tee", top: "#F6F6FA", sleeve: "#F6F6FA", rib: "#22202E", under: "#F6F6FA", stripes: "#22202E", pants: "#22202E", shoe: "#22202E", sole: "#FFFFFF", short: true, glove: undefined });
Object.assign(CAST.BRETT, { skin: "#E8A987", hair: "#D9482B", brow: "#A8321C", iris: "#5A7A3A" });
Object.assign(FIT.BRETT, { kind: "tee", top: "#3A2230", sleeve: "#3A2230", rib: "#FF7A1A", under: "#3A2230", pants: "#FF7A1A", belt: "#FFFFFF", shoe: "#3A2230", sole: "#FFFFFF", short: true, glove: "#FF5A1F" });
for (const [k, top, c] of [["COLT", "#F2F0F6", "#B23AEE"], ["DEAN", "#2E4A36", "#2FBF6B"]] as const) Object.assign(FIT[k]!, { kind: "tee", top, sleeve: top, rib: c, under: top, pants: c, belt: "#FFFFFF", shoe: "#22202E", sole: "#FFFFFF", short: true, glove: c, letter: undefined }); // the men you beat
// the bookie
Object.assign(CAST.TANNER, { skin: "#C98F66", hair: "#1E1A26", brow: "#1E1A26", iris: "#4A3420", age: 0.3 });
Object.assign(FIT.TANNER, { kind: "cardigan", top: "#1F7A4D", sleeve: "#F7F5FA", rib: "#175E3B", under: "#F7F5FA", pants: "#2A2E40", shoe: "#1C1C26", sole: "#0E0E14" });
// you: at home the big hoodie, in the ring Midnight; broad shoulders and thick arms (user, 2026-12-31: a little stronger)
Object.assign(BUILD.MILO, { sw: 152, cw: 142, ww: 108, hw: 106, k: 1.3, nw: 42 });
Object.assign(FIT.MILO, { top: "#8C93A8", sleeve: "#8C93A8", rib: "#6F768C", under: "#8C93A8", pants: "#4A5C8C", shoe: "#FFFFFF", sole: "#FFFFFF" });
PROM.MILO = { kind: "tee", top: "#17182E", sleeve: "#17182E", rib: BLUE, under: "#17182E", pants: BLUE, belt: "#FFFFFF", emblem: "#FFFFFF", shoe: "#17182E", sole: BLUE, short: true, cut: 0.42, glove: BLUE };
type A = React.ComponentProps<typeof Actor>;
const HOME = { lift: null, c: BLUE };
export const You: React.FC<Omit<A, "who">> = (p) => <Boxer.Provider value={HOME}><Actor who="MILO" {...p} /></Boxer.Provider>;
export const Midnight: React.FC<Omit<A, "who"> & { lift?: number }> = ({ lift = 0, ...p }) => <Boxer.Provider value={{ lift, c: BLUE }}><Actor who="MILO" outfit="prom" {...p} /></Boxer.Provider>;
export const Rick: React.FC<Omit<A, "who">> = (p) => <Actor who="HALE" {...p} />;
export const Mom: React.FC<Omit<A, "who">> = (p) => <Actor who="GWEN" {...p} />;
export const Nana: React.FC<Omit<A, "who">> = (p) => <Actor who="DOCTOR" s={0.86} {...p} />;
export const Rival: React.FC<Omit<A, "who">> = (p) => <Actor who="BRETT" s={1.12} {...p} />;
// boxing poses: x,y = wrist from the neck, h = where the glove points (180 = up)
export const GUARD = { lean: 6, hip: -6, crouch: 26, sh: 16, head: 4, hx: 8, feet: [-120, 104] as [number, number], R: { x: -40, y: 90, h: 168, s: "glove" as const, z: 1 as const, hs: 1.15 }, L: { x: 150, y: 60, h: 160, s: "glove" as const, z: 1 as const, hs: 1.2 } };
export const PUNCH = { lean: 18, hip: 26, crouch: 20, sh: 18, head: -4, hx: 14, feet: [-170, 96] as [number, number], R: { x: -60, y: 120, h: 160, s: "glove" as const, z: 1 as const, hs: 1.1 }, L: { x: 400, y: 20, h: 92, s: "glove" as const, z: 1 as const, hs: 1.5 } };
export const WINDUP = { ...GUARD, lean: -10, hip: -20, L: { x: -20, y: 40, h: 150, s: "glove" as const, z: 1 as const, hs: 1.25 }, R: { x: -250, y: 150, h: 200, s: "glove" as const, z: 1 as const, hs: 1.45 } };
export const REEL = { lean: -20, hip: 24, crouch: 14, sh: 8, head: -26, hx: -20, feet: [-70, 130] as [number, number], R: { x: -240, y: 190, h: 60, s: "glove" as const, z: 1 as const, hs: 1.15 }, L: { x: 210, y: 240, h: -20, s: "glove" as const, z: 1 as const, hs: 1.15 } };
export const Cast: React.FC = () => { const p = Math.floor(useCurrentFrame() / 30), t = 1.4; return <BigFaces.Provider value={true}><Stage cam={{ x: 540, y: 960, z: 1 }}><AbsoluteFill style={{ background: "linear-gradient(#6A78B8,#3A3566)" }} /><Plane>
  {p === 0 && <><You t={t} x={190} y={940} s={0.95} pose="stand" emo="neutral" face={0.2} light={DAY} /><Midnight t={t} x={540} y={940} s={0.95} pose={GUARD} emo="determined" face={0.35} /><Midnight t={t} x={890} y={940} s={0.95} lift={1} pose="handsOnHips" emo="smug" face={-0.2} />
    <Rick t={t} x={190} y={1880} s={0.95} pose="pointAt" emo="furious" face={0.3} /><Mom t={t} x={540} y={1880} s={0.95} pose="handsClasped" emo="happy" /><Nana t={t} x={860} y={1880} pose="handsOnHips" emo="angry" face={-0.2} /></>}
  {p === 1 && <><Midnight t={t} x={280} y={940} s={0.9} pose={PUNCH} emo="furious" face={0.6} /><Rival t={t} x={800} y={940} s={0.95} pose={REEL} emo="shocked" face={-0.4} /><Midnight t={t} x={240} y={1880} s={0.9} pose={WINDUP} emo="determined" face={0.5} /><Rival t={t} x={620} y={1880} s={0.95} pose={GUARD} emo="angry" face={-0.4} /><Actor who="NURSE" t={t} x={900} y={1880} s={0.9} pose="cheer" emo="shocked" /></>}
  {p === 2 && <><Midnight t={t} x={300} y={2100} s={2} pose={GUARD} emo="shocked" face={0.3} /><You t={t} x={840} y={2100} s={2} pose="stand" emo="smug" face={-0.4} /></>}
</Plane></Stage></BigFaces.Provider>; };
