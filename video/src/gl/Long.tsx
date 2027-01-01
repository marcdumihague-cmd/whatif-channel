// GHOST, The Full Story (1920x1080): the long YouTube cut of all 12 parts, re-edited, not glued (user 2026-12-16).
// The edit lives in episodes/ghostfull/build.py: each line reuses a part's own recording (src = [part, line, start]) or is a
// new narrator line shown over a part's picture (vis = [part, time]). Here every frame finds its line, works out that
// part's own time, and plays the part's shots in 16:9 through LongCtx (v2/vertical.tsx): pass "world" = the set at full
// width, pass "over" = the part's labels, words and counter, scaled. Short-only bits (hook card, PART badge, vote,
// follow pill) switch themselves off. Chapter cards mark each part; captions and one continuous mix are the long cut's own.
import React from "react";
import { AbsoluteFill, Audio, Freeze, staticFile } from "remotion";
import timeline from "../../public/ghostfull/timeline.json";
import { useT, pop, ease } from "../ll/kit";
import { Captions, font, Person, pose } from "../v2/kit";
import { ME, ZOE, MaskHeld, Mask } from "../gh/Short";
import { LongCtx, OV } from "../v2/vertical";
import { ShortYT as P1 } from "../gh/Short";
import { ShortYT as P2 } from "../g2/Short";
import { ShortYT as P3 } from "../g3/Short";
import { ShortYT as P4 } from "../g4/Short";
import { ShortYT as P5 } from "../g5/Short";
import { ShortYT as P6 } from "../g6/Short";
import { ShortYT as P7 } from "../g7/Short";
import { ShortYT as P8 } from "../g8/Short";
import { ShortYT as P9 } from "../g9/Short";
import { ShortYT as P10 } from "../g10/Short";
import { ShortYT as P11 } from "../g11/Short";
import { Short as P12 } from "../g12/Short";

type Line = { scene: string; who: string; text: string; start: number; end: number; src?: [number, number, number]; vis?: [number, number]; chapter?: string; endcard?: boolean };
const L = (timeline as unknown as { lines: Line[] }).lines;
export const DURATION = (timeline as { duration: number }).duration;
const PARTS: Record<number, React.FC> = { 1: P1, 2: P2, 3: P3, 4: P4, 5: P5, 6: P6, 7: P7, 8: P8, 9: P9, 10: P10, 11: P11, 12: P12 };
// the subscriber counters restart lower in Part 5 than Part 4 ended (+330k from the viral post): shift them so they join up
const SUBS: Record<number, number> = { 5: 330000 };
const COLORS = { ZOE: "#F7A8C8", YOU: "#7FE3DD", DAD: "#FFE14A", JACE: "#FF8A8A", DEV: "#8EE59B", MOM: "#FFC27A", NARRATOR: "#FFFFFF" };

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
    <div style={{ position: "absolute", top: 330, left: 0, right: 0, textAlign: "center", fontFamily: font, fontWeight: 900, opacity: 1 - out, transform: `scale(${1.5 - 0.5 * k})` }}>
      <span style={{ display: "inline-block", padding: "6px 26px", borderRadius: 14, background: "#FFE14A", border: "6px solid #0B0E1A", fontSize: 46, color: "#0B0E1A", transform: "rotate(-3deg)" }}>{part}</span>
      <div style={{ marginTop: 10, fontSize: 120, color: "#FFFFFF", WebkitTextStroke: "16px #0B0E1A", paintOrder: "stroke fill", letterSpacing: 4 }}>{name}</div>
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
      {!L[w.j].endcard && <LongCtx.Provider value={{ on: true, pass: "over", t: w.t, quiet, subs }}>
        <div style={{ position: "absolute", left: OV.ox, top: OV.oy, width: 1080, height: 1920, transform: `scale(${OV.s})`, transformOrigin: "0 0" }}><Part /></div>
      </LongCtx.Provider>}
      {L.map((l, i) => l.chapter ? <Chapter key={i} t={t} at={l.start - 0.2} text={l.chapter} /> : null)}
      <EndScreen t={t} at={L.find((l) => l.endcard)!.start - 0.2} />
      <Captions t={t} lines={L.filter((l) => l.text)} colors={COLORS} />
      <Audio src={staticFile("ghostfull/mix.wav")} />
    </AbsoluteFill>
  );
};

