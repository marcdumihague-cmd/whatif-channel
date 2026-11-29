// "What If You Remembered Everything You Ever Saw?" (episode 12), on the v2 kit. Timed from public/memory/timeline.json.
// Motif: each saved moment = a shutter flash + a polaroid that pins around you. Top right: money from memory.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/memory/timeline.json";
import lips from "../../public/memory/lips.json";
import { ease, pop } from "../ll/kit";
import { keys, Person, pose, walk, Mood, Tag, Slam, YOU, THEO, AVA, MOM, extra, Look, HOST } from "../v2/kit";
import { lines, at, cuts, C, WIDE, Frame, Flash, Card, VideoCard, Chip, Dark, Counter, Shell, ShotProps, Timeline } from "../v2/episode";
import { T, PhoneUp, Classroom, Desk, TestPaper, Hallway, Cafeteria, Studio, Podium, Street, Bedroom } from "../tw/sets";
import { PlayingCard, CardFan, Polaroid, Shutter, Casino, Blackjack, Chips, LawOffice, Boxes, NursingRoom, RedNotebook } from "./sets";

const TL = timeline as Timeline;
const { S, E, F, first, find, say } = lines(TL, lips);
export const DURATION = TL.duration;
const GRANDMA: Look = { skin: "#EBC0A4", hair: "#E2DED8", hairStyle: "bob", top: "#B79CD6", outfit: "blouse", lashes: true, glasses: true, tall: 0.96, pants: "#5A5A6A", shoes: "#2A2D3C", iris: "#5A7A9A" };
const BOSS: Look = { skin: "#C98B62", hair: "#2A1D17", hairStyle: "bald", beard: "#2A1D17", top: "#161A28", outfit: "suit", under: "#B8343C", tall: 1.12, pants: "#161A28", shoes: "#0B0E1A", iris: "#3A2A1A" };
const DAY = { filter: "saturate(1.08)", tint: "#FFC27A", tintO: 0.12 };
const NIGHT = { filter: "saturate(0.85) brightness(0.92)", tint: "#3A5FC8", tintO: 0.28 };
const WARM = { filter: "saturate(1.1)", tint: "#FF9A5A", tintO: 0.18 };

const money = (t: number) => {
  const c = find("Friday: 9,000"), l = find("They pay you 250,000");
  return keys(t, [[F(c, 0.1), 0], [F(c, 0.3), 9000], [F(c, 0.45), 9000], [F(c, 0.65), 40000], [F(l, 0.1), 40000], [F(l, 0.4), 290000]]);
};

// ---------- 1. cold open: thrown out of the casino ----------
const ColdOpen: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1300, 520, 2.3), C(1300, 510, 2.6)], [S(1) - 0.1, C(960, 560, 1.3), C(980, 560, 1.45)], [S(2) - 0.1, C(1320, 500, 2.6)], [S(3) - 0.1, C(560, 520, 2.5)], [S(4) - 0.1, C(960, 540, 1.15)], [S(5) - 0.1, C(820, 520, 2.3), C(820, 500, 2.8)]], t1);
  return (
    <AbsoluteFill>
      <Frame t={t} cam={cam} {...WARM}>
        <Casino t={t}>
          <Blackjack x={960} y={985}>
            {Array.from({ length: 5 }, (_, k) => <g key={k} transform={`translate(${-200 + k * 100} 30)`}><PlayingCard v={["10", "J", "K", "10", "Q"][k]} suit={k % 4} rot={(k - 2) * 6} s={0.9} /></g>)}
            <g transform="translate(-380 60)"><Chips n={14} /></g><g transform="translate(-320 60)"><Chips n={10} c="#1F1F1F" /></g>
          </Blackjack>
          <Person x={1320} y={985} look={BOSS} mood="angry" t={t} p={pose(t >= S(2) ? "point" : "hips", { turn: -0.5, aR: 80 })} flip lookX={0.7} {...say(t, "BOSS")} seed={9} />
          <Person x={820} y={985} look={YOU} mood={at<Mood>(t, [[0, "smug"], [S(2), "nervous"], [S(5), "determined"]])} t={t} p={pose(t < S(2) ? "hold" : "shrug", { turn: 0.5 })} lookX={0.7} seed={1} />
          <Person x={560} y={985} look={THEO} mood="worried" t={t} p={pose("facepalm", { turn: 0.5 })} lookX={0.7} {...say(t, "THEO")} seed={2} />
          {t >= S(1) && t < S(2) && <g transform="translate(960 380)">{Array.from({ length: 6 }, (_, k) => <g key={k} transform={`translate(${(k - 2.5) * 150} 0) scale(${pop(t, S(1) + 0.3 + k * 0.15)})`}><PlayingCard v={["10", "J", "Q", "K", "10", "J"][k]} suit={k % 4} s={1.3} glow /></g>)}<T x={0} y={150} s={44} w={900} c="#FFE14A">LEFT IN THE SHOE: 38 TENS</T></g>}
          {t >= S(3) && t < S(4) && <g transform={`translate(1500 250) scale(${pop(t, S(3) + 0.3)})`}><rect x={-150} y={-90} width={300} height={180} rx={10} fill="#FFFFFF" stroke="#0B0E1A" strokeWidth={5} /><rect x={-120} y={-66} width={110} height={120} fill="#2A3050" /><circle cx={-65} cy={-20} r={28} fill="#F0BE9C" /><T x={60} y={-20} s={24} w={900} c="#D9343C">BANNED</T><T x={60} y={20} s={20} w={800} c="#3A3F52">FOR LIFE</T></g>}
        </Casino>
      </Frame>
      <Slam t={t} at={0.02} until={S(1) - 0.1} text="BANNED" color="#FF5C5C" size={190} y={60} />
      {t >= S(4) && t < S(5) - 0.1 && <Card t={t} from={S(4) + 0.1} to={S(5) - 0.1} x={960} y={330} w={900} h={260} bg="#FFF8E2"><T x={0} y={-50} s={40} w={900} c="#1F7A45">CARD COUNTING: LEGAL</T><T x={0} y={20} s={40} w={900} c="#C2464E">GETTING THROWN OUT: ALSO LEGAL</T><T x={0} y={90} s={22} w={700} c="#8A6A3C">Nevada: casinos may refuse service to counters</T></Card>}
    </AbsoluteFill>
  );
};

