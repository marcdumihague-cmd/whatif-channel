// lockedin standalone, split screen #3 (race and prom broke out in this layout): "Someone just sent me $5,000!"
// It was you (your whole savings, note: "for the pencil"). Top: Mia asks the school who sent it; below: you, $3 and
// noodles. Mason takes the credit; the note gives him away; she knows it's you (you lent her a pencil). Share test:
// the last label asks who has YOUR pencil.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/pencil/timeline.json";
import lips from "../../public/pencil/lips.json";
import { keys, Person, pose, Mood, Look, font } from "../v2/kit";
import { lines, at, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { BigWord, Label } from "../v2/shortkit";
import { Hallway, Cafeteria, Kitchen } from "../tw/sets";

const TL = timeline as Timeline;
const { S, F, say } = lines(TL, lips);
export const DURATION = TL.duration;

const base = { pants: "#2B2F45", shoes: "#F2F4F8", iris: "#6B4A2E" };
const ME: Look = { ...base, skin: "#EFC2A0", hair: "#3A2418", hairStyle: "messy", top: "#4FA35A", outfit: "tee" };
const MIA: Look = { ...base, skin: "#F3CDB0", hair: "#7A3B1E", hairStyle: "long", top: "#9A76CC", outfit: "jacket", under: "#FFFFFF", lashes: true, iris: "#3E7A9A", pants: "#34405E" };
const MASON: Look = { ...base, skin: "#F1C9A8", hair: "#E9C15A", hairStyle: "slick", top: "#FFFFFF", outfit: "jacket", under: "#1F2433", pants: "#C9B48A", shoes: "#6B4A2E" };
const KID: Look = { ...base, skin: "#8D5A3B", hair: "#17131A", hairStyle: "curly", top: "#E2533F", outfit: "hoodie", pants: "#3A4A6B" };

const miaK = () => [[0, 0], [0.3, 0], [0.7, 5000]] as [number, number][];
const meK = () => [[0, 5003], [S(1) + 0.2, 5003], [S(1) + 0.8, 3]] as [number, number][];

const Pencil: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s}) rotate(-35)`}>
    <rect x={-8} y={-70} width={16} height={110} fill="#FFC23A" stroke="#0B0E1A" strokeWidth={4} />
    <rect x={-8} y={-86} width={16} height={18} rx={4} fill="#FF8FB1" stroke="#0B0E1A" strokeWidth={4} />
    <path d="M-8 40 L0 62 L8 40 Z" fill="#F2D2A9" stroke="#0B0E1A" strokeWidth={4} strokeLinejoin="round" />
  </g>
);
const Bowl: React.FC<{ t: number }> = ({ t }) => (
  <g>
    {[0, 1, 2].map((i) => <path key={i} d={`M${-30 + i * 30} -40 q 10 ${-20 - Math.sin(t * 3 + i) * 8} 0 -50`} stroke="#FFFFFF" strokeWidth={5} fill="none" opacity={0.5} />)}
    <path d="M-70 -30 Q0 -55 70 -30 L55 20 Q0 40 -55 20 Z" fill="#F4F6FB" stroke="#0B0E1A" strokeWidth={5} />
    <path d="M-55 -30 q 20 -14 40 0 q 20 -14 40 0 q 15 -10 30 0" stroke="#F2C94C" strokeWidth={7} fill="none" />
  </g>
);
// the transfer, with the note that gives it away
const Transfer: React.FC<{ t: number; at: number; until?: number; top: number }> = ({ t, at, until = 1e9, top }) => {
  if (t < at || t > until) return null;
  const k = Math.min(1, (t - at) / 0.3);
  return (
    <div style={{ position: "absolute", left: 160, right: 160, top: top + (1 - k) * 60, opacity: k, borderRadius: 34, background: "#FFFFFF", border: "8px solid #0B0E1A", padding: "20px 30px", fontFamily: font, boxShadow: "0 14px 0 rgba(0,0,0,0.3)" }}>
      <div style={{ fontWeight: 900, fontSize: 40, color: "#5A6178" }}>YOU RECEIVED</div>
      <div style={{ fontWeight: 900, fontSize: 96, color: "#1FAF5A", lineHeight: 1 }}>$5,000.00</div>
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 10, fontWeight: 900, fontSize: 46, color: "#0B0E1A" }}>
        <span style={{ color: "#5A6178" }}>Note:</span> "for the pencil"
        <svg width={60} height={70} viewBox="-40 -60 80 120"><Pencil s={0.8} /></svg>
      </div>
    </div>
  );
};

const Half: React.FC<{ top: boolean; shift?: number; children: React.ReactNode }> = ({ top, shift = 480, children }) => (
  <div style={{ position: "absolute", left: 0, top: top ? 0 : 960, width: 1080, height: 960, overflow: "hidden" }}>
    <div style={{ position: "absolute", left: 0, top: -shift, width: 1080, height: 1920 }}>{children}</div>
  </div>
);
const Duo: React.FC<{ t: number; split: boolean }> = ({ t, split }) => {
  const box = (name: string, v: number, mv: boolean, c: string, pos: React.CSSProperties) => (
    <div style={{ position: "absolute", ...pos, width: split ? 300 : 400, padding: "8px 0 12px", borderRadius: 24, background: "rgba(11,14,26,0.9)", border: `6px solid ${mv ? "#FFE14A" : c}`, textAlign: "center", fontFamily: font }}>
      <div style={{ fontWeight: 900, fontSize: 32, color: c }}>{name}</div>
      <div style={{ fontWeight: 900, fontSize: split ? 62 : 76, color: "#FFFFFF" }}>${Math.round(v).toLocaleString("en-US")}</div>
    </div>
  );
  const mi = keys(t, miaK()), me = keys(t, meK());
  return <>
    {box("MIA", mi, Math.abs(keys(t + 0.05, miaK()) - mi) > 1, "#FFB3D1", split ? { top: 130, left: 24 } : { top: 150, left: 120 })}
    {box("ME", me, Math.abs(keys(t + 0.05, meK()) - me) > 1, "#8FB8FF", split ? { top: 990, left: 24 } : { top: 150, left: 560 })}
  </>;
};
const Day: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: "absolute", top: 24, left: 0, right: 0, textAlign: "center" }}>
    <span style={{ display: "inline-block", padding: "10px 34px", borderRadius: 40, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 52, color: "#0B0E1A" }}>{text}</span>
  </div>
);

// 0-1: the hallway. Mia screams at her phone; cut to you down the hall, smiling at yours.
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(900, 640, 1.85), C(900, 630, 1.95)], [S(1) - 0.1, C(1330, 520, 2.1), C(1330, 510, 2.3)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)">
        <Hallway t={t}>
          <Person x={900} y={985} look={MIA} mood={t < 0.6 ? "shocked" : "laugh"} t={t} p={pose(t < 0.6 ? "phone" : "cheer", { turn: 0.3 })} lookX={0.5} {...say(t, "MIA")} seed={4} />
          <Person x={1330} y={985} look={ME} mood={t < S(1) ? "nervous" : "love"} t={t} p={pose("phone", { turn: -0.5 })} flip lookX={0.7} {...say(t, "YOU")} seed={1} />
        </Hallway>
      </VFrame>
      <Transfer t={t} at={0.15} until={S(1) - 0.1} top={1180} />
      <Label t={t} at={F(0, 0.5)} until={S(1) - 0.1} y={1070} text="MIA: MY CRUSH" bg="#FFB3D1" />
      <Label t={t} at={F(1, 0.3)} y={400} text="IT WAS ME" bg="#8FB8FF" />
      <Label t={t} at={F(1, 0.6)} y={1330} text="MY WHOLE SAVINGS" bg="#FFE14A" />
    </AbsoluteFill>
  );
};

// 2-6: split screen. Mia asks the school who sent it (top); you and your noodles (below). Mason takes the credit.
const Split: React.FC<ShotProps> = ({ t, t1 }) => {
  const masonIn = t >= S(4);
  const topCam = cuts(t, [[0, C(1010, 680, 1.4), C(1030, 670, 1.5)], [S(4) - 0.1, C(1000, 660, 1.5), C(1000, 650, 1.65)]], t1);
  const meCam = cuts(t, [[0, C(1010, 540, 1.42), C(1010, 540, 1.48)], [S(6) - 0.1, C(1010, 540, 1.42), C(1010, 540, 1.55)]], t1);
  return (
    <AbsoluteFill>
      <Half top>
        <VFrame t={t} cam={topCam} filter="saturate(1.05)">
          <Cafeteria t={t}>
            {!masonIn && <Person x={1180} y={985} look={KID} mood={t < F(2, 0.6) ? "neutral" : "shocked"} t={t} p={pose(t < F(2, 0.6) ? "stand" : "shrug", { turn: -0.5 })} flip lookX={0.7} seed={7} />}
            {masonIn && <Person x={keys(t, [[S(4), 1500], [S(4) + 0.6, 1170]])} y={985} look={MASON} mood="smug" t={t} p={pose(t < S(5) ? "wave" : "hips", { turn: -0.5 })} flip lookX={0.7} {...say(t, "MASON")} seed={3} />}
            <Person x={880} y={985} look={MIA} mood={at<Mood>(t, [[0, "happy"], [S(4), "shocked"], [S(5), "love"]])} t={t} p={pose(masonIn ? "hips" : "phone", { turn: 0.5 })} lookX={0.7} {...say(t, "MIA")} seed={4} />
          </Cafeteria>
        </VFrame>
      </Half>
      <Half top={false} shift={700}>
        <VFrame t={t} cam={meCam} filter="saturate(0.85)">
          <Kitchen t={t} night>
            <Person x={900} y={985} look={ME} mood={at<Mood>(t, [[0, "sad"], [S(3), "sleepy"], [S(5), "shocked"], [S(6), "angry"]])} t={t} p={pose(t >= S(5) ? "phone" : "hold", { turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} hold={t < S(5) ? <g transform="translate(10 0)"><Bowl t={t} /></g> : undefined} seed={1} />
          </Kitchen>
        </VFrame>
      </Half>
      <div style={{ position: "absolute", top: 954, left: 0, right: 0, height: 12, background: "#0B0E1A" }} />
      <Day text={t < S(4) ? "DAY 1" : "DAY 3"} />
      {!masonIn && <Label t={t} at={F(2, 0.3)} y={620} text="WHO SENT IT?" bg="#FFFFFF" />}
      {masonIn && <Label t={t} at={F(4, 0.4)} y={620} text="MASON: 'IT WAS ME'" bg="#FF8A8A" />}
      <Label t={t} at={F(3, 0.2)} until={S(5) - 0.1} y={1720} text="$3 LEFT. NOODLES." bg="#FFE14A" />
    </AbsoluteFill>
  );
};

// 7-10: the cafeteria. The note says pencil; Mason has no idea; she holds up your pencil.
const Note: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1010, 600, 1.5), C(1010, 590, 1.6)], [S(8) - 0.1, C(760, 520, 2.3), C(760, 510, 2.45)], [S(9) - 0.1, C(1130, 560, 1.9), C(1130, 550, 2.05)], [S(10) - 0.1, C(1290, 520, 2.3), C(1290, 510, 2.5)]], t1);
  const pencil = t >= S(9);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)">
        <Cafeteria t={t}>
          <Person x={760} y={985} look={MASON} mood={at<Mood>(t, [[0, "smug"], [S(7) + 0.6, "nervous"], [S(8), "worried"]])} t={t} p={pose(t >= S(8) ? "shrug" : "hips", { turn: 0.5 })} lookX={0.7} {...say(t, "MASON")} seed={3} />
          <Person x={1030} y={985} look={MIA} mood={at<Mood>(t, [[0, "deadpan"], [S(9), "love"]])} t={t} p={pose(pencil ? "wave" : "phone", { turn: pencil ? 0.5 : -0.3 })} flip={pencil} lookX={0.7} {...say(t, "MIA")} hold={pencil ? <Pencil s={1.1} /> : undefined} seed={4} />
          <Person x={1290} y={985} look={ME} mood={at<Mood>(t, [[0, "nervous"], [S(9), "shocked"], [S(10), "love"]])} t={t} p={pose("hips", { turn: -0.5 })} flip lookX={0.7} {...say(t, "YOU")} seed={1} />
        </Cafeteria>
      </VFrame>
      <Label t={t} at={F(9, 0.3)} until={S(10) - 0.1} y={1330} text="HIS PENCIL" bg="#FFE14A" />
      <Transfer t={t} at={F(7, 0.35)} until={S(8) - 0.1} top={1180} />
      {t >= S(10) && <BigWord t={t} at={F(10, 0.3)} text="KEEP IT" c="#FFE14A" top={400} size={120} />}
      {t >= F(10, 0.3) && <Label t={t} at={F(10, 0.3)} y={1330} text="WHO HAS YOUR PENCIL?" bg="#FFB3D1" />}
    </AbsoluteFill>
  );
};

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, split: Split, note: Note };
export const Short: React.FC = () => (
  <VShell titles={{ note: "DAY 5" }} timeline={TL} name="pencil" shots={shots} colors={{ YOU: "#8FB8FF", MASON: "#FFE14A", MIA: "#FFB3D1" }} bg="#1A1040"
    hud={(t, scene) => <><Duo t={t} split={scene === "split"} />
      <div style={{ position: "absolute", top: 100, left: 0, right: 0, textAlign: "center", fontFamily: font, fontWeight: 700, fontSize: 28, color: "#FFFFFF", opacity: 0.55 }}>@lockedin.animatedstories</div></>} />
);
