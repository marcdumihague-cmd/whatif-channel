// The $100 series, Part 6 (the vote on Part 5, likes: A 21 / B 0 + 3 typed "A": test the rings live, 24 h underwater).
// Frame 1: Ava drops a ring into a tank on Jake's live, "Drop it in. If it turns green on live, we're finished." One-line
// catch-up, the 24 hours (3,000 -> 31,000 watching, Theo asleep, Max in the chat), hour 23: the power cut (Max's dad owns
// the building), Theo's phone light keeps the live going; hour 24: still gold, 500 orders. Twist: a company offers $8,000
// for Ava's brand tonight, and Ava: "It's my brand. Not yours." Ends A sell it for $8,000 / B say no, take 1,200 more
// orders you can't afford. Bible: youtube/crush-series.md
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/hundred6/timeline.json";
import lips from "../../public/hundred6/lips.json";
import { pop, ease } from "../ll/kit";
import { keys, Person, pose, Mood, YOU, THEO, AVA, font } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell, Wide } from "../v2/vertical";
import { TopCounter, BigWord, Vote, Follow, PhoneCard, Bubble, Label } from "../v2/shortkit";
import { PhoneUp, Bedroom } from "../tw/sets";
import { Zzz } from "../fx/sets";
import { RingBox, Cartons } from "../h5/Short";

const TL = timeline as Timeline;
const { S, E, F, say } = lines(TL, lips);
export const DURATION = TL.duration;
const DROP = 0.45; // the ring leaves Ava's hand
const money = () => 114;
const live = (t: number) => Math.round(keys(t, [[0, 11800], [0.7, 12840], [S(2), 3000], [F(2, 0.38), 9400], [F(2, 0.72), 31000], [E(3), 33200], [S(4), 33900], [E(6), 41260]]));
const orders = (t: number) => Math.round(keys(t, [[S(6), 120], [F(6, 0.95), 500]]));
const hour = (t: number) => t < S(2) ? null : t < F(2, 0.38) ? 1 : t < F(2, 0.72) ? 9 : t < S(4) ? 20 : t < S(6) ? 23 : 24;
const night = { filter: "saturate(0.95)", tint: "#3A5FC8", tintO: 0.16 };

