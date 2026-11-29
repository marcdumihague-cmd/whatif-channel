// "What If You Could Fix Anything You Touch?" (episode 11), on the v2 kit. Timed from public/fixit/timeline.json.
// Motif: a fix is a gold shimmer with a 1-2-3 count; every fix costs sleep (a "SLEEP" chip with the hours).
// Top right: the money from flipping fixed things.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/fixit/timeline.json";
import lips from "../../public/fixit/lips.json";
import { ease, pop } from "../ll/kit";
import { keys, Person, pose, walk, poseAt, Mood, Tag, Slam, YOU, THEO, AVA, MOM, extra, Look } from "../v2/kit";
import { lines, at, cuts, C, WIDE, Frame, Flash, Card, VideoCard, Chip, Dark, Counter, Shell, ShotProps, Timeline } from "../v2/episode";
import { T, PhoneUp, Bedroom, Desk, Kitchen, Street, Hallway } from "../tw/sets";
import { FixGlow, Zzz, Phone, Skateboard, SportsCar, PocketWatch, Salvage, Oven, Bakery, MainStreet, Mansion } from "./sets";

const TL = timeline as Timeline;
const { S, E, F, first, find, say } = lines(TL, lips);
export const DURATION = TL.duration;
const GRANDPA: Look = { skin: "#E9B694", hair: "#D6D6D6", hairStyle: "slick", top: "#8A6A4C", outfit: "coat", under: "#E9E2D0", glasses: true, tall: 1.0, pants: "#4A4A5A", shoes: "#2A2D3C", iris: "#5A6A7A" };
const DAY = { filter: "saturate(1.08)", tint: "#FFC27A", tintO: 0.12 };
const NIGHT = { filter: "saturate(0.85) brightness(0.92)", tint: "#3A5FC8", tintO: 0.28 };

const earned = (t: number) => {
  const p = find("You wake up next to 40"), c = find("The Porsche sells"), w = find("By week 3"), s = find("Theo filmed you walking");
  return keys(t, [[F(p, 0.6), 0], [F(p, 0.95), 16000], [F(c, 0.2), 16000], [F(c, 0.4), 114000], [S(w), 114000], [F(w, 0.7), 410000], [F(s, 0.5), 410000], [F(s, 0.95), 4600000]]);
};
// 1-2-3: the count while a fix happens (screen space)
const Count: React.FC<{ t: number; at: number }> = ({ t, at: a }) => {
  if (t < a || t > a + 1.9) return null;
  const n = Math.min(3, 1 + Math.floor((t - a) / 0.5)), k = pop(t, a + (n - 1) * 0.5);
  return <div style={{ position: "absolute", left: 0, right: 0, top: 120, textAlign: "center", fontFamily: "'Inter Display', Inter, sans-serif", fontWeight: 900, fontSize: 220, color: "#FFD24A", WebkitTextStroke: "24px #0B0E1A", paintOrder: "stroke fill", transform: `scale(${2 - Math.min(1, k)})`, opacity: t > a + 1.6 ? 1 - (t - a - 1.6) / 0.3 : 1 }}>{n}</div>;
};
const Sleep: React.FC<{ t: number; from: number; to?: number; text: string }> = ({ t, from, to, text }) => <Chip t={t} from={from} to={to} text={`SLEEP COST · ${text}`} />;

// ---------- 1. cold open ----------
const ColdOpen: React.FC<ShotProps> = ({ t, t1 }) => {
  const fix1 = F(1, 0.25), fix2 = F(3, 0.45);
  const cam = cuts(t, [[0, C(900, 820, 2.6), C(900, 800, 3.0)], [S(1) - 0.1, C(820, 560, 2.1), C(820, 580, 2.4)], [S(2) - 0.1, C(1200, 520, 2.5)], [S(3) - 0.1, C(1000, 700, 1.7), C(1000, 720, 2.0)], [S(4) - 0.1, C(960, 540, 1.15), C(960, 520, 1.3)]], t1);
  const fall = Math.min(1, t / 0.5), crack = t > 0.5 ? 1 - ease(t, fix1, fix1 + 1.4) : 0;
  return (
    <AbsoluteFill>
      <Frame t={t} cam={cam} {...DAY}>
        <Street t={t} light="green">
          <Person x={820} y={985} look={YOU} mood={at<Mood>(t, [[0, "shocked"], [fix1 + 1, "happy"], [S(5), "worried"]])} t={t} p={t < S(1) ? pose("shrug", { turn: 0.4 }) : t < S(3) ? pose("holdUp", { turn: 0.5, aR: 115 }) : pose("reach", { turn: 0.5, aR: 60, eR: 30 })} lookX={0.6} lookY={t < S(1) ? 0.8 : 0} seed={1}
            hold={t >= S(1) && t < S(3) ? <g transform="translate(0 -40)"><Phone broken={crack} s={1.1} /></g> : undefined} />
          {t < S(1) && <g transform={`translate(${900} ${lerp(700, 960, fall)}) rotate(${fall * 200})`}><Phone broken={t > 0.5 ? 1 : 0} s={1.1} /></g>}
          <Person x={1200} y={985} look={THEO} mood={t > fix1 ? "shocked" : "neutral"} t={t} p={pose(t >= S(3) ? "hold" : "facepalm", { turn: -0.5 })} flip lookX={0.7} {...say(t, "THEO")} seed={2} />
          <g transform="translate(1000 975)"><Skateboard snapped={t < S(3) ? 1 : 1 - ease(t, fix2, fix2 + 1.4)} s={1.2} /></g>
          <FixGlow t={t} at={fix1} x={900} y={480} w={120} h={170} d={1.4} />
          <FixGlow t={t} at={fix2} x={1000} y={950} w={460} h={120} d={1.4} />
        </Street>
      </Frame>
      <Slam t={t} at={0.02} until={S(1) - 0.1} text="CRACK." color="#FFFFFF" size={190} y={70} />
      <Slam t={t} at={S(4) + 0.1} until={S(5) - 0.1} text="ANYTHING" color="#FFD24A" size={190} y={60} />
      <Slam t={t} at={F(5, 0.45)} until={t1} text="AT A COST" color="#FF8A8A" size={160} y={60} />
    </AbsoluteFill>
  );
};
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

