// The $100 series, Part 8 (the vote on Part 7: B, the cash-only guy across town; 1 like + 1 typed vs 1 typed).
// Frame 1: a van's back doors swing open in the middle of the frame, gold light spills out, and Ava: "Cash only. No
// questions. And keep the bag closed." (Part 7's lesson: open on a physical action, not a question.) The deal: 1,200
// rings at $3 = $3,600, the cash brick changes hands ($4,314 -> $714), Theo cheers. Twist: back home a ring in a glass
// of water turns green in 10 seconds; all fake; the guy's number is dead, his last text: "say hi to Max". Ends A crash
// Max's party and get the money back / B go live and tell all 1,700 buyers the truth. Bible: youtube/crush-series.md
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/hundred8/timeline.json";
import lips from "../../public/hundred8/lips.json";
import { pop, ease } from "../ll/kit";
import { keys, Person, pose, YOU, THEO, AVA, HOST, font, Look } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell, Wide } from "../v2/vertical";
import { PlusMoney, TopCounter, BigWord, Vote, Follow, PhoneCard, Bubble, Label } from "../v2/shortkit";
import { PhoneUp, Bedroom, Street } from "../tw/sets";
import { Cartons } from "../h5/Short";

const TL = timeline as Timeline;
const { S, E, F, say } = lines(TL, lips);
export const DURATION = TL.duration;
export const GUY: Look = { ...HOST, top: "#2A2D3C", outfit: "hoodie", hairStyle: "slick", beard: "#17131A", skin: "#D9A07A" };
const night = { filter: "saturate(0.95)", tint: "#3A5FC8", tintO: 0.18 };
const PAY = () => F(3, 0.12);
const money = (t: number) => Math.round(4314 - 3600 * Math.min(1, ease(t, PAY(), PAY() + 0.5)));
const hours = (t: number) => Math.round(keys(t, [[S(1), 30], [E(4), 27], [S(5), 22], [E(7), 20]]));
const GREEN = () => F(5, 0.55);