// ---------- 2. promise ----------
const Promise: React.FC<ShotProps> = ({ t }) => {
  const a = first("promise"), b1 = F(a, 0.3), b2 = F(a, 0.45), b3 = F(a, 0.62), b4 = F(a, 0.82);
  const up = ease(t, b1 - 0.2, b1 + 0.3);
  return (
    <Dark t={t} c="#2A1E5E">
      <g transform={`translate(${960 * 0.45 * up} ${20 * up}) scale(${1 - 0.45 * up})`}>
        <T x={960} y={170} s={72} w={900}>YOU NEVER</T>
        <g transform={`translate(960 300) scale(${pop(t, S(a) + 0.4)})`}><T x={0} y={40} s={170} w={900} c="#B79CFF">FORGET</T></g>
        <g transform="translate(960 680)"><CardFan t={t} at={S(a) + 0.6} n={13} s={2} speed={0.08} /></g>
      </g>
      {t > b1 && <g>
        <g transform={`translate(960 620) scale(${pop(t, b1)})`}><rect x={-250} y={-60} width={500} height={110} rx={30} fill="#0B0E1A" stroke="#FFFFFF" strokeWidth={6} /><T x={0} y={18} s={64} w={900}>IN 30 DAYS</T></g>
        <g transform={`translate(440 830) scale(${pop(t, b2)}) rotate(-4)`}><rect x={-230} y={-90} width={460} height={180} rx={28} fill="#0E3A22" stroke="#3BE07A" strokeWidth={8} /><T x={0} y={26} s={70} w={900} c="#6BFFA6">$$$$$$</T></g>
        <g transform={`translate(960 850) scale(${pop(t, b3)})`}><rect x={-240} y={-90} width={480} height={180} rx={28} fill="#3A0E2A" stroke="#FF8AB0" strokeWidth={8} /><T x={0} y={-6} s={44} w={900}>SHE REMEMBERS</T><T x={0} y={50} s={44} w={900} c="#FF8AB0">YOUR NAME</T></g>
        <g transform={`translate(1480 830) scale(${pop(t, b4)}) rotate(4)`}><rect x={-240} y={-90} width={480} height={180} rx={28} fill="#2A1E5E" stroke="#B79CFF" strokeWidth={8} /><T x={0} y={-6} s={44} w={900}>WHY GRANDMA</T><T x={0} y={50} s={44} w={900} c="#B79CFF">FORGETS</T></g>
      </g>}
    </Dark>
  );
};

