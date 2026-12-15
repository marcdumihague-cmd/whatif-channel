// lockedin standalone: "$1,000,000 fell from the sky" (1080x1920, full screen).
// Frame 1: cash raining on a street, you and Theo grabbing, Mia in the crowd; your bag counter jumps to $20,000 in the
// first second (first-second rule). Bag climbs to $90,000, then Mia is knocked down and you drop the bag for her; it's
// stolen ($0). Twist at the hospital: she gives you HER bag, $400,000, "enough for a second date". You win.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/drop/timeline.json";
import lips from "../../public/drop/lips.json";
import { keys, Person, pose, Mood, Look, THEO, font } from "../v2/kit";
import { lines, at, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { PlusMoney, TopCounter, BigWord, HookCard, Vote, Follow, Label } from "../v2/shortkit";
import { Street, Hospital } from "../tw/sets";

const TL = timeline as Timeline;
const { S, F, say } = lines(TL, lips);
export const DURATION = TL.duration;

const base = { pants: "#2B2F45", shoes: "#F2F4F8", iris: "#6B4A2E" };
const ME: Look = { ...base, skin: "#EFC2A0", hair: "#3A2418", hairStyle: "messy", top: "#2FA37A", outfit: "hoodie" };
const MIA: Look = { ...base, skin: "#D9A17E", hair: "#5A2E1E", hairStyle: "long", top: "#FF7FA8", outfit: "jacket", under: "#FFFFFF", lashes: true, iris: "#4A6A2E", pants: "#34405E" };
const EXTRA: Look[] = [
  { ...base, skin: "#8A5A3C", hair: "#1D1614", hairStyle: "curly", top: "#F2B33D", outfit: "tee" },
  { ...base, skin: "#F1C9A8", hair: "#7A3B1E", hairStyle: "bob", top: "#3F7FE0", outfit: "hoodie", lashes: true },
  { ...base, skin: "#C98B62", hair: "#2A1D17", hairStyle: "slick", top: "#9A76CC", outfit: "tee" },
];

const money = () => [[0, 0], [0.3, 0], [0.7, 20000], [F(2, 0.2), 20000], [F(2, 0.7), 90000], [F(6, 0.2), 90000], [F(6, 0.6), 0], [F(9, 0.5), 0], [F(9, 0.9), 400000]] as [number, number][];
const label = (t: number) => (t < F(9, 0.5) ? "MY BAG" : "HER BAG, NOW MINE");

// cash falling over the whole street (world space), each bill drifting and spinning
const Rain: React.FC<{ t: number; n?: number }> = ({ t, n = 26 }) => (
  <g>{Array.from({ length: n }, (_, i) => {
    const sp = 260 + (i * 37) % 160, x0 = (i * 173) % 2000 - 40, y = ((t * sp + i * 97) % 1150) - 120;
    const x = x0 + Math.sin(t * 2 + i) * 40;
    return <g key={i} transform={`translate(${x} ${y}) rotate(${(t * 120 + i * 40) % 360}) scale(${1 - (i % 3) * 0.15})`}><rect x={-34} y={-18} width={68} height={36} rx={4} fill="#5FBF6A" stroke="#2C6B34" strokeWidth={4} /><circle r={8} fill="#2C6B34" /></g>;
  })}</g>
);
const Bag: React.FC<{ full?: number; c?: string }> = ({ full = 1, c = "#2B2F45" }) => (
  <g transform={`scale(${0.9 + full * 0.25})`}>
    <path d="M -30 -40 Q 0 -80 30 -40" fill="none" stroke="#0B0E1A" strokeWidth={8} />
    <rect x={-70} y={-44} width={140} height={90} rx={30} fill={c} stroke="#0B0E1A" strokeWidth={5} />
    <text x={0} y={22} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={54} fill="#6BFFA6">$</text>
    {full > 0.5 && [-40, 0, 40].map((x) => <rect key={x} x={x - 22} y={-60} width={44} height={24} rx={3} fill="#5FBF6A" stroke="#2C6B34" strokeWidth={3} transform={`rotate(${x / 4} ${x} -48)`} />)}
  </g>
);

// 0-2: the street, cash everywhere.
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(900, 520, 1.4), C(900, 510, 1.5)], [S(1) - 0.1, C(1300, 520, 2.4), C(1300, 510, 2.6)], [S(2) - 0.1, C(760, 520, 2.3), C(760, 510, 2.5)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.15)">
        <Street t={t} light="green" fg={<Rain t={t + 3} n={10} />}>
          <Rain t={t} />
          <Person x={560} y={960} look={EXTRA[0]} mood="laugh" t={t} p={pose("cheer", { turn: 0.5 })} lookX={0.7} seed={7} />
          <Person x={1450} y={975} look={EXTRA[1]} mood="shocked" t={t} p={pose("reach", { turn: -0.5 })} flip lookX={0.7} seed={8} />
          
          <Person x={1300} y={985} look={THEO} mood={t < S(1) ? "shocked" : "laugh"} t={t} p={pose(t < S(1) ? "cheer" : "point", { turn: -0.5 })} flip lookX={0.7} {...say(t, "THEO")} seed={2} />
          <Person x={1050} y={990} look={MIA} mood="laugh" t={t} p={pose("cheer", { turn: -0.5 })} flip lookX={0.7} seed={4} />
          <Person x={760} y={985} look={ME} mood={at<Mood>(t, [[0, "shocked"], [S(1), "laugh"], [S(2), "determined"]])} t={t} p={pose("holdUp", { turn: 0.5 })} lookX={0.7} hold={<Bag full={keys(t, [[0.3, 0], [F(2, 0.7), 1]])} />} {...say(t, "YOU")} seed={1} />
        </Street>
      </VFrame>
      <HookCard t={t} l1="$1,000,000" l2="FELL FROM THE SKY" until={S(1) - 0.1} top={380} c="#6BFFA6" />
      <PlusMoney t={t} at={0.4} text="+$20,000" y={1320} c="#6BFFA6" />
      <PlusMoney t={t} at={F(2, 0.4)} text="+$70,000" y={1180} c="#6BFFA6" />
      {t < S(1) && <Label t={t} at={0.3} y={1180} text="MIA: MY CRUSH" bg="#FFB3D1" />}
    </AbsoluteFill>
  );
};

