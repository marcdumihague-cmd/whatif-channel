// GHOST Part 8 (1080x1920): vote B won (buy out the whole restaurant; 92 to 55). Dramatic irony: the viewer sees page 2
// of the contract (the restaurant's $300,000 debt) while you celebrate. Beat map: $90,000 on a restaurant, live; the
// owner's "Deal, kid" (0-1) -> recap (2) -> the new owner's one rule: "Jace, you're out"; "Who's the new owner?"; you, on
// every TV; Zoe: "for me?" (3-7) -> Jace kicked out in front of 5M, but you didn't read page 2 (8) -> the owner: "Good
// luck with the $300,000 of debt" (9) -> A/B vote, both lead on.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/ghost8/timeline.json";
import lips from "../../public/ghost8/lips.json";
import timelineYT from "../../public/ghost8yt/timeline.json";
import lipsYT from "../../public/ghost8yt/lips.json";
import { ease } from "../ll/kit";
import { Person, pose, font, extra, Look } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell, LongCtx } from "../v2/vertical";
import { TopCounter, BigWord, HookCard, Follow, PhoneCard, Label, Vote } from "../v2/shortkit";
import { Bedroom, PhoneUp } from "../tw/sets";
import { ME, ZOE, JACE, Mask } from "../gh/Short";
import { Restaurant, Table, Chair, Live } from "../g7/Short";

const OWNER: Look = { ...extra(5), hair: "#C9C9C9", hairStyle: "slick", top: "#1B1E2B", outfit: "suit", under: "#F2F4F8", skin: "#E0B08A", tall: 1.04 };
const WAITRESS: Look = { ...extra(3), hair: "#2A1D17", hairStyle: "bob", top: "#1B1E2B", outfit: "apron", under: "#FFFFFF", skin: "#C98B62" };

// the wall TV in the restaurant, showing GHOST's live (subject plane, drawn before the people)
const TV: React.FC<{ t: number; y?: number }> = ({ t, y = 430 }) => (
  <g transform={`translate(1010 ${y}) scale(0.8)`}>
    <rect x={-200} y={-120} width={400} height={240} rx={14} fill="#0B0E1A" stroke="#3A3F52" strokeWidth={8} />
    <rect x={-186} y={-106} width={372} height={212} rx={6} fill="#2A2F55" />
    <g transform="translate(-40 10) scale(0.9)"><Mask /></g>
    <rect x={90} y={-96} width={86} height={34} rx={6} fill="#E53935" opacity={0.75 + 0.25 * Math.sin(t * 6)} />
    <text x={133} y={-72} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={24} fill="#FFF">LIVE</text>
    <text x={120} y={70} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={34} fill="#7FE3DD">OWNER</text>
  </g>
);