// thumbnail: the set alone (no captions, counters or labels) frozen at a chosen second, plus the hook words
export const Thumb: React.FC<{ at?: number }> = ({ at = 76 }) => {
  const w = where(at), Part = PARTS[w.part];
  const word = (s: string, top: number, size: number, c: string) => <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", fontFamily: font, fontWeight: 900, fontSize: size, color: c, WebkitTextStroke: `${size / 7}px #0B0E1A`, paintOrder: "stroke fill", transform: "rotate(-3deg)" }}>{s}</div>;
  return (
    <AbsoluteFill style={{ background: "#090B1C" }}>
      <Freeze frame={Math.round(at * 30)}><div style={{ width: 1920, height: 1080, transform: "scale(0.6667)", transformOrigin: "0 0" }}>
        <LongCtx.Provider value={{ on: true, pass: "world", t: w.t, quiet: true, subs: 0 }}><AbsoluteFill style={{ visibility: "hidden" }}><Part /></AbsoluteFill></LongCtx.Provider>
      </div></Freeze>
      {word("SHE HAS NO IDEA", 24, 118, "#FFFFFF")}
      <div style={{ position: "absolute", right: 40, bottom: 40, padding: "10px 26px", borderRadius: 18, background: "#22C55E", border: "8px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 84, color: "#FFFFFF", transform: "rotate(4deg)" }}>$300,000</div>
    </AbsoluteFill>
  );
};

// Thumbnail v2 (2026-12-26, user: "give me a better thumbnail"): 2 big faces instead of a crowd. Zoe swoons over GHOST
// on her phone; you stand behind her with the mask in your hand, smirking. The secret reads at feed size in one look.
export const Thumb2: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 70% 40%, #FF7BB0 0%, #8C2F6B 45%, #1A0F2E 100%)", overflow: "hidden" }}>
    <svg viewBox="0 0 1280 720" style={{ position: "absolute", inset: 0 }}>
      {[...Array(14)].map((_, i) => <path key={i} d={`M 900 330 L ${900 + 1400 * Math.cos(i / 14 * 6.283)} ${330 + 1400 * Math.sin(i / 14 * 6.283)} L ${900 + 1400 * Math.cos((i + 0.45) / 14 * 6.283)} ${330 + 1400 * Math.sin((i + 0.45) / 14 * 6.283)} Z`} fill="#FFFFFF" opacity={0.07} />)}
      <Person x={330} y={1180} look={ME} mood="smug" t={1} s={1.75} p={pose("holdUp", { turn: 0.3 })} hold={<MaskHeld />} shadow={false} />
      <Person x={900} y={1230} look={ZOE} mood="love" t={1} s={1.9} p={pose("holdBoth", { turn: -0.3 })} flip shadow={false} />
    </svg>
    <div style={{ position: "absolute", left: 30, top: 28, fontFamily: font, fontWeight: 900, fontSize: 104, lineHeight: 0.95, color: "#FFFFFF", WebkitTextStroke: "14px #0B0E1A", paintOrder: "stroke", transform: "rotate(-3deg)" }}>SHE HAS<br /><span style={{ color: "#FFE14A" }}>NO IDEA</span></div>
    <div style={{ position: "absolute", left: 700, top: 455, width: 210, height: 300, borderRadius: 30, background: "#14172A", border: "8px solid #0B0E1A", transform: "rotate(-10deg)", boxShadow: "0 0 50px #FFFFFF88", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 10, borderRadius: 20, background: "linear-gradient(#2B3160, #151936)" }} />
      <svg viewBox="-150 -150 300 300" style={{ position: "absolute", left: 35, top: 22, width: 140, height: 140 }}><Mask /></svg>
      <div style={{ position: "absolute", top: 165, left: 0, right: 0, textAlign: "center", fontFamily: font, fontWeight: 900, fontSize: 40, color: "#FFFFFF" }}>GHOST ✓</div>
      <div style={{ position: "absolute", top: 212, left: 0, right: 0, textAlign: "center", fontSize: 44 }}>❤️❤️</div>
    </div>
    <div style={{ position: "absolute", right: 34, top: 40, padding: "8px 22px", borderRadius: 16, background: "#E0353F", border: "7px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 52, color: "#FFFFFF", transform: "rotate(5deg)" }}>4M SUBS</div>
  </AbsoluteFill>
);
