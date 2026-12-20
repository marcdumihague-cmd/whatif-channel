// GHOST account, new Part 1 premise (1080x1920): "The Rich Kid Doesn't Know I Own This Hotel (Part 1)".
// own1's engine: an insult from a rich villain in frame 1, the viewer learns the hidden power at once, the crush is
// there, the power moment is set up (the manager calls YOU sir) and the top comment picks the revenge.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/hotel1/timeline.json";
import lips from "../../public/hotel1/lips.json";
import { ease } from "../ll/kit";
import { Person, pose, walk, font, Layer, Grad, Bloom, Dust, extra, HOST, YOU, AVA, Look } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { TopCounter, BigWord, HookCard, Follow, Label } from "../v2/shortkit";
import { T, Bedroom } from "../tw/sets";

const TL = timeline as Timeline;
const { S, F, say } = lines(TL, lips);
export const DURATION = TL.duration;

const ME: Look = { ...YOU, outfit: "suit", top: "#15161F", under: "#F7F3EA", pants: "#15161F" };
const ME_HOME: Look = YOU;
const CHAD: Look = { ...HOST, skin: "#F2C9A8", hair: "#E8C46A", hairStyle: "slick", top: "#F7F3EA", under: "#20264A", outfit: "suit", pants: "#F7F3EA", tall: 1.06 };
const MIA: Look = { ...AVA, hair: "#2A1D17", top: "#D8607A", outfit: "blouse", under: "#F6E7FF", freckles: false, iris: "#5A3A24" };
const MANAGER: Look = { ...HOST, skin: "#C98B62", hair: "#2A1D17", top: "#3A2A5A", under: "#E8C46A", tall: 1.08 };

const Tray: React.FC<{ full?: boolean }> = ({ full = true }) => (
  <g><ellipse cx={0} cy={0} rx={56} ry={12} fill="#C9CDD8" stroke="#8A8FA3" strokeWidth={3} />{full && [-26, 0, 26].map((x) => <g key={x}><path d={`M ${x - 9} -44 L ${x + 9} -44 L ${x + 4} -16 L ${x - 4} -16 Z`} fill="#F7E7B0" opacity={0.9} /><rect x={x - 2} y={-16} width={4} height={14} fill="#E8ECF4" /></g>)}</g>
);
const Glass: React.FC<{ tip?: number }> = ({ tip = 0 }) => (
  <g transform={`rotate(${-120 * tip})`}><path d="M -11 -50 L 11 -50 L 6 -14 L -6 -14 Z" fill="#C8343F" opacity={0.9} /><rect x={-2} y={-14} width={4} height={16} fill="#E8ECF4" /></g>
);

