// GHOST account, new Part 1 premise (1080x1920): "The Salesman Laughed At My Mom (Part 1)".
// own1's engine with the payoff inside Part 1 (user 2026-12-18: the revenge IS the video): the insult to your mom in
// frame 1, the secret (16, made the #1 game), the crush works there and is kind, he humiliates you both, you pay
// $300,000 in one tap and give HER the commission, his face; then the open loop: your mom asks where the money came from.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/car1/timeline.json";
import lips from "../../public/car1/lips.json";
import { ease } from "../ll/kit";
import { Person, pose, walk, font, Layer, Grad, extra, HOST, YOU, MOM as MOM0, AVA, Look } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { TopCounter, BigWord, HookCard, Follow, Label } from "../v2/shortkit";
import { T, Bedroom, Street, Car } from "../tw/sets";
import { Showroom } from "../dt/sets";
import { SportsCar } from "../fx/sets";

const TL = timeline as Timeline;
const { S, F, say } = lines(TL, lips);
export const DURATION = TL.duration;

const ME: Look = YOU;
const MOM: Look = { ...MOM0, outfit: "apron", top: "#3F7FB8", under: "#F2F4F8" };
const SALES: Look = { ...HOST, skin: "#F0BE9C", hair: "#3A2A24", hairStyle: "slick", top: "#5A6478", under: "#C8343F", tall: 1.1, glasses: true };
const ZARA: Look = { ...AVA, hair: "#1D1614", hairStyle: "pony", top: "#F2F4F8", outfit: "blouse", under: "#20264A", freckles: false, iris: "#5A3A24", skin: "#C98B62" };

// the white supercar, scaled to fit the ~480 px vertical frame; wheels still (it's parked)
const WhiteCar: React.FC<{ x?: number; sold?: boolean }> = ({ x = 1010, sold }) => (
  <g>
    <g transform={`translate(${x} 900) scale(0.6)`}><SportsCar x={0} y={0} damage={0} t={0} c="#F2F4F8" /></g>
    <g transform={`translate(${x + 120} 760)`}><rect x={-70} y={-36} width={140} height={58} rx={8} fill={sold ? "#2FA35A" : "#FFFFFF"} stroke="#0B0E1A" strokeWidth={4} /><T x={0} y={4} s={28} w={900} c={sold ? "#FFFFFF" : "#D9434F"}>{sold ? "SOLD" : "$300,000"}</T></g>
  </g>
);
const Water: React.FC = () => (
  <g>{[-16, 16].map((x) => <g key={x}><rect x={x - 11} y={-40} width={22} height={36} rx={4} fill="#BFE4F7" opacity={0.85} stroke="#8AA8C0" strokeWidth={2} /></g>)}</g>
);
const PhoneIn: React.FC<{ paid: number }> = ({ paid }) => (
  <g transform="rotate(-8)"><rect x={-26} y={-50} width={52} height={92} rx={8} fill="#1B1E2B" /><rect x={-21} y={-44} width={42} height={76} rx={4} fill={paid > 0 ? "#2FA35A" : "#3B7BE0"} /><circle cx={0} cy={-6} r={9} fill="#FFFFFF" /></g>
);
// a few customers at the sides of the showroom; they laugh at you, then gasp
const Customers: React.FC<{ t: number; mood: "laugh" | "shocked" | "neutral" }> = ({ t, mood }) => (
  <>{[[700, 0], [1290, 1]].map(([x, i]) => <Person key={x} x={x} y={940} s={0.72} look={{ ...extra(i * 5 + 2), outfit: "suit" }} mood={mood} t={t + i * 0.3} p={pose(mood === "laugh" ? (i ? "point" : "cheer") : mood === "shocked" ? "holdBoth" : "stand", { turn: i ? -0.4 : 0.4 })} flip={!!i} seed={50 + i} shadow={false} />)}</>
);

let HOOK: [string, string] = ["HE LAUGHED AT MY MOM", "I PAID $300K CASH"];
// 0-1: he points your mom to the door in front of the white car; then your face
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [
    [0, C(960, 600, 1.3), C(960, 590, 1.4)],
    [S(1) - 0.1, C(820, 560, 2.3), C(820, 545, 2.5)],
  ], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Showroom t={t} car={<WhiteCar />}>
          <Person x={720} y={985} s={0.9} look={MOM} mood="sad" t={t} p={pose("holdBoth", { turn: 0.4, head: -8 })} seed={21} />
          <Person x={820} y={985} s={0.88} look={ME} mood={t >= S(1) ? "angry" : "shocked"} t={t} p={pose("stand", { turn: 0.4 })} seed={1} />
          <Person x={1090} y={985} s={0.95} look={SALES} mood="smug" t={t} p={pose("pointL", { turn: -0.4, aR: 40, eR: -60 })} flip {...say(t, "SALES")} seed={22} />
        </Showroom>
      </VFrame>
      <HookCard t={t} l1={HOOK[0]} l2={HOOK[1]} c="#6BFFA6" until={S(1) - 0.1} top={1130} />
      <div style={{ position: "absolute", top: 1020, left: 50, zIndex: 3, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)", display: t > S(1) - 0.1 ? "none" : "block" }}>PART 1</div>
      {t >= S(1) && <BigWord t={t} at={F(1, 0.6)} text="BIG MISTAKE" c="#FF6B6B" top={1290} size={140} />}
    </AbsoluteFill>
  );
};

