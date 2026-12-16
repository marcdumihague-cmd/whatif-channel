// GHOST Part 9 (1080x1920): vote A won (open GHOST's restaurant, live every night; 86 to 3). Dramatic irony: the viewer
// knows about the $300,000 debt, Zoe doesn't, so she gives her family of 30 a free dinner on you. Beat map: 16, a
// restaurant, $300,000 of debt; "Welcome to GHOST's!" (0-1) -> recap (2) -> night 1: 2,000 fans, $40,000 (3-4) -> Zoe:
// "Dinner's on him!", her family of 30; the receipt: +$2,000 kept, -$2,100 eaten (5-7) -> Jace walks in with a lawyer: "I
// bought your debt", 30 days (8-10) -> A/B vote, both lead on.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/ghost9/timeline.json";
import lips from "../../public/ghost9/lips.json";
import timelineYT from "../../public/ghost9yt/timeline.json";
import lipsYT from "../../public/ghost9yt/lips.json";
import { ease } from "../ll/kit";
import { Person, pose, font, extra, Look } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell, LongCtx } from "../v2/vertical";
import { TopCounter, BigWord, HookCard, Follow, Label, Vote } from "../v2/shortkit";
import { ME, ZOE, JACE, Mask } from "../gh/Short";
import { Restaurant, Table, Chair, Live } from "../g7/Short";

const LAWYER: Look = { ...extra(6), hair: "#17131A", hairStyle: "buzz", top: "#2B2F45", outfit: "suit", under: "#F2F4F8", glasses: true, tall: 1.02 };
const FANS: Look[] = [extra(0), extra(1), extra(3), extra(5), extra(7), extra(8)];
const name = "GHOST'S";

// a small paper card in screen space (receipt / debt papers)
const Paper: React.FC<{ t: number; at: number; rows: [string, string, string][]; head: string; top?: number }> = ({ t, at, rows, head, top = 430 }) => t < at ? null : (
  <div style={{ position: "absolute", top, left: 140, right: 140, padding: "26px 36px", background: "#FBFAF5", border: "5px solid #0B0E1A", borderRadius: 10, fontFamily: font, transform: `rotate(-2deg) scale(${Math.min(1, ease(t, at, at + 0.3))})`, zIndex: 2 }}>
    <div style={{ fontSize: 34, fontWeight: 900, color: "#6B7390", letterSpacing: 3 }}>{head}</div>
    {rows.map(([k, v, c], i) => t < at + 0.35 + i * 0.55 ? null : (
      <div key={k} style={{ display: "flex", justifyContent: "space-between", fontSize: i === rows.length - 1 ? 64 : 50, fontWeight: 900, color: c, marginTop: 12, borderTop: i === rows.length - 1 ? "4px solid #0B0E1A" : undefined, paddingTop: i === rows.length - 1 ? 10 : 0 }}>
        <span>{k}</span><span>{v}</span>
      </div>
    ))}
  </div>
);

const make = (TL: Timeline, lp: Parameters<typeof lines>[1], yt: boolean, hook: [string, string] = ["I OPENED A", "RESTAURANT AT 16"], alt = false) => {
const { S, F, say } = lines(TL, lp);
// GHOST's bank: -$299,988 (Part 8's debt); the night's result lands on the receipt's last row (line 7)
const bank = (t: number) => t < F(7, 0.75) ? -299988 : -300088;
const Part: React.FC<{ t: number }> = ({ t }) => React.useContext(LongCtx).on || t > S(1) - 0.1 ? null : (
  <div style={{ position: "absolute", top: 300, left: 50, zIndex: 3, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 9</div>
);

// 0-2: opening night: you, masked, live, at the door of GHOST's
const Open: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1010, 560, 1.9), C(1010, 550, 2.05)], [S(1) - 0.1, C(1010, 600, 1.7), C(1010, 590, 1.85)], [S(2) - 0.1, C(1010, 640, 1.5), C(1010, 630, 1.6)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Restaurant t={t} name={name}>
          <Chair x={760} y={1060} /><Chair x={1260} y={1060} />
          <Person x={760} y={1060} look={FANS[0]} mood="happy" t={t} p={pose("sit", { turn: 0.4 })} seed={31} shadow={false} />
          <Person x={1260} y={1060} look={FANS[1]} mood="laugh" t={t} p={pose("sit", { turn: -0.4 })} flip seed={32} shadow={false} />
          <Person x={1010} y={985} look={ME} mood="happy" t={t} p={pose(t >= S(1) && t < S(2) ? "wave" : t >= S(2) ? "cheer" : t > 2.4 ? "point" : "hips")} {...say(t, "YOU")} seed={1} face={<Mask />} />
        </Restaurant>
      </VFrame>
      <Live t={t} />
      <HookCard t={t} l1={hook[0]} l2={hook[1]} c="#FF8A8A" until={S(1) - 0.1} top={390} />
      <Part t={t} />
      {t >= S(1) - 0.05 && t < S(2) && <Label t={t} at={S(1)} y={1250} text="GHOST'S · OPENING NIGHT" bg="#7FE3DD" />}
      {t >= S(2) && <BigWord t={t} at={S(2) + 0.2} text={yt ? "OPEN" : "YOU VOTED A"} c="#FFE14A" top={430} size={130} />}
    </AbsoluteFill>
  );
};