// the hotel ballroom on prom night: gold-and-navy walls, chandeliers, the hotel's name, a PROM banner; round tables
// with seated students in the main layer (kept between x 640 and 1280: the vertical frame is ~480 px of world wide)
const Ballroom: React.FC<{ t: number; children?: React.ReactNode; prom?: boolean; guests?: "laugh" | "shocked" | "neutral" }> = ({ t, children, prom = true, guests }) => (
  <>
    <Layer d={0.55} blur={1.6}>
      <Grad id="hbW" x={-200} y={0} w={2320} h={1000} from="#14183A" to="#2A2F60" />
      {Array.from({ length: 12 }, (_, i) => <g key={i}><rect x={-200 + i * 200} y={120} width={12} height={700} fill="#E8C46A" opacity={0.35} /></g>)}
      {[620, 1300].map((x) => <g key={x}><line x1={x} y1={0} x2={x} y2={90} stroke="#C9A24A" strokeWidth={6} />{Array.from({ length: 7 }, (_, k) => <circle key={k} cx={x - 90 + k * 30} cy={120 - Math.abs(k - 3) * 8} r={9} fill="#FFF4D0" opacity={0.7 + 0.3 * Math.sin(t * 3 + k)} />)}<Bloom x={x} y={120} r={260} color="#FFE6A0" o={0.55} /></g>)}
    </Layer>
    <Layer>
      <g transform="translate(960 230)"><rect x={-230} y={-50} width={460} height={100} rx={14} fill="#0E1030" stroke="#E8C46A" strokeWidth={6} /><T x={0} y={16} s={46} w={900} c="#E8C46A" ls={5}>THE GRAND</T></g>
      {prom && <g transform="translate(960 340)"><path d="M -260 -30 L 260 -30 L 240 30 L -240 30 Z" fill="#D8607A" /><T x={0} y={14} s={38} w={900} c="#FFFFFF" ls={6}>PROM NIGHT</T></g>}
      <Grad id="hbF" x={-200} y={790} w={2320} h={310} from="#5A2A3A" to="#2A1420" />
      {Array.from({ length: 10 }, (_, i) => <line key={i} x1={-200 + i * 260} y1={790} x2={-300 + i * 300} y2={1100} stroke="#3A1A26" strokeWidth={4} />)}
      {guests && [[690, 0], [1230, 1]].map(([x, k]) => <g key={x}>
        {[-60, 60].map((dx, i) => <Person key={dx} x={x + dx} y={900} s={0.62} look={{ ...extra(k * 2 + i + 4), outfit: i ? "suit" : "blouse" }} mood={guests === "laugh" ? "laugh" : guests} t={t + i * 0.2} p={pose(guests === "laugh" && i ? "cheer" : "sit", { turn: dx < 0 ? 0.3 : -0.3 })} flip={dx > 0} shadow={false} seed={70 + k * 2 + i} cut={860} />)}
        <ellipse cx={x} cy={860} rx={130} ry={24} fill="#F7F3EA" /><rect x={x - 124} y={860} width={248} height={70} fill="#EDE6D6" /><circle cx={x} cy={845} r={10} fill="#FFE6A0" /><Bloom x={x} y={845} r={60} color="#FFD98A" o={0.5} />
      </g>)}
      {children}
    </Layer>
    <Layer d={1.25} blur={4}><Dust t={t} n={10} o={0.3} color="#FFE6A0" /></Layer>
  </>
);
// the table you're serving: Chad and Mia's (front, centre)
const Table: React.FC<{ x?: number }> = ({ x = 960 }) => (
  <g><ellipse cx={x} cy={930} rx={150} ry={28} fill="#F7F3EA" stroke="#C9B48A" strokeWidth={3} /><rect x={x - 144} y={930} width={288} height={70} fill="#EDE6D6" /><circle cx={x} cy={912} r={11} fill="#FFE6A0" /><Bloom x={x} y={912} r={70} color="#FFD98A" o={0.5} /></g>
);
// the whole room, seen from your side (reverse shot): rows of students at tables, laughing or shocked
const Room: React.FC<{ t: number; mood: "laugh" | "shocked" | "neutral" }> = ({ t, mood }) => (
  <>
    <Layer d={0.55} blur={2}><Grad id="hrW" x={-200} y={0} w={2320} h={1000} from="#14183A" to="#2A2F60" />{[700, 1220].map((x) => <Bloom key={x} x={x} y={110} r={240} color="#FFE6A0" o={0.5} />)}</Layer>
    <Layer>
      <Grad id="hrF" x={-200} y={760} w={2320} h={340} from="#5A2A3A" to="#2A1420" />
      {[[760, 0.62, [740, 860, 980, 1100, 1200]], [880, 0.78, [720, 860, 1060, 1200]], [1000, 0.95, [760, 1160]]].map(([y, s, xs], r) => (
        <g key={r}>{(xs as number[]).map((x, i) => <Person key={x} x={x} y={y as number} s={s as number} look={{ ...extra(i * 3 + r * 5 + 1), outfit: (i + r) % 2 ? "suit" : "blouse" }} mood={mood === "laugh" ? (i % 3 === 2 ? "happy" : "laugh") : mood} t={t + i * 0.17} p={pose(mood === "laugh" ? (i % 2 ? "point" : "cheer") : mood === "shocked" ? "holdBoth" : "stand", { turn: 0 })} seed={80 + i + r * 7} shadow={false} />)}
          <rect x={600} y={(y as number) - 40} width={720} height={60} rx={20} fill="#F7F3EA" opacity={0.92} /></g>
      ))}
    </Layer>
  </>
);

