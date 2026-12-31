// own entry (ENTRY=src/mk/index.tsx, comp Mask1); cast.tsx recolours the kit's people for this story only
import React from "react";
import { Composition, registerRoot } from "remotion";
import "./cast";
import { Film, duration } from "./Film";
registerRoot(() => <Composition id="Mask1" component={Film} durationInFrames={Math.ceil(duration * 30)} fps={30} width={1080} height={1920} />);
