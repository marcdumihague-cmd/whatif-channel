import React from "react";
import { Composition, registerRoot } from "remotion";
import { Film, duration } from "./Switch";
registerRoot(() => React.createElement(Composition, { id: "Switch1", component: Film, durationInFrames: Math.ceil(duration * 30), fps: 30, width: 1080, height: 1920 }));
