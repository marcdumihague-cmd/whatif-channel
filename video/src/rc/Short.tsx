// lockedin standalone, FORMAT BREAK (lesson 2026-12-13: 6 Reels in the same layout, the last 2 stalled):
// "My crush gave us $1,000 each. Most money by Friday gets the date." Split screen (Theo on top, you below), two small
// side-by-side counters instead of the big top counter, no hook box, no A/B boxes (the question lives in the caption).
// Frame 1: Mia hands out the cash; both counters jump to $1,000 in the first second.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/race/timeline.json";
import lips from "../../public/race/lips.json";
import { keys, Person, pose, Mood, Look, THEO, font } from "../v2/kit";
import { lines, at, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { PlusMoney, BigWord, Label } from "../v2/shortkit";
import { Hallway, Bedroom, Street, Cafeteria, LunchTable } from "../tw/sets";

const TL = timeline as Timeline;
const { S, F, say } = lines(TL, lips);
export const DURATION = TL.duration;

const base = { pants: "#2B2F45", shoes: "#F2F4F8", iris: "#6B4A2E" };
const ME: Look = { ...base, skin: "#EFC2A0", hair: "#C9772E", hairStyle: "messy", top: "#3F7FE0", outfit: "hoodie" };
const MIA: Look = { ...base, skin: "#8A5A3C", hair: "#1D1614", hairStyle: "long", top: "#FF7FA8", outfit: "jacket", under: "#FFFFFF", lashes: true, iris: "#5A3A22", pants: "#34405E" };
const FANS: Look[] = [
  { ...base, skin: "#F1C9A8", hair: "#7A3B1E", hairStyle: "bob", top: "#5FBF6A", outfit: "hoodie", lashes: true },
  { ...base, skin: "#C98B62", hair: "#2A1D17", hairStyle: "curly", top: "#9A76CC", outfit: "tee" },
];

const theoK = () => [[0, 0], [0.3, 0], [0.7, 1000], [F(1, 0.3), 1000], [F(1, 0.8), 1000], [F(3, 0.3), 1000], [F(3, 0.8), 4800], [F(6, 0.3), 4800], [F(6, 0.8), 90]] as [number, number][];
const meK = () => [[0, 0], [0.3, 0], [0.7, 1000], [F(2, 0.4), 1000], [F(2, 0.8), 0], [F(5, 0.3), 0], [F(5, 0.9), 9000]] as [number, number][];

const Cash: React.FC = () => <g transform="rotate(-8)"><rect x={-38} y={-22} width={76} height={42} rx={4} fill="#5FBF6A" stroke="#2C6B34" strokeWidth={4} /><circle r={9} fill="#2C6B34" /></g>;
const Tickets: React.FC<{ n?: number }> = ({ n = 2 }) => <g>{Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${i * 14} ${-i * 10}) rotate(${-10 + i * 8})`}><rect x={-44} y={-24} width={88} height={48} rx={6} fill="#FFE14A" stroke="#0B0E1A" strokeWidth={4} /><line x1={14} y1={-20} x2={14} y2={20} stroke="#0B0E1A" strokeWidth={3} strokeDasharray="5 5" /><text x={-14} y={8} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={22} fill="#0B0E1A">VIP</text></g>)}</g>;

// one half of the split screen: the middle band of a full VFrame, so cams work as usual (aim y ~ 740 at the torso)
const Half: React.FC<{ top: boolean; children: React.ReactNode }> = ({ top, children }) => (
  <div style={{ position: "absolute", left: 0, top: top ? 0 : 960, width: 1080, height: 960, overflow: "hidden" }}>
    <div style={{ position: "absolute", left: 0, top: -480, width: 1080, height: 1920 }}>{children}</div>
  </div>
);
// the two counters, side by side, under the safe top strip
const Duo: React.FC<{ t: number; top: number }> = ({ t, top }) => {
  const box = (name: string, v: number, mv: boolean, c: string) => (
    <div style={{ width: 400, padding: "10px 0 14px", borderRadius: 26, background: "rgba(11,14,26,0.9)", border: `6px solid ${mv ? "#FFE14A" : c}`, textAlign: "center", fontFamily: font }}>
      <div style={{ fontWeight: 900, fontSize: 34, color: c }}>{name}</div>
      <div style={{ fontWeight: 900, fontSize: 76, color: "#FFFFFF" }}>${Math.round(v).toLocaleString("en-US")}</div>
    </div>
  );
  const th = keys(t, theoK()), me = keys(t, meK());
  return (
    <div style={{ position: "absolute", top, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 40 }}>
      {box("THEO", th, Math.abs(keys(t + 0.05, theoK()) - th) > 1, "#FFC27A")}
      {box("ME", me, Math.abs(keys(t + 0.05, meK()) - me) > 1, "#8FB8FF")}
    </div>
  );
};
const Day: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: "absolute", top: 24, left: 0, right: 0, textAlign: "center" }}>
    <span style={{ display: "inline-block", padding: "10px 34px", borderRadius: 40, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 52, color: "#0B0E1A" }}>{text}</span>
  </div>
);

// 0: the hallway. Mia hands you both the cash.
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1010, 520, 1.45), C(1010, 510, 1.6)]], t1);
  const paid = t >= 0.4;
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)">
        <Hallway t={t}>
          <Person x={780} y={985} look={THEO} mood={paid ? "laugh" : "shocked"} t={t} p={pose(paid ? "holdUp" : "stand", { turn: 0.5 })} lookX={0.7} hold={paid ? <Cash /> : undefined} seed={2} />
          <Person x={1240} y={985} look={ME} mood={paid ? "determined" : "shocked"} t={t} p={pose(paid ? "holdUp" : "stand", { turn: -0.5 })} flip lookX={0.7} hold={paid ? <Cash /> : undefined} seed={1} />
          <Person x={1010} y={980} look={MIA} mood="smug" t={t} p={pose(paid ? "hips" : "holdBoth", { turn: 0 })} lookX={0.4} {...say(t, "MIA")} seed={4} />
        </Hallway>
      </VFrame>
      <Label t={t} at={0.2} y={380} text="MOST $ BY FRIDAY = A DATE" bg="#FFE14A" />
      <PlusMoney t={t} at={0.4} text="$1,000 EACH" y={1180} c="#6BFFA6" />
      <Label t={t} at={F(0, 0.5)} y={1330} text="MIA: MY CRUSH" bg="#FFB3D1" />
    </AbsoluteFill>
  );
};

// 1-7: split screen. Theo on top (crypto at his desk), you below (tickets, then the resale crowd).
const Race: React.FC<ShotProps> = ({ t, t1 }) => {
  const theoCam = cuts(t, [[0, C(1010, 690, 1.4), C(1010, 680, 1.5)], [S(3) - 0.1, C(1010, 660, 1.6), C(1010, 650, 1.7)], [S(6) - 0.1, C(1010, 660, 1.6), C(1010, 650, 1.75)]], t1);
  const meCam = cuts(t, [[0, C(1010, 770, 1.5), C(1010, 760, 1.6)], [S(5) - 0.1, C(1100, 770, 1.4), C(1100, 760, 1.5)]], t1);
  const up = t >= F(3, 0.5) && t < F(6, 0.5), crashed = t >= F(6, 0.5), sold = t >= S(5);
  const theoMood = at<Mood>(t, [[0, "smug"], [F(3, 0.5), "laugh"], [F(6, 0.5), "shocked"], [S(7), "sad"]]);
  // Theo's chart: a small screen-space line, up then down
  const pts = [0, 0.2, 0.15, 0.5, 0.45, 0.9, crashed ? 0.05 : 0.95].slice(0, crashed ? 7 : up ? 6 : 3);
  return (
    <AbsoluteFill>
      <Half top>
        <VFrame t={t} cam={theoCam} filter="saturate(1.05)" tint="#5A6BFF" tintO={0.12}>
          <Bedroom t={t} clock={t < S(3) ? "8:02" : t < S(6) ? "9:14" : "7:40"} day={t < S(3) ? "MON" : t < S(5) ? "TUE" : "THU"}>
            <Person x={1010} y={985} look={THEO} mood={theoMood} t={t} p={pose(crashed ? (t >= S(7) ? "facepalm" : "slump") : up ? "cheer" : "phone", { turn: 0.5 })} lookX={0.7} {...say(t, "THEO")} seed={2} />
          </Bedroom>
        </VFrame>
        <svg style={{ position: "absolute", left: 640, top: 520 + 480 - 40, width: 400, height: 220 }} viewBox="0 0 400 220">
          <rect x={0} y={0} width={400} height={220} rx={22} fill="#0B0E1A" opacity={0.85} />
          <polyline points={pts.map((v, i) => `${30 + i * 56},${190 - v * 160}`).join(" ")} fill="none" stroke={crashed ? "#FF5C5C" : "#6BFFA6"} strokeWidth={10} strokeLinejoin="round" />
          <text x={200} y={44} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={34} fill="#FFFFFF">THEO COIN</text>
        </svg>
      </Half>
      <Half top={false}>
        <VFrame t={t} cam={meCam} filter="saturate(1.1)">
          <Street t={t} light={sold ? "green" : "red"}>
            {sold && <Person x={1250} y={975} look={FANS[0]} mood="happy" t={t} p={pose("holdUp", { turn: -0.5 })} flip lookX={0.7} hold={<Cash />} seed={7} />}
            {sold && <Person x={1400} y={975} look={FANS[1]} mood="laugh" t={t} p={pose("holdUp", { turn: -0.5 })} flip lookX={0.7} hold={<Cash />} seed={8} />}
            <Person x={sold ? 900 : 1010} y={985} look={ME} mood={at<Mood>(t, [[0, "determined"], [S(4), "smug"], [S(5), "laugh"]])} t={t} p={pose(sold ? "holdUp" : "phone", { turn: 0.5 })} lookX={0.7} hold={sold ? <Tickets n={2} /> : undefined} {...say(t, "YOU")} seed={1} />
          </Street>
        </VFrame>
      </Half>
      <div style={{ position: "absolute", top: 954, left: 0, right: 0, height: 12, background: "#0B0E1A" }} />
      <Day text={t < S(3) ? "MONDAY" : t < S(5) ? "TUESDAY" : t < S(6) ? "WEDNESDAY" : "THURSDAY"} />
      {t >= S(2) && t < S(3) && <Label t={t} at={F(2, 0.4)} y={1700} text="4 TICKETS: SOLD-OUT SHOW" bg="#FFE14A" />}
      <PlusMoney t={t} at={F(3, 0.5)} text="x2" y={620} c="#6BFFA6" />
      {sold && t < S(6) && <Label t={t} at={F(5, 0.5)} y={1700} text="RESOLD 2 TICKETS" bg="#6BFFA6" />}
      <PlusMoney t={t} at={F(6, 0.5)} text="-98%" y={620} c="#FF6B6B" />
    </AbsoluteFill>
  );
};

// 8-11: Friday, the cafeteria. You won; you kept 2 tickets for her.
const Friday: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1010, 520, 1.5), C(1010, 510, 1.6)], [S(9) - 0.1, C(880, 520, 2.4), C(880, 510, 2.6)], [S(10) - 0.1, C(1140, 520, 2.4), C(1140, 510, 2.6)], [S(11) - 0.1, C(1010, 520, 1.9), C(1010, 510, 2.1)]], t1);
  const show = t >= F(11, 0.3);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)" tint="#FFC27A" tintO={0.08}>
        <Cafeteria t={t}>
          <Person x={1400} y={985} look={THEO} mood="sad" t={t} p={pose("slump", { turn: -0.5 })} flip lookX={0.7} seed={2} />
          <Person x={1140} y={985} look={MIA} mood={at<Mood>(t, [[0, "smug"], [S(9), "shocked"], [S(10), "smug"], [F(11, 0.4), "love"]])} t={t} p={pose(t < S(10) ? "hips" : "think", { turn: -0.5 })} flip lookX={0.7} {...say(t, "MIA")} seed={4} />
          <Person x={880} y={985} look={ME} mood={at<Mood>(t, [[0, "smug"], [S(11), "love"]])} t={t} p={pose(show ? "hold" : "stand", { turn: 0.5 })} lookX={0.7} hold={show ? <Tickets n={2} /> : undefined} {...say(t, "YOU")} seed={1} />
          <LunchTable x={1010} y={1060} />
        </Cafeteria>
      </VFrame>
      <Label t={t} at={F(9, 0.3)} until={S(10)} y={1300} text="WINNER: ME, $9,000" bg="#6BFFA6" />
      {show && <BigWord t={t} at={F(11, 0.3)} text="FRONT ROW" c="#FFE14A" top={420} size={120} />}
    </AbsoluteFill>
  );
};

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, race: Race, friday: Friday };
export const Short: React.FC = () => (
  <VShell titles={{ friday: "FRIDAY" }} timeline={TL} name="race" shots={shots} colors={{ YOU: "#8FB8FF", THEO: "#FFC27A", MIA: "#FFB3D1" }} bg="#1A1040"
    hud={(t, scene) => <><Duo t={t} top={scene === "race" ? 885 : 150} />
      <div style={{ position: "absolute", top: scene === "race" ? 1040 : 100, left: 0, right: 0, textAlign: "center", fontFamily: font, fontWeight: 700, fontSize: 28, color: "#FFFFFF", opacity: 0.55 }}>@lockedin.animatedstories</div></>} />
);
