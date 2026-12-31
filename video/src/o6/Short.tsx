// GHOST account, own series Part 6 (1080x1920): "My Crush's Dad Doesn't Know I Own His Company (Part 6)".
// The vote said A: arrest her dad (602 vs 131); the top comment (56 likes): "ask him if it is really true" first.
// Payoff beat (playbook B): he says "prove it", the fake heir shows the $50,000 transfer with his name, his own Part 4
// line comes back ("You called me a thief on live TV. You're the thief."), Ella turns on him, he is cuffed in front of
// her; then the new problem: bail is $1,000,000, Ella can't pay it, you can. Sets and people from o5 / g5.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/own6/timeline.json";
import lips from "../../public/own6/lips.json";
import timelineYT from "../../public/own6yt/timeline.json";
import lipsYT from "../../public/own6yt/lips.json";
import { ease } from "../ll/kit";
import { Person, pose, walk, font, extra } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell, LongCtx } from "../v2/vertical";
import { TopCounter, BigWord, HookCard, Follow, Label, Vote } from "../v2/shortkit";
import { ME, ELLA } from "../ow/Short";
import { pale, GUARD } from "../o3/Short";
import { Court, Gallery } from "../g5/Short";
import { JUDGE, UNCLE } from "../o5/Short";

const TL = timeline as Timeline, TLY = timelineYT as Timeline;
const IG = lines(TL, lips), YTL = lines(TLY, lipsYT);
// shortcut: module-level cut switch (YT = the TikTok/YouTube cut, no vote card), set by each export before it renders; fine while each render shows one composition
let YT = false;
const cur = () => (YT ? YTL : IG);
const S = (i: number) => cur().S(i), F = (i: number, k: number) => cur().F(i, k);
const say = (t: number, who: string) => cur().say(t, who);
export const DURATION = TL.duration, DURATION_YT = TLY.duration;

const PHONE = <g transform="rotate(-8)"><rect x={-24} y={-46} width={48} height={86} rx={8} fill="#1B1E2B" /><rect x={-19} y={-40} width={38} height={70} rx={4} fill="#6BFFA6" /><text x={0} y={2} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={18} fill="#0B0E1A">$50K</text></g>;
const CUFFS = <g><circle cx={-14} cy={0} r={13} fill="none" stroke="#C9CFE0" strokeWidth={6} /><circle cx={14} cy={0} r={13} fill="none" stroke="#C9CFE0" strokeWidth={6} /></g>;
const BAIL = <g transform="rotate(-4)"><rect x={-44} y={-58} width={88} height={112} rx={4} fill="#F7F3EA" stroke="#0B0E1A" strokeWidth={4} />{[0, 1, 2].map((i) => <rect key={i} x={-32} y={-42 + i * 16} width={64} height={6} fill="#8A8FA3" />)}<text x={0} y={40} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={26} fill="#C8343F">$1M</text></g>;
const BLACKCARD = <g transform="rotate(-12)"><rect x={-46} y={-30} width={92} height={60} rx={8} fill="#111218" stroke="#C9A24A" strokeWidth={4} /><rect x={-34} y={-14} width={18} height={14} rx={3} fill="#C9A24A" /></g>;

