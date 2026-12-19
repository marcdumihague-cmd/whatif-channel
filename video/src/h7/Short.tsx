// The $100 series, Part 7 (the vote on Part 6, likes: B 15 / A 4: say no to the $8,000, take 1,200 more orders).
// Frame 1: Ava, "You said no to 8,000 dollars? For my brand?" while the orders counter jumps 500 -> 1,700. One-line
// recap + stake (the rings cost $10,800 in 48 hours, you have $114), a "HOURS LEFT" clock running 48 -> 30 through the
// middle (Part 6's running clock: 59% watch), the street sale (console, bike, sneakers, chain: $2,314), Ava's $2,000.
// Twist: the supplier cancels, its new owner is Max's dad; Ava: "Then we make them ourselves." Ends A make 1,200 rings
// by hand in 30 hours / B buy from a cash-only guy across town tonight. Bible: youtube/crush-series.md
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/hundred7/timeline.json";
import lips from "../../public/hundred7/lips.json";
import { pop, ease } from "../ll/kit";
import { keys, Person, pose, YOU, THEO, AVA, font } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell, Wide } from "../v2/vertical";
import { PlusMoney, TopCounter, BigWord, Vote, Follow, PhoneCard, Bubble, Label } from "../v2/shortkit";
import { PhoneUp, Bedroom, Street } from "../tw/sets";
import { Cartons } from "../h5/Short";

const TL = timeline as Timeline;
const { S, E, F, say } = lines(TL, lips);
export const DURATION = TL.duration;
// the four sales (line 3), then Ava's savings (line 5)
const SALES: [number, number, string][] = [[0.08, 300, "CONSOLE"], [0.3, 900, "BIKE"], [0.52, 600, "SNEAKERS"], [0.76, 400, "GOLD CHAIN"]];
const saleAt = (i: number) => F(3, SALES[i][0]);
const cashAt = () => F(5, 0.35);
const money = (t: number) => {
  let m = 114;
  SALES.forEach(([, v], i) => { m += v * Math.min(1, ease(t, saleAt(i), saleAt(i) + 0.35)); });
  return Math.round(m + 2000 * Math.min(1, ease(t, cashAt(), cashAt() + 0.5)));
};
const moving = (t: number) => SALES.some((_, i) => t >= saleAt(i) && t < saleAt(i) + 0.4) || (t >= cashAt() && t < cashAt() + 0.6);
const hours = (t: number) => Math.round(keys(t, [[S(4), 48], [F(4, 0.85), 30]]));

