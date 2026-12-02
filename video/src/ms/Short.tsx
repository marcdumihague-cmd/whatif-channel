// Standalone Short for episode 12: "What If You Remembered Every Card?" (1080x1920, ~60 s). Its own story:
// $100 at blackjack -> $41,000 -> banned for life -> the dealer remembers too. Ends: full video on the channel.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/memshort/timeline.json";
import lips from "../../public/memshort/lips.json";
import { pop } from "../ll/kit";
import { keys, Person, pose, Mood, Tag, YOU, THEO, extra, Look } from "../v2/kit";
import { lines, at, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { PlusMoney, TopCounter, BandCard, BigWord } from "../v2/shortkit";
import { T } from "../tw/sets";
import { PlayingCard, CardFan, Polaroid, Shutter, Casino, Blackjack, Chips } from "../me/sets";

const TL = timeline as Timeline;
const { S, E, F, find, say } = lines(TL, lips);
export const DURATION = TL.duration;
const BOSS: Look = { skin: "#C98B62", hair: "#2A1D17", hairStyle: "bald", beard: "#2A1D17", top: "#161A28", outfit: "suit", under: "#B8343C", tall: 1.12, pants: "#161A28", shoes: "#0B0E1A", iris: "#3A2A1A" };
const DEALER: Look = { ...extra(5), outfit: "suit", top: "#1F1F1F", under: "#FFFFFF", lashes: true };
const WARM = { filter: "saturate(1.1)", tint: "#FF9A5A", tintO: 0.18 };

const win1 = find("Hand 1"), hot = find("Then you notice"), bj = find("Blackjack."), theo = find("Bro. Slow down");
const lose = find("So you lose 1 hand"), big = find("41,000 dollars."), boss = find("Sir. Cash out"), pic = find("They take your picture");
const lean = find("On your way out"), dealer = find("Next time, sit"), too = find("She remembers too");
const pays: [number, number][] = [[0, 100], [F(win1, 0.8), 200], [F(bj, 0.75), 500], [F(lose, 0.3), 400], [F(big, 0.1), 41000]];
const total = (t: number) => keys(t, pays.flatMap(([x, v], i) => [[x - 0.01, i ? pays[i - 1][1] : 100], [x + 0.5, v]] as [number, number][]));
const pops = (t: number) => <>
  <PlusMoney t={t} at={pays[1][0]} text="+$100" />
  <PlusMoney t={t} at={pays[2][0]} text="+$300" />
  <PlusMoney t={t} at={pays[3][0]} text="-$100" c="#FF8A8A" />
</>;

// the table: dealer behind it, you (and later Theo) in front; cards on the felt
const Table: React.FC<{ t: number; cards: string[]; chips: number; you: Mood; dealerMood?: Mood; theo?: boolean; children?: React.ReactNode }> = ({ t, cards, chips, you, dealerMood = "neutral", theo, children }) => (
  <Casino t={t}>
    <Blackjack x={960} y={985}>
      {cards.map((v, k) => <g key={k} transform={`translate(${-150 + k * 100} 30) scale(${pop(t, k * 0.15)})`}><PlayingCard v={v} suit={k % 4} rot={(k - 1.5) * 6} s={0.9} /></g>)}
      <g transform="translate(-380 60)"><Chips n={chips} /></g>
    </Blackjack>
    <Person x={1060} y={985} look={DEALER} mood={dealerMood} t={t} p={pose("hold", { turn: -0.2 })} flip {...say(t, "DEALER")} seed={14} cut={-200} />
    {theo && <Person x={480} y={985} look={THEO} mood="worried" t={t} p={pose("facepalm", { turn: 0.5 })} lookX={0.7} {...say(t, "THEO")} seed={2} />}
    <Person x={760} y={985} look={YOU} mood={you} t={t} p={pose("hold", { turn: 0.5 })} lookX={0.7} lookY={0.3} seed={1} />
    {children}
  </Casino>
);

const Hook: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(860, 560, 1.7), C(880, 560, 1.9)], [S(1) - 0.1, C(960, 640, 1.3)]], t1)} {...WARM}>
      <Table t={t} cards={["10", "K", "4", "J"]} chips={3} you={t < S(1) ? "smug" : "determined"} />
    </VFrame>
    {t >= S(1) && <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <g transform="translate(540 760)"><CardFan t={t} at={S(1)} n={13} s={1.5} speed={0.12} /></g>
      <g transform={`translate(540 520) scale(${pop(t, S(1) + 0.2)})`}><rect x={-300} y={-55} width={600} height={100} rx={26} fill="#FFE14A" /><T x={0} y={16} s={52} w={900} c="#0B0E1A">312 CARDS · ALL SEEN</T></g>
    </svg>}
  </AbsoluteFill>
);
const Play: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(910, 700, 1.5), C(910, 700, 1.65)], [S(hot) - 0.1, C(900, 620, 1.3)], [S(bj) - 0.1, C(960, 760, 1.9)], [S(theo) - 0.1, C(560, 560, 1.7), C(560, 550, 1.9)]], t1);
  const cards = t < S(bj) - 0.1 ? ["9", "Q", "10", "7"] : ["A", "K"];
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...WARM}>
        <Table t={t} cards={cards} chips={Math.round(keys(t, [[S(win1), 3], [E(win1), 5], [S(bj), 5], [E(bj), 12]]))} you={at<Mood>(t, [[0, "smug"], [S(hot), "determined"], [S(bj), "laugh"], [S(theo), "smug"]])} theo={t >= S(theo) - 0.1}>
          {t >= S(hot) && t < S(bj) && <Tag t={t} at={S(hot) + 0.4} x={900} y={400} text="TENS LEFT: 40 → BET IT ALL" bg="#FFE14A" size={36} />}
        </Table>
      </VFrame>
      {t >= S(bj) && t < S(theo) - 0.1 && <BigWord t={t} at={S(bj) + 0.05} text="BLACKJACK" c="#FFE14A" top={330} size={150} />}
    </AbsoluteFill>
  );
};
const Fact: React.FC<ShotProps> = ({ t, t0 }) => (
  <BandCard t={t} at={t0 + 0.1}>
    <div style={{ fontSize: 40, color: "#8A6A3C", letterSpacing: 4 }}>NEVADA</div>
    <div style={{ fontSize: 84, color: "#1F7A45", lineHeight: 1.05 }}>COUNTING CARDS:<br />LEGAL</div>
    <div style={{ fontSize: 64, color: "#C2464E", lineHeight: 1.05 }}>GETTING THROWN<br />OUT: ALSO LEGAL</div>
  </BandCard>
);
const Rich: React.FC<ShotProps> = ({ t, t1 }) => {
  const streak = Math.min(9, Math.max(0, Math.floor((t - F(lose, 0.55)) / ((E(lose) - F(lose, 0.55)) / 9)) + 1));
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(860, 620, 1.4), C(880, 620, 1.55)], [S(big) - 0.1, C(760, 700, 1.6)]], t1)} {...WARM}>
        <Table t={t} cards={t < F(lose, 0.5) ? ["10", "6", "K"] : ["A", "Q"]} chips={Math.round(keys(t, [[F(lose, 0.5), 4], [E(big), 40]]))} you={t < F(lose, 0.5) ? "deadpan" : "smug"}>
          {t < F(lose, 0.5) && <Tag t={t} at={S(lose) + 0.3} x={860} y={380} text="LOSE ONE ON PURPOSE" bg="#FF8A8A" size={36} />}
          {t >= F(lose, 0.55) && t < S(big) && <Tag t={t} at={F(lose, 0.55)} x={860} y={380} text={`WIN STREAK: ${streak}`} bg="#6BFFA6" size={44} />}
          {t >= S(big) && <g transform="translate(560 900)"><Chips n={30} c="#1F1F1F" /><g transform="translate(70 0)"><Chips n={26} c="#B8343C" /></g></g>}
        </Table>
      </VFrame>
      {t >= S(big) && <BigWord t={t} at={S(big) + 0.05} text="$41,000" c="#6BFFA6" top={1180} size={190} />}
    </AbsoluteFill>
  );
};
const Boss: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(1180, 520, 2.0), C(1180, 510, 2.3)], [S(pic) - 0.1, C(960, 560, 1.25)]], t1)} {...WARM}>
      <Casino t={t}>
        <Person x={1200} y={985} look={BOSS} mood="angry" t={t} p={pose("point", { turn: -0.5, aR: 80 })} flip lookX={0.7} {...say(t, "BOSS")} seed={9} />
        <Person x={760} y={985} look={YOU} mood={t < S(pic) ? "nervous" : "shocked"} t={t} p={pose(t < S(pic) ? "hold" : "shrug", { turn: 0.5 })} lookX={0.7} seed={1} />
      </Casino>
    </VFrame>
    {t >= S(pic) && <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <g transform="translate(540 560) scale(1.9) translate(-540 -560)"><Polaroid t={t} at={S(pic) + 0.2} x={540} y={900} tx={540} ty={560} label="BANNED" rot={-5}><rect x={-90} y={-100} width={180} height={160} fill="#2A3050" /><circle cx={0} cy={-30} r={40} fill="#F0BE9C" /><path d="M -40 -50 q 40 -45 80 0" fill="#4A2E1F" /></Polaroid></g>
    </svg>}
    <Shutter t={t} at={S(pic) + 0.15} />
  </AbsoluteFill>
);
const Twist: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(960, 580, 1.3)], [S(dealer) - 0.1, C(1000, 500, 2.0), C(1000, 495, 2.2)], [S(too) - 0.1, C(820, 520, 2.3), C(820, 510, 2.6)]], t1)} filter="saturate(0.95)" tint="#3A5FC8" tintO={0.2}>
      <Casino t={t}>
        <Person x={1000} y={985} look={DEALER} mood={t < S(dealer) ? "neutral" : "smug"} t={t} p={pose(t < S(dealer) ? "stand" : "point", { turn: -0.5, aR: 160, eR: -120 })} flip lookX={0.7} {...say(t, "DEALER")} seed={14} />
        <Person x={760} y={985} look={YOU} mood={t < S(too) ? "nervous" : "shocked"} t={t} p={pose({ turn: 0.5 })} lookX={0.7} seed={1} />
        {t >= F(dealer, 0.5) && t < S(too) - 0.1 && <g transform={`translate(1000 340) scale(${pop(t, F(dealer, 0.5))})`}><PlayingCard v="10" suit={0} s={1.1} glow /></g>}
      </Casino>
    </VFrame>
    {t >= S(too) && <BigWord t={t} at={S(too) + 0.05} text="SHE REMEMBERS TOO" c="#B79CFF" top={380} size={86} />}
  </AbsoluteFill>
);
const End: React.FC<ShotProps> = ({ t, t0 }) => (
  <BandCard t={t} at={t0 + 0.1} bg="#11131E">
    <div style={{ fontSize: 92, color: "#FFFFFF", lineHeight: 1.05 }}>HOW MUCH<br />WOULD YOU <span style={{ color: "#FFE14A" }}>WIN?</span></div>
    <div style={{ fontSize: 54, color: "#FFFFFF", lineHeight: 1.1, marginTop: 50, opacity: t > t0 + 2.2 ? 1 : 0 }}>FULL VIDEO ON MY<br /><span style={{ color: "#FF5C5C" }}>YOUTUBE CHANNEL</span></div>
  </BandCard>
);

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, play: Play, fact: Fact, rich: Rich, boss: Boss, twist: Twist, end: End };
export const Short: React.FC = () => (
  <VShell titles={{ play: "HAND 1", rich: "9 IN A ROW", boss: "BUSTED", twist: "THE DEALER" }} timeline={TL} name="memshort" shots={shots} colors={{ THEO: "#FFB37A", YOU: "#7FE3DD", BOSS: "#FF8A8A", DEALER: "#C9B0FF" }} bg="#4A1A2A"
    hud={(t, scene) => <>
      {scene !== "end" && <TopCounter t={t} label="YOUR CHIPS" value={total(t)} moving={Math.abs(total(t + 0.05) - total(t)) > 1} />}
      {pops(t)}
    </>} />
);