// 3-4: night 1: full tables, you carry plates, the sales counter climbs to $40,000
const Rush: React.FC<ShotProps> = ({ t, t1 }) => {
  const walk = ease(t, S(3), S(4) - 0.2);
  const sales = Math.round(40000 * ease(t, S(4), S(4) + 1.2));
  const cam = cuts(t, [[0, C(1010, 620, 1.45), C(1010, 610, 1.55)], [S(4) - 0.1, C(1010, 520, 1.75), C(1010, 510, 1.85)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Restaurant t={t} name={name}>
          {[700, 1320].map((x) => <g key={x}><Chair x={x - 110} y={1060} /><Chair x={x + 110} y={1060} /></g>)}
          {[[590, 2], [810, 3], [1210, 4], [1430, 5]].map(([x, k], i) => <Person key={x} x={x} y={1060} look={FANS[k]} mood={i % 2 ? "laugh" : "happy"} t={t} p={pose("sit", { turn: x < 1010 ? 0.4 : -0.4 })} flip={x > 1010} seed={40 + i} shadow={false} />)}
          <Table t={t} x={700} y={1100} /><Table t={t} x={1320} y={1100} />
          <Person x={760 + walk * 250} y={985} look={ME} mood="happy" t={t} p={pose(t < S(4) ? "holdUp" : "cheer")} seed={1} face={<Mask />} />
        </Restaurant>
      </VFrame>
      <Live t={t} />
      {t < S(4) && <Label t={t} at={S(3) + 0.3} y={1250} text="LINE OUTSIDE · 2,000 FANS" bg="#FFE14A" />}
      {t >= S(4) && <div style={{ position: "absolute", top: 410, left: 190, right: 190, padding: "20px 30px", borderRadius: 24, background: "rgba(11,14,26,0.88)", border: "6px solid #6BFFA6", textAlign: "center", fontFamily: font, zIndex: 2 }}>
        <div style={{ fontSize: 40, fontWeight: 900, color: "#B9C0D8", letterSpacing: 3 }}>NIGHT 1 · SALES</div>
        <div style={{ fontSize: 150, fontWeight: 900, color: "#6BFFA6" }}>${sales.toLocaleString("en-US")}</div>
      </div>}
    </AbsoluteFill>
  );
};

// 5-7: Zoe stands at the long family table: "Dinner's on him!"; then the receipt
const Zoe: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1010, 600, 1.8), C(1010, 590, 1.95)], [S(6) - 0.1, C(1010, 640, 1.45), C(1010, 630, 1.55)], [S(7) - 0.1, C(1010, 620, 1.45), C(1010, 615, 1.5)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Restaurant t={t} name={name}>
          {[560, 760, 1260, 1460].map((x) => <Chair key={x} x={x} y={1060} />)}
          {[[560, 3], [760, 0], [1260, 1], [1460, 4]].map(([x, k], i) => <Person key={x} x={x} y={1060} look={FANS[k]} mood={t >= S(7) ? "happy" : "laugh"} t={t} p={pose(t >= S(5) && t < S(6) ? "cheer" : "sit", t >= S(5) && t < S(6) ? { hL: 74, kL: -74, hR: 62, kR: -62 } : {}, { turn: x < 1010 ? 0.4 : -0.4 })} flip={x > 1010} seed={50 + i} shadow={false} />)}
          <Table t={t} x={660} y={1100} /><Table t={t} x={1360} y={1100} />
          <Person x={1010} y={985} look={ZOE} mood="love" t={t} p={pose(t < S(6) ? "cheer" : "hips")} {...say(t, "ZOE")} seed={3} />
        </Restaurant>
      </VFrame>
      {t >= S(5) && t < S(6) && <Label t={t} at={S(5) + 0.2} y={1250} text="ZOE · FREE DINNER FOR EVERYONE" bg="#F7A8C8" />}
      {t >= S(6) && t < S(7) && <BigWord t={t} at={F(6, 0.55)} text="30 OF THEM" c="#F7A8C8" top={430} size={140} />}
      {t >= S(6) && t < S(7) && <Label t={t} at={S(6) + 0.2} y={1250} text="ZOE DOESN'T KNOW · $300,000 DEBT" bg="#FF8A8A" />}
      {t >= S(7) && <Paper t={t} at={S(7) + 0.1} head="NIGHT 1 · RECEIPT" rows={[["Sales", "$40,000", "#0B0E1A"], ["You keep (5%)", "+$2,000", "#2E9E5B"], ["Zoe's family", "-$2,100", "#C8343F"], ["Tonight", "-$100", "#C8343F"]]} top={320} />}
    </AbsoluteFill>
  );
};

