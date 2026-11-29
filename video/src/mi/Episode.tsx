// "What If You Got $1,000,000 Every Day (But Couldn't Spend It on Yourself)?" (episode 10), on the v2 kit.
// Motif: green straps of cash; money spent on yourself turns to grey smoke. Top right: YOUR OWN MONEY (earned
// from the videos), the only money that never turns to smoke. Timed from public/million/timeline.json.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/million/timeline.json";
import lips from "../../public/million/lips.json";
import { ease, pop } from "../ll/kit";
import { Layer, Bloom, keys, Person, pose, walk, poseAt, Mood, Tag, Slam, YOU, THEO, AVA, MOM, extra, Look, rnd, font } from "../v2/kit";
import { lines, at, cuts, C, WIDE, Frame, Flash, Card, VideoCard, Chip, Dark, Counter, Shell, ShotProps, Timeline } from "../v2/episode";
import { T, PhoneUp, Crowd, Cafeteria, Bedroom, Hallway, Counter as ShopCounter, Kitchen, Studio, Street, Car } from "../tw/sets";
import { Strap, CashPile, BillUp, Smoke, Diner, DinerCounter, Booth, Check, ShoeStore, ShoeBox, BedCash } from "./sets";

const TL = timeline as Timeline;
const { S, E, F, first, find, say } = lines(TL, lips);
export const DURATION = TL.duration;
const KATHY: Look = { skin: "#EBC0A4", hair: "#C9C3BA", hairStyle: "bob", top: "#E9A3B4", outfit: "apron", under: "#F7F3EA", lashes: true, glasses: true, tall: 1.02, pants: "#3A4868", shoes: "#2A2D3C", iris: "#5A7A9A" };
const CASHIER: Look = { ...extra(6), outfit: "tee", top: "#161A28" };
const MORNING = { filter: "saturate(1.1)", tint: "#FFC27A", tintO: 0.16 };
const NIGHT = { filter: "saturate(0.85) brightness(0.9)", tint: "#3A5FC8", tintO: 0.3 };

// the money I earn from the videos: 0 -> 8,400 -> 61,000 -> 240,000 -> 1,000,000, then given away live
const yours = (t: number) => {
  const p = find("Your first payout"), b = find("You check your bank"), g = find("Every check is yours");
  return keys(t, [[F(p, 0.18), 0], [F(p, 0.3), 8400], [F(p, 0.45), 8400], [F(p, 0.58), 61000], [F(p, 0.72), 61000], [F(p, 0.95), 240000], [F(b, 0.3), 240000], [F(b, 0.85), 1000000], [S(g - 1), 1000000], [E(g), 0]]);
};

// ---------- 1. cold open ----------
const ColdOpen: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(3) - 0.12) {
    const cam = cuts(t, [[0, C(720, 640, 1.55), C(760, 620, 1.75)], [S(1) - 0.1, C(900, 620, 1.12)], [S(2) - 0.1, C(1700, 520, 2.3)]], S(3));
    const theoIn = ease(t, S(2) - 0.6, S(2) + 0.2);
    return (
      <AbsoluteFill>
        <Frame t={t} cam={cam} {...MORNING}>
          <Bedroom t={t} clock="7:00" day="MONDAY">
            <BedCash n={54} t={t} />
            <CashPile x={640} y={830} n={12} s={0.9} glow />
            <Person x={1500} y={985} look={YOU} mood="shocked" t={t} p={pose("shrug", { turn: -0.5 })} flip lookX={0.6} lookY={0.4} seed={1} sweat />
            <Person x={lerpX(2150, 1760, theoIn)} y={985} look={THEO} mood="shocked" t={t} p={theoIn < 1 ? pose(walk(t), { turn: -0.6 }) : pose("facepalm", { turn: -0.5 })} flip lookX={0.8} lookY={0.4} {...say(t, "THEO")} seed={2} />
            <Tag t={t} at={S(1) + 0.6} until={S(2)} x={700} y={560} text="10,000 × $100" size={54} />
          </Bedroom>
        </Frame>
        <Slam t={t} at={0.02} until={S(1) - 0.1} text="$1,000,000" color="#6BFFA6" size={200} y={60} />
      </AbsoluteFill>
    );
  }
  // the sneaker store: the cash turns to smoke in the cashier's hand
  const burn = F(4, 0.15);
  const cam = cuts(t, [[S(3) - 0.12, C(960, 540, 1.1), C(980, 560, 1.2)], [F(3, 0.55), C(1060, 560, 2.0)], [S(4) - 0.1, C(1180, 520, 2.4), C(1180, 500, 2.8)], [S(5) - 0.1, C(900, 520, 1.6), C(900, 500, 1.9)]], t1);
  return (
    <AbsoluteFill>
      <Frame t={t} cam={cam}>
        <ShoeStore t={t}>
          <Person x={1260} y={985} look={CASHIER} mood={t > burn ? "shocked" : "happy"} t={t} p={pose("reach", { turn: -0.6, aR: 70, eR: 20 })} flip lookX={0.6} lookY={0.3} seed={6} cut={-262}
            hold={t < burn + 1.4 ? <g opacity={1 - ease(t, burn, burn + 1.2)}><BillUp s={1.2} /></g> : undefined} />
          <ShopCounter x={1300} y={990} w={560}><g transform="translate(-170 0)"><ShoeBox s={1.1} /></g><g transform="translate(140 0)"><rect x={-50} y={-70} width={100} height={70} rx={8} fill="#2A2D3C" /><rect x={-38} y={-60} width={76} height={30} rx={4} fill="#6BFFA6" opacity={0.7} /></g></ShopCounter>
          <Smoke t={t} at={burn} x={1170} y={600} s={1.1} />
          <Person x={840} y={985} look={YOU} mood={t > burn + 0.4 ? "shocked" : "smug"} t={t} p={t < burn ? pose("reach", { turn: 0.6, aR: 80, eR: 10 }) : pose("shrug", { turn: 0.6 })} lookX={0.7} seed={1} />
          <Tag t={t} at={S(3) + 0.5} until={burn} x={1130} y={330} text="$240 · FOR YOU" bg="#FFE14A" size={44} />
        </ShoeStore>
      </Frame>
      <Slam t={t} at={F(5, 0.45)} until={t1} text="NOT FOR YOU" color="#FF8A8A" size={150} y={50} />
    </AbsoluteFill>
  );
};
const lerpX = (a: number, b: number, k: number) => a + (b - a) * k;

