// GHOST Part 5 (1080x1920): vote B won (sue Jace first; 186 to 27). Back on the premise: the viewer knows you're GHOST,
// the new school and the court don't. Beat map: Jace "you can't even afford a lawyer" (0) -> you're GHOST, he has no
// idea (1) -> recap: $1M lawsuit (2) -> Zoe's dad takes the case free (3) -> court, whole school watching, the kid says
// the face reveal was fake, the judge: "prove it" (4-6) -> GHOST's channel on the big screen, 5M subs, $2M (7-9) ->
// Jace: "did GHOST ever pay taxes?", the IRS man in the back row, Mom (10-13) -> A/B vote, both lead on.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/ghost5/timeline.json";
import lips from "../../public/ghost5/lips.json";
import timelineYT from "../../public/ghost5yt/timeline.json";
import lipsYT from "../../public/ghost5yt/lips.json";
import { ease } from "../ll/kit";
import { Person, pose, MOM, HOST, OWNER, extra, font, Look, Layer, Grad, Bloom, Dust } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell, LongCtx } from "../v2/vertical";
import { PlusMoney, TopCounter, BigWord, HookCard, Follow, Label, Vote } from "../v2/shortkit";
import { Hallway } from "../tw/sets";
import { LawOffice } from "../me/sets";
import { ME, ZOE, JACE } from "../gh/Short";

const DAD: Look = { ...HOST, skin: "#F2C4A4", hair: "#B8A06A", glasses: true, iris: "#4F86C6" };
const JUDGE: Look = { ...OWNER, top: "#15161F", outfit: "suit", under: "#F2F4F8", glasses: true };
export const IRS: Look = { ...HOST, skin: "#C98B62", hair: "#2A1D17", hairStyle: "buzz", top: "#4A505E", under: "#DDE2EA", glasses: true };
const LAWYER: Look = { ...HOST, skin: "#E9B694", hair: "#2A2D3C", top: "#2A2D3C", under: "#C8343F" };
const KID: Look = { ...extra(14), top: "#1B1E2B" };

// GHOST's channel page on the courtroom screen (shown = 0..1 reveal)
const Screen: React.FC<{ shown: number; t: number; subs?: number }> = ({ shown, t, subs = 5000000 }) => (
  <g>
    <rect x={150} y={250} width={480} height={320} rx={12} fill="#0B0E1A" stroke="#2A2E3D" strokeWidth={10} />
    {shown > 0 && <g opacity={Math.min(1, shown * 2)}>
      <rect x={165} y={265} width={450} height={70} fill="#D9434F" />
      <text x={390} y={314} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={44} fill="#FFFFFF">GHOST</text>
      <circle cx={240} cy={420} r={58} fill="#F0BE9C" stroke="#FFFFFF" strokeWidth={6} />
      <path d="M 192 400 Q 240 340 288 400 Q 270 372 240 376 Q 210 372 192 400 Z" fill="#3A2A24" />
      <circle cx={222} cy={420} r={7} fill="#4E7A4A" /><circle cx={258} cy={420} r={7} fill="#4E7A4A" />
      <path d="M 222 448 Q 240 460 258 448" stroke="#8A4A3A" strokeWidth={5} fill="none" />
      <text x={320} y={400} fontFamily={font} fontWeight={900} fontSize={34} fill="#FFFFFF">{subs.toLocaleString("en-US")}</text>
      <text x={320} y={432} fontFamily={font} fontWeight={700} fontSize={22} fill="#9AA3BC">subscribers</text>
      <text x={320} y={490} fontFamily={font} fontWeight={900} fontSize={40} fill="#6BFFA6">${Math.round(2031550 * shown).toLocaleString("en-US")}</text>
      <text x={320} y={520} fontFamily={font} fontWeight={700} fontSize={22} fill="#9AA3BC">lifetime earnings</text>
    </g>}
    <Bloom x={390} y={410} r={300} color="#7FB8FF" o={0.25 + 0.1 * Math.sin(t * 2)} />
  </g>
);