// ---------- 2. promise ----------
const Promise: React.FC<ShotProps> = ({ t }) => {
  const a = first("promise"), b1 = F(a, 0.33), b2 = F(a, 0.5), b3 = F(a, 0.66), b4 = F(a, 0.85);
  const up = ease(t, b1 - 0.2, b1 + 0.3);
  return (
    <Dark t={t} c="#4A3A0E">
      <g transform={`translate(${960 * 0.45 * up} ${20 * up}) scale(${1 - 0.45 * up})`}>
        <T x={960} y={170} s={72} w={900}>FIX ANYTHING</T>
        <g transform={`translate(960 300) scale(${pop(t, S(a) + 0.5)})`}><T x={0} y={40} s={150} w={900} c="#FFD24A">IN 3 SECONDS</T></g>
        <g transform={`translate(960 650) scale(${1.6 * pop(t, F(a, 0.15))})`}><SportsCar x={0} y={0} damage={t < F(a, 0.25) ? 1 : 0} t={t} /></g>
        <FixGlow t={t} at={F(a, 0.2)} x={960} y={550} w={1000} h={360} />
      </g>
      {t > b1 && <g>
        <g transform={`translate(960 620) scale(${pop(t, b1)})`}><rect x={-250} y={-60} width={500} height={110} rx={30} fill="#0B0E1A" stroke="#FFFFFF" strokeWidth={6} /><T x={0} y={18} s={64} w={900}>IN 30 DAYS</T></g>
        <g transform={`translate(440 830) scale(${pop(t, b2)}) rotate(-4)`}><rect x={-230} y={-90} width={460} height={180} rx={28} fill="#0E3A22" stroke="#3BE07A" strokeWidth={8} /><T x={0} y={26} s={70} w={900} c="#6BFFA6">$$$$$$</T></g>
        <g transform={`translate(960 850) scale(${pop(t, b3)})`}><rect x={-240} y={-90} width={480} height={180} rx={28} fill="#3A1A0E" stroke="#FF9A3C" strokeWidth={8} /><T x={0} y={-6} s={44} w={900}>REBUILD WHAT</T><T x={0} y={50} s={44} w={900} c="#FF9A3C">BURNED DOWN</T></g>
        <g transform={`translate(1480 830) scale(${pop(t, b4)}) rotate(4)`}><rect x={-240} y={-90} width={480} height={180} rx={28} fill="#2A1E5E" stroke="#B79CFF" strokeWidth={8} /><T x={0} y={-6} s={44} w={900}>WHO ELSE</T><T x={0} y={50} s={44} w={900} c="#B79CFF">CAN DO THIS?</T></g>
      </g>}
    </Dark>
  );
};