// ---------- 2. promise ----------
const Promise: React.FC<ShotProps> = ({ t }) => {
  const a = first("promise"), b1 = F(a, 0.36), b2 = F(a, 0.58), b3 = F(a, 0.7), b4 = F(a, 0.84);
  const up = ease(t, b1 - 0.2, b1 + 0.3);
  return (
    <Dark t={t} c="#0E3A22">
      <g transform={`translate(${960 * 0.45 * up} ${20 * up}) scale(${1 - 0.45 * up})`}>
        <T x={960} y={170} s={72} w={900}>EVERY MORNING</T>
        <g transform={`translate(960 300) scale(${pop(t, S(a) + 0.4)})`}><T x={0} y={40} s={150} w={900} c="#6BFFA6">$1,000,000</T></g>
        <CashPile x={960} y={720} n={18} s={1.3} glow />
        <g transform={`translate(960 860) scale(${pop(t, F(a, 0.2))})`}><rect x={-330} y={-60} width={660} height={110} rx={30} fill="#3A0E14" stroke="#FF8A8A" strokeWidth={6} /><T x={0} y={18} s={56} w={900} c="#FFB0B0">YOU CAN ONLY GIVE IT</T></g>
      </g>
      {t > b1 && <g>
        <g transform={`translate(960 620) scale(${pop(t, b1)})`}><rect x={-250} y={-60} width={500} height={110} rx={30} fill="#0B0E1A" stroke="#FFFFFF" strokeWidth={6} /><T x={0} y={18} s={64} w={900}>IN 30 DAYS</T></g>
        <g transform={`translate(440 830) scale(${pop(t, b2)}) rotate(-4)`}><rect x={-220} y={-90} width={440} height={180} rx={28} fill="#3A0E14" stroke="#FF5C5C" strokeWidth={8} /><path d="M -140 -40 l 60 40 l -60 40 Z" fill="#FF5C5C" /><T x={40} y={26} s={76} w={900}>VIRAL</T></g>
        <g transform={`translate(960 850) scale(${pop(t, b3)})`}><rect x={-240} y={-90} width={480} height={180} rx={28} fill="#0E3A22" stroke="#3BE07A" strokeWidth={8} /><T x={0} y={-10} s={40} w={900} c="#FFFFFF">YOUR OWN</T><T x={0} y={46} s={52} w={900} c="#6BFFA6">MONEY</T></g>
        <g transform={`translate(1480 830) scale(${pop(t, b4)}) rotate(4)`}><rect x={-240} y={-90} width={480} height={180} rx={28} fill="#2A1E5E" stroke="#B79CFF" strokeWidth={8} /><T x={0} y={-6} s={44} w={900}>WHO SENDS IT?</T><T x={0} y={52} s={40} w={900} c="#B79CFF">— K</T></g>
      </g>}
    </Dark>
  );
};

// ---------- 3. rules ----------
const Note: React.FC<{ s?: number; text?: string; sign?: string }> = ({ s = 1, text = "Spend it on them.", sign = "— K" }) => (
  <g transform={`scale(${s}) rotate(-3)`}>
    <rect x={-210} y={-130} width={420} height={260} rx={8} fill="#FFFBEA" stroke="#D9C9A0" strokeWidth={4} />
    {[0, 1, 2, 3].map((k) => <line key={k} x1={-180} y1={-60 + k * 46} x2={180} y2={-60 + k * 46} stroke="#C9D6EE" strokeWidth={3} />)}
    <text x={-170} y={-10} fontFamily="'Caveat', 'Comic Sans MS', cursive" fontSize={54} fill="#2A3A7A">{text}</text>
    <text x={120} y={80} fontFamily="'Caveat', 'Comic Sans MS', cursive" fontSize={60} fill="#2A3A7A" textAnchor="middle">{sign}</text>
  </g>
);
const Rules: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = first("rules");
  if (t < S(a + 2) - 0.12) {
    const night = t >= F(a, 0.55), gone = F(a, 0.7);
    return (
      <Dark t={t}>
        <T x={960} y={140} s={72} w={900}>THE RULES</T>
        <g transform={`translate(560 520) scale(${pop(t, S(a) + 0.5)})`}>
          <circle r={150} fill="#F7F3EA" stroke="#2E3550" strokeWidth={12} /><line x1={0} y1={0} x2={0} y2={-80} stroke="#2E3550" strokeWidth={12} strokeLinecap="round" transform="rotate(210)" /><line x1={0} y1={0} x2={0} y2={-110} stroke="#2E3550" strokeWidth={8} strokeLinecap="round" />
          <T x={0} y={230} s={64} w={900} c="#FFE14A">7:00 A.M.</T><T x={0} y={300} s={44} w={900} c="#6BFFA6">+ $1,000,000</T>
        </g>
        {night && <g transform={`translate(1360 520) scale(${pop(t, F(a, 0.55))})`}>
          <circle r={150} fill="#1B1F4A" stroke="#DCE6FF" strokeWidth={12} /><line x1={0} y1={0} x2={0} y2={-110} stroke="#DCE6FF" strokeWidth={10} strokeLinecap="round" /><line x1={0} y1={0} x2={0} y2={-80} stroke="#DCE6FF" strokeWidth={12} strokeLinecap="round" />
          <T x={0} y={230} s={64} w={900} c="#DCE6FF">MIDNIGHT</T><T x={0} y={300} s={44} w={900} c="#FF8A8A">LEFTOVERS VANISH</T>
          <g opacity={1 - ease(t, gone, gone + 1)}><CashPile x={0} y={60} n={5} s={0.7} /></g>
          <Smoke t={t} at={gone} x={0} y={60} s={0.8} />
        </g>}
      </Dark>
    );
  }
  if (t < S(a + 3) - 0.12) {
    const i = a + 2, r = F(i, 0.5);
    return (
      <Dark t={t}>
        <g transform={`translate(560 540) scale(${pop(t, S(i) + 0.2)})`}>
          <rect x={-340} y={-300} width={680} height={600} rx={36} fill="#2A0E14" stroke="#FF6B6B" strokeWidth={8} />
          <T x={0} y={-220} s={56} w={900} c="#FF9A9A">FOR YOU</T>
          <g opacity={1 - ease(t, S(i) + 1.0, S(i) + 2.2)}><CashPile x={0} y={60} n={6} s={0.9} /></g>
          <Smoke t={t} at={S(i) + 1.0} x={0} y={60} />
          <T x={0} y={240} s={64} w={900}>SMOKE</T>
        </g>
        <g transform={`translate(1360 540) scale(${pop(t, r)})`}>
          <rect x={-340} y={-300} width={680} height={600} rx={36} fill="#0E3A22" stroke="#3BE07A" strokeWidth={8} />
          <T x={0} y={-220} s={56} w={900} c="#6BFFA6">FOR ANYONE ELSE</T>
          <CashPile x={0} y={60} n={6} s={0.9} glow />
          <path d="M 0 -60 l -40 -40 a 28 28 0 0 1 40 -30 a 28 28 0 0 1 40 30 Z" fill="#FF5C7A" transform={`translate(0 ${-Math.abs(Math.sin(t * 3)) * 10})`} />
          <T x={0} y={240} s={64} w={900}>IT WORKS</T>
        </g>
      </Dark>
    );
  }
  const cam = cuts(t, [[0, C(700, 600, 1.6), C(720, 580, 1.9)], [S(a + 3) - 0.1, C(1180, 520, 2.5)], [S(a + 4) - 0.1, C(1180, 520, 2.1), C(1180, 500, 2.6)]], t1);
  return (
    <AbsoluteFill>
      <Frame t={t} cam={cam} {...MORNING}>
        <Bedroom t={t} clock="7:01" day="MONDAY">
          <BedCash n={30} t={t} />
          <CashPile x={640} y={830} n={10} s={0.9} />
          <g transform={`translate(700 560) scale(${pop(t, S(a + 2) + 0.2) * 0.9})`}><Note /></g>
          <Person x={1180} y={985} look={YOU} mood={t >= S(a + 4) ? "worried" : "shocked"} t={t} p={pose("think", { turn: -0.5 })} flip lookX={0.7} lookY={0.3} {...say(t, "YOU")} seed={1} />
          <Tag t={t} at={S(a + 4) + 0.8} x={1180} y={340} text="WHO IS K?" bg="#B79CFF" size={44} />
        </Bedroom>
      </Frame>
    </AbsoluteFill>
  );
};

