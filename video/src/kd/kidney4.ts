import React from "react";
import { Composition, registerRoot } from "remotion";
import tl from "../../public/kidney4/timeline.json";
import lips from "../../public/kidney4/lips.json";
import { make } from "./Film4";
const { Film, duration } = make(tl, lips);
registerRoot(() => React.createElement(Composition, { id: "Kidney4", component: Film, durationInFrames: Math.ceil(duration * 30), fps: 30, width: 1080, height: 1920 }));
