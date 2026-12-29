import React from "react";
import { Composition, registerRoot } from "remotion";
import { Film, duration } from "./Blind";
registerRoot(() => React.createElement(Composition, { id: "Blind1", component: Film, durationInFrames: Math.ceil(duration * 30), fps: 30, width: 1080, height: 1920 }));
