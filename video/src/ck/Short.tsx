// GHOST account, new Part 1 (1080x1920): "My Crush's Mom Doesn't Know I Own This Restaurant".
// own1's whole engine in a new world (the parent insults you at 0.0 s, you secretly hold power over her, the stake
// hits her family, two escalations, a vote on the villain herself both ways). crane1 lesson: no still narrator
// set-up after the hook, every line plays over action. Restaurant set from g7. Cut inside the hook line.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/cake1/timeline.json";
import lips from "../../public/cake1/lips.json";
import { ease } from "../ll/kit";
import { Person, pose, walk, font, extra, Look } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { TopCounter, BigWord, HookCard, Follow, Label, Vote } from "../v2/shortkit";
import { Restaurant, Table, Chair } from "../g7/Short";
import { ME as ME0 } from "../ow/Short";

const TL = timeline as Timeline;
const { S, F, say } = lines(TL, lips);
export const DURATION = TL.duration;

const ME: Look = { ...ME0, outfit: "apron", top: "#F2F4F8", under: "#2A2D3A" };
const MIA: Look = { ...extra(9), hair: "#2A1A14", hairStyle: "long", top: "#F27BA8", outfit: "jacket", under: "#FFF1F6", lashes: true, skin: "#E8B48E", iris: "#5A3A22", pants: "#2B2F45", shoes: "#F2F4F8" };
const MOM: Look = { ...extra(12), hairStyle: "bob", hair: "#7A5A48", glasses: true, top: "#8E3FA0", outfit: "blouse", lashes: true, skin: "#F0C2A0", iris: "#5A3A22", pants: "#2B2F45", tall: 1.06 };
const BOB: Look = { ...extra(13), hairStyle: "slick", hair: "#3A3A3A", top: "#1B1E2B", outfit: "suit", under: "#F2F4F8", tall: 1.08, beard: "#3A3A3A" };
const CAKE = <g><rect x={-54} y={-50} width={108} height={70} rx={6} fill="#F7E3C8" stroke="#8A5A3A" strokeWidth={4} /><rect x={-54} y={-50} width={108} height={18} fill="#F27BA8" /><text x={0} y={6} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={18} fill="#8A5A3A">HALE'S</text></g>;
const TAB = <g transform="rotate(-6)"><rect x={-40} y={-56} width={80} height={104} rx={8} fill="#1B1E2B" /><rect x={-33} y={-48} width={66} height={86} rx={4} fill="#F7F3EA" />{[0, 1, 2].map((i) => <rect key={i} x={-24} y={-36 + i * 18} width={48} height={6} fill="#8A8FA3" />)}</g>;

const Me: React.FC<{ t: number; x?: number; mood?: any; p?: ReturnType<typeof pose>; hold?: React.ReactNode }> = ({ t, x = 1060, mood = "neutral", p = pose("stand", { turn: -0.3 }), hold = null }) => (
  <Person x={x} y={985} look={ME} mood={mood} t={t} p={p} flip {...say(t, "YOU")} seed={1} hold={hold} />
);
const Mia: React.FC<{ t: number; mood?: any; p?: ReturnType<typeof pose> }> = ({ t, mood = "nervous", p = pose("sit", { turn: 0.4 }) }) => (
  <Person x={860} y={1060} look={MIA} mood={mood} t={t} p={p} {...say(t, "MIA")} seed={3} shadow={false} />
);
const Mom: React.FC<{ t: number; x?: number; mood?: any; p?: ReturnType<typeof pose>; hold?: React.ReactNode; sweat?: boolean }> = ({ t, x = 1185, mood = "angry", p = pose("point", { turn: -0.4 }), hold = null, sweat }) => (
  <Person x={x} y={985} look={MOM} mood={mood} t={t} p={p} flip {...say(t, "MOM")} seed={5} hold={hold} sweat={sweat} />
);
// the scene everyone shares: Mia at the table, you behind it, the table drawn last
const Room: React.FC<{ t: number; children?: React.ReactNode; me?: React.ReactNode; mia?: React.ReactNode }> = ({ t, children, me, mia }) => (
  <Restaurant t={t}>
    <Chair x={860} y={1060} />
    {mia ?? <Mia t={t} />}
    {me ?? <Me t={t} />}
    <Table t={t} x={1010} y={1100} />
    {children}
  </Restaurant>
);
const Card: React.FC<{ t: number; at: number; top?: number; children: React.ReactNode }> = ({ t, at, top = 380, children }) => t < at ? null : (
  <div style={{ position: "absolute", left: 90, right: 90, top, padding: "20px 30px 24px", borderRadius: 34, background: "#FFFFFF", border: "10px solid #0B0E1A", fontFamily: font, fontWeight: 900, transform: `rotate(-2deg) scale(${Math.min(1, 0.6 + ease(t, at, at + 0.25) * 0.5)})` }}>{children}</div>
);