// 2-3: the secret (your room, the game at #1), then this morning: mom's car dead and smoking at the curb
const Secret: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(3)) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(2), C(920, 600, 1.6), C(920, 585, 1.75)]], t1)}>
        <Bedroom t={t} clock="3:02" day="AT NIGHT" night>
          <rect x={760} y={760} width={320} height={26} rx={6} fill="#8A6A4C" /><rect x={780} y={786} width={20} height={200} fill="#6A4A34" /><rect x={1040} y={786} width={20} height={200} fill="#6A4A34" />
          <g transform="translate(920 760)"><rect x={-110} y={-160} width={220} height={150} rx={8} fill="#1B1E2B" /><rect x={-100} y={-150} width={200} height={130} rx={4} fill="#5B3FA8" /><T x={0} y={-104} s={30} w={900} c="#FFE14A" ls={2}>#1</T><T x={0} y={-66} s={20} w={900} c="#FFFFFF" ls={1}>MOST DOWNLOADED</T><T x={0} y={-38} s={20} w={900} c="#FFFFFF" ls={1}>GAME OF THE YEAR</T><rect x={-14} y={-10} width={28} height={12} fill="#3A3F52" /></g>
          <Person x={1070} y={985} s={0.92} look={ME} mood={t > F(2, 0.5) ? "smug" : "determined"} t={t} p={pose(t > F(2, 0.5) ? "hips" : "write", { turn: -0.4 })} flip seed={1} />
        </Bedroom>
      </VFrame>
      <Label t={t} at={S(2) + 0.2} y={1250} text="16 · MADE THE #1 GAME" bg="#6BFFA6" />
      {t >= F(2, 0.62) && <BigWord t={t} at={F(2, 0.64)} text="NOBODY KNOWS" c="#FFFFFF" top={420} size={130} />}
    </AbsoluteFill>
  );
  const smoke = (i: number) => ((t * 0.5 + i * 0.25) % 1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(3), C(960, 600, 1.45), C(960, 585, 1.6)]], t1)}>
        <Street t={t} light="red">
          <Car x={1000} y={985} t={0} />
          {[0, 1, 2, 3].map((i) => <circle key={i} cx={1180 + smoke(i) * 60} cy={820 - smoke(i) * 300} r={30 + smoke(i) * 50} fill="#4A4E5E" opacity={0.6 * (1 - smoke(i))} />)}
          <Person x={760} y={985} s={0.9} look={MOM} mood="worried" t={t} p={pose("facepalm", { turn: 0.4 })} seed={21} />
          <Person x={870} y={985} s={0.88} look={ME} mood="determined" t={t} p={pose("stand", { turn: 0.4 })} seed={1} />
        </Street>
      </VFrame>
      <Label t={t} at={S(3) + 0.3} y={1250} text="THIS MORNING · MOM'S CAR DIED" bg="#FF6B6B" />
    </AbsoluteFill>
  );
};