// ---------- 4. day 1 ----------
const Bills: React.FC<{ t: number; at: number }> = ({ t, at: a }) => (
  <g>{[["CAR LOAN", "$18,400"], ["CREDIT CARD", "$9,200"], ["MORTGAGE", "$212,000"]].map(([n, v], i) => {
    const k = pop(t, a + i * 0.9), st = pop(t, a + i * 0.9 + 0.45);
    return (
      <g key={n} transform={`translate(${520 + i * 440} 380) scale(${k}) rotate(${(i - 1) * 4})`}>
        <rect x={-180} y={-130} width={360} height={260} rx={14} fill="#FFFFFF" stroke="#0B0E1A" strokeWidth={6} />
        <T x={0} y={-70} s={38} w={900} c="#3A3F52">{n}</T><T x={0} y={0} s={56} w={900} c="#C2464E">{v}</T>
        <g transform={`rotate(-14) scale(${st > 0 ? 2.2 - 1.2 * Math.min(1, st) : 0})`} opacity={Math.min(1, st)}><rect x={-120} y={20} width={240} height={86} rx={10} fill="none" stroke="#2FA35A" strokeWidth={10} /><T x={0} y={88} s={64} w={900} c="#2FA35A">PAID</T></g>
      </g>
    );
  })}</g>
);
const Day1: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = first("day1");
  if (t < S(a + 4) - 0.12) {
    const cam = cuts(t, [[0, C(960, 540, 1.1), C(980, 540, 1.2)], [S(a + 2) - 0.1, C(1260, 520, 2.4)], [S(a + 3) - 0.1, C(760, 520, 2.4)]], S(a + 4));
    return (
      <AbsoluteFill>
        <Frame t={t} cam={cam} {...MORNING}>
          <Kitchen t={t}>
            <Person x={1260} y={985} look={MOM} mood={t >= S(a + 1) + 0.5 ? "shocked" : "neutral"} t={t} p={pose(t >= S(a + 2) ? "hips" : "phone", { turn: -0.5 })} flip lookX={0.7} {...say(t, "MOM")} seed={4} hold={t < S(a + 2) ? <g transform="rotate(-10)"><PhoneUp c="#D8607A" /></g> : undefined} />
            <Person x={760} y={985} look={YOU} mood="smug" t={t} p={pose(t >= S(a + 3) ? "shrug" : "hold", { turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} hold={<g transform="translate(0 -10)"><Strap s={1.2} /></g>} />
          </Kitchen>
        </Frame>
        {t >= S(a + 1) && t < S(a + 2) - 0.1 && <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}><Bills t={t} at={S(a + 1) + 0.2} /></svg>}
        <Chip t={t} from={S(a)} to={S(a + 4)} text="DAY 1" />
      </AbsoluteFill>
    );
  }
  if (t < S(a + 5) - 0.12) {
    const i = a + 4;
    return (
      <AbsoluteFill>
        <Frame t={t} cam={cuts(t, [[0, C(960, 560, 1.15), C(900, 560, 1.3)], [F(i, 0.4), C(1260, 520, 2.2)]], S(a + 5))} {...MORNING}>
          <Cafeteria t={t} crowd={false}>
            <Crowd t={t} n={9} x0={-40} x1={900} y={905} s={0.62} seed={2} mood="laugh" cheer />
            {Array.from({ length: 8 }, (_, k) => <g key={k} transform={`translate(${120 + k * 100} ${700 - (k % 3) * 24}) scale(${pop(t, S(i) + 0.3 + k * 0.08)})`}><rect x={-44} y={-12} width={88} height={14} rx={3} fill="#E9C27A" /><rect x={-40} y={-24} width={80} height={14} rx={3} fill="#D9A84E" /><T x={0} y={-12} s={10} w={900} c="#7A4A00">PIZZA</T></g>)}
            <Person x={1260} y={985} look={THEO} mood="laugh" t={t} p={pose("holdUp", { turn: -0.4 })} flip seed={2} hold={<g transform="translate(-10 -20)"><rect x={-60} y={-44} width={120} height={80} rx={6} fill="#C9CED8" /><rect x={-52} y={-38} width={104} height={62} rx={4} fill="#5BC8F0" /></g>} />
            <Person x={1600} y={985} look={YOU} mood="happy" t={t} p={pose("wave", { turn: -0.4 })} flip seed={1} />
            <Tag t={t} at={S(i) + 0.4} x={500} y={330} text="LUNCH FOR 1,200 KIDS" size={60} />
            <Tag t={t} at={F(i, 0.4)} x={1260} y={330} text="NEW LAPTOP" bg="#F08A3C" fg="#FFFFFF" size={40} />
          </Cafeteria>
        </Frame>
        <Chip t={t} from={F(i, 0.6)} text="9:00 PM · $600,000 LEFT" />
      </AbsoluteFill>
    );
  }
  const gone = S(a + 5) + 0.4;
  return (
    <AbsoluteFill>
      <Frame t={t} cam={cuts(t, [[0, C(700, 640, 1.5), C(720, 650, 1.8)]], t1)} {...NIGHT}>
        <Bedroom t={t} clock="12:00" day="MONDAY" night>
          <g opacity={1 - ease(t, gone, gone + 1.4)}><CashPile x={680} y={840} n={14} s={0.9} /></g>
          <Smoke t={t} at={gone} x={680} y={830} s={1.4} />
        </Bedroom>
      </Frame>
    </AbsoluteFill>
  );
};

