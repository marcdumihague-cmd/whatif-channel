// "What If You Got $1,000 Every Time Someone Underestimated You?" (trial long video, 2026-12-04), v2 kit, 16:9.
// Motif: every doubt = a "+$1,000" bank notification that pops top-right (from UNKNOWN until the cost scene reveals
// the money comes out of the doubter's account; then it names them). Top right: EARNED FROM DOUBT.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/doubt/timeline.json";
import lips from "../../public/doubt/lips.json";
import { ease, pop } from "../ll/kit";
import { keys, Person, pose, walk, Mood, Tag, Slam, YOU, THEO, AVA, MOM, TEACHER, extra, Look, font } from "../v2/kit";
import { lines, at, cuts, C, Frame, Card as SvgCard, Chip, Dark as SvgDark, Counter, Shell, ShotProps, Timeline } from "../v2/episode";
import { Bedroom, Kitchen, Hallway, Classroom, Cafeteria, LunchTable, Street, Car, Crowd } from "../tw/sets";
import { Bakery, Mansion, SportsCar } from "../fx/sets";
import { Gala, Tables, Showroom, Monitor } from "./sets";

// Card/Dark draw their children inside an SVG: host our HTML text in a foreignObject so it shows
type CardP = React.ComponentProps<typeof SvgCard>;
const Card: React.FC<CardP> = ({ children, ...p }) => (
  <SvgCard {...p}><foreignObject x={-p.w / 2} y={-p.h / 2} width={p.w} height={p.h}>
    <div style={{ width: p.w, height: p.h, boxSizing: "border-box", padding: "0 34px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", fontFamily: font, fontWeight: 900, lineHeight: 1.15 }}>{children}</div>
  </foreignObject></SvgCard>
);
const Dark: React.FC<React.ComponentProps<typeof SvgDark>> = ({ children, ...p }) => (
  <SvgDark {...p}><foreignObject x={0} y={0} width={1920} height={1080}><div style={{ position: "relative", width: 1920, height: 1080 }}>{children}</div></foreignObject></SvgDark>
);

const TL = timeline as Timeline;
const { S, E, F, first, find, say } = lines(TL, lips);
export const DURATION = TL.duration;
const DAY = { filter: "saturate(1.08)", tint: "#FFC27A", tintO: 0.1 };
const NIGHT = { filter: "saturate(0.85) brightness(0.92)", tint: "#3A5FC8", tintO: 0.26 };
const GALA = { filter: "saturate(1.1)", tint: "#FFB36B", tintO: 0.12 };

const MAX: Look = { ...extra(3), hair: "#E9C46A", hairStyle: "slick", top: "#F2F4F8", outfit: "jacket", under: "#7FB8FF", skin: "#F2C4A4", iris: "#4F86C6" };
const DAD: Look = { ...extra(4), hair: "#C9CED8", hairStyle: "slick", top: "#1B1E2B", outfit: "suit", under: "#F2F4F8", skin: "#E9B694", tall: 1.05 };
const RICH: Look = { ...extra(5), hair: "#5A4030", hairStyle: "bald", top: "#2E3550", outfit: "suit", under: "#F2F4F8" };
const COACH: Look = { ...extra(6), hair: "#3A2418", hairStyle: "buzz", top: "#D9434F", outfit: "tee" };
const SALES: Look = { ...extra(7), hairStyle: "slick", top: "#3B3F4F", outfit: "suit", under: "#F2F4F8", glasses: true };
const VALET: Look = { ...extra(8), top: "#7A1E2E", outfit: "suit", under: "#F2F4F8" };
const DOM: Look = { ...extra(9), top: "#3BA55C", outfit: "tee", hairStyle: "buzz", tall: 1.15 };

// the dings: [time, who it came from] ("UNKNOWN" until the money's source is revealed)
const DINGS: [number, string][] = (() => {
  const d: [number, string][] = [];
  const add = (t: number, from = "UNKNOWN") => d.push([t, from]);
  add(S(1)); add(S(3)); [0.35, 0.55, 0.75].forEach((f) => add(F(4, f))); [0.2, 0.4, 0.6, 0.8].forEach((f) => add(F(5, f)));
  add(S(7)); add(S(10)); add(S(17)); add(S(20)); [0.5, 0.7, 0.9].forEach((f) => add(F(20, f))); add(S(23));
  [0.2, 0.32, 0.44, 0.56, 0.68, 0.8].forEach((f) => add(F(38, f), "LUXE MOTORS STAFF"));
  [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9].forEach((f) => add(F(42, f), "CAFETERIA"));
  [0.1, 0.25, 0.4, 0.55, 0.7].forEach((f) => add(F(44, f)));
  add(S(75), "THE VALET"); add(S(77), "MRS. VANCE");
  [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9].forEach((f) => add(F(80, f), ["R. STERLING III", "B. VANCE", "H. ASHFORD", "C. LORNE"][Math.round(f * 10) % 4]));
  return d;
})();
const Dings: React.FC<{ t: number }> = ({ t }) => (
  <>{DINGS.filter(([a]) => t >= a && t < a + 1.1).slice(-3).map(([a, from], k) => (
    <div key={a} style={{ position: "absolute", right: 60, top: 160 + k * 104, width: 420, padding: "14px 22px", borderRadius: 22, background: "rgba(255,255,255,0.96)", border: "5px solid #0B0E1A", fontFamily: font, fontWeight: 900, display: "flex", alignItems: "center", gap: 16, transform: `scale(${Math.min(1, pop(t, a))})`, opacity: t > a + 0.9 ? (a + 1.1 - t) / 0.2 : 1 }}>
      <div style={{ width: 54, height: 54, borderRadius: 14, background: "#3BA55C", color: "#FFF", fontSize: 40, textAlign: "center", lineHeight: "54px" }}>$</div>
      <div><div style={{ fontSize: 44, color: "#0B0E1A", lineHeight: 1 }}>+$1,000</div><div style={{ fontSize: 22, color: "#6B7390" }}>from: {from}</div></div>
    </div>
  ))}</>
);
const earned = (t: number) => {
  const n = (until: number) => DINGS.filter(([a]) => a <= t && a >= S(6) && a < until).length * 1000;
  // Monday to Thursday: one ding = $1,000, plus the cafeteria's 40 laughs at once; the gala adds 298,000
  const base = n(S(79)) + (t >= F(42, 0.9) ? 33000 : 0);
  return base + keys(t, [[S(80), 0], [E(80), 298000]]);
};

