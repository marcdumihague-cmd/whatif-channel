// lockedin standalone: "$10,000 or her number?" (1080x1920, full screen).
// Frame 1: a street interview, the offer counter jumps to $10,000 in the first second (first-second rule).
// The host raises to $50,000; you pick her number anyway (money to 0). The clip goes viral; Ivy texts you.
// Twist: the show is HER channel, a test every guy failed but you. She doubles the $50,000. You win.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/number/timeline.json";
import lips from "../../public/number/lips.json";
import { keys, Person, pose, Mood, Look, THEO, font } from "../v2/kit";
import { lines, at, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { PlusMoney, TopCounter, BigWord, HookCard, Vote, Follow, Label, PhoneCard, Bubble } from "../v2/shortkit";
import { Street, Bedroom, Studio } from "../tw/sets";

const TL = timeline as Timeline;
const { S, E, F, say } = lines(TL, lips);
export const DURATION = TL.duration;

const base = { pants: "#2B2F45", shoes: "#F2F4F8", iris: "#6B4A2E" };
const ME: Look = { ...base, skin: "#EFC2A0", hair: "#3A2418", hairStyle: "messy", top: "#E2533F", outfit: "hoodie" };
const IVY: Look = { ...base, skin: "#F3CDB0", hair: "#E9C15A", hairStyle: "long", top: "#B98CF0", outfit: "jacket", under: "#FFFFFF", lashes: true, iris: "#3E7A9A", pants: "#34405E" };
const HOST: Look = { ...base, skin: "#C98B62", hair: "#1D1614", hairStyle: "slick", top: "#1F2433", outfit: "suit", under: "#FFE14A", tall: 1.08, pants: "#1F2433", shoes: "#15161F" };
const EXTRA: Look[] = [
  { ...base, skin: "#8A5A3C", hair: "#1D1614", hairStyle: "curly", top: "#5FBF6A", outfit: "tee" },
  { ...base, skin: "#F1C9A8", hair: "#7A3B1E", hairStyle: "bob", top: "#3F7FE0", outfit: "hoodie", lashes: true },
];

const money = () => [[0, 0], [0.3, 0], [0.7, 10000], [F(3, 0.3), 10000], [F(3, 0.7), 50000], [F(5, 0.3), 50000], [F(5, 0.7), 0], [F(10, 0.4), 0], [F(10, 0.8), 100000]] as [number, number][];
const label = (t: number) => (t < F(5, 0.5) ? "THE OFFER" : "MY MONEY");
const Cash: React.FC<{ n?: number }> = ({ n = 1 }) => <g transform="rotate(-8)">{Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(0 ${-i * 9})`}><rect x={-38} y={-22} width={76} height={42} rx={4} fill="#5FBF6A" stroke="#2C6B34" strokeWidth={4} /><circle r={9} fill="#2C6B34" /></g>)}</g>;

// 0-5: the street interview. Host with cash between you and Ivy; the crowd; Theo shows up for the raise.
const Interview: React.FC<ShotProps & { cams: [number, ReturnType<typeof C>, ReturnType<typeof C>?][] }> = ({ t, t1, cams }) => {
  const cam = cuts(t, cams as [number, ReturnType<typeof C>, ReturnType<typeof C>][], t1);
  const picked = t >= F(5, 0.3);
  return (
    <VFrame t={t} cam={cam} filter="saturate(1.1)">
      <Street t={t} light="green">
        <Person x={640} y={975} look={EXTRA[0]} mood={picked ? "shocked" : "happy"} t={t} p={pose(picked ? "facepalm" : "phone", { turn: 0.5 })} lookX={0.7} seed={7} />
        {t >= S(3) && <Person x={1400} y={975} look={THEO} mood={picked ? "shocked" : "worried"} t={t} p={pose(picked ? "facepalm" : "point", { turn: -0.5 })} flip lookX={0.7} {...say(t, "THEO")} seed={2} />}
        {t < S(3) && <Person x={1400} y={975} look={EXTRA[1]} mood="love" t={t} p={pose("phone", { turn: -0.5 })} flip lookX={0.7} seed={8} />}
        <Person x={1010} y={985} look={HOST} mood={picked ? "shocked" : "happy"} t={t} p={pose(picked ? "shrug" : "holdUp", { turn: 0 })} lookX={0.4} hold={picked ? undefined : <Cash n={t >= F(3, 0.5) ? 12 : 4} />} {...say(t, "HOST")} seed={5} />
        <Person x={800} y={985} look={ME} mood={at<Mood>(t, [[0, "shocked"], [S(2), "smug"], [S(3), "nervous"], [S(5), "determined"], [F(5, 0.6), "love"]])} t={t} p={pose(t >= S(5) ? "pointL" : "stand", { turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
        <Person x={1220} y={985} look={IVY} mood={at<Mood>(t, [[0, "smug"], [S(2), "laugh"], [S(3), "smug"], [F(5, 0.4), "shocked"], [F(5, 0.8), "love"]])} t={t} p={pose(t < S(2) ? "hips" : "stand", { turn: -0.5 })} flip lookX={0.7} {...say(t, "IVY")} seed={4} />
      </Street>
    </VFrame>
  );
};

const Hook: React.FC<ShotProps> = (p) => {
  const { t } = p;
  return (
    <AbsoluteFill>
      <Interview {...p} cams={[[0, C(1010, 520, 1.5), C(1010, 510, 1.6)], [S(1) - 0.1, C(1220, 520, 2.5), C(1220, 510, 2.7)], [S(2) - 0.1, C(800, 520, 2.5), C(800, 510, 2.7)]]} />
      <HookCard t={t} l1="$10,000" l2="OR HER NUMBER?" until={S(1) - 0.1} top={380} c="#FFB3D1" />
      <PlusMoney t={t} at={0.4} text="$10,000" y={1320} c="#6BFFA6" />
      <Label t={t} at={S(1) + 0.1} until={S(2)} y={1300} text="IVY: MY CRUSH" bg="#FFB3D1" />
    </AbsoluteFill>
  );
};

const Raise: React.FC<ShotProps> = (p) => {
  const { t } = p;
  return (
    <AbsoluteFill>
      <Interview {...p} cams={[[0, C(1010, 520, 2.3), C(1010, 510, 2.5)], [S(4) - 0.1, C(1400, 520, 2.5), C(1400, 510, 2.7)], [S(5) - 0.1, C(900, 520, 1.9), C(900, 510, 2.1)]]} />
      <PlusMoney t={t} at={F(3, 0.5)} text="+$40,000" y={1320} c="#6BFFA6" />
      {t < S(4) && <Label t={t} at={F(3, 0.6)} y={1180} text="FINAL OFFER: $50,000" bg="#6BFFA6" />}
      {t >= S(4) && t < S(5) && <Label t={t} at={S(4) + 0.1} y={1300} text="THEO: BEST FRIEND" bg="#FFC27A" />}
      <BigWord t={t} at={F(5, 0.2)} text="HER NUMBER" c="#FFB3D1" top={420} size={110} />
      <PlusMoney t={t} at={F(5, 0.5)} text="-$50,000" y={1180} c="#FF6B6B" />
    </AbsoluteFill>
  );
};

// 6-7: your bedroom that night. The clip blows up; Ivy texts.
const Text: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1010, 540, 1.6), C(1010, 530, 1.75)], [S(7) - 0.1, C(940, 540, 2.2), C(940, 530, 2.35)]], t1);
  const views = Math.round(keys(t, [[0.2, 12000], [F(6, 0.9), 3000000]]));
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.05)" tint="#5A6BFF" tintO={0.16}>
        <Bedroom t={t} clock="11:52" day="SAT" night>
          <Person x={940} y={985} look={ME} mood={t < S(7) ? "shocked" : "love"} t={t} p={pose("phone", { turn: 0.5 })} lookX={0.7} seed={1} />
        </Bedroom>
      </VFrame>
      {t < S(7) && <div style={{ position: "absolute", top: 470, left: 0, right: 0, textAlign: "center" }}>
        <span style={{ display: "inline-block", padding: "14px 34px", borderRadius: 20, background: "#0B0E1A", border: "6px solid #FF4D6D", fontFamily: font, fontWeight: 900, fontSize: 74, color: "#FFFFFF" }}>▶ {views.toLocaleString("en-US")} VIEWS</span>
      </div>}
      {t < S(7) && <Label t={t} at={0.3} y={1300} text="THE CLIP OF YOU" bg="#FFE14A" />}
      <PhoneCard t={t} at={S(7) - 0.1} title="Ivy 💜" top={480} h={720} glow="#FFB3D1">
        <Bubble t={t} at={S(7)}>Meet me tomorrow.</Bubble>
        <Bubble t={t} at={F(7, 0.5)}>Come alone.</Bubble>
      </PhoneCard>
    </AbsoluteFill>
  );
};

// 8-11: her studio. The show is her channel; she doubles the $50,000.
const Screen: React.FC<{ t: number }> = () => (
  <g>
    <text x={420} y={150} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={70} fill="#FFE14A">CASH OR NUMBER?</text>
    <text x={420} y={260} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={58} fill="#FFFFFF">HOSTED BY IVY</text>
  </g>
);
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  const given = t >= F(10, 0.5);
  const cam = cuts(t, [[0, C(1010, 520, 1.45), C(1010, 510, 1.55)], [S(9) - 0.1, C(1180, 520, 2.4), C(1180, 510, 2.6)], [S(10) - 0.1, C(1010, 520, 1.8), C(1010, 510, 1.95)], [S(11) - 0.1, C(840, 520, 2.4), C(840, 510, 2.6)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)">
        <Studio t={t} screen={<Screen t={t} />} cheer={t >= F(10, 0.5)}>
          <Person x={1180} y={985} look={IVY} mood={at<Mood>(t, [[0, "smug"], [S(9), "love"], [S(10), "happy"], [S(11), "laugh"]])} t={t} p={pose(t < S(10) ? "hips" : given ? "cheer" : "holdUp", { turn: -0.5 })} flip lookX={0.7} hold={t >= S(10) && !given ? <Cash n={12} /> : undefined} {...say(t, "IVY")} seed={4} />
          <Person x={840} y={985} look={ME} mood={at<Mood>(t, [[0, "shocked"], [S(9), "nervous"], [F(10, 0.5), "shocked"], [S(11), "love"]])} t={t} p={pose(given ? "holdUp" : "stand", { turn: 0.5 })} lookX={0.7} hold={given ? <Cash n={12} /> : undefined} {...say(t, "YOU")} seed={1} />
        </Studio>
      </VFrame>
      <BigWord t={t} at={F(8, 0.4)} text="HER CHANNEL" c="#FFB3D1" top={420} size={110} />
      {t < S(10) && <Label t={t} at={S(9) + 0.1} y={1300} text="IT WAS A TEST" bg="#FFE14A" />}
      <PlusMoney t={t} at={F(10, 0.6)} text="+$100,000" y={640} />
      <Vote t={t} at={F(10, 0.7)} top={t >= S(11) ? 560 : 360} a={["THE", "$50,000"]} b={["HER", "NUMBER"]} ca="#6BFFA6" cb="#FFB3D1" />
      <Follow t={t} at={S(11)} top={810} />
    </AbsoluteFill>
  );
};

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, raise: Raise, text: Text, twist: Twist };
export const Short: React.FC = () => (
  <VShell titles={{ text: "THAT NIGHT", twist: "THE NEXT DAY" }} timeline={TL} name="number" shots={shots} colors={{ HOST: "#FFE14A", YOU: "#8FB8FF", THEO: "#FFC27A", IVY: "#FFB3D1" }} bg="#1A1040"
    hud={(t) => { const m = keys(t, money()); return <><TopCounter t={t} label={label(t)} value={Math.round(m)} moving={Math.abs(keys(t + 0.05, money()) - m) > 1} />
      <div style={{ position: "absolute", top: 290, left: 0, right: 0, textAlign: "center", fontFamily: font, fontWeight: 700, fontSize: 28, color: "#FFFFFF", opacity: 0.55 }}>@lockedin.animatedstories</div></>; }} />
);
