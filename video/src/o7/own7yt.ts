import React from "react";
import { Composition, registerRoot } from "remotion";
import { ShortYT, DURATION_YT } from "./Short";
registerRoot(() => React.createElement(Composition as any, { id: "Own7YT", component: ShortYT, durationInFrames: Math.ceil(DURATION_YT * 30), fps: 30, width: 1080, height: 1920 }));