// the courtroom, front view: wood walls, the seal, the judge's bench, the screen; children = people (judge first)
export const Court: React.FC<{ t: number; shown: number; children?: React.ReactNode; bench?: React.ReactNode; plate?: number }> = ({ t, shown, children, bench, plate = 700 }) => (
  <>
    <Layer d={0.4} blur={1.4}>
      <Grad id="courtW" x={-200} y={0} w={2320} h={900} from="#7A5434" to="#4E3420" />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-180 + i * 190} y={60} width={160} height={600} rx={6} fill="#6A4A2E" opacity={0.6} />)}
      <circle cx={960} cy={230} r={100} fill="#C9A24A" stroke="#8A6A2A" strokeWidth={10} />
      <circle cx={960} cy={230} r={70} fill="none" stroke="#8A6A2A" strokeWidth={5} />
      <text x={960} y={244} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={34} fill="#5A4420">COURT</text>
      {[700, 1220].map((x) => <g key={x}><line x1={x} y1={140} x2={x} y2={620} stroke="#C9A24A" strokeWidth={8} /><rect x={x} y={150} width={110} height={70} fill={x < 960 ? "#3B5BA9" : "#C8343F"} /></g>)}
    </Layer>
    <Layer>
      <Grad id="courtF" x={-200} y={820} w={2320} h={300} from="#8A6A4C" to="#5E4630" />
      <Screen shown={shown} t={t} />
      {bench}
      <rect x={740} y={640} width={440} height={345} fill="#5A3A22" stroke="#2A1A10" strokeWidth={6} />
      <rect x={740} y={620} width={440} height={30} fill="#7A5434" stroke="#2A1A10" strokeWidth={6} />
      <rect x={880} y={plate} width={160} height={50} rx={6} fill="#C9A24A" /><text x={960} y={plate + 36} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={30} fill="#3A2A14">JUDGE</text>
      {children}
    </Layer>
    <Layer d={1.25} blur={4}><Dust t={t} n={14} o={0.3} /></Layer>
  </>
);
// the gallery: the whole school on benches (children = people sitting)
export const Gallery: React.FC<{ t: number; children?: React.ReactNode }> = ({ t, children }) => (
  <>
    <Layer d={0.4} blur={1.4}>
      <Grad id="galW" x={-200} y={0} w={2320} h={900} from="#7A5434" to="#4E3420" />
      <rect x={820} y={260} width={280} height={540} rx={8} fill="#3A2614" stroke="#2A1A10" strokeWidth={8} />
      <text x={960} y={230} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={40} fill="#E9D9A8">EXIT</text>
      {[0, 1].map((r) => <rect key={r} x={-200} y={720 + r * 120} width={2320} height={40} fill="#5A3A22" />)}
      {Array.from({ length: 16 }, (_, i) => <circle key={i} cx={-120 + i * 140} cy={690 - (i % 2) * 14} r={42} fill={["#3A2A24", "#1D1614", "#7B2F1C", "#E9C46A"][i % 4]} opacity={0.8} />)}
    </Layer>
    <Layer>
      <Grad id="galF" x={-200} y={900} w={2320} h={200} from="#8A6A4C" to="#5E4630" />
      {children}
      <rect x={-200} y={985} width={2320} height={60} fill="#6A4A2E" stroke="#2A1A10" strokeWidth={6} />
    </Layer>
    <Layer d={1.25} blur={4}><Dust t={t} n={14} o={0.3} /></Layer>
  </>
);

