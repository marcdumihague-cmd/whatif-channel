// lockedin's film entry (render: ENTRY=src/lt/index.ts), apart from src/index.ts so previews bundle fast
import React from "react";
import { Composition, Still, registerRoot } from "remotion";
import { Avatar, Film, duration } from "./Film";
registerRoot(() => React.createElement(React.Fragment, null,
  React.createElement(Composition, { id: "Letters", component: Film, durationInFrames: Math.ceil(duration * 30), fps: 30, width: 1080, height: 1920 }),
  React.createElement(Composition, { id: "NobodyAvatar", component: Avatar, durationInFrames: 1, fps: 30, width: 1080, height: 1080 })));