const Part: React.FC = () => React.useContext(Wide) ? null : ( // the long 16:9 cut has its own chapter cards
  <div style={{ position: "absolute", top: 300, left: 36, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 8</div>
);
const Clock: React.FC<{ t: number }> = ({ t }) => {
  const h = hours(t);
  return <div data-r="" style={{ position: "absolute", top: 308, right: 36, padding: "10px 24px", borderRadius: 18, background: "rgba(11,14,26,0.88)", border: "5px solid #FF6B6B", fontFamily: font, fontWeight: 900, fontSize: 46, color: "#FFFFFF", fontVariantNumeric: "tabular-nums" }}>⏱ <span style={{ color: "#FF6B6B" }}>{h}</span> HOURS LEFT</div>;
};
// the back of a dark van; its doors swing open from `open`, gold light and stacked ring boxes inside
const Van: React.FC<{ t: number; open: number; boxes?: number }> = ({ t, open, boxes = 1 }) => {
  const k = Math.min(1, ease(t, open, open + 0.5));
  return (
    <g>
      <ellipse cx={1060} cy={990} rx={260} ry={18} fill="#000" opacity={0.3} />
      <rect x={850} y={560} width={420} height={400} rx={30} fill="#23263A" />
      <rect x={880} y={600} width={360} height={330} rx={8} fill="#0E0F18" />
      <g opacity={boxes}>{Array.from({ length: 12 }, (_, i) => <g key={i}><rect x={900 + (i % 4) * 82} y={850 - Math.floor(i / 4) * 66} width={72} height={58} rx={6} fill="#C99A62" stroke="#8A6A3C" strokeWidth={3} /><circle cx={936 + (i % 4) * 82} cy={879 - Math.floor(i / 4) * 66} r={10} fill="none" stroke="#FFD34A" strokeWidth={4} /></g>)}</g>
      <rect x={880} y={600} width={360} height={330} fill="#FFD34A" opacity={0.18 * k + 0.05 * Math.sin(t * 5) * k} />
      {/* the two doors fold out to the sides */}
      <rect x={880 - 180 * k} y={600} width={180 * (1 - k * 0.8)} height={330} rx={6} fill="#30344C" stroke="#14151F" strokeWidth={4} />
      <rect x={1060 + 180 * (1 - (1 - k * 0.8)) + 180 * k * 0.2} y={600} width={180 * (1 - k * 0.8)} height={330} rx={6} fill="#30344C" stroke="#14151F" strokeWidth={4} />
      <circle cx={872} cy={940} r={14} fill="#FF4A4A" opacity={0.9} /><circle cx={1248} cy={940} r={14} fill="#FF4A4A" opacity={0.9} />
    </g>
  );
};
const Bag: React.FC = () => (
  <g transform="translate(0 6)"><rect x={-44} y={-26} width={88} height={52} rx={14} fill="#1E2233" stroke="#0B0E1A" strokeWidth={3} /><path d="M -22 -26 Q 0 -50 22 -26" fill="none" stroke="#0B0E1A" strokeWidth={6} /></g>
);
const Brick: React.FC = () => (
  <g><rect x={-46} y={-22} width={92} height={44} rx={5} fill="#5BBF73" stroke="#1E5A2E" strokeWidth={4} /><rect x={-10} y={-22} width={20} height={44} fill="#E9E4D8" /></g>
);
const Lot: React.FC<{ t: number; children: React.ReactNode }> = ({ t, children }) => (
  <Street t={t} light="red" dusk>{children}</Street>
);

// 0: frame 1 = the van doors swing open, gold light; Ava holds the bag
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1010, 700, 1.65), C(1010, 695, 1.8)], [F(0, 0.6), C(900, 600, 2.1), C(900, 595, 2.25)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...night}>
        <Lot t={t}>
          <Van t={t} open={0.2} />
          <Person x={640} y={985} look={YOU} mood="nervous" t={t} p={pose({ turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
          <Person x={770} y={985} look={AVA} mood="determined" t={t} p={pose("holdUp", { turn: -0.3, aR: 70 })} flip lookX={0.7} {...say(t, "AVA")} seed={3} hold={<Bag />} />
        </Lot>
      </VFrame>
      <Part />
    </AbsoluteFill>
  );
};
// 1: the guy steps out of the van; the bag: $4,314; 30 hours left
const Recap: React.FC<ShotProps> = ({ t, t1 }) => {
  const step = Math.min(1, ease(t, S(1), S(1) + 0.8));
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(920, 640, 1.42), C(920, 630, 1.52)]], t1)} {...night}>
        <Lot t={t}>
          <Van t={t} open={-1} />
          <Person x={1060 + 190 * step} y={985} look={GUY} mood="smug" t={t} p={pose({ turn: -0.5 })} flip lookX={0.7} {...say(t, "GUY")} seed={4} />
          <Person x={720} y={985} look={YOU} mood="nervous" t={t} p={pose("holdUp", { turn: 0.5, aR: 70 })} lookX={0.7} {...say(t, "YOU")} seed={1} hold={<Bag />} />
          <Person x={600} y={985} look={AVA} mood="worried" t={t} p={pose({ turn: 0.4 })} lookX={0.7} {...say(t, "AVA")} seed={3} />
        </Lot>
      </VFrame>
      {t >= F(1, 0.45) && <Label t={t} at={F(1, 0.45)} y={1120} text="THE BAG: $4,314" bg="#6BFFA6" />}
      <Clock t={t} />
    </AbsoluteFill>
  );
};
// 2-4: the deal: $3 a ring, the brick of cash crosses over, boxes come out, Theo cheers
const Deal: React.FC<ShotProps> = ({ t, t1 }) => {
  const cross = Math.min(1, ease(t, PAY(), PAY() + 0.7));
  const cam = cuts(t, [[0, C(1150, 560, 2.1), C(1150, 555, 2.25)], [S(3) - 0.1, C(940, 640, 1.42), C(940, 630, 1.5)], [S(4) - 0.1, C(940, 620, 1.55), C(940, 615, 1.65)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...night}>
        <Lot t={t}>
          <Van t={t} open={-1} boxes={1 - Math.min(1, ease(t, F(3, 0.5), F(3, 0.9)))} />
          {t >= F(3, 0.5) && <Cartons x={940} y={985} />}
          <Person x={1250} y={985} look={GUY} mood={t >= PAY() ? "laugh" : "smug"} t={t} p={t < S(3) ? pose("point", { turn: -0.5 }) : pose("holdUp", { turn: -0.5, aR: 80 })} flip lookX={0.7} {...say(t, "GUY")} seed={4} hold={cross >= 1 ? <Brick /> : undefined} />
          {t >= S(4) - 0.3 && <Person x={1110 - 40 * Math.min(1, ease(t, S(4) - 0.3, S(4) + 0.3))} y={985} look={THEO} mood="laugh" t={t} p={pose("cheer", { turn: 0.5 })} lookX={0.7} {...say(t, "THEO")} seed={2} />}
          <Person x={760} y={985} look={YOU} mood={t >= S(4) ? "laugh" : "determined"} t={t} p={pose("reach", { turn: 0.5, aR: 70 })} lookX={0.7} {...say(t, "YOU")} seed={1} hold={cross < 1 && t >= S(3) - 0.2 ? <g transform={`translate(${cross * 300} 0)`}><Brick /></g> : undefined} />
          <Person x={620} y={985} look={AVA} mood={t >= S(4) ? "happy" : "worried"} t={t} p={pose({ turn: 0.4 })} lookX={0.7} {...say(t, "AVA")} seed={3} />
        </Lot>
      </VFrame>
      {t < S(3) && <BigWord t={t} at={F(2, 0.35)} text="$3 A RING" c="#6BFFA6" top={1240} size={130} />}
      <PlusMoney t={t} at={PAY()} text="-$3,600" x={540} y={1250} c="#FF6B6B" />
      {t >= F(3, 0.6) && t < S(4) && <Label t={t} at={F(3, 0.6)} y={1300} text="1,200 RINGS" bg="#FFE14A" />}
      {t > S(2) + 1.4 && <Clock t={t} />}
    </AbsoluteFill>
  );
};
// a glass of water on the desk; the ring drops in and goes green after 10 s
const Glass: React.FC<{ t: number }> = ({ t }) => {
  const drop = S(5) + 0.4, fall = Math.min(1, ease(t, drop, drop + 0.5)), g = Math.min(1, ease(t, GREEN() - 0.3, GREEN() + 0.5));
  const c = `rgb(${Math.round(255 - 160 * g)},${Math.round(211 + 10 * g)},${Math.round(74 + 40 * g)})`;
  return (
    <g>
      <rect x={880} y={860} width={210} height={125} rx={8} fill="#7A5A3C" />
      <path d="M 920 700 L 1050 700 L 1040 860 L 930 860 Z" fill="#BFE4F7" opacity={0.5} stroke="#EAF7FF" strokeWidth={5} />
      <path d="M 924 740 L 1046 740 L 1040 860 L 930 860 Z" fill="#6FC3E8" opacity={0.55} />
      {t >= drop && <g transform={`translate(985 ${660 + fall * 180})`}><circle r={15} fill="none" stroke={c} strokeWidth={7} /><path d="M -8 -14 L 0 -24 L 8 -14 Z" fill="#9FE8FF" stroke="#0B0E1A" strokeWidth={2} /></g>}
      {g > 0 && <circle cx={985} cy={840} r={40 * g} fill="#7BE07B" opacity={0.25 * g} />}
    </g>
  );
};
const Timer: React.FC<{ t: number }> = ({ t }) => {
  const at = S(5) + 0.9; if (t < at) return null;
  const n = Math.min(10, Math.floor((t - at) / Math.max(0.1, (GREEN() - at) / 10)));
  return <div style={{ position: "absolute", top: 520, left: 0, right: 0, textAlign: "center", fontFamily: font, fontWeight: 900, fontSize: 140, color: n >= 10 ? "#7BE07B" : "#FFFFFF", WebkitTextStroke: "10px #0B0E1A", paintOrder: "stroke", fontVariantNumeric: "tabular-nums" }}>0:{String(n).padStart(2, "0")}</div>;
};
// 5-7: back home: the ring test, all fake, the dead number and the last text
const Test: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(985, 760, 2.0), C(985, 755, 2.15)], [S(6) - 0.1, C(1080, 560, 2.2), C(1080, 555, 2.35)], [S(7) - 0.1, C(985, 470, 1.6), C(985, 465, 1.72)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...night}>
        <Bedroom t={t} clock="11:48" day="FRIDAY" night>
          <Cartons x={480} y={985} />
          <Person x={800} y={985} look={YOU} mood={t >= S(7) ? "angry" : t >= GREEN() ? "shocked" : "nervous"} t={t} p={t >= S(7) ? pose("phone", { turn: 0.5 }) : pose({ turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} hold={t >= S(7) ? <PhoneUp /> : undefined} />
          <Person x={1170} y={985} look={AVA} mood={t >= S(6) ? "angry" : t >= GREEN() ? "shocked" : "determined"} t={t} p={t < S(5) + 0.4 ? pose("reach", { turn: -0.5, aR: 70 }) : pose("hips", { turn: -0.5 })} flip lookX={0.7} {...say(t, "AVA")} seed={3} />
          <Glass t={t} />
        </Bedroom>
      </VFrame>
      {t < S(6) && <Timer t={t} />}
      {t >= GREEN() && t < S(6) && <BigWord t={t} at={GREEN()} text="GREEN." c="#7BE07B" top={1300} size={150} />}
      {t >= S(6) && t < S(7) && <BigWord t={t} at={F(6, 0.3)} text="ALL FAKE" c="#FF6B6B" top={430} size={140} />}
      <PhoneCard t={t} at={S(7) + 0.05} title="Cash guy" top={330} h={520} glow="#FF8A8A">
        <Bubble t={t} at={F(7, 0.55)}>say hi to Max 😂</Bubble>
      </PhoneCard>
      {t >= F(7, 0.25) && <Label t={t} at={F(7, 0.25)} y={880} text="NUMBER DISCONNECTED" bg="#FF8A8A" />}
      {t > S(5) + 1.4 && <Clock t={t} />}
    </AbsoluteFill>
  );
};
// 8: the options over the two-shot
const End: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(985, 640, 1.42), C(985, 630, 1.55)]], t1)} {...night}>
      <Bedroom t={t} clock="11:52" day="FRIDAY" night>
        <Cartons x={480} y={985} />
        <Person x={800} y={985} look={YOU} mood="determined" t={t} p={pose({ turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
        <Person x={1170} y={985} look={AVA} mood="angry" t={t} p={pose("hips", { turn: -0.5 })} flip lookX={0.7} {...say(t, "AVA")} seed={3} />
        <Glass t={t + 100} />
      </Bedroom>
    </VFrame>
    <Vote t={t} at={S(8) + 0.2} a={["CRASH MAX'S PARTY", "get our money back"]} b={["TELL THE TRUTH", "live, to all 1,700 buyers"]} />
    <Follow t={t} at={F(8, 0.75)} text="+ Follow for Part 9" top={1250} />
  </AbsoluteFill>
);

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, recap: Recap, deal: Deal, test: Test, end: End };
export const Short: React.FC = () => (
  <VShell titles={{ deal: "THE DEAL", test: "BACK HOME..." }} timeline={TL} name="hundred8" shots={shots} colors={{ THEO: "#FFB37A", YOU: "#7FE3DD", AVA: "#C9B0FF", GUY: "#B8C0D0" }} bg="#2E1F4A"
    hud={(t) => <TopCounter t={t} label="GOAL: $10,000 BY PROM" value={money(t)} moving={t >= PAY() && t < PAY() + 0.6} />} />
);
