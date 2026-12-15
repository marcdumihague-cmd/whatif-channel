// lockedin standalone, split-screen race #2 (race broke out late on 2026-12-15 after 2 stalls in the old layout):
// "First to $10,000 takes my crush to prom." Mason (rich, $5,000 from dad) on top, you ($50 and a lawn mower) below.
// Frame 1: Mia sets the race; both counters jump in the first second. Mason's phones are fake; your mowing video goes
// viral and a mower brand pays $10,000. Prom night: you pick her up on the mower.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/prom/timeline.json";
import lips from "../../public/prom/lips.json";
import { keys, Person, pose, Mood, Look, font } from "../v2/kit";
import { lines, at, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { PlusMoney, BigWord, Label } from "../v2/shortkit";
import { Hallway, Bedroom, Street } from "../tw/sets";

const TL = timeline as Timeline;
const { S, F, say } = lines(TL, lips);
export const DURATION = TL.duration;

const base = { pants: "#2B2F45", shoes: "#F2F4F8", iris: "#6B4A2E" };
const ME: Look = { ...base, skin: "#EFC2A0", hair: "#3A2418", hairStyle: "messy", top: "#4FA35A", outfit: "tee" };
const MIA: Look = { ...base, skin: "#F3CDB0", hair: "#7A3B1E", hairStyle: "long", top: "#9A76CC", outfit: "jacket", under: "#FFFFFF", lashes: true, iris: "#3E7A9A", pants: "#34405E" };
const MASON: Look = { ...base, skin: "#F1C9A8", hair: "#E9C15A", hairStyle: "slick", top: "#FFFFFF", outfit: "jacket", under: "#1F2433", pants: "#C9B48A", shoes: "#6B4A2E" };

const masonK = () => [[0, 0], [0.3, 0], [0.7, 5000], [F(5, 0.4), 5000], [F(5, 0.8), 0]] as [number, number][];
const meK = () => [[0, 0], [0.3, 0], [0.7, 50], [F(4, 0.3), 50], [F(4, 0.9), 650], [F(8, 0.3), 650], [F(8, 0.8), 10650]] as [number, number][];

const Mower: React.FC<{ t: number }> = ({ t }) => (
  <g transform={`translate(0 ${Math.sin(t * 30) * 2})`}>
    <line x1={60} y1={-20} x2={150} y2={-150} stroke="#2B2F45" strokeWidth={10} strokeLinecap="round" />
    <rect x={-80} y={-60} width={160} height={70} rx={20} fill="#E2533F" stroke="#0B0E1A" strokeWidth={6} />
    <rect x={-50} y={-90} width={70} height={34} rx={8} fill="#2B2F45" />
    {[-55, 55].map((x) => <circle key={x} cx={x} cy={14} r={24} fill="#1B1E2B" stroke="#0B0E1A" strokeWidth={4} />)}
  </g>
);
const Boxes: React.FC<{ fake: boolean }> = ({ fake }) => (
  <g>{Array.from({ length: 9 }, (_, i) => <g key={i} transform={`translate(${(i % 3) * 96} ${-Math.floor(i / 3) * 70})`}>
    <rect x={0} y={-64} width={90} height={64} rx={6} fill="#F4F6FB" stroke="#0B0E1A" strokeWidth={4} />
    <rect x={30} y={-52} width={30} height={40} rx={5} fill="#1B1E2B" />
    {fake && <text x={45} y={-24} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={26} fill="#FF4D4D" transform={`rotate(-18 45 -30)`}>FAKE</text>}
  </g>)}</g>
);
const Grass: React.FC = () => <rect x={-200} y={975} width={2320} height={140} fill="#5FBF6A" />;

const Half: React.FC<{ top: boolean; shift?: number; children: React.ReactNode }> = ({ top, shift = 480, children }) => (
  <div style={{ position: "absolute", left: 0, top: top ? 0 : 960, width: 1080, height: 960, overflow: "hidden" }}>
    <div style={{ position: "absolute", left: 0, top: -shift, width: 1080, height: 1920 }}>{children}</div>
  </div>
);
// the two counters: side by side at the top (hook, prom), or one per half on the left edge (race: no face covered)
const Duo: React.FC<{ t: number; split: boolean }> = ({ t, split }) => {
  const box = (name: string, v: number, mv: boolean, c: string, pos: React.CSSProperties) => (
    <div style={{ position: "absolute", ...pos, width: split ? 300 : 400, padding: "8px 0 12px", borderRadius: 24, background: "rgba(11,14,26,0.9)", border: `6px solid ${mv ? "#FFE14A" : c}`, textAlign: "center", fontFamily: font }}>
      <div style={{ fontWeight: 900, fontSize: 32, color: c }}>{name}</div>
      <div style={{ fontWeight: 900, fontSize: split ? 62 : 76, color: "#FFFFFF" }}>${Math.round(v).toLocaleString("en-US")}</div>
    </div>
  );
  const ma = keys(t, masonK()), me = keys(t, meK());
  return <>
    {box("MASON", ma, Math.abs(keys(t + 0.05, masonK()) - ma) > 1, "#FFE14A", split ? { top: 130, left: 24 } : { top: 150, left: 120 })}
    {box("ME", me, Math.abs(keys(t + 0.05, meK()) - me) > 1, "#8FB8FF", split ? { top: 990, left: 24 } : { top: 150, left: 560 })}
  </>;
};
const Day: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: "absolute", top: 24, left: 0, right: 0, textAlign: "center" }}>
    <span style={{ display: "inline-block", padding: "10px 34px", borderRadius: 40, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 52, color: "#0B0E1A" }}>{text}</span>
  </div>
);

