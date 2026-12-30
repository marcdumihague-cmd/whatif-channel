import React from "react";
import { Composition, registerRoot } from "remotion";
import tl from "../../public/kidney3b/timeline.json";
import lips from "../../public/kidney3b/lips.json";
import { FilmB } from "./Film3";
const { Film, duration } = FilmB(tl, lips);
registerRoot(() => React.createElement(Composition, { id: "Kidney3B", component: Film, durationInFrames: Math.ceil(duration * 30), fps: 30, width: 1080, height: 1920 }));
