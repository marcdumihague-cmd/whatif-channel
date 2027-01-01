// Standalone Short for TikTok + YouTube (1080x1920): "My Crush Threw Away a $10 Million Lottery Ticket".
// The whole story with the payoff (user feedback 2026-12-18: the reveal is the video): she calls you broke and throws
// her ticket in your tip jar; it wins; she comes back and asks; her own line comes back ("You said keep your trash.
// So I did."), the security camera proves it, her boyfriend dumps her, you cash it. Ends on "What would you do?",
// no vote (standalone rule 2026-12-20). The claim office opens Monday: closes the "why is he still at work" hole
// a viewer found in lotto1. Store set and people from video/src/lt.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/lotto/timeline.json";
import lips from "../../public/lotto/lips.json";
import { ease } from "../ll/kit";
import { Person, pose, walk, font } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { TopCounter, BigWord, HookCard, Label } from "../v2/shortkit";
import { ME, MIA, CHAD, TICKET, Mart } from "../lt/Short";

const TL = timeline as Timeline;
const { S, F, say } = lines(TL, lips);
export const DURATION = TL.duration;
const NUMS = [7, 14, 22, 31, 45, 9];

const Me: React.FC<{ t: number; mood?: any; p?: ReturnType<typeof pose>; hold?: React.ReactNode; sweat?: boolean }> = ({ t, mood = "neutral", p = pose("stand", { turn: 0.4 }), hold, sweat }) => (
  <Person x={850} y={985} look={ME} mood={mood} t={t} p={p} {...say(t, "YOU")} seed={1} hold={hold} sweat={sweat} />
);
const Mia: React.FC<{ t: number; x?: number; mood?: any; p?: ReturnType<typeof pose>; hold?: React.ReactNode; tear?: boolean }> = ({ t, x = 1070, mood = "neutral", p = pose("stand", { turn: -0.4 }), hold, tear }) => (
  <Person x={x} y={985} look={MIA} mood={mood} t={t} p={p} flip {...say(t, "MIA")} seed={7} hold={hold} tear={tear} />
);
const Chad: React.FC<{ t: number; x?: number; mood?: any; p?: ReturnType<typeof pose> }> = ({ t, x = 1190, mood = "smug", p = pose("hips", { turn: -0.4 }) }) => (
  <Person x={x} y={985} look={CHAD} mood={mood} t={t} p={p} flip {...say(t, "CHAD")} seed={9} />
);
const Quote: React.FC<{ t: number; at: number; tag: string; text: string }> = ({ t, at, tag, text }) => (
  <div style={{ position: "absolute", left: 80, right: 80, top: 380, padding: "22px 30px", borderRadius: 30, background: "#FBF4E2", border: "8px solid #0B0E1A", fontFamily: font, fontWeight: 900, transform: `scale(${Math.min(1, ease(t, at, at + 0.3))}) rotate(2deg)` }}>
    <div style={{ fontSize: 34, color: "#8A6A4C", letterSpacing: 3 }}>{tag}</div>
    <div style={{ fontSize: 64, color: "#0B0E1A", lineHeight: 1.15 }}>{text}</div>
  </div>
);

// 0: she tosses her ticket into your jar; 1: the live draw, every number
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(1) - 0.1) {
    const toss = ease(t, F(0, 0.7), F(0, 0.9));
    return (
      <AbsoluteFill>
        <VFrame t={t} cam={cuts(t, [[0, C(950, 580, 1.6), C(950, 570, 1.7)], [F(0, 0.4), C(1060, 520, 2.3), C(1060, 505, 2.5)]], t1)}>
          <Mart t={t} jar={toss} behind={<Me t={t} mood="sad" />}>
            <Mia t={t} x={1090} mood="smug" p={pose(toss < 0.5 ? "reach" : "hips", { turn: -0.4 })} hold={toss < 0.3 ? TICKET : undefined} />
          </Mart>
        </VFrame>
        <HookCard t={t} l1="SHE THREW AWAY A" l2="$10,000,000 TICKET" c="#6BFFA6" until={S(1) - 0.1} top={1130} />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(1) - 0.1, C(960, 330, 2.2), C(960, 320, 2.4)]], t1)}>
        <Mart t={t} tv="balls" jar={1} />
      </VFrame>
      <BigWord t={t} at={F(1, 0.45)} text="WINNER" c="#6BFFA6" top={1150} size={190} />
    </AbsoluteFill>
  );
};