// ---------- 5. the study ----------
const Study: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = first("study");
  if (t < S(a + 1) - 0.12) {
    const g = (x: number, c: string, happy: boolean, from: number, label: string) => (
      <g transform={`translate(${x} 600) scale(${pop(t, from)})`}>
        {[0, 1, 2].map((k) => <g key={k} transform={`translate(${(k - 1) * 150} 0) scale(0.5)`}><Person x={0} y={260} look={extra(k + (happy ? 2 : 7))} mood={happy ? "laugh" : "neutral"} t={t} p={pose(happy ? "cheer" : "stand")} shadow={false} seed={k + (happy ? 3 : 9)} /></g>)}
        <T x={0} y={190} s={44} w={900} c={c}>{label}</T>
      </g>
    );
    return (
      <Dark t={t}>
        <T x={960} y={140} s={44} w={900} c="#9FE8C0" ls={3}>2008 · HARVARD + UNIVERSITY OF BRITISH COLUMBIA</T>
        {g(560, "#6BFFA6", true, F(a, 0.45), "SPENT IT ON SOMEONE ELSE")}
        {g(1360, "#AEB6CC", false, F(a, 0.7), "SPENT IT ON THEMSELVES")}
        <g transform={`translate(560 280) scale(${pop(t, F(a, 0.85))})`}><rect x={-200} y={-46} width={400} height={92} rx={24} fill="#3BE07A" /><T x={0} y={18} s={48} w={900} c="#0B0E1A">HAPPIER</T></g>
        <T x={960} y={1000} s={26} w={700} c="#8A93AE">Dunn, Aknin &amp; Norton, Science (2008)</T>
      </Dark>
    );
  }
  return (
    <AbsoluteFill>
      <Frame t={t} cam={cuts(t, [[0, C(560, 620, 2.0), C(560, 610, 2.4)]], t1)} {...NIGHT}>
        <Bedroom t={t} clock="12:01" day="TUESDAY" night>
          <g transform="rotate(-50 560 830)"><Person x={560} y={1020} look={YOU} mood="happy" t={t} s={0.95} p={pose({ turn: 0.4 })} cut={-205} shadow={false} seed={1} /></g>
          <rect x={200} y={826} width={860} height={130} rx={26} fill="#4B6FC2" /><rect x={200} y={826} width={860} height={36} rx={18} fill="#6F8FDB" />
          <Tag t={t} at={S(a + 1) + 1.2} x={620} y={500} text="$0 IN YOUR POCKET" bg="#DCE6FF" size={40} />
        </Bedroom>
      </Frame>
    </AbsoluteFill>
  );
};

// ---------- 6. the diner ----------
const DinerScene: React.FC<{ t: number; t1: number; a: number; night?: boolean; children?: React.ReactNode; cam: ReturnType<typeof cuts> }> = ({ t, night, children, cam }) => (
  <Frame t={t} cam={cam} {...(night ? NIGHT : MORNING)}>
    <Diner t={t} night={night}>
      <Booth x={180} y={985} />
      {children}
    </Diner>
  </Frame>
);
const DinerShot: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = first("diner"), tip = F(a + 1, 0.55);
  const cam = cuts(t, [[0, WIDE, C(960, 560, 1.12)], [F(a, 0.5), C(1240, 520, 2.4)], [S(a + 1) - 0.1, C(1050, 640, 2.2), C(1050, 660, 2.6)], [S(a + 2) - 0.1, C(1240, 510, 2.6)], [S(a + 3) - 0.1, C(820, 520, 2.6)], [S(a + 4) - 0.1, C(500, 520, 2.0), C(560, 520, 2.4)]], t1);
  return (
    <AbsoluteFill>
      <DinerScene t={t} t1={t1} a={a} cam={cam}>
        <Person x={1240} y={985} look={KATHY} mood={at<Mood>(t, [[0, "happy"], [tip + 0.3, "shocked"], [S(a + 3) + 0.4, "cry"]])} t={t} p={poseAt(t, [[0, pose("hold", { turn: -0.5 })], [tip, pose("holdBoth", { turn: -0.4 })]])} flip lookX={0.7} lookY={0.2} {...say(t, "KATHY")} seed={5} cut={-262} tear={t > S(a + 3) + 0.4}
          hold={t < tip ? <g transform="translate(0 -10)"><rect x={-26} y={-60} width={52} height={60} rx={8} fill="#3A3F52" /><rect x={-20} y={-54} width={40} height={14} fill="#5A3A22" /></g> : undefined} />
        <DinerCounter x={1050} y={990} w={900}>
          <g transform="translate(-20 0)"><Check amount="$14.00" tip={t > tip ? "$10,000" : undefined} s={1.1} /></g>
          {t > tip && <g transform={`translate(110 0) scale(${pop(t, tip)})`}><Strap s={1.1} /></g>}
          <g transform="translate(-300 0)"><ellipse cx={0} cy={-6} rx={50} ry={10} fill="#FFFFFF" /><rect x={-26} y={-40} width={52} height={34} rx={6} fill="#F7F3EA" /></g>
        </DinerCounter>
        <Person x={820} y={985} look={YOU} mood={t > S(a + 3) ? "smug" : "neutral"} t={t} p={t > tip - 0.4 && t < tip + 0.8 ? pose("reach", { turn: 0.5, aR: 80, eR: 20 }) : pose({ turn: 0.6 })} lookX={0.8} {...say(t, "YOU")} seed={1} />
        <Person x={500} y={985} look={THEO} mood="shocked" t={t} p={pose("phone", { turn: 0.5, aR: 110, eR: 100 })} lookX={0.8} seed={2} hold={<g transform="rotate(80)"><PhoneUp /></g>} />
        <Tag t={t} at={F(a, 0.3)} until={F(a, 0.5)} x={1240} y={300} text="KATHY · 11 YEARS OF DOUBLES" bg="#E9A3B4" size={34} />
        {t >= S(a + 4) && <Tag t={t} at={S(a + 4) + 0.2} x={500} y={360} text="● REC" bg="#FF3B3B" fg="#FFFFFF" size={40} />}
      </DinerScene>
      <Chip t={t} from={S(a) + 0.2} to={F(a, 0.6)} text="DAY 3 · ROUTE 9 DINER" />
    </AbsoluteFill>
  );
};

