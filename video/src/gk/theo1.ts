import React from "react";
import { Composition, registerRoot } from "remotion";
import { Film, duration } from "./Theo";
registerRoot(() => React.createElement(Composition, { id: "Theo1", component: Film, durationInFrames: Math.ceil(duration * 30), fps: 30, width: 1080, height: 1920 }));