// ---------- 3. rules ----------
const Rules: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = first("rules");
  if (t < S(a + 1) - 0.12) {
    const fx = S(a) + 1.2;
    return (
      <Dark t={t}>
        <T x={960} y={140} s={72} w={900}>THE RULES</T>
        {[["TOUCH", 0.15], ["COUNT TO 3", 0.4], ["LIKE NEW", 0.7]].map(([w, f], i) => <g key={i} transform={`translate(${460 + i * 500} 300) scale(${pop(t, F(a, f as number))})`}><rect x={-210} y={-50} width={420} height={100} rx={26} fill={i === 2 ? "#FFD24A" : "#0B0E1A"} stroke="#FFFFFF" strokeWidth={5} /><T x={0} y={16} s={48} w={900} c={i === 2 ? "#0B0E1A" : "#FFFFFF"}>{w as string}</T></g>)}
        <g transform="translate(960 700) scale(2.6)"><Phone broken={1 - ease(t, fx, fx + 1.2)} /></g>
        <FixGlow t={t} at={fx} x={960} y={700} w={200} h={320} d={1.2} />
      </Dark>
    );
  }
  const knee = a + 1, sleep = a + 2, watch = a + 3;
  const cam = cuts(t, [[0, C(960, 560, 1.4)], [S(sleep) - 0.1, C(960, 560, 1.15)], [S(watch) - 0.1, C(1180, 620, 2.4), C(1180, 640, 2.8)], [S(a + 4) - 0.1, C(1180, 510, 2.6)], [S(a + 5) - 0.1, C(1060, 600, 1.8), C(1060, 620, 2.1)]], t1);
  return (
    <AbsoluteFill>
      <Frame t={t} cam={cam} {...DAY}>
        <Kitchen t={t}>
          <Person x={1180} y={985} look={GRANDPA} mood={at<Mood>(t, [[0, "happy"], [S(watch), "sad"], [S(a + 4), "deadpan"]])} t={t} p={t >= S(watch) ? pose("hold", { turn: -0.5, aR: 40, eR: 60 }) : pose({ turn: -0.5 })} flip lookX={0.7} {...say(t, "GRANDPA")} seed={7} hold={t >= S(watch) ? <g transform="translate(0 -30) scale(0.4)"><PocketWatch t={t} ticking={false} /></g> : undefined} />
          <Person x={820} y={985} look={YOU} mood={t >= S(knee) && t < S(sleep) ? "worried" : t >= S(sleep) && t < S(watch) ? "sleepy" : "neutral"} t={t} p={t < S(sleep) ? pose("reach", { turn: 0.5, aR: 40, eR: 30 }) : pose({ turn: 0.5 })} lookX={0.7} seed={1} />
          {t < S(sleep) && <Tag t={t} at={S(knee) + 0.8} x={1100} y={330} text="PEOPLE: NOTHING" bg="#FF8A8A" size={40} />}
          {t >= S(sleep) && t < S(watch) && <Zzz t={t} x={860} y={420} s={1.4} />}
          <Tag t={t} at={S(a + 5) + 0.3} x={1180} y={420} text="REMEMBER THE WATCH" bg="#B79CFF" size={40} />
        </Kitchen>
      </Frame>
      {t >= S(sleep) && t < S(watch) - 0.1 && <Card t={t} from={S(sleep) + 0.2} to={S(watch) - 0.1} x={1400} y={380} w={600} h={360} bg="#11131E">
        <T x={0} y={-110} s={36} w={900} c="#DCE6FF">SLEEP COST</T>
        {[["PHONE", "10 MIN"], ["CAR", "1 NIGHT"], ["HOUSE", "?"]].map(([k, v], i) => <g key={k} opacity={Math.min(1, pop(t, S(sleep) + 0.5 + i * 0.6))}><T x={-200} y={-30 + i * 70} s={40} w={900} c="#FFFFFF" a="start">{k}</T><T x={200} y={-30 + i * 70} s={40} w={900} c="#FFD24A" a="end">{v}</T></g>)}
      </Card>}
    </AbsoluteFill>
  );
};

// ---------- 4. phones ----------
const Phones: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = first("phones");
  if (t < S(a + 2) - 0.12) return (
    <AbsoluteFill>
      <Frame t={t} cam={C(640, 640, 1.3)} {...NIGHT}><Bedroom t={t} clock="9:41" day="SUNDAY" night><Person x={620} y={1060} look={YOU} mood="shocked" t={t} p={pose("sit", { aR: 20, eR: -110, turn: 0.5 })} shadow={false} lookY={0.4} hold={<g transform="rotate(20)"><PhoneUp /></g>} seed={1} /></Bedroom></Frame>
      <VideoCard t={t} from={S(a) + 0.2} to={S(a + 1) - 0.1} x={1320} y={480} title="I FLIP BROKEN IPHONES" views="6.1M views"><g transform="translate(-160 -60) scale(1.6)"><Phone broken={1} /></g><path d="M -60 -60 h 120 m -30 -24 l 30 24 l -30 24" stroke="#FFD24A" strokeWidth={10} fill="none" /><g transform="translate(160 -60) scale(1.6)"><Phone broken={0} /></g><T x={0} y={60} s={40} w={900} c="#6BFFA6">+$300 EACH</T></VideoCard>
      <Card t={t} from={S(a + 1) + 0.1} to={S(a + 2) - 0.1} x={1320} y={480} w={700} h={460} bg="#FFF8E2"><T x={0} y={-150} s={30} w={900} c="#8A6A3C" ls={3}>THROWN AWAY IN THE U.S.</T><T x={0} y={0} s={130} w={900} c="#C2464E">~150M</T><T x={0} y={80} s={44} w={900} c="#3A3F52">phones a year</T><T x={0} y={170} s={22} w={700} c="#8A6A3C">EPA-based estimate</T></Card>
    </AbsoluteFill>
  );
  const buy = a + 2, work = a + 3, wake = a + 4, theo = a + 5;
  const fixing = t >= S(work) && t < S(wake);
  const nFixed = Math.floor(keys(t, [[S(work), 0], [F(work, 0.6), 40]]));
  const cam = cuts(t, [[0, C(760, 700, 1.6)], [S(work) - 0.1, C(760, 720, 2.2), C(760, 740, 2.5)], [F(work, 0.6), C(700, 640, 1.4)], [S(wake) - 0.1, C(800, 700, 1.7)], [S(theo) - 0.1, C(1240, 520, 2.5)], [S(theo + 1) - 0.1, C(760, 520, 2.5)]], t1);
  return (
    <AbsoluteFill>
      <Frame t={t} cam={cam} {...(t < S(wake) ? NIGHT : DAY)}>
        <Bedroom t={t} clock={t < S(wake) ? "11:02" : "6:14"} day={t < S(wake) ? "SATURDAY" : "SUNDAY"} night={t < S(wake)}>
          <Person x={740} y={1094} look={YOU} mood={t >= F(work, 0.6) && t < S(wake) ? "sleepy" : t >= S(theo + 1) ? "deadpan" : "determined"} t={t} p={t >= F(work, 0.6) && t < S(wake) ? pose("write", { head: 30, lean: 14 }) : pose("write", { turn: 0.3 })} shadow={false} seed={1} />
          <Desk x={760} y={990}>{Array.from({ length: 12 }, (_, k) => <g key={k} transform={`translate(${-170 + (k % 6) * 68} ${-10 - Math.floor(k / 6) * 34}) rotate(${(k % 3 - 1) * 8}) scale(0.5)`}><Phone broken={k < nFixed / 3.4 || t >= S(wake) ? 0 : 1} /></g>)}</Desk>
          {fixing && t < F(work, 0.6) && <FixGlow t={t} at={S(work) + 0.2} x={760} y={760} w={420} h={100} d={F(work, 0.6) - S(work) - 0.4} />}
          {t >= F(work, 0.6) && t < S(wake) && <Zzz t={t} x={820} y={560} s={1.4} />}
          {t >= S(theo) && <Person x={1240} y={985} look={THEO} mood="laugh" t={t} p={pose("cheer", { turn: -0.5 })} flip {...say(t, "THEO")} seed={2} />}
          <Tag t={t} at={S(buy) + 0.4} until={S(work)} x={760} y={560} text="40 BROKEN PHONES · $20 EACH" size={40} />
          {t >= S(wake) && t < S(theo) && <Tag t={t} at={F(wake, 0.45)} x={760} y={560} text="SOLD · $400 EACH" bg="#3BE07A" size={44} />}
        </Bedroom>
      </Frame>
      <Sleep t={t} from={F(work, 0.6)} to={S(theo)} text="7 HOURS" />
      <Chip t={t} from={S(buy)} to={S(work)} text="DAY 2" />
    </AbsoluteFill>
  );
};

