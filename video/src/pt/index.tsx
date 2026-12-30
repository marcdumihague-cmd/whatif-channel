// own entry (ENTRY=src/pt/index.tsx, comp Paint1): the kit's doctor becomes Grandma here only
import React from "react";
import { Composition, registerRoot } from "remotion";
import { CAST } from "../hq/head";
import { FIT } from "../hq/body";
Object.assign(CAST.DOCTOR, { skin: "#C08A60", hair: "#D9D6E2", brow: "#A6A2B2", iris: "#6B3E1E", age: 1, lash: 0.6, lips: 0.8, bw: 7, bare: true, cap: "#8E6BC8" });
Object.assign(FIT.DOCTOR, { kind: "cardigan", top: "#8E6BC8", sleeve: "#8E6BC8", rib: "#7453AE", under: "#FFF3DC", pants: "#5A5276", shoe: "#F0C9D8", sole: "#FFFFFF", short: false, glove: undefined, apron: undefined });
Object.assign(FIT.COLE, { shoe: "#7A4A2A", sole: "#3A2418" }); // the muddy boots he wipes on the painting
import { Film, duration } from "./Film";
registerRoot(() => <Composition id="Paint1" component={Film} durationInFrames={Math.ceil(duration * 30)} fps={30} width={1080} height={1920} />);