const make = (TL: Timeline, lp: Parameters<typeof lines>[1], yt: boolean, hook: [string, string] = ["I BOUGHT A WHOLE", "RESTAURANT"], alt = false) => {
const { S, F, say } = lines(TL, lp);
// GHOST's bank: $90,012 -> $12 during line 0; -$299,988 when the debt lands (line 9)
const bank = (t: number) => t < S(9) + 0.6 ? 90012 - Math.round(90000 * ease(t, S(0) + 0.6, S(0) + 2.4)) : 12 - 300000;
const Part: React.FC<{ t: number }> = ({ t }) => React.useContext(LongCtx).on || t > S(1) - 0.1 ? null : (
  <div style={{ position: "absolute", top: 300, left: 50, zIndex: 3, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 8</div>
);

// 0-2: your bedroom, mask on, live: you call the restaurant and buy it
const Call: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(900, 520, 1.9), C(900, 510, 2.05)], [S(1) - 0.1, C(880, 560, 2.0), C(880, 550, 2.15)], [S(2) - 0.1, C(940, 600, 1.7), C(940, 590, 1.85)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} tint="#3A2A7A" tintO={0.12}>
        <Bedroom t={t} clock="8:31" day="FRI" night>
          <g transform="translate(1110 985)"><line x1={0} y1={0} x2={0} y2={-420} stroke="#1B1E2B" strokeWidth={8} /><circle cx={0} cy={-470} r={70} fill="none" stroke="#FFF4D0" strokeWidth={16} /><g transform="translate(0 -440)"><PhoneUp /></g></g>
          <Person x={880} y={985} look={ME} mood="happy" t={t} p={pose(t >= S(2) ? "cheer" : "phone", { turn: 0.4 })} seed={1} face={<Mask />} />
        </Bedroom>
      </VFrame>
      <Live t={t} />
      <HookCard t={t} l1={hook[0]} l2={hook[1]} c="#FF8A8A" until={S(1) - 0.1} top={390} />
      <Part t={t} />
      {t >= S(1) - 0.05 && t < S(2) - 0.05 && <PhoneCard t={t} at={S(1) - 0.05} title="📞 Lumière · Owner" top={430} glow="#E8C46A">
        <div style={{ fontSize: 50, fontWeight: 900, color: "#0B0E1A", marginTop: 14 }}>The whole restaurant</div>
        <div style={{ fontSize: 130, fontWeight: 900, color: "#2E9E5B" }}>$90,000</div>
        <div style={{ fontSize: 42, fontWeight: 800, color: "#6B7390" }}>cash · tonight · SOLD ✅</div>
        <div style={{ marginTop: 16, height: 230, borderRadius: 14, background: "#2A1612", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <div style={{ fontSize: 64, fontWeight: 900, color: "#E8C46A", letterSpacing: 8 }}>LUMIÈRE</div>
          <div style={{ fontSize: 40, fontWeight: 800, color: "#F2E6D0", marginTop: 8 }}>new owner: GHOST 👻</div>
        </div>
      </PhoneCard>}
      {t >= S(2) && <BigWord t={t} at={S(2) + 0.2} text={yt ? "SOLD" : "YOU VOTED B"} c="#FFE14A" top={430} size={130} />}
      {t >= S(2) && <Label t={t} at={F(2, 0.5)} y={1250} text="GHOST · NEW OWNER" bg="#7FE3DD" />}
    </AbsoluteFill>
  );
};

// 3-7: the restaurant. The waitress kicks Jace out; GHOST on the TV; Zoe: "for me?"
const Kick: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1010, 640, 1.5), C(1010, 630, 1.6)], [S(4) - 0.1, C(1010, 660, 1.8), C(1010, 650, 1.95)], [S(5) - 0.1, C(1120, 660, 1.9), C(1120, 650, 2.05)], [S(6) - 0.1, C(1010, 320, 2.5), C(1010, 310, 2.7)], [S(7) - 0.1, C(900, 600, 1.9), C(900, 590, 2.05)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Restaurant t={t}>
          <TV t={t} y={t > S(6) - 0.1 && t < S(7) - 0.1 ? 280 : 430} />
          <Chair x={820} y={1060} /><Chair x={1200} y={1060} />
          <Person x={1010} y={985} look={WAITRESS} mood="deadpan" t={t} p={pose(t >= S(4) && t < S(5) ? "point" : "stand", { turn: 0.3 })} {...say(t, "WAITRESS")} seed={14} />
          <Person x={820} y={1060} look={ZOE} mood={t < S(6) ? "shocked" : "love"} t={t} p={pose("sit", { turn: 0.4 })} {...say(t, "ZOE")} seed={3} shadow={false} />
          <Person x={1200} y={1060} look={JACE} mood={t < S(5) ? "smug" : "angry"} t={t} p={pose("sit", { turn: -0.4 })} flip {...say(t, "JACE")} seed={9} shadow={false} />
          <Table t={t} x={1010} y={1100} />
        </Restaurant>
      </VFrame>
      {t < S(4) && <BigWord t={t} at={F(3, 0.4)} text="ONE RULE" c="#FFE14A" top={430} size={150} />}
      {t >= S(4) && t < S(5) && <Label t={t} at={S(4) + 0.2} y={1250} text="WAITRESS · LUMIÈRE" bg="#E8C46A" />}
      {t >= S(6) && t < S(7) && <Label t={t} at={F(6, 0.4)} y={1250} text="GHOST · LIVE ON EVERY TV" bg="#7FE3DD" />}
      {t >= S(7) && <BigWord t={t} at={F(7, 0.6)} text="FOR ME?" c="#F7A8C8" top={430} size={150} />}
    </AbsoluteFill>
  );
};

