// GHOST account, new Part 1 (1080x1920): "My Crush's Dad Doesn't Know I Own His Bank". Test (2026-12-25): own1's
// EXACT structure, shot for shot (house1/cake1 kept the engine but dropped the beats that own1 had: the list with his
// name #1, the crush telling you the stake without knowing, the villain BEGGING the unknown owner). New world: a bank
// and her family's house. Reuses own1's sets (Porch, Board, Chair, Will) from ow/Short.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/vault1/timeline.json";
import lips from "../../public/vault1/lips.json";
import { ease } from "../ll/kit";
import { Person, pose, walk, extra, font, Look } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { TopCounter, BigWord, HookCard, Follow, Label, Vote } from "../v2/shortkit";
import { Bedroom } from "../tw/sets";
import { LawOffice } from "../me/sets";
import { ME, LAWYER, ASSIST, Porch, Board, Chair, Will, Flowers } from "../ow/Short";

const TL = timeline as Timeline;
const { S, F, say } = lines(TL, lips);
export const DURATION = TL.duration;
const NOVA: Look = { ...extra(6), hair: "#3A2418", hairStyle: "curly", top: "#2FA39B", outfit: "jacket", under: "#FFFFFF", lashes: true, skin: "#8A5A3C", iris: "#4A2E1E", pants: "#2B2F45", shoes: "#F2F4F8" };
const DAD: Look = { ...extra(8), skin: "#8A5A3C", hair: "#2A2420", hairStyle: "buzz", beard: "#2A2420", top: "#3A5A8C", outfit: "jacket", under: "#E8E2D0", pants: "#3A3F52", iris: "#4A2E1E", tall: 1.06 };

// the seizure list: a paper card in screen space, home #1 lights up
const List: React.FC<{ t: number; at: number; hi: number }> = ({ t, at, hi }) => t < at ? null : (
  <div style={{ position: "absolute", top: 380, left: 110, right: 110, padding: "26px 36px", background: "#FBFAF5", border: "5px solid #0B0E1A", borderRadius: 10, fontFamily: font, transform: `rotate(2deg) scale(${Math.min(1, ease(t, at, at + 0.3))})`, zIndex: 2 }}>
    <div style={{ fontSize: 36, fontWeight: 900, color: "#6B7390", letterSpacing: 3 }}>HOUSE SEIZURES · 200 HOMES</div>
    {["12 ELM ST · BROOKS", "4 PINE RD · KHAN", "88 OAK AVE · REYES"].map((n, i) => <div key={n} style={{ display: "flex", gap: 20, fontSize: 46, fontWeight: 900, marginTop: 10, color: i === 0 && t >= hi ? "#C8343F" : "#0B0E1A", background: i === 0 && t >= hi ? "#FFE14A" : "transparent", borderRadius: 8, padding: "0 10px" }}><span>{i + 1}.</span><span>{n}</span></div>)}
  </div>
);

