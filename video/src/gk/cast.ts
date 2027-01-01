// every face of the kit in one picture, to put a new villain next to all older ones (in video/): ENTRY=src/gk/cast.ts node sheet.mjs Cast 1 out/cast
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { Actor } from "../hq/body";
import { CAST } from "../hq/head";
const h = React.createElement, all = Object.keys(CAST), Cast: React.FC = () => { const k = Math.floor(useCurrentFrame() / 30), g = all.slice(k * 6, k * 6 + 6);
  return h(AbsoluteFill, { style: { background: "#CFE0EE" } }, h("svg", { viewBox: "0 0 1080 1920", width: 1080, height: 1920 }, ...g.map((who, i) => h("g", { key: who, transform: `translate(${180 + (i % 3) * 360} ${i < 3 ? 40 : 980}) scale(0.52)` }, h(Actor, { who, t: 1, x: 0, pose: "stand", emo: "smug" } as never), h("text", { x: 0, y: 420, fontSize: 90, textAnchor: "middle", fontWeight: 900 }, who))))); };
registerRoot(() => h(Composition, { id: "Cast", component: Cast, durationInFrames: 150, fps: 30, width: 1080, height: 1920 }));
