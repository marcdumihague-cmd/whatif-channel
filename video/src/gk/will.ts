import React from "react";
import { Composition, registerRoot } from "remotion";
import { Film, duration } from "./Will";
registerRoot(() => React.createElement(Composition, { id: "Will1", component: Film, durationInFrames: Math.ceil(duration * 30), fps: 30, width: 1080, height: 1920 }));
