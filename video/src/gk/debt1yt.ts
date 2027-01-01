import "./yt";
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Film, duration } from "./Debt";
registerRoot(() => React.createElement(Composition, { id: "Debt1YT", component: Film, durationInFrames: Math.ceil(duration * 30), fps: 30, width: 1080, height: 1920 }));
