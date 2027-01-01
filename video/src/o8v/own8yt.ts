import React from "react";
import { Composition, registerRoot } from "remotion";
import { Short, DURATION } from "./Short";
registerRoot(() => React.createElement(Composition as any, { id: "Own8YT", component: Short, durationInFrames: Math.ceil(DURATION * 30), fps: 30, width: 1080, height: 1920 }));