// 4-7: the showroom: Mom wants to leave; Zara walks over with water; he waves her off
const Show: React.FC<ShotProps> = ({ t, t1 }) => {
  const zin = ease(t, S(5), S(5) + 2);
  const cam = cuts(t, [
    [S(4), C(780, 560, 2.1), C(780, 545, 2.3)],
    [S(5) - 0.1, C(960, 600, 1.35), C(960, 590, 1.45)],
    [S(6) - 0.1, C(1000, 560, 2.2), C(1000, 545, 2.4)],
    [S(7) - 0.1, C(1110, 540, 2.3), C(1110, 525, 2.5)],
  ], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Showroom t={t} car={<WhiteCar />}>
          <Customers t={t} mood={t >= S(7) ? "laugh" : "neutral"} />
          <Person x={720} y={985} s={0.9} look={MOM} mood={t < S(5) ? "sad" : "worried"} t={t} p={t < S(5) ? pose("reach", { turn: 0.4 }) : pose("holdBoth", { turn: 0.4 })} {...say(t, "MOM")} seed={21} />
          <Person x={820} y={985} s={0.88} look={ME} mood={t >= S(5) ? "love" : "determined"} t={t} p={pose("stand", { turn: t >= S(5) ? 0.4 : -0.4 })} flip={t < S(5)} seed={1} />
          {t >= S(5) - 0.1 && <Person x={1300 - 300 * zin} y={985} s={0.86} look={ZARA} mood={t >= S(7) ? "sad" : "happy"} t={t} p={zin < 1 ? pose(walk(t), "hold", { turn: -0.4 }) : pose("hold", { turn: -0.4, aR: 60, eR: 60 })} flip {...say(t, "ZARA")} seed={23} hold={<Water />} />}
          <Person x={1120} y={985} s={0.95} look={SALES} mood={t >= S(7) ? "smug" : "deadpan"} t={t} p={pose(t >= S(7) ? "point" : "hips", { turn: -0.4 })} flip {...say(t, "SALES")} seed={22} />
        </Showroom>
      </VFrame>
      {t < S(5) && <BigWord t={t} at={F(4, 0.55)} text="NOT FOR US" c="#FFFFFF" top={420} size={130} />}
      {t >= S(5) && t < S(6) && <Label t={t} at={S(5) + 0.6} y={1250} text="ZARA · FROM YOUR CLASS" bg="#FFE14A" />}
      {t >= S(7) && <BigWord t={t} at={F(7, 0.6)} text="CAN'T AFFORD A TIRE" c="#FF6B6B" top={420} size={100} />}
    </AbsoluteFill>
  );
};

// 8-11: "The white one." His laugh; the room laughs; your phone; "Put the sale in your name."
const Deal: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [
    [S(8), C(900, 560, 1.7), C(940, 545, 1.85)],
    [S(9) - 0.1, C(1110, 540, 2.3), C(1110, 525, 2.5)],
    [S(10) - 0.1, C(960, 600, 1.35), C(960, 590, 1.45)],
    [F(10, 0.55), C(840, 600, 2.6), C(840, 590, 2.8)],
    [S(11) - 0.1, C(920, 560, 1.9), C(920, 545, 2.05)],
  ], t1);
  const phone = t >= F(10, 0.5);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Showroom t={t} car={<WhiteCar />}>
          <Customers t={t} mood={t < S(11) ? "laugh" : "shocked"} />
          <Person x={720} y={985} s={0.9} look={MOM} mood={t >= S(10) && t < S(11) ? "sad" : "worried"} t={t} p={pose("holdBoth", { turn: 0.4 })} seed={21} />
          <Person x={830} y={985} s={0.88} look={ME} mood={t >= S(10) ? "determined" : "smug"} t={t} p={t < S(9) ? pose("point", { turn: 0.4 }) : phone ? pose("phone", { turn: 0.4 }) : pose("stand", { turn: 0.4 })} {...say(t, "YOU")} seed={1} hold={phone ? <PhoneIn paid={0} /> : undefined} />
          <Person x={1000} y={985} s={0.86} look={ZARA} mood={t >= S(11) ? "shocked" : "sad"} t={t} p={pose("hold", { turn: -0.4, aR: 60, eR: 60 })} flip seed={23} hold={<Water />} />
          <Person x={1130} y={985} s={0.95} look={SALES} mood={t >= S(9) && t < S(11) ? "laugh" : "smug"} t={t} p={pose(t >= S(9) && t < S(11) ? "cheer" : "hips", { turn: -0.4 })} flip {...say(t, "SALES")} seed={22} />
        </Showroom>
      </VFrame>
      {t >= S(9) && t < S(10) && <BigWord t={t} at={F(9, 0.35)} text="LUNCH MONEY?" c="#FFE14A" top={420} size={130} />}
      {t >= S(10) && t < F(10, 0.55) && <Label t={t} at={S(10) + 0.2} y={1250} text="THE WHOLE SHOWROOM LAUGHS" bg="#FFE14A" />}
      {t >= F(10, 0.55) && t < S(11) && <Label t={t} at={F(10, 0.6)} y={1250} text="PAY $300,000 · CONFIRM?" bg="#3B7BE0" />}
      {t >= S(11) && <BigWord t={t} at={F(11, 0.5)} text="YOUR NAME" c="#6BFFA6" top={420} size={150} />}
    </AbsoluteFill>
  );
};

