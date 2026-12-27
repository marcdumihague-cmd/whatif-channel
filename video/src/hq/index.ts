// the HQ film's own entry (render: ENTRY=src/hq/index.ts), apart from src/index.ts so previews bundle fast
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Film, duration } from "./Film";
registerRoot(() => React.createElement(Composition, { id: "HeartHQ", component: Film, durationInFrames: Math.ceil(duration * 30), fps: 30, width: 1080, height: 1920 }));
