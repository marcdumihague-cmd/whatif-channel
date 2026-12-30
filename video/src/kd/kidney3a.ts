import React from "react";
import { Composition, registerRoot } from "remotion";
import tl from "../../public/kidney3a/timeline.json";
import lips from "../../public/kidney3a/lips.json";
import { FilmA } from "./Film3";
const { Film, duration } = FilmA(tl, lips);
registerRoot(() => React.createElement(Composition, { id: "Kidney3A", component: Film, durationInFrames: Math.ceil(duration * 30), fps: 30, width: 1080, height: 1920 }));