// 12-14: PAID; Zara's commission; his face; then Mom turns to you
const Pay: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [
    [S(12), C(960, 600, 1.35), C(960, 590, 1.45)],
    [F(12, 0.55), C(1000, 540, 2.3), C(1000, 525, 2.5)],
    [S(13) - 0.1, C(1130, 520, 2.6), C(1130, 505, 2.8)],
    [S(14) - 0.1, C(770, 560, 2.2), C(770, 545, 2.4)],
  ], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} tint={t < S(12) + 0.4 ? "#6BFFA6" : undefined} tintO={0.15 * (1 - ease(t, S(12), S(12) + 0.4))}>
        <Showroom t={t} car={<WhiteCar sold />}>
          <Customers t={t} mood="shocked" />
          <Person x={720} y={985} s={0.9} look={MOM} mood={t >= S(14) ? "shocked" : "worried"} t={t} p={pose(t >= S(14) ? "holdBoth" : "stand", { turn: 0.4 })} {...say(t, "MOM")} seed={21} />
          <Person x={830} y={985} s={0.88} look={ME} mood={t >= S(14) ? "nervous" : "smug"} t={t} p={pose(t >= S(14) ? "shrug" : "hips", { turn: t >= S(14) ? -0.4 : 0.4 })} flip={t >= S(14)} seed={1} />
          <Person x={1000} y={985} s={0.86} look={ZARA} mood="laugh" t={t} p={pose(t < S(14) ? "cheer" : "holdBoth", { turn: -0.4 })} flip seed={23} tear />
          <Person x={1130} y={985} s={0.95} look={SALES} mood={t >= S(13) ? "angry" : "shocked"} t={t} p={pose(t >= S(13) ? "reach" : "slump", { turn: -0.4 })} flip {...say(t, "SALES")} seed={22} sweat />
        </Showroom>
      </VFrame>
      {t < F(12, 0.55) && <BigWord t={t} at={S(12) + 0.1} text="PAID" c="#6BFFA6" top={420} size={220} />}
      {t >= F(12, 0.55) && t < S(13) && <Label t={t} at={F(12, 0.55)} y={1250} text="ZARA'S COMMISSION · $30,000" bg="#6BFFA6" />}
      {t >= S(13) && t < S(14) && <BigWord t={t} at={F(13, 0.5)} text="MY CUSTOMER!" c="#FF6B6B" top={1290} size={130} />}
      {t >= S(14) && <BigWord t={t} at={F(14, 0.62)} text="$300,000?" c="#FFE14A" top={420} size={140} />}
    </AbsoluteFill>
  );
};

// 15: the choice rides the last story shot: Mom staring at you, him sweating by the sold sign
const End: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(930, 600, 1.35), C(930, 590, 1.45)]], t1)}>
      <Showroom t={t} car={<WhiteCar sold />}>
        <Person x={1130} y={960} s={0.86} look={SALES} mood="nervous" t={t} p={pose("slump", { turn: -0.4 })} flip seed={22} sweat />
        <Person x={720} y={985} s={0.9} look={MOM} mood="worried" t={t} p={pose("hips", { turn: 0.4 })} seed={21} />
        <Person x={830} y={985} s={0.88} look={ME} mood="nervous" t={t} p={pose("shrug", { turn: -0.4 })} flip seed={1} />
        <Person x={1000} y={985} s={0.86} look={ZARA} mood="love" t={t} p={pose("holdBoth", { turn: -0.4 })} flip seed={23} />
      </Showroom>
    </VFrame>
    <div style={{ position: "absolute", left: 60, right: 60, top: 330, display: "flex", gap: 24, fontFamily: font, fontWeight: 900, transform: `scale(${Math.min(1, ease(t, S(15), S(15) + 0.3))})` }}>
      {(["TELL MOM THE TRUTH", "HE WASHES HER CAR"] as const).map((l, i) => <div key={l} style={{ flex: 1, padding: "18px 10px", borderRadius: 30, background: "rgba(11,14,26,0.92)", border: `6px solid ${i ? "#FFE14A" : "#6BFFA6"}`, textAlign: "center", fontSize: 48, color: "#FFFFFF", lineHeight: 1.05 }}>{l}</div>)}
    </div>
    {t >= F(15, 0.6) && <Label t={t} at={F(15, 0.6)} y={560} text="TOP COMMENT DECIDES" bg="#FFE14A" />}
    <Follow t={t} at={F(15, 0.75)} text="+ Follow for Part 2" top={1430} />
  </AbsoluteFill>
);

const worth = (t: number) => 40000000 * ease(t, 0.2, 1.6);
const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, secret: Secret, show: Show, deal: Deal, pay: Pay, end: End };
const Main: React.FC = () => (
  <VShell titles={{ secret: "THE SECRET", show: "LUXE MOTORS" }} timeline={TL} name="car1" shots={shots} colors={{ SALES: "#FF9F6B", ZARA: "#FF9FB0", MOM: "#9FD3F0", YOU: "#7FE3DD" }} bg="#1E2236"
    hud={(t) => <TopCounter t={t} label="WHAT I SECRETLY OWN" value={Math.round(worth(t))} moving={t > 0.2 && t < 1.6} c="#6BFFA6" />} />
);
export const Short: React.FC = () => { HOOK = ["HE LAUGHED AT MY MOM", "I PAID $300K CASH"]; return <Main />; };
