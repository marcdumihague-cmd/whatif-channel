// own entry (ENTRY=src/dg/index2.tsx, comp Dog3): Part 2, with Part 1's people plus the officer, who was only a hand there
import React from "react";
import { Composition, registerRoot } from "remotion";
import { CAST } from "../hq/head";
import { BUILD, FIT } from "../hq/body";
Object.assign(CAST.HALE, { skin: "#DDA27A", hair: "#8E8894", brow: "#5E5460" });
Object.assign(FIT.HALE, { kind: "cardigan", top: "#2F6A58", sleeve: "#2F6A58", rib: "#24544A", under: "#FFF6E4", pants: "#4A3F5C", shoe: "#4A2E2A", sole: "#2A1A1A", short: false });
Object.assign(CAST.SAM, { skin: "#EDB58C", hair: "#2A1F3A", iris: "#8A5A24", brow: "#2A1F30" });
Object.assign(BUILD.SAM, { sw: 92, cw: 84, ww: 80, hw: 84, sp: 244, leg: [140, 128], arm: [128, 118], k: 0.8, nw: 24 });
Object.assign(FIT.SAM, { kind: "hoodie", top: "#8E6BD8", sleeve: "#8E6BD8", rib: "#6F4FB8", under: "#8E6BD8", pants: "#4F73B8", shoe: "#FFD25A", sole: "#FFFFFF" });
Object.assign(FIT.DEAN, { kind: "cardigan", top: "#26356E", sleeve: "#26356E", rib: "#18234E", under: "#8FA6D8", pants: "#18234E", shoe: "#15151C", sole: "#0E0E14", letter: undefined });
import { Film, duration } from "./Film2";
registerRoot(() => <Composition id="Dog3" component={Film} durationInFrames={Math.ceil(duration * 30)} fps={30} width={1080} height={1920} />);