// the glass tank on a stand, the ring at the bottom once it drops, bubbles rising
const Tank: React.FC<{ t: number; ring: number; out?: boolean }> = ({ t, ring, out }) => {
  const fall = ease(t, ring, ring + 0.5);
  return (
    <g>
      <rect x={905} y={880} width={160} height={105} rx={8} fill="#5E4A3A" />
      <rect x={865} y={700} width={240} height={180} rx={12} fill="#6FC3E8" opacity={0.55} stroke="#DDF4FF" strokeWidth={6} />
      <rect x={865} y={730} width={240} height={150} rx={10} fill="#3B8FC4" opacity={0.45} />
      {Array.from({ length: 6 }, (_, i) => { const p = ((t * 0.6 + i / 6) % 1); return <circle key={i} cx={900 + i * 34 + Math.sin(t * 3 + i) * 6} cy={870 - p * 140} r={4 + (i % 3)} fill="#FFFFFF" opacity={0.6 * (1 - p)} />; })}
      {!out && t >= ring && <g transform={`translate(985 ${640 + fall * 225})`}><circle r={13} fill="none" stroke="#FFD34A" strokeWidth={6} /><path d="M -7 -12 L 0 -21 L 7 -12 Z" fill="#9FE8FF" stroke="#0B0E1A" strokeWidth={2} /></g>}
      {t >= ring && t < ring + 0.7 && fall >= 0.35 && <ellipse cx={985} cy={732} rx={60 * fall} ry={10} fill="#FFFFFF" opacity={0.8 * (1 - fall)} />}
    </g>
  );
};
// the ring on its own, held up after 24 hours
const Ring: React.FC = () => (
  <g transform="translate(0 -18)"><circle r={16} fill="none" stroke="#FFD34A" strokeWidth={7} /><path d="M -8 -15 L 0 -26 L 8 -15 Z" fill="#9FE8FF" stroke="#0B0E1A" strokeWidth={2} /></g>
);
const Part: React.FC = () => React.useContext(Wide) ? null : ( // the long 16:9 cut has its own chapter cards
  <div style={{ position: "absolute", top: 300, left: 36, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 6</div>
);
const HookText: React.FC<{ t: number; until: number }> = ({ t, until }) => t > until ? null : (
  <div style={{ position: "absolute", top: 900, left: 40, right: 40, padding: "12px 10px 16px", borderRadius: 36, background: "rgba(11,14,26,0.92)", border: "6px solid #6BFFA6", textAlign: "center", fontFamily: font, fontWeight: 900, lineHeight: 1.0, opacity: t > until - 0.3 ? (until - t) / 0.3 : 1 }}>
    <div style={{ fontSize: 80, color: "#6BFFA6" }}>24 HOURS UNDERWATER</div>
  </div>
);
const Live: React.FC<{ t: number; top?: number }> = ({ t, top = 1240 }) => (
  <div style={{ position: "absolute", top, right: 40, padding: "8px 22px", borderRadius: 16, background: "rgba(11,14,26,0.85)", border: "4px solid #FF3B3B", fontFamily: font, fontWeight: 900, fontSize: 40, color: "#FFFFFF", fontVariantNumeric: "tabular-nums" }}>
    <span style={{ color: "#FF3B3B", opacity: Math.sin(t * 6) > -0.3 ? 1 : 0.3 }}>● LIVE</span> {live(t).toLocaleString("en-US")} watching
  </div>
);
const Hour: React.FC<{ t: number }> = ({ t }) => {
  const h = hour(t);
  return h === null ? null : (
    <div key={h} style={{ position: "absolute", top: 390, left: 0, right: 0, textAlign: "center", fontFamily: font, fontWeight: 900, fontSize: 130, color: h >= 23 ? "#FFE14A" : "#FFFFFF", WebkitTextStroke: "8px #0B0E1A", paintOrder: "stroke" }}>HOUR {h}</div>
  );
};
const Orders: React.FC<{ t: number }> = ({ t }) => {
  const n = orders(t);
  return (
    <div style={{ position: "absolute", top: 560, left: 70, right: 70, padding: "16px 26px 20px", borderRadius: 28, background: "rgba(11,14,26,0.9)", border: "6px solid #6BFFA6", fontFamily: font, fontWeight: 900, color: "#FFFFFF", fontVariantNumeric: "tabular-nums" }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 52 }}><span>ORDERS</span><span style={{ color: "#6BFFA6" }}>{n}/500</span></div>
      <div style={{ marginTop: 10, height: 28, borderRadius: 14, background: "#2A2D3C", overflow: "hidden" }}><div style={{ width: `${n / 5}%`, height: "100%", background: "#6BFFA6" }} /></div>
    </div>
  );
};

// your room at night: cartons, the tank in the middle, the cast either side
const Room: React.FC<{ t: number; ring?: number; out?: boolean; ava?: Mood; you?: Mood; theo?: Mood; avaP?: ReturnType<typeof pose>; youP?: ReturnType<typeof pose>; theoP?: ReturnType<typeof pose>; avaHold?: React.ReactNode; youHold?: React.ReactNode; theoHold?: React.ReactNode; theoAt?: number; youAt?: number; avaAt?: number; clock?: string; zzz?: boolean }> = ({ t, ring = -1, out, ava = "determined", you = "determined", theo = "worried", avaP, youP, theoP, avaHold, youHold, theoHold, theoAt, youAt = 800, avaAt = 1170, clock = "8:00", zzz }) => (
  <Bedroom t={t} clock={clock} day="WEDNESDAY" night>
    <Cartons x={430} y={985} />
    {theoAt !== undefined && <Person x={theoAt} y={985} look={THEO} mood={theo} t={t} p={theoP ?? pose({ turn: 0.5 })} lookX={0.7} {...say(t, "THEO")} seed={2} hold={theoHold} />}
    {zzz && theoAt !== undefined && <Zzz t={t} x={theoAt + 40} y={560} />}
    <Person x={youAt} y={985} look={YOU} mood={you} t={t} p={youP ?? pose({ turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} hold={youHold} />
    <Person x={avaAt} y={985} look={AVA} mood={ava} t={t} p={avaP ?? pose({ turn: -0.5 })} flip lookX={0.7} {...say(t, "AVA")} seed={3} hold={avaHold} />
    <Tank t={t} ring={ring} out={out} />
  </Bedroom>
);

// 0: frame 1 = Ava holds the ring over the tank and drops it; the live count jumps
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(985, 780, 1.7), C(985, 775, 1.82)], [F(0, 0.6), C(985, 780, 2.05), C(985, 775, 2.2)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...night}>
        <Room t={t} ring={DROP} ava="determined" you="nervous" avaP={t < DROP ? pose("reach", { turn: -0.5, aR: 70 }) : pose("hips", { turn: -0.5 })} avaHold={t < DROP ? <Ring /> : undefined} />
      </VFrame>
      <Part />
      <Live t={t} top={320} />
      <HookText t={t} until={E(0)} />
    </AbsoluteFill>
  );
};
// 1: Max's photo and the crash, then the vote
const Recap: React.FC<ShotProps> = ({ t, t1 }) => {
  const vote = F(1, 0.62);
  const rows: [string, string, number | null][] = [["misterwhatif12", "A = test the rings live, 24 hours underwater 💧", 21], ["misterwhatif12", "B = crash Max's party and sell them there 🎉", 0], ["xavier2viral", "A", null]];
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(985, 470, 1.6), C(985, 465, 1.72)]], t1)} {...night}>
        <Room t={t} ring={-1} you={t < vote ? "worried" : "laugh"} ava={t < vote ? "sad" : "determined"} avaP={pose("phone", { turn: -0.5 })} avaHold={<PhoneUp />} />
      </VFrame>
      {t < vote && <PhoneCard t={t} at={S(1) + 0.05} until={vote - 0.05} title="@max.sterling" top={330} h={520} glow="#FF8A8A">
        <Bubble t={t} at={S(1) + 0.2}>Burger Boy's rings are FAKE. 🤢</Bubble>
        <Bubble t={t} at={F(1, 0.3)}>480 → 120 orders</Bubble>
      </PhoneCard>}
      {t >= vote && <div style={{ position: "absolute", left: 80, right: 80, top: 330, borderRadius: 40, background: "#FFFFFF", border: "10px solid #0B0E1A", transform: `scale(${Math.min(1, pop(t, vote))}) rotate(-2deg)`, fontFamily: font, fontWeight: 900, overflow: "hidden", boxShadow: "0 24px 0 rgba(0,0,0,0.3)" }}>
        <div style={{ padding: "18px 28px", fontSize: 36, color: "#0B0E1A", borderBottom: "4px solid #E8E8F0" }}>Comments · Part 5</div>
        {rows.map(([u, c, l], i) => (
          <div key={c} style={{ display: "flex", alignItems: "center", padding: "14px 28px", background: i === 0 ? "#E4FFEE" : "transparent" }}>
            <div style={{ flex: 1 }}><div style={{ fontSize: 24, color: "#8A90A8" }}>@{u}</div><div style={{ fontSize: i === 0 ? 36 : 30, color: i === 0 ? "#1E8F52" : "#0B0E1A" }}>{c}</div></div>
            {l !== null && <div style={{ fontSize: 34, color: "#E0245E", marginLeft: 16 }}>♥ {l}</div>}
          </div>
        ))}
      </div>}
      {t >= vote && <BigWord t={t} at={vote + 0.2} text="YOU VOTED: PROVE IT LIVE" c="#6BFFA6" top={700} size={76} />}
    </AbsoluteFill>
  );
};
// 2-3: the 24 hours: the counter climbs, Theo falls asleep, Max shows up in the chat
const Hours: React.FC<ShotProps> = ({ t, t1 }) => {
  const asleep = t >= F(2, 0.38) && t < S(3);
  const cam = cuts(t, [[0, C(985, 700, 1.75), C(985, 690, 1.9)], [F(2, 0.38) - 0.05, C(985, 640, 1.4), C(985, 630, 1.5)], [F(2, 0.72) - 0.05, C(985, 640, 1.6), C(985, 630, 1.7)], [S(3) - 0.1, C(985, 620, 1.45), C(985, 610, 1.55)]], t1);
  const clock = t < F(2, 0.38) ? "9:00" : t < F(2, 0.72) ? "5:00" : t < S(3) ? "4:00" : "5:12";
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...night}>
        <Room t={t} ring={-10} clock={clock} theoAt={t >= F(2, 0.38) - 0.05 ? 985 : undefined} youAt={760} avaAt={1210} zzz={asleep} theo={asleep ? "sleepy" : t >= S(3) ? "shocked" : "happy"} theoP={asleep ? pose("slump", { turn: 0.5 }) : t >= S(3) ? pose("holdUp", { turn: 0.5, aR: 125 }) : undefined} theoHold={t >= S(3) ? <PhoneUp /> : undefined}
          you={t >= S(3) ? "angry" : "determined"} ava={t >= F(2, 0.72) ? "smug" : "determined"} avaP={pose("hips", { turn: -0.5 })} />
      </VFrame>
      <Hour t={t} />
      {t >= S(3) && <div style={{ position: "absolute", left: 60, top: 1130, width: 640, padding: "14px 20px", borderRadius: 22, background: "rgba(11,14,26,0.85)", fontFamily: font, fontWeight: 800, fontSize: 34, color: "#FFFFFF", transform: `translateY(${(1 - Math.min(1, pop(t, S(3) + 0.3))) * 60}px)` }}>
        <span style={{ color: "#FF8AB0" }}>@max.sterling</span> it's already green lol 🤢
      </div>}
      <Live t={t} />
    </AbsoluteFill>
  );
};
// 4-6: hour 23, the power cut; Theo's phone light on the tank; hour 24: still gold, the orders come back
const Dark: React.FC<ShotProps> = ({ t, t1 }) => {
  const off = t >= F(4, 0.25), light = t >= F(5, 0.4), out = t >= F(6, 0.3);
  const cam = cuts(t, [[0, C(985, 640, 1.6), C(985, 630, 1.7)], [S(5) - 0.1, C(880, 640, 1.9), C(880, 630, 2.05)], [S(6) - 0.1, C(1000, 640, 2.0), C(1000, 630, 2.2)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...night}>
        <Room t={t} ring={-10} out={out} clock={off ? "--:--" : "6:59"} theoAt={720} theo={off ? "shocked" : "worried"} theoP={light ? pose("holdUp", { turn: 0.5, aR: 100 }) : undefined} theoHold={light ? <PhoneUp /> : undefined}
          you={out ? "laugh" : off ? "shocked" : "worried"} youP={t >= S(5) && t < S(6) ? pose("point", { turn: 0.5 }) : out ? pose("cheer", { turn: 0.5 }) : undefined}
          ava={out ? "laugh" : "shocked"} avaP={out ? pose("reach", { turn: -0.5, aR: 70 }) : undefined} avaHold={out ? <g transform="scale(1.6)"><Ring /></g> : undefined} />
      </VFrame>
      {off && <AbsoluteFill style={{ background: light ? "radial-gradient(circle at 50% 52%, rgba(0,0,0,0) 0, rgba(0,0,0,0) 230px, rgba(5,6,14,0.78) 420px)" : "rgba(5,6,14,0.82)" }} />}
      {t >= F(4, 0.25) && t < F(4, 0.32) && <AbsoluteFill style={{ background: "#000000" }} />}
      <Hour t={t} />
      {t >= F(4, 0.6) && t < S(5) && <Label t={t} at={F(4, 0.6)} y={1100} text="MAX'S DAD = THE LANDLORD" bg="#FF8A8A" />}
      {out && <BigWord t={t} at={F(6, 0.32)} text="STILL GOLD" c="#FFD34A" top={1300} size={130} />}
      {t >= F(6, 0.45) && <Orders t={t} />}
      <Live t={t} />
    </AbsoluteFill>
  );
};
// 7-8: the $8,000 DM; Ava: "It's my brand."
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(985, 470, 1.6), C(985, 465, 1.72)], [S(8) - 0.1, C(1120, 600, 2.3), C(1120, 590, 2.5)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} {...night}>
        <Room t={t} ring={-10} clock="7:20" you={t >= S(8) ? "nervous" : "shocked"} youP={pose("phone", { turn: 0.5 })} youHold={<PhoneUp />} ava={t >= S(8) ? "angry" : "shocked"} avaP={t >= S(8) ? pose("hips", { turn: -0.5 }) : undefined} />
      </VFrame>
      <PhoneCard t={t} at={S(7) + 0.1} until={S(8) - 0.05} title="Jewelry Co. ✓" top={440} h={520} glow="#6BFFA6">
        <Bubble t={t} at={F(7, 0.3)}>We want to buy Ava's ring brand.</Bubble>
        <Bubble t={t} at={F(7, 0.65)}>$8,000. Tonight only.</Bubble>
      </PhoneCard>
      {t >= F(7, 0.7) && t < S(8) && <BigWord t={t} at={F(7, 0.7)} text="$8,000 OFFER" c="#6BFFA6" top={1300} size={120} />}
      {t >= S(8) && <BigWord t={t} at={F(8, 0.3)} text="MY BRAND." c="#FF6B6B" top={420} size={150} />}
    </AbsoluteFill>
  );
};
// 9: the options ride a two-shot over the tank
const End: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(985, 640, 1.42), C(985, 630, 1.55)]], t1)} {...night}>
      <Room t={t} ring={-10} clock="7:24" you="determined" youP={pose("phone", { turn: 0.5 })} youHold={<PhoneUp />} ava="angry" avaP={pose("hips", { turn: -0.5 })} />
    </VFrame>
    <Vote t={t} at={S(9) + 0.2} a={["SELL IT", "$8,000 tonight"]} b={["SAY NO", "+1,200 orders we can't afford"]} />
    <Follow t={t} at={F(9, 0.75)} text="+ Follow for Part 7" top={1250} />
  </AbsoluteFill>
);

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, recap: Recap, tank: Hours, dark: Dark, twist: Twist, end: End };
export const Short: React.FC = () => (
  <VShell titles={{ twist: "WAIT..." }} timeline={TL} name="hundred6" shots={shots} colors={{ THEO: "#FFB37A", YOU: "#7FE3DD", AVA: "#C9B0FF" }} bg="#2E1F4A"
    hud={(t, scene) => <TopCounter t={t} label="GOAL: $10,000 BY PROM" value={money()} moving={false} />} />
);