// ---------- 3. rules ----------
const Rules: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = first("rules"), sh = a + 1, del = a + 2, gma = a + 3;
  if (t < S(gma) - 0.12) {
    const pics: [string, number][] = [["PAGE 214", 0.2], ["MOM'S FACE", 0.4], ["BUS #31", 0.6], ["3:42 PM", 0.8]];
    return (
      <Dark t={t}>
        {t < S(sh) - 0.1 && <g><T x={960} y={140} s={72} w={900}>THE RULES</T>
          <g transform="translate(960 600)"><g transform="scale(0.9)"><Person x={0} y={420} look={YOU} mood="neutral" t={t} p={pose()} shadow={false} seed={1} /></g></g>
          {pics.map(([l, f], i) => <Polaroid key={l} t={t} at={F(a, f)} x={960} y={420} tx={400 + i * 370} ty={i % 2 ? 360 : 820} label={l} rot={(i - 1.5) * 8}><T x={0} y={-10} s={40} w={900} c="#DCE6FF">{l.split(" ")[0]}</T></Polaroid>)}
          {pics.map(([, f], i) => <Shutter key={i} t={t} at={F(a, f)} />)}</g>}
        {t >= S(sh) - 0.1 && t < S(del) - 0.1 && <Card t={t} from={S(sh)} to={S(del) - 0.1} x={960} y={520} w={1000} h={520} bg="#FFF8E2">
          <T x={0} y={-190} s={32} w={900} c="#8A6A3C" ls={3}>STUDIED FOR 30 YEARS</T><T x={0} y={-110} s={70} w={900} c="#2A1E5E">SOLOMON SHERESHEVSKY</T>
          <T x={0} y={-30} s={40} w={800} c="#3A3F52">repeated lists he heard years before</T>
          {Array.from({ length: 10 }, (_, k) => <T key={k} x={-360 + (k % 5) * 180} y={60 + Math.floor(k / 5) * 60} s={36} w={800} c="#5A6A8A">{String((k * 37 + 11) % 97)}</T>)}
          <T x={0} y={220} s={22} w={700} c="#8A6A3C">A. R. Luria, The Mind of a Mnemonist (1968)</T></Card>}
        {t >= S(del) - 0.1 && <g>
          <g transform={`translate(960 520) scale(${pop(t, S(del) + 0.3) * 1.6})`}><rect x={-200} y={-130} width={400} height={260} rx={10} fill="#0B0E1A" stroke="#FFFFFF" strokeWidth={5} /><g transform="translate(0 110) scale(0.42)"><Person x={0} y={0} look={{ ...YOU, top: "#7FA8D8" }} mood="shocked" t={t} p={pose("cheer", { lean: 20 })} shadow={false} seed={1} /></g><T x={130} y={-90} s={30} w={900} c="#FF5C5C">4K</T></g>
          <T x={960} y={850} s={56} w={900} c="#FF8A8A">3RD GRADE · ON REPEAT · FOREVER</T></g>}
      </Dark>
    );
  }
  const cam = cuts(t, [[0, C(960, 560, 1.2), C(980, 560, 1.35)], [S(gma + 1) - 0.1, C(1000, 560, 2.4), C(1000, 540, 2.8)], [S(gma + 2) - 0.1, C(760, 520, 2.5)]], t1);
  return (
    <AbsoluteFill>
      <Frame t={t} cam={cam} {...DAY}>
        <NursingRoom t={t}>
          <Person x={1000} y={1094} look={GRANDMA} mood={t >= S(gma + 1) ? "worried" : "neutral"} t={t} p={pose("sit", { turn: -0.4 })} flip lookX={0.6} {...say(t, "GRANDMA")} shadow={false} seed={6} />
          <Person x={700} y={985} look={YOU} mood={t >= S(gma + 2) ? "worried" : "sad"} t={t} p={pose({ turn: 0.5 })} lookX={0.7} seed={1} />
          <Tag t={t} at={S(gma + 2) + 0.6} x={860} y={300} text="REMEMBER: RED NOTEBOOK" bg="#FF8A8A" size={40} />
        </NursingRoom>
      </Frame>
      <Chip t={t} from={S(gma) + 0.2} to={S(gma + 1)} text="SUNNY OAKS · SUNDAY" />
    </AbsoluteFill>
  );
};

// ---------- 4. finals ----------
const School: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = first("school");
  if (t < S(a + 1) - 0.12) return (
    <AbsoluteFill>
      <Frame t={t} cam={cuts(t, [[0, C(640, 660, 1.5), C(640, 660, 1.8)]], S(a + 1))} {...NIGHT}>
        <Bedroom t={t} clock="11:30" day="SUNDAY" night>
          <Person x={620} y={1060} look={YOU} mood="determined" t={t} p={pose("sit", { aR: 30, eR: -100, turn: 0.4 })} shadow={false} lookY={0.4} seed={1} hold={<g transform="rotate(10)"><rect x={-80} y={-60} width={160} height={110} rx={6} fill="#3F7FB8" /><rect x={-74} y={-54} width={148} height={98} fill="#FFFDF2" /></g>} />
          {Array.from({ length: 10 }, (_, k) => { const p = ((t - S(a)) * 3 + k * 0.3) % 3; return p < 1 ? <rect key={k} x={680 + p * 300} y={640 - p * 200 + k * 4} width={60} height={80} fill="#FFFDF2" opacity={1 - p} transform={`rotate(${p * 60} ${700 + p * 300} 640)`} /> : null; })}
          <Tag t={t} at={S(a) + 0.8} x={640} y={420} text="800 PAGES · 1 NIGHT" size={44} />
        </Bedroom>
      </Frame>
    </AbsoluteFill>
  );
  const cam = cuts(t, [[0, C(760, 660, 2.2), C(760, 680, 2.5)], [S(a + 2) - 0.1, C(1200, 520, 2.5)], [S(a + 3) - 0.1, C(760, 520, 2.5)]], t1);
  return (
    <AbsoluteFill>
      <Frame t={t} cam={cam} {...DAY}>
        <Classroom t={t}>
          <Person x={740} y={1094} look={YOU} mood={t >= S(a + 3) ? "smug" : "happy"} t={t} p={pose("write", { turn: 0.3 })} shadow={false} {...say(t, "YOU")} seed={1} />
          <Desk x={760} y={990}><g transform="translate(40 0)"><TestPaper grade="100" good t={t} at={S(a + 1) + 0.8} /></g></Desk>
          {t >= S(a + 2) - 0.1 && <Person x={1200} y={985} look={THEO} mood="shocked" t={t} p={pose("shrug", { turn: -0.5 })} flip lookX={0.7} {...say(t, "THEO")} seed={2} />}
          {t < S(a + 2) && <Polaroid t={t} at={S(a + 1) + 0.3} x={760} y={500} tx={1300} ty={380} label="p. 412, fig. 6"><rect x={-70} y={-80} width={140} height={120} fill="#FFFDF2" /><circle cx={0} cy={-20} r={30} fill="#5FA86A" /></Polaroid>}
          <Tag t={t} at={S(a + 2) + 0.6} x={1200} y={300} text="100 · 100 · 100 · 100 · 100" bg="#3BE07A" size={34} />
        </Classroom>
      </Frame>
      <Shutter t={t} at={S(a + 1) + 0.3} />
    </AbsoluteFill>
  );
};