const Judge: React.FC<{ t: number; mood?: "neutral" | "deadpan" | "shocked" | "angry"; p?: ReturnType<typeof pose>; hold?: React.ReactNode }> = ({ t, mood = "deadpan", p = pose("stand"), hold }) => (
  <Person x={960} y={830} look={JUDGE} mood={mood} t={t} p={p} {...say(t, "JUDGE")} seed={14} hold={hold} />
);
// the gallery row; her dad is in it only in the hook (dad = true), later his seat is empty
const Crowd: React.FC<{ t: number; phones?: boolean; dad?: React.ReactNode; ella?: React.ReactNode }> = ({ t, phones, dad, ella }) => (
  <Gallery t={t}>
    {[700, 820, 940].map((x, i) => <Person key={x} x={x} y={1010} s={0.92} look={extra(30 + i)} mood={i === 1 ? "shocked" : "neutral"} t={t + i * 0.2} p={pose(phones ? "holdUp" : "sit", { turn: 0.4 })} seed={60 + i} hold={phones ? <g transform="rotate(-8)"><rect x={-24} y={-46} width={48} height={86} rx={8} fill="#1B1E2B" /><rect x={-19} y={-40} width={38} height={70} rx={4} fill="#9FD3F0" /></g> : undefined} cut={1000} />)}
    {ella ?? <Person x={1070} y={1010} s={0.92} look={ELLA} mood="cry" t={t} p={pose("sit", { turn: 0.4 })} seed={3} tear cut={1000} />}
    {dad}
  </Gallery>
);
// you / her dad / the fake heir (cuffed) in front of the bench
const Front: React.FC<{ t: number; you?: React.ReactNode; dad?: React.ReactNode; uncle?: React.ReactNode }> = ({ t, you, dad, uncle }) => (
  <Court t={t} shown={0}>
    {you ?? <Person x={800} y={985} look={ME} mood="determined" t={t} p={pose("stand", { turn: 0.4 })} {...say(t, "YOU")} seed={1} />}
    {dad ?? <Person x={1000} y={985} look={pale(0)} mood="nervous" t={t} p={pose("stand", { turn: -0.3 })} flip {...say(t, "DAD")} seed={5} sweat />}
    {uncle ?? <Person x={1170} y={985} look={UNCLE} mood="angry" t={t} p={pose("holdBoth", { turn: -0.4 })} flip {...say(t, "UNCLE")} seed={21} hold={CUFFS} />}
  </Court>
);

let HOOK: [string, string] = ["HER DAD PAID HIM", "TO STEAL MY $2.4B"];
// 0: her dad on his feet in the back row, begging Ella; 1: the fake heir in cuffs points back at him
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(1) - 0.1) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(1110, 600, 1.75), C(1110, 590, 1.85)], ...(YT ? [[F(0, 0.52), C(1190, 605, 2.4), C(1190, 612, 2.6)] as [number, any, any]] : [])], t1)}>
        <Crowd t={t} dad={<Person x={1210} y={985} s={0.92} look={pale(0.6)} mood="shocked" t={t} p={pose("holdBoth", { turn: -0.4 })} flip {...say(t, "DAD")} seed={5} sweat />} />
      </VFrame>
      <HookCard t={t} l1={HOOK[0]} l2={HOOK[1]} c="#6BFFA6" until={S(1) - 0.1} top={1130} />
      {!React.useContext(LongCtx).on && <div style={{ position: "absolute", top: 1020, left: 50, zIndex: 3, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 6</div>}
    </AbsoluteFill>
  );
  if (YT && t >= F(1, 0.62)) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(1070, 545, 2.5), C(1070, 535, 2.8)]], t1)}>
        <Crowd t={t} ella={<Person x={1070} y={985} s={0.92} look={ELLA} mood="shocked" t={t} p={pose("holdBoth", { turn: 0.3 })} seed={3} tear />} />
      </VFrame>
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(1) - 0.1, C(980, 600, 1.4), C(980, 590, 1.5)]], t1)}>
        <Court t={t} shown={0}>
          <Person x={820} y={985} look={ME} mood="angry" t={t} p={pose("stand", { turn: 0.3 })} seed={1} />
          <Person x={1010} y={985} look={GUARD} mood="deadpan" t={t} p={pose("stand", { turn: -0.3 })} flip seed={31} />
          <Person x={1150} y={985} look={UNCLE} mood="angry" t={t} p={pose("point", { turn: 0.4 })} seed={21} sweat />
        </Court>
      </VFrame>
      <Label t={t} at={S(1) + 0.3} y={1250} text="HE PAID THE FAKE HEIR" bg="#FF6B6B" />
      {!YT && <BigWord t={t} at={F(1, 0.55)} text="HIS OWN DAUGHTER" c="#FFE14A" top={420} size={110} />}
    </AbsoluteFill>
  );
};