// ---------- cold open: the gala, 300 millionaires ----------
const ColdOpen: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1240, 520, 2.4), C(1240, 510, 2.6)], [S(1) - 0.1, C(960, 540, 2.2), C(960, 530, 2.4)], [S(2) - 0.1, C(960, 900, 2.2)], [S(3) - 0.1, C(960, 540, 1.4)], [S(4) - 0.1, C(960, 600, 1.1), C(960, 580, 1.25)], [S(5) - 0.1, C(960, 700, 1.0), C(960, 680, 1.12)]], t1);
  return (
    <AbsoluteFill>
      <Frame t={t} cam={cam} {...GALA}>
        <Gala t={t} spot={1} fg={<Tables t={t} mood="laugh" />}>
          <Person x={1240} y={985} look={MAX} mood="smug" t={t} p={pose("point", { turn: 0.5 })} flip lookX={0.7} {...say(t, "MAX")} seed={3} />
          <Person x={960} y={985} look={YOU} mood={t < S(4) ? "nervous" : "smug"} t={t} p={pose(t < S(4) ? "stand" : "hips", { turn: 0 })} seed={1} />
        </Gala>
      </Frame>
      <Slam t={t} at={F(4, 0.2)} until={S(5) - 0.1} text="$1,000 PER DOUBT" color="#6BFFA6" size={108} y={140} />
      <Slam t={t} at={F(5, 0.35)} text="300 MILLIONAIRES" color="#FFE14A" size={130} y={140} />
    </AbsoluteFill>
  );
};

