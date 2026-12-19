// "$100 to $10,000 by Prom: The Full Story", the long 16:9 YouTube cut (user, 2026-12-16: "an actual good long video, and
// not just a compilation"). Every part's Short plays in Wide mode (its 1080x1920 tree scaled 0.5625, so its 3413-px world
// band fills the 1920x1080 frame), trimmed by tts/long.py: no recaps, no vote calls, no part tags. A cold open from the
// finale, then chapter cards with a new narrator bridge, and one continuous music bed (hundredfull/mix.wav).
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import edit from "../../public/hundredfull/edit.json";
import { pop, useT } from "../ll/kit";
import { font, rnd, Captions } from "../v2/kit";
import { Wide } from "../v2/vertical";
import { Short as P1 } from "../h1/Short";
import { Short as P2 } from "../h2/Short";
import { Short as P3 } from "../h3/Short";
import { Short as P4 } from "../h4/Short";
import { Short as P5 } from "../h5/Short";
import { Short as P6 } from "../h6/Short";
import { Short as P7 } from "../h7/Short";
import { Short as P8 } from "../h8/Short";
import { Short as P9 } from "../h9/Short";
import { Short as P10 } from "../h10/Short";
import { Short as P11 } from "../h11/Short";
import { Short as P12 } from "../h12/Short";

const PARTS: Record<number, React.FC> = { 1: P1, 2: P2, 3: P3, 4: P4, 5: P5, 6: P6, 7: P7, 8: P8, 9: P9, 10: P10, 11: P11, 12: P12 };
const FPS = 30;
export const DURATION = edit.frames / FPS;
type Card = (typeof edit.cards)[number];
// the vertical 1080x1920 box, scaled so its height is the frame's: overlays sit in the middle column
const Column: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ position: "absolute", left: 960 - 540 * 0.5625, top: 0, width: 1080, height: 1920, transform: "scale(0.5625)", transformOrigin: "0 0" }}>{children}</div>
);
const usd = (v: number) => "$" + Math.round(v).toLocaleString("en-US");

const ChapterCard: React.FC<{ c: Card; t: number }> = ({ c, t }) => {
  const l = t - c.at / FPS, len = c.len / FPS, end = c.n === 13;
  const k = Math.min(1, Math.max(0, (l - 0.5) / 1.1)), v = c.prev + (c.money - c.prev) * (1 - Math.pow(1 - k, 3));
  const out = Math.max(0, Math.min(1, (len - l) / 0.2)); // a quick fade into the next clip
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, #232C63 0%, #0D1030 55%, #06071A 100%)", opacity: out }}>
      <AbsoluteFill style={{ background: "repeating-conic-gradient(from 0deg at 50% 45%, rgba(255,225,74,0.07) 0deg 8deg, transparent 8deg 20deg)", transform: `rotate(${l * 6}deg) scale(${1.6 + 0.04 * l})` }} />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {Array.from({ length: 22 }, (_, i) => {
          const x = (rnd(i) * 1920 + l * (20 + rnd(i + 3) * 30)) % 1920, y = (rnd(i + 11) * 1080 - l * (30 + rnd(i + 7) * 40) + 2160) % 1080;
          return <circle key={i} cx={x} cy={y} r={8 + rnd(i + 5) * 14} fill="none" stroke="#FFD86B" strokeWidth={4} opacity={0.18 + 0.2 * rnd(i + 9)} />;
        })}
      </svg>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${1 + 0.03 * l})`, display: "flex", flexDirection: "column", alignItems: "center", paddingTop: c.n === 1 ? 110 : 150, fontFamily: font, fontWeight: 900 }}>
        {c.n === 1 && <div style={{ fontSize: 64, color: "#FFFFFF", opacity: Math.min(1, pop(t, c.at / FPS)), marginBottom: 26, letterSpacing: 1 }}>$100 TO $10,000 BY PROM</div>}
        <div style={{ transform: `scale(${pop(t, c.at / FPS + 0.08)}) rotate(-3deg)`, padding: "8px 30px", borderRadius: 18, background: end ? "#FF6B9A" : "#FFE14A", border: "6px solid #0B0E1A", fontSize: 50, color: "#0B0E1A" }}>{end ? "THE END" : `CHAPTER ${c.n}`}</div>
        <div style={{ marginTop: 26, fontSize: 150, color: "#FFFFFF", transform: `scale(${pop(t, c.at / FPS + 0.2)})`, WebkitTextStroke: "16px #0B0E1A", paintOrder: "stroke fill", textShadow: "0 10px 0 #0B0E1A" }}>{c.title}</div>
        <div style={{ marginTop: 30, display: "flex", alignItems: "center", gap: 28, transform: `scale(${pop(t, c.at / FPS + 0.35)})` }}>
          <span style={{ fontSize: 84, color: "#7CFF9B", fontVariantNumeric: "tabular-nums", WebkitTextStroke: "12px #0B0E1A", paintOrder: "stroke fill" }}>{usd(v)}</span>
          <div style={{ width: 620, height: 40, borderRadius: 20, background: "#0B0E1A", border: "5px solid #FFFFFF", overflow: "hidden" }}>
            <div style={{ width: `${Math.min(100, v / 100)}%`, height: "100%", background: "linear-gradient(90deg, #3FD46E, #7CFF9B)" }} />
          </div>
          <span style={{ fontSize: 54, color: "#FFFFFF" }}>$10,000</span>
        </div>
        {end && <div style={{ marginTop: 40, padding: "16px 48px", borderRadius: 22, background: "#E8333A", color: "#FFFFFF", fontSize: 64, transform: `scale(${pop(t, c.at / FPS + 0.6) * (1 + 0.04 * Math.sin(l * 6))})` }}>SUBSCRIBE</div>}
      </div>
      <Column><div style={{ position: "absolute", inset: 0, transform: "scale(1.35)", transformOrigin: "540px 1600px" }}>
        <Captions t={t} lines={[c.line]} colors={{ NARRATOR: "#FFFFFF" }} y={1560} />
      </div></Column>
    </AbsoluteFill>
  );
};

export const Long: React.FC = () => {
  const { t } = useT();
  const card = edit.cards.find((c: Card) => t * FPS >= c.at && t * FPS < c.at + c.len);
  return (
    <AbsoluteFill style={{ background: "#090B1C" }}>
      <Wide.Provider value={true}>
      {/* corner tags (REC, LIVE, clocks) sit at the phone's right edge: in 16:9 move them to the frame's right edge */}
      <style>{"[data-r]{right:-1130px !important}"}</style>
        {edit.clips.map((c, i) => {
          const P = PARTS[c.part];
          return (
            <Sequence key={i} from={c.at} durationInFrames={c.len}>
              <Sequence from={-c.src}><Column><P /></Column></Sequence>
            </Sequence>
          );
        })}
      </Wide.Provider>
      {card && <ChapterCard c={card} t={t} />}
      <Audio src={staticFile("hundredfull/mix.wav")} />
    </AbsoluteFill>
  );
};
