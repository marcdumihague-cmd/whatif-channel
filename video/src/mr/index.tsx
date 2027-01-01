// own entry (ENTRY=src/mr/index.tsx, comp Mirror): recolours the kit's people, which must not leak into other films
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Film, duration } from "./Film";
registerRoot(() => <Composition id="Mirror" component={Film} durationInFrames={Math.ceil(duration * 30)} fps={30} width={1920} height={1080} />);