// 2: you walk to the front, the vote on screen; 3: two officers bring her dad down to you
const Recap: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(3)) {
    const w = ease(t, S(2), S(2) + 2), k = ease(t, F(2, 0.45), F(2, 0.45) + 0.8), bar = (n: number) => `${Math.round((n / 602) * 100 * k)}%`;
    if (YT && t >= F(2, 0.64)) return (
      <AbsoluteFill>
        <VFrame t={t} cam={cuts(t, [[0, C(1030, 560, 1.72), C(1040, 550, 1.88)]], t1)}>
          <Court t={t} shown={0}>
            <Person x={890} y={985} look={GUARD} mood="deadpan" t={t} p={pose("holdUp", { turn: 0.3 })} seed={31} hold={<g transform={`rotate(${12 * Math.sin(t * 7)}) scale(1.7)`}>{CUFFS}</g>} />
            <Person x={1185} y={985} look={pale(0.6)} mood="shocked" t={t} p={pose("stand", { turn: -0.4 })} flip seed={5} sweat />
          </Court>
        </VFrame>
      </AbsoluteFill>
    );
    return (
      <AbsoluteFill>
        <VFrame t={t} cam={cuts(t, [[S(2), C(860, 580, 1.5), C(920, 565, 1.6)]], t1)}>
          <Court t={t} shown={0}>
            <Person x={700 + 260 * w} y={985} look={ME} mood="determined" t={t} p={w < 1 ? pose(walk(t), { turn: 0.4 }) : pose("hips", { turn: 0.4 })} seed={1} />
          </Court>
        </VFrame>
        {t < F(2, 0.45) && <Label t={t} at={S(2) + 0.3} y={1250} text="16 · SECRETLY OWNS HIS COMPANY" bg="#6BFFA6" />}
        {!YT && t >= F(2, 0.45) && (
          <div style={{ position: "absolute", left: 70, right: 70, top: 380, borderRadius: 40, background: "#FFFFFF", border: "10px solid #0B0E1A", transform: `scale(${Math.min(1, ease(t, F(2, 0.45), F(2, 0.45) + 0.3))}) rotate(-2deg)`, fontFamily: font, fontWeight: 900, padding: "24px 30px" }}>
            <div style={{ fontSize: 38, color: "#6B7390" }}>YOUR VOTE · PART 5</div>
            {([["A  ARREST HER DAD", 602, "#6BFFA6"], ["B  GET ELLA OUT", 131, "#9FD3F0"]] as const).map(([l, n, c]) => (
              <div key={l} style={{ marginTop: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 48, color: "#0B0E1A" }}><span>{l}</span><span>{Math.round(n * k)}</span></div>
                <div style={{ height: 34, borderRadius: 17, background: "#E8E8F0" }}><div style={{ width: bar(n), height: 34, borderRadius: 17, background: c }} /></div>
              </div>
            ))}
            <div style={{ marginTop: 18, fontSize: 40, color: "#C8343F" }}>+ "ASK IF IT'S TRUE" · 56 LIKES</div>
          </div>
        )}
      </AbsoluteFill>
    );
  }
  const w = ease(t, S(3), t1 + 0.2);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(3), C(1000, 590, 1.45), C(1000, 580, 1.55)]], t1)}>
        <Court t={t} shown={0}>
          <Person x={800} y={985} look={ME} mood="determined" t={t} p={pose("hips", { turn: 0.4 })} seed={1} />
          <Person x={1240 - 240 * w} y={985} look={pale(0.2)} mood="nervous" t={t} p={pose(walk(t, 0.6), { turn: -0.4 })} flip seed={5} sweat />
          <Person x={1380 - 240 * w} y={985} look={GUARD} mood="deadpan" t={t} p={pose(walk(t, 0.6), { turn: -0.4 })} flip seed={31} />
        </Court>
      </VFrame>
      <BigWord t={t} at={S(3) + 0.4} text="SAY IT." c="#6BFFA6" top={420} size={170} />
    </AbsoluteFill>
  );
};

