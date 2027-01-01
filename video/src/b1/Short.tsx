// GHOST account, new Part 1 (1080x1920): "My Crush Doesn't Know I Paid Her Mom's Hospital Bill".
// Tests the element our two hits share (own1, GHOST: "My Crush ... Doesn't Know I'm/Own ..."): a crush who is on
// your side + a secret identity, money as the stake. hotel1/car1 had no crush, lotto1's crush was the villain.
// Her boyfriend takes the credit for your anonymous $80,000; the twist: the donor's note names a 3rd-grade memory
// only you share. Sets: tw Hospital. Cut inside the hook line.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/bill1/timeline.json";
import lips from "../../public/bill1/lips.json";
import { ease } from "../ll/kit";
import { Person, pose, font, extra, Look } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { TopCounter, BigWord, HookCard, Follow, Label, Vote } from "../v2/shortkit";
import { Hospital } from "../tw/sets";
import { ME } from "../ow/Short";
import { JACE } from "../gh/Short";

const TL = timeline as Timeline;
const { S, F, say } = lines(TL, lips);
export const DURATION = TL.duration;

const AVA: Look = { ...extra(6), hair: "#3A2418", hairStyle: "long", top: "#B98FE8", outfit: "jacket", under: "#FFFFFF", lashes: true, skin: "#E8B48E", iris: "#4F86C6", pants: "#2B2F45", shoes: "#F2F4F8" };
const BF: Look = JACE;
const NURSE: Look = { ...extra(8), top: "#4FA3B8", outfit: "tee", pants: "#4FA3B8", hairStyle: "bob", lashes: true };
const CELL = <g transform="rotate(-8)"><rect x={-24} y={-46} width={48} height={86} rx={8} fill="#1B1E2B" /><rect x={-19} y={-40} width={38} height={70} rx={4} fill="#9FD3F0" /></g>;

const Me: React.FC<{ t: number; x?: number; mood?: any; p?: ReturnType<typeof pose>; hold?: React.ReactNode; sweat?: boolean }> = ({ t, x = 820, mood = "neutral", p = pose("stand", { turn: 0.4 }), hold, sweat }) => (
  <Person x={x} y={985} look={ME} mood={mood} t={t} p={p} {...say(t, "YOU")} seed={1} hold={hold} sweat={sweat} />
);
const Ava: React.FC<{ t: number; x?: number; mood?: any; p?: ReturnType<typeof pose>; hold?: React.ReactNode; flip?: boolean; tear?: boolean }> = ({ t, x = 1020, mood = "happy", p = pose("stand", { turn: -0.4 }), hold, flip = true, tear }) => (
  <Person x={x} y={985} look={AVA} mood={mood} t={t} p={p} flip={flip} {...say(t, "AVA")} seed={7} hold={hold} tear={tear} />
);
const Bf: React.FC<{ t: number; x?: number; mood?: any; p?: ReturnType<typeof pose> }> = ({ t, x = 1150, mood = "smug", p = pose("hips", { turn: -0.4 }) }) => (
  <Person x={x} y={985} look={BF} mood={mood} t={t} p={p} flip {...say(t, "BF")} seed={9} />
);
const Card: React.FC<{ t: number; at: number; top?: number; children: React.ReactNode; border?: string }> = ({ t, at, top = 1120, children, border = "#0B0E1A" }) => t < at ? null : (
  <div style={{ position: "absolute", left: 90, right: 90, top, padding: "20px 30px 24px", borderRadius: 34, background: "#FFFFFF", border: `10px solid ${border}`, fontFamily: font, fontWeight: 900, transform: `rotate(-2deg) scale(${Math.min(1, 0.6 + ease(t, at, at + 0.25) * 0.5)})` }}>{children}</div>
);

// 0: he says it to her, arm round her; cut inside the line to you, watching; 1: your phone: the receipt
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(1) - 0.1) {
    const you = t >= F(0, 0.5);
    return (
      <AbsoluteFill>
        <VFrame t={t} cam={you ? cuts(t, [[F(0, 0.5), C(800, 520, 2.2), C(800, 505, 2.4)]], t1) : cuts(t, [[0, C(1080, 540, 1.9), C(1080, 525, 2.05)]], t1)}>
          <Hospital t={t} clock={3}>
            <Me t={t} x={780} mood={you ? "sad" : "neutral"} p={pose("stand", { turn: 0.4 })} />
            <Bf t={t} x={1130} p={pose("hips", { turn: -0.4 })} />
            <Ava t={t} mood="love" p={pose("hug", { turn: 0.4 })} flip={false} x={1040} />
          </Hospital>
        </VFrame>
        <HookCard t={t} l1="HE TOOK CREDIT FOR" l2="MY $80,000" c="#6BFFA6" until={S(1) - 0.1} top={1130} />
        <div style={{ position: "absolute", top: 1020, left: 50, zIndex: 3, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 1</div>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(1) - 0.1, C(800, 520, 2.2), C(800, 505, 2.4)]], t1)}>
        <Hospital t={t} clock={3}><Me t={t} x={780} mood="deadpan" p={pose("phone", { turn: 0.4 })} hold={CELL} /></Hospital>
      </VFrame>
      <Card t={t} at={S(1) + 0.15}>
        <div style={{ fontSize: 34, color: "#6B7390", letterSpacing: 2 }}>PAYMENT SENT · CITY HOSPITAL</div>
        <div style={{ fontSize: 110, color: "#1FA463", lineHeight: 1.05 }}>$80,000</div>
        <div style={{ fontSize: 42, color: "#0B0E1A" }}>FROM: <span style={{ color: "#D9434F" }}>ANONYMOUS</span> (YOU)</div>
      </Card>
    </AbsoluteFill>
  );
};

