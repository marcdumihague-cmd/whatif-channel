// lockedin series Part 1 #2 (100K deadline, user 2026-12-16), GHOST Part 1 engine: Mason's insult at 0.0 s; the viewer's
// secret by second 5 (the Lamborghini is yours, he rents it); a money number that moves (what he owes you); a feeling
// (Mia's savings for her mom's surgery); ends on the worst moment: he paid you with her money. "Most liked comment decides."
// Camera note: at low zoom the kit clamps x near 960, so people stand near 960 and close-ups use zoom >= 2.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/rent1/timeline.json";
import lips from "../../public/rent1/lips.json";
import { keys, Person, pose, Mood, Look, font, Layer, Grad, Bloom } from "../v2/kit";
import { lines, at, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { TopCounter, BigWord, Label, Follow, PhoneCard, Bubble, PlusMoney } from "../v2/shortkit";
import { Hallway, Street } from "../tw/sets";

const TL = timeline as Timeline;
const { S, F, say } = lines(TL, lips);
export const DURATION = TL.duration;

const base = { pants: "#2B2F45", shoes: "#F2F4F8", iris: "#6B4A2E" };
const ME: Look = { ...base, skin: "#EFC2A0", hair: "#3A2418", hairStyle: "messy", top: "#2F3A55", outfit: "jacket", under: "#F2F4F8" };
const MIA: Look = { ...base, skin: "#F3CDB0", hair: "#7A3B1E", hairStyle: "long", top: "#9A76CC", outfit: "jacket", under: "#FFFFFF", lashes: true, iris: "#3E7A9A", pants: "#34405E" };
const MASON: Look = { ...base, skin: "#F1C9A8", hair: "#E9C15A", hairStyle: "slick", top: "#FFFFFF", outfit: "jacket", under: "#1F2433", pants: "#C9B48A", shoes: "#6B4A2E" };

// what Mason owes you: $800 the first day, $2,400 when his card fails, doubled to $4,800, then $3,000 paid (her money)
const owedK = () => [[0, 0], [0.3, 0], [0.9, 800], [F(4, 0.4), 800], [F(4, 0.8), 2400], [F(6, 0.4), 2400], [F(6, 0.8), 4800], [F(11, 0.5), 4800], [F(11, 0.85), 1800]] as [number, number][];

const Lambo: React.FC<{ x: number; y: number; t: number; door?: number }> = ({ x, y, t, door = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={4} rx={300} ry={24} fill="#000" opacity={0.28} />
    <path d="M -290 -40 L -270 -86 Q -150 -100 -80 -150 L 70 -156 Q 190 -118 280 -96 L 296 -40 Z" fill="#FFC21A" stroke="#0B0E1A" strokeWidth={6} strokeLinejoin="round" />
    <path d="M -64 -140 L 60 -144 Q 130 -120 170 -104 L -150 -100 Z" fill="#1F2433" />
    <path d="M -230 -60 L 250 -62" stroke="#B88A00" strokeWidth={5} />
    {door > 0 && <path d={`M -40 -100 L ${-40 + 20 * door} ${-100 - 170 * door} L ${100 + 10 * door} ${-110 - 150 * door} L 110 -100 Z`} fill="#FFD24A" stroke="#0B0E1A" strokeWidth={5} strokeLinejoin="round" />}
    {door > 0 && <path d={`M -10 -110 L ${-10 + 16 * door} ${-110 - 120 * door} L ${80 + 8 * door} ${-116 - 108 * door} L 84 -110 Z`} fill="#1F2433" />}
    <rect x={262} y={-86} width={26} height={12} rx={4} fill="#FFF1B8" /><Bloom x={290} y={-80} r={120} color="#FFF1B8" o={0.5} />
    {[-175, 175].map((w) => <g key={w}><circle cx={w} cy={-34} r={46} fill="#1B1E2B" /><circle cx={w} cy={-34} r={24} fill="#3A3F52" /><line x1={w - 24} y1={-34} x2={w + 24} y2={-34} stroke="#C9CED8" strokeWidth={5} transform={`rotate(${t * 30} ${w} -34)`} /></g>)}
  </g>
);
// your rental garage: roller doors, a sign, a light that hums
const Garage: React.FC<{ t: number; children: React.ReactNode }> = ({ t, children }) => (
  <>
    <Layer d={0.6} blur={1.6}>
      <Grad id="garW" x={-200} y={0} w={2320} h={800} from="#2A2F45" to="#3C4460" />
      <rect x={-200} y={150} width={2320} height={110} fill="#0E111C" />
      {[120, 1440].map((x) => <g key={x}><rect x={x} y={320} width={380} height={460} fill="#596383" />{Array.from({ length: 9 }, (_, i) => <rect key={i} x={x} y={330 + i * 50} width={380} height={6} fill="#47506E" />)}</g>)}
      <Bloom x={960} y={300} r={700} color="#CFE3FF" o={0.22 + 0.03 * Math.sin(t * 13)} />
    </Layer>
    <Layer>
      <Grad id="garF" x={-200} y={780} w={2320} h={320} from="#5A6075" to="#3B3F50" />
      <path d="M 300 790 L 1620 790" stroke="#FFC21A" strokeWidth={8} strokeDasharray="40 30" opacity={0.6} />
      {children}
    </Layer>
  </>
);
const Envelope: React.FC<{ open?: boolean }> = ({ open }) => (
  <g transform="rotate(-8)">
    <rect x={-60} y={-40} width={120} height={80} rx={6} fill="#F2E3C4" stroke="#0B0E1A" strokeWidth={4} />
    <path d={open ? "M -60 -40 L 0 -84 L 60 -40" : "M -60 -40 L 0 4 L 60 -40"} fill="#E6D2A8" stroke="#0B0E1A" strokeWidth={4} strokeLinejoin="round" />
    {open && <rect x={-40} y={-70} width={80} height={40} fill="#6BBF6B" stroke="#0B0E1A" strokeWidth={3} />}
  </g>
);
const Part: React.FC = () => (
  <div style={{ position: "absolute", top: 34, left: 30, padding: "6px 22px", borderRadius: 16, background: "#FF4D6D", border: "5px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 38, color: "#FFFFFF" }}>PART 1</div>
);
const Day: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: "absolute", top: 300, left: 0, right: 0, textAlign: "center" }}>
    <span style={{ display: "inline-block", padding: "8px 30px", borderRadius: 40, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 48, color: "#0B0E1A" }}>{text}</span>
  </div>
);
// Mia's note, handwritten, in screen space
const Note: React.FC<{ t: number; at: number }> = ({ t, at }) => {
  if (t < at) return null;
  const k = Math.min(1, (t - at) / 0.35);
  return (
    <div style={{ position: "absolute", left: 150, right: 150, top: 1150 + (1 - k) * 120, opacity: k, transform: "rotate(-3deg)", padding: "30px 36px", background: "#FFFBEA", border: "7px solid #0B0E1A", borderRadius: 14, boxShadow: "0 16px 0 rgba(0,0,0,0.3)", fontFamily: font, fontStyle: "italic", fontWeight: 800, fontSize: 54, lineHeight: 1.12, color: "#2A3A8A", textAlign: "center" }}>
      For Mom's surgery.<br />Don't spend it.<br /><span style={{ fontSize: 50 }}>- Mia ♥</span>
    </div>
  );
};

// 0-3: the school lot. Mason's insult beside the Lamborghini; it's yours; Mia gets in.
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(960, 600, 1.45), C(960, 590, 1.55)], [F(0, 0.42), C(840, 560, 2.2), C(840, 550, 2.4)], [S(1) - 0.1, C(1150, 600, 2.0), C(1150, 590, 2.15)], [S(2) - 0.1, C(960, 600, 1.45), C(960, 590, 1.55)], [S(3) + 1.0, C(1180, 540, 2.6), C(1180, 530, 2.8)]], t1);
  const miaX = keys(t, [[S(2) - 0.2, 560], [S(2) + 0.8, 920]]);
  const inCar = t >= F(3, 0.5);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)">
        <Street t={t} light="green">
          <Lambo x={1000} y={1000} t={t} door={keys(t, [[S(3), 0], [S(3) + 0.4, 1]])} />
          <Person x={770} y={985} look={MASON} mood={at<Mood>(t, [[0, "smug"], [S(2), "happy"], [S(3), "smug"]])} t={t} p={pose(t < S(2) ? "point" : "wave", { turn: 0.5 })} lookX={0.7} {...say(t, "MASON")} seed={3} />
          {t >= S(2) - 0.2 && !inCar && <Person x={miaX} y={985} look={MIA} mood="love" t={t} p={pose("wave", { turn: 0.5 })} lookX={0.7} {...say(t, "MIA")} seed={4} />}
          <Person x={1170} y={985} look={ME} mood={at<Mood>(t, [[0, "deadpan"], [S(1), "smug"], [S(3), "angry"]])} t={t} p={pose(t >= S(1) && t < S(2) ? "phone" : "hips", { turn: -0.5 })} flip lookX={0.7} {...say(t, "YOU")} seed={1} />
        </Street>
      </VFrame>
      <Label t={t} at={F(0, 0.5)} until={S(1) - 0.1} y={1330} text="MASON (RICH KID?)" bg="#FFFFFF" />
      <PhoneCard t={t} at={F(1, 0.35)} until={S(2) - 0.1} title="My rentals" top={1000} h={470} glow="#FFC21A">
        <div style={{ fontWeight: 900, fontSize: 52, color: "#0B0E1A" }}>Lamborghini</div>
        <div style={{ fontWeight: 800, fontSize: 42, color: "#5A6178" }}>Renter: Mason</div>
        <div style={{ fontWeight: 900, fontSize: 64, color: "#1FAF5A" }}>$800 / day</div>
      </PhoneCard>
      <Label t={t} at={F(1, 0.2)} until={S(2) - 0.1} y={420} text="MY LAMBORGHINI" bg="#FFC21A" />
      <Label t={t} at={F(2, 0.2)} until={S(3) - 0.1} y={1330} text="MIA: MY CRUSH" bg="#FFB3D1" />
    </AbsoluteFill>
  );
};