// 4: your close-up; 5: his: he gets taller first
const Ask: React.FC<ShotProps> = ({ t, t1 }) => {
  const him = t >= S(5) - 0.1;
  const cam = cuts(t, [[0, C(860, 520, 2.3), C(860, 505, 2.5)], [S(5) - 0.1, C(1010, 520, 2.3), C(1010, 505, 2.5)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Front t={t}
          you={<Person x={800} y={985} look={ME} mood="determined" t={t} p={pose(him ? "stand" : "point", { turn: 0.4 })} {...say(t, "YOU")} seed={1} />}
          dad={<Person x={1000} y={985} look={pale(0)} mood={him ? "smug" : "nervous"} t={t} p={pose(him ? "hips" : "stand", { turn: -0.3 })} flip {...say(t, "DAD")} seed={5} sweat={!him} />} />
      </VFrame>
      {!him && <BigWord t={t} at={F(4, 0.4)} text="IS IT TRUE?" c="#FFE14A" top={420} size={140} />}
      {him && <BigWord t={t} at={F(5, 0.35)} text="PROVE IT" c="#FF6B6B" top={420} size={160} />}
    </AbsoluteFill>
  );
};

// 6: the fake heir holds up his phone, the transfer; 7: her dad drains as the card checks name, bank, signature;
// 8: your Part 4 line; 9: Ella stands up; 10: he reaches for her
const Proof: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(7)) {
    const card = t >= F(6, 0.3);
    return (
      <AbsoluteFill>
        <VFrame t={t} cam={cuts(t, [[S(6), C(1180, 520, 2.2), C(1180, 505, 2.35)]], t1)}>
          <Front t={t} uncle={<Person x={1310} y={985} look={UNCLE} mood="smug" t={t} p={pose("holdUp", { turn: -0.4 })} flip {...say(t, "UNCLE")} seed={21} hold={PHONE} />} />
        </VFrame>
        {card && <Transfer t={t} at={F(6, 0.3)} checks={0} />}
      </AbsoluteFill>
    );
  }
  if (t < S(8)) {
    const drain = ease(t, S(7), F(7, 1));
    const k = (i: number) => (t >= F(7, [0.02, 0.33, 0.66][i]) ? 1 : 0);
    if (YT && t >= F(7, 0.66)) return (
      <AbsoluteFill>
        <VFrame t={t} cam={cuts(t, [[0, C(1000, 580, 1.75), C(1040, 560, 1.95)]], t1)}>
          <Crowd t={t} ella={<Person x={1070} y={985} s={0.92} look={ELLA} mood="shocked" t={t} p={pose("holdBoth", { turn: 0.3 })} seed={3} tear />} />
        </VFrame>
        <Transfer t={t} at={S(7) - 1} checks={3} />
      </AbsoluteFill>
    );
    return (
      <AbsoluteFill>
        <VFrame t={t} cam={cuts(t, [[S(7), C(1010, 540, 2.3), C(1010, 520, 2.6)]], t1)}>
          <Front t={t} dad={<Person x={1000} y={985} look={pale(drain)} mood="shocked" t={t} p={pose("slump", { turn: -0.2 })} flip seed={5} sweat />} />
        </VFrame>
        <Transfer t={t} at={S(7) - 1} checks={k(0) + k(1) + k(2)} />
      </AbsoluteFill>
    );
  }
  if (t < S(9)) {
    const step = ease(t, S(8), S(8) + 0.8);
    return (
      <AbsoluteFill>
        <VFrame t={t} cam={cuts(t, [[S(8), C(920, 560, 1.8), C(930, 545, 2.0)]], t1)}>
          <Front t={t}
            you={<Person x={800 + 60 * step} y={985} look={ME} mood="angry" t={t} p={step < 1 ? pose(walk(t, 0.6), { turn: 0.4 }) : pose("point", { turn: 0.4 })} {...say(t, "YOU")} seed={1} />}
            dad={<Person x={1010} y={985} look={pale(1)} mood="cry" t={t} p={pose("holdBoth", { turn: -0.4, head: -10 })} flip seed={5} sweat tear={t > F(8, 0.6)} />} />
        </VFrame>
        {t < F(8, 0.52) && (
          <div style={{ position: "absolute", left: 80, right: 80, top: 380, padding: "22px 30px", borderRadius: 30, background: "#FBF4E2", border: "8px solid #0B0E1A", fontFamily: font, fontWeight: 900, transform: `scale(${Math.min(1, ease(t, S(8), S(8) + 0.3))}) rotate(2deg)` }}>
            <div style={{ fontSize: 34, color: "#8A6A4C", letterSpacing: 3 }}>PART 4 · LIVE TV</div>
            <div style={{ fontSize: 64, color: "#0B0E1A", lineHeight: 1.15 }}>"He's a thief!"</div>
          </div>
        )}
        {t >= F(8, 0.55) && <BigWord t={t} at={F(8, 0.58)} text="YOU'RE THE THIEF" c="#6BFFA6" top={420} size={110} />}
      </AbsoluteFill>
    );
  }
  if (t < S(10)) {
    const up = ease(t, S(9) - 0.1, S(9) + 0.5);
    return (
      <AbsoluteFill>
        <VFrame t={t} cam={cuts(t, [[S(9) - 0.1, C(1070, 560, 2.2), C(1070, 545, 2.4)]], t1)}>
          <Crowd t={t} ella={<Person x={1070} y={1010 - 25 * up} s={0.92} look={ELLA} mood="angry" t={t} p={pose(up < 1 ? "sit" : "point", { turn: 0.4 })} {...say(t, "ELLA")} seed={3} tear cut={up < 1 ? 1000 : undefined} />} />
        </VFrame>
        <Label t={t} at={S(9) + 0.3} y={1250} text="SHE HEARD EVERYTHING" bg="#FFE14A" />
      </AbsoluteFill>
    );
  }
  if (YT && t >= F(10, 0.78)) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(1070, 560, 2.2), C(1070, 550, 2.3)]], t1)}>
        <Crowd t={t} ella={<Person x={1070} y={985} s={0.92} look={ELLA} mood="angry" t={t} p={pose("hips", { turn: 0.6 })} seed={3} tear />} />
      </VFrame>
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(10) - 0.1, C(1010, 520, 2.3), C(1010, 505, 2.5)]], t1)}>
        <Front t={t} dad={<Person x={1000} y={985} look={pale(1)} mood="cry" t={t} p={pose("reach", { turn: 0.4 })} {...say(t, "DAD")} seed={5} sweat tear />} />
      </VFrame>
      <BigWord t={t} at={F(10, 0.5)} text="FOR US?!" c="#FF6B6B" top={1250} size={150} />
    </AbsoluteFill>
  );
};