// 2: you check it (numbers tick), then the claim office: Monday
const Check: React.FC<ShotProps> = ({ t, t1 }) => {
  const ticks = Math.min(6, Math.floor(ease(t, S(2) + 0.2, F(2, 0.5)) * 6.99));
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(2), C(850, 520, 2.3), C(850, 505, 2.5)]], t1)}>
        <Mart t={t} jar={0} behind={<Me t={t} mood={ticks >= 6 ? "happy" : "shocked"} p={pose("holdBoth", { turn: 0.2 })} hold={TICKET} sweat />} />
      </VFrame>
      {t < F(2, 0.55) ? (
        <div style={{ position: "absolute", left: 90, right: 90, top: 1120, padding: "20px 30px 26px", borderRadius: 34, background: "#FFFFFF", border: "10px solid #0B0E1A", fontFamily: font, fontWeight: 900, transform: `rotate(-2deg) scale(${Math.min(1, ease(t, S(2), S(2) + 0.25) * 1.1)})` }}>
          <div style={{ fontSize: 36, color: "#6B7390", letterSpacing: 3 }}>HER TICKET</div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10 }}>
            {NUMS.map((n, i) => <div key={i} style={{ width: 120, height: 120, borderRadius: 60, background: i < ticks ? "#6BFFA6" : "#E8E8F0", border: "6px solid #0B0E1A", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 54, color: "#0B0E1A" }}>{n}</div>)}
          </div>
          <div style={{ fontSize: 44, color: ticks >= 6 ? "#1FA463" : "#0B0E1A", marginTop: 12, textAlign: "center" }}>{ticks >= 6 ? "6 OF 6 · CHECKED 3 TIMES" : `${ticks} OF 6`}</div>
        </div>
      ) : <Label t={t} at={F(2, 0.55)} y={1250} text="CLAIM OFFICE OPENS MONDAY" bg="#FFE14A" />}
    </AbsoluteFill>
  );
};

// 3: Saturday, she walks in with her boyfriend; 4: his close-up
const Back: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(4) - 0.1) {
    const w = ease(t, S(3), F(3, 0.9));
    return (
      <AbsoluteFill>
        <VFrame t={t} cam={cuts(t, [[S(3), C(980, 590, 1.45), C(980, 580, 1.55)]], t1)}>
          <Mart t={t} jar={1} glow={0.6} behind={<Me t={t} mood="nervous" />}>
            <Mia t={t} x={1300 - 230 * w} mood="happy" p={w < 1 ? pose(walk(t, 0.8), { turn: -0.4 }) : pose("stand", { turn: -0.4 })} />
            <Chad t={t} x={1420 - 230 * w} p={w < 1 ? pose(walk(t, 0.8), { turn: -0.4 }) : pose("hips", { turn: -0.4 })} />
          </Mart>
        </VFrame>
        <Label t={t} at={S(3) + 0.2} y={1250} text="HER BOYFRIEND" bg="#9FD3F0" />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(4) - 0.1, C(1140, 530, 1.9), C(1140, 520, 2.05)]], t1)}>
        <Mart t={t} jar={1} glow={0.6} behind={<Me t={t} mood="deadpan" />}>
          <Mia t={t} mood="smug" />
          <Chad t={t} />
        </Mart>
      </VFrame>
      <BigWord t={t} at={F(4, 0.4)} text="BROKE KID" c="#FF6B6B" top={420} size={150} />
    </AbsoluteFill>
  );
};

// 5: the TV news, then the three of them; 6: she leans in, sweet now, pointing at the jar
const News: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < F(5, 0.55)) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(5) - 0.1, C(960, 330, 2.2), C(960, 320, 2.4)]], t1)}>
        <Mart t={t} tv="news" jar={1} />
      </VFrame>
      <Label t={t} at={S(5) + 0.4} y={1150} text="BREAKING" bg="#FF6B6B" />
    </AbsoluteFill>
  );
  const s6 = t >= S(6) - 0.1;
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[F(5, 0.55), C(980, 560, 1.6), C(980, 550, 1.7)], [S(6) - 0.1, C(960, 560, 1.75), C(960, 545, 1.9)]], t1)}>
        <Mart t={t} jar={1} glow={s6 ? 1 : 0.6} behind={<Me t={t} mood={s6 ? "deadpan" : "shocked"} p={pose("stand", { turn: 0.4, head: s6 ? 0 : 10 })} />}>
          <Mia t={t} x={s6 ? 1030 : 1070} mood={s6 ? "love" : "shocked"} p={pose(s6 ? "point" : "stand", { turn: -0.4, head: s6 ? 0 : 10 })} />
          <Chad t={t} mood="shocked" p={pose("stand", { turn: -0.4, head: 10 })} />
        </Mart>
      </VFrame>
      {s6 && <BigWord t={t} at={F(6, 0.55)} text="THE JAR" c="#6BFFA6" top={420} size={170} />}
    </AbsoluteFill>
  );
};

