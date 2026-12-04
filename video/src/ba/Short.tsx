// Standalone Short: "I Sent My Crush My Bank Balance by Accident" (1080x1920, full screen). Frame 1: the chat with the
// $0.80 screenshot already sent. Reply, a weekend hustle (street, game), then her real bank app at the diner.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/balance/timeline.json";
import lips from "../../public/balance/lips.json";
import { ease } from "../ll/kit";
import { keys, Person, pose, Mood, Tag, YOU, THEO, AVA, extra, font } from "../v2/kit";
import { lines, at, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { PlusMoney, TopCounter, BigWord, HookCard, Vote, Follow, PhoneCard, Bubble } from "../v2/shortkit";
import { Label } from "../v2/shortkit";
import { Bedroom, Street, Cafeteria, LunchTable } from "../tw/sets";
import { Diner, Booth } from "../mi/sets";

const TL = timeline as Timeline;
const { S, E, F, say } = lines(TL, lips);
export const DURATION = TL.duration;
const money = (t: number) => keys(t, [[0, 0.8], [F(4, 0.4), 0.8], [F(4, 0.8), 0.92], [F(6, 0.5), 0.92], [F(6, 0.9), 80.92], [F(7, 0.5), 80.92], [F(7, 0.9), 720.92], [F(9, 0.3), 720.92], [F(9, 0.9), 5200]]);

const Balance: React.FC<{ amount: string; bank?: string }> = ({ amount, bank = "MY BANK" }) => (
  <div style={{ alignSelf: "flex-end", width: "82%", borderRadius: 30, background: "#FFFFFF", border: "4px solid #2F7BF6", padding: "18px 24px", textAlign: "center" }}>
    <div style={{ fontSize: 28, fontWeight: 800, color: "#6B7390", letterSpacing: 3 }}>{bank} · AVAILABLE</div>
    <div style={{ fontSize: 96, fontWeight: 900, color: "#0B0E1A" }}>{amount}</div>
  </div>
);
const Status: React.FC<{ text: string }> = ({ text }) => <div style={{ alignSelf: "flex-end", fontSize: 30, fontWeight: 800, color: "#6B7390", marginTop: -8 }}>{text}</div>;
const Dots: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ alignSelf: "flex-start", padding: "20px 28px", borderRadius: 34, background: "#E2E6F0", display: "flex", gap: 12 }}>
    {[0, 1, 2].map((i) => <div key={i} style={{ width: 20, height: 20, borderRadius: 10, background: "#6B7390", opacity: 0.4 + 0.6 * Math.max(0, Math.sin(t * 8 - i)) }} />)}
  </div>
);