// ---------- 7. viral ----------
const Viral: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = first("viral");
  const views = (x: number) => Math.round(keys(x, [[S(a) + 0.3, 0], [E(a), 4000000]])).toLocaleString("en-US");
  if (t < S(a + 1) - 0.12) return (
    <AbsoluteFill>
      <DinerScene t={t} t1={t1} a={a} cam={C(1000, 540, 1.2)}><Person x={1240} y={985} look={KATHY} mood="cry" t={t} p={pose("holdBoth", { turn: -0.4 })} flip seed={5} cut={-262} tear /><DinerCounter x={1050} y={990} w={900} /></DinerScene>
      <VideoCard t={t} from={S(a) + 0.1} to={S(a + 1) - 0.1} x={960} y={500} title="I LEFT A $10,000 TIP" views={`${views(t)} views`}><CashPile x={0} y={60} n={6} s={0.9} glow /></VideoCard>
    </AbsoluteFill>
  );
  if (t < S(a + 3) - 0.12) return (
    <Dark t={t} c="#3A0E14">
      <T x={960} y={160} s={44} w={900} c="#FFB0B0" ls={3}>YOUTUBE PAYS CREATORS</T>
      <g transform={`translate(960 470) scale(${pop(t, S(a + 1) + 0.6)})`}><T x={0} y={80} s={300} w={900} c="#FFE14A">55%</T></g>
      <T x={960} y={680} s={52} w={900}>OF THE AD MONEY ON THEIR VIDEOS</T>
      {t >= S(a + 2) - 0.1 && <g transform={`translate(960 840) scale(${pop(t, S(a + 2))})`}><rect x={-380} y={-60} width={760} height={120} rx={30} fill="#0E3A22" stroke="#3BE07A" strokeWidth={8} /><T x={0} y={22} s={52} w={900} c="#6BFFA6">YOURS · NEVER TURNS TO SMOKE</T></g>}
      <T x={960} y={1010} s={24} w={700} c="#8A93AE">YouTube Help: partner earnings overview</T>
    </Dark>
  );
  if (t < S(a + 5) - 0.12) {
    // the giving montage: three gifts on three cards over the street
    const g = a + 4;
    const gifts: [string, React.ReactNode][] = [["A CAR FOR A PIZZA DRIVER", <g transform="translate(0 70) scale(0.7)"><Car x={0} y={0} t={t} /></g>], ["A YEAR OF RENT FOR A NURSE", <g transform="translate(0 40)"><rect x={-120} y={-90} width={240} height={140} rx={10} fill="#E9E2D0" /><path d="M -140 -80 L 0 -170 L 140 -80 Z" fill="#C2464E" /><rect x={-30} y={-10} width={60} height={60} fill="#7A5A3A" /><T x={0} y={-120} s={26} w={900}>12 × RENT</T></g>], ["A TOY STORE FOR A CHILDREN'S HOSPITAL", <g transform="translate(0 40)">{Array.from({ length: 6 }, (_, k) => <rect key={k} x={-150 + (k % 3) * 100} y={-80 + Math.floor(k / 3) * 70} width={80} height={60} rx={8} fill={["#E25C5C", "#5E78C9", "#F2B640", "#5FA86A", "#9A76CC", "#4BA7B8"][k]} />)}<circle cx={0} cy={-120} r={30} fill="#F2B640" /></g>]];
    return (
      <AbsoluteFill>
        <Frame t={t} cam={cuts(t, [[0, C(960, 560, 1.2), C(1000, 540, 1.35)]], S(a + 5))}>
          <Street t={t} light="green"><Person x={760} y={985} look={YOU} mood="happy" t={t} p={pose("holdUp", { turn: 0.5 })} lookX={0.7} seed={1} hold={<Strap s={1.2} />} /><Person x={1180} y={985} look={extra(3)} mood="shocked" t={t} p={pose("facepalm", { turn: -0.5 })} flip seed={8} /><Person x={420} y={985} look={THEO} mood="happy" t={t} p={pose("phone", { turn: 0.5, aR: 110, eR: 100 })} lookX={0.8} seed={2} hold={<g transform="rotate(80)"><PhoneUp /></g>} /></Street>
        </Frame>
        {gifts.map(([label, art], k) => { const from = k === 0 ? S(g) : F(g, 0.18 + k * 0.3); const to = k === 2 ? S(a + 5) - 0.1 : F(g, 0.18 + (k + 1) * 0.3); return (
          <Card key={k} t={t} from={from} to={to} x={960} y={460} w={720} h={480} rot={k % 2 ? 3 : -3}><g transform="translate(0 -40)">{art}</g><T x={0} y={190} s={36} w={900} c="#0B0E1A">{label}</T></Card>); })}
        <Slam t={t} at={S(a + 3) + 0.2} until={S(g) - 0.05} text="EVERY DAY" color="#6BFFA6" size={140} y={60} />
      </AbsoluteFill>
    );
  }
  const p = a + 6;
  return (
    <AbsoluteFill>
      <Frame t={t} cam={cuts(t, [[0, C(1180, 520, 2.3), C(1180, 500, 2.7)], [S(p) - 0.1, C(960, 540, 1.2)]], t1)} {...MORNING}>
        <Bedroom t={t} clock="4:20" day="DAY 12">
          <Person x={1180} y={985} look={THEO} mood="laugh" t={t} p={pose("cheer", { y: -20 - Math.abs(Math.sin(t * 9)) * 30 })} flip {...say(t, "THEO")} seed={2} />
          <Person x={760} y={985} look={YOU} mood="happy" t={t} p={pose(t >= S(p) ? "phone" : "cheer", { turn: 0.5 })} lookX={0.7} seed={1} hold={t >= S(p) ? <g transform="rotate(-10)"><PhoneUp /></g> : undefined} />
          <g transform={`translate(960 400) scale(${pop(t, S(a + 5) + 0.3)})`}><rect x={-150} y={-190} width={300} height={380} rx={20} fill="#E9C24A" stroke="#B8902A" strokeWidth={8} /><path d="M -40 -60 l 90 50 l -90 50 Z" fill="#FFFFFF" /><T x={0} y={120} s={40} w={900} c="#5A4310">10,000,000</T><T x={0} y={160} s={22} w={900} c="#5A4310">SUBSCRIBERS</T></g>
        </Bedroom>
      </Frame>
      {t >= S(p) && <Card t={t} from={F(p, 0.72)} to={t1} x={1400} y={720} w={560} h={240} rot={2}><T x={0} y={-50} s={30} w={900} c="#8A6A3C">SPONSOR OFFER</T><T x={0} y={30} s={84} w={900} c="#1F7A45">$240,000</T><T x={0} y={84} s={26} w={800} c="#3A3F52">for one video</T></Card>}
    </AbsoluteFill>
  );
};