// yt = the YouTube cut (no comment vote); hook = the frame-1 card (the trial reels test it)
const make = (TL: Timeline, lp: Parameters<typeof lines>[1], yt: boolean, hook: [string, string] = ["I SUED MY BULLY", "FOR $1,000,000"], alt = false) => {
const { S, F, say } = lines(TL, lp);
const subs = (t: number) => Math.round(5090000 + t * 700);
const Part: React.FC<{ t: number }> = ({ t }) => React.useContext(LongCtx).on || t > S(1) ? null : (
  <div style={{ position: "absolute", top: 300, left: 50, zIndex: 2, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 5</div>
);

// 0-2: the courthouse hallway. Jace mocks you; you smile (he has no idea); the vote
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1080, 540, 2.4), C(1080, 530, 2.6)], [S(1) - 0.1, C(860, 540, 2.6), C(860, 530, 2.9)], [S(2) - 0.1, C(960, 660, 1.95), C(960, 650, 2.1)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Hallway t={t}>
          <Person x={1080} y={985} look={JACE} mood={t < S(2) ? "smug" : "laugh"} t={t} p={pose(t < S(1) ? "point" : "hips", { turn: -0.5 })} flip {...say(t, "JACE")} seed={9} />
          <Person x={1240} y={985} look={LAWYER} mood="deadpan" t={t} p={pose("stand", { turn: -0.5 })} flip seed={21} />
          <Person x={860} y={985} look={ME} mood={t < S(1) ? "neutral" : "smug"} t={t} p={pose("stand", { turn: 0.5 })} seed={1} />
        </Hallway>
      </VFrame>
      <HookCard t={t} l1={hook[0]} l2={hook[1]} c="#6BFFA6" until={S(1) - 0.1} top={390} />
      <Part t={t} />
      {t >= S(1) && t < S(2) && <Label t={t} at={S(1) + 0.3} y={1250} text="YOU = GHOST · HE HAS NO IDEA" bg="#7FE3DD" />}
      {t >= S(2) && <BigWord t={t} at={S(2) + 0.2} text={yt ? "YOU SUE JACE" : "YOU VOTED B"} c="#FFE14A" top={420} size={120} />}
      {t >= S(2) && <PlusMoney t={t} at={F(2, 0.5)} text="$1,000,000 LAWSUIT" y={1250} />}
    </AbsoluteFill>
  );
};

// 3: Zoe's dad's office; the man who threatened you takes your case
const Lawyer: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(1000, 560, 2.2), C(1000, 550, 2.45)]], t1)}>
      <LawOffice t={t}>
        <Person x={1080} y={985} look={DAD} mood="determined" t={t} p={pose("point", { turn: -0.5 })} flip {...say(t, "DAD")} seed={12} />
        <Person x={860} y={985} look={ME} mood="happy" t={t} p={pose("hips", { turn: 0.5 })} seed={1} />
        <Person x={720} y={985} look={ZOE} mood="love" t={t} p={pose("cheer", { turn: 0.5 })} seed={3} />
      </LawOffice>
    </VFrame>
    <Label t={t} at={S(3) + 0.3} y={1250} text="ZOE'S DAD · NOW YOUR LAWYER" bg="#F4F6FA" />
  </AbsoluteFill>
);