let HOOK: [string, string] = ["HE CALLED ME BROKE", "I OWN THIS HOTEL"];
// 0-1: Chad snaps at you across his table, Mia beside him; then the push-in on your face: "You already did."
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [
    [0, C(990, 600, 1.3), C(990, 590, 1.4)],
    [S(1) - 0.1, C(840, 560, 2.3), C(840, 545, 2.5)],
  ], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Ballroom t={t} guests="neutral">
          <Person x={1040} y={985} s={0.92} look={CHAD} mood="smug" t={t} p={pose("point", { turn: -0.4, lean: -4 })} flip {...say(t, "CHAD")} seed={11} />
          <Person x={1160} y={985} s={0.88} look={MIA} mood="worried" t={t} p={pose("holdBoth", { turn: -0.4 })} flip seed={12} />
          <Table x={1100} />
          <Person x={840} y={985} s={0.92} look={ME} mood={t >= S(1) ? "smug" : "deadpan"} t={t} p={pose("hold", { turn: 0.4, aR: 60, eR: 70 })} seed={1} hold={<Tray />} />
        </Ballroom>
      </VFrame>
      <HookCard t={t} l1={HOOK[0]} l2={HOOK[1]} c="#6BFFA6" until={S(1) - 0.1} top={1130} />
      <div style={{ position: "absolute", top: 1020, left: 50, zIndex: 3, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)", display: t > S(1) - 0.1 ? "none" : "block" }}>PART 1</div>
      {t >= S(1) && <BigWord t={t} at={F(1, 0.55)} text="YOU ALREADY DID" c="#6BFFA6" top={1290} size={110} />}
    </AbsoluteFill>
  );
};

// 2-3: the secret: your bedroom, the laptop, SOLD; then the ballroom before the party, you in the waiter's jacket, OWNER card
const Secret: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(3)) {
    const sold = t >= F(2, 0.45);
    return (
      <AbsoluteFill>
        <VFrame t={t} cam={cuts(t, [[S(2), C(900, 600, 1.6), C(900, 585, 1.75)]], t1)}>
          <Bedroom t={t} clock="2:14" day="LAST YEAR" night>
            <rect x={760} y={760} width={320} height={26} rx={6} fill="#8A6A4C" /><rect x={780} y={786} width={20} height={200} fill="#6A4A34" /><rect x={1040} y={786} width={20} height={200} fill="#6A4A34" />
            <g transform="translate(920 760)"><rect x={-90} y={-120} width={180} height={116} rx={8} fill="#1B1E2B" /><rect x={-80} y={-110} width={160} height={96} rx={4} fill={sold ? "#2FA35A" : "#2A3A6A"} />{sold && <T x={0} y={-50} s={36} w={900} c="#FFFFFF" ls={2}>SOLD</T>}<rect x={-110} y={-6} width={220} height={10} rx={4} fill="#3A3F52" /></g>
            <Person x={1060} y={985} s={0.92} look={ME_HOME} mood={sold ? "laugh" : "determined"} t={t} p={pose(sold ? "cheer" : "write", { turn: -0.4 })} flip seed={1} />
          </Bedroom>
        </VFrame>
        <Label t={t} at={S(2) + 0.2} y={1250} text="17 · SOLD AN APP" bg="#6BFFA6" />
        {sold && <BigWord t={t} at={F(2, 0.47)} text="$80,000,000" c="#6BFFA6" top={420} size={130} />}
      </AbsoluteFill>
    );
  }
  const k = ease(t, S(3), S(3) + 2.2);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(3), C(960, 420, 1.6), C(960, 520, 1.5)]], t1)}>
        <Ballroom t={t} prom={false}>
          <Person x={700 + 260 * k} y={985} s={0.92} look={ME} mood="smug" t={t} p={k < 1 ? pose(walk(t), "hold", { turn: 0.4, aR: 60, eR: 70 }) : pose("hold", { turn: 0.2, aR: 60, eR: 70 })} seed={1} hold={<Tray full={false} />} />
        </Ballroom>
      </VFrame>
      <Label t={t} at={S(3) + 0.3} y={1250} text="YOUR HOTEL · BOUGHT LAST MONTH" bg="#E8C46A" />
      {t >= F(3, 0.55) && <BigWord t={t} at={F(3, 0.55)} text="UNDERCOVER" c="#FFFFFF" top={1330} size={130} />}
    </AbsoluteFill>
  );
};

