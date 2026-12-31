// own entry (ENTRY=src/pt/index.tsx, comp Paint1): the kit's doctor becomes Grandma here only
import React from "react";
import { Composition, registerRoot } from "remotion";
import { CAST } from "../hq/head";
import { FIT } from "../hq/body";
Object.assign(CAST.DOCTOR, { skin: "#C08A60", hair: "#D9D6E2", brow: "#A6A2B2", iris: "#6B3E1E", age: 1, lash: 0.6, lips: 0.8, bw: 7, bare: true, cap: "#8E6BC8" });
Object.assign(FIT.DOCTOR, { kind: "cardigan", top: "#8E6BC8", sleeve: "#8E6BC8", rib: "#7453AE", under: "#FFF3DC", pants: "#5A5276", shoe: "#F0C9D8", sole: "#FFFFFF", short: false, glove: undefined, apron: undefined });
Object.assign(FIT.COLE, { shoe: "#7A4A2A", sole: "#3A2418" }); // the muddy boots he wipes on the painting
Object.assign(CAST.HALE, { skin: "#A86E48", hair: "#33222A", brow: "#2A1C22", age: 0.1 }); // Grandpa in the old photo
Object.assign(FIT.HALE, { kind: "cardigan", top: "#C96A3A", sleeve: "#C96A3A", rib: "#A8522A", under: "#FFF3DC", pants: "#4A3F5C", shoe: "#4A2E2A", sole: "#2A1A1A", short: false });
Object.assign(CAST.LNORA, { skin: "#C08A60", hair: "#3A2630", brow: "#3A2630", iris: "#6B3E1E" }); // Grandma, young, already in purple
Object.assign(FIT.LNORA, { top: "#8E6BC8", sleeve: "#8E6BC8", rib: "#7453AE" });
import { Film, duration } from "./Film";
registerRoot(() => <Composition id="Paint1" component={Film} durationInFrames={Math.ceil(duration * 30)} fps={30} width={1080} height={1920} />);
