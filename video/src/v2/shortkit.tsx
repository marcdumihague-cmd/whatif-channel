// Small screen-space pieces shared by the standalone Shorts (1080x1920).
import React from "react";
import { pop, ease } from "../ll/kit";
import { font } from "./kit";

// "+$100" that pops at `at` and floats up from (x, y)
export const PlusMoney: React.FC<{ t: number; at: number; text: string; x?: number; y?: number; c?: string }> = ({ t, at, text, x = 540, y = 900, c = "#6BFFA6" }) => {
  if (t < at || t > at + 1.6) return null;
  const k = pop(t, at), up = ease(t, at, at + 1.6);
  return <div style={{ position: "absolute", left: x - 300, width: 600, top: y - up * 220, textAlign: "center", fontFamily: font, fontWeight: 900, fontSize: 120, color: c, WebkitTextStroke: "16px #0B0E1A", paintOrder: "stroke fill", transform: `scale(${Math.min(1.2, k)})`, opacity: 1 - ease(t, at + 1.1, at + 1.6) }}>{text}</div>;
};
// the top strip: a label and a big running number
export const TopCounter: React.FC<{ t: number; label: string; value: number; moving: boolean; c?: string; cents?: boolean }> = ({ label, value, moving, c = "#6BFFA6", cents }) => (
  <div style={{ position: "absolute", top: 70, left: 0, right: 0, textAlign: "center", fontFamily: font, fontWeight: 900 }}>
    <div style={{ fontSize: 34, letterSpacing: 5, color: "#FFFFFF", WebkitTextStroke: "8px #0B0E1A", paintOrder: "stroke fill" }}>{label}</div>
    <div style={{ display: "inline-block", marginTop: 10, padding: "8px 40px", borderRadius: 30, background: "rgba(11,14,26,0.9)", border: `6px solid ${moving ? "#FFE14A" : c}`, fontSize: 110, color: moving ? "#FFE14A" : c, fontVariantNumeric: "tabular-nums", transform: `scale(${moving ? 1.08 : 1})` }}>${cents ? value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : Math.round(value).toLocaleString("en-US")}</div>
  </div>
);
// a full-screen card (fact, bank app, question): fills the whole 9:16 screen, no bands
export const BandCard: React.FC<{ t: number; at: number; children: React.ReactNode; bg?: string }> = ({ t, at, children, bg = "#FFF8E2" }) => {
  const k = pop(t, at);
  return <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 1920, padding: "0 60px", background: bg, transform: `scale(${1.15 - 0.15 * Math.min(1, k)})`, opacity: Math.min(1, k * 2), fontFamily: font, fontWeight: 900, textAlign: "center", display: "flex", flexDirection: "column", justifyContent: "center", gap: 24 }}><div style={{ zoom: 1.35, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>{children}</div></div>;
};
export const BigWord: React.FC<{ t: number; at: number; text: string; c?: string; top?: number; size?: number }> = ({ t, at, text, c = "#FFFFFF", top = 760, size = 200 }) => {
  if (t < at) return null;
  const k = pop(t, at);
  return <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", fontFamily: font, fontWeight: 900, fontSize: size, color: c, WebkitTextStroke: `${size * 0.12}px #0B0E1A`, paintOrder: "stroke fill", transform: `scale(${2.2 - 1.2 * Math.min(1, k)}) rotate(-3deg)`, opacity: Math.min(1, k * 1.5) }}>{text}</div>;
};
