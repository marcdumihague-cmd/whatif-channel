import React from "react";
import { Composition, registerRoot } from "remotion";
import { Cast } from "./cast";
registerRoot(() => <Composition id="MCast" component={Cast} durationInFrames={90} fps={30} width={1080} height={1920} />);
