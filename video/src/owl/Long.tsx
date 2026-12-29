// own series, The Full Story (1920x1080): Parts 1-7 + the new scenes (o8) re-edited for YouTube, built like video/src/gl/Long.tsx.
// The edit lives in episodes/ownfull/build.py: each line reuses a part's own recording (src = [part, line, start]) or is a
// new narrator line shown over a part's picture (vis = [part, time]). Here every frame finds its line, works out that
// part's own time, and plays the part's shots in 16:9 through LongCtx (v2/vertical.tsx): pass "world" = the set at full
// width, pass "over" = the part's labels, words and counter, scaled. Short-only bits (hook card, PART badge, vote,
// follow pill) switch themselves off. Chapter cards mark each part; captions and one continuous mix are the long cut's own.
import React from "react";
import { AbsoluteFill, Audio, Freeze, staticFile } from "remotion";
import timeline from "../../public/ownfull/timeline.json";
import { useT, pop, ease } from "../ll/kit";
import { Captions, font } from "../v2/kit";
import { LongCtx, OV } from "../v2/vertical";
import { ShortYT as P1 } from "../ow/Short";
import { Short as P2 } from "../o2/Short";
import { Short as P3 } from "../o3/Short";
import { Short as P4 } from "../o4/Short";
import { Short as P5 } from "../o5/Short";
import { Short as P6 } from "../o6/Short";
import { Short as P7 } from "../o7/Short";
import { Short as P8 } from "../o8/Short";

type Line = { scene: string; who: string; text: string; start: number; end: number; src?: [number, number, number]; vis?: [number, number]; chapter?: string; endcard?: boolean };
const L = (timeline as unknown as { lines: Line[] }).lines;
export const DURATION = (timeline as { duration: number }).duration;
const PARTS: Record<number, React.FC> = { 1: P1, 2: P2, 3: P3, 4: P4, 5: P5, 6: P6, 7: P7, 8: P8 };
const SUBS: Record<number, number> = {};
const COLORS = { ELLA: "#F2B33D", DAD: "#9FD3F0", YOU: "#7FE3DD", ASSIST: "#C9CFE0", VERA: "#C9CFE0", JUDGE: "#D9B8FF", GRANDPA: "#FFC48A", WAITRESS: "#A8E6A1", HOST: "#F7A8C8", UNCLE: "#FF8A8A", NARRATOR: "#FFFFFF" };

// quiet: no part titles or big words over a chapter card or a new bridge line (they would pop mid-shot)
// the line whose stretch holds t (each line owns half of the pause on either side) and that part's own time
const where = (t: number) => {
  let j = 0;
  while (j + 1 < L.length && t >= (L[j].end + L[j + 1].start) / 2) j++;
  const l = L[j], [part, base] = l.src ? [l.src[0], l.src[2]] : l.vis!;
  return { j, part, t: Math.max(0, base + t - l.start) };
};

// a chapter card at the start of each part: "PART 3" over "THE HOUSE", slammed in, gone after ~2 s
const Chapter: React.FC<{ t: number; at: number; text: string }> = ({ t, at, text }) => {
  if (t < at || t > at + 2.1) return null;
  const k = Math.min(1, pop(t, at)), out = ease(t, at + 1.75, at + 2.1);
  const [part, name] = text.split(" · ");
  return (
    <div style={{ position: "absolute", top: 44, left: 60, right: 460, textAlign: "center", fontFamily: font, fontWeight: 900, opacity: 1 - out, transform: `scale(${1.5 - 0.5 * k})` }}>
      <span style={{ display: "inline-block", padding: "6px 26px", borderRadius: 14, background: "#FFE14A", border: "6px solid #0B0E1A", fontSize: 46, color: "#0B0E1A", transform: "rotate(-3deg)" }}>{part}</span>
      <br /><div style={{ display: "inline-block", marginTop: -6, padding: "0 34px", borderRadius: 22, background: "rgba(11,14,26,0.93)", fontSize: 108, color: "#FFFFFF", WebkitTextStroke: "16px #0B0E1A", paintOrder: "stroke fill", letterSpacing: 4 }}>{name}</div>
    </div>
  );
};