// 0-5: your bedroom at night; the chat on screen: $0.80, Delivered, Seen, typing, her reply, your reply
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(900, 560, 2.2), C(900, 550, 2.4)], [S(3) - 0.1, C(1160, 520, 2.6)], [S(4) - 0.1, C(900, 560, 2.0)], [S(5) - 0.1, C(860, 520, 2.8), C(860, 510, 3.1)]], t1);
  const phoneOn = t < S(3) - 0.1 || (t >= S(4) - 0.1 && t < S(5) + 0.2);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.05)" tint="#5A6BFF" tintO={0.14}>
        <Bedroom t={t} clock="11:48" day="FRI" night>
          {t >= S(3) - 0.1 && <Person x={1160} y={985} look={THEO} mood={t < S(3) ? "shocked" : "laugh"} t={t} p={pose(t >= S(3) ? "facepalm" : "phone", { turn: -0.5 })} flip lookX={0.7} {...say(t, "THEO")} seed={2} />}
          <Person x={860} y={985} look={YOU} mood={at<Mood>(t, [[0, "shocked"], [S(2), "nervous"], [S(4), "shocked"], [F(4, 0.6), "laugh"], [S(5), "smug"]])} t={t} p={pose("phone", { turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
        </Bedroom>
      </VFrame>
      {phoneOn && <PhoneCard t={t} at={0} title="Ava" top={540}>
        <Bubble t={t} at={0} me>bro look at my life</Bubble>
        <Balance amount="$0.80" />
        <Status text={t < F(1, 0.75) ? "Delivered" : "Seen"} />
        {t >= S(2) && t < F(4, 0.2) && <Dots t={t} />}
        <Bubble t={t} at={F(4, 0.2)}>Same. Mine says 12 cents</Bubble>
        <Bubble t={t} at={F(5, 0.2)} me>Wanna fix that? Together?</Bubble>
      </PhoneCard>}
      <HookCard t={t} l1="I SENT MY CRUSH" l2="MY BANK BALANCE" c="#FF8A8A" until={S(1) - 0.1} top={270} />
      {t >= S(1) && t < S(2) && <Label t={t} at={S(1) + 0.1} x={540} y={1430} text="WRONG CHAT" bg="#FF8A8A" />}
    </AbsoluteFill>
  );
};
// 6-9: Saturday sneakers on the street, Sunday stickers at the game, the shared account
const Hustle: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(7) - 0.15) return (
    <AbsoluteFill>
      <VFrame t={t} cam={C(960, 600, 1.5)} filter="saturate(1.1)" tint="#FFC27A" tintO={0.1}>
        <Street t={t} light="green">
          <Person x={1120} y={985} look={AVA} mood="happy" t={t} p={pose("holdUp", { turn: -0.5 })} flip lookX={0.7} seed={3} hold={<g transform="rotate(10)"><rect x={-60} y={-70} width={120} height={60} rx={8} fill="#F2F4F8" stroke="#0B0E1A" strokeWidth={4} /><rect x={-60} y={-40} width={120} height={14} fill="#D9434F" /></g>} />
          <Person x={800} y={985} look={YOU} mood="determined" t={t} p={pose("phone", { turn: 0.5 })} lookX={0.7} seed={1} />
        </Street>
      </VFrame>
      <Label t={t} at={S(6) + 0.2} x={540} y={1300} text="SATURDAY" />
      <Label t={t} at={F(6, 0.7)} x={540} y={1400} text="SOLD: $80" bg="#6BFFA6" />
      <PlusMoney t={t} at={F(6, 0.8)} text="+$80" y={1100} />
    </AbsoluteFill>
  );
  if (t < S(9) - 0.15) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(980, 600, 1.5), C(980, 590, 1.65)], [S(8) - 0.1, C(1160, 520, 2.6), C(1160, 510, 2.9)]], t1)} filter="saturate(1.1)">
        <Cafeteria t={t}>
          {[0, 1].map((i) => <Person key={i} x={560 + i * 140} y={985} look={extra(i + 3)} mood="happy" t={t} p={pose("reach", { turn: 0.5 })} lookX={0.7} seed={20 + i} s={0.95} />)}
          <Person x={1160} y={985} look={AVA} mood={t < S(8) ? "happy" : "laugh"} t={t} p={pose(t < S(8) ? "write" : "cheer", { turn: -0.5 })} flip lookX={0.7} {...say(t, "AVA")} seed={3} />
          <LunchTable x={1000} y={985} />
          {Array.from({ length: 6 }, (_, i) => <rect key={i} x={880 + (i % 3) * 60} y={790 + Math.floor(i / 3) * 0} width={44} height={44} rx={10} fill={["#FF6B9A", "#7FE3DD", "#FFE14A"][i % 3]} stroke="#0B0E1A" strokeWidth={3} transform={`rotate(${(i * 17) % 20 - 10} ${902 + (i % 3) * 60} 812)`} />)}
          <Person x={860} y={985} look={YOU} mood="laugh" t={t} p={pose("holdUp", { turn: 0.5 })} lookX={0.7} seed={1} />
        </Cafeteria>
      </VFrame>
      <Label t={t} at={S(7) + 0.2} x={540} y={1300} text="SUNDAY · AT THE GAME" />
      <Label t={t} at={F(7, 0.4)} x={540} y={1400} text="HER STICKERS · $5 EACH" bg="#FFB3C8" />
      <PlusMoney t={t} at={F(7, 0.85)} text="+$640" y={1100} />
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={C(960, 580, 1.6)} filter="saturate(1.15)">
        <Street t={t} light="green">
          <Person x={1100} y={985} look={AVA} mood="laugh" t={t} p={pose("cheer", { turn: -0.5 })} flip lookX={0.7} seed={3} />
          <Person x={820} y={985} look={YOU} mood="laugh" t={t} p={pose("cheer", { turn: 0.5 })} lookX={0.7} seed={1} />
        </Street>
      </VFrame>
      <Label t={t} at={S(9) + 0.1} x={540} y={1300} text="2 WEEKS LATER" />
      <BigWord t={t} at={F(9, 0.6)} text="$5,200" c="#6BFFA6" top={420} size={180} />
    </AbsoluteFill>
  );
};
// 10-14: the diner; her phone lights up: $84,000. "You said 12 cents!" The vote rides the last shot.
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(960, 600, 1.5), C(980, 640, 1.9)], [S(12) - 0.1, C(820, 520, 2.8)], [S(13) - 0.1, C(1120, 520, 2.8), C(1120, 510, 3.1)], [S(14) - 0.1, C(960, 600, 1.5)]], t1);
  const glow = t >= S(10) + 0.2;
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)" tint="#FFB3C8" tintO={t >= S(13) ? 0.14 : 0}>
        <Diner t={t}>
          <Booth x={1180} y={985} flip />
          <Person x={1120} y={1060} look={AVA} mood={t < S(12) ? "neutral" : t < S(13) ? "nervous" : "love"} t={t} p={pose("sit", { turn: -0.4 })} flip shadow={false} {...say(t, "AVA")} seed={3} />
          <Person x={820} y={1060} look={YOU} mood={t < S(11) ? "happy" : t < S(14) ? "shocked" : "love"} t={t} p={pose(t >= S(12) && t < S(13) ? "point" : "sit", { turn: 0.4 })} shadow={false} {...say(t, "YOU")} seed={1} />
          <rect x={760} y={830} width={420} height={26} rx={8} fill="#D9434F" /><rect x={950} y={856} width={40} height={130} fill="#8A8F99" />
          <rect x={990} y={812} width={60} height={20} rx={4} fill={glow ? "#BFE4F7" : "#1B1E2B"} stroke="#0B0E1A" strokeWidth={3} />
          {glow && <circle cx={1020} cy={822} r={60} fill="#BFE4F7" opacity={0.35} />}
        </Diner>
      </VFrame>
      {t >= F(10, 0.5) && t < S(12) - 0.1 && <PhoneCard t={t} at={F(10, 0.5)} title="Ava's bank">
        <div style={{ textAlign: "center", marginTop: 60, fontSize: 34, fontWeight: 800, color: "#6B7390", letterSpacing: 3 }}>AVAILABLE BALANCE</div>
        <div style={{ textAlign: "center", fontSize: 130, fontWeight: 900, color: "#0B0E1A" }}>${Math.round(84000 * Math.min(1, ease(t, S(11), F(11, 0.7)))).toLocaleString("en-US")}</div>
        <div style={{ textAlign: "center", fontSize: 32, fontWeight: 800, color: "#3BA55C" }}>Sticker shop · +$2,140 this week</div>
      </PhoneCard>}
      {t >= S(12) && t < S(13) && <BigWord t={t} at={S(12) + 0.1} text="12 CENTS?!" c="#FF8A8A" top={420} size={120} />}
      <Vote t={t} at={S(14) - 0.1} a={["MAD"]} b={["FLATTERED"]} ca="#FF8A8A" cb="#FFB3C8" />
      <Follow t={t} at={S(14) + 0.3} />
    </AbsoluteFill>
  );
};

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, reply: Hook, hustle: Hustle, twist: Twist, end: Twist };
export const Short: React.FC = () => (
  <VShell titles={{ hustle: "THE WEEKEND", twist: "THEN..." }} timeline={TL} name="balance" shots={shots} colors={{ THEO: "#FFB37A", YOU: "#7FE3DD", AVA: "#C9B0FF" }} bg="#1E2A4A"
    hud={(t) => <TopCounter t={t} label={t < S(5) ? "MY BANK BALANCE" : "OUR MONEY"} value={money(t)} cents={money(t) < 100} moving={Math.abs(money(t + 0.05) - money(t)) > 0.001} />} />
);