// ---------- 5. Ava ----------
const AvaShot: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = first("ava"), mem = a + 1, say1 = a + 3;
  if (t < S(say1) - 0.12) {
    const pics: [string, number][] = [["northern lights", 0.15], ["oat latte, extra hot", 0.45], ["'Dreams' - fav song", 0.75]];
    return (
      <AbsoluteFill>
        <Frame t={t} cam={cuts(t, [[0, C(960, 600, 1.4), C(1000, 600, 1.55)], [S(mem) - 0.1, C(1000, 520, 1.25)]], S(say1))} {...DAY}>
          <Classroom t={t}>
            <Person x={1000} y={1094} look={AVA} mood="neutral" t={t} p={pose("write", { turn: -0.3 })} flip shadow={false} seed={3} />
            <Desk x={1000} y={990} />
            <Person x={560} y={1094} look={YOU} mood={t >= S(mem) ? "love" : "nervous"} t={t} p={pose("write", { turn: 0.5, head: 6 })} lookX={0.8} shadow={false} seed={1} />
            <Desk x={560} y={990} />
            <Tag t={t} at={S(a) + 0.8} until={S(mem)} x={1000} y={330} text="HAS NEVER TALKED TO YOU" bg="#B79CFF" size={36} />
          </Classroom>
        </Frame>
        {t >= S(mem) && <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>{pics.map(([l, f], i) => <Polaroid key={l} t={t} at={F(mem, f)} x={960} y={500} tx={420 + i * 540} ty={360} label={l} rot={(i - 1) * 7}><T x={0} y={-20} s={60} w={900} c="#DCE6FF">{["✦", "☕", "♪"][i]}</T></Polaroid>)}</svg>}
        {t >= S(mem) && <Chip t={t} from={S(mem)} to={S(mem + 1)} text="3 MONTHS AGO" />}
      </AbsoluteFill>
    );
  }
  const cam = cuts(t, [[0, C(960, 540, 1.4)], [S(say1) - 0.1, C(760, 520, 2.5)], [S(say1 + 1) - 0.1, C(1180, 520, 2.5), C(1180, 510, 2.9)], [S(say1 + 2) - 0.1, C(970, 560, 1.6)]], t1);
  return (
    <AbsoluteFill>
      <Frame t={t} cam={cam} {...DAY}>
        <Hallway t={t}>
          <Person x={1180} y={985} look={AVA} mood={at<Mood>(t, [[0, "shocked"], [S(say1 + 1), "smug"], [S(say1 + 2), "happy"]])} t={t} p={pose(t >= S(say1 + 2) ? "hold" : "stand", { turn: 0.5 })} flip lookX={0.7} {...say(t, "AVA")} seed={3} hold={t >= S(say1 + 2) ? <g transform="translate(0 -10)"><rect x={-22} y={-60} width={44} height={60} rx={6} fill="#F7F3EA" /><rect x={-24} y={-66} width={48} height={12} rx={4} fill="#5A3A22" /></g> : undefined} />
          <Person x={760} y={985} look={YOU} mood="happy" t={t} p={t < S(say1 + 2) ? pose("reach", { turn: 0.5, aR: 70, eR: 20 }) : pose({ turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} hold={t < S(say1 + 2) ? <g transform="translate(0 -10)"><rect x={-22} y={-60} width={44} height={60} rx={6} fill="#F7F3EA" /><rect x={-24} y={-66} width={48} height={12} rx={4} fill="#5A3A22" /></g> : undefined} />
        </Hallway>
      </Frame>
    </AbsoluteFill>
  );
};

// ---------- 6. cards: memory champions, then the casino ----------
const Cards: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = first("cards"), look = a + 1, go = a + 2, play = a + 3, win = a + 4, boss = a + 5;
  if (t < S(go) - 0.12) return (
    <AbsoluteFill>
      <Frame t={t} cam={C(640, 640, 1.3)} {...NIGHT}><Bedroom t={t} clock="1:12" day="FRIDAY" night><Person x={620} y={1060} look={YOU} mood={t >= S(look) ? "smug" : "shocked"} t={t} p={pose("sit", { aR: 20, eR: -110, turn: 0.5 })} shadow={false} lookY={0.4} hold={<g transform="rotate(20)"><PhoneUp /></g>} seed={1} /></Bedroom></Frame>
      {t < S(look) && <VideoCard t={t} from={S(a) + 0.2} to={S(look) - 0.1} x={1320} y={460} title="WORLD MEMORY CHAMPIONSHIP" views="12.74 SECONDS · 1 DECK"><g transform="translate(0 -40)"><CardFan t={t} at={S(a) + 0.8} n={13} s={1.1} speed={0.1} /></g></VideoCard>}
      {t >= S(look) && <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}><g transform="translate(1300 520)"><CardFan t={t} at={S(look) - 1} n={13} s={1.6} speed={0} /></g><g transform={`translate(1300 820) scale(${pop(t, S(look) + 0.3)})`}><rect x={-200} y={-50} width={400} height={100} rx={26} fill="#B79CFF" /><T x={0} y={18} s={52} w={900} c="#0B0E1A">1 LOOK</T></g></svg>}
      <Shutter t={t} at={S(look) + 0.1} />
    </AbsoluteFill>
  );
  const cam = cuts(t, [[0, WIDE, C(960, 560, 1.15)], [S(play) - 0.1, C(960, 760, 1.8), C(960, 760, 2.1)], [S(win) - 0.1, C(820, 560, 1.6)], [S(boss) - 0.1, C(1320, 500, 2.6)]], t1);
  return (
    <AbsoluteFill>
      <Frame t={t} cam={cam} {...WARM}>
        <Casino t={t}>
          <Blackjack x={960} y={985}>
            {Array.from({ length: 4 }, (_, k) => <g key={k} transform={`translate(${-150 + k * 100} 30)`}><PlayingCard v={["10", "A", "K", "6"][k]} suit={k % 4} rot={(k - 1.5) * 6} s={0.9} /></g>)}
            <g transform="translate(-380 60)"><Chips n={Math.round(keys(t, [[S(win), 3], [E(win), 16]]))} /></g>
          </Blackjack>
          <Person x={960} y={985} look={{ ...extra(5), outfit: "suit", top: "#1F1F1F", under: "#FFFFFF" }} mood="neutral" t={t} p={pose("hold", { turn: 0 })} seed={14} cut={-200} />
          {t >= S(boss) - 0.1 && <Person x={1320} y={985} look={BOSS} mood="angry" t={t} p={pose("point", { turn: -0.5, aR: 80 })} flip lookX={0.7} {...say(t, "BOSS")} seed={9} />}
          <Person x={560} y={985} look={YOU} mood={t >= S(boss) ? "nervous" : "smug"} t={t} p={pose("hold", { turn: 0.5 })} lookX={0.7} seed={1} />
          {t >= S(play) && t < S(win) && <Tag t={t} at={S(play) + 0.4} x={960} y={420} text="TENS LEFT: 38 → BET BIG" bg="#FFE14A" size={40} />}
        </Casino>
      </Frame>
      <Chip t={t} from={S(go) + 0.2} to={S(play)} text="AGE 21 · GOLDEN STAR CASINO" />
    </AbsoluteFill>
  );
};