// 0: she points at you across her daughter's table; cut inside the line to you; 1: you, the owner's card
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const you = t >= F(0, 0.5), own = t >= S(1) - 0.1;
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={own ? cuts(t, [[S(1) - 0.1, C(1060, 560, 2.2), C(1060, 545, 2.4)]], t1) : you ? cuts(t, [[F(0, 0.5), C(1060, 570, 2.1), C(1060, 555, 2.3)]], t1) : cuts(t, [[0, C(1050, 640, 1.0), C(1050, 630, 1.05)]], t1)}>
        <Room t={t} me={<Me t={t} mood={own ? "smug" : you ? "sad" : "nervous"} p={pose(own ? "hips" : "stand", { turn: -0.3 })} />}>
          <Mom t={t} p={pose("hips", { turn: -0.4 })} />
        </Room>
      </VFrame>
      {t < F(0, 0.5) && <BigWord t={t} at={0.05} text="BUSBOY!" c="#FF6B6B" top={420} size={170} />}
      {!own && <HookCard t={t} l1="HER MOM CALLED ME THE BUSBOY" l2="I OWN THE RESTAURANT" c="#FFD27A" until={S(1) - 0.1} top={1130} />}
      {!own && <div style={{ position: "absolute", top: 1020, left: 50, zIndex: 3, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 1</div>}
      {own && (
        <Card t={t} at={S(1)}>
          <div style={{ fontSize: 34, color: "#6B7390", letterSpacing: 2 }}>LUMIÈRE · RESTAURANT</div>
          <div style={{ fontSize: 100, color: "#C9A24A", lineHeight: 1.05 }}>OWNER:</div>
          <div style={{ fontSize: 80, color: "#1FA463" }}>YOU, 17</div>
        </Card>
      )}
    </AbsoluteFill>
  );
};

// 2: you wipe the next table, the YouTube money; 3: her mom's cake box; 4: Mia begs; 5: "where is the owner?"
const Back: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(3) - 0.1) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(2) - 0.1, C(1060, 600, 1.8), C(1050, 590, 1.95)]], t1)}>
        <Room t={t} me={<Me t={t} mood="smug" />} />
      </VFrame>
      <Card t={t} at={F(2, 0.1)}>
        <div style={{ fontSize: 34, color: "#6B7390", letterSpacing: 2 }}>MY YOUTUBE MONEY</div>
        <div style={{ fontSize: 120, color: "#1FA463", lineHeight: 1.05 }}>$2,400,000</div>
      </Card>
      <Label t={t} at={F(2, 0.55)} y={1250} text="SATURDAYS: UNDERCOVER" bg="#FFD27A" />
    </AbsoluteFill>
  );
  if (t < S(4) - 0.1) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(3) - 0.1, C(1160, 560, 2.0), C(1160, 545, 2.15)]], t1)}>
        <Room t={t}><Mom t={t} mood="worried" p={pose("holdBoth", { turn: -0.4 })} hold={CAKE} /></Room>
      </VFrame>
      <Label t={t} at={S(3) + 0.2} y={1250} text="HER BAKERY · LAST CHANCE" bg="#FF6B6B" />
    </AbsoluteFill>
  );
  if (t < S(5) - 0.1) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(4) - 0.1, C(880, 600, 2.1), C(880, 585, 2.25)]], t1)}>
        <Room t={t} mia={<Mia t={t} mood="worried" />} />
      </VFrame>
      <Label t={t} at={S(4) + 0.2} y={1250} text="MIA · HER DAUGHTER" bg="#F7A8C8" />
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(5) - 0.1, C(1050, 640, 1.0), C(1050, 630, 1.05)]], t1)}>
        <Room t={t} me={<Me t={t} mood="sad" />}><Mom t={t} mood="smug" p={pose("hips", { turn: -0.4 })} /></Room>
      </VFrame>
      <BigWord t={t} at={F(5, 0.45)} text="WHERE'S THE OWNER?" c="#FFD27A" top={420} size={110} />
    </AbsoluteFill>
  );
};

