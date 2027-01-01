// "My Bully Doesn't Know I'm His Coach" (misterwhatif, HQ style): who is who. Recolours the kit's people for this story only (import before Film).
import React from "react";
import { Actor, BUILD, FIT, PROM, Pose } from "../hq/body";
import { CAST } from "../hq/head";
export const VIOLET = "#7B3FC4", GOLD = "#FFC62E";
// Brock: a wall of a boy, no neck, bleached buzz cut with thick black brows; violet vest, gold shorts and gloves
Object.assign(CAST.NURSE, CAST.BRETT, { skin: "#E09B74", hair: "#F2E3B0", brow: "#1D1822", iris: "#4A3626", bw: 18, bg: 27, ba: 2, arch: 0.1, tilt: 0, hw: 28, nw: 14 });
Object.assign(BUILD.NURSE, { sw: 184, cw: 166, ww: 128, hw: 122, sp: 408, leg: [262, 240], arm: [212, 196], k: 1.42, nw: 60 });
const vest = { kind: "tee" as const, top: VIOLET, sleeve: VIOLET, rib: GOLD, under: VIOLET, pants: GOLD, belt: "#FFF3DC", shoe: "#F7F2E8", sole: "#FFFFFF", short: true, cut: 0.24 };
Object.assign(FIT.NURSE, { ...vest, letter: undefined, glove: GOLD });
PROM.NURSE = vest; // the same without gloves
// Leo, 12, your brother: your skin, curls, striped T-shirt; short arms and legs under a full-size head
Object.assign(CAST.FINN, { skin: "#B9794E", hair: "#2B2026", brow: "#221820", iris: "#6B3E1E" });
Object.assign(BUILD.FINN, { sw: 94, cw: 84, ww: 80, hw: 84, sp: 262, leg: [156, 142], arm: [138, 128], k: 0.8, nw: 25 });
Object.assign(FIT.FINN, { kind: "tee", top: "#FFF3DC", sleeve: "#FFF3DC", rib: "#E2574C", under: "#FFF3DC", stripes: "#E2574C", pants: "#3E6FA8", shoe: "#E2574C", sole: "#FFFFFF", short: true, glove: undefined });
type A = React.ComponentProps<typeof Actor>;
export const Brock: React.FC<Omit<A, "who"> & { bare?: boolean }> = ({ bare, ...p }) => <Actor who="NURSE" seed={6} outfit={bare ? "prom" : "default"} {...p} />;
export const You: React.FC<Omit<A, "who">> = (p) => <Actor who="NOAH" {...p} />;
export const Leo: React.FC<Omit<A, "who">> = (p) => <Actor who="FINN" seed={9} {...p} />;
/** the same pose with boxing gloves on */
export const gl = (p: Partial<Pose>): Partial<Pose> => ({ ...p, R: { ...p.R!, s: "glove" }, L: { ...p.L!, s: "glove" } });
