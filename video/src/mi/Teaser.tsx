import React from "react";
import timeline from "../../public/million/timeline.json";
import cta from "../../public/million-teaser/timeline.json";
import { Episode } from "./Episode";
import { Teaser as T, teaserLength, CtaText } from "../v2/teaser";
import { lines, Timeline } from "../v2/episode";
import { CashPile } from "./sets";

const tl = lines(timeline as Timeline, { open: "", shape: "" });
const mid = (i: number) => (tl.E(i) + tl.S(i + 1)) / 2;
// the cold open + promise, then day 30: no money, 100 families waiting (cut before what you do)
const SEGS: [number, number][] = [[0, mid(tl.first("rules") - 1) - 0.05], [mid(tl.find("Your bed is empty") - 1) + 0.05, tl.E(tl.find("Bro. The show is at 8")) + 0.35]];
export const TEASER_DURATION = teaserLength(SEGS, cta.duration);
export const Teaser: React.FC = () => (
  <T Episode={Episode} lines={tl.L} colors={{ THEO: "#FFB37A", YOU: "#7FE3DD" }} segs={SEGS} header="WHAT IF YOU GOT $1,000,000 EVERY DAY?" accent={["$1,000,000"]} ctaAudio="million-teaser/voice.wav" bg="#0E3A22"
    cta={(t) => <>
      <CtaText t={t} at={0.1} top={170} size={96}>NO MONEY.<br /><span style={{ color: "#FFE14A" }}>100 FAMILIES.</span></CtaText>
      <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><CashPile x={540} y={1000} n={10} s={1.6} /></svg>
      <CtaText t={t} at={cta.duration * 0.5} top={1400} size={84}>FULL VIDEO ON MY<br /><span style={{ color: "#FF5C5C" }}>YOUTUBE CHANNEL</span></CtaText>
    </>} />
);