// ---------- 7. the law firm ----------
const Law: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = first("law"), read = a + 2, pay = a + 3, theo = a + 4;
  const page = Math.round(keys(t, [[S(read), 1], [F(read, 0.6), 31207]]));
  const cam = cuts(t, [[0, WIDE, C(960, 540, 1.12)], [S(a + 1) - 0.1, C(760, 600, 1.4)], [S(read) - 0.1, C(760, 560, 2.0), C(760, 560, 2.3)], [S(pay) - 0.1, C(1000, 540, 1.3)], [S(theo) - 0.1, C(1300, 520, 2.5)]], t1);
  return (
    <AbsoluteFill>
      <Frame t={t} cam={cam} {...DAY}>
        <LawOffice t={t}>
          <Boxes x={420} y={985} n={16} />
          <Person x={760} y={985} look={YOU} mood={t >= S(read) && t < S(pay) ? "determined" : "smug"} t={t} p={t >= S(read) && t < S(pay) ? pose("holdBoth", { turn: 0.3 }) : pose({ turn: 0.4 })} lookX={0.4} seed={1} hold={t >= S(read) && t < S(pay) ? <g><rect x={-60} y={-80} width={120} height={90} fill="#FFFDF2" stroke="#9AA3B5" strokeWidth={2} /></g> : undefined} />
          <Person x={1100} y={985} look={{ ...extra(8), outfit: "suit", top: "#2A3450" }} mood={t >= F(read, 0.65) ? "shocked" : "worried"} t={t} p={pose("hips", { turn: -0.5 })} flip lookX={0.7} seed={15} />
          {t >= S(theo) - 0.1 && <Person x={1300} y={985} look={THEO} mood="laugh" t={t} p={pose("cheer", { turn: -0.4 })} flip {...say(t, "THEO")} seed={2} />}
          <Tag t={t} at={S(a + 1) + 0.6} until={S(read)} x={420} y={430} text="40,000 PAGES · 3 DAYS" size={40} />
          {t >= S(read) && t < S(pay) && <Tag t={t} at={S(read) + 0.2} x={760} y={340} text={`PAGE ${page.toLocaleString("en-US")}`} bg={page >= 31207 ? "#3BE07A" : "#FFFFFF"} size={44} />}
        </LawOffice>
      </Frame>
      {t >= F(read, 0.6) && t < S(pay) - 0.1 && <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}><Polaroid t={t} at={F(read, 0.6)} x={1300} y={480} label="p. 31,207"><rect x={-90} y={-90} width={180} height={140} fill="#FFFDF2" /><T x={0} y={-50} s={18} w={800} c="#3A3F52">From: CFO</T><rect x={-70} y={-30} width={140} height={10} fill="#FFE14A" /></Polaroid></svg>}
      <Shutter t={t} at={F(read, 0.6)} />
    </AbsoluteFill>
  );
};

