// own entry (ENTRY=src/co/index.tsx, comp Coach1); ./cast recolours the kit's people and has to load before the film
import React from "react";
import { Composition, registerRoot } from "remotion";
import "./cast";
import { Film, duration } from "./Film";
registerRoot(() => <Composition id="Coach1" component={Film} durationInFrames={Math.ceil(duration * 30)} fps={30} width={1080} height={1920} />);