// 6: the manager walks past her to you; 7: "Boss?"; 8: her face; 9: Mia's
const Boss: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(7) - 0.1) {
    const w = ease(t, S(6) + 0.2, t1 > S(7) ? S(7) - 0.2 : t1);
    return (
      <AbsoluteFill>
        <VFrame t={t} cam={cuts(t, [[S(6) - 0.1, C(1080, 640, 1.0), C(1070, 630, 1.05)]], t1)}>
          <Room t={t}>
            <Mom t={t} mood="happy" p={pose("wave", { turn: -0.4 })} />
            <Person x={1560 - 380 * w} y={985} look={BOB} mood="neutral" t={t} p={w < 1 ? pose(walk(t, 0.8), { turn: -0.4 }) : pose("hold", { turn: -0.4 })} flip seed={14} hold={TAB} />
          </Room>
        </VFrame>
        <Label t={t} at={S(6) + 0.2} y={1250} text="THE MANAGER" bg="#9FD3F0" />
      </AbsoluteFill>
    );
  }
  if (t < S(8) - 0.1) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(7) - 0.1, C(1120, 560, 2.0), C(1120, 545, 2.15)]], t1)}>
        <Room t={t} me={<Me t={t} mood="smug" p={pose("hips", { turn: -0.3 })} hold={null} />}>
          <Person x={1190} y={985} look={BOB} mood="happy" t={t} p={pose("reach", { turn: -0.4 })} flip {...say(t, "BOB")} seed={14} hold={TAB} />
        </Room>
      </VFrame>
      <Card t={t} at={F(7, 0.4)}>
        <div style={{ fontSize: 34, color: "#6B7390", letterSpacing: 2 }}>8:00 PM · BOSS'S TABLE</div>
        <div style={{ fontSize: 76, color: "#0B0E1A", lineHeight: 1.1 }}>CAKE PITCH:</div>
        <div style={{ fontSize: 70, color: "#D9434F" }}>MRS. HALE</div>
      </Card>
    </AbsoluteFill>
  );
  if (t < S(9) - 0.1) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(8) - 0.1, C(1210, 520, 2.3), C(1210, 505, 2.5)]], t1)}>
        <Room t={t}><Mom t={t} mood="shocked" p={pose("holdBoth", { turn: -0.4, head: 8 })} hold={CAKE} sweat /></Room>
      </VFrame>
      <BigWord t={t} at={S(8) + 0.15} text="BOSS?!" c="#FFE14A" top={420} size={200} />
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(9) - 0.1, C(870, 580, 2.2), C(870, 565, 2.4)]], t1)}>
        <Room t={t} mia={<Mia t={t} mood="shocked" />} />
      </VFrame>
    </AbsoluteFill>
  );
};

// 10: the vote over the three of them: you with the tablet, her holding the cake box
const End: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(1050, 640, 1.0), C(1050, 630, 1.05)]], t1)}>
      <Room t={t} mia={<Mia t={t} mood="nervous" />} me={<Me t={t} mood="deadpan" p={pose("hold", { turn: -0.3 })} hold={TAB} />}>
        <Mom t={t} mood="nervous" p={pose("holdBoth", { turn: -0.4 })} hold={CAKE} sweat />
      </Room>
    </VFrame>
    <Vote t={t} at={S(10) - 0.1} a={["BUY HER CAKES", "save the bakery"]} b={["MAKE HER CLEAR", "the table first"]} top={330} />
    <Follow t={t} at={F(10, 0.6)} text="+ Follow for Part 2" top={1430} />
  </AbsoluteFill>
);

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, back: Back, boss: Boss, end: End };
export const Short: React.FC = () => (
  <VShell titles={{ boss: "8 PM" }} timeline={TL} name="cake1" shots={shots} colors={{ MIA: "#F7A8C8", MOM: "#C88AE0", BOB: "#9FD3F0", YOU: "#7FE3DD" }} bg="#2A1612"
    hud={(t) => <TopCounter t={t} label="MY RESTAURANT" value={2400000} moving={false} c="#FFD27A" />} />
);