// ---------- 8. the loophole ----------
const Loophole: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = first("loophole"), burn = F(a + 2, 0.55);
  const cam = cuts(t, [[0, C(960, 560, 1.2)], [S(a + 1) - 0.1, C(1240, 520, 2.4)], [S(a + 2) - 0.1, C(960, 600, 1.4), C(980, 620, 1.6)], [S(a + 3) - 0.1, C(760, 520, 2.2)]], t1);
  return (
    <AbsoluteFill>
      <Frame t={t} cam={cam}>
        <Street t={t} light="green">
          <g opacity={1 - ease(t, burn, burn + 1.5)}><Car x={980} y={985} t={0} /></g>
          <Smoke t={t} at={burn} x={980} y={900} s={2.4} d={2.6} />
          <Person x={1240} y={985} look={THEO} mood={t > burn ? "shocked" : "smug"} t={t} p={pose(t < S(a + 2) ? "holdUp" : "shrug", { turn: -0.5 })} flip lookX={0.7} {...say(t, "THEO")} seed={2} hold={t < S(a + 2) ? <g transform="translate(0 -20)"><circle r={14} fill="none" stroke="#C9CED8" strokeWidth={5} /><rect x={-4} y={12} width={8} height={36} rx={3} fill="#C9CED8" /></g> : undefined} />
          <Person x={760} y={985} look={YOU} mood={t > burn ? "deadpan" : "happy"} t={t} p={pose(t > burn ? "shrug" : "stand", { turn: 0.5 })} lookX={0.7} seed={1} />
          <Tag t={t} at={S(a + 2) + 0.2} until={burn} x={980} y={560} text="BOUGHT WITH THE MILLION" bg="#FFE14A" size={36} />
        </Street>
      </Frame>
      <Slam t={t} at={F(a + 3, 0.4)} until={t1} text="IT KNOWS" color="#FF8A8A" size={160} y={60} />
    </AbsoluteFill>
  );
};