// 4-7: prom: the students stream in; Mia on Chad's arm; his jab; her "stop"
const Prom: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [
    [S(4), C(960, 560, 1.3), C(960, 545, 1.4)],
    [S(5) - 0.1, C(1060, 560, 1.7), C(980, 545, 1.85)],
    [S(6) - 0.1, C(1000, 560, 2.1), C(1000, 545, 2.3)],
    [S(7) - 0.1, C(1150, 560, 2.3), C(1150, 545, 2.5)],
  ], t1);
  const inK = ease(t, S(5), S(5) + 2), crowdK = (i: number) => ((t - S(4)) * 0.18 + i * 0.22) % 1;
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Ballroom t={t} guests={t < S(5) ? undefined : "neutral"}>
          {t < S(5) && [0, 1, 2, 3].map((i) => <Person key={i} x={1300 - 700 * crowdK(i)} y={985 - (i % 2) * 40} s={0.8 - (i % 2) * 0.1} look={{ ...extra(i + 9), outfit: i % 2 ? "suit" : "blouse" }} mood={i % 2 ? "happy" : "laugh"} t={t} p={pose(walk(t + i), { turn: -0.4 })} flip seed={90 + i} shadow={false} />)}
          {t >= S(5) && <>
            <Person x={t < S(6) ? 1300 - 240 * inK : 1060} y={985} s={0.92} look={CHAD} mood="smug" t={t} p={t < S(6) && inK < 1 ? pose(walk(t), { turn: -0.4 }) : t >= S(6) && t < S(7) ? pose("point", { turn: -0.4 }) : pose("hips", { turn: -0.4 })} flip {...say(t, "CHAD")} seed={11} />
            <Person x={t < S(6) ? 1420 - 240 * inK : 1180} y={985} s={0.88} look={MIA} mood={t >= S(7) ? "angry" : "worried"} t={t} p={t < S(6) && inK < 1 ? pose(walk(t + 0.3), { turn: -0.4 }) : pose(t >= S(7) ? "point" : "holdBoth", { turn: t >= S(7) ? 0.4 : -0.4 })} flip={t < S(7)} {...say(t, "MIA")} seed={12} />
          </>}
          <Person x={780} y={985} s={0.92} look={ME} mood={t >= S(5) ? "love" : "neutral"} t={t} p={pose("hold", { turn: 0.4, aR: 60, eR: 70 })} seed={1} hold={<Tray />} />
        </Ballroom>
      </VFrame>
      {t < S(5) && <Label t={t} at={S(4) + 0.4} y={1250} text="YOUR WHOLE SCHOOL" bg="#D8607A" />}
      {t >= S(5) && t < S(6) && <Label t={t} at={S(5) + 0.4} y={1250} text="MIA · THE GIRL YOU LIKE" bg="#FFE14A" />}
      {t >= F(5, 0.55) && t < S(6) && <Label t={t} at={F(5, 0.55)} y={1340} text="CHAD · RICH KID" bg="#F7F3EA" />}
      {t >= S(6) && t < S(7) && <BigWord t={t} at={F(6, 0.6)} text="SERVES DRINKS" c="#FFE14A" top={420} size={120} />}
    </AbsoluteFill>
  );
};

// 8-9: he tips his drink down your jacket on purpose; the room laughs; Mia doesn't
const Spill: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t >= S(9) && t < F(9, 0.55)) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(9), C(960, 600, 1.4), C(960, 590, 1.5)]], t1)}><Room t={t} mood="laugh" /></VFrame>
      <Label t={t} at={S(9) + 0.2} y={1250} text="THE WHOLE ROOM LAUGHS" bg="#FFE14A" />
    </AbsoluteFill>
  );
  const tip = ease(t, S(8) + 0.2, S(8) + 0.8), wet = ease(t, S(8) + 0.6, S(8) + 1.4);
  const cam = cuts(t, [
    [S(8), C(900, 560, 2.0), C(900, 545, 2.2)],
    [F(9, 0.55), C(1180, 560, 2.5), C(1180, 545, 2.7)],
  ], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Ballroom t={t} guests="laugh">
          <Person x={1010} y={985} s={0.92} look={CHAD} mood="laugh" t={t} p={pose("reach", { turn: -0.4, aR: 70, eR: 10 })} flip {...say(t, "CHAD")} seed={11} hold={<Glass tip={tip} />} />
          <Person x={1180} y={985} s={0.88} look={MIA} mood={t >= S(9) ? "sad" : "shocked"} t={t} p={pose("holdBoth", { turn: -0.4 })} flip seed={12} tear={t >= S(9)} />
          <Person x={800} y={985} s={0.92} look={ME} mood="deadpan" t={t} p={pose("stand", { turn: 0.4 })} seed={1} />
          {/* the drink: an arc of red from his glass onto your white shirt, a big stain that grows, drips falling */}
          {tip > 0.3 && wet < 1 && <path d="M 930 690 Q 870 620 815 720" stroke="#C8343F" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.9} strokeDasharray={`${180 * Math.min(1, (tip - 0.3) * 2)} 400`} />}
          {wet > 0 && <g fill="#C8343F" opacity={0.92}>
            {[[805, 720, 34], [785, 760, 28], [825, 765, 30], [800, 805, 26], [770, 720, 18], [835, 720, 20]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r * Math.min(1, wet * 1.6)} />)}
            {[0, 1, 2].map((i) => { const d = ((t - S(8) - 0.6) * 1.4 + i * 0.33) % 1; return <ellipse key={i} cx={780 + i * 22} cy={830 + 150 * d} rx={6} ry={10} opacity={1 - d} />; })}
          </g>}
        </Ballroom>
      </VFrame>
      {t < S(9) && <Label t={t} at={S(8) + 0.7} y={1250} text="ON PURPOSE" bg="#FF6B6B" />}
      {t < S(9) && <BigWord t={t} at={F(8, 0.5)} text="BROKE BOY" c="#FF6B6B" top={420} size={150} />}
      {t >= F(9, 0.55) && <BigWord t={t} at={F(9, 0.6)} text="MIA DOESN'T" c="#FFE14A" top={420} size={120} />}
    </AbsoluteFill>
  );
};

