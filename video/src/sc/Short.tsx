// GHOST account, new Part 1 (1080x1920): "My Crush's Dad Doesn't Know I Own His School". vault1 (own1's exact
// structure in a bank) brought reach back (27.8K in 24 h vs ~3K for house1/cake1) but likes stayed at 2.3%. Test: the
// same structure in the world the audience lives in (school, the principal humiliates you in front of the class).
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/school1/timeline.json";
import lips from "../../public/school1/lips.json";
import { ease } from "../ll/kit";
import { Person, pose, walk, extra, font, Look } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { TopCounter, BigWord, HookCard, Follow, Label, Vote } from "../v2/shortkit";
import { Classroom, Desk, Hallway } from "../tw/sets";
import { LawOffice } from "../me/sets";
import { ME, LAWYER, Board, Chair, Will } from "../ow/Short";

const TL = timeline as Timeline;
const { S, F, say } = lines(TL, lips);
export const DURATION = TL.duration;
const ZARA: Look = { ...extra(6), hair: "#1B1512", hairStyle: "pony", top: "#E05A7A", outfit: "jacket", under: "#FFFFFF", lashes: true, skin: "#E8B48E", iris: "#4A2E1E", pants: "#2B2F45", shoes: "#F2F4F8" };
const DAD: Look = { ...extra(8), skin: "#E8B48E", hair: "#6A6A6A", hairStyle: "slick", glasses: true, top: "#2A3A5A", outfit: "suit", under: "#F2F4F8", pants: "#2A2F40", tall: 1.08 };

// the staff list: name #1 lights up
const List: React.FC<{ t: number; at: number; hi: number }> = ({ t, at, hi }) => t < at ? null : (
  <div style={{ position: "absolute", top: 380, left: 110, right: 110, padding: "26px 36px", background: "#FBFAF5", border: "5px solid #0B0E1A", borderRadius: 10, fontFamily: font, transform: `rotate(2deg) scale(${Math.min(1, ease(t, at, at + 0.3))})`, zIndex: 2 }}>
    <div style={{ fontSize: 36, fontWeight: 900, color: "#6B7390", letterSpacing: 3 }}>STAFF CUTS · 30 JOBS</div>
    {["PRINCIPAL R. GRANT", "MR. OKAFOR · GYM", "MS. LEE · ART"].map((n, i) => <div key={n} style={{ display: "flex", gap: 20, fontSize: 46, fontWeight: 900, marginTop: 10, color: i === 0 && t >= hi ? "#C8343F" : "#0B0E1A", background: i === 0 && t >= hi ? "#FFE14A" : "transparent", borderRadius: 8, padding: "0 10px" }}><span>{i + 1}.</span><span>{n}</span></div>)}
  </div>
);