// ---------- 9. the cost, Ava ----------
const Messages: React.FC<{ t: number; from: number }> = ({ t, from }) => (
  <Card t={t} from={from} x={1420} y={480} w={560} h={720} rot={3} bg="#11131E">
    <rect x={-250} y={-330} width={500} height={70} rx={14} fill="#1F2440" /><T x={0} y={-284} s={30} w={900} c="#FFFFFF">400 NEW MESSAGES</T>
    {["can u send me $500", "bro remember me??", "need rent help", "hey stranger :)", "u owe me lunch lol", "my cousin needs a car"].map((m, k) => (
      <g key={k} transform={`translate(0 ${-200 + k * 92})`} opacity={Math.min(1, pop(t, from + 0.3 + k * 0.25))}><rect x={-230} y={-34} width={460} height={70} rx={20} fill="#2A3050" /><T x={-200} y={10} s={28} w={700} c="#DCE6FF" a="start">{m}</T></g>
    ))}
  </Card>
);
const Cost: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = first("cost");
  const cam = cuts(t, [[0, C(960, 540, 1.1), C(960, 540, 1.2)], [S(a + 1) - 0.1, C(760, 540, 1.6)], [S(a + 2) - 0.1, C(760, 510, 2.6), C(760, 500, 3.0)]], t1);
  return (
    <AbsoluteFill>
      <Frame t={t} cam={cam} filter={t >= S(a + 2) ? "saturate(0.7)" : undefined}>
        <Hallway t={t}>
          {t < S(a + 2) && <Crowd t={t} n={6} x0={180} x1={560} y={985} s={0.95} seed={3} mood="happy" />}
          {t < S(a + 2) && <Crowd t={t} n={5} x0={1000} x1={1500} y={985} s={0.95} seed={8} mood="happy" />}
          <Person x={760} y={985} look={YOU} mood={t >= S(a + 2) ? "sad" : "nervous"} t={t} p={pose(t >= S(a + 1) && t < S(a + 2) ? "phone" : "stand", { turn: 0.3 })} lookX={0.4} seed={1} hold={t >= S(a + 1) && t < S(a + 2) ? <g transform="rotate(-10)"><PhoneUp /></g> : undefined} />
        </Hallway>
      </Frame>
      {t >= S(a + 1) && t < S(a + 2) - 0.1 && <Messages t={t} from={S(a + 1) + 0.2} />}
    </AbsoluteFill>
  );
};
const AvaShot: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = first("ava");
  const cam = cuts(t, [[0, C(960, 540, 1.4), C(980, 530, 1.55)], [S(a + 1) - 0.1, C(1180, 520, 2.6)], [S(a + 2) - 0.1, C(760, 520, 2.6)], [S(a + 3) - 0.1, C(1180, 510, 2.6), C(1180, 500, 3.0)], [S(a + 4) - 0.1, C(970, 520, 1.6), C(970, 510, 1.9)]], t1);
  return (
    <AbsoluteFill>
      <Frame t={t} cam={cam} {...MORNING}>
        <Hallway t={t}>
          <Person x={1180} y={985} look={AVA} mood={at<Mood>(t, [[0, "deadpan"], [S(a + 1), "neutral"], [S(a + 3), "smug"], [S(a + 4), "happy"]])} t={t} p={pose(t >= S(a + 3) ? "hips" : "stand", { turn: 0.5 })} flip lookX={0.7} {...say(t, "AVA")} seed={3} />
          <Person x={760} y={985} look={YOU} mood={at<Mood>(t, [[0, "neutral"], [S(a + 3) + 0.4, "shocked"], [S(a + 4) + 1, "love"]])} t={t} p={pose(t >= S(a) && t < S(a + 1) ? "holdUp" : "stand", { turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} hold={t < S(a + 1) ? <Strap s={1.1} /> : undefined} />
          <Tag t={t} at={S(a) + 0.8} until={S(a + 1)} x={1180} y={300} text="WON'T TAKE A DOLLAR" bg="#B79CFF" size={36} />
        </Hallway>
      </Frame>
    </AbsoluteFill>
  );
};

// ---------- 10. the offer, day 30 ----------
const Offer: React.FC<ShotProps> = ({ t }) => {
  const a = first("offer"), fam = S(a + 2);
  return (
    <Dark t={t} c="#2A1458">
      <g transform={`translate(960 ${t < fam ? 520 : 330}) scale(${pop(t, S(a) + 0.2) * (t < fam ? 1 : 0.72)})`}>
        <rect x={-620} y={-300} width={1240} height={560} rx={30} fill="#FFFFFF" stroke="#0B0E1A" strokeWidth={8} /><rect x={-620} y={-300} width={1240} height={90} rx={30} fill="#2A1E6A" /><T x={-580} y={-240} s={40} w={900} a="start">NEW EMAIL · SPONSOR</T>
        <T x={-570} y={-130} s={60} w={900} c="#0B0E1A" a="start">TOMORROW · LIVE · 1 HOUR</T>
        <g opacity={ease(t, S(a + 1), S(a + 1) + 0.2)}>
          <T x={-570} y={-40} s={44} w={800} c="#3A3F52" a="start">Give away $1,000,000 to 100 families.</T>
          <T x={-570} y={50} s={44} w={800} c="#3A3F52" a="start">We pay you:</T>
          <T x={-570} y={170} s={110} w={900} c="#1F7A45" a="start">$1,000,000</T>
        </g>
      </g>
      {t >= fam && Array.from({ length: 100 }, (_, k) => <g key={k} transform={`translate(${280 + (k % 20) * 72} ${700 + Math.floor(k / 20) * 70}) scale(${pop(t, fam + 0.2 + k * 0.02) * 0.6})`}><circle cy={-30} r={18} fill={["#F0BE9C", "#C98B62", "#8A5A40", "#E2A27A"][k % 4]} /><rect x={-22} y={-10} width={44} height={40} rx={14} fill={["#5E78C9", "#D9607A", "#5FA86A", "#E0A53C", "#9A76CC"][k % 5]} /></g>)}
      {t >= fam && <T x={960} y={1060} s={40} w={900} c="#FFE14A">100 FAMILIES · ALREADY TOLD</T>}
    </Dark>
  );
};
const Day30: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = first("day30"), bank = find("You check your bank");
  const cam = cuts(t, [[0, C(960, 540, 1.1)], [S(a + 1) - 0.1, C(640, 700, 1.9), C(640, 720, 2.3)], [S(a + 3) - 0.1, C(1500, 520, 2.3)], [S(bank) - 0.1, C(960, 520, 1.3)]], t1);
  return (
    <AbsoluteFill>
      <Frame t={t} cam={cam} filter="saturate(0.8)" tint="#7A9AD8" tintO={0.2}>
        <Bedroom t={t} clock="7:00" day="DAY 30">
          <Person x={1150} y={985} look={YOU} mood={t >= S(bank) ? "determined" : "shocked"} t={t} p={pose(t >= S(bank) ? "phone" : "shrug", { turn: -0.4 })} flip lookX={0.5} lookY={0.4} seed={1} hold={t >= S(bank) ? <g transform="rotate(-10)"><PhoneUp /></g> : undefined} sweat={t < S(bank)} />
          {t >= S(a + 3) - 0.1 && <Person x={1500} y={985} look={THEO} mood="worried" t={t} p={pose("facepalm", { turn: -0.5 })} flip lookX={0.6} {...say(t, "THEO")} seed={2} />}
          <Tag t={t} at={S(a + 1) + 0.4} until={S(a + 3)} x={640} y={640} text="NO CASH · NO NOTE" bg="#DCE6FF" size={44} />
        </Bedroom>
      </Frame>
      {t >= S(bank) && <Card t={t} from={S(bank) + 0.2} x={960} y={480} w={640} h={420} bg="#11131E"><T x={0} y={-130} s={34} w={900} c="#9AA3B5">YOUR BANK ACCOUNT</T><T x={0} y={-10} s={90} w={900} c="#6BFFA6">{`$${Math.round(yours(t)).toLocaleString("en-US")}`}</T><T x={0} y={90} s={32} w={900} c="#FFE14A">EARNED · 30 DAYS</T></Card>}
      <Slam t={t} at={S(a + 2) + 0.1} until={S(a + 3) - 0.1} text="IT STOPPED" color="#FF8A8A" size={170} y={50} />
    </AbsoluteFill>
  );
};

// ---------- 11. live ----------
const Live: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = first("live"), give = find("And you give away your own");
  const screen = <g><rect width={840} height={390} fill="#3A0E14" /><circle cx={80} cy={70} r={22} fill="#FF3B3B" opacity={0.6 + 0.4 * Math.sin(t * 6)} /><T x={120} y={84} s={40} w={900} a="start">LIVE</T><T x={420} y={230} s={96} w={900} c="#FFE14A">30,000,000</T><T x={420} y={300} s={40} w={900}>WATCHING</T></g>;
  const cam = cuts(t, [[0, WIDE, C(960, 520, 1.12)], [S(a + 1) - 0.1, C(960, 560, 1.5)], [S(give) - 0.1, C(820, 520, 2.4)], [S(give + 1) - 0.1, C(1100, 600, 1.7), C(1100, 600, 2.0)], [S(give + 2) - 0.1, C(1560, 520, 2.6)], [S(give + 3) - 0.1, C(820, 520, 2.6)], [S(give + 4) - 0.1, C(960, 540, 1.15), C(960, 520, 1.3)]], t1);
  return (
    <AbsoluteFill>
      <Frame t={t} cam={cam}>
        <Studio t={t} screen={screen} cheer={t >= S(give + 4)}>
          <Crowd t={t} n={7} x0={1000} x1={1900} y={1000} s={0.72} seed={4} mood={t >= S(give) ? "laugh" : "happy"} cheer={t >= S(give + 1)} />
          <Person x={820} y={985} look={YOU} mood={at<Mood>(t, [[0, "nervous"], [S(give), "determined"], [S(give + 3), "happy"]])} t={t} p={t >= S(give) ? pose("reach", { turn: 0.6, aR: 82, eR: 10 }) : pose(walk(t), { turn: 0.6 })} lookX={0.7} {...say(t, "YOU")} seed={1}
            hold={t >= S(give) ? <g transform="translate(10 -20) rotate(-6)"><rect x={-70} y={-36} width={140} height={60} rx={6} fill="#FFFDF2" stroke="#2F7A4A" strokeWidth={4} /><T x={0} y={4} s={22} w={900} c="#1F5A34">$10,000</T></g> : undefined} />
          <Person x={1560} y={985} look={AVA} mood={t >= S(give + 3) ? "love" : "shocked"} t={t} p={pose("holdBoth", { turn: -0.5 })} flip lookX={0.8} {...say(t, "AVA")} seed={3} />
          {t >= S(give) && <Tag t={t} at={S(give) + 0.4} x={820} y={370} text="HIS OWN MONEY" bg="#3BE07A" size={44} />}
        </Studio>
      </Frame>
      <Chip t={t} from={S(a) + 0.2} to={S(give)} text="8:00 PM · LIVE" />
    </AbsoluteFill>
  );
};

