// own entry (ENTRY=src/mp/index.tsx, comp Mop1): recolours two of the kit's people for this story, which must not leak into other films
import React from "react";
import { Composition, registerRoot } from "remotion";
import { CAST } from "../hq/head";
import { FIT } from "../hq/body";
Object.assign(CAST.DOCTOR, { skin: "#C08457", hair: "#675861", brow: "#3E3036", iris: "#6B3E1E", age: 0.95, bun: true, lash: 0.5, lips: 0.7, bw: 6.5, bare: true, cap: "#E2574C" }); // Noah's mom, the cleaner: same skin as him, clearly a generation older (greying hair in a bun, lines), red headscarf, apron and yellow gloves
Object.assign(FIT.DOCTOR, { kind: "scrubs", top: "#5C86A8", sleeve: "#5C86A8", rib: "#456A8A", under: "#5C86A8", pants: "#4A6E8E", shoe: "#EDF0F5", sole: "#FFFFFF", short: true, glove: "#FFD23F", apron: "#F7F1E3" });
Object.assign(FIT.HALE, { kind: "cardigan", top: "#33384E", sleeve: "#33384E", rib: "#262A3C", under: "#F7F5FA", pants: "#2A2E40", shoe: "#1C1C26", sole: "#0E0E14", short: false }); // the principal
import { Film, duration } from "./Film";
registerRoot(() => <Composition id="Mop1" component={Film} durationInFrames={Math.ceil(duration * 30)} fps={30} width={1080} height={1920} />);