// 0-1: the classroom: he points you to the back; cut inside the line to you
const Class1: React.FC<ShotProps> = ({ t, t1 }) => {
  const you = t >= F(0, 0.55), own = t >= S(1) - 0.1;
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={own ? cuts(t, [[S(1) - 0.1, C(830, 540, 2.1), C(830, 525, 2.3)]], t1) : you ? cuts(t, [[F(0, 0.55), C(830, 550, 2.1), C(830, 535, 2.3)]], t1) : cuts(t, [[0, C(1000, 600, 1.5), C(1000, 590, 1.6)]], t1)}>
        <Classroom t={t}>
          <Person x={1150} y={985} look={DAD} mood="angry" t={t} p={pose(t < S(1) ? "point" : "hips", { turn: -0.4 })} flip {...say(t, "DAD")} seed={5} />
          <Person x={830} y={985} look={ME} mood={own ? "smug" : you ? "sad" : "nervous"} t={t} p={pose("stand", { turn: 0.4 })} seed={1} />
        </Classroom>
      </VFrame>
      {!own && <HookCard t={t} l1="HER DAD CALLED ME BROKE" l2="I OWN HIS SCHOOL" c="#FFE14A" until={S(1) - 0.1} top={1130} />}
      {!own && <div style={{ position: "absolute", top: 1020, left: 50, zIndex: 3, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 1</div>}
      {own && <BigWord t={t} at={S(1) + 0.3} text="I OWN HIS SCHOOL" c="#6BFFA6" top={430} size={120} />}
      {own && <Label t={t} at={F(1, 0.3)} y={1250} text="HER DAD · THE PRINCIPAL" bg="#FFE14A" />}
    </AbsoluteFill>
  );
};

// 2-3: the lawyer reads the will
const WillShot: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [
    [0, C(960, 600, 1.42), C(960, 590, 1.6)],
    [S(3) - 0.1, C(860, 520, 2.0), C(860, 510, 2.2)],
  ], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <LawOffice t={t}>
          <Person x={1110} y={985} look={LAWYER} mood="deadpan" t={t} p={pose("hold", { turn: -0.4 })} flip seed={12} />
          <Person x={840} y={985} look={ME} mood={t >= S(3) ? "smug" : t > S(2) + 1.5 ? "shocked" : "sad"} t={t} p={pose(t > S(2) + 1.5 && t < S(3) ? "cheer" : "stand", { turn: 0.4 })} seed={1} />
        </LawOffice>
      </VFrame>
      {t < S(3) && <Will t={t} at={S(2) + 1.3} />}
      {t < S(3) && <Label t={t} at={F(2, 0.55)} y={1250} text="$2 BILLION · 1 SCHOOL" bg="#6BFFA6" />}
      {t >= S(3) && <BigWord t={t} at={S(3) + 0.3} text="AGE 16" c="#FFE14A" top={430} size={150} />}
      {t >= S(3) && <Label t={t} at={F(3, 0.5)} y={1250} text="NOBODY KNOWS · NOT EVEN HER" bg="#FF8A8A" />}
    </AbsoluteFill>
  );
};

// 4-5: Zara at her desk, her dad over her
const Class2: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[S(4) - 0.1, C(980, 600, 1.5), C(980, 590, 1.6)], [S(5) - 0.1, C(1080, 530, 2.0), C(1080, 515, 2.15)]], t1)}>
      <Classroom t={t}>
        <Person x={1170} y={985} look={DAD} mood={t >= S(5) ? "smug" : "angry"} t={t} p={pose("hips", { turn: -0.4 })} flip {...say(t, "DAD")} seed={5} />
        <Person x={820} y={985} look={ME} mood="sad" t={t} p={pose("stand", { turn: 0.4 })} seed={1} />
        <Person x={990} y={1094} look={ZARA} mood={t >= S(5) ? "sad" : "worried"} t={t} p={pose("sit", { turn: 0.3 })} {...say(t, "ZARA")} seed={3} shadow={false} />
        <Desk x={990} y={990} />
      </Classroom>
    </VFrame>
    {t < S(5) && <Label t={t} at={S(4) + 0.3} y={1250} text="ZARA · HIS DAUGHTER" bg="#F7A8C8" />}
    {t >= S(5) && <BigWord t={t} at={F(5, 0.4)} text="FRIEND." c="#FF6B6B" top={430} size={150} />}
  </AbsoluteFill>
);

// 6-7: the owner's office; you read the staff list
const ListShot: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[S(6) - 0.1, C(960, 600, 1.42), C(960, 590, 1.55)], [S(7) - 0.1, C(900, 540, 2.0), C(900, 530, 2.3)]], t1)}>
      <Board t={t} screen="">
        <Person x={900} y={985} look={ME} mood={t >= S(7) ? "shocked" : "smug"} t={t} p={pose(t >= S(7) ? "facepalm" : "hips", { turn: 0.2 })} seed={1} />
      </Board>
    </VFrame>
    {t < S(7) && <Label t={t} at={S(6) + 0.6} y={1250} text="THE OWNER · IN A HOODIE" bg="#9FD3F0" />}
    <List t={t} at={S(6) + 0.4} hi={S(7) + 0.2} />
    {t >= S(7) && <BigWord t={t} at={S(7) + 0.5} text="HER DAD" c="#FF6B6B" top={1180} size={160} />}
  </AbsoluteFill>
);

