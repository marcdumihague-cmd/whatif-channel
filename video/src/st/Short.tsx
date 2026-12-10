// lockedin standalone: "My Crush and I Played Split or Steal for $100,000" (1080x1920, full screen).
// Frame 1: game-show stage, the pot jumps to $100,000 in the first second (dad/oops rule). She swears split, the
// cards flip (you SPLIT, she STEAL, your share drops to $0), then backstage she hands you $50,000: it was a test.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/steal/timeline.json";
import lips from "../../public/steal/lips.json";
import { keys, Person, pose, Mood, Look, THEO, font } from "../v2/kit";
import { lines, at, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { PlusMoney, TopCounter, BigWord, HookCard, Vote, Follow, Label } from "../v2/shortkit";
import { Studio, Podium, Backstage } from "../tw/sets";

const TL = timeline as Timeline;
const { S, E, F, say } = lines(TL, lips);
export const DURATION = TL.duration;

const base = { pants: "#2B2F45", shoes: "#F2F4F8", iris: "#6B4A2E" };
const ME: Look = { ...base, skin: "#EFC2A0", hair: "#3A2A24", hairStyle: "messy", top: "#2FA36B", outfit: "hoodie" };
const LENA: Look = { ...base, skin: "#D9A07A", hair: "#1D1614", hairStyle: "long", top: "#9A5CE0", outfit: "jacket", under: "#FFFFFF", lashes: true, iris: "#5A3A22", pants: "#34405E" };
const HOST: Look = { ...base, skin: "#B9774F", hair: "#17131A", hairStyle: "slick", top: "#C8323C", outfit: "suit", under: "#F2B640", tall: 1.08, pants: "#20264A", shoes: "#15161F" };

const share = (t: number) => keys(t, [[0, 0], [0.3, 0], [0.7, 100000], [F(2, 0.3), 100000], [F(2, 0.7), 50000], [F(6, 0.5), 50000], [F(6, 0.8), 0], [F(9, 0.3), 0], [F(9, 0.7), 50000]]);
const label = (t: number) => (t < F(2, 0.3) ? "THE PRIZE" : "MY SHARE");

// a card held up: face down (gold back) until flipped, then SPLIT (green) or STEAL (red)
const Card: React.FC<{ t: number; flip: number; word: "SPLIT" | "STEAL" }> = ({ t, flip, word }) => {
  const k = keys(t, [[flip, 0], [flip + 0.35, 1]]), sx = Math.abs(Math.cos(k * Math.PI)), up = k > 0.5;
  return (
    <g transform={`rotate(-6) scale(${Math.max(0.05, sx)} 1)`}>
      <rect x={-60} y={-80} width={120} height={160} rx={12} fill={up ? (word === "SPLIT" ? "#6BFFA6" : "#FF5C5C") : "#FFC83A"} stroke="#0B0E1A" strokeWidth={5} />
      {up ? <text x={0} y={14} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={34} fill="#0B0E1A">{word}</text> : <text x={0} y={18} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={54} fill="#0B0E1A">?</text>}
    </g>
  );
};
const Cash: React.FC<{ n?: number }> = ({ n = 1 }) => <g transform="rotate(-8)">{Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(0 ${-i * 9})`}><rect x={-38} y={-22} width={76} height={42} rx={4} fill="#5FBF6A" stroke="#2C6B34" strokeWidth={4} /><circle r={9} fill="#2C6B34" /></g>)}</g>;
const Screen: React.FC<{ t: number }> = ({ t }) => {
  const s = share(t);
  return (
    <g>
      <text x={420} y={150} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={84} fill="#FFE14A">${Math.round(keys(t, [[0.3, 0], [0.7, 100000]])).toLocaleString("en-US")}</text>
      <text x={420} y={270} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={58} fill={t >= F(6, 0.5) && s < 1 ? "#FF5C5C" : "#FFFFFF"}>{t >= F(6, 0.5) ? "SHE STOLE IT" : "SPLIT OR STEAL?"}</text>
    </g>
  );
};

// 0-2 and 3-4: the stage. Host in the middle, you and Lena at your podiums, the cards face down.
const flipAt = () => F(5, 0.6);
const Stage: React.FC<ShotProps & { cams: [number, ReturnType<typeof C>, ReturnType<typeof C>][] }> = ({ t, t1, cams }) => {
  const cam = cuts(t, cams, t1);
  const flip = flipAt();
  return (
    <VFrame t={t} cam={cam} filter="saturate(1.1)">
      <Studio t={t} screen={<Screen t={t} />} cheer={t >= F(6, 0.4) && t < S(7)}>
        <Person x={1010} y={960} look={HOST} mood={t >= F(6, 0.4) ? "shocked" : "happy"} t={t} p={pose(t < S(1) ? "cheer" : "point", { turn: 0 })} lookX={0.4} {...say(t, "HOST")} seed={5} />
        <Person x={800} y={985} look={ME} mood={at<Mood>(t, [[0, "shocked"], [S(1), "love"], [S(3), "nervous"], [S(4), "deadpan"], [S(5), "nervous"], [F(6, 0.5), "shocked"], [S(7), "angry"], [S(8), "sad"]])} t={t} p={pose("stand", { turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
        <Person x={1220} y={985} look={LENA} mood={at<Mood>(t, [[0, "happy"], [S(1), "love"], [S(3), "smug"], [F(6, 0.5), "smug"], [S(8), "deadpan"]])} t={t} p={pose("hips", { turn: -0.5 })} flip lookX={0.7} {...say(t, "LENA")} seed={4} />
        <Podium x={800} y={990} label=" " />
        <Podium x={1220} y={990} label=" " />
        {t >= S(5) && <g transform="translate(800 660) scale(1.1)"><Card t={t} flip={flip} word="SPLIT" /></g>}
        {t >= S(5) && <g transform="translate(1220 660) scale(1.1)"><Card t={t} flip={flip} word="STEAL" /></g>}
        <Person x={1560} y={985} look={THEO} mood={t < S(4) ? "worried" : "deadpan"} t={t} p={pose(t < S(4) ? "point" : "facepalm", { turn: -0.5 })} flip lookX={0.7} {...say(t, "THEO")} seed={2} />
      </Studio>
    </VFrame>
  );
};

const Hook: React.FC<ShotProps> = (p) => {
  const { t } = p;
  return (
    <AbsoluteFill>
      <Stage {...p} cams={[[0, C(1010, 470, 1.45), C(1010, 460, 1.55)], [S(1) - 0.1, C(1220, 520, 2.4), C(1220, 510, 2.6)], [S(2) - 0.1, C(1010, 470, 1.45), C(1010, 460, 1.55)]]} />
      <HookCard t={t} l1="MY CRUSH AND I PLAYED" l2="SPLIT OR STEAL" until={S(1) - 0.1} top={380} c="#FFE14A" />
      <PlusMoney t={t} at={0.4} text="$100,000" y={1320} c="#FFE14A" />
      <Label t={t} at={F(2, 0.15)} until={F(2, 0.55)} y={1300} text="BOTH SPLIT = $50K EACH" bg="#6BFFA6" />
      <Label t={t} at={F(2, 0.55)} y={1300} text="ONE STEALS = TAKES ALL" bg="#FF8A8A" />
    </AbsoluteFill>
  );
};
// Theo is in the front row at the side of the stage
const Crowd: React.FC<ShotProps> = (p) => (
  <AbsoluteFill>
    <Stage {...p} cams={[[0, C(1560, 520, 2.4), C(1560, 510, 2.6)], [S(4) - 0.1, C(800, 520, 2.4), C(800, 510, 2.6)]]} />
    <Label t={p.t} at={S(3) + 0.2} until={S(4)} y={1300} text="THEO, FRONT ROW" bg="#FFC27A" />
  </AbsoluteFill>
);
const Reveal: React.FC<ShotProps> = (p) => {
  const { t } = p;
  return (
    <AbsoluteFill>
      <Stage {...p} cams={[[0, C(1010, 470, 1.45), C(1010, 460, 1.55)], [F(5, 0.5), C(1010, 560, 1.55), C(1010, 550, 1.65)], [S(7) - 0.1, C(800, 520, 2.4), C(800, 510, 2.6)], [S(8) - 0.1, C(1220, 520, 2.4), C(1220, 510, 2.6)]]} />
      {t < S(7) && <BigWord t={t} at={F(6, 0.5)} text="SHE STOLE IT" c="#FF5C5C" top={420} size={110} />}
      <PlusMoney t={t} at={F(6, 0.75)} text="-$50,000" y={1180} c="#FF5C5C" />
    </AbsoluteFill>
  );
};

// 9-11: backstage. She hands you $50,000 in cash: it was a test. Vote rides the last lines.
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  const given = t >= F(9, 0.5);
  const cam = cuts(t, [[0, C(1010, 520, 1.6), C(1010, 510, 1.75)], [S(10) - 0.1, C(880, 520, 2.4), C(880, 510, 2.6)], [S(11) - 0.1, C(1010, 520, 1.6), C(1010, 510, 1.75)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)" tint="#FFB3D1" tintO={0.08}>
        <Backstage t={t}>
          <Person x={1130} y={985} look={LENA} mood={t < S(11) ? "smug" : "love"} t={t} p={pose(!given ? "holdUp" : "hips", { turn: -0.5 })} flip lookX={0.7} hold={!given ? <Cash n={8} /> : undefined} {...say(t, "LENA")} seed={4} />
          <Person x={880} y={985} look={ME} mood={at<Mood>(t, [[0, "shocked"], [S(10), "nervous"], [S(11), "love"]])} t={t} p={pose(given ? "holdUp" : "stand", { turn: 0.5 })} lookX={0.7} hold={given ? <Cash n={8} /> : undefined} {...say(t, "YOU")} seed={1} />
        </Backstage>
      </VFrame>
      <PlusMoney t={t} at={F(9, 0.6)} text="+$50,000" y={1180} />
      {t < F(10, 0.5) && <BigWord t={t} at={F(9, 0.2)} text="IT WAS A TEST" c="#FFB3D1" top={420} size={110} />}
      <Vote t={t} at={F(10, 0.5)} a={["KEEP THE", "$50,000"]} b={["ASK HER OUT", "with it"]} ca="#6BFFA6" cb="#FFB3D1" />
      <Follow t={t} at={S(11)} />
    </AbsoluteFill>
  );
};

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, crowd: Crowd, reveal: Reveal, twist: Twist };
export const Short: React.FC = () => (
  <VShell titles={{ reveal: "THE REVEAL", twist: "BACKSTAGE" }} timeline={TL} name="steal" shots={shots} colors={{ HOST: "#FFE14A", YOU: "#8FE0B0", THEO: "#FFC27A", LENA: "#D7B8FF" }} bg="#1A1040"
    hud={(t) => <><TopCounter t={t} label={label(t)} value={share(t)} moving={Math.abs(share(t + 0.05) - share(t)) > 1} />
      <div style={{ position: "absolute", top: 290, left: 0, right: 0, textAlign: "center", fontFamily: font, fontWeight: 700, fontSize: 28, color: "#FFFFFF", opacity: 0.55 }}>@lockedin.animatedstories</div></>} />
);