// ---------- 8. the cost ----------
const Cost: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = first("cost"), gma = a + 2;
  if (t < S(gma) - 0.12) {
    const bad = ["FIGHT WITH MOM", "3RD GRADE", "'NICE TRY'", "DAD LEAVING"];
    return (
      <AbsoluteFill>
        <Frame t={t} cam={cuts(t, [[0, C(620, 640, 1.6), C(620, 640, 2.0)]], S(gma))} {...NIGHT}>
          <Bedroom t={t} clock="3:47" day="WEEK 3" night><Person x={620} y={1060} look={YOU} mood={t >= S(a + 1) ? "sad" : "worried"} t={t} p={pose("sit", { aR: 160, eR: 80, head: -10, turn: 0.2 })} shadow={false} seed={1} /></Bedroom>
        </Frame>
        <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>{bad.map((l, i) => <Polaroid key={l} t={t} at={S(a) + 0.4 + i * 0.7} x={620} y={400} tx={1050 + (i % 2) * 380} ty={260 + Math.floor(i / 2) * 330} label={l} rot={(i - 1.5) * 9}><rect x={-102} y={-114} width={204} height={190} fill="#4A2030" /><T x={0} y={-10} s={44} w={900} c="#FF8A8A">✕</T></Polaroid>)}</svg>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <Frame t={t} cam={cuts(t, [[0, C(960, 560, 1.2)], [S(gma + 1) - 0.1, C(1000, 560, 2.5), C(1000, 540, 2.9)]], t1)} {...DAY}>
        <NursingRoom t={t}>
          <Person x={1000} y={1094} look={GRANDMA} mood="worried" t={t} p={pose("sit", { turn: -0.4 })} flip lookX={0.6} {...say(t, "GRANDMA")} shadow={false} seed={6} />
          <Person x={700} y={985} look={YOU} mood="sad" t={t} p={pose({ turn: 0.5 })} lookX={0.7} seed={1} />
        </NursingRoom>
      </Frame>
    </AbsoluteFill>
  );
};

// ---------- 9. the offer ----------
const Offer: React.FC<ShotProps> = ({ t }) => {
  const a = first("offer");
  return (
    <Dark t={t} c="#2A1458">
      <g transform={`translate(960 330) scale(${pop(t, S(a) + 0.3)})`}><rect x={-520} y={-130} width={1040} height={260} rx={36} fill="#1E1650" stroke="#FFC83A" strokeWidth={10} /><T x={0} y={-30} s={60} w={900} c="#FFFFFF">THE MEMORY</T><T x={0} y={70} s={110} w={900} c="#FFE14A">MILLION</T></g>
      {t >= S(a + 1) && <g>{Array.from({ length: 10 }, (_, k) => <g key={k} transform={`translate(${330 + k * 140} 700) scale(${pop(t, S(a + 1) + 0.2 + k * 0.12)})`}><PlayingCard v="" back s={1.2} rot={(k - 4.5) * 3} /></g>)}<T x={960} y={860} s={56} w={900}>10 DECKS · 1 HOUR · LIVE</T><T x={960} y={950} s={64} w={900} c="#6BFFA6">$1,000,000</T></g>}
    </Dark>
  );
};

// ---------- 10. the day ----------
const Day: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = first("day"), ring = a + 1, mom = a + 2, theo = a + 4, run = a + 5;
  const screen = <g><T x={420} y={160} s={70} w={900} c="#FFFFFF">THE MEMORY</T><T x={420} y={260} s={100} w={900} c="#FFE14A">MILLION</T></g>;
  const cam = cuts(t, [[0, WIDE, C(960, 540, 1.12)], [S(ring) - 0.1, C(760, 520, 2.3)], [S(mom) - 0.1, C(760, 510, 2.5), C(760, 500, 2.9)], [S(theo) - 0.1, C(1240, 520, 2.5)], [S(run) - 0.1, C(960, 560, 1.3), C(800, 560, 1.4)]], t1);
  const runK = ease(t, S(run) + 0.6, t1);
  return (
    <AbsoluteFill>
      <Frame t={t} cam={cam}>
        <Studio t={t} screen={screen}>
          <Podium x={1500} y={990} label="YOU" />
          <Person x={1240} y={985} look={THEO} mood="worried" t={t} p={pose(t >= S(theo) ? "shrug" : "stand", { turn: -0.5 })} flip lookX={0.7} {...say(t, "THEO")} seed={2} />
          <Person x={760 - runK * 900} y={985} look={YOU} mood={at<Mood>(t, [[0, "nervous"], [S(mom), "shocked"], [S(run), "determined"]])} t={t} flip={t >= S(run) + 0.6} p={t >= S(run) + 0.6 ? pose(walk(t, 1.6), { turn: 0.6 }) : t >= S(ring) ? pose("phone", { turn: 0.4 }) : pose({ turn: 0.5 })} lookX={0.6} seed={1} hold={t >= S(ring) && t < S(run) ? <g transform="rotate(-10)"><PhoneUp /></g> : undefined} />
          {t < S(ring) && <Tag t={t} at={S(a) + 0.8} x={960} y={300} text="ON IN 10 MINUTES" bg="#FFE14A" size={44} />}
          {t >= S(ring) && t < S(mom) && <Tag t={t} at={S(ring) + 0.2} x={760} y={300} text="SUNNY OAKS CALLING" bg="#FF3B3B" fg="#FFFFFF" size={36} />}
        </Studio>
      </Frame>
      {t >= S(mom) && t < S(theo) - 0.1 && <Card t={t} from={S(a + 3)} to={S(theo) - 0.1} x={1380} y={380} w={520} h={240} bg="#11131E"><T x={0} y={-40} s={34} w={900} c="#DCE6FF">A CLEAR HOUR</T><T x={0} y={40} s={64} w={900} c="#FFE14A">MAYBE 1 HOUR</T></Card>}
      <Chip t={t} from={S(a) + 0.2} to={S(ring)} text="SATURDAY · 7:00 PM" />
      <Slam t={t} at={F(run, 0.5)} until={t1} text="RUN" color="#FFFFFF" size={190} y={60} />
    </AbsoluteFill>
  );
};

