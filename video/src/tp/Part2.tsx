// The tip series, Part 2 (2026-12-22, vote on Part 1: "cash it"). Back at the bank: you demand the million; Tyler's dad
// refuses ("over my dead body, waiter boy"). The bank phone rings: Walter Price, the grandpa who signed the check:
// "Pay the boy. Every cent." The dad counts it out in front of everyone; you flick Tyler's penny back: "Here's your
// tip, rich boy." Next morning the whole school knows; Mia is suddenly interested; Tyler: "you won't keep it". Twist:
// every phone buzzes: Walter Price is missing, and the last person who saw him is you. Vote: hide the money, or find
// the old man? Script: episodes/tip2/script.json
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/tip2/timeline.json";
import lips from "../../public/tip2/lips.json";
import { ease, pop } from "../ll/kit";
import { keys, Person, pose, walk, YOU, font, Look } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell, Fill } from "../v2/vertical";
import { TopCounter, Follow, Label, PhoneCard, Bubble } from "../v2/shortkit";
import { Restaurant, BankLobby, Table, Counter, CheckProp, BigCheck } from "./sets";
import { Hallway, Crowd } from "../tw/sets";

const TL = timeline as Timeline;
const { S, E, F, say } = lines(TL, lips);
export const DURATION = TL.duration;
const YT = React.createContext(false);

const WAITER: Look = { ...YOU, top: "#F2F2F2", outfit: "apron", under: "#1B1E2B" };
const STUDENT: Look = { ...YOU }; // the next morning: your own clothes
const MIA: Look = { skin: "#C98B62", hair: "#2A1D17", hairStyle: "long", top: "#FF8AB0", outfit: "tee", pants: "#3A4A7A", shoes: "#F2F2F2", iris: "#4A3A2A", lashes: true, freckles: true };
const TYLER: Look = { skin: "#F3CDB0", hair: "#E8C25A", hairStyle: "slick", top: "#7A1E2E", outfit: "jacket", under: "#F2F2F2", pants: "#2A2D3C", shoes: "#5A3A22", iris: "#3F7FB8", tall: 1.08 };
const TDAD: Look = { skin: "#F3CDB0", hair: "#B8A060", hairStyle: "slick", top: "#1E2A44", outfit: "suit", under: "#C9A24A", pants: "#1E2A44", shoes: "#0B0B10", iris: "#3F7FB8", tall: 1.12, glasses: true };
const OLD: Look = { skin: "#E9B694", hair: "#D8D8DE", hairStyle: "bald", beard: "#E8E8EE", top: "#3A3F52", outfit: "coat", under: "#E0D6C2", pants: "#3A3F52", shoes: "#1B1E2B", iris: "#4A6A8A", tall: 0.98 };
// the dad goes pale when his father calls
const PALE: Look = { ...TDAD, skin: "#E8D8CC" };