// 0: the hallway. Mia sets the race; Mason flashes his phone (dad's $5,000), you hold up $50.
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1010, 520, 1.45), C(1010, 510, 1.6)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)">
        <Hallway t={t}>
          <Person x={780} y={985} look={MASON} mood="smug" t={t} p={pose("phone", { turn: 0.5 })} lookX={0.7} seed={3} />
          <Person x={1240} y={985} look={ME} mood={t < 0.6 ? "shocked" : "determined"} t={t} p={pose("hips", { turn: -0.5 })} flip lookX={0.7} seed={1} />
          <Person x={1010} y={980} look={MIA} mood="smug" t={t} p={pose("point", { turn: 0 })} lookX={0.4} {...say(t, "MIA")} seed={4} />
        </Hallway>
      </VFrame>
      <Label t={t} at={0.2} y={380} text="FIRST TO $10,000 = PROM" bg="#FFE14A" />
      <Label t={t} at={F(0, 0.5)} y={1330} text="MIA: MY CRUSH" bg="#FFB3D1" />
    </AbsoluteFill>
  );
};

// 1-8: split screen. Mason on top (his room, the phone boxes), you below (the lawns, then the viral video).
const Race: React.FC<ShotProps> = ({ t, t1 }) => {
  const topCam = cuts(t, [[0, C(1010, 690, 1.4), C(1010, 680, 1.5)], [S(3) - 0.1, C(1090, 690, 1.4), C(1090, 680, 1.5)], [S(5) - 0.1, C(1090, 660, 1.6), C(1090, 650, 1.75)]], t1);
  const meCam = cuts(t, [[0, C(1010, 540, 1.42), C(1020, 540, 1.42)], [S(4) - 0.1, C(1130, 540, 1.42), C(1150, 540, 1.42)], [S(7) - 0.1, C(1100, 540, 1.42), C(1100, 540, 1.48)]], t1);
  const boxes = t >= F(3, 0.4), fake = t >= F(5, 0.4), mowing = t >= S(4) && t < S(7), viral = t >= S(7);
  const views = Math.round(keys(t, [[S(7), 0], [F(7, 0.9), 4000000]]));
  return (
    <AbsoluteFill>
      <Half top>
        <VFrame t={t} cam={topCam} filter="saturate(1.05)">
          <Bedroom t={t} clock={t < S(3) ? "4:10" : t < S(5) ? "6:30" : "9:02"} day={t < S(3) ? "MON" : t < S(5) ? "TUE" : "FRI"}>
            {boxes && <g transform="translate(1250 985)"><Boxes fake={fake} /></g>}
            <Person x={1100} y={985} look={MASON} mood={at<Mood>(t, [[0, "smug"], [S(3), "laugh"], [F(5, 0.4), "shocked"], [S(6), "cry"]])} t={t} p={pose(fake ? (t >= S(6) ? "facepalm" : "slump") : boxes ? "cheer" : "phone", { turn: 0.5 })} lookX={0.7} {...say(t, "MASON")} seed={3} />
          </Bedroom>
        </VFrame>
      </Half>
      <Half top={false} shift={790}>
        <VFrame t={t} cam={meCam} filter="saturate(1.1)">
          <Street t={t} light="green">
            <Grass />
            {(mowing || viral) && <g transform={`translate(${keys(t, [[S(4), 1150], [S(7), 1250]])} 945)`}><Mower t={t} /></g>}
            <Person x={mowing ? keys(t, [[S(4), 1010], [S(7), 1110]]) : 1010} y={985} look={ME} mood={at<Mood>(t, [[0, "nervous"], [S(4), "determined"], [S(7), "shocked"], [F(8, 0.6), "laugh"]])} t={t} p={pose(viral ? (t >= F(8, 0.6) ? "cheer" : "phone") : mowing ? "reach" : "shrug", { turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
          </Street>
        </VFrame>
      </Half>
      <div style={{ position: "absolute", top: 954, left: 0, right: 0, height: 12, background: "#0B0E1A" }} />
      <Day text={t < S(3) ? "DAY 1" : t < S(5) ? "DAY 2" : t < S(7) ? "DAY 5" : "DAY 6"} />
      {boxes && !fake && <Label t={t} at={F(3, 0.5)} y={620} text="40 PHONES TO FLIP" bg="#FFFFFF" />}
      {fake && t < S(7) && <Label t={t} at={F(5, 0.5)} y={620} text="ALL FAKE" bg="#FF8A8A" />}
      {mowing && <Label t={t} at={F(4, 0.2)} y={1720} text="12 LAWNS CUT" bg="#6BFFA6" />}
      {viral && t < S(8) && <div style={{ position: "absolute", top: 1710, left: 0, right: 0, textAlign: "center" }}>
        <span style={{ display: "inline-block", padding: "12px 30px", borderRadius: 20, background: "#0B0E1A", border: "6px solid #FF4D6D", fontFamily: font, fontWeight: 900, fontSize: 64, color: "#FFFFFF" }}>▶ {views.toLocaleString("en-US")} VIEWS</span>
      </div>}
      {t >= S(8) && <Label t={t} at={S(8)} y={1720} text="MOWER BRAND DEAL" bg="#FFE14A" />}
      <PlusMoney t={t} at={F(8, 0.6)} text="+$10,000" y={1250} c="#6BFFA6" />
    </AbsoluteFill>
  );
};

// 9-11: prom night. Mia in the street lights; you on the mower; Mason in the back.
const Prom: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1010, 600, 1.5), C(1010, 590, 1.6)], [S(10) - 0.1, C(880, 520, 2.3), C(880, 510, 2.5)], [S(11) - 0.1, C(1010, 620, 1.5), C(1010, 610, 1.6)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)" tint="#7A5BFF" tintO={0.16}>
        <Street t={t} light="green" dusk>
          <Person x={1420} y={985} look={MASON} mood="sad" t={t} p={pose("slump", { turn: -0.5 })} flip lookX={0.7} seed={3} />
          <Person x={1160} y={985} look={MIA} mood={at<Mood>(t, [[0, "smug"], [S(10), "shocked"], [S(11), "laugh"]])} t={t} p={pose(t < S(11) ? "hips" : "point", { turn: -0.5 })} flip lookX={0.7} {...say(t, "MIA")} seed={4} />
          <Person x={860} y={985} look={ME} mood={at<Mood>(t, [[0, "smug"], [S(11), "love"]])} t={t} p={pose("hips", { turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
          <g transform="translate(900 1020) scale(1.5)"><Mower t={t} /></g>
        </Street>
      </VFrame>
      {t >= S(11) && <BigWord t={t} at={F(11, 0.4)} text="ON THE MOWER" c="#FFE14A" top={420} size={110} />}
    </AbsoluteFill>
  );
};

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, race: Race, prom: Prom };
export const Short: React.FC = () => (
  <VShell titles={{ prom: "PROM NIGHT" }} timeline={TL} name="prom" shots={shots} colors={{ YOU: "#8FB8FF", MASON: "#FFE14A", MIA: "#FFB3D1" }} bg="#1A1040"
    hud={(t, scene) => <><Duo t={t} split={scene === "race"} />
      <div style={{ position: "absolute", top: 100, left: 0, right: 0, textAlign: "center", fontFamily: font, fontWeight: 700, fontSize: 28, color: "#FFFFFF", opacity: 0.55 }}>@lockedin.animatedstories</div></>} />
);