// the bank transfer, big: name, bank, signature tick in one by one
const Transfer: React.FC<{ t: number; at: number; checks: number; top?: number }> = ({ t, at, checks, top = 1130 }) => (
  <div style={{ position: "absolute", left: 90, right: 90, top, padding: "14px 34px 18px", borderRadius: 34, background: "#FFFFFF", border: "10px solid #0B0E1A", fontFamily: font, fontWeight: 900, transform: `scale(${Math.min(1, ease(t, at, at + 0.25) * 1.1)}) rotate(-2deg)` }}>
    <div style={{ fontSize: 36, color: "#6B7390", letterSpacing: 3 }}>BANK TRANSFER</div>
    <div style={{ fontSize: 84, color: "#1FA463", lineHeight: 1 }}>$50,000</div>
    {["FROM: RICK DAWSON", "BANK: HIS OWN", "SIGNED: R. DAWSON"].map((l, i) => (
      <div key={l} style={{ fontSize: 40, lineHeight: 1.1, color: i < checks ? "#C8343F" : "#0B0E1A", marginTop: 2 }}>{i < checks ? "✔ " : "· "}{l}</div>
    ))}
  </div>
);

// 11: two officers walk him past Ella, cuffed; then every phone up
const Cuff: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t >= F(11, 0.6)) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[F(11, 0.6), C(960, 600, 1.4), C(960, 590, 1.5)]], t1)}>
        <Crowd t={t} phones ella={<Person x={1070} y={985} s={0.92} look={ELLA} mood="cry" t={t} p={pose("holdBoth", { turn: -0.4 })} flip seed={3} tear />} />
      </VFrame>
      <Label t={t} at={F(11, 0.62)} y={1250} text="IN FRONT OF EVERY CAMERA" bg="#FF6B6B" />
    </AbsoluteFill>
  );
  const out = ease(t, S(11) + 0.3, F(11, 0.6) + 0.5);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(11), C(1000, 560, 1.6), C(1040, 545, 1.7)]], t1)}>
        <Court t={t} shown={0}>
          <Person x={800} y={985} look={ME} mood="deadpan" t={t} p={pose("hips", { turn: 0.4 })} seed={1} />
          <Person x={(YT ? 940 : 960) + 160 * out} y={985} look={GUARD} mood="deadpan" t={t} p={out > 0 ? pose(walk(t, 0.6), { turn: -0.4 }) : pose("stand", { turn: -0.4 })} flip seed={31} />
          <Person x={1080 + 160 * out} y={985} look={pale(1)} mood="cry" t={t} p={out > 0 ? pose(walk(t, 0.6), "holdBoth", { turn: -0.4, head: -14 }) : pose("holdBoth", { turn: -0.4, head: -14 })} flip seed={5} sweat tear hold={CUFFS} />
          <Person x={(YT ? 1235 : 1200) + 160 * out} y={985} look={GUARD} mood="deadpan" t={t} p={out > 0 ? pose(walk(t, 0.6), { turn: -0.4 }) : pose("stand", { turn: -0.4 })} flip seed={32} />
        </Court>
      </VFrame>
      <BigWord t={t} at={S(11) + 0.5} text="CUFFED" c="#FF6B6B" top={420} size={170} />
    </AbsoluteFill>
  );
};