// 4-6: your garage. His card fails; he begs to keep it till prom; double, by Friday.
const GarageScene: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(960, 600, 1.45), C(960, 590, 1.55)], [S(5) - 0.1, C(760, 540, 2.4), C(760, 530, 2.6)], [S(6) - 0.1, C(1190, 540, 2.4), C(1190, 530, 2.6)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.05)">
        <Garage t={t}>
          <Lambo x={980} y={1010} t={0} />
          <Person x={770} y={985} look={MASON} mood={at<Mood>(t, [[0, "shocked"], [S(5), "nervous"]])} t={t} p={pose(t < S(5) ? "phone" : "reach", { turn: 0.5 })} lookX={0.7} {...say(t, "MASON")} sweat seed={3} />
          <Person x={1170} y={985} look={ME} mood={at<Mood>(t, [[0, "deadpan"], [S(6), "smug"]])} t={t} p={pose(t < S(6) ? "hips" : "point", { turn: -0.5 })} flip lookX={0.7} {...say(t, "YOU")} seed={1} />
        </Garage>
      </VFrame>
      <Day text="DAY 3" />
      <PhoneCard t={t} at={F(4, 0.3)} until={S(5) - 0.1} title="Payment" top={1060} h={360} glow="#FF4D6D">
        <div style={{ fontWeight: 900, fontSize: 80, color: "#E2233F", textAlign: "center" }}>DECLINED</div>
        <div style={{ fontWeight: 800, fontSize: 42, color: "#5A6178", textAlign: "center" }}>Mason's card · $1,600</div>
      </PhoneCard>
      {t >= S(6) && <Label t={t} at={F(6, 0.4)} y={1330} text="$4,800 BY FRIDAY" bg="#FFC21A" />}
    </AbsoluteFill>
  );
};