// 8-10: closing time: Jace and his lawyer walk in; the debt papers; 30 days
const Jace: React.FC<ShotProps> = ({ t, t1 }) => {
  const inn = 1 - ease(t, S(8), S(8) + 1.4);
  const cam = cuts(t, [[0, C(1010, 640, 1.5), C(1010, 630, 1.6)], [S(9) - 0.1, C(1150, 600, 1.9), C(1150, 590, 2.05)], [S(10) - 0.1, C(1010, 620, 1.6), C(1010, 610, 1.7)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Restaurant t={t} name={name}>
          <Person x={820} y={985} look={ME} mood="shocked" t={t} p={pose("stand", { turn: 0.4 })} seed={1} face={<Mask />} />
          <Person x={1340 + inn * 500} y={985} look={LAWYER} mood="deadpan" t={t} p={pose("hold", { turn: -0.4 })} flip seed={61} />
          <Person x={1130 + inn * 600} y={985} look={JACE} mood="smug" t={t} p={pose(t >= S(9) && t < S(10) ? "point" : "hips", { turn: -0.4 })} flip {...say(t, "JACE")} seed={9} />
        </Restaurant>
      </VFrame>
      {t < S(9) && <Label t={t} at={S(8) + 0.4} y={1250} text="JACE + HIS LAWYER" bg="#FF8A8A" />}
      {t >= S(9) && t < S(10) && <Paper t={t} at={S(9) + 0.3} head="DEBT SOLD BY THE BANK" rows={[["Debt", "$300,000", "#0B0E1A"], ["Owed to", "JACE", "#C8343F"]]} top={1100} />}
      {t >= S(10) && <BigWord t={t} at={S(10) + 0.2} text="30 DAYS" c="#FF6B6B" top={430} size={170} />}
      {t >= S(10) && <Label t={t} at={F(10, 0.4)} y={1250} text="OR GHOST'S IS HIS" bg="#FF8A8A" />}
    </AbsoluteFill>
  );
};

// 11: the vote, over you, masked, in the empty restaurant
const End: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(1010, 560, 1.9), C(1010, 550, 2.1)]], t1)}>
      <Restaurant t={t} name={name}>
        <Person x={1010} y={985} look={ME} mood="determined" t={t} p={pose("hips")} seed={1} face={<Mask />} />
      </Restaurant>
    </VFrame>
    <Vote t={t} at={S(11) + 0.2} a={alt ? ["COOK-OFF", "winner takes all"] : ["COOK-OFF VS JACE", "winner takes all"]} b={alt ? ["ZOE'S DAD", "the lawyer"] : ["CALL ZOE'S DAD", "he's a lawyer"]} top={360} />
    <Follow t={t} at={F(11, 0.55)} text={yt ? "Subscribe for Part 10" : alt ? "+ Follow · Part 10 tomorrow" : "+ Follow for Part 10"} top={690} />
  </AbsoluteFill>
);

const shots: Record<string, React.FC<ShotProps>> = { hook: Open, recap: Open, rush: Rush, zoe: Zoe, jace: Jace, end: End };
const Short: React.FC = () => (
  <VShell titles={{ rush: "NIGHT 1", jace: "CLOSING TIME" }} timeline={TL} name={yt ? "ghost9yt" : "ghost9"} shots={shots} colors={{ ZOE: "#F7A8C8", YOU: "#7FE3DD", JACE: "#FF8A8A" }} bg="#2A1612"
    hud={(t) => { const v = bank(t); return <TopCounter t={t} label="GHOST · BANK" value={Math.abs(v)} unit="-$" moving={false} c="#FF6B6B" />; }} />
);
return Short;
};
export const Short = make(timeline as Timeline, lips, false);
export const ShortTrial = make(timeline as Timeline, lips, false, ["I'M 16 AND I OWE", "$300,000"]);
export const ShortFollow = make(timeline as Timeline, lips, false, ["SHE DOESN'T KNOW", "I OWE $300,000"], true);
export const DURATION = (timeline as Timeline).duration;
export const ShortYT = make(timelineYT as Timeline, lipsYT, true);
export const DURATION_YT = (timelineYT as Timeline).duration;