// ---------- 5. cars ----------
const Cars: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = first("cars"), buy = a + 1, touch = a + 2, mom = a + 3, sell = a + 4, week = a + 5;
  if (t < S(touch) - 0.12) return (
    <AbsoluteFill>
      <Frame t={t} cam={cuts(t, [[0, WIDE, C(960, 560, 1.12)], [S(buy) - 0.1, C(960, 700, 1.5), C(1000, 720, 1.8)]], S(touch))} {...DAY}>
        <Salvage t={t}><SportsCar x={1000} y={985} damage={1} t={0} /><Person x={460} y={985} look={YOU} mood="determined" t={t} p={pose("hips", { turn: 0.5 })} lookX={0.7} seed={1} /><Tag t={t} at={S(buy) + 0.6} x={1000} y={600} text="CRASHED PORSCHE · $9,000" size={44} /></Salvage>
      </Frame>
      {t < S(buy) - 0.1 && <Card t={t} from={S(a) + 0.3} to={S(buy) - 0.1} x={960} y={420} w={760} h={360} bg="#FFF8E2"><T x={0} y={-90} s={30} w={900} c="#8A6A3C" ls={3}>ONE SALVAGE AUCTION COMPANY</T><T x={0} y={30} s={110} w={900} c="#C2464E">4,000,000+</T><T x={0} y={110} s={40} w={900} c="#3A3F52">wrecked cars sold a year</T></Card>}
    </AbsoluteFill>
  );
  if (t < S(sell) - 0.12) {
    const fix = S(touch) + 0.3, asleep = fix + 1.8;
    if (t >= S(mom) - 0.12) return (
      <AbsoluteFill>
        <Frame t={t} cam={cuts(t, [[0, C(560, 640, 1.6)], [S(mom) + 0.6, C(1300, 520, 2.4)]], S(sell))} {...DAY}>
          <Bedroom t={t} clock="3:00" day="NEXT DAY"><g transform="rotate(-50 560 830)"><Person x={560} y={1020} look={YOU} mood="sleepy" t={t} s={0.95} p={pose()} cut={-205} shadow={false} seed={1} /></g><rect x={200} y={826} width={860} height={130} rx={26} fill="#4B6FC2" /><Zzz t={t} x={620} y={640} s={1.4} />
            <Person x={1300} y={985} look={MOM} mood="worried" t={t} p={pose("phone", { turn: -0.5 })} flip lookX={0.6} lookY={0.3} {...say(t, "MOM")} seed={4} hold={<g transform="rotate(-10)"><PhoneUp c="#D8607A" /></g>} /></Bedroom>
        </Frame>
        <Sleep t={t} from={S(mom) - 0.1} to={S(sell)} text="19 HOURS" />
      </AbsoluteFill>
    );
    return (
      <AbsoluteFill>
        <Frame t={t} cam={cuts(t, [[0, C(1000, 760, 1.7), C(1000, 780, 2.0)], [asleep, C(760, 700, 1.6)]], S(mom))} {...DAY}>
          <Salvage t={t}>
            <SportsCar x={1000} y={985} damage={1 - ease(t, fix, fix + 1.6)} t={t > fix + 1.6 ? t : 0} />
            <Person x={680} y={t > asleep ? 1094 : 985} look={YOU} mood={t > asleep ? "sleepy" : "determined"} t={t} p={t > asleep ? pose("sit", { head: 30, lean: 20 }) : pose("reach", { turn: 0.5, aR: 80, eR: 10 })} lookX={0.7} seed={1} shadow={t <= asleep} />
            <FixGlow t={t} at={fix} x={1000} y={880} w={700} h={260} />
            {t > asleep && <Zzz t={t} x={720} y={760} s={1.3} />}
          </Salvage>
        </Frame>
        <Count t={t} at={fix} />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <Frame t={t} cam={cuts(t, [[0, C(960, 640, 1.2), C(1000, 640, 1.35)]], t1)} {...DAY}>
        <Street t={t} light="green"><SportsCar x={1050} y={985} damage={0} t={t} /><Person x={560} y={985} look={YOU} mood="smug" t={t} p={pose("hips", { turn: 0.5 })} lookX={0.7} seed={1} /><Person x={1600} y={985} look={{ ...extra(9), outfit: "suit", top: "#2A2D3C" }} mood="happy" t={t} p={pose("holdUp", { turn: -0.5 })} flip seed={10} hold={<g transform="translate(0 -20) scale(-1 1)"><rect x={-60} y={-30} width={120} height={50} rx={6} fill="#FFFDF2" stroke="#2F7A4A" strokeWidth={4} /><T x={0} y={4} s={20} w={900} c="#1F5A34">$98,000</T></g>} /></Street>
      </Frame>
      <VideoCard t={t} from={F(sell, 0.45)} to={S(week) - 0.1} x={1300} y={420} s={0.8} title="TEEN FIXES WRECKED PORSCHE" views="12M views"><g transform="translate(0 60) scale(0.6)"><SportsCar x={0} y={0} damage={0} t={t} /></g></VideoCard>
      <Chip t={t} from={S(week)} text="WEEK 3" />
    </AbsoluteFill>
  );
};