// 0-1: the porch: Dad in the doorway, you with flowers
const Door1: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [
    [0, C(1060, 520, 2.1), C(1060, 510, 2.25)],
    [S(1) - 0.1, C(860, 540, 2.0), C(860, 530, 2.2)],
  ], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Porch t={t}>
          <Person x={1060} y={985} look={DAD} mood="smug" t={t} p={pose(t < S(1) ? "point" : "hips", { turn: -0.4 })} flip {...say(t, "DAD")} seed={5} />
          <Person x={790} y={985} look={ME} mood={t >= S(1) ? "smug" : "nervous"} t={t} p={pose("stand", { turn: 0.4, aR: 14, eR: 30 })} hold={<Flowers />} {...say(t, "YOU")} seed={1} />
        </Porch>
      </VFrame>
      <HookCard t={t} l1="HER DAD CALLED ME BROKE" l2="I OWN HIS BANK" c="#FFE14A" until={S(1) - 0.1} top={390} />
      {<div style={{ position: "absolute", top: 300, left: 50, zIndex: 3, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)", display: t > S(1) - 0.1 ? "none" : "block" }}>PART 1</div>}
      {t >= S(1) && <BigWord t={t} at={S(1) + 0.3} text="MY BANK. HIS HOUSE." c="#6BFFA6" top={430} size={120} />}
      {t >= S(1) && <Label t={t} at={F(1, 0.5)} y={1250} text="HER DAD · OWES MY BANK" bg="#FFE14A" />}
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
      {t < S(3) && <Label t={t} at={F(2, 0.55)} y={1250} text="HALE BANK · $3 BILLION" bg="#6BFFA6" />}
      {t >= S(3) && <BigWord t={t} at={S(3) + 0.3} text="AGE 17" c="#FFE14A" top={430} size={150} />}
      {t >= S(3) && <Label t={t} at={F(3, 0.5)} y={1250} text="NOBODY KNOWS · NOT EVEN HER" bg="#FF8A8A" />}
    </AbsoluteFill>
  );
};

// 4-5: Ella in the door beside her dad
const Door2: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [
    [0, C(950, 600, 1.42), C(950, 600, 1.5)],
    [S(5) - 0.1, C(980, 520, 1.9), C(980, 510, 2.05)],
  ], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Porch t={t}>
          <Person x={1130} y={985} look={NOVA} mood={t >= S(5) ? "sad" : "happy"} t={t} p={pose(t < S(5) ? "wave" : "stand", { turn: -0.4 })} flip {...say(t, "NOVA")} seed={3} />
          <Person x={960} y={985} look={DAD} mood="deadpan" t={t} p={pose("hips", { turn: -0.4 })} flip {...say(t, "DAD")} seed={5} />
          <Person x={770} y={985} look={ME} mood={t >= S(5) ? "smug" : "love"} t={t} p={pose("stand", { turn: 0.4, aR: 14, eR: 30 })} hold={<Flowers />} seed={1} />
        </Porch>
      </VFrame>
      {t >= S(4) && t < S(5) && <Label t={t} at={S(4) + 0.5} y={1250} text="NOVA · HIS DAUGHTER" bg="#7FE3DD" />}
      {t >= S(5) && <BigWord t={t} at={F(5, 0.4)} text="FRIEND." c="#FF6B6B" top={430} size={150} />}
    </AbsoluteFill>
  );
};

// 6-8: Monday, the boardroom; the assistant hands you the layoff list
const BoardShot: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [
    [0, C(960, 600, 1.42), C(960, 590, 1.55)],
    [S(7) - 0.1, C(1060, 520, 2.0), C(1060, 510, 2.15)],
    [S(8) - 0.1, C(860, 540, 2.0), C(860, 530, 2.3)],
  ], t1);
  const k = ease(t, 0.1, 1.4);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Board t={t} screen="">
          <Person x={1080} y={985} look={ASSIST} mood="deadpan" t={t} p={pose(t >= S(7) ? "reach" : "hold", { turn: -0.4 })} flip {...say(t, "ASSIST")} seed={8} />
          <Person x={620 + 220 * k} y={985} look={ME} mood={t >= S(8) ? "shocked" : "smug"} t={t} p={k < 1 ? pose(walk(t), { turn: 0.4 }) : pose(t >= S(8) ? "facepalm" : "hips", { turn: 0.4 })} seed={1} />
        </Board>
      </VFrame>
      {t < S(7) && <Label t={t} at={S(6) + 1.2} y={1250} text="THE BANK OWNER · IN A HOODIE" bg="#9FD3F0" />}
      {t >= S(7) && t < S(8) && <BigWord t={t} at={F(7, 0.5)} text="200 HOMES" c="#FF6B6B" top={1180} size={130} />}
      {t >= S(7) && <List t={t} at={S(7) + 0.3} hi={S(8) + 0.3} />}
      {t >= S(8) && <BigWord t={t} at={S(8) + 0.6} text="HER HOUSE" c="#FF6B6B" top={1180} size={160} />}
    </AbsoluteFill>
  );
};