// 2: your app sold: the counter card; 3: her mom's bill, PAID
const Back: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(3) - 0.1) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(2) - 0.1, C(820, 560, 1.8), C(820, 545, 1.95)]], t1)}>
        <Hospital t={t} clock={3}><Me t={t} x={820} mood="smug" p={pose("phone", { turn: 0.2 })} hold={CELL} /></Hospital>
      </VFrame>
      <Card t={t} at={F(2, 0.3)} top={380}>
        <div style={{ fontSize: 34, color: "#6B7390", letterSpacing: 2 }}>YOUR APP · SOLD</div>
        <div style={{ fontSize: 120, color: "#1FA463", lineHeight: 1.05 }}>$3,000,000</div>
      </Card>
      <Label t={t} at={S(2) + 0.2} y={1250} text="17 · SECRETLY A MILLIONAIRE" bg="#6BFFA6" />
    </AbsoluteFill>
  );
  const paid = t >= F(3, 0.55);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(3) - 0.1, C(980, 600, 1.45), C(980, 590, 1.55)]], t1)}>
        <Hospital t={t} clock={4}><Ava t={t} x={1040} mood={paid ? "shocked" : "cry"} p={pose("holdBoth", { turn: -0.4 })} tear={!paid} /></Hospital>
      </VFrame>
      <Card t={t} at={S(3)} top={370}>
        <div style={{ fontSize: 34, color: "#6B7390", letterSpacing: 2 }}>HER MOM'S HOSPITAL BILL</div>
        <div style={{ fontSize: 110, color: paid ? "#1FA463" : "#D9434F", lineHeight: 1.05, textDecoration: paid ? "line-through" : "none" }}>$80,000</div>
        {paid && <div style={{ fontSize: 56, color: "#1FA463" }}>PAID ✓ · BY ANONYMOUS</div>}
      </Card>
    </AbsoluteFill>
  );
};

// 4: she hugs him; 5: over her shoulder he smirks at you; 6: he laughs at you
const Hug: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(5) - 0.1) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(4) - 0.1, C(1070, 530, 2.0), C(1070, 515, 2.15)]], t1)}>
        <Hospital t={t} clock={5}><Bf t={t} x={1130} p={pose("hips", { turn: -0.4 })} mood="happy" /><Ava t={t} x={1040} mood="love" p={pose("hug", { turn: 0.4 })} flip={false} /></Hospital>
      </VFrame>
      <BigWord t={t} at={F(4, 0.55)} text="I LOVE YOU" c="#FF7FB0" top={420} size={160} />
    </AbsoluteFill>
  );
  if (t < S(6) - 0.1) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(5) - 0.1, C(980, 580, 1.5), C(980, 570, 1.6)]], t1)}>
        <Hospital t={t} clock={5}><Me t={t} x={790} mood="sad" /><Bf t={t} x={1130} p={pose("hips", { turn: -0.4 })} mood="smug" /><Ava t={t} x={1040} mood="love" p={pose("hug", { turn: 0.4 })} flip={false} /></Hospital>
      </VFrame>
      <Label t={t} at={S(5) + 0.2} y={1250} text="ALL THE CREDIT" bg="#FF6B6B" />
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(6) - 0.1, C(990, 560, 1.7), C(990, 545, 1.85)]], t1)}>
        <Hospital t={t} clock={5}><Me t={t} x={790} mood="sad" /><Ava t={t} x={1200} mood="neutral" p={pose("stand", { turn: -0.4 })} /><Bf t={t} x={1090} mood="laugh" p={pose("point", { turn: -0.4 })} /></Hospital>
      </VFrame>
      <BigWord t={t} at={F(6, 0.3)} text="BROKE KID" c="#FF6B6B" top={420} size={160} />
    </AbsoluteFill>
  );
};