// ---------- 6. cost ----------
const Cost: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = first("cost"), gp = a + 2;
  const cam = cuts(t, [[0, C(640, 640, 1.4), C(640, 640, 1.6)], [S(a + 1) - 0.1, C(1300, 520, 2.4)], [S(gp) - 0.1, C(900, 620, 1.5), C(900, 610, 1.8)], [F(gp, 0.55), C(1250, 630, 2.4), C(1250, 620, 2.8)]], t1);
  return (
    <AbsoluteFill>
      <Frame t={t} cam={cam} {...NIGHT}>
        <Bedroom t={t} clock="4:12" day="WEEK 3" night>
          <g transform="rotate(-50 560 830)"><Person x={560} y={1020} look={YOU} mood="sleepy" t={t} s={0.95} p={pose()} cut={-205} shadow={false} seed={1} /></g><rect x={200} y={826} width={860} height={130} rx={26} fill="#4B6FC2" />
          <Zzz t={t} x={620} y={640} s={1.4} />
          {t >= S(a + 1) - 0.1 && t < S(gp) && <Person x={1300} y={985} look={MOM} mood="worried" t={t} p={pose("reach", { turn: -0.5, aR: 70, eR: 20 })} flip lookX={0.6} lookY={0.4} seed={4} />}
          {t >= S(gp) && <Person x={1250} y={1094} look={GRANDPA} mood="sad" t={t} p={pose("sit", { turn: -0.5 })} flip lookX={0.8} lookY={0.3} shadow={false} seed={7} />}
          {t >= S(gp) && <g transform="translate(1250 990)"><rect x={-90} y={-110} width={180} height={20} rx={6} fill="#8A6A4C" /><rect x={-80} y={-90} width={14} height={90} fill="#8A6A4C" /><rect x={66} y={-90} width={14} height={90} fill="#8A6A4C" /></g>}
          {t >= F(gp, 0.55) && <Tag t={t} at={F(gp, 0.55)} x={1250} y={430} text="NEVER ASKS" bg="#B79CFF" size={40} />}
        </Bedroom>
      </Frame>
      {t < S(a + 1) && <Card t={t} from={S(a) + 0.4} to={S(a + 1) - 0.1} x={1400} y={420} w={560} h={300} bg="#11131E"><T x={0} y={-60} s={34} w={900} c="#DCE6FF">MISSED</T><T x={0} y={10} s={40} w={900} c="#FF8A8A">THEO'S BIRTHDAY</T><T x={0} y={70} s={40} w={900} c="#FF8A8A">2 WEEKENDS</T></Card>}
    </AbsoluteFill>
  );
};

