import React from "react";
import timeline from "../../public/fixit/timeline.json";
import cta from "../../public/fixit-teaser/timeline.json";
import { Episode } from "./Episode";
import { Teaser as T, teaserLength, CtaText } from "../v2/teaser";
import { lines, Timeline } from "../v2/episode";
import { Oven } from "./sets";

const tl = lines(timeline as Timeline, { open: "", shape: "" });
const mid = (i: number) => (tl.E(i) + tl.S(i + 1)) / 2;
// the cold open + promise, then the fire: the mansion or the bakery (cut before the choice)
const SEGS: [number, number][] = [[0, mid(tl.first("rules") - 1) - 0.05], [mid(tl.find("Friday night") - 1) + 0.05, tl.E(tl.find("And whichever you pick")) + 0.35]];
export const TEASER_DURATION = teaserLength(SEGS, cta.duration);
export const Teaser: React.FC = () => (
  <T Episode={Episode} lines={tl.L} colors={{ THEO: "#FFB37A", YOU: "#7FE3DD", AVA: "#C9B0FF" }} segs={SEGS} header="WHAT IF YOU COULD FIX ANYTHING YOU TOUCH?" accent={["FIX", "ANYTHING"]} ctaAudio="fixit-teaser/voice.wav" bg="#4A3A0E"
    cta={(t) => <>
      <CtaText t={t} at={0.1} top={170} size={92}>$4,000,000<br /><span style={{ color: "#FF9A3C" }}>OR THE BAKERY?</span></CtaText>
      <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><g transform="translate(540 1220) scale(1.4)"><Oven x={0} y={0} broken={1} t={t} /></g></svg>
      <CtaText t={t} at={cta.duration * 0.45} top={1400} size={84}>FULL VIDEO ON MY<br /><span style={{ color: "#FF5C5C" }}>YOUTUBE CHANNEL</span></CtaText>
    </>} />
);