// 10-13: "Manager!"; he walks over, sees your face, freezes, bows to YOU; Chad's face
const Manager: React.FC<ShotProps> = ({ t, t1 }) => {
  const walkIn = ease(t, S(11), S(11) + 1.8), bow = t >= S(12);
  const cam = cuts(t, [
    [S(10), C(1060, 560, 2.1), C(1060, 545, 2.3)],
    [S(11) - 0.1, C(920, 560, 1.35), C(900, 550, 1.45)],
    [F(11, 0.7), C(660, 520, 2.6), C(660, 505, 2.8)],
    [S(12) - 0.1, C(760, 560, 1.7), C(760, 545, 1.85)],
    [S(13) - 0.1, C(1050, 520, 2.6), C(1050, 505, 2.8)],
  ], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Ballroom t={t} guests={t >= S(12) ? "shocked" : "neutral"}>
          <Person x={1050} y={985} s={0.92} look={CHAD} mood={t >= S(12) ? "shocked" : "angry"} t={t} p={pose(t < S(11) ? "point" : t >= S(13) ? "shrug" : "hips", { turn: -0.4 })} flip {...say(t, "CHAD")} seed={11} />
          <Person x={1180} y={985} s={0.88} look={MIA} mood={t >= S(12) ? "shocked" : "sad"} t={t} p={pose("holdBoth", { turn: -0.4 })} flip seed={12} />
          <Person x={850} y={985} s={0.92} look={ME} mood={t >= S(12) ? "smug" : "deadpan"} t={t} p={pose(t >= S(12) ? "hips" : "stand", { turn: 0.4 })} seed={1} />
          {t >= S(11) - 0.1 && <Person x={420 + 240 * walkIn} y={985} s={0.95} look={MANAGER} mood={t >= F(11, 0.7) ? "shocked" : "neutral"} t={t} p={walkIn < 1 ? pose(walk(t), { turn: 0.4 }) : bow ? pose("stand", { turn: 0.4, lean: 22, head: 14 }) : pose("holdBoth", { turn: 0.4 })} {...say(t, "MANAGER")} seed={13} sweat={t >= F(11, 0.7)} />}
        </Ballroom>
      </VFrame>
      {t < S(11) && <BigWord t={t} at={F(10, 0.5)} text="FIRE HIM" c="#FF6B6B" top={420} size={160} />}
      {t >= S(11) && t < F(11, 0.7) && <Label t={t} at={S(11) + 0.3} y={1250} text="THE MANAGER · YOUR EMPLOYEE" bg="#E8C46A" />}
      {t >= S(12) && t < S(13) && <BigWord t={t} at={F(12, 0.15)} text="SIR?" c="#6BFFA6" top={420} size={200} />}
      {t >= S(13) && <BigWord t={t} at={F(13, 0.55)} text="HIM?!" c="#FFE14A" top={1290} size={180} />}
    </AbsoluteFill>
  );
};