// ---------- 7. the bakery ----------
const BakeryShot: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = first("bakery");
  const cam = cuts(t, [[0, WIDE, C(960, 540, 1.15)], [S(a + 1) - 0.1, C(1180, 520, 2.5)], [S(a + 2) - 0.1, C(760, 520, 2.5)], [S(a + 3) - 0.1, C(1500, 620, 1.7), C(1500, 640, 2.0)], [S(a + 4) - 0.1, C(760, 510, 2.6), C(760, 500, 3.0)]], t1);
  return (
    <AbsoluteFill>
      <Frame t={t} cam={cam} {...DAY}>
        <Bakery t={t}>
          <Oven x={1560} y={985} broken={0.8} t={t} />
          <Person x={1180} y={985} look={{ ...AVA, outfit: "apron", under: "#7C5CD6" }} mood={at<Mood>(t, [[0, "happy"], [S(a + 3), "smug"]])} t={t} p={pose(t >= S(a + 3) ? "pointL" : "hold", { turn: -0.5 })} flip lookX={0.7} {...say(t, "AVA")} seed={3} />
          <Person x={760} y={985} look={YOU} mood={t >= S(a + 4) ? "worried" : "happy"} t={t} p={pose(t >= S(a + 4) ? "think" : "stand", { turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
          <Tag t={t} at={S(a + 3) + 0.4} x={1560} y={460} text="TAPE AND HOPE" bg="#FFE14A" size={40} />
        </Bakery>
      </Frame>
      <Chip t={t} from={S(a) + 0.2} to={S(a + 1)} text="5:00 AM · MAIN STREET" />
    </AbsoluteFill>
  );
};

// ---------- 8. the offer ----------
const Offer: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = first("offer");
  const cam = cuts(t, [[0, WIDE, C(960, 520, 1.15)], [S(a + 1) - 0.1, C(960, 500, 1.3)], [S(a + 2) - 0.1, C(760, 620, 1.6)]], t1);
  return (
    <AbsoluteFill>
      <Frame t={t} cam={cam} {...DAY}>
        <Mansion t={t} burned={1}>
          {t >= S(a + 2) - 0.1 && <><Person x={600} y={1010} look={YOU} mood="determined" t={t} p={pose("hips", { turn: 0.5 })} lookX={0.7} seed={1} /><Person x={360} y={1010} look={THEO} mood="happy" t={t} p={pose("holdUp", { turn: 0.5 })} lookX={0.7} seed={2} hold={<g transform="translate(0 -20)"><rect x={-40} y={-30} width={80} height={56} rx={8} fill="#1B1E2B" /><circle cx={0} cy={-2} r={18} fill="#5BC8F0" /></g>} />
            {[200, 800, 1300, 1700].map((x, k) => <g key={x} transform={`translate(${x} 1040)`}><rect x={-4} y={-150} width={8} height={150} fill="#2A2D3C" /><rect x={-30} y={-190} width={60} height={44} rx={8} fill="#1B1E2B" /><circle cx={0} cy={-168} r={14} fill="#5BC8F0" /><circle cx={20} cy={-182} r={5} fill="#FF3B3B" opacity={0.5 + 0.5 * Math.sin(t * 5 + k)} /></g>)}</>}
          <Tag t={t} at={S(a) + 1.0} until={S(a + 1)} x={960} y={160} text="BURNED · FOR SALE · $1" bg="#FF8A8A" size={48} />
        </Mansion>
      </Frame>
      {t >= S(a + 1) && t < S(a + 2) - 0.1 && <Card t={t} from={S(a + 1) + 0.2} to={S(a + 2) - 0.1} x={960} y={500} w={760} h={380} bg="#11131E"><T x={0} y={-100} s={34} w={900} c="#9AA3B5">FIXED, IT'S WORTH</T><T x={0} y={10} s={110} w={900} c="#6BFFA6">$4,000,000</T><T x={0} y={110} s={40} w={900} c="#FFD24A">SLEEP COST: 1 WEEK</T></Card>}
    </AbsoluteFill>
  );
};

// ---------- 9. the fire ----------
const Fire: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = first("fire"), choice = a + 3, wall = a + 6, count = a + 7;
  if (t >= S(choice) - 0.12 && t < S(choice + 2) - 0.12) {
    // the choice, as a split: mansion for you, bakery for them
    return (
      <Dark t={t} c="#3A1A0E">
        <g transform={`translate(560 520) scale(${pop(t, S(choice) + 0.2)})`}><rect x={-360} y={-320} width={720} height={640} rx={36} fill="#0E3A22" stroke="#3BE07A" strokeWidth={8} /><T x={0} y={-240} s={56} w={900} c="#6BFFA6">THE MANSION</T><g transform="translate(0 40) scale(0.5)"><path d="M -500 0 L -500 -360 L 0 -540 L 500 -360 L 500 0 Z" fill="#3A3230" /></g><T x={0} y={170} s={80} w={900}>$4,000,000</T><T x={0} y={250} s={40} w={900} c="#9AA3B5">FOR YOU</T></g>
        <g transform={`translate(1360 520) scale(${pop(t, F(choice, 0.55))})`}><rect x={-360} y={-320} width={720} height={640} rx={36} fill="#3A1A0E" stroke="#FF9A3C" strokeWidth={8} /><T x={0} y={-240} s={56} w={900} c="#FF9A3C">THE BAKERY</T><g transform="translate(0 40) scale(0.45)"><Oven x={0} y={0} broken={1} t={t} /></g><T x={0} y={170} s={80} w={900}>$0</T><T x={0} y={250} s={40} w={900} c="#9AA3B5">FOR THEM</T></g>
        {t >= S(choice + 1) && <g transform={`translate(960 1000) scale(${pop(t, S(choice + 1))})`}><rect x={-360} y={-50} width={720} height={100} rx={26} fill="#0B0E1A" stroke="#DCE6FF" strokeWidth={5} /><T x={0} y={16} s={48} w={900} c="#DCE6FF">EITHER WAY: 1 WEEK ASLEEP</T></g>}
      </Dark>
    );
  }
  const fix = S(count) + 0.1;
  const cam = cuts(t, [[0, C(960, 540, 1.1), C(980, 520, 1.25)], [S(a + 1) - 0.1, C(980, 480, 1.5)], [S(a + 2) - 0.1, C(1200, 520, 2.6)], [S(choice + 2) - 0.1, C(500, 520, 2.4)], [S(wall) - 0.1, C(960, 600, 1.3), C(960, 620, 1.5)], [S(count) - 0.1, C(900, 520, 2.2), C(900, 510, 2.6)]], t1);
  return (
    <AbsoluteFill>
      <Frame t={t} cam={cam} filter="saturate(1.1)" tint="#FF7A2A" tintO={0.18}>
        <MainStreet t={t} fire={t < fix ? 1 : 1 - ease(t, fix, fix + 1.5)} burned={1}>
          <Person x={1200} y={1000} look={AVA} mood="cry" t={t} p={pose("holdBoth", { turn: -0.5, head: -8 })} flip lookX={0.6} {...say(t, "AVA")} seed={3} tear />
          {t >= S(choice + 2) - 0.1 && <Person x={500} y={1000} look={THEO} mood="worried" t={t} p={pose("phone", { turn: 0.5 })} lookX={0.7} {...say(t, "THEO")} seed={2} hold={<g transform="rotate(-10)"><PhoneUp /></g>} />}
          <Person x={t >= S(wall) ? lerp(900, 900, 1) : 760} y={1000} look={YOU} mood={t >= S(wall) ? "determined" : "shocked"} t={t} p={t >= S(wall) ? pose("hug", { turn: 0.0 }) : pose({ turn: 0.5 })} lookX={0.4} seed={1} />
          <FixGlow t={t} at={fix} x={980} y={520} w={1000} h={520} d={1.5} />
        </MainStreet>
      </Frame>
      <Chip t={t} from={S(a) + 0.1} to={S(a + 1)} text="FRIDAY · 11:40 PM" />
      <Count t={t} at={fix} />
    </AbsoluteFill>
  );
};

// ---------- 10. waking up ----------
const Wake: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = first("wake"), open = a + 2, views = a + 3, ava = a + 4;
  if (t < S(open) - 0.12) return (
    <AbsoluteFill>
      <Frame t={t} cam={cuts(t, [[0, C(560, 640, 2.0), C(560, 620, 1.6)], [S(a + 1) - 0.1, C(900, 540, 1.2)]], S(open))} {...DAY}>
        <Bedroom t={t} clock="9:00" day="8 DAYS LATER"><g transform={`rotate(${lerp(-50, -20, ease(t, S(a) + 0.4, S(a) + 1))} 560 830)`}><Person x={560} y={1020} look={YOU} mood={t >= S(a + 1) ? "sad" : "sleepy"} t={t} s={0.95} p={pose()} cut={-205} shadow={false} seed={1} /></g><rect x={200} y={826} width={860} height={130} rx={26} fill="#4B6FC2" /></Bedroom>
      </Frame>
      {t >= S(a + 1) && <Card t={t} from={S(a + 1) + 0.1} to={S(open) - 0.1} x={1380} y={420} w={600} h={300} bg="#11131E"><T x={0} y={-50} s={34} w={900} c="#9AA3B5">MANSION DEAL</T><T x={0} y={40} s={96} w={900} c="#FF6B6B">GONE</T></Card>}
    </AbsoluteFill>
  );
  const cam = cuts(t, [[0, WIDE, C(960, 540, 1.15)], [S(views) - 0.1, C(960, 520, 1.2)], [S(ava) - 0.1, C(1180, 520, 2.6), C(1180, 510, 3.0)]], t1);
  return (
    <AbsoluteFill>
      <Frame t={t} cam={cam} {...DAY}>
        <Bakery t={t}>
          <Oven x={1560} y={985} broken={0} t={t} />
          <Person x={1180} y={985} look={{ ...AVA, outfit: "apron", under: "#7C5CD6" }} mood={t >= S(ava) ? "love" : "laugh"} t={t} p={pose("holdBoth", { turn: -0.5 })} flip lookX={0.7} {...say(t, "AVA")} seed={3} />
          <Person x={760} y={985} look={YOU} mood="happy" t={t} p={pose({ turn: 0.5 })} lookX={0.7} seed={1} />
          {Array.from({ length: 5 }, (_, k) => <Person key={k} x={-80 + k * 150} y={1000} look={extra(k + 4)} mood="happy" t={t} s={0.8} p={pose({ turn: 0.5 })} seed={k + 20} />)}
          <Tag t={t} at={S(open) + 0.6} until={S(views)} x={1560} y={460} text="LIKE NEW" bg="#FFD24A" size={48} />
        </Bakery>
      </Frame>
      {t >= S(views) && t < S(ava) - 0.1 && <VideoCard t={t} from={S(views) + 0.1} to={S(ava) - 0.1} x={960} y={460} title="HE WALKED INTO THE FIRE" views="31M views"><g transform="translate(0 40) scale(0.45)"><Oven x={0} y={0} broken={0} t={t} /></g></VideoCard>}
    </AbsoluteFill>
  );
};

