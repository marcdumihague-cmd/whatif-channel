// lockedin series "Her Dad Pays Me $1,000 a Day to Secretly Protect My Crush", Part 1 (1080x1920, full screen).
// Built on youtube/playbook.md + the 2026-12-05 lessons: second 0 = you catching a falling sign over Mia while she
// yells at you (dialogue, no narrator premise line); no point/reach poses in close-ups (long-arm bug).
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/bg1/timeline.json";
import lips from "../../public/bg1/lips.json";
import { ease } from "../ll/kit";
import { keys, Person, pose, walk, Mood, Look, font, Bloom } from "../v2/kit";
import { lines, at, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { PlusMoney, TopCounter, BigWord, HookCard, Follow, PhoneCard, Bubble, Label } from "../v2/shortkit";
import { Hallway, Cafeteria, Street, Bedroom } from "../tw/sets";

const TL = timeline as Timeline;
const { S, E, F, say } = lines(TL, lips);
export const DURATION = TL.duration;

const base = { pants: "#2B2F45", shoes: "#F2F4F8", iris: "#6B4A2E" };
const ME: Look = { ...base, skin: "#E9B694", hair: "#B8762E", hairStyle: "messy", top: "#E2513F", outfit: "hoodie" };
const MIA: Look = { ...base, skin: "#F0C2A0", hair: "#A8432A", hairStyle: "long", top: "#5FD3B0", outfit: "jacket", under: "#FFFFFF", lashes: true, iris: "#3E8E6A", pants: "#3A4868", freckles: true };
const DAD: Look = { ...base, skin: "#E0A784", hair: "#3B3B44", hairStyle: "slick", top: "#15161F", outfit: "suit", under: "#F2F4F8", tall: 1.08, pants: "#15161F", shoes: "#0B0C12" };
const BRAD: Look = { ...base, skin: "#D9A07A", hair: "#E2C15A", hairStyle: "slick", top: "#2F5DD0", outfit: "jacket", under: "#F2F4F8", tall: 1.06, pants: "#2E3550" };

const money = (t: number) => keys(t, [[0, 0], [0.35, 0], [0.55, 1000], [F(8, 0.15), 1000], [F(8, 0.6), 9000]]);

// dark sunglasses over the eyes (Person `face`)
const Shades: React.FC = () => (
  <g><rect x={-58} y={-22} width={50} height={28} rx={10} fill="#0B0C12" /><rect x={8} y={-22} width={50} height={28} rx={10} fill="#0B0C12" />
    <rect x={-10} y={-14} width={20} height={6} fill="#0B0C12" /><rect x={-50} y={-18} width={14} height={6} rx={3} fill="#5A6380" /></g>
);
const Cash: React.FC = () => <g transform="rotate(-10)"><rect x={-34} y={-22} width={68} height={40} rx={4} fill="#5FBF6A" stroke="#2C6B34" strokeWidth={4} /><circle r={9} fill="#2C6B34" /></g>;
const Ball: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}><circle r={30} fill="#E8743A" stroke="#0B0E1A" strokeWidth={4} /><path d="M -30 0 H 30 M 0 -30 V 30" stroke="#0B0E1A" strokeWidth={3} /></g>
);
// the hallway banner board, hanging on two ropes; `fall` 0..1 drops it, `caught` holds it at the catch point
const Sign: React.FC<{ x: number; y: number; rot?: number; cut?: boolean }> = ({ x, y, rot = 0, cut }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={-170} y={-50} width={340} height={100} rx={12} fill="#F5C431" stroke="#0B0E1A" strokeWidth={6} />
    <text x={0} y={18} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={54} fill="#0B0E1A">GO TIGERS!</text>
    {cut && <><path d="M -150 -50 L -150 -90 M 150 -50 L 150 -82" stroke="#8A6A3A" strokeWidth={6} /><path d="M -160 -95 L -140 -85 M 140 -87 L 160 -77" stroke="#D9434F" strokeWidth={5} /></>}
  </g>
);
const BlackCar: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={6} rx={300} ry={22} fill="#000" opacity={0.25} />
    <path d="M -280 -60 L -260 -120 L -150 -132 L -90 -205 L 110 -205 L 175 -132 L 270 -118 L 284 -60 Z" fill="#14161F" />
    <path d="M -76 -190 L 6 -190 L 6 -138 L -120 -138 Z M 22 -190 L 100 -190 L 150 -138 L 22 -138 Z" fill="#3A4466" />
    <rect x={250} y={-106} width={30} height={18} rx={6} fill="#FFF1B8" /><Bloom x={280} y={-96} r={140} color="#FFF1B8" o={0.5} />
    {[-170, 170].map((w) => <g key={w}><circle cx={w} cy={-50} r={46} fill="#0B0C12" /><circle cx={w} cy={-50} r={20} fill="#9AA0AE" /></g>)}
    <path d="M -250 -100 L 260 -100" stroke="#5A6380" strokeWidth={3} opacity={0.6} />
  </g>
);
const Part: React.FC<{ t: number }> = ({ t }) => t > S(1) ? null : (
  <div style={{ position: "absolute", top: 225, left: 36, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 1</div>
);

// 0-1: hallway. The sign drops toward Mia, you catch it over your head. "Why are you ALWAYS following me?!"
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const fall = ease(t, 0, 0.35);
  const cam = cuts(t, [[0, C(980, 600, 1.5), C(980, 590, 1.6)], [S(1) - 0.1, C(880, 520, 2.4), C(880, 510, 2.6)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)">
        <Hallway t={t}>
          <Person x={1130} y={985} look={MIA} mood={t < 0.4 ? "shocked" : "angry"} t={t} p={pose(t < 0.4 ? "holdBoth" : "hips", { turn: -0.5 })} flip lookX={0.7} {...say(t, "MIA")} seed={4} />
          <Person x={880} y={985} look={ME} mood={at<Mood>(t, [[0, "shocked"], [0.5, "nervous"], [S(1), "smug"]])} t={t} p={pose(t < S(1) ? "cheer" : "shrug", { turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} sweat={t >= S(1)} />
          {t < S(1) ? <Sign x={900 + 120 * (1 - fall)} y={150 + fall * 270} rot={(1 - fall) * 25} /> : <Sign x={700} y={960} rot={80} />}
        </Hallway>
      </VFrame>
      <Part t={t} />
      <HookCard t={t} l1="PAID $1,000 A DAY" l2="TO PROTECT HER" until={S(1) - 0.1} top={380} />
      <PlusMoney t={t} at={0.45} text="+$1,000" y={1150} />
    </AbsoluteFill>
  );
};

// 2-4: that morning. A black car, Mia's dad in sunglasses, cash. "She can never know."
const Deal: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1000, 590, 1.5), C(1000, 580, 1.6)], [S(3) - 0.1, C(820, 520, 2.4), C(820, 510, 2.6)], [S(4) - 0.1, C(1080, 520, 2.3), C(1080, 510, 2.6)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.05)" tint="#FFC27A" tintO={0.1}>
        <Street t={t} light="green">
          <BlackCar x={1250} y={985} />
          <Person x={1080} y={985} look={DAD} mood={t < S(4) ? "deadpan" : "smug"} t={t} p={pose("hold", { turn: -0.5 })} flip lookX={0.7} hold={<Cash />} face={<Shades />} {...say(t, "DAD")} seed={8} />
          <Person x={820} y={985} look={ME} mood={at<Mood>(t, [[0, "shocked"], [S(3), "nervous"], [S(4), "shocked"]])} t={t} p={pose(t >= S(3) && t < S(4) ? "shrug" : "stand", { turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
        </Street>
      </VFrame>
      <Label t={t} at={S(2) + 0.2} until={S(3) - 0.1} y={1300} text="MIA'S DAD · BILLIONAIRE" />
      <PlusMoney t={t} at={F(2, 0.3)} text="$1,000 / DAY" y={1150} />
      <BigWord t={t} at={F(4, 0.55)} text="SHE CAN NEVER KNOW" c="#FF8A8A" top={420} size={96} />
    </AbsoluteFill>
  );
};

// 5-8: day 9, lunch. Brad throws, you jump in, ball to the face. "I like pain." 9,000 dollars.
const Lunch: React.FC<ShotProps> = ({ t, t1 }) => {
  const throwAt = F(5, 0.75), hit = throwAt + 0.35, fly = ease(t, throwAt, hit), dive = ease(t, throwAt, hit);
  const down = t >= hit && t < S(6);
  const cam = cuts(t, [[0, C(1020, 600, 1.5), C(1020, 590, 1.6)], [S(6) - 0.1, C(1060, 520, 2.4), C(1060, 510, 2.6)], [S(7) - 0.1, C(860, 520, 2.4), C(860, 510, 2.6)], [S(8) - 0.1, C(980, 600, 1.5)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)" tint="#FFC27A" tintO={0.1}>
        <Cafeteria t={t}>
          <Person x={1290} y={985} look={BRAD} mood={t < hit ? "smug" : "laugh"} t={t} p={pose(t < throwAt ? "holdUp" : "cheer", { turn: -0.5 })} flip lookX={0.7} {...say(t, "BRAD")} seed={6} />
          <Person x={1060} y={985} look={MIA} mood={at<Mood>(t, [[0, "neutral"], [throwAt, "shocked"], [S(6), "worried"], [S(7), "laugh"], [S(8), "happy"]])} t={t} p={pose(t >= S(6) && t < S(7) ? "holdBoth" : "stand", { turn: -0.4 })} flip lookX={0.7} {...say(t, "MIA")} seed={4} />
          <g transform={down ? `rotate(-70 ${880} 985)` : ""}>
            <Person x={760 + 120 * dive} y={985} look={ME} mood={at<Mood>(t, [[0, "determined"], [hit, "shocked"], [S(7), "smug"], [S(8), "happy"]])} t={t} p={t < throwAt || t >= S(8) ? pose("stand", { turn: 0.5 }) : t < hit ? pose("cheer", { turn: 0.5, lean: 12 }) : pose("shrug", { turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} shadow={!down} />
          </g>
          {t >= S(7) - 0.1 && <circle cx={880} cy={985 - 470} r={20} fill="#FF6B6B" opacity={0.7} />}
          {t >= throwAt && t < hit + 0.05 && <Ball x={1230 - 330 * fly} y={560 - Math.sin(fly * Math.PI) * 60} r={t * 900} />}
          {t >= hit && t < hit + 0.8 && <Ball x={830 - (t - hit) * 400} y={520 + (t - hit) * 600} r={t * 600} />}
        </Cafeteria>
      </VFrame>
      <Label t={t} at={S(5) + 0.1} until={throwAt} y={1300} text="BRAD" bg="#8FB7FF" />
      <Label t={t} at={F(8, 0.55)} y={1300} text="MOM'S RENT: PAID" bg="#6BFFA6" />
      <PlusMoney t={t} at={F(8, 0.3)} text="+$8,000" y={1150} />
    </AbsoluteFill>
  );
};

// 9-10: walking home. "My dad pays someone to follow me. When I find him, he's done."
const Walk: React.FC<ShotProps> = ({ t, t1 }) => {
  const w = ease(t, S(9) - 0.3, E(10)), dx = -260 * w, moving = w > 0 && w < 1;
  const cam = cuts(t, [[0, C(1050 + dx, 590, 1.5), C(1000 + dx, 580, 1.6)], [S(10) - 0.1, C(850 + dx, 520, 2.4), C(830 + dx, 510, 2.6)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)" tint="#FF9E6B" tintO={0.14}>
        <Street t={t} light="red" dusk>
          <Person x={1180 + dx} y={985} look={MIA} mood={t < S(10) ? "determined" : "angry"} t={t} p={moving ? pose(walk(t), { turn: -0.5 }) : pose("hips", { turn: -0.5 })} flip lookX={0.7} {...say(t, "MIA")} seed={4} />
          <Person x={960 + dx} y={985} look={ME} mood={t < S(10) ? "worried" : "nervous"} t={t} p={moving ? pose(walk(t + 0.3), { turn: -0.5 }) : pose("shrug", { turn: 0.5 })} flip={t < S(10)} lookX={0.7} {...say(t, "YOU")} seed={1} sweat={t >= S(10)} />
        </Street>
      </VFrame>
      <BigWord t={t} at={F(9, 0.7)} text="HE'S DONE." c="#FF8A8A" top={420} size={110} />
    </AbsoluteFill>
  );
};

// 11-14: your room at night. Unknown: "Stop protecting her. Or you're next." The sign's rope was cut. Top comment decides.
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  const flash = t >= S(13) - 0.05 && t < S(14) - 0.1;
  const cam = flash ? C(900, 560, 1.9) : cuts(t, [[0, C(960, 590, 1.6), C(960, 580, 1.8)], [S(14) - 0.1, C(940, 520, 2.4), C(940, 510, 2.7)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter={flash ? "saturate(0.4)" : "saturate(0.95)"} tint={flash ? "#FF4A4A" : "#7FA0FF"} tintO={flash ? 0.2 : 0.12}>
        {flash ? <Hallway t={t}><Sign x={900} y={960} rot={80} cut /></Hallway> : (
          <Bedroom t={t} clock="11:48" day="DAY 9" night>
            <Person x={940} y={985} look={ME} mood={at<Mood>(t, [[0, "neutral"], [S(12), "shocked"], [S(14), "determined"]])} t={t} p={pose(t < S(14) ? "phone" : "stand", { turn: 0.3 })} lookX={0.4} lookY={0.6} {...say(t, "YOU")} seed={1} sweat={t >= S(12)} />
          </Bedroom>
        )}
      </VFrame>
      {t >= F(11, 0.5) && t < S(13) - 0.05 && <PhoneCard t={t} at={F(11, 0.5)} title="Unknown number" top={500} glow="#FF8A8A">
        <Bubble t={t} at={S(12)}>Stop protecting her.</Bubble>
        <Bubble t={t} at={F(12, 0.5)}>Or you're next.</Bubble>
      </PhoneCard>}
      {flash && <Label t={t} at={S(13)} y={1300} text="THE ROPE WAS CUT" bg="#FF8A8A" />}
      {t >= S(14) - 0.1 && <div style={{ position: "absolute", top: 380, left: 60, right: 60, padding: "22px 10px", borderRadius: 30, background: "rgba(11,14,26,0.92)", border: "6px solid #FFE14A", textAlign: "center", fontFamily: font, fontWeight: 900, lineHeight: 1.05 }}>
        <div style={{ fontSize: 80, color: "#FFFFFF" }}>WHAT DO I DO?</div>
        <div style={{ fontSize: 52, color: "#FFE14A", marginTop: 8 }}>TOP COMMENT DECIDES</div>
      </div>}
      <Follow t={t} at={S(14) + 0.4} text="+ Follow for Part 2" />
    </AbsoluteFill>
  );
};

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, deal: Deal, lunch: Lunch, walk: Walk, twist: Twist, end: Twist };
export const Short: React.FC = () => (
  <VShell titles={{ deal: "THAT MORNING", lunch: "DAY 9", walk: "AFTER SCHOOL", twist: "THAT NIGHT" }} timeline={TL} name="bg1" shots={shots} colors={{ MIA: "#7FE8C8", YOU: "#FF9D8A", DAD: "#C9CED8", BRAD: "#8FB7FF", UNKNOWN: "#FF8A8A" }} bg="#1E2A4A"
    hud={(t) => <><TopCounter t={t} label="PAID TO PROTECT HER" value={money(t)} moving={Math.abs(money(t + 0.05) - money(t)) > 1} />
      <div style={{ position: "absolute", top: 205, left: 0, right: 0, textAlign: "center", fontFamily: font, fontWeight: 700, fontSize: 28, color: "#FFFFFF", opacity: 0.55 }}>@lockedin.animatedstories</div></>} />
);