// ---------- 12. the twist ----------
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = first("twist"), nap = S(a + 4), next = S(a + 6);
  if (t >= next - 0.12) {
    // someone else wakes up next to a million dollars
    return (
      <AbsoluteFill>
        <Frame t={t} cam={cuts(t, [[0, C(900, 600, 1.15), C(800, 640, 1.6)]], t1)} {...MORNING}>
          <Bedroom t={t} clock="7:00" day="TOMORROW">
            <BedCash n={54} t={t} />
            <CashPile x={640} y={830} n={12} s={0.9} glow />
            <Person x={1300} y={985} look={{ ...extra(11), outfit: "tee" }} mood="shocked" t={t} p={pose("facepalm", { turn: -0.5 })} flip lookX={0.6} lookY={0.4} seed={12} />
            <g transform={`translate(700 560) scale(${pop(t, next + 0.6) * 0.8})`}><Note /></g>
          </Bedroom>
        </Frame>
        <Flash t={t} at={next - 0.12} />
      </AbsoluteFill>
    );
  }
  const cam = cuts(t, [[0, C(1000, 540, 1.2), C(1000, 540, 1.3)], [S(a + 1) - 0.1, C(1240, 510, 2.6)], [S(a + 2) - 0.1, C(820, 520, 2.6)], [S(a + 3) - 0.1, C(1240, 510, 2.5), C(1240, 500, 2.9)], [nap - 0.1, C(1030, 600, 1.7)], [S(a + 5) - 0.1, C(1240, 500, 2.8)]], next);
  return (
    <AbsoluteFill>
      <DinerScene t={t} t1={t1} a={a} night cam={cam}>
        <Person x={1240} y={985} look={KATHY} mood={at<Mood>(t, [[0, "happy"], [S(a + 3), "smug"], [S(a + 5), "love"]])} t={t} p={t >= nap && t < S(a + 5) ? pose("reach", { turn: -0.5, aR: 80, eR: 10 }) : pose({ turn: -0.5 })} flip lookX={0.7} {...say(t, "KATHY")} seed={5} cut={-262} />
        <DinerCounter x={1050} y={990} w={900} />
        <Person x={820} y={985} look={YOU} mood={at<Mood>(t, [[0, "neutral"], [S(a + 1) + 0.6, "shocked"], [S(a + 5), "love"]])} t={t} p={pose({ turn: 0.6 })} lookX={0.8} {...say(t, "YOU")} seed={1} />
      </DinerScene>
      {t >= nap && t < S(a + 5) - 0.1 && <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        <g transform={`translate(640 470) scale(${pop(t, nap + 0.1) * 0.9})`}><Note /><T x={0} y={190} s={30} w={900} c="#FFFFFF">THE NOTE · DAY 1</T></g>
        <g transform={`translate(1280 470) scale(${pop(t, nap + 0.7) * 0.9})`}><Note text="Thank you, honey." sign="— K" /><T x={0} y={190} s={30} w={900} c="#FFFFFF">KATHY'S NAPKIN</T></g>
        {t > nap + 1.6 && <g transform={`translate(960 860) scale(${pop(t, nap + 1.6)})`}><rect x={-300} y={-56} width={600} height={112} rx={30} fill="#B79CFF" stroke="#0B0E1A" strokeWidth={6} /><T x={0} y={20} s={56} w={900} c="#0B0E1A">SAME HANDWRITING</T></g>}
      </svg>}
    </AbsoluteFill>
  );
};
const EndCard: React.FC<ShotProps> = ({ t, t0 }) => {
  const rows = [["WHO", "WOULD", "YOU", "GIVE", "IT"], ["TO", "FIRST?"]];
  return (
    <Dark t={t} c="#0E3A22">
      <CashPile x={960} y={520} n={16} s={1.3} glow />
      {rows.map((row, r) => { let x = 0; const ws = row.map((w) => { const o = x; x += w.length * 74 + 56; return [w, o] as [string, number]; }); return ws.map(([w, o], k) => <g key={w + r} transform={`translate(${960 - x / 2 + o + (w.length * 74) / 2} ${720 + r * 120}) scale(${pop(t, t0 + 0.6 + (r * 5 + k) * 0.12)})`}><T x={0} y={0} s={100} w={900} c={w === "FIRST?" ? "#6BFFA6" : "#FFFFFF"}>{w}</T></g>); })}
    </Dark>
  );
};

const shots: Record<string, React.FC<ShotProps>> = { cold_open: ColdOpen, promise: Promise, rules: Rules, day1: Day1, study: Study, diner: DinerShot, viral: Viral, loophole: Loophole, cost: Cost, ava: AvaShot, offer: Offer, day30: Day30, live: Live, twist: Twist, endcard: EndCard };
const COLORS: Record<string, string> = { THEO: "#FFB37A", YOU: "#7FE3DD", AVA: "#C9B0FF", MOM: "#FF9EC0", KATHY: "#FFC7D4" };
const showMoney = (t: number, scene: string) => t >= S(find("That money is yours")) && !["endcard", "offer", "promise"].includes(scene);
export const Episode: React.FC<{ captions?: boolean }> = ({ captions = true }) => (
  <Shell timeline={TL} name="million" shots={shots} colors={COLORS} captions={captions}
    hud={(t, scene) => <Counter t={t} value={yours} show={showMoney(t, scene)} label="YOUR OWN MONEY" />} />
);