// ---------- 11. the twist ----------
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = first("twist"), watch = a + 4;
  const cam = cuts(t, [[0, C(960, 600, 1.2), C(980, 600, 1.35)], [S(a + 1) - 0.1, C(1250, 630, 2.4)], [S(a + 2) - 0.1, C(700, 630, 2.3)], [S(a + 3) - 0.1, C(1250, 630, 2.5), C(1250, 620, 2.9)], [S(watch) - 0.1, C(960, 600, 1.6)], [S(a + 5) - 0.1, C(1250, 630, 2.4), C(1250, 620, 2.8)]], t1);
  return (
    <AbsoluteFill>
      <Frame t={t} cam={cam} {...NIGHT}>
        <Bedroom t={t} clock="11:58" day="SATURDAY" night>
          <Person x={700} y={1094} look={YOU} mood={at<Mood>(t, [[0, "neutral"], [S(a + 1) + 0.6, "shocked"], [S(watch) + 1, "love"]])} t={t} p={pose("sit", { turn: 0.5 })} lookX={0.8} {...say(t, "YOU")} shadow={false} seed={1} />
          <Person x={1250} y={1094} look={GRANDPA} mood={at<Mood>(t, [[0, "happy"], [S(a + 3), "sad"], [S(a + 5), "smug"]])} t={t} p={pose(t >= S(watch) && t < S(a + 5) ? "reach" : "hold", { turn: -0.5, aR: 60, eR: 30 })} flip lookX={0.8} {...say(t, "GRANDPA")} shadow={false} seed={7}
            hold={<g transform="translate(0 -30) scale(0.45)"><PocketWatch t={t} ticking={t >= S(watch)} gold={t >= S(watch)} /></g>} />
          <g transform="translate(1250 990)"><rect x={-90} y={-110} width={180} height={20} rx={6} fill="#8A6A4C" /><rect x={-80} y={-90} width={14} height={90} fill="#8A6A4C" /><rect x={66} y={-90} width={14} height={90} fill="#8A6A4C" /></g>
        </Bedroom>
      </Frame>
      {t >= S(watch) + 0.6 && t < S(a + 5) - 0.1 && <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}><g transform={`translate(960 470) scale(${pop(t, S(watch) + 0.6) * 2.2})`}><PocketWatch t={t} ticking gold /></g><g transform={`translate(960 760) scale(${pop(t, S(watch) + 1.4)})`}><rect x={-260} y={-50} width={520} height={100} rx={26} fill="#FFD24A" stroke="#0B0E1A" strokeWidth={6} /><T x={0} y={16} s={48} w={900} c="#0B0E1A">KINTSUGI · GOLD</T></g></svg>}
      <Slam t={t} at={F(a + 1, 0.5)} until={S(a + 2) - 0.1} text="HIM TOO" color="#B79CFF" size={170} y={50} />
    </AbsoluteFill>
  );
};
const EndCard: React.FC<ShotProps> = ({ t, t0 }) => {
  const rows = [["WHAT", "WOULD", "YOU", "FIX"], ["FIRST?"]];
  return (
    <Dark t={t} c="#4A3A0E">
      <g transform="translate(960 340) scale(1.6)"><PocketWatch t={t} ticking gold /></g>
      {rows.map((row, r) => { let x = 0; const ws = row.map((w) => { const o = x; x += w.length * 74 + 56; return [w, o] as [string, number]; }); return ws.map(([w, o], k) => <g key={w + r} transform={`translate(${960 - x / 2 + o + (w.length * 74) / 2} ${660 + r * 120}) scale(${pop(t, t0 + 0.6 + (r * 4 + k) * 0.12)})`}><T x={0} y={0} s={100} w={900} c={w === "FIRST?" ? "#FFD24A" : "#FFFFFF"}>{w}</T></g>); })}
    </Dark>
  );
};

const shots: Record<string, React.FC<ShotProps>> = { cold_open: ColdOpen, promise: Promise, rules: Rules, phones: Phones, cars: Cars, cost: Cost, bakery: BakeryShot, offer: Offer, fire: Fire, wake: Wake, twist: Twist, endcard: EndCard };
const COLORS: Record<string, string> = { THEO: "#FFB37A", YOU: "#7FE3DD", AVA: "#C9B0FF", MOM: "#FF9EC0", GRANDPA: "#FFE0A8" };
export const Episode: React.FC<{ captions?: boolean }> = ({ captions = true }) => (
  <Shell timeline={TL} name="fixit" shots={shots} colors={COLORS} captions={captions}
    hud={(t, scene) => <Counter t={t} value={earned} show={t >= F(find("You wake up next to 40"), 0.6) && !["endcard", "promise", "fire", "twist"].includes(scene)} label="MONEY FROM FIXING" />} />
);