// 8: Zara at the lockers, crying, telling you
const Hall: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(930, 560, 1.8), C(930, 545, 2.0)]], t1)}>
      <Hallway t={t}>
        <Person x={1030} y={985} look={ZARA} mood="cry" t={t} p={pose("holdBoth", { turn: -0.4, head: -6 })} flip {...say(t, "ZARA")} seed={3} tear />
        <Person x={830} y={985} look={ME} mood="worried" t={t} p={pose("stand", { turn: 0.4 })} seed={1} />
      </Hallway>
    </VFrame>
    <BigWord t={t} at={F(8, 0.6)} text="THE HOUSE" c="#FF6B6B" top={430} size={140} />
  </AbsoluteFill>
);

// 9-10: the door opens: her dad walks in to beg; you sit with your back to him in the big chair
const Beg: React.FC<ShotProps> = ({ t, t1 }) => {
  const k = ease(t, S(9) + 0.6, S(9) + 2.2), dx = 1500 - 420 * k;
  const cam = cuts(t, [
    [0, C(1000, 600, 1.6), C(1000, 590, 1.7)],
    [S(10) - 0.1, C(1080, 500, 2.2), C(1080, 490, 2.45)],
  ], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Board t={t} screen="">
          <Person x={850} y={985} look={ME} mood="worried" t={t} p={pose("sit")} seed={1} />
          <Chair x={850} />
          <Person x={dx} y={985} look={DAD} mood={t >= S(10) ? "cry" : "worried"} t={t} p={k < 1 ? pose(walk(t, 0.8), { turn: -0.4 }) : pose("holdBoth", { turn: -0.4, head: -6 })} flip {...say(t, "DAD")} seed={5} tear={t >= S(10)} />
        </Board>
      </VFrame>
      {t < S(10) && <Label t={t} at={S(9) + 1.6} y={1250} text="HE DOESN'T KNOW IT'S YOU" bg="#FF8A8A" />}
      {t >= S(10) && <BigWord t={t} at={F(10, 0.5)} text="BEGGING" c="#FFE14A" top={430} size={150} />}
    </AbsoluteFill>
  );
};

// 11: the question over the chair and her dad
const End: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(960, 480, 1.6), C(960, 480, 1.7)]], t1)}>
      <Board t={t} screen="">
        <Person x={850} y={985} look={ME} mood="smug" t={t} p={pose("sit")} seed={1} />
        <Chair x={850} />
        <Person x={1080} y={985} look={DAD} mood="cry" t={t} p={pose("holdBoth", { turn: -0.4, head: -6 })} flip seed={5} tear />
      </Board>
    </VFrame>
    <Vote t={t} at={S(11) - 0.1} a={["FIRE HIM", "he called me broke"]} b={["SAVE HIS JOB", "for her"]} top={330} />
    <Follow t={t} at={F(11, 0.6)} text="+ Follow for Part 2" top={1430} />
  </AbsoluteFill>
);

const worth = (t: number) => 2000000000 * ease(t, 0.3, 1.9);
const shots: Record<string, React.FC<ShotProps>> = { class: Class1, will: WillShot, class2: Class2, list: ListShot, hall: Hall, door: Beg, end: End };
export const Short: React.FC = () => (
  <VShell titles={{ will: "LAST MONTH", list: "FRIDAY", door: "THEN..." }} timeline={TL} name="school1" shots={shots} colors={{ ZARA: "#F7A8C8", DAD: "#9FD3F0", YOU: "#7FE3DD" }} bg="#1E2236"
    hud={(t) => <TopCounter t={t} label="WHAT I SECRETLY OWN" value={Math.round(worth(t))} moving={t > 0.3 && t < 1.9} c="#6BFFA6" />} />
);