// ---------- monday: Mom's doubt, the first ding, Theo's new shoes ----------
const Monday: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = first("monday");
  const theoIn = ease(t, S(a + 5) - 0.6, S(a + 5) + 0.3);
  const cam = cuts(t, [[0, C(960, 540, 1.5)], [S(a + 1) - 0.1, C(760, 520, 2.5)], [S(a + 3) - 0.1, C(1160, 520, 2.5)], [S(a + 5) - 0.1, C(1000, 560, 1.6)], [S(a + 6) - 0.1, C(1260, 860, 2.4)], [S(a + 7) - 0.1, C(1240, 520, 2.6)], [S(a + 8) - 0.1, C(1000, 560, 1.5)]], t1);
  return (
    <AbsoluteFill>
      <Frame t={t} cam={cam} {...DAY}>
        <Kitchen t={t}>
          <Person x={1160} y={985} look={MOM} mood={at<Mood>(t, [[0, "deadpan"], [S(a + 3), "smug"]])} t={t} p={pose(t < S(a + 3) ? "hold" : "hips", { turn: 0.5 })} flip lookX={0.7} {...say(t, "MOM")} seed={4} />
          <Person x={760} y={985} look={YOU} mood={at<Mood>(t, [[0, "sad"], [S(a + 1), "shocked"], [S(a + 4), "happy"], [S(a + 6), "neutral"]])} t={t} p={pose(t >= S(a + 1) && t < S(a + 5) ? "phone" : "stand", { turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
          {theoIn > 0 && <Person x={1700 - theoIn * 440} y={985} look={THEO} mood={t < S(a + 7) ? "smug" : "nervous"} t={t} p={theoIn < 1 ? pose(walk(t), { turn: 0.5 }) : pose("hips", { turn: 0.5 })} flip lookX={0.7} {...say(t, "THEO")} seed={2} />}
          <Tag t={t} at={S(a + 6) + 0.2} until={S(a + 8)} x={1260} y={900} text="BRAND NEW · $900" bg="#FFE14A" size={36} />
        </Kitchen>
      </Frame>
      <Chip t={t} from={0} to={S(a + 5)} text="MONDAY · 8:14 AM" />
      <Card t={t} from={S(a + 2) + 0.1} to={S(a + 5) - 0.1} x={360} y={300} w={520} h={300}>
        <div style={{ fontSize: 30, color: "#6B7390" }}>YOUR BANK</div>
        <div style={{ fontSize: 96, color: "#3BA55C" }}>${t >= S(a + 4) ? "2,000" : "1,000"}</div>
        <div style={{ fontSize: 28, color: "#0B0E1A" }}>Deposit · from: UNKNOWN</div>
      </Card>
      <Slam t={t} at={F(a + 8, 0.6)} text="REMEMBER THAT" color="#FFE14A" size={110} y={130} />
    </AbsoluteFill>
  );
};

// ---------- school: the coach, Ms. Park, Ava says no, the Golem effect ----------
const School: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = first("school");
  if (t < S(a + 3) - 0.1) return (
    <AbsoluteFill>
      <Frame t={t} cam={cuts(t, [[0, C(960, 540, 1.5)], [S(a + 1) - 0.1, C(1180, 520, 2.6)], [S(a + 2) - 0.1, C(960, 540, 1.6)]], t1)} {...DAY}>
        <Hallway t={t}>
          <Person x={760} y={985} look={YOU} mood="determined" t={t} p={pose("point", { turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
          <Person x={1180} y={985} look={COACH} mood={t < S(a + 2) ? "laugh" : "smug"} t={t} p={pose("hips", { turn: 0.5 })} flip lookX={0.7} {...say(t, "COACH")} seed={7} hold={<g><line x1={0} y1={0} x2={0} y2={-60} stroke="#3B3F4F" strokeWidth={3} /><rect x={-14} y={-8} width={28} height={16} rx={6} fill="#C9CED8" /></g>} />
        </Hallway>
      </Frame>
      <Chip t={t} from={0} text="COACH DIAZ" />
    </AbsoluteFill>
  );
  if (t < S(a + 6) - 0.1) return (
    <AbsoluteFill>
      <Frame t={t} cam={cuts(t, [[0, C(960, 540, 1.4)], [S(a + 4) - 0.1, C(1180, 520, 2.5)], [S(a + 5) - 0.1, C(760, 540, 2.2), C(760, 530, 2.4)]], t1)} {...DAY}>
        <Classroom t={t}>
          <g transform="translate(960 330)"><text x={0} y={0} textAnchor="middle" fontFamily={font} fontWeight={800} fontSize={52} fill="#F2F4F8">x³ − 6x² + 11x − 6 = 0</text></g>
          <Person x={1180} y={985} look={TEACHER} mood={t < S(a + 5) ? "laugh" : "shocked"} t={t} p={pose("point", { turn: 0.5 })} flip lookX={0.7} {...say(t, "TEACHER")} seed={8} />
          <Person x={760} y={985} look={YOU} mood={t < S(a + 5) ? "determined" : "smug"} t={t} p={pose(t < S(a + 5) ? "point" : "cheer", { turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
        </Classroom>
      </Frame>
      <Chip t={t} from={0} text="MS. PARK · CALCULUS" />
      {t >= S(a + 5) && <Chip t={t} from={S(a + 5)} text="12:00 PM · $7,000" left={600} />}
    </AbsoluteFill>
  );
  if (t < S(a + 10) - 0.1) return (
    <AbsoluteFill>
      <Frame t={t} cam={cuts(t, [[0, C(960, 540, 1.4)], [S(a + 7) - 0.1, C(1180, 520, 2.6)], [S(a + 8) - 0.1, C(760, 520, 2.4)], [S(a + 9) - 0.1, C(600, 540, 2.2)]], t1)} {...DAY}>
        <Cafeteria t={t}>
          <Person x={1180} y={985} look={AVA} mood={t < S(a + 7) ? "neutral" : "laugh"} t={t} p={pose("hold", { turn: 0.5 })} flip lookX={0.7} {...say(t, "AVA")} seed={5} />
          <Person x={760} y={985} look={YOU} mood={at<Mood>(t, [[0, "nervous"], [S(a + 7), "sad"]])} t={t} p={pose(t < S(a + 7) ? "wave" : "slump", { turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
          <Person x={560} y={985} look={THEO} mood="laugh" t={t} p={pose("point", { turn: 0.5 })} lookX={0.7} {...say(t, "THEO")} seed={2} />
        </Cafeteria>
      </Frame>
      <Chip t={t} from={0} text="AVA · SINCE 7TH GRADE" />
    </AbsoluteFill>
  );
  // the Golem effect card
  const g = S(a + 10) - 0.1;
  return (
    <Dark t={t}>
      <div style={{ position: "absolute", top: 170, left: 0, right: 0, textAlign: "center", fontFamily: font, fontWeight: 900, fontSize: 120, color: "#FF8A8A", transform: `scale(${Math.min(1, pop(t, g + 0.1))})` }}>THE GOLEM EFFECT</div>
      <div style={{ position: "absolute", top: 360, left: 260, right: 260, display: "flex", gap: 60, justifyContent: "center", alignItems: "flex-end", height: 300 }}>
        {[["EXPECTED MORE", 280, "#6BFFA6"], ["EXPECTED LITTLE", 140, "#FF8A8A"]].map(([l, h, c], i) => (
          <div key={i} style={{ textAlign: "center", fontFamily: font, fontWeight: 900 }}>
            <div style={{ width: 220, height: (h as number) * Math.min(1, ease(t, S(a + 11), S(a + 11) + 1)), background: c as string, borderRadius: 16, margin: "0 auto" }} />
            <div style={{ fontSize: 34, color: "#FFFFFF", marginTop: 12 }}>{l}</div>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", top: 760, left: 0, right: 0, textAlign: "center", fontFamily: font, fontWeight: 800, fontSize: 32, color: "#C9CED8", opacity: t > S(a + 11) ? 1 : 0 }}>Babad, Inbar & Rosenthal (1982), Journal of Educational Psychology</div>
    </Dark>
  );
};

// ---------- stream: the chat says it, but in text: $0 ----------
const Stream: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = first("stream");
  const cam = cuts(t, [[0, C(900, 560, 1.5)], [S(a + 1) - 0.1, C(1180, 520, 2.4), C(1180, 510, 2.6)], [S(a + 2) - 0.1, C(820, 520, 2.5)], [S(a + 3) - 0.1, C(1180, 520, 2.6)], [S(a + 4) - 0.1, C(960, 560, 1.5)]], t1);
  return (
    <AbsoluteFill>
      <Frame t={t} cam={cam} {...NIGHT}>
        <Bedroom t={t} clock="9:41" day="TUE" night>
          <Monitor t={t} x={1180} y={600} spam={ease(t, S(a + 1), E(a + 3))} label="LIVE · 4,000 WATCHING" />
          <Person x={820} y={985} look={YOU} mood={at<Mood>(t, [[0, "happy"], [S(a + 1), "nervous"], [S(a + 2), "angry"], [S(a + 3), "sad"]])} t={t} p={pose(t < S(a + 2) ? "wave" : "shrug", { turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
          {t >= S(a + 4) - 0.3 && <Person x={560} y={985} look={THEO} mood="deadpan" t={t} p={pose("phone", { turn: 0.5 })} lookX={0.7} {...say(t, "THEO")} seed={2} />}
        </Bedroom>
      </Frame>
      <Slam t={t} at={F(a + 3, 0.5)} until={S(a + 4)} text="$0" color="#FF8A8A" size={220} y={150} />
      {t >= S(a + 4) && <Card t={t} from={S(a + 4)} x={560} y={170} w={800} h={170}><div style={{ fontSize: 44, color: "#0B0E1A" }}>RULE: OUT LOUD. TO YOUR FACE.</div></Card>}
    </AbsoluteFill>
  );
};

// ---------- ladder: the dealership, the cafeteria arm wrestle, Pygmalion ----------
const Ladder: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = first("ladder");
  if (t < S(a + 7) - 0.1) {
    const w = ease(t, S(a + 1), S(a + 1) + 1.6);
    const cam = cuts(t, [[0, C(960, 540, 1.1), C(960, 540, 1.25)], [S(a + 2) - 0.1, C(1300, 520, 2.6)], [S(a + 3) - 0.1, C(700, 540, 2.2)], [S(a + 4) - 0.1, C(1300, 520, 2.6)], [S(a + 5) - 0.1, C(1000, 560, 1.3)], [S(a + 6) - 0.1, C(760, 520, 2.4)]], t1);
    return (
      <AbsoluteFill>
        <Frame t={t} cam={cam} {...DAY}>
          <Showroom t={t} car={<SportsCar x={1200} y={900} damage={0} t={t} c="#F2C230" />}>
            {[1480, 1600].map((x, i) => <Person key={x} x={x} y={985} look={{ ...SALES, top: i ? "#2E3550" : "#4A4A5A" }} mood={t >= S(a + 5) ? "laugh" : "smug"} t={t} p={pose(t >= S(a + 5) ? "facepalm" : "hips", { turn: 0.5 })} flip lookX={0.7} seed={70 + i} s={0.95} />)}
            <Person x={1300} y={985} look={SALES} mood={t < S(a + 5) ? "smug" : "laugh"} t={t} p={pose(t < S(a + 3) ? "pointL" : "hips", { turn: 0.5 })} flip lookX={0.7} {...say(t, "SALES")} seed={9} />
            <Person x={420 + w * 280} y={985} look={YOU} mood={at<Mood>(t, [[0, "neutral"], [S(a + 3), "smug"]])} t={t} p={w > 0 && w < 1 ? pose(walk(t), { turn: 0.5 }) : pose(t >= S(a + 6) ? "holdUp" : "hips", { turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} hold={t >= S(a + 6) ? <g><rect x={-30} y={-24} width={60} height={30} rx={6} fill="#F2C230" stroke="#0B0E1A" strokeWidth={3} /><circle cx={0} cy={-36} r={10} fill="none" stroke="#C9CED8" strokeWidth={4} /></g> : undefined} />
          </Showroom>
        </Frame>
        <Chip t={t} from={0} text="IN A HOODIE" />
        <Tag t={t} at={F(a + 6, 0.5)} x={960} y={200} text="$1,000 KEYCHAIN · PAID IN CASH" bg="#F2C230" size={40} />
      </AbsoluteFill>
    );
  }
  if (t < S(a + 12) - 0.1) {
    const push = at<number>(t, [[0, 0], [S(a + 9), 1]]);
    const cam = cuts(t, [[0, C(960, 560, 1.5)], [S(a + 8) - 0.1, C(960, 600, 1.05), C(960, 590, 1.18)], [S(a + 9) - 0.1, C(960, 640, 1.8)], [S(a + 10) - 0.1, C(820, 540, 2.5)], [S(a + 11) - 0.1, C(960, 560, 1.4)]], t1);
    return (
      <AbsoluteFill>
        <Frame t={t} cam={cam} {...DAY}>
          <Cafeteria t={t} crowd={false} fg={<Crowd t={t} n={10} x0={-100} x1={2020} y={1180} s={0.8} phones mood={t >= S(a + 8) ? "laugh" : "shocked"} seed={4} />}>
            <Person x={1400} y={985} look={MAX} mood="laugh" t={t} p={pose("point", { turn: 0.5 })} flip lookX={0.7} {...say(t, "MAX")} seed={3} />
            <Person x={1120} y={985} look={DOM} mood={push ? "smug" : "determined"} t={t} p={pose("hold", { turn: 0.5, aR: 40, eR: 100 })} flip lookX={0.7} seed={11} />
            <LunchTable x={960} y={985} />
            <Person x={800} y={985} look={YOU} mood={at<Mood>(t, [[0, "nervous"], [S(a + 9), "shocked"], [S(a + 10), "laugh"]])} t={t} p={pose("hold", { turn: 0.5, aR: 40, eR: 100 + push * 40 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
          </Cafeteria>
        </Frame>
        <Chip t={t} from={0} text="THURSDAY · CAFETERIA" />
        <Slam t={t} at={F(a + 9, 0.2)} until={S(a + 10)} text="+$40,000" color="#6BFFA6" size={180} y={140} />
        <Slam t={t} at={F(a + 11, 0.3)} text="$59,000" color="#6BFFA6" size={180} y={140} />
      </AbsoluteFill>
    );
  }
  const g = S(a + 12) - 0.1;
  return (
    <Dark t={t} c="#13304A">
      <div style={{ position: "absolute", top: 170, left: 0, right: 0, textAlign: "center", fontFamily: font, fontWeight: 900, fontSize: 110, color: "#6BFFA6", transform: `scale(${Math.min(1, pop(t, g + 0.1))})` }}>THE PYGMALION EFFECT</div>
      <div style={{ position: "absolute", top: 380, left: 0, right: 0, textAlign: "center", fontFamily: font, fontWeight: 900, fontSize: 64, color: "#FFFFFF" }}>"BLOOMERS": +12 IQ POINTS · OTHERS: +8</div>
      <div style={{ position: "absolute", top: 520, left: 0, right: 0, textAlign: "center", fontFamily: font, fontWeight: 800, fontSize: 32, color: "#C9CED8" }}>Rosenthal & Jacobson (1968), as reported · the result is still debated</div>
      {t >= S(a + 13) && <div style={{ position: "absolute", top: 680, left: 0, right: 0, textAlign: "center", fontFamily: font, fontWeight: 900, fontSize: 80, color: "#FFE14A", transform: `scale(${Math.min(1, pop(t, S(a + 13)))})` }}>BELIEF = BETTER · DOUBT = RICH</div>}
    </Dark>
  );
};

// ---------- cost: Mom's missing $1,000, the list of dings, the fridge, Max's dad ----------
const Cost: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = first("cost");
  if (t < S(a + 8) - 0.1) {
    const fridge = t >= S(a + 7) - 0.1;
    const cam = cuts(t, [[0, C(1160, 520, 2.4)], [S(a + 2) - 0.1, C(960, 540, 1.5)], [S(a + 3) - 0.1, C(760, 520, 2.5)], [S(a + 4) - 0.1, C(560, 520, 2.4)], [S(a + 5) - 0.1, C(760, 520, 2.6)], [S(a + 7) - 0.1, C(1000, 560, 1.5)]], t1);
    return (
      <AbsoluteFill>
        <Frame t={t} cam={cam} {...NIGHT}>
          <Kitchen t={t} night>
            {fridge && <g transform="translate(1420 985)"><rect x={-110} y={-420} width={220} height={420} rx={14} fill="#E9EEF5" stroke="#0B0E1A" strokeWidth={5} /><line x1={-110} y1={-260} x2={110} y2={-260} stroke="#0B0E1A" strokeWidth={4} /><rect x={-92} y={-380} width={10} height={80} rx={4} fill="#9AA3B8" /><rect x={60} y={-560} width={110} height={44} rx={10} fill="#E0245E" transform="rotate(-8)" /></g>}
            <Person x={1160} y={985} look={MOM} mood={at<Mood>(t, [[0, "worried"], [S(a + 7), "cry"]])} t={t} p={pose(fridge ? "hug" : "phone", { turn: 0.5 })} flip lookX={0.7} {...say(t, "MOM")} seed={4} />
            <Person x={760} y={985} look={YOU} mood={at<Mood>(t, [[0, "nervous"], [S(a + 2), "shocked"], [S(a + 6), "sad"], [S(a + 7), "happy"]])} t={t} p={pose(t >= S(a + 5) && t < S(a + 7) ? "phone" : "stand", { turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
            <Person x={560} y={985} look={THEO} mood="deadpan" t={t} p={pose("hips", { turn: 0.5 })} lookX={0.7} {...say(t, "THEO")} seed={2} />
          </Kitchen>
        </Frame>
        <Card t={t} from={S(a) + 0.2} to={S(a + 3) - 0.1} x={1240} y={170} w={560} h={250}>
          <div style={{ fontSize: 28, color: "#6B7390" }}>MOM'S ACCOUNT</div>
          <div style={{ fontSize: 80, color: "#D9434F" }}>−$1,000</div>
          <div style={{ fontSize: 28, color: "#0B0E1A" }}>Monday · 8:14 AM</div>
        </Card>
        {t >= S(a + 5) && t < S(a + 7) - 0.1 && <Card t={t} from={S(a + 5)} x={1180} y={160} w={620} h={420}>
          <div style={{ fontSize: 30, color: "#6B7390", marginBottom: 10 }}>EVERY DING · WHO PAID</div>
          {[["Mon 8:14", "Mom"], ["Mon 8:15", "Mom"], ["Tue 9:02", "Coach Diaz"], ["Tue 11:40", "Ms. Park"], ["Tue 12:31", "Ava"]].map(([w, n], i) => (
            <div key={w} style={{ width: "100%", display: "flex", justifyContent: "space-between", fontSize: 36, padding: "6px 0", color: n === "Ava" && t >= S(a + 6) ? "#D9434F" : "#0B0E1A", background: n === "Ava" && t >= S(a + 6) ? "#FFF0A8" : "transparent", opacity: t > S(a + 5) + i * 0.25 ? 1 : 0 }}><span>{w}</span><span>{n}</span></div>
          ))}
        </Card>}
        <Slam t={t} at={F(a + 2, 0.4)} until={S(a + 3)} text="SAME MINUTE" color="#FF8A8A" size={140} y={130} />
        {fridge && <Tag t={t} at={S(a + 7) + 0.3} x={1420} y={300} text="+$5,000 FRIDGE" bg="#6BFFA6" size={40} />}
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <Frame t={t} cam={cuts(t, [[0, C(960, 540, 1.05), C(960, 520, 1.2)]], t1)} {...DAY}>
        <Mansion t={t} burned={0}>
          <Person x={1160} y={985} look={DAD} mood="smug" t={t} p={pose("hips", { turn: 0.5 })} flip lookX={0.7} seed={12} />
          <Person x={1300} y={985} look={MAX} mood="smug" t={t} p={pose("phone", { turn: 0.5 })} flip lookX={0.7} seed={3} />
        </Mansion>
      </Frame>
      <Tag t={t} at={S(a + 9) + 0.2} x={960} y={250} text="MAX'S DAD · $40,000,000" bg="#FFE14A" size={52} />
      <Chip t={t} from={S(a + 8)} text="RULE 2: ONLY PEOPLE WHO CAN AFFORD IT" />
    </AbsoluteFill>
  );
};

// ---------- bakery: Ava's family is closing; the Asch fact (planted) ----------
const BakeryShot: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = first("bakery");
  const cam = cuts(t, [[0, C(1180, 520, 2.4)], [S(a + 1) - 0.1, C(960, 540, 1.4)], [S(a + 2) - 0.1, C(1180, 520, 2.5)], [S(a + 3) - 0.1, C(780, 520, 2.4)], [S(a + 4) - 0.1, C(1180, 520, 2.2), C(1180, 510, 2.4)], [S(a + 5) - 0.1, C(780, 520, 2.5)], [S(a + 6) - 0.1, C(1180, 520, 2.5)], [S(a + 7) - 0.1, C(960, 540, 1.5)], [S(a + 8) - 0.1, C(780, 520, 2.5)], [S(a + 9) - 0.1, C(1180, 520, 2.5)]], t1);
  return (
    <AbsoluteFill>
      <Frame t={t} cam={cam} {...DAY}>
        <Bakery t={t}>
          <Person x={1180} y={985} look={{ ...AVA, outfit: "apron", under: "#F2F4F8" }} mood={at<Mood>(t, [[0, "sad"], [S(a + 3), "shocked"], [S(a + 4), "happy"], [S(a + 7), "shocked"], [S(a + 9), "love"]])} t={t} p={pose(t >= S(a + 3) && t < S(a + 4) ? "holdBoth" : "hold", { turn: 0.5 })} flip lookX={0.7} {...say(t, "AVA")} seed={5} />
          <Person x={780} y={985} look={YOU} mood={at<Mood>(t, [[0, "nervous"], [S(a + 3), "sad"], [S(a + 5), "neutral"], [S(a + 8), "love"]])} t={t} p={pose(t >= S(a + 3) && t < S(a + 4) ? "reach" : "stand", { turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} hold={t >= S(a + 3) && t < S(a + 4) ? <rect x={-30} y={-20} width={60} height={34} rx={4} fill="#9BD28A" stroke="#0B0E1A" strokeWidth={3} /> : undefined} />
          <Tag t={t} at={S(a) + 0.4} x={420} y={560} text="CLOSING FRIDAY" bg="#FF8A8A" size={44} />
        </Bakery>
      </Frame>
      {t >= S(a + 2) && t < S(a + 3) - 0.1 && <Card t={t} from={S(a + 2)} x={1260} y={170} w={520} h={180}><div style={{ fontSize: 30, color: "#6B7390" }}>RENT DUE FRIDAY</div><div style={{ fontSize: 80, color: "#D9434F" }}>$8,000</div></Card>}
      {t >= S(a + 4) && t < S(a + 5) - 0.1 && <Card t={t} from={S(a + 4)} x={1160} y={150} w={660} h={340}>
        <div style={{ fontSize: 30, color: "#6B7390" }}>ASCH'S LINES (1951)</div>
        <svg viewBox="0 0 600 200" style={{ width: "100%", height: 190 }}><line x1={80} y1={20} x2={80} y2={170} stroke="#0B0E1A" strokeWidth={10} />{[[260, 120], [380, 170], [500, 80]].map(([x, h], i) => <g key={x}><line x1={x} y1={20} x2={x} y2={20 + h * Math.min(1, ease(t, S(a + 4), S(a + 4) + 1))} stroke={i === 1 ? "#3BA55C" : "#0B0E1A"} strokeWidth={10} /></g>)}</svg>
        <div style={{ fontSize: 40, color: "#D9434F" }}>75% went along at least once</div>
      </Card>}
    </AbsoluteFill>
  );
};

// ---------- offer + prep: Max's invitation; Mom believes in you ----------
const Offer: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = first("offer");
  const cam = cuts(t, [[0, C(1180, 520, 2.4)], [S(a + 1) - 0.1, C(760, 520, 2.6)], [S(a + 2) - 0.1, C(960, 540, 1.4), C(960, 530, 1.55)]], t1);
  return (
    <AbsoluteFill>
      <Frame t={t} cam={cam} {...DAY}>
        <Hallway t={t}>
          <Person x={1180} y={985} look={MAX} mood="smug" t={t} p={pose("holdUp", { turn: 0.5 })} flip lookX={0.7} {...say(t, "MAX")} seed={3} hold={<g transform="rotate(-8)"><rect x={-60} y={-80} width={120} height={80} rx={6} fill="#1E0A10" stroke="#E8C46A" strokeWidth={4} /><text x={0} y={-34} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={18} fill="#E8C46A" transform="scale(-1 1)">GALA</text></g>} />
          <Person x={760} y={985} look={YOU} mood={t < S(a + 1) ? "neutral" : "smug"} t={t} p={pose(t < S(a + 1) ? "stand" : "hips", { turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
        </Hallway>
      </Frame>
      <Slam t={t} at={F(a + 2, 0.35)} text="300 × $1,000 = $300,000" color="#6BFFA6" size={92} y={140} />
    </AbsoluteFill>
  );
};
const Prep: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = first("prep");
  const cam = cuts(t, [[0, C(960, 540, 1.5)], [S(a + 1) - 0.1, C(760, 520, 2.5)], [S(a + 2) - 0.1, C(1160, 520, 2.6), C(1160, 510, 2.8)], [S(a + 3) - 0.1, C(960, 540, 1.6), C(960, 530, 1.8)]], t1);
  return (
    <AbsoluteFill>
      <Frame t={t} cam={cam} filter="saturate(1.05)" tint="#FFB36B" tintO={0.14}>
        <Bedroom t={t} clock="6:30" day="FRI">
          <Person x={1160} y={985} look={MOM} mood={t < S(a + 2) ? "shocked" : "love"} t={t} p={pose(t < S(a + 2) ? "hips" : "hug", { turn: 0.5 })} flip lookX={0.7} {...say(t, "MOM")} seed={4} />
          <Person x={760} y={985} look={{ ...YOU, outfit: "suit", top: "#1B1E2B", under: "#F2F4F8" }} mood={at<Mood>(t, [[0, "nervous"], [S(a + 1), "smug"], [S(a + 2), "shocked"], [S(a + 3), "love"]])} t={t} p={pose("stand", { turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
        </Bedroom>
      </Frame>
      <Slam t={t} at={F(a + 3, 0.15)} until={F(a + 3, 0.6)} text="NO DING" color="#FFFFFF" size={150} y={140} />
    </AbsoluteFill>
  );
};

// ---------- arrive: the mansion steps; the valet and Mrs. Vance ----------
const Arrive: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = first("arrive");
  const w = ease(t, S(a), S(a) + 2.4);
  const cam = cuts(t, [[0, C(960, 560, 1.3)], [S(a) + 0.1, C(1180, 520, 2.4)], [S(a + 2) - 0.1, C(1380, 520, 2.4)], [S(a + 3) - 0.1, C(960, 560, 1.4)], [S(a + 4) - 0.1, C(760, 520, 2.4)]], t1);
  return (
    <AbsoluteFill>
      <Frame t={t} cam={cam} {...NIGHT}>
        <Mansion t={t} burned={0}>
          <Person x={1180} y={985} look={VALET} mood="smug" t={t} p={pose("pointL", { turn: 0.5 })} flip lookX={0.7} {...say(t, "VALET")} seed={13} />
          <Person x={1380} y={985} look={{ ...extra(14), outfit: "blouse", top: "#7A3E9A", lashes: true }} mood="laugh" t={t} p={pose("hips", { turn: 0.5 })} flip lookX={0.7} {...say(t, "RICH")} seed={14} />
          <Person x={620 + w * 200} y={985} look={{ ...YOU, outfit: "suit", top: "#1B1E2B", under: "#F2F4F8" }} mood={t < S(a + 4) ? "smug" : "laugh"} t={t} p={w > 0 && w < 1 ? pose(walk(t), { turn: 0.5 }) : pose("hips", { turn: 0.5 })} lookX={0.7} seed={1} />
          <Person x={540 + w * 200} y={985} look={THEO} mood="laugh" t={t} p={w > 0 && w < 1 ? pose(walk(t), { turn: 0.5 }) : pose("point", { turn: 0.5 })} lookX={0.7} {...say(t, "THEO")} seed={2} />
        </Mansion>
      </Frame>
      <Chip t={t} from={0} text="FRIDAY · THE STERLING MANSION" />
    </AbsoluteFill>
  );
};

// ---------- gala: the room laughs, the landlord reveal, the deal, the count ----------
const GalaShot: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = first("gala");
  const cam = cuts(t, [[0, C(960, 760, 1.5)], [S(a + 1) - 0.1, C(960, 600, 1.0), C(960, 580, 1.15)], [S(a + 2) - 0.1, C(1300, 520, 2.4)], [S(a + 3) - 0.1, C(620, 520, 2.4)], [S(a + 4) - 0.1, C(960, 540, 1.6)], [S(a + 5) - 0.1, C(620, 520, 2.6), C(620, 510, 2.8)], [S(a + 6) - 0.1, C(960, 520, 2.6), C(960, 510, 2.9)], [S(a + 7) - 0.1, C(960, 600, 1.2), C(960, 560, 1.6)]], t1);
  return (
    <AbsoluteFill>
      <Frame t={t} cam={cam} {...GALA}>
        <Gala t={t} spot={1} fg={<Tables t={t} mood={t < S(a + 2) ? "laugh" : "shocked"} />}>
          <Person x={620} y={985} look={DAD} mood={t < S(a + 4) ? "smug" : "deadpan"} t={t} p={pose(t >= S(a + 5) && t < S(a + 6) ? "point" : "hips", { turn: 0.5 })} lookX={0.7} {...say(t, "DAD")} seed={12} />
          <Person x={1300} y={985} look={MAX} mood="laugh" t={t} p={pose(t >= S(a + 2) && t < S(a + 3) ? "pointL" : "hips", { turn: 0.5 })} flip lookX={0.7} {...say(t, "MAX")} seed={3} />
          <Person x={960} y={985} look={{ ...YOU, outfit: "suit", top: "#1B1E2B", under: "#F2F4F8" }} mood={at<Mood>(t, [[0, "smug"], [S(a + 2), "worried"], [S(a + 4), "shocked"], [S(a + 6), "determined"]])} t={t} p={pose("stand", { turn: 0 })} seed={1} sweat={t >= S(a + 4)} />
          <Person x={1700} y={985} look={AVA} mood={t < S(a + 2) ? "worried" : "sad"} t={t} p={pose("holdBoth", { turn: 0.5 })} flip lookX={0.7} seed={5} s={0.95} />
          <Tag t={t} at={S(a + 2) + 0.4} until={S(a + 4)} x={1700} y={380} text="AVA" bg="#C9B0FF" size={40} />
        </Gala>
      </Frame>
      <Slam t={t} at={F(a + 4, 0.3)} until={S(a + 5)} text="THE LANDLORD" color="#FF8A8A" size={140} y={140} />
      {t >= S(a + 6) && t < S(a + 7) && <div style={{ position: "absolute", top: 150, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 40, fontFamily: font, fontWeight: 900 }}>
        <div style={{ padding: "16px 30px", borderRadius: 24, background: "rgba(11,14,26,0.9)", border: "6px solid #6BFFA6", color: "#6BFFA6", fontSize: 48 }}>SING BADLY = $$$</div>
        <div style={{ padding: "16px 30px", borderRadius: 24, background: "rgba(11,14,26,0.9)", border: "6px solid #C9B0FF", color: "#C9B0FF", fontSize: 48 }}>SING WELL = AVA'S RENT</div>
      </div>}
      {t >= S(a + 7) && [3, 2, 1].map((n, i) => <Slam key={n} t={t} at={F(a + 7, 0.45 + i * 0.17)} until={F(a + 7, 0.62 + i * 0.17)} text={`${n}`} color="#FFE14A" size={300} y={180} />)}
    </AbsoluteFill>
  );
};

// ---------- song: the crack, Ava stands, the room follows (Asch), the card declined ----------
const Song: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = first("song");
  const stand = (i: number) => {
    const first1 = F(a + 3, 0.1), all = E(a + 3);
    return ease(t, first1 + (i % 12) * ((all - first1) / 12), first1 + (i % 12) * ((all - first1) / 12) + 0.4);
  };
  if (t >= S(a + 10) - 0.1) return (
    <AbsoluteFill>
      <Frame t={t} cam={cuts(t, [[0, C(960, 560, 1.3), C(960, 540, 1.45)]], t1)} {...NIGHT}>
        <Street t={t} light="red">
          <Person x={860} y={985} look={{ ...YOU, outfit: "suit", top: "#1B1E2B", under: "#F2F4F8" }} mood="love" t={t} p={pose(walk(t * 0.6), { turn: 0.5 })} lookX={0.7} seed={1} />
          <Person x={1040} y={985} look={AVA} mood="love" t={t} p={pose(walk(t * 0.6), { turn: 0.5 })} lookX={0.7} seed={5} />
        </Street>
      </Frame>
      <Chip t={t} from={S(a + 10)} text="PHONE: SILENT ALL NIGHT" />
    </AbsoluteFill>
  );
  const cam = cuts(t, [[0, C(960, 520, 2.4), C(960, 510, 2.7)], [S(a + 1) - 0.1, C(960, 640, 1.1)], [F(a + 1, 0.55), C(1700, 560, 2.2)], [S(a + 2) - 0.1, C(1700, 520, 2.6)], [S(a + 3) - 0.1, C(960, 700, 1.0), C(960, 680, 1.12)], [S(a + 4) - 0.1, C(960, 520, 2.6)], [S(a + 6) - 0.1, C(620, 520, 2.5)], [S(a + 7) - 0.1, C(1300, 520, 2.5)], [S(a + 8) - 0.1, C(620, 520, 2.5)], [S(a + 9) - 0.1, C(1300, 540, 1.6)]], t1);
  const avaUp = t >= F(a + 1, 0.6);
  return (
    <AbsoluteFill>
      <Frame t={t} cam={cam} {...GALA}>
        <Gala t={t} spot={1} fg={<Tables t={t} mood={t < F(a + 1, 0.6) ? "laugh" : "happy"} stand={stand} />}>
          <Person x={620} y={985} look={DAD} mood={t < S(a + 6) ? "shocked" : "deadpan"} t={t} p={pose(t >= S(a + 3) ? "cheer" : "hips", { turn: 0.5 })} lookX={0.7} {...say(t, "DAD")} seed={12} />
          <Person x={1300} y={985} look={MAX} mood={t < S(a + 7) ? "shocked" : "worried"} t={t} p={pose(t >= S(a + 7) ? "phone" : "stand", { turn: 0.5 })} flip lookX={0.7} {...say(t, "MAX")} seed={3} />
          <Person x={t >= S(a + 9) ? 1160 : 960} y={985} look={{ ...YOU, outfit: "suit", top: "#1B1E2B", under: "#F2F4F8" }} mood={at<Mood>(t, [[0, "determined"], [F(a, 0.6), "shocked"], [S(a + 3), "happy"], [S(a + 9), "love"]])} t={t} p={pose(t < S(a + 3) ? "holdBoth" : "cheer", { turn: t >= S(a + 9) ? 0.5 : 0 })} seed={1} />
          <Person x={t >= S(a + 9) ? 1400 : 1700} y={985} look={AVA} mood={avaUp ? "happy" : "sad"} t={t} p={pose(avaUp ? "cheer" : "holdBoth", { turn: 0.5 })} flip lookX={0.7} {...say(t, "AVA")} seed={5} s={0.95} />
        </Gala>
      </Frame>
      <Slam t={t} at={F(a + 5, 0.1)} until={S(a + 6)} text="ASCH" color="#FFE14A" size={260} y={140} />
      {t >= S(a + 7) && t < S(a + 9) - 0.1 && <Card t={t} from={S(a + 7)} x={1240} y={170} w={560} h={220}><div style={{ fontSize: 30, color: "#6B7390" }}>MAX'S CARD</div><div style={{ fontSize: 72, color: "#D9434F" }}>DECLINED</div><div style={{ fontSize: 28, color: "#0B0E1A" }}>−$41,000 this week</div></Card>}
      {t >= S(a + 6) && t < S(a + 7) && <Chip t={t} from={S(a + 6)} text="AVA'S RENT: CANCELLED" />}
    </AbsoluteFill>
  );
};

// ---------- twist: Theo's phone dings ----------
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = first("twist");
  const cam = cuts(t, [[0, C(960, 560, 1.4)], [S(a + 1) - 0.1, C(760, 520, 2.5)], [S(a + 2) - 0.1, C(1160, 600, 2.6)], [S(a + 3) - 0.1, C(760, 520, 2.6)], [S(a + 4) - 0.1, C(1100, 520, 2.6), C(1100, 510, 2.9)], [S(a + 5) - 0.1, C(1000, 560, 1.4)], [S(a + 6) - 0.1, C(760, 520, 2.7)], [S(a + 7) - 0.1, C(1100, 510, 3.0), C(1100, 500, 3.3)]], t1);
  return (
    <AbsoluteFill>
      <Frame t={t} cam={cam} {...NIGHT}>
        <Street t={t} light="red">
          <Car x={1500} y={985} t={0} />
          <Tag t={t} at={S(a + 5) + 0.4} until={S(a + 6)} x={1500} y={700} text="THEO'S CAR" bg="#FFE14A" size={40} />
          <Person x={1100} y={985} look={THEO} mood={at<Mood>(t, [[0, "smug"], [S(a + 2), "shocked"], [S(a + 4), "nervous"], [S(a + 7), "smug"]])} t={t} p={pose(t >= S(a + 2) && t < S(a + 5) ? "phone" : "hips", { turn: 0.5 })} flip lookX={0.7} {...say(t, "THEO")} seed={2} />
          <Person x={760} y={985} look={{ ...YOU, outfit: "suit", top: "#1B1E2B", under: "#F2F4F8" }} mood={at<Mood>(t, [[0, "happy"], [S(a + 2), "shocked"], [S(a + 4), "angry"], [S(a + 7), "shocked"]])} t={t} p={pose("stand", { turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
        </Street>
      </Frame>
      {t >= S(a + 2) && t < S(a + 3) + 1 && <div style={{ position: "absolute", right: 60, top: 160, width: 460, padding: "14px 22px", borderRadius: 22, background: "rgba(255,255,255,0.96)", border: "5px solid #FF8A8A", fontFamily: font, fontWeight: 900, transform: `scale(${Math.min(1, pop(t, S(a + 2)))})` }}>
        <div style={{ fontSize: 24, color: "#D9434F" }}>THEO'S PHONE</div><div style={{ fontSize: 44, color: "#0B0E1A" }}>+$1,000</div><div style={{ fontSize: 22, color: "#6B7390" }}>from: YOU</div></div>}
      <Slam t={t} at={F(a + 7, 0.3)} text="$2,400,000" color="#FF8A8A" size={170} y={140} />
    </AbsoluteFill>
  );
};
const EndCard: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <Frame t={t} cam={cuts(t, [[0, C(960, 520, 2.4), C(960, 510, 2.8)]], t1)} {...NIGHT}>
      <Street t={t} light="red">
        <Person x={960} y={985} look={{ ...YOU, outfit: "suit", top: "#1B1E2B", under: "#F2F4F8" }} mood="smug" t={t} p={pose("think", { turn: 0 })} seed={1} />
      </Street>
    </Frame>
    <Slam t={t} at={S(first("endcard")) + 0.6} text="WHO WOULD YOU FIND FIRST?" color="#FFE14A" size={96} y={140} />
  </AbsoluteFill>
);

const shots: Record<string, React.FC<ShotProps>> = { cold_open: ColdOpen, monday: Monday, school: School, stream: Stream, ladder: Ladder, cost: Cost, bakery: BakeryShot, offer: Offer, prep: Prep, arrive: Arrive, gala: GalaShot, song: Song, twist: Twist, endcard: EndCard };
const COLORS: Record<string, string> = { THEO: "#FFB37A", YOU: "#7FE3DD", AVA: "#C9B0FF", MOM: "#FF9EC0", MAX: "#9FD4FF", DAD: "#C9CED8", RICH: "#E8C46A", COACH: "#FF8A8A", TEACHER: "#8EE59B", SALES: "#F2C230", VALET: "#E8C46A" };
export const Episode: React.FC<{ captions?: boolean }> = ({ captions = true }) => (
  <Shell timeline={TL} name="doubt" shots={shots} colors={COLORS} captions={captions}
    titles={{ monday: "MONDAY", school: "TUESDAY", stream: "TUESDAY NIGHT", ladder: "WEDNESDAY", cost: "THURSDAY NIGHT", bakery: "ROSA'S BAKERY", prep: "FRIDAY", gala: "THE GALA", twist: "LATER" }}
    hud={(t, scene) => <>{<Dings t={t} />}<Counter t={t} value={earned} show={t >= S(first("monday")) && !["cold_open", "twist", "endcard"].includes(scene)} label="EARNED FROM DOUBT" /></>} />
);