// ---------- 11. grandma ----------
const DriveIn: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect x={-102} y={-114} width={204} height={190} fill="#1B2050" />
    {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={-90 + i * 26} cy={-100 + (i % 3) * 10} r={2} fill="#FFFFFF" />)}
    <rect x={-80} y={-90} width={160} height={70} fill="#E9E2D0" /><T x={0} y={-48} s={18} w={900} c="#B8343C">STARLIGHT</T>
    <path d="M -90 60 q 20 -30 60 -30 l 40 0 q 30 0 50 30 Z" fill="#5BA8D8" /><circle cx={-60} cy={62} r={10} fill="#1B1E2B" /><circle cx={40} cy={62} r={10} fill="#1B1E2B" />
  </g>
);
const Grandma: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = first("grandma"), story = a + 1, all = a + 2, ask = a + 3, tv = a + 4, look = a + 5;
  const screen = <g><rect width={332} height={192} fill="#1E1650" /><T x={166} y={90} s={30} w={900} c="#FFE14A">THE MEMORY MILLION</T><T x={166} y={150} s={40} w={900} c="#6BFFA6">WINNER!</T></g>;
  const cam = cuts(t, [[0, C(960, 580, 1.2), C(980, 580, 1.35)], [S(story) - 0.1, C(1000, 540, 2.4), C(1000, 530, 2.8)], [S(all) - 0.1, C(860, 600, 1.6)], [S(ask) - 0.1, C(1000, 530, 2.7), C(1000, 520, 3.1)], [S(tv) - 0.1, C(1500, 260, 2.4)], [S(look) - 0.1, C(720, 520, 2.6), C(720, 510, 3.0)]], t1);
  return (
    <AbsoluteFill>
      <Frame t={t} cam={cam} filter="saturate(1.05)" tint="#FFB86B" tintO={0.2}>
        <NursingRoom t={t} night tv={t >= S(tv) ? screen : <g><rect width={332} height={192} fill="#1E1650" /><T x={166} y={110} s={30} w={900} c="#FFFFFF">LIVE</T></g>}>
          <Person x={1000} y={1094} look={GRANDMA} mood={at<Mood>(t, [[0, "happy"], [S(story), "laugh"], [S(story) + 3, "love"], [S(ask), "cry"]])} t={t} p={pose("sit", { turn: -0.4, aR: t >= S(ask) ? 70 : 14, eR: t >= S(ask) ? 10 : -40 })} flip lookX={0.6} {...say(t, "GRANDMA")} shadow={false} seed={6} tear={t >= S(ask)} />
          <Person x={720} y={1094} look={YOU} mood={at<Mood>(t, [[0, "shocked"], [S(story), "love"], [S(ask), "cry"]])} t={t} p={pose("sit", { turn: 0.5, aR: t >= S(ask) ? 70 : 14, eR: t >= S(ask) ? 10 : -40 })} lookX={0.7} shadow={false} seed={1} tear={t >= S(ask)} />
        </NursingRoom>
      </Frame>
      {t >= S(story) && t < S(ask) - 0.1 && <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        <Polaroid t={t} at={S(story) + 0.6} x={860} y={420} tx={420} ty={330} label="June 4, 1966"><DriveIn t={t} /></Polaroid>
        <Polaroid t={t} at={S(all) + 0.3} x={860} y={420} tx={420} ty={760} label="'Be My Baby'" rot={6}><T x={0} y={-10} s={70} w={900} c="#FFD24A">♪</T></Polaroid>
        <Polaroid t={t} at={F(all, 0.45)} x={860} y={420} tx={1480} ty={760} label="his blue car" rot={-4}><g transform="translate(0 -20) scale(1.4)"><path d="M -60 20 q 14 -26 44 -26 l 30 0 q 22 0 36 26 Z" fill="#5BA8D8" /></g></Polaroid>
        <Polaroid t={t} at={F(all, 0.75)} x={860} y={420} tx={1480} ty={330} label="'May I have this dance?'" rot={5}><T x={0} y={-10} s={60} w={900} c="#FF8AB0">♥</T></Polaroid>
      </svg>}
      {[S(story) + 0.6, S(all) + 0.3, F(all, 0.45), F(all, 0.75)].map((x, i) => <svg key={i} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}><Shutter t={t} at={x} /></svg>)}
    </AbsoluteFill>
  );
};