// 12: the judge sets bail; 13: Ella, alone in the row; 14: you, the card in your hand
const Bail: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(13) - 0.1) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(12) - 0.1, C(960, 430, 2.0), C(960, 420, 2.15)]], t1)}>
        <Court t={t} shown={0} bench={<Judge t={t} p={pose("holdUp")} hold={BAIL} />} />
      </VFrame>
      {t >= F(12, 0.25) && (
        <div style={{ position: "absolute", left: 120, right: 120, top: 1180, padding: "18px 20px 24px", borderRadius: 30, background: "#FFFFFF", border: "10px solid #0B0E1A", textAlign: "center", fontFamily: font, fontWeight: 900, transform: `scale(${Math.min(1, ease(t, F(12, 0.25), F(12, 0.25) + 0.25) * 1.15)}) rotate(-2deg)` }}>
          <div style={{ fontSize: 40, color: "#6B7390", letterSpacing: 3 }}>BAIL</div>
          <div style={{ fontSize: 130, color: "#D9434F", lineHeight: 1 }}>$1,000,000</div>
        </div>
      )}
    </AbsoluteFill>
  );
  if (t < S(14) - 0.1) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(13) - 0.1, C(1070, 560, 2.4), C(1070, 545, 2.6)]], t1)}>
        <Crowd t={t} ella={<Person x={1070} y={985} s={0.92} look={ELLA} mood="cry" t={t} p={pose("holdBoth", { turn: -0.2, head: -10 })} {...say(t, "ELLA")} seed={3} tear />} />
      </VFrame>
      <Label t={t} at={S(13) + 0.3} y={1250} text="HER DAD · HER HOUSE · GONE" bg="#9FD3F0" />
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(14) - 0.1, C(860, 465, 2.3), C(860, 450, 2.6)]], t1)}>
        <Front t={t} dad={<g />} uncle={<g />} you={<Person x={800} y={985} look={ME} mood="deadpan" t={t} p={pose("holdUp", { turn: 0.4 })} seed={1} hold={BLACKCARD} />} />
      </VFrame>
      <BigWord t={t} at={S(14) + 0.2} text="BUT YOU DO" c="#6BFFA6" top={420} size={150} />
    </AbsoluteFill>
  );
};