// 3-6: the crowd stampede. Mia on the ground; you drop the bag; a stranger runs off with it.
const Crowd: React.FC<ShotProps> = ({ t, t1 }) => {
  const dropped = t >= F(5, 0.3);
  const thiefX = keys(t, [[S(6), 900], [F(6, 0.9), 1700]]);
  const cam = cuts(t, [[0, C(1150, 520, 1.6), C(1150, 510, 1.75)], [S(4) - 0.1, C(1250, 600, 2.4), C(1250, 590, 2.6)], [S(5) - 0.1, C(1080, 540, 1.6), C(1080, 530, 1.7)], [S(6) - 0.1, C(1150, 520, 1.5), C(1250, 510, 1.6)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)">
        <Street t={t} light="red" fg={<Rain t={t + 3} n={8} />}>
          <Rain t={t} n={16} />
          <Person x={keys(t, [[0, 1500], [S(4), 1380]])} y={975} look={EXTRA[2]} mood="angry" t={t} p={pose("reach", { turn: -0.5 })} flip lookX={0.7} seed={9} />
          <Person x={1250} y={1040} look={MIA} mood={t < S(5) ? "cry" : "shocked"} t={t} p={pose("sit", { turn: -0.5 })} flip lookX={0.7} {...say(t, "MIA")} seed={4} />
          {t >= S(6) && <Person x={thiefX} y={985} look={EXTRA[0]} mood="laugh" t={t} p={pose("holdUp", { turn: 0.5 })} lookX={0.7} hold={<Bag />} seed={7} />}
          <Person x={dropped ? 1110 : 980} y={985} look={ME} mood={at<Mood>(t, [[0, "laugh"], [S(3), "shocked"], [S(5), "determined"], [S(6), "worried"]])} t={t} p={pose(dropped ? "reach" : "holdUp", { turn: 0.5 })} lookX={0.7} hold={dropped ? undefined : <Bag />} seed={1} />
          {dropped && t < S(6) && <g transform={`translate(1040 ${keys(t, [[F(5, 0.3), 640], [F(5, 0.8), 1000]])})`}><Bag /></g>}
          <Person x={640} y={985} look={THEO} mood={t >= S(6) ? "shocked" : "worried"} t={t} p={pose(t >= S(6) ? "point" : "stand", { turn: 0.5 })} lookX={0.7} {...say(t, "THEO")} seed={2} />
        </Street>
      </VFrame>
      {t < S(4) && <Label t={t} at={S(3) + 0.3} y={1300} text="MIA, KNOCKED DOWN" bg="#FFB3D1" />}
      <BigWord t={t} at={F(5, 0.2)} text="YOU DROP THE BAG" c="#FFB3D1" top={420} size={96} />
      <PlusMoney t={t} at={F(6, 0.4)} text="-$90,000" y={1180} c="#FF6B6B" />
      {t >= S(6) && <Label t={t} at={F(6, 0.3)} y={1300} text="STOLEN" bg="#FF8A8A" />}
    </AbsoluteFill>
  );
};

// 7-11: the hospital. Her hand wrapped; she hands you her bag.
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  const given = t >= F(9, 0.5);
  const cam = cuts(t, [[0, C(1010, 520, 1.55), C(1010, 510, 1.65)], [S(8) - 0.1, C(860, 520, 2.4), C(860, 510, 2.6)], [S(9) - 0.1, C(1010, 520, 1.8), C(1010, 510, 1.95)], [S(10) - 0.1, C(860, 520, 2.4), C(860, 510, 2.6)], [S(11) - 0.1, C(1160, 520, 2.4), C(1160, 510, 2.6)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.05)" tint="#FFC27A" tintO={0.06}>
        <Hospital t={t} clock={keys(t, [[0, 5.2], [t1, 5.5]])}>
          <Person x={1160} y={985} look={MIA} mood={at<Mood>(t, [[0, "love"], [S(8), "laugh"], [S(9), "smug"], [S(11), "love"]])} t={t} p={pose(t >= S(9) && !given ? "holdUp" : "hips", { turn: -0.5 })} flip lookX={0.7} hold={t >= S(9) && !given ? <Bag full={2} c="#FF7FA8" /> : undefined} {...say(t, "MIA")} seed={4} />
          <Person x={860} y={985} look={ME} mood={at<Mood>(t, [[0, "nervous"], [S(8), "smug"], [F(9, 0.5), "shocked"], [S(11), "love"]])} t={t} p={pose(given ? "holdUp" : "stand", { turn: 0.5 })} lookX={0.7} hold={given ? <Bag full={2} c="#FF7FA8" /> : undefined} {...say(t, "YOU")} seed={1} />
        </Hospital>
      </VFrame>
      {t < S(8) && <Label t={t} at={0.4} y={1300} text="HER HAND: SPRAINED" bg="#FFB3D1" />}
      {t < S(10) && <BigWord t={t} at={F(9, 0.3)} text="HER BAG" c="#FFB3D1" top={420} size={110} />}
      <PlusMoney t={t} at={F(9, 0.6)} text="+$400,000" y={1180} />
      <Vote t={t} at={F(10, 0.6)} top={420} a={["KEEP", "ALL OF IT"]} b={["SPLIT IT", "with her"]} ca="#6BFFA6" cb="#FFB3D1" />
      <Follow t={t} at={S(11)} top={670} />
    </AbsoluteFill>
  );
};

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, crowd: Crowd, twist: Twist };
export const Short: React.FC = () => (
  <VShell titles={{ twist: "1 HOUR LATER" }} timeline={TL} name="drop" shots={shots} colors={{ YOU: "#8FB8FF", THEO: "#FFC27A", MIA: "#FFB3D1" }} bg="#1A1040"
    hud={(t) => { const m = keys(t, money()); return <><TopCounter t={t} label={label(t)} value={Math.round(m)} moving={Math.abs(keys(t + 0.05, money()) - m) > 1} />
      <div style={{ position: "absolute", top: 290, left: 0, right: 0, textAlign: "center", fontFamily: font, fontWeight: 700, fontSize: 28, color: "#FFFFFF", opacity: 0.55 }}>@lockedin.animatedstories</div></>; }} />
);
