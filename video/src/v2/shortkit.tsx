// Small screen-space pieces shared by the standalone Shorts (1080x1920).
import React from "react";
import { pop, ease } from "../ll/kit";
import { font } from "./kit";
import { LongCtx, OV, Wide } from "./vertical";

// "+$100" that pops at `at` and floats up from (x, y)
export const PlusMoney: React.FC<{ t: number; at: number; text: string; x?: number; y?: number; c?: string }> = ({ t, at, text, x = 540, y = 900, c = "#6BFFA6" }) => {
  if (t < at || t > at + 1.6) return null;
  const k = pop(t, at), up = ease(t, at, at + 1.6);
  return <div style={{ position: "absolute", left: x - 300, width: 600, top: y - up * 220, textAlign: "center", fontFamily: font, fontWeight: 900, fontSize: 120, color: c, WebkitTextStroke: "16px #0B0E1A", paintOrder: "stroke fill", transform: `scale(${Math.min(1.2, k)})`, opacity: 1 - ease(t, at + 1.1, at + 1.6) }}>{text}</div>;
};
// the top strip: a label and a big running number
export const TopCounter: React.FC<{ t: number; label: string; value: number; moving: boolean; c?: string; cents?: boolean; unit?: string }> = ({ label, value: v0, moving, c = "#6BFFA6", cents, unit = "$" }) => { const lc = React.useContext(LongCtx), wide = React.useContext(Wide), value = v0 + (lc.on && label.includes("SUBSCRIBERS") ? lc.subs ?? 0 : 0); return (
  // in the long 16:9 cut: top-right corner of the screen, smaller (OV maps screen to the overlay box)
  <div style={lc.on ? { position: "absolute", top: (24 - OV.oy) / OV.s, right: 1080 - (1896 - OV.ox) / OV.s, textAlign: "right", transform: "scale(0.8)", transformOrigin: "right top", fontFamily: font, fontWeight: 900 }
    : { position: "absolute", top: 70, left: 0, right: 0, textAlign: "center", fontFamily: font, fontWeight: 900, ...(wide ? { top: 50, left: -1110, right: "auto", textAlign: "left", transform: "scale(0.85)", transformOrigin: "0 0" } : {}) }}>
    <div style={{ fontSize: 34, letterSpacing: 5, color: "#FFFFFF", WebkitTextStroke: "8px #0B0E1A", paintOrder: "stroke fill" }}>{label}</div>
    <div style={{ display: "inline-block", marginTop: 10, padding: "8px 40px", borderRadius: 30, background: "rgba(11,14,26,0.9)", border: `6px solid ${moving ? "#FFE14A" : c}`, fontSize: 110, color: moving ? "#FFE14A" : c, fontVariantNumeric: "tabular-nums", transform: `scale(${moving ? 1.08 : 1})` }}>{unit}{cents ? value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : Math.round(value).toLocaleString("en-US")}</div>
  </div>
); };
// a full-screen card (fact, bank app, question): fills the whole 9:16 screen, no bands
export const BandCard: React.FC<{ t: number; at: number; children: React.ReactNode; bg?: string }> = ({ t, at, children, bg = "#FFF8E2" }) => {
  const k = pop(t, at);
  const wide = React.useContext(Wide);
  return <div style={{ position: "absolute", left: wide ? -1170 : 0, right: wide ? -1170 : 0, top: 0, height: 1920, padding: "0 60px", background: bg, transform: `scale(${1.15 - 0.15 * Math.min(1, k)})`, opacity: Math.min(1, k * 2), fontFamily: font, fontWeight: 900, textAlign: "center", display: "flex", flexDirection: "column", justifyContent: "center", gap: 24 }}><div style={{ zoom: 1.35, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>{children}</div></div>;
};
export const BigWord: React.FC<{ t: number; at: number; text: string; c?: string; top?: number; size?: number; ltop?: number }> = ({ t, at, text, c = "#FFFFFF", top: top0 = 760, size = 200, ltop }) => {
  const lc = React.useContext(LongCtx), top = lc.on && ltop ? ltop : top0; // ltop: where it sits in the 16:9 long cut
  if (t < at || lc.quiet || (lc.on && top >= 1290)) return null; // a long-cut chapter card or bridge line says it already; from 1290 down it would sit on the 16:9 captions
  const k = pop(t, at);
  return <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", fontFamily: font, fontWeight: 900, fontSize: size, color: c, WebkitTextStroke: `${size * 0.12}px #0B0E1A`, paintOrder: "stroke fill", transform: `scale(${2.2 - 1.2 * Math.min(1, k)}) rotate(-3deg)`, opacity: Math.min(1, k * 1.5) }}>{text}</div>;
};
// the A/B comment vote: two cards that pop in at `at` (a big letter, a 1-3 word answer, an optional small line)
export const Vote: React.FC<{ t: number; at: number; a: [string, string?]; b: [string, string?]; top?: number; ca?: string; cb?: string }> = ({ t, at, a, b, top = 360, ca = "#6BFFA6", cb = "#FF6B6B" }) => React.useContext(LongCtx).on || t < at ? null : (
  <div style={{ position: "absolute", left: 50, right: 50, top, display: "flex", gap: 30, fontFamily: font, fontWeight: 900, transform: `scale(${Math.min(1, pop(t, at))})` }}>
    {([["A", a, ca], ["B", b, cb]] as const).map(([k, [l, sub], c]) => <div key={k} style={{ flex: 1, padding: "18px 10px 22px", borderRadius: 30, background: "rgba(11,14,26,0.92)", border: `6px solid ${c}`, textAlign: "center" }}>
      <div style={{ fontSize: 70, color: c }}>{k}</div><div style={{ fontSize: 56, color: "#FFFFFF", lineHeight: 1.0 }}>{l}</div>{sub && <div style={{ fontSize: 32, color: "#C9CFE0", marginTop: 8 }}>{sub}</div>}</div>)}
  </div>
);
// a small "+ Follow" pill near the bottom-right: the follow nudge, there without stealing the picture
export const Follow: React.FC<{ t: number; at: number; text?: string; top?: number }> = ({ t, at, text = "+ Follow for more", top = 610 }) => React.useContext(LongCtx).on || t < at ? null : (
  <div style={{ position: "absolute", right: 40, top, padding: "12px 26px", borderRadius: 40, background: "#3B7BE0", border: "5px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 40, color: "#FFFFFF", transform: `scale(${Math.min(1, pop(t, at))})` }}>{text}</div>
);
// the frame-1 text hook: two lines in a box, gone by `until`
export const HookCard: React.FC<{ t: number; l1: string; l2: string; until?: number; c?: string; top?: number }> = ({ t, l1, l2, until = 3, c = "#6BFFA6", top = 300 }) => React.useContext(LongCtx).on || t > until ? null : (
  <div style={{ position: "absolute", top, left: 50, right: 50, padding: "24px 10px 28px", borderRadius: 36, background: "rgba(11,14,26,0.92)", border: "6px solid #FFE14A", textAlign: "center", fontFamily: font, fontWeight: 900, lineHeight: 1.0, opacity: t > until - 0.3 ? (until - t) / 0.3 : 1 }}>
    <div style={{ fontSize: 84, color: "#FFFFFF" }}>{l1}</div>
    <div style={{ fontSize: 92, color: c, marginTop: 8 }}>{l2}</div>
  </div>
);
// a big phone held up to the viewer (screen space): a header and whatever screen content; slides up at `at`
export const PhoneCard: React.FC<{ t: number; at: number; until?: number; title: string; children: React.ReactNode; top?: number; glow?: string; h?: number }> = ({ t, at, until = 1e9, title, children, top = 470, glow = "#7FB8FF", h = 900 }) => {
  if (t < at || t > until) return null;
  const k = Math.min(1, ease(t, at, at + 0.35));
  return (
    <div style={{ position: "absolute", left: 190, width: 700, top: top + (1 - k) * 500, height: h, borderRadius: 70, background: "#14172A", border: "10px solid #0B0E1A", boxShadow: `0 0 80px ${glow}66, 0 20px 0 rgba(0,0,0,0.3)`, padding: 28, fontFamily: font, opacity: k }}>
      <div style={{ height: "100%", borderRadius: 46, background: "#F4F6FB", overflow: "hidden", display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "26px 30px 18px", background: "#FFFFFF", borderBottom: "3px solid #DDE2EE", fontWeight: 900, fontSize: 44, color: "#0B0E1A", textAlign: "center" }}>{title}</div>
        <div style={{ flex: 1, padding: 26, display: "flex", flexDirection: "column", gap: 18 }}>{children}</div>
      </div>
    </div>
  );
};
// one chat bubble for PhoneCard: me = right/blue, them = left/grey
export const Bubble: React.FC<{ t: number; at: number; me?: boolean; children: React.ReactNode }> = ({ t, at, me, children }) => t < at ? null : (
  <div style={{ alignSelf: me ? "flex-end" : "flex-start", maxWidth: "82%", padding: "18px 26px", borderRadius: 34, background: me ? "#2F7BF6" : "#E2E6F0", color: me ? "#FFFFFF" : "#0B0E1A", fontWeight: 800, fontSize: 42, lineHeight: 1.15, transform: `scale(${Math.min(1, pop(t, at))})`, transformOrigin: me ? "100% 50%" : "0% 50%" }}>{children}</div>
);
// a screen-space label (the world-space Tag doesn't render outside VFrame): same props as Tag, y = screen top
export const Label: React.FC<{ t: number; at: number; until?: number; x?: number; y: number; text: string; bg?: string }> = ({ t, at, until = 1e9, y, text, bg = "#FFE14A" }) => t < at || t > until ? null : (
  <div style={{ position: "absolute", top: y, left: 0, right: 0, textAlign: "center", transform: `scale(${Math.min(1, pop(t, at))}) rotate(-2deg)` }}>
    <span style={{ display: "inline-block", padding: "12px 30px", borderRadius: 18, background: bg, border: "5px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 52, color: "#0B0E1A" }}>{text}</span>
  </div>
);