// 15: the vote rides the last story shot: Ella standing alone in the row
const End: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    {YT && t >= F(15, 0.3) ? <VFrame t={t} cam={cuts(t, [[0, C(1010, 520, 2.0), C(1010, 510, 2.1)], [F(15, 0.64), C(980, 560, 1.66), C(980, 550, 1.74)]], t1)}>
      {t < F(15, 0.64)
        ? <Court t={t} shown={0}><Person x={1010} y={985} look={pale(1)} mood="cry" t={t} p={pose("holdBoth", { turn: -0.2, head: -8 })} flip seed={5} sweat tear hold={CUFFS} /><Person x={1200} y={985} look={GUARD} mood="deadpan" t={t} p={pose("stand", { turn: -0.4 })} flip seed={32} /></Court>
        : <Court t={t} shown={0}><Person x={1130} y={985} look={ELLA} mood="cry" t={t} p={pose("holdBoth", { turn: -0.4 })} flip seed={3} tear /><Person x={850} y={985} look={ME} mood="determined" t={t} p={pose("holdUp", { turn: 0.3 })} seed={1} hold={BLACKCARD} /></Court>}
    </VFrame> : <VFrame t={t} cam={cuts(t, [[0, C(1060, 600, 1.6), C(1060, 590, 1.7)]], t1)}>
      <Crowd t={t} ella={<Person x={1070} y={985} s={0.92} look={ELLA} mood="cry" t={t} p={pose("holdBoth", { turn: -0.4 })} flip seed={3} tear />} />
    </VFrame>}
    <Vote t={t} at={S(15) - 0.1} a={["PAY HIS BAIL", "for Ella"]} b={["LEAVE HIM", "in jail"]} top={330} />
    <Follow t={t} at={F(15, 0.6)} text="+ Follow for Part 7" top={1430} />
  </AbsoluteFill>
);

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, recap: Recap, ask: Ask, proof: Proof, cuff: Cuff, bail: Bail, end: End };
const Main: React.FC = () => (
  <VShell titles={{ recap: "PREVIOUSLY", proof: "THE PROOF", bail: "THEN" }} timeline={YT ? TLY : TL} name={YT ? "own6yt" : "own6"} shots={shots} colors={{ ELLA: "#F2B33D", DAD: "#9FD3F0", YOU: "#7FE3DD", JUDGE: "#E9D9A8", UNCLE: "#FF6B6B" }} bg="#2A1E14"
    hud={(t) => <TopCounter t={t} label="WHAT I SECRETLY OWN" value={2400000000} moving={false} c="#6BFFA6" />} />
);
// shortcut: a module-level card, set by each export before it renders; fine while each render shows one composition
export const Short: React.FC = () => { YT = false; HOOK = ["HER DAD PAID HIM", "TO STEAL MY $2.4B"]; return <Main />; };
export const ShortFollow: React.FC = () => { YT = false; HOOK = ["YOU VOTED: ARREST", "BUT FIRST, PROOF"]; return <Main />; };
export const ShortYT: React.FC = () => { YT = true; HOOK = ["HER DAD TRIED TO", "STEAL MY $2.4B"]; return <Main />; };