const Part: React.FC = () => (
  <div style={{ position: "absolute", top: 300, left: 36, padding: "10px 30px", borderRadius: 20, background: "#FFD86B", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 62, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 2</div>
);
const Pill: React.FC<{ t: number; at: number; text: string; top: number; c?: string; size?: number }> = ({ t, at, text, top, c = "#FFE14A", size = 54 }) => t < at ? null : (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", transform: `scale(${Math.min(1, pop(t, at))})` }}>
    <span style={{ padding: "8px 26px", borderRadius: 18, background: "rgba(11,14,26,0.9)", border: `5px solid ${c}`, fontFamily: font, fontWeight: 900, fontSize: size, color: c }}>{text}</span>
  </div>
);
// a stack of $10,000 bricks (world space), n bricks in a pyramid
const Cash: React.FC<{ n: number }> = ({ n }) => (
  <g>{Array.from({ length: n }, (_, i) => {
    const row = i < 5 ? 0 : i < 9 ? 1 : i < 12 ? 2 : 3, col = i < 5 ? i : i < 9 ? i - 5 : i < 12 ? i - 9 : 0;
    const x = -120 + row * 24 + col * 50, y = -18 - row * 18;
    return <g key={i}><rect x={x} y={y} width={46} height={18} rx={3} fill="#5FB878" stroke="#2E6B40" strokeWidth={2} /><rect x={x + 16} y={y} width={12} height={18} fill="#E8D9A0" /></g>;
  })}</g>
);
// the desk phone on the counter, shaking while it rings
const DeskPhone: React.FC<{ t: number; ring: boolean; off?: boolean }> = ({ t, ring, off }) => (
  <g transform={`translate(0 0) rotate(${ring ? Math.sin(t * 60) * 4 : 0})`}>
    <rect x={-40} y={-30} width={80} height={30} rx={8} fill="#D9434F" stroke="#0B0E1A" strokeWidth={3} />
    {!off && <rect x={-46} y={-46} width={92} height={18} rx={9} fill="#B02A35" stroke="#0B0E1A" strokeWidth={3} />}
    {ring && [0, 1].map((k) => <path key={k} d={`M ${-60 - k * 16} ${-56 - k * 10} q -10 20 0 40 M ${60 + k * 16} ${-56 - k * 10} q 10 20 0 40`} stroke="#FFE14A" strokeWidth={5} fill="none" opacity={0.5 + 0.5 * Math.sin(t * 20 + k)} />)}
  </g>
);
const Penny: React.FC<{ t: number; from: number; x0: number; x1: number; y0: number; y1: number }> = ({ t, from, x0, x1, y0, y1 }) => {
  if (t < from) return null;
  const q = Math.min(1, (t - from) / 0.5);
  // after it hits, it drops to the floor
  const drop = Math.max(0, t - from - 0.5);
  return <circle cx={x0 + (x1 - x0) * q + drop * 60} cy={y0 + (y1 - y0) * q - Math.sin(q * Math.PI) * 100 + Math.min(260, drop * drop * 900)} r={9} fill="#C87533" stroke="#7A4420" strokeWidth={3} />;
};

// 0-2: you slam the check on the counter: "Cash it. All 1 million." / "Over my dead body." / catch-up: table 9, the
// signature
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const back = S(2) - 0.1, sig = F(2, 0.55);
  const cam = cuts(t, [[0, C(960, 560, 1.85), C(960, 550, 1.95)], [S(1) - 0.1, C(1130, 450, 2.5), C(1130, 440, 2.7)]], t1);
  const slam = Math.min(1, ease(t, 0, 0.35));
  if (t >= back) {
    const k = Math.min(1, ease(t, sig - 0.2, sig + 0.3)), s = Math.min(1, ease(t, sig + 0.2, sig + 0.4));
    return t < sig ? (
      // last night: the old man leaves table 9; the check under his glass
      <AbsoluteFill>
        <VFrame t={t} cam={cuts(t, [[back, C(960, 560, 1.7), C(960, 550, 1.8)]], t1)} tint="#FFB46A" tintO={0.3}>
          <Restaurant t={t}>
            <Table x={960} y={985} t={t} n={9} />
            <g transform="translate(990 823)"><CheckProp /></g>
            <Person x={1060 + 110 * Math.min(1, ease(t, back, back + 4))} y={985} look={OLD} mood="happy" t={t} p={pose(walk(t), { turn: 0.6 })} lookX={0.4} seed={9} />
          </Restaurant>
        </VFrame>
        <Label t={t} at={back + 0.2} y={1240} text="LAST NIGHT · TABLE 9" bg="#FFD86B" />
      </AbsoluteFill>
    ) : (
      <AbsoluteFill>
        <Fill style={{ background: "radial-gradient(ellipse at 50% 40%, #E6E0D2 0%, #8A8270 90%)" }} />
        <BigCheck k={k} sig={s} rot={-2 + Math.sin(t * 1.4)} />
        <Label t={t} at={sig + 0.4} y={1180} text="TYLER'S GRANDPA · OWNS THE BANK" bg="#FFD86B" />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <BankLobby t={t}>
          <Person x={1110} y={985} look={TDAD} mood={t >= S(1) - 0.1 ? "angry" : "deadpan"} t={t} p={t >= S(1) ? pose("point", { turn: -0.4 }) : pose("hips", { turn: -0.3 })} flip lookX={0.6} {...say(t, "TDAD")} seed={7} />
          <Counter x={1050} y={1000} w={420}><g transform={`translate(-60 ${-4 - 60 * (1 - slam)})`}><CheckProp /></g></Counter>
          <Person x={800} y={985} look={WAITER} mood="determined" t={t} p={pose("reach", { turn: 0.5, y: slam < 1 ? -10 : 0 })} lookX={0.6} {...say(t, "YOU")} seed={1} />
        </BankLobby>
      </VFrame>
      <Part />
    </AbsoluteFill>
  );
};
// 3-5: the bank phone rings; Walter Price on the line; the dad goes pale: "Yes... Dad."
const Call: React.FC<ShotProps> = ({ t, t1 }) => {
  const pick = F(3, 0.85);
  const cam = cuts(t, [[0, C(1050, 560, 1.9), C(1050, 550, 2.0)], [S(4) - 0.1, C(1110, 500, 2.6), C(1110, 485, 2.85)], [S(5) - 0.1, C(1010, 550, 1.9), C(1010, 540, 2.0)]], t1);
  const told = t >= S(5) - 0.1;
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <BankLobby t={t}>
          <Person x={1110} y={985} look={t >= F(4, 0.5) ? PALE : TDAD} mood={told ? "sad" : t >= S(4) ? "shocked" : "angry"} t={t} p={t >= pick ? pose("phone", { turn: -0.2 }) : pose("hips", { turn: -0.4 })} flip lookX={0.3} {...say(t, "TDAD")} seed={7} sweat={t >= S(4)} />
          <Counter x={1050} y={1000} w={420}><g transform="translate(60 -4)"><CheckProp /></g><g transform="translate(-140 0) scale(1.5)"><DeskPhone t={t} ring={t < pick} off={t >= pick} /></g></Counter>
          <Person x={1290} y={985} look={TYLER} mood={t >= S(4) ? "shocked" : "smug"} t={t} p={pose("hips", { turn: -0.3 })} flip lookX={-0.5} seed={5} />
          <Person x={800} y={985} look={WAITER} mood={told ? "smug" : "determined"} t={t} p={pose({ turn: 0.5 })} lookX={0.6} seed={1} />
        </BankLobby>
      </VFrame>
      {t >= S(4) - 0.1 && t < S(5) && <PhoneCard t={t} at={S(4) - 0.1} title="📞 Walter Price · Grandpa" top={300} h={340} glow="#FFD86B">
        <div style={{ fontFamily: font, fontWeight: 900, fontSize: 52, color: "#0B0E1A", textAlign: "center", marginTop: 20 }}>CALLING...</div>
      </PhoneCard>}
      {t >= F(5, 0.3) && <Label t={t} at={F(5, 0.3)} y={1240} text="HIS OWN DAD 😳" bg="#FFD86B" />}
    </AbsoluteFill>
  );
};
// 6-7: the payoff: he counts out the million in front of the whole bank; you flick Tyler's penny back at him
const Pay: React.FC<ShotProps> = ({ t, t1 }) => {
  const flick = F(7, 0.25), hit = flick + 0.5;
  const n = Math.min(13, Math.floor(1 + 12 * Math.min(1, ease(t, S(6), E(6) + 0.3))));
  const cam = cuts(t, [[0, C(1000, 560, 1.5), C(1000, 550, 1.6)], [S(7) - 0.1, C(1000, 560, 1.85), C(1000, 550, 1.95)], [hit, C(1240, 500, 2.7), C(1240, 490, 2.9)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <BankLobby t={t}>
          <Crowd t={t} n={5} x0={420} x1={1560} y={900} s={0.82} phones mood={t >= hit ? "laugh" : "shocked"} seed={4} />
          <Person x={1110} y={985} look={PALE} mood="sad" t={t} p={pose("reach", { turn: -0.2 })} flip lookX={0.6} seed={7} sweat />
          <Counter x={1050} y={1000} w={420}><g transform="translate(20 0)"><Cash n={n} /></g></Counter>
          <Person x={1290} y={985} look={TYLER} mood={t >= hit ? "shocked" : "angry"} t={t} p={t >= hit ? pose({ turn: -0.3, y: 6 }) : pose("hips", { turn: -0.3 })} flip lookX={-0.6} seed={5} />
          <Person x={800} y={985} look={WAITER} mood="smug" t={t} p={t >= flick - 0.3 && t < hit + 0.3 ? pose("holdUp", { turn: 0.4, aR: 70 }) : pose("hips", { turn: 0.4 })} lookX={0.6} {...say(t, "YOU")} seed={1} />
          <Penny t={t} from={flick} x0={880} x1={1290} y0={640} y1={440} />
        </BankLobby>
      </VFrame>
      {t >= hit && <Label t={t} at={hit} y={1240} text="1 PENNY 🪙" bg="#C87533" />}
    </AbsoluteFill>
  );
};
// 8-10: next morning at school: the hallway cheers; Mia; Tyler at his locker
const School: React.FC<ShotProps> = ({ t, t1 }) => {
  const walkIn = Math.min(1, ease(t, S(8) - 0.2, S(8) + 2));
  const cam = cuts(t, [[0, C(900, 720, 1.5), C(960, 720, 1.58)], [S(9) - 0.1, C(950, 670, 1.85), C(950, 660, 1.95)], [S(10) - 0.1, C(1180, 620, 2.3), C(1180, 610, 2.45)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Hallway t={t}>
          <Crowd t={t} n={6} x0={380} x1={1580} y={900} s={0.82} phones cheer={t < S(9)} mood="happy" seed={11} />
          <Person x={1300} y={985} look={TYLER} mood="angry" t={t} p={pose("hips", { turn: -0.4 })} flip lookX={0.6} {...say(t, "TYLER")} seed={5} />
          <Person x={1080} y={985} look={MIA} mood={t >= S(9) ? "love" : "happy"} t={t} p={t >= S(9) ? pose("hips", { turn: -0.3 }) : pose("wave", { turn: -0.3 })} flip lookX={0.6} {...say(t, "MIA")} seed={3} />
          <Person x={460 + 380 * walkIn} y={985} look={STUDENT} mood={t >= S(10) ? "deadpan" : "smug"} t={t} p={walkIn < 1 ? pose(walk(t * 1.2), { turn: 0.6 }) : pose({ turn: 0.5 })} lookX={0.6} seed={1} />
        </Hallway>
      </VFrame>
      {t >= F(8, 0.4) && t < S(9) && <Label t={t} at={F(8, 0.4)} y={1240} text="NEXT MORNING" bg="#FFD86B" />}
    </AbsoluteFill>
  );
};
// 11: every phone buzzes: BREAKING: Walter Price missing; last seen with the waiter at table 9; the hall turns to you
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  const turn = F(11, 0.62);
  const cam = cuts(t, [[0, C(960, 620, 1.5), C(960, 610, 1.6)], [turn, C(840, 520, 2.6), C(840, 505, 2.85)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Hallway t={t}>
          <Crowd t={t} n={6} x0={380} x1={1580} y={900} s={0.82} phones mood="shocked" seed={11} />
          <Person x={1300} y={985} look={TYLER} mood="smug" t={t} p={pose("hips", { turn: -0.4 })} flip lookX={0.6} seed={5} />
          <Person x={1080} y={985} look={MIA} mood="shocked" t={t} p={pose("phone", { turn: -0.3 })} flip lookX={0.6} seed={3} />
          <Person x={840} y={985} look={STUDENT} mood="shocked" t={t} p={pose({ turn: 0.5 })} lookX={t >= turn ? 0 : 0.6} seed={1} sweat={t >= turn} />
        </Hallway>
      </VFrame>
      {t < turn && <PhoneCard t={t} at={S(11) - 0.05} title="🚨 BREAKING NEWS" top={300} h={560} glow="#FF6B6B">
        <Bubble t={t} at={S(11) + 0.3}>Billionaire Walter Price is MISSING</Bubble>
        <Bubble t={t} at={F(11, 0.4)}>Last seen: Le Grand, table 9, with a young waiter 📷</Bubble>
      </PhoneCard>}
      {t >= turn && <Label t={t} at={turn + 0.1} y={1330} text="THE WAITER = YOU" bg="#FF8A8A" />}
    </AbsoluteFill>
  );
};
// 12: the vote, options on screen from the first frame; the hallway staring at you
const End: React.FC<ShotProps> = ({ t, t1 }) => {
  const yt = React.useContext(YT);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(960, 680, 1.5), C(960, 670, 1.62)]], t1)}>
        <Hallway t={t}>
          <Crowd t={t} n={6} x0={380} x1={1580} y={900} s={0.82} phones mood="shocked" seed={11} />
          <Person x={1150} y={985} look={MIA} mood="worried" t={t} p={pose({ turn: -0.3 })} flip lookX={0.6} seed={3} />
          <Person x={820} y={985} look={STUDENT} mood="determined" t={t} p={pose({ turn: 0.3 * Math.sin(t * 1.5) })} lookX={0.6 * Math.sin(t * 1.5)} seed={1} />
        </Hallway>
      </VFrame>
      <div style={{ position: "absolute", top: 1180, left: 50, right: 50, display: "flex", gap: 30, fontFamily: font, fontWeight: 900, transform: `scale(${Math.min(1, pop(t, S(12) - 0.15))})` }}>
        {([["HIDE THE MONEY 💰", "#6BFFA6"], ["FIND THE OLD MAN 👴", "#FFD86B"]] as const).map(([l, c]) => <div key={l} style={{ flex: 1, padding: "22px 10px", borderRadius: 30, background: "rgba(11,14,26,0.92)", border: `6px solid ${c}`, textAlign: "center", fontSize: 54, color: "#FFFFFF", lineHeight: 1.0 }}>{l}</div>)}
      </div>
      <Pill t={t} at={F(12, 0.4)} text={yt ? "WHICH ONE WOULD YOU PICK? 👇" : "LIKE THE COMMENT YOU PICK 👇"} top={1430} c="#FFE14A" size={44} />
      <Follow t={t} at={F(12, 0.5)} text={yt ? "Subscribe for Part 3" : "+ Follow for Part 3"} top={110} />
    </AbsoluteFill>
  );
};

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, call: Call, pay: Pay, school: School, twist: Twist, end: End };
// the HUD: your bank account: $0.00 until the dad counts it out, then up in steps to $1,000,000.00
const money = (t: number) => keys(t, [[S(6), 0], [F(6, 0.3), 250000], [F(6, 0.55), 500000], [F(6, 0.8), 750000], [E(6), 1000000]]);
export const Short: React.FC = () => (
  <VShell titles={{}} timeline={TL} name="tip2" shots={shots} colors={{ YOU: "#7FE3DD", MIA: "#FFB3D9", TYLER: "#FF8A8A", TDAD: "#FFD86B", WALTER: "#C9B8FF" }} bg="#2A1A18"
    hud={(t, scene) => scene === "end" || (scene === "hook" && t >= S(2) - 0.1) || (scene === "call" && t >= S(4) - 0.1 && t < S(5)) || (scene === "twist" && t < F(11, 0.62)) ? null
      : <TopCounter t={t} label="YOUR BANK ACCOUNT" value={money(t)} cents moving={t > S(6) - 0.1 && t < E(6) + 0.2} c={scene === "twist" ? "#FF6B6B" : "#6BFFA6"} />} />
);
export const ShortYT: React.FC = () => <YT.Provider value><Short /></YT.Provider>;
