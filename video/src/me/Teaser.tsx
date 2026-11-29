import React from "react";
import timeline from "../../public/memory/timeline.json";
import cta from "../../public/memory-teaser/timeline.json";
import { Episode } from "./Episode";
import { Teaser as T, teaserLength, CtaText } from "../v2/teaser";
import { lines, Timeline } from "../v2/episode";
import { RedNotebook } from "./sets";

const tl = lines(timeline as Timeline, { open: "", shape: "" });
const mid = (i: number) => (tl.E(i) + tl.S(i + 1)) / 2;
// the cold open + promise, then the call from the nursing home (cut before you choose)
const SEGS: [number, number][] = [[0, mid(tl.first("rules") - 1) - 0.05], [mid(tl.find("Saturday. 7 p.m.") - 1) + 0.05, tl.E(tl.find("Bro, you're on in 10")) + 0.35]];
export const TEASER_DURATION = teaserLength(SEGS, cta.duration);
export const Teaser: React.FC = () => (
  <T Episode={Episode} lines={tl.L} colors={{ THEO: "#FFB37A", YOU: "#7FE3DD", MOM: "#FF9EC0", BOSS: "#FF8A8A" }} segs={SEGS} header="WHAT IF YOU NEVER FORGOT ANYTHING?" accent={["NEVER", "FORGOT"]} ctaAudio="memory-teaser/voice.wav" bg="#2A1E5E"
    cta={(t) => <>
      <CtaText t={t} at={0.1} top={170} size={92}>$1,000,000<br /><span style={{ color: "#B79CFF" }}>OR GRANDMA?</span></CtaText>
      <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><g transform="translate(540 1000) scale(1.6)"><RedNotebook /></g></svg>
      <CtaText t={t} at={cta.duration * 0.45} top={1400} size={84}>FULL VIDEO ON MY<br /><span style={{ color: "#FF5C5C" }}>YOUTUBE CHANNEL</span></CtaText>
    </>} />
);