// 14: the stake: the manager's tablet, Chad's dad's booking
const Stake: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[S(14), C(800, 560, 2.0), C(800, 545, 2.2)]], t1)}>
      <Ballroom t={t} guests="shocked">
        <Person x={1050} y={985} s={0.92} look={CHAD} mood="nervous" t={t} p={pose("stand", { turn: -0.4 })} flip seed={11} />
        <Person x={850} y={985} s={0.92} look={ME} mood="determined" t={t} p={pose("think", { turn: 0.4 })} seed={1} />
        <Person x={660} y={985} s={0.95} look={MANAGER} mood="nervous" t={t} p={pose("holdUp", { turn: 0.4 })} seed={13}
          hold={<g transform="rotate(6)"><rect x={-50} y={-70} width={100} height={130} rx={10} fill="#1B1E2B" /><rect x={-42} y={-62} width={84} height={114} rx={6} fill="#F7F3EA" /><rect x={-34} y={-50} width={68} height={10} fill="#3A2A5A" /><rect x={-34} y={-30} width={50} height={6} fill="#8A8FA3" /><rect x={-34} y={20} width={68} height={16} fill="#2FA35A" /></g>} />
      </Ballroom>
    </VFrame>
    <Label t={t} at={S(14) + 0.3} y={1250} text="CHAD'S DAD'S BOOKING" bg="#F7F3EA" />
    <BigWord t={t} at={F(14, 0.6)} text="$2,000,000" c="#6BFFA6" top={420} size={140} />
  </AbsoluteFill>
);

// 15: the choice rides the last story shot: you and Chad face to face, the manager waiting
const End: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(950, 560, 1.4), C(950, 545, 1.5)]], t1)}>
      <Ballroom t={t} guests="shocked">
        <Person x={720} y={950} s={0.84} look={MANAGER} mood="nervous" t={t} p={pose("stand", { turn: 0.4, lean: 10 })} seed={13} />
        <Person x={1060} y={985} s={0.92} look={CHAD} mood="nervous" t={t} p={pose("stand", { turn: -0.4 })} flip seed={11} sweat />
        <Person x={1180} y={985} s={0.88} look={MIA} mood="love" t={t} p={pose("stand", { turn: -0.4 })} flip seed={12} />
        <Person x={860} y={985} s={0.92} look={ME} mood="smug" t={t} p={pose("hips", { turn: 0.4 })} seed={1} />
      </Ballroom>
    </VFrame>
    <div style={{ position: "absolute", left: 60, right: 60, top: 330, display: "flex", gap: 24, fontFamily: font, fontWeight: 900, transform: `scale(${Math.min(1, ease(t, S(15), S(15) + 0.3))})` }}>
      {(["THROW HIM OUT", "HE SERVES YOU"] as const).map((l, i) => <div key={l} style={{ flex: 1, padding: "18px 10px", borderRadius: 30, background: "rgba(11,14,26,0.92)", border: `6px solid ${i ? "#FFE14A" : "#FF6B6B"}`, textAlign: "center", fontSize: 50, color: "#FFFFFF", lineHeight: 1.05 }}>{l}</div>)}
    </div>
    {t >= F(15, 0.55) && <Label t={t} at={F(15, 0.55)} y={560} text="TOP COMMENT DECIDES" bg="#FFE14A" />}
    <Follow t={t} at={F(15, 0.75)} text="+ Follow for Part 2" top={1430} />
  </AbsoluteFill>
);

const worth = (t: number) => 80000000 * ease(t, 0.2, 1.6);
const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, secret: Secret, prom: Prom, spill: Spill, manager: Manager, stake: Stake, end: End };
const Main: React.FC = () => (
  <VShell titles={{ secret: "THE SECRET", prom: "PROM NIGHT" }} timeline={TL} name="hotel1" shots={shots} colors={{ CHAD: "#FFE14A", MIA: "#FF9FB0", MANAGER: "#E8C46A", YOU: "#7FE3DD" }} bg="#1E2236"
    hud={(t) => <TopCounter t={t} label="WHAT I SECRETLY OWN" value={Math.round(worth(t))} moving={t > 0.2 && t < 1.6} c="#6BFFA6" />} />
);
export const Short: React.FC = () => { HOOK = ["HE CALLED ME BROKE", "I OWN THIS HOTEL"]; return <Main />; };
