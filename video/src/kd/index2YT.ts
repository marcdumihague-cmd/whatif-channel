import React from "react";
import { Composition, registerRoot } from "remotion";
import "./yt";
import { Film, duration } from "./Film2";
registerRoot(() => React.createElement(Composition, { id: "Kidney2YT", component: Film, durationInFrames: Math.ceil(duration * 30), fps: 30, width: 1080, height: 1920 }));