// the end screen: the picture dims and two boxes mark where YouTube's end-screen elements go (set them in Studio)
const EndScreen: React.FC<{ t: number; at: number }> = ({ t, at }) => {
  if (t < at) return null;
  const k = ease(t, at, at + 0.6);
  const box = (left: number, label: string) => (
    <div style={{ position: "absolute", left, top: 330, width: 760, height: 428, borderRadius: 26, border: "6px solid #FFFFFF", background: "rgba(11,14,26,0.55)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: font, fontWeight: 900, fontSize: 54, color: "#FFFFFF" }}>{label}</div>
  );
  return (
    <AbsoluteFill style={{ background: "rgba(9,11,28,0.72)", opacity: k }}>
      <div style={{ position: "absolute", top: 150, left: 0, right: 0, textAlign: "center", fontFamily: font, fontWeight: 900, fontSize: 92, color: "#FFE14A", WebkitTextStroke: "12px #0B0E1A", paintOrder: "stroke fill" }}>WATCH NEXT</div>
      {box(160, "▶ NEXT STORY")}{box(1000, "▶ SUBSCRIBE")}
    </AbsoluteFill>
  );
};

export const Long: React.FC = () => {
  const { t } = useT();
  const w = where(t), Part = PARTS[w.part], quiet = !L[w.j].src || L.some((l) => l.chapter && t > l.start - 0.4 && t < l.start + 2.2), subs = SUBS[w.part] ?? 0;
  return (
    <AbsoluteFill style={{ background: "#090B1C" }}>
      <LongCtx.Provider value={{ on: true, pass: "world", t: w.t, quiet, subs }}>
        <AbsoluteFill style={{ visibility: "hidden" }}><Part /></AbsoluteFill>
      </LongCtx.Provider>
      {!(L[w.j].endcard && !L[w.j].text) && <LongCtx.Provider value={{ on: true, pass: "over", t: w.t, quiet, subs }}>
        <div style={{ position: "absolute", left: OV.ox, top: OV.oy, width: 1080, height: 1920, transform: `scale(${OV.s})`, transformOrigin: "0 0" }}><Part /></div>
      </LongCtx.Provider>}
      {L.map((l, i) => l.chapter ? <Chapter key={i} t={t} at={l.start - 0.2} text={l.chapter} /> : null)}
      <EndScreen t={t} at={L.find((l) => l.endcard)!.end - 0.2} />
      <Captions t={t} lines={L.filter((l) => l.text)} colors={COLORS} />
      <Audio src={staticFile("ownfull/mix.wav")} />
    </AbsoluteFill>
  );
};

// thumbnail: the set alone (no captions, counters or labels) frozen at a chosen second, plus the hook words
export const Thumb: React.FC<{ at?: number }> = ({ at = 125 }) => {
  const w = where(at), Part = PARTS[w.part];
  const word = (s: string, top: number, size: number, c: string) => <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", fontFamily: font, fontWeight: 900, fontSize: size, color: c, WebkitTextStroke: `${size / 7}px #0B0E1A`, paintOrder: "stroke fill", transform: "rotate(-3deg)" }}>{s}</div>;
  return (
    <AbsoluteFill style={{ background: "#090B1C" }}>
      <Freeze frame={Math.round(at * 30)}><div style={{ width: 1920, height: 1080, transform: "scale(0.6667)", transformOrigin: "0 0" }}>
        <LongCtx.Provider value={{ on: true, pass: "world", t: w.t, quiet: true, subs: 0 }}><AbsoluteFill style={{ visibility: "hidden" }}><Part /></AbsoluteFill></LongCtx.Provider>
      </div></Freeze>
      {word("I OWN HIS COMPANY", 24, 112, "#FFFFFF")}
      <div style={{ position: "absolute", right: 40, bottom: 40, padding: "10px 26px", borderRadius: 18, background: "#22C55E", border: "8px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 84, color: "#FFFFFF", transform: "rotate(4deg)" }}>$2.4 BILLION</div>
    </AbsoluteFill>
  );
};