// ---------- 12. the twist ----------
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = first("twist"), p1 = a + 1, p2 = a + 2, mem = a + 3, gave = a + 4;
  if (t >= S(mem) - 0.12) {
    // the memory: you at 5, grandma holding your face (warm, soft-edged flashback)
    return (
      <AbsoluteFill>
        <Frame t={t} cam={cuts(t, [[0, C(960, 600, 1.6), C(960, 580, 2.0)]], t1)} filter="saturate(0.9) sepia(0.25) brightness(1.05)" tint="#FFC27A" tintO={0.3}>
          <Bedroom t={t} clock="8:00" day="2010">
            <Person x={1060} y={985} look={{ ...GRANDMA, hair: "#8A6A4C", tall: 1.04 }} mood="love" t={t} p={pose("hug", { turn: -0.4 })} flip lookX={0.8} lookY={0.5} seed={6} />
            <Person x={820} y={985} look={YOU} mood="happy" t={t} s={0.55} p={pose({ turn: 0.6 })} lookX={0.8} lookY={-0.6} seed={1} />
          </Bedroom>
        </Frame>
        <AbsoluteFill style={{ boxShadow: "inset 0 0 300px 140px #FFF4E0", opacity: 0.7 }} />
        <Flash t={t} at={S(mem) - 0.12} d={0.5} />
        <Slam t={t} at={S(gave) + 0.2} until={t1} text="SHE GAVE IT TO YOU" color="#B79CFF" size={110} y={60} />
      </AbsoluteFill>
    );
  }
  const open = t >= S(p1) - 0.1;
  return (
    <AbsoluteFill>
      <Frame t={t} cam={cuts(t, [[0, C(1340, 820, 2.0), C(1340, 820, 2.3)], [S(p1) - 0.1, C(960, 540, 1.1)]], S(mem))} {...NIGHT}>
        <NursingRoom t={t} night>
          <Person x={800} y={1094} look={GRANDMA} mood="sleepy" t={t} p={pose("sit", { head: -16, lean: 6, turn: -0.2 })} flip shadow={false} seed={6} />
          <Person x={1240} y={985} look={YOU} mood="shocked" t={t} p={pose("holdBoth", { turn: -0.3 })} flip lookX={0.4} lookY={0.5} seed={1} hold={!open ? <g transform="translate(0 -20) scale(0.5)"><RedNotebook /></g> : undefined} />
        </NursingRoom>
      </Frame>
      {open && <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}><g transform={`translate(960 500) scale(${pop(t, S(p1)) * 1.4})`}><RedNotebook open lines={t >= S(p2) ? ["June 1966.", "Day 1. Today I can", "remember everything.", "I gave it to him.", "He was 5. He'll remember", "for both of us."] : ["June 1966.", "Day 1. Today I can", "remember everything."]} /></g></svg>}
    </AbsoluteFill>
  );
};
const EndCard: React.FC<ShotProps> = ({ t, t0 }) => {
  const rows = [["WHAT", "WOULD", "YOU", "REMEMBER"], ["FIRST?"]];
  return (
    <Dark t={t} c="#2A1E5E">
      <g transform="translate(960 400) scale(1.4)"><RedNotebook /></g>
      {rows.map((row, r) => { let x = 0; const ws = row.map((w) => { const o = x; x += w.length * 62 + 46; return [w, o] as [string, number]; }); return ws.map(([w, o], k) => <g key={w + r} transform={`translate(${960 - x / 2 + o + (w.length * 62) / 2} ${790 + r * 120}) scale(${pop(t, t0 + 0.6 + (r * 4 + k) * 0.12)})`}><T x={0} y={0} s={96} w={900} c={w === "FIRST?" ? "#B79CFF" : "#FFFFFF"}>{w}</T></g>); })}
    </Dark>
  );
};

const shots: Record<string, React.FC<ShotProps>> = { cold_open: ColdOpen, promise: Promise, rules: Rules, school: School, ava: AvaShot, cards: Cards, law: Law, cost: Cost, offer: Offer, day: Day, grandma: Grandma, twist: Twist, endcard: EndCard };
const COLORS: Record<string, string> = { THEO: "#FFB37A", YOU: "#7FE3DD", AVA: "#C9B0FF", MOM: "#FF9EC0", GRANDMA: "#FFC7D4", BOSS: "#FF8A8A" };
export const Episode: React.FC<{ captions?: boolean }> = ({ captions = true }) => (
  <Shell timeline={TL} name="memory" shots={shots} colors={COLORS} captions={captions}
    hud={(t, scene) => <Counter t={t} value={money} show={t >= F(find("Friday: 9,000"), 0.1) && !["endcard", "offer", "grandma", "twist", "day"].includes(scene)} label="MONEY FROM MEMORY" />} />
);