// 7: her own line comes back, ticket up; 8: her close-up, furious; 9: you point at the camera, the replay;
// 10: he dumps her and walks out
const Payoff: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(8) - 0.1) {
    const up = ease(t, S(7), S(7) + 0.6);
    return (
      <AbsoluteFill>
        <VFrame t={t} cam={cuts(t, [[S(7) - 0.1, C(900, 520, 2.1), C(900, 505, 2.3)]], t1)}>
          <Mart t={t} jar={0} behind={<Me t={t} mood={up < 1 ? "deadpan" : "smug"} p={pose(up < 1 ? "hold" : "holdUp", { turn: 0.4 })} hold={TICKET} />}>
            <Mia t={t} x={1050} mood="shocked" p={pose("holdBoth", { turn: -0.4 })} />
          </Mart>
        </VFrame>
        {t < F(7, 0.5) && <Quote t={t} at={S(7)} tag="LAST FRIDAY · HER" text={'"Keep my trash."'} />}
        {t >= F(7, 0.52) && <BigWord t={t} at={F(7, 0.55)} text="SO I DID" c="#6BFFA6" top={420} size={170} />}
      </AbsoluteFill>
    );
  }
  if (t < S(9) - 0.1) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(8) - 0.1, C(1060, 520, 2.1), C(1060, 505, 2.3)]], t1)}>
        <Mart t={t} jar={0} behind={<Me t={t} mood="deadpan" p={pose("hold", { turn: 0.4 })} hold={TICKET} />}>
          <Mia t={t} mood="angry" p={pose("point", { turn: -0.4 })} />
          <Chad t={t} mood="worried" p={pose("stand", { turn: -0.4 })} />
        </Mart>
      </VFrame>
      <BigWord t={t} at={F(8, 0.6)} text="I'LL SUE!" c="#FF6B6B" top={420} size={170} />
    </AbsoluteFill>
  );
  if (t < S(10) - 0.1) {
    const cam = t >= F(9, 0.5);
    return (
      <AbsoluteFill>
        <VFrame t={t} cam={cam ? cuts(t, [[F(9, 0.5), C(960, 330, 2.2), C(960, 320, 2.4)]], t1) : cuts(t, [[S(9) - 0.1, C(880, 520, 2.1), C(880, 505, 2.3)]], t1)}>
          <Mart t={t} tv={cam ? "cam" : "off"} jar={0} behind={<Me t={t} mood="smug" p={pose("holdUp", { turn: 0.4 })} />}>
            <Mia t={t} mood="shocked" p={pose("stand", { turn: -0.4, head: 10 })} />
          </Mart>
        </VFrame>
        {cam && <Label t={t} at={F(9, 0.52)} y={1150} text="SHE THREW IT IN. ON CAMERA." bg="#FFE14A" />}
      </AbsoluteFill>
    );
  }
  const out = ease(t, F(10, 0.55), t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(10) - 0.1, C(1100, 560, 1.75), C(1110, 545, 1.85)]], t1)}>
        <Mart t={t} jar={0} behind={<Me t={t} mood="deadpan" p={pose("hold", { turn: 0.4 })} hold={TICKET} />}>
          <Mia t={t} mood={out > 0 ? "cry" : "shocked"} p={pose("holdBoth", { turn: 0.4 })} tear={out > 0} />
          <Chad t={t} x={1190 + 300 * out} mood="angry" p={out > 0 ? pose(walk(t, 0.8), { turn: 0.4 }) : pose("hips", { turn: -0.4 })} />
        </Mart>
      </VFrame>
      <BigWord t={t} at={F(10, 0.6)} text="WE'RE DONE" c="#FF6B6B" top={420} size={160} />
    </AbsoluteFill>
  );
};

// 11: Monday: you hold the giant check; then the question
const End: React.FC<ShotProps> = ({ t, t1 }) => {
  const k = ease(t, S(11) + 0.1, S(11) + 0.6);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(11) - 0.1, C(880, 600, 1.7), C(880, 590, 1.8)]], t1)}>
        <Mart t={t} jar={0} behind={<Me t={t} mood="laugh" p={pose("cheer", { turn: 0.2 })} />} />
      </VFrame>
      <div style={{ position: "absolute", top: 1030, left: 70, right: 70, padding: "26px 36px 30px", transform: `scale(${0.6 + 0.4 * k}) rotate(-3deg)`, opacity: Math.min(1, k * 2), borderRadius: 24, border: "8px solid #0B0E1A", background: "linear-gradient(160deg, #E8F6EA, #C6E6CE)", fontFamily: font, fontWeight: 900, color: "#0B0E1A" }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 32 }}><span>STATE LOTTERY</span><span>MONDAY</span></div>
        <div style={{ marginTop: 22, fontSize: 30, opacity: 0.7 }}>PAY TO THE ORDER OF</div>
        <div style={{ fontSize: 54, borderBottom: "4px solid #0B0E1A" }}>LEO, THE CASHIER</div>
        <div style={{ marginTop: 16, fontSize: 104 }}>$10,000,000.00</div>
      </div>
    </AbsoluteFill>
  );
};

const win = () => F(1, 0.4);
const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, check: Check, back: Back, tv: News, payoff: Payoff, end: End };
export const Short: React.FC = () => (
  <VShell titles={{ back: "SATURDAY", end: "MONDAY" }} timeline={TL} name="lotto" shots={shots} colors={{ MIA: "#FF7FB0", CHAD: "#9FD3F0", YOU: "#7FE3DD" }} bg="#1E2740"
    hud={(t) => <TopCounter t={t} label="IN MY TIP JAR" value={t < win() ? 3 : Math.round(3 + 10000000 * ease(t, win(), win() + 1.4))} moving={t >= win() && t < win() + 1.4} c={t < win() ? "#FF6B6B" : "#6BFFA6"} />} />
);