// 8-9: Jace walks out; your live cheers; the viewer sees page 2; the owner leaves smiling: $300,000 of debt
const Debt: React.FC<ShotProps> = ({ t, t1 }) => {
  const owner = t >= S(9) - 0.1;
  const out = ease(t, S(8), S(8) + 1.6);
  const cam = cuts(t, [[0, C(1010, 640, 1.5), C(1010, 630, 1.6)], [F(8, 0.45), C(900, 520, 1.9), C(900, 510, 2.05)], [S(9) - 0.1, C(1060, 560, 2.2), C(1060, 550, 2.4)]], t1);
  const home = t >= F(8, 0.45) && !owner;
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} tint={home ? "#3A2A7A" : undefined} tintO={home ? 0.12 : 0}>
        {home ? (
          <Bedroom t={t} clock="8:40" day="FRI" night>
            <Person x={880} y={985} look={ME} mood="laugh" t={t} p={pose("cheer", { turn: 0.4 })} seed={1} face={<Mask />} />
          </Bedroom>
        ) : (
          <Restaurant t={t}>
            <TV t={t} />
            <Chair x={820} y={1060} /><Chair x={1200} y={1060} />
            {owner && <Person x={1180} y={985} look={OWNER} mood="smug" t={t} p={pose("hips", { turn: -0.4 })} flip {...say(t, "OWNER")} seed={21} />}
            <Person x={820} y={1060} look={ZOE} mood="love" t={t} p={pose("sit", { turn: 0.4 })} seed={3} shadow={false} />
            {!owner && <Person x={1200 + out * 500} y={985} look={JACE} mood="angry" t={t} p={pose("stand", { turn: 0.6 })} seed={9} />}
            <Table t={t} x={1010} y={1100} />
          </Restaurant>
        )}
      </VFrame>
      {home && <Live t={t} />}
      {t < F(8, 0.45) && <Label t={t} at={S(8) + 0.2} y={1250} text="JACE · KICKED OUT · 5M WATCHING" bg="#FF8A8A" />}
      {t >= F(8, 0.55) && <div style={{ position: "absolute", top: 430, left: 150, right: 150, padding: "26px 34px", background: "#FBFAF5", border: "5px solid #0B0E1A", borderRadius: 10, fontFamily: font, transform: `rotate(-3deg) scale(${Math.min(1, ease(t, F(8, 0.55), F(8, 0.55) + 0.3))})` }}>
        <div style={{ fontSize: 32, fontWeight: 900, color: "#6B7390", letterSpacing: 3 }}>SALE CONTRACT · PAGE 2</div>
        <div style={{ fontSize: 46, fontWeight: 900, color: "#0B0E1A", marginTop: 10 }}>Buyer takes all debts:</div>
        <div style={{ fontSize: 120, fontWeight: 900, color: "#C8343F" }}>$300,000</div>
        <div style={{ fontSize: 40, fontWeight: 900, color: "#C8343F", border: "4px solid #C8343F", display: "inline-block", padding: "2px 14px", transform: "rotate(-4deg)" }}>NOT READ</div>
      </div>}
    </AbsoluteFill>
  );
};

// 10: the vote, over you, still live, staring at the contract
const End: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(900, 560, 1.9), C(900, 550, 2.1)]], t1)} tint="#3A2A7A" tintO={0.18}>
      <Bedroom t={t} clock="8:42" day="FRI" night>
        <Person x={880} y={985} look={ME} mood="shocked" t={t} p={pose("phone", { turn: 0.4 })} seed={1} face={<Mask />} />
      </Bedroom>
    </VFrame>
    <Vote t={t} at={S(10) + 0.2} a={alt ? ["GHOST'S RESTAURANT", "live every night"] : ["RUN IT LIVE", "every night"]} b={alt ? ["SELL JACE HALF", "the debt comes too"] : ["SELL JACE HALF", "debt included"]} top={360} />
    <Follow t={t} at={F(10, 0.55)} text={yt ? "Subscribe for Part 9" : alt ? "+ Follow · Part 9 tomorrow" : "+ Follow for Part 9"} top={690} />
  </AbsoluteFill>
);

const shots: Record<string, React.FC<ShotProps>> = { hook: Call, recap: Call, kick: Kick, debt: Debt, end: End };
const Short: React.FC = () => (
  <VShell titles={{ kick: "LUMIÈRE" }} timeline={TL} name={yt ? "ghost8yt" : "ghost8"} shots={shots} colors={{ ZOE: "#F7A8C8", YOU: "#7FE3DD", JACE: "#FF8A8A", OWNER: "#E8C46A", WAITRESS: "#F4F6FA" }} bg="#2A1612"
    hud={(t) => { const v = bank(t); return <TopCounter t={t} label="GHOST · BANK" value={Math.abs(v)} unit={v < 0 ? "-$" : "$"} moving={t > S(0) + 0.5 && t < S(0) + 2.5} c={v < 0 ? "#FF6B6B" : "#7FE3DD"} />; }} />
);
return Short;
};
export const Short = make(timeline as Timeline, lips, false);
export const ShortTrial = make(timeline as Timeline, lips, false, ["I SPENT $90,000", "ON A RESTAURANT"]);
export const ShortFollow = make(timeline as Timeline, lips, false, ["BOUGHT IT FOR HER", "NEVER READ PAGE 2"], true);
export const DURATION = (timeline as Timeline).duration;
export const ShortYT = make(timelineYT as Timeline, lipsYT, true);
export const DURATION_YT = (timelineYT as Timeline).duration;