// 4-6: the courtroom: the whole school watching; the kid; the judge
const Courtroom: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t >= S(5) - 0.05 && t < S(6) - 0.05) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(960, 560, 2.4), C(960, 550, 2.7)]], t1)}>
        <Gallery t={t}>
          {[640, 800, 1120, 1280].map((x, i) => <Person key={x} x={x} y={1010} look={extra(30 + i)} mood="shocked" t={t} p={pose("sit", { turn: x < 960 ? 0.4 : -0.4 })} flip={x > 960} seed={60 + i} />)}
          <Person x={960} y={1010} look={KID} mood="smug" t={t} p={pose("point", { turn: 0 })} {...say(t, "KID")} seed={8} />
        </Gallery>
      </VFrame>
      <Label t={t} at={S(5) + 0.2} y={1250} text="THE WHOLE SCHOOL" bg="#FFE14A" />
    </AbsoluteFill>
  );
  const judge = t >= S(6) - 0.05;
  const cam = cuts(t, [[0, C(960, 620, 1.4), C(960, 610, 1.5)], [S(6) - 0.1, C(960, 470, 2.8), C(960, 460, 3.1)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Court t={t} shown={0} bench={<Person x={960} y={830} look={JUDGE} mood={judge ? "deadpan" : "neutral"} t={t} p={pose(judge ? "point" : "stand", { turn: 0 })} {...say(t, "JUDGE")} seed={14} />}>
          <Person x={560} y={985} look={ME} mood="determined" t={t} p={pose("stand", { turn: 0.4 })} seed={1} />
          <Person x={420} y={985} look={DAD} mood="neutral" t={t} p={pose("stand", { turn: 0.4 })} seed={12} />
          <Person x={1360} y={985} look={JACE} mood="smug" t={t} p={pose("hips", { turn: -0.4 })} flip seed={9} />
          <Person x={1500} y={985} look={LAWYER} mood="deadpan" t={t} p={pose("stand", { turn: -0.4 })} flip seed={21} />
        </Court>
      </VFrame>
      {judge && <BigWord t={t} at={F(6, 0.7)} text="PROVE IT" c="#FFE14A" top={420} size={140} />}
    </AbsoluteFill>
  );
};

// 7-9: you log in on the big screen: 5M subscribers, $2M, your face; Zoe stands up in the gallery
const Proof: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t >= S(9) - 0.05) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(960, 560, 2.4), C(960, 550, 2.7)]], t1)}>
        <Gallery t={t}>
          {[700, 1220].map((x, i) => <Person key={x} x={x} y={1010} look={i ? KID : extra(31)} mood="shocked" t={t} p={pose("sit", { turn: x < 960 ? 0.4 : -0.4 })} flip={x > 960} seed={60 + i} />)}
          <Person x={960} y={985} look={ZOE} mood="love" t={t} p={pose("cheer", { turn: 0 })} {...say(t, "ZOE")} seed={3} />
        </Gallery>
      </VFrame>
    </AbsoluteFill>
  );
  const shown = ease(t, S(7) + 0.6, S(8) + 1.5);
  const cam = cuts(t, [[0, C(900, 420, 1.5), C(900, 410, 1.6)], [S(8) - 0.1, C(1100, 430, 2.0), C(1100, 420, 2.15)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Court t={t} shown={0} bench={<Person x={960} y={830} look={JUDGE} mood={shown > 0.5 ? "shocked" : "neutral"} t={t} p={pose("stand", { turn: -0.3 })} seed={14} />}>
          <Person x={640} y={985} look={ME} mood="smug" t={t} p={pose("point", { turn: 0.4 })} seed={1} />
          <Person x={1220} y={985} look={JACE} mood="shocked" t={t} p={pose("stand", { turn: -0.4 })} flip seed={9} sweat />
        </Court>
      </VFrame>
      {(() => { const w = t < S(8) ? 860 : 1000, k = Math.min(1, ease(t, S(7) + 0.2, S(7) + 0.6) * 1.05); return <svg viewBox="140 240 500 340" style={{ position: "absolute", left: (1080 - w) / 2, top: t < S(8) ? 330 : 300, width: w, transform: `scale(${k})` }}><Screen shown={shown} t={t} subs={subs(t)} /></svg>; })()}
      {t < S(8) && <Label t={t} at={S(7) + 0.4} y={1250} text="GHOST'S REAL CHANNEL" bg="#FF8A8A" />}
      {t >= S(8) && <PlusMoney t={t} at={F(8, 0.45)} text="$2,000,000 MADE" y={1250} />}
    </AbsoluteFill>
  );
};

// 10-13: Jace's lawyer stands; "did GHOST ever pay taxes?"; the IRS man in the back row; Mom
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t >= S(12) - 0.05) {
    const mom = t >= S(13) - 0.05;
    const cam = cuts(t, [[0, C(1180, 520, 2.6), C(1180, 510, 2.9)], [S(13) - 0.1, C(820, 520, 2.6), C(820, 510, 2.9)]], t1);
    return (
      <AbsoluteFill>
        <VFrame t={t} cam={cam} tint="#3A4A7A" tintO={0.12}>
          <Gallery t={t}>
            <Person x={820} y={1010} look={MOM} mood={mom ? "worried" : "neutral"} t={t} p={pose(mom ? "think" : "sit", { turn: 0.4 })} {...say(t, "MOM")} seed={6} />
            <Person x={1180} y={985} look={IRS} mood="deadpan" t={t} p={pose("holdUp", { turn: -0.3 })} flip seed={22} />
          </Gallery>
        </VFrame>
        {!mom && <Label t={t} at={S(12) + 0.5} y={1250} text="IRS · TAX AGENT" bg="#F4F6FA" />}
      </AbsoluteFill>
    );
  }
  const cam = cuts(t, [[0, C(1150, 600, 1.9), C(1150, 590, 2.05)], [S(11) - 0.1, C(1050, 480, 2.8), C(1050, 470, 3.1)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Court t={t} shown={1}>
          <Person x={1050} y={985} look={JACE} mood="smug" t={t} p={pose(t < S(11) ? "hips" : "point", { turn: -0.4 })} flip {...say(t, "JACE")} seed={9} />
          <Person x={1250} y={985} look={LAWYER} mood="smug" t={t} p={pose("stand", { turn: -0.4 })} flip seed={21} />
          <Person x={800} y={985} look={ME} mood={t < S(11) ? "smug" : "shocked"} t={t} p={pose("stand", { turn: 0.4 })} seed={1} sweat={t >= S(11)} />
        </Court>
      </VFrame>
      {t < S(11) && <Label t={t} at={S(10) + 0.4} y={1250} text="JACE'S LAWYER" bg="#F4F6FA" />}
      {t >= S(11) && <BigWord t={t} at={F(11, 0.7)} text="TAXES?" c="#FF8A8A" top={420} size={160} />}
    </AbsoluteFill>
  );
};

// 14: the vote
const End: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(900, 500, 2.6), C(900, 490, 2.9)]], t1)}>
      <Court t={t} shown={1}>
        <Person x={900} y={985} look={ME} mood="worried" t={t} p={pose("think", { turn: 0.3 })} seed={1} sweat />
        <Person x={1060} y={985} look={ZOE} mood="worried" t={t} p={pose("hold", { turn: -0.4 })} flip seed={3} />
      </Court>
    </VFrame>
    <Vote t={t} at={S(14) + 0.2} a={["PAY IT ALL", "start from $0"]} b={["MAKE $2M", "in 7 days"]} top={360} />
    <Follow t={t} at={F(14, 0.55)} text={yt ? "Subscribe for Part 6" : alt ? "+ Follow · Part 6 tomorrow" : "+ Follow for Part 6"} top={690} />
  </AbsoluteFill>
);

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, recap: Hook, lawyer: Lawyer, court: Courtroom, proof: Proof, twist: Twist, end: End };
const Short: React.FC = () => (
  <VShell titles={{ lawyer: "THE LAWYER", court: "MONDAY", twist: "THEN" }} timeline={TL} name={yt ? "ghost5yt" : "ghost5"} shots={shots} colors={{ ZOE: "#F7A8C8", YOU: "#7FE3DD", JACE: "#FF8A8A", MOM: "#FF9DB0", DAD: "#FFE14A", KID: "#B8E986", JUDGE: "#E9D9A8" }} bg="#1E2A4A"
    hud={(t) => <TopCounter t={t} label="GHOST · SUBSCRIBERS" value={subs(t)} moving unit="" />} />
);
return Short;
};
export const Short = make(timeline as Timeline, lips, false);
export const ShortTrial = make(timeline as Timeline, lips, false, ["$1,000,000 COURT CASE", "THE WHOLE SCHOOL CAME"]);
export const ShortFollow = make(timeline as Timeline, lips, false, ["I SUED MY BULLY", "FOR $1M IN COURT"], true);
export const DURATION = (timeline as Timeline).duration;
export const ShortYT = make(timelineYT as Timeline, lipsYT, true);
export const DURATION_YT = (timelineYT as Timeline).duration;