// 7: her phone rings; 8: the nurse at the desk; 9: Ava; 10: the note, read out; 11: you; she turns to you
const Call: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(8) - 0.1) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(7) - 0.1, C(1020, 560, 1.8), C(1020, 545, 1.95)]], t1)}>
        <Hospital t={t} clock={6}><Ava t={t} x={1020} mood="worried" p={pose("phone", { turn: -0.2 })} hold={CELL} /><Bf t={t} x={1160} mood="neutral" /></Hospital>
      </VFrame>
      <Label t={t} at={S(7) + 0.2} y={1250} text="CITY HOSPITAL · CALLING" bg="#9FD3F0" />
    </AbsoluteFill>
  );
  if (t < S(9) - 0.1) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(8) - 0.1, C(960, 540, 2.0), C(960, 525, 2.15)]], t1)}>
        <Hospital t={t} clock={6}><Person x={960} y={985} look={NURSE} mood="neutral" t={t} p={pose("phone")} {...say(t, "NURSE")} seed={14} hold={<g transform="rotate(-8)"><rect x={-40} y={-30} width={80} height={60} rx={4} fill="#F7F3EA" stroke="#0B0E1A" strokeWidth={4} /></g>} /></Hospital>
      </VFrame>
      <Label t={t} at={S(8) + 0.2} y={1250} text="THE NURSE" bg="#9FD3F0" />
      <BigWord t={t} at={F(8, 0.35)} text="A NOTE" c="#FFE14A" top={420} size={170} />
    </AbsoluteFill>
  );
  if (t < S(10) - 0.1) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(9) - 0.1, C(1020, 520, 2.2), C(1020, 505, 2.4)]], t1)}>
        <Hospital t={t} clock={6}><Ava t={t} x={1020} mood="nervous" p={pose("phone", { turn: -0.2 })} hold={CELL} /></Hospital>
      </VFrame>
    </AbsoluteFill>
  );
  if (t < S(11) - 0.1) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(10) - 0.1, C(1020, 560, 1.8), C(1020, 545, 1.95)]], t1)}>
        <Hospital t={t} clock={6}><Ava t={t} x={1020} mood="cry" p={pose("phone", { turn: -0.2 })} hold={CELL} tear /><Bf t={t} x={1160} mood="worried" /></Hospital>
      </VFrame>
      <div style={{ position: "absolute", left: 90, right: 90, top: 360, padding: "26px 34px", borderRadius: 10, background: "#FFFBEA", border: "6px solid #C9BEA4", transform: `rotate(-3deg) scale(${Math.min(1, 0.6 + ease(t, S(10) - 0.1, S(10) + 0.2) * 0.5)})`, fontFamily: "cursive", fontSize: 64, color: "#1E2A44", lineHeight: 1.2 }}>
        "For the girl who shared her lunch with me in 3rd grade."
      </div>
    </AbsoluteFill>
  );
  const turn = ease(t, F(11, 0.5), F(11, 0.75));
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={turn > 0 ? cuts(t, [[F(11, 0.5), C(920, 560, 1.75), C(920, 545, 1.9)]], t1) : cuts(t, [[S(11) - 0.1, C(800, 510, 2.3), C(800, 495, 2.5)]], t1)}>
        <Hospital t={t} clock={6}>
          <Me t={t} x={790} mood="nervous" sweat />
          {turn > 0 && <Ava t={t} x={1030} mood="shocked" p={pose("stand", { turn: -0.4 })} />}
          {turn > 0 && <Bf t={t} x={1160} mood="worried" p={pose("stand", { turn: -0.4 })} />}
        </Hospital>
      </VFrame>
      {turn <= 0 && <Label t={t} at={S(11) + 0.2} y={1250} text="3RD GRADE · YOU" bg="#FFE14A" />}
      {turn > 0 && <BigWord t={t} at={F(11, 0.55)} text="SHE KNOWS?" c="#FFE14A" top={420} size={160} />}
    </AbsoluteFill>
  );
};

// 12: the vote rides the last story shot: she looks straight at you
const End: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(920, 590, 1.6), C(920, 580, 1.7)]], t1)}>
      <Hospital t={t} clock={6}>
        <Me t={t} x={790} mood="nervous" sweat />
        <Ava t={t} x={1030} mood="shocked" p={pose("stand", { turn: -0.4 })} />
        <Bf t={t} x={1160} mood="angry" p={pose("stand", { turn: -0.4 })} />
      </Hospital>
    </VFrame>
    <Vote t={t} at={S(12) - 0.1} a={["TELL HER", "it was you"]} b={["LET HER", "figure it out"]} top={330} />
    <Follow t={t} at={F(12, 0.6)} text="+ Follow for Part 2" top={1430} />
  </AbsoluteFill>
);

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, back: Back, hug: Hug, call: Call, end: End };
export const Short: React.FC = () => (
  <VShell titles={{ call: "THEN" }} timeline={TL} name="bill1" shots={shots} colors={{ AVA: "#B98FE8", BF: "#FF6B6B", NURSE: "#9FD3F0", YOU: "#7FE3DD" }} bg="#2A3A40"
    hud={(t) => <TopCounter t={t} label="WHAT I SECRETLY PAID" value={80000} moving={false} c="#6BFFA6" />} />
);