// 7-10: the lockers. Mason asked Mia for her savings; you warn her; she shuts you down.
const Locker: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(960, 600, 1.45), C(960, 590, 1.55)], [S(8) - 0.1, C(860, 540, 2.3), C(860, 530, 2.5)], [S(9) - 0.1, C(1080, 540, 2.3), C(1080, 530, 2.5)], [S(10) - 0.1, C(960, 640, 1.85), C(960, 630, 1.95)]], t1);
  const leaving = t >= F(10, 0.4);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.05)">
        <Hallway t={t}>
          <Person x={leaving ? keys(t, [[F(10, 0.4), 860], [S(10) + 2.5, 600]]) : 860} y={985} look={MIA} mood={at<Mood>(t, [[0, "happy"], [S(8), "sad"], [S(10), "angry"]])} t={t} p={pose(t < S(9) ? "phone" : "hips", { turn: leaving ? -0.5 : 0.5 })} flip={leaving} lookX={0.7} {...say(t, "MIA")} tear={t >= S(8) && t < S(10)} seed={4} />
          <Person x={1080} y={985} look={ME} mood={at<Mood>(t, [[0, "worried"], [S(9), "determined"], [S(10), "sad"]])} t={t} p={pose(t >= S(9) && t < S(10) ? "reach" : "stand", { turn: -0.5 })} flip lookX={0.7} {...say(t, "YOU")} seed={1} />
        </Hallway>
      </VFrame>
      <PhoneCard t={t} at={F(7, 0.2) + 0.3} until={S(9) - 0.1} title="Mason 😍" top={1150} h={340} glow="#FFB3D1">
        <Bubble t={t} at={F(7, 0.2) + 0.4}>can u lend me $3,000? just till friday 😘</Bubble>
      </PhoneCard>
      {t >= S(8) && t < S(10) && <Label t={t} at={F(8, 0.3)} y={420} text="MIA'S SAVINGS: $3,000" bg="#FFB3D1" />}
    </AbsoluteFill>
  );
};

