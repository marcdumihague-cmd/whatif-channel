// Standalone Short: "$1,000,000 or Your Crush? (10 Seconds)" (1080x1920, full screen). Frame 1: the suit man's open
// briefcase of cash, Ava at her locker, a 10-second timer. Money montage (kitchen, street), then the twist at her locker.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/choice/timeline.json";
import lips from "../../public/choice/lips.json";
import { pop, ease } from "../ll/kit";
import { keys, Person, pose, walk, Mood, Tag, YOU, THEO, AVA, MOM, HOST, font } from "../v2/kit";
import { lines, at, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { PlusMoney, TopCounter, BigWord, HookCard, Vote, Follow } from "../v2/shortkit";
import { Label } from "../v2/shortkit";
import { Hallway, Kitchen, Street, Car } from "../tw/sets";
import { CashPile } from "../mi/sets";

const TL = timeline as Timeline;
const { S, E, F, say } = lines(TL, lips);
export const DURATION = TL.duration;
const cash = (t: number) => keys(t, [[F(6, 0.3), 0], [F(6, 0.8), 1000000], [F(7, 0.5), 1000000], [F(7, 0.9), 904000], [F(9, 0.5), 904000], [F(9, 0.9), 869000]]);

// an open briefcase full of bills, held at the hand
const Briefcase: React.FC<{ open?: boolean }> = ({ open = true }) => (
  <g transform="translate(-20 -30)">
    {open && <g><rect x={-90} y={-120} width={180} height={90} rx={10} fill="#4A2E1C" /><rect x={-80} y={-112} width={160} height={74} rx={6} fill="#6B4228" /></g>}
    <rect x={-90} y={-34} width={180} height={96} rx={10} fill="#5A3822" />
    {open && Array.from({ length: 8 }, (_, i) => <g key={i} transform={`translate(${-66 + (i % 4) * 44} ${-30 + Math.floor(i / 4) * 22})`}><rect width={40} height={20} rx={3} fill="#7BC98A" stroke="#2F7A4A" strokeWidth={3} /><rect x={15} y={0} width={10} height={20} fill="#E8D9A8" /></g>)}
    <rect x={-20} y={-44} width={40} height={14} rx={6} fill="#C9A23A" />
  </g>
);
const Timer: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  if (t < a || t > b + 0.6) return null;
  const left = Math.max(0, Math.ceil(10 * (1 - (t - a) / (b - a))));
  return (
    <div style={{ position: "absolute", top: 560, right: 50, width: 190, height: 190, borderRadius: 95, background: "rgba(11,14,26,0.92)", border: `8px solid ${left <= 3 ? "#FF6B6B" : "#FFE14A"}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: font, fontWeight: 900, fontSize: 110, color: left <= 3 ? "#FF6B6B" : "#FFFFFF" }}>{left}</div>
  );
};

// 0-6: hallway. The man, the case, Theo; Ava at her locker; 3 seconds; "The money."
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(960, 560, 1.6), C(960, 550, 1.75)], [S(1) - 0.1, C(1100, 500, 2.6), C(1100, 490, 2.9)], [S(3) - 0.1, C(640, 540, 2.4)], [S(4) - 0.1, C(1480, 520, 2.4), C(1480, 510, 2.7)], [S(5) - 0.1, C(820, 520, 3.0), C(820, 510, 3.4)], [S(6) - 0.1, C(940, 560, 1.8)]], t1);
  const took = t >= F(6, 0.4);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)" shake={t >= S(6) && t < S(6) + 0.3 ? 6 : 0}>
        <Hallway t={t}>
          <Person x={1480} y={985} look={AVA} mood="neutral" t={t} p={pose("reach", { turn: 0.5 })} lookX={0.7} seed={3} />
          <Person x={1100} y={985} look={HOST} mood={took ? "smug" : "deadpan"} t={t} p={pose(took ? "stand" : "hold", { turn: -0.5 })} flip lookX={0.7} {...say(t, "MAN")} seed={9} hold={took ? undefined : <Briefcase />} />
          {t >= S(3) && <Person x={640} y={985} look={THEO} mood="shocked" t={t} p={pose("point", { turn: 0.5 })} lookX={0.7} {...say(t, "THEO")} seed={2} />}
          <Person x={820} y={985} look={YOU} mood={at<Mood>(t, [[0, "shocked"], [S(4), "worried"], [S(6), "determined"], [F(6, 0.4), "laugh"]])} t={t} p={pose(took ? "holdUp" : "stand", { turn: t >= S(4) && t < S(5) ? -0.5 : 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} hold={took ? <Briefcase /> : undefined} />
        </Hallway>
      </VFrame>
      <HookCard t={t} l1="$1,000,000" l2="OR YOUR CRUSH?" c="#FFB3C8" until={S(1) - 0.1} />
      {t >= S(4) && t < S(5) && <Label t={t} at={S(4) + 0.1} x={540} y={1300} text="AVA · NO IDEA" bg="#C9B0FF" />}
      <Timer t={t} a={0.2} b={F(6, 0.3)} />
      <PlusMoney t={t} at={F(6, 0.5)} text="+$1,000,000" y={1100} />
    </AbsoluteFill>
  );
};
// 7-11: rent on mom's kitchen table, Theo's car, then Ava walks past you
const Rich: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(9) - 0.15) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(960, 600, 1.5), C(960, 590, 1.65)], [S(8) - 0.1, C(1140, 520, 2.6), C(1140, 510, 2.9)]], t1)} filter="saturate(1.1)" tint="#FFC27A" tintO={0.12}>
        <Kitchen t={t}>
          <Person x={1140} y={985} look={MOM} mood={t < S(8) ? "neutral" : "shocked"} t={t} p={pose(t < S(8) ? "hips" : "holdBoth", { turn: -0.5 })} flip lookX={0.7} {...say(t, "MOM")} seed={6} />
          <rect x={780} y={800} width={420} height={26} rx={8} fill="#8A5A3A" /><rect x={800} y={826} width={20} height={160} fill="#6B4228" /><rect x={1160} y={826} width={20} height={160} fill="#6B4228" />
          <CashPile x={990} y={800} n={14} glow />
          <Person x={760} y={985} look={YOU} mood="smug" t={t} p={pose("point", { turn: 0.5 })} lookX={0.7} seed={1} />
        </Kitchen>
      </VFrame>
      <Label t={t} at={S(7) + 0.4} x={540} y={1300} text="RENT: 4 YEARS PAID" />
    </AbsoluteFill>
  );
  if (t < S(11) - 0.15) {
    const drive = ease(t, F(10, 0.2), E(10) + 0.4);
    return (
      <AbsoluteFill>
        <VFrame t={t} cam={cuts(t, [[0, C(960, 600, 1.45), C(960, 600, 1.6)], [S(10) - 0.1, C(760, 520, 2.6), C(760, 510, 2.9)]], t1)} filter="saturate(1.1)">
          <Street t={t} light="green">
            <Car x={1150 + drive * 900} y={985} t={drive} />
            <Person x={760} y={985} look={THEO} mood={t < S(10) ? "shocked" : "cry"} t={t} p={pose(t < S(10) ? "holdBoth" : "hug", { turn: 0.5 })} lookX={0.7} {...say(t, "THEO")} seed={2} tear={t >= S(10)} />
            <Person x={560} y={985} look={YOU} mood="laugh" t={t} p={pose("cheer", { turn: 0.5 })} lookX={0.7} seed={1} />
          </Street>
        </VFrame>
        {drive === 0 && <Label t={t} at={S(9) + 0.3} y={1300} text="THEO'S DREAM CAR" bg="#FFB37A" />}
      </AbsoluteFill>
    );
  }
  const past = ease(t, S(11), E(11) + 0.3);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={C(960, 560, 1.6)} filter="saturate(0.85)" tint="#7FA0FF" tintO={0.12}>
        <Hallway t={t}>
          <Person x={780} y={985} look={YOU} mood={past < 0.3 ? "happy" : "sad"} t={t} p={pose(past < 0.5 ? "wave" : "slump", { turn: 0.5 })} lookX={0.7} seed={1} />
          <Person x={1400 - past * 900} y={985} look={AVA} mood="deadpan" t={t} p={pose(walk(t), { turn: -0.5 })} flip lookX={-0.2} seed={3} />
        </Hallway>
      </VFrame>
    </AbsoluteFill>
  );
};
// 12-16: a week later, the man at Ava's locker. "Easy. Him." The vote rides the last shot.
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  const fin = t >= S(16) - 0.1; // the last shot: you have walked over to her
  const cam = cuts(t, [[0, C(1300, 560, 1.6), C(1300, 550, 1.75)], [S(13) - 0.1, C(1180, 500, 2.8)], [S(14) - 0.1, C(1560, 500, 3.0), C(1560, 490, 3.3)], [S(15) - 0.1, C(620, 520, 3.0), C(620, 510, 3.3)], [S(16) - 0.1, C(1000, 580, 1.5), C(1000, 570, 1.6)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)" tint="#FFB3C8" tintO={t >= S(14) ? 0.14 : 0}>
        <Hallway t={t}>
          <Person x={fin ? 1120 : 1560} y={985} look={AVA} mood={t < S(14) ? "neutral" : "love"} t={t} p={pose(t < S(14) ? "stand" : "point", { turn: -0.5 })} flip lookX={0.7} {...say(t, "AVA")} seed={3} />
          {!fin && <Person x={1180} y={985} look={HOST} mood={t < S(14) ? "smug" : "shocked"} t={t} p={pose("hold", { turn: 0.5 })} lookX={0.7} {...say(t, "MAN")} seed={9} hold={<Briefcase />} />}
          <Person x={fin ? 880 : 620} y={985} look={YOU} mood={t < S(14) ? "worried" : t < S(16) ? "shocked" : "love"} t={t} p={pose({ turn: 0.5 })} lookX={0.7} seed={1} />
          {t >= F(14, 0.4) && [0, 1, 2].map((i) => <path key={i} transform={`translate(${(fin ? 1000 : 1440) + Math.sin(t * 2 + i * 2) * 140} ${560 - ((t * 60 + i * 70) % 210)}) scale(1.4)`} d="M 0 8 C -14 -4 -8 -16 0 -9 C 8 -16 14 -4 0 8 Z" fill="#FF6B9A" opacity={0.85} />)}
        </Hallway>
      </VFrame>
      {t >= S(14) && t < S(15) && <BigWord t={t} at={F(14, 0.5)} text="SHE SAID NO" c="#FFB3C8" top={420} size={110} />}
      {t >= S(15) && t < S(16) && <BigWord t={t} at={F(15, 0.5)} text="FOR YOU" c="#FFB3C8" top={420} size={130} />}
      <Vote t={t} at={S(16) - 0.1} a={["THE MONEY", "$1,000,000"]} b={["MY CRUSH", "$0"]} ca="#6BFFA6" cb="#FFB3C8" />
      <Follow t={t} at={S(16) + 0.3} />
    </AbsoluteFill>
  );
};

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, rich: Rich, twist: Twist, end: Twist };
export const Short: React.FC = () => (
  <VShell titles={{ rich: "THE MONEY", twist: "1 WEEK LATER" }} timeline={TL} name="choice" shots={shots} colors={{ THEO: "#FFB37A", YOU: "#7FE3DD", AVA: "#C9B0FF", MOM: "#FF9DB0", MAN: "#F2B640" }} bg="#1E2A4A"
    hud={(t) => <TopCounter t={t} label="YOUR MONEY" value={cash(t)} moving={Math.abs(cash(t + 0.05) - cash(t)) > 1} />} />
);