const Part: React.FC = () => React.useContext(Wide) ? null : ( // the long 16:9 cut has its own chapter cards
  <div style={{ position: "absolute", top: 300, left: 36, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 7</div>
);
const pill = (border: string): React.CSSProperties => ({ position: "absolute", top: 308, right: 36, padding: "10px 24px", borderRadius: 18, background: "rgba(11,14,26,0.88)", border: `5px solid ${border}`, fontFamily: font, fontWeight: 900, fontSize: 46, color: "#FFFFFF", fontVariantNumeric: "tabular-nums" });
// frame 1: the orders jump 500 -> 1,700
const Orders: React.FC<{ t: number }> = ({ t }) => {
  const n = Math.round(keys(t, [[0.3, 500], [0.9, 1700]]));
  return <div style={{ ...pill("#6BFFA6"), transform: `scale(${t >= 0.3 && t < 1.1 ? 1 + 0.12 * Math.sin((t - 0.3) * 8) : 1})` }}>ORDERS <span style={{ color: "#6BFFA6" }}>{n.toLocaleString("en-US")}</span></div>;
};
const Clock: React.FC<{ t: number }> = ({ t }) => {
  const h = hours(t), low = h <= 30;
  return <div data-r="" style={pill(low ? "#FF6B6B" : "#FFE14A")}>⏱ <span style={{ color: low ? "#FF6B6B" : "#FFE14A" }}>{h}</span> HOURS LEFT</div>;
};
const Sold: React.FC<{ t: number; at: number; x: number; y: number; o: number }> = ({ t, at, x, y, o }) => t < at ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) rotate(-14) scale(${Math.min(1, pop(t, at))})`}>
    <rect x={-62} y={-24} width={124} height={48} rx={8} fill="none" stroke="#E0245E" strokeWidth={6} />
    <text x={0} y={14} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={34} fill="#E0245E">SOLD</text>
  </g>
);
// your stuff on a folding table on the sidewalk; each item fades once it's sold
const Stuff: React.FC<{ t: number }> = ({ t }) => {
  const gone = (i: number) => 1 - ease(t, saleAt(i) + 0.9, saleAt(i) + 1.3);
  return (
    <g>
      <rect x={700} y={830} width={420} height={20} rx={6} fill="#C99A62" />
      <rect x={720} y={850} width={12} height={135} fill="#8A6A3C" /><rect x={1088} y={850} width={12} height={135} fill="#8A6A3C" />
      <g opacity={gone(0)} transform="translate(-40 0)"><rect x={772} y={790} width={92} height={40} rx={8} fill="#1E2233" /><circle cx={845} cy={810} r={6} fill="#6BFFA6" /><rect x={784} y={804} width={30} height={12} rx={5} fill="#3A3F58" /></g>
      <g opacity={gone(1)} transform="translate(1010 905)"><circle cx={-60} cy={40} r={38} fill="none" stroke="#2A2D3C" strokeWidth={8} /><circle cx={60} cy={40} r={38} fill="none" stroke="#2A2D3C" strokeWidth={8} /><path d="M -60 40 L -15 -20 L 40 -20 L 60 40 M -15 -20 L 5 40 L 40 -20 M 40 -20 L 35 -38" stroke="#E0453A" strokeWidth={8} fill="none" strokeLinecap="round" /></g>
      <g opacity={gone(2)} transform="translate(-40 0)"><path d="M 900 828 L 900 800 Q 920 794 932 806 L 966 816 Q 974 828 960 828 Z" fill="#FFFFFF" stroke="#0B0E1A" strokeWidth={3} /><path d="M 960 828 L 960 800 Q 980 794 992 806 L 1026 816 Q 1034 828 1020 828 Z" fill="#FFFFFF" stroke="#0B0E1A" strokeWidth={3} /></g>
      <g opacity={gone(3)} transform="translate(-40 0)">{Array.from({ length: 9 }, (_, i) => <circle key={i} cx={1070 + Math.cos(i / 9 * Math.PI * 2) * 30} cy={808 + Math.sin(i / 9 * Math.PI * 2) * 14} r={7} fill="none" stroke="#FFD34A" strokeWidth={4} />)}</g>
      <Sold t={t} at={saleAt(0)} x={778} y={770} o={gone(0)} /><Sold t={t} at={saleAt(1)} x={1010} y={880} o={gone(1)} /><Sold t={t} at={saleAt(2)} x={922} y={770} o={gone(2)} /><Sold t={t} at={saleAt(3)} x={1030} y={770} o={gone(3)} />
    </g>
  );
};
// a stack of bills, held out
const Cash: React.FC = () => (
  <g transform="translate(0 -10)"><rect x={-30} y={-16} width={60} height={32} rx={4} fill="#5BBF73" stroke="#1E5A2E" strokeWidth={3} /><circle r={8} fill="none" stroke="#1E5A2E" strokeWidth={3} /></g>
);
const Room: React.FC<{ t: number; you?: React.ComponentProps<typeof Person>["mood"]; ava?: React.ComponentProps<typeof Person>["mood"]; youP?: ReturnType<typeof pose>; avaP?: ReturnType<typeof pose>; youHold?: React.ReactNode; avaX?: number; clock?: string }> = ({ t, you = "determined", ava = "determined", youP, avaP, youHold, avaX = 1150, clock = "8:10" }) => (
  <Bedroom t={t} clock={clock} day="FRIDAY">
    <Cartons x={480} y={985} />
    <Person x={840} y={985} look={YOU} mood={you} t={t} p={youP ?? pose({ turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} hold={youHold} />
    <Person x={avaX} y={985} look={AVA} mood={ava} t={t} p={avaP ?? pose({ turn: -0.5 })} flip lookX={0.7} {...say(t, "AVA")} seed={3} />
  </Bedroom>
);

// 0: frame 1 = Ava steps in close, the orders jump to 1,700
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1000, 560, 1.75), C(1000, 555, 1.9)], [F(0, 0.55), C(1080, 520, 2.3), C(1080, 515, 2.45)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Room t={t} you="nervous" ava={t < F(0, 0.55) ? "shocked" : "love"} avaX={1100 - 60 * Math.min(1, ease(t, 0, 0.8))} avaP={pose("wave", { turn: -0.5 })} />
      </VFrame>
      <Part />
      <Orders t={t} />
      <PlusMoney t={t} at={0.35} text="+1,200 ORDERS" x={540} y={1250} />
    </AbsoluteFill>
  );
};
// 1: the bill: 1,200 rings x $9 in 48 hours; you have $114
const Recap: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(985, 470, 1.6), C(985, 465, 1.72)]], t1)}>
      <Room t={t} you={t < F(1, 0.55) ? "worried" : "shocked"} youP={pose("phone", { turn: 0.5 })} youHold={<PhoneUp />} ava="worried" />
    </VFrame>
    <PhoneCard t={t} at={S(1) + 0.05} title="Gold Ring Supply" top={330} h={520} glow="#FFE14A">
      <Bubble t={t} at={F(1, 0.3)}>1,200 rings × $9 = $10,800</Bubble>
      <Bubble t={t} at={F(1, 0.55)}>Pay within 48 hours.</Bubble>
    </PhoneCard>
    {t >= F(1, 0.8) && <Label t={t} at={F(1, 0.8)} y={880} text="YOU HAVE: $114" bg="#FF8A8A" />}
    {t >= F(1, 0.55) && <Clock t={t} />}
  </AbsoluteFill>
);
// 2-5: the street sale, money up item by item; the clock drops to 30; Ava's savings
const Sell: React.FC<ShotProps> = ({ t, t1 }) => {
  const avaIn = Math.min(1, ease(t, S(5) - 0.3, S(5) + 0.4));
  const cam = cuts(t, [[0, C(900, 640, 1.45), C(900, 630, 1.55)], [S(3) - 0.1, C(950, 830, 1.6), C(950, 825, 1.68)], [S(4) - 0.1, C(900, 640, 1.42), C(900, 630, 1.5)], [S(5) - 0.1, C(1010, 600, 1.75), C(1010, 595, 1.9)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Street t={t} light="green">
          <Person x={700} y={985} look={THEO} mood={t < S(3) ? "determined" : t < S(4) ? "happy" : "worried"} t={t} p={t < S(3) ? pose("point", { turn: 0.5 }) : pose({ turn: 0.5 })} lookX={0.7} {...say(t, "THEO")} seed={2} />
          <Person x={950} y={985} look={YOU} mood={t >= cashAt() ? "love" : t >= S(4) ? "worried" : t >= S(3) ? "happy" : "nervous"} t={t} p={pose({ turn: t >= S(5) ? 0.5 : 0 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
          {avaIn > 0 && <Person x={1420 - 300 * avaIn} y={985} look={AVA} mood={t >= cashAt() ? "smug" : "determined"} t={t} p={pose("reach", { turn: -0.5, aR: 70 })} flip lookX={0.7} {...say(t, "AVA")} seed={3} hold={t < cashAt() + 0.4 ? <Cash /> : undefined} />}
          <Stuff t={t} />
        </Street>
      </VFrame>
      {SALES.map(([, v, n], i) => <PlusMoney key={n} t={t} at={saleAt(i)} text={`+$${v}`} x={540} y={1150} />)}
      {t >= S(4) && t < S(5) && <BigWord t={t} at={S(4) + 0.4} text="$8,500 SHORT" c="#FF6B6B" top={1180} size={120} />}
      <PlusMoney t={t} at={cashAt()} text="+$2,000" x={540} y={1250} />
      {t >= cashAt() + 0.3 && <Label t={t} at={cashAt() + 0.3} y={1340} text="AVA'S SAVINGS" bg="#C9B0FF" />}
      {t > S(2) + 1.4 && <Clock t={t} />}
    </AbsoluteFill>
  );
};
// 6-7: the supplier cancels; the new owner is Max's dad; Ava: "Then we make them ourselves."
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(985, 470, 1.6), C(985, 465, 1.72)], [S(7) - 0.1, C(1110, 560, 2.3), C(1110, 555, 2.45)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Room t={t} clock="8:40" you={t >= F(6, 0.6) ? "angry" : "shocked"} youP={pose("phone", { turn: 0.5 })} youHold={<PhoneUp />} ava={t >= S(7) ? "determined" : "shocked"} avaP={t >= S(7) ? pose("hips", { turn: -0.5 }) : undefined} />
      </VFrame>
      <PhoneCard t={t} at={S(6) + 0.05} until={S(7) - 0.05} title="Gold Ring Supply" top={420} h={500} glow="#FF8A8A">
        <Bubble t={t} at={F(6, 0.2)}>Your order is cancelled.</Bubble>
        <Bubble t={t} at={F(6, 0.42)}>New owner's decision.</Bubble>
      </PhoneCard>
      {t >= F(6, 0.62) && t < S(7) && <Label t={t} at={F(6, 0.62)} y={950} text="NEW OWNER: MAX'S DAD" bg="#FF8A8A" />}
      {t >= S(7) && <BigWord t={t} at={F(7, 0.3)} text="WE MAKE THEM." c="#6BFFA6" top={430} size={130} />}
      {t > S(6) + 1.4 && <Clock t={t} />}
    </AbsoluteFill>
  );
};
// 8: the options over the two-shot
const End: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(985, 640, 1.42), C(985, 630, 1.55)]], t1)}>
      <Room t={t} clock="8:44" you="determined" ava="determined" avaP={pose("hips", { turn: -0.5 })} />
    </VFrame>
    <Vote t={t} at={S(8) + 0.2} a={["MAKE THEM", "1,200 by hand, 30 hours"]} b={["CASH-ONLY GUY", "across town, tonight"]} />
    <Follow t={t} at={F(8, 0.75)} text="+ Follow for Part 8" top={1250} />
  </AbsoluteFill>
);

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, recap: Recap, sell: Sell, twist: Twist, end: End };
export const Short: React.FC = () => (
  <VShell titles={{ sell: "SELL EVERYTHING", twist: "THEN..." }} timeline={TL} name="hundred7" shots={shots} colors={{ THEO: "#FFB37A", YOU: "#7FE3DD", AVA: "#C9B0FF" }} bg="#2E1F4A"
    hud={(t) => <TopCounter t={t} label="GOAL: $10,000 BY PROM" value={money(t)} moving={moving(t)} />} />
);