// 11-15: Friday at the garage. He pays you cash; her note is in the envelope.
const Friday: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(960, 600, 1.45), C(960, 590, 1.55)], [S(13) - 0.1, C(1200, 560, 2.5), C(1200, 550, 2.7)], [S(14) - 0.1, C(1200, 520, 3.1), C(1200, 510, 3.3)], [S(15) - 0.1, C(1180, 560, 2.0), C(1180, 550, 2.15)], [F(15, 0.5), C(1190, 560, 3.4), C(1190, 555, 3.6)]], t1);
  const handed = t >= F(11, 0.5);
  const masonX = t >= S(13) ? keys(t, [[S(13), 760], [S(13) + 2, 440]]) : 760;
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.05)">
        <Garage t={t}>
          <Lambo x={980} y={1010} t={0} />
          <Person x={masonX} y={985} look={MASON} mood={at<Mood>(t, [[0, "smug"], [S(12), "angry"]])} t={t} p={pose(handed ? (t < S(13) ? "point" : "stand") : "reach", { turn: t >= S(13) ? -0.5 : 0.5 })} flip={t >= S(13)} lookX={0.7} {...say(t, "MASON")} hold={!handed ? <Envelope /> : undefined} seed={3} />
          <Person x={1200} y={985} look={ME} mood={at<Mood>(t, [[0, "deadpan"], [S(13), "shocked"], [S(14), "sad"], [S(15), "determined"]])} t={t} p={pose(handed ? "hold" : "stand", { turn: -0.5 })} flip lookX={0.7} hold={handed ? <Envelope open={t >= S(13)} /> : undefined} seed={1} />
        </Garage>
      </VFrame>
      <Day text="FRIDAY" />
      <PlusMoney t={t} at={F(11, 0.55)} text="+$3,000 CASH" y={1180} />
      <Note t={t} at={F(13, 0.5)} />
      {t >= S(15) && <BigWord t={t} at={S(15) + 0.1} text="WHAT DO YOU DO?" c="#FFE14A" top={400} size={100} />}
      <Follow t={t} at={F(15, 0.55)} text="+ Follow for Part 2" top={580} />
    </AbsoluteFill>
  );
};

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, garage: GarageScene, locker: Locker, friday: Friday };
export const Short: React.FC = () => (
  <VShell titles={{ garage: "MY GARAGE", locker: "SCHOOL" }} timeline={TL} name="rent1" shots={shots} colors={{ YOU: "#8FB8FF", MASON: "#FFE14A", MIA: "#FFB3D1" }} bg="#1A1040"
    hud={(t) => {
      const v = keys(t, owedK());
      return <>
        <TopCounter t={t} label="MASON OWES ME" value={v} moving={Math.abs(keys(t + 0.05, owedK()) - v) > 1} c="#FFC21A" />
        <Part />
      </>;
    }} />
);