// 9: Ella on the phone in her room, crying
const Call: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(960, 540, 1.9), C(960, 520, 2.15)]], t1)}>
      <Bedroom t={t} clock="11:48" day="SUN" night>
        <Person x={960} y={985} look={NOVA} mood="cry" t={t} p={pose("phone", { turn: 0.2 })} {...say(t, "NOVA")} seed={3} tear />
      </Bedroom>
    </VFrame>
    <Label t={t} at={S(9) + 0.3} y={1250} text="NOVA · CALLING YOU" bg="#F2B33D" />
    <BigWord t={t} at={F(9, 0.6)} text="THE HOUSE" c="#FF6B6B" top={430} size={140} />
  </AbsoluteFill>
);

// 10-11: the door opens: her dad walks in to beg; you sit with your back to him in the big chair
const Beg: React.FC<ShotProps> = ({ t, t1 }) => {
  const k = ease(t, S(10) + 0.6, S(10) + 2.2), dx = 1500 - 420 * k;
  const cam = cuts(t, [
    [0, C(1000, 600, 1.6), C(1000, 590, 1.7)],
    [S(11) - 0.1, C(1080, 500, 2.2), C(1080, 490, 2.45)],
  ], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Board t={t} screen="">
          <Person x={850} y={985} look={ME} mood="worried" t={t} p={pose("sit")} seed={1} />
          <Chair x={850} />
          <Person x={dx} y={985} look={DAD} mood={t >= S(11) ? "cry" : "worried"} t={t} p={k < 1 ? pose(walk(t, 0.8), { turn: -0.4 }) : pose("holdBoth", { turn: -0.4, head: -6 })} flip {...say(t, "DAD")} seed={5} tear={t >= S(11)} />
        </Board>
      </VFrame>
      {t < S(11) && <Label t={t} at={S(10) + 1.6} y={1250} text="HE DOESN'T KNOW IT'S YOU" bg="#FF8A8A" />}
      {t >= S(11) && <BigWord t={t} at={F(11, 0.5)} text="BEGGING" c="#FFE14A" top={430} size={150} />}
    </AbsoluteFill>
  );
};

// 12: the question over the chair and her dad
const End: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(960, 480, 1.6), C(960, 480, 1.7)]], t1)}>
      <Board t={t} screen="">
        <Person x={850} y={985} look={ME} mood="smug" t={t} p={pose("sit")} seed={1} />
        <Chair x={850} />
        <Person x={1080} y={985} look={DAD} mood="cry" t={t} p={pose("holdBoth", { turn: -0.4, head: -6 })} flip seed={5} tear />
      </Board>
    </VFrame>
    <Vote t={t} at={S(12) - 0.1} a={["TAKE HIS HOUSE", "he called me broke"]} b={["SAVE IT", "for her"]} top={330} />
    <Follow t={t} at={F(12, 0.6)} text="+ Follow for Part 2" top={1430} />
  </AbsoluteFill>
);

const worth = (t: number) => 3000000000 * ease(t, 0.3, 1.9);
const shots: Record<string, React.FC<ShotProps>> = { porch: Door1, will: WillShot, porch2: Door2, bank: BoardShot, call: Call, door: Beg, end: End };
export const Short: React.FC = () => (
  <VShell titles={{ will: "LAST MONTH", bank: "MONDAY", door: "THEN..." }} timeline={TL} name="vault1" shots={shots} colors={{ NOVA: "#5FD38A", DAD: "#9FD3F0", ASSIST: "#C9CFE0", YOU: "#7FE3DD" }} bg="#1E2236"
    hud={(t) => <TopCounter t={t} label="WHAT I SECRETLY OWN" value={Math.round(worth(t))} moving={t > 0.3 && t < 1.9} c="#6BFFA6" />} />
);
