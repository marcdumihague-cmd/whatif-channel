// GHOST account, own series Part 5 (1080x1920): "My Crush's Dad Doesn't Know I Own His Company (Part 5)".
// The vote said A: fight him in court; the top comments (231 likes, 52 comments) said: with a DNA test.
// Payoff beat (playbook B): the judge reads "0%", the counter climbs back from $0, his own Part 4 line comes back
// ("You said the will was fake. Turns out, you are."), he is cuffed in front of the cameras; then the twist: he was
// paid, and he points at the back row: Ella's dad. Courtroom sets from GHOST Part 5 (video/src/g5).
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/own5/timeline.json";
import lips from "../../public/own5/lips.json";
import timelineYT from "../../public/own5yt/timeline.json";
import lipsYT from "../../public/own5yt/lips.json";
import { ease } from "../ll/kit";
import { Person, pose, walk, font, extra, HOST, TEACHER, Look } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell, LongCtx } from "../v2/vertical";
import { TopCounter, BigWord, HookCard, Follow, Label, Vote } from "../v2/shortkit";
import { ME, ELLA, DAD } from "../ow/Short";
import { pale, GUARD } from "../o3/Short";
import { Court, Gallery } from "../g5/Short";

const TL = timeline as Timeline, TLY = timelineYT as Timeline;
const IG = lines(TL, lips), YTL = lines(TLY, lipsYT);
// shortcut: module-level cut switch (YT = the TikTok/YouTube cut, no vote card), set by each export before it renders; fine while each render shows one composition
let YT = false;
const cur = () => (YT ? YTL : IG);
const S = (i: number) => cur().S(i), F = (i: number, k: number) => cur().F(i, k);
const say = (t: number, who: string) => cur().say(t, who);
export const DURATION = TL.duration, DURATION_YT = TLY.duration;

export const JUDGE: Look = { ...TEACHER, top: "#15161F", outfit: "blouse", under: "#F2F4F8", hairStyle: "bob", hair: "#3A2A24", glasses: true };
export const UNCLE: Look = { ...HOST, skin: "#E2B08F", hair: "#B8BCC6", hairStyle: "slick", top: "#24242C", under: "#8E1F2A", tall: 1.14, glasses: true };
const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mixC = (a: string, b: string, k: number) => "#" + hex(a).map((v, i) => Math.round(v + (hex(b)[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, "0")).join("");
const paleU = (k: number): Look => ({ ...UNCLE, skin: mixC(UNCLE.skin, "#DCDCCB", k) });

const PHONE = <g transform="rotate(-8)"><rect x={-24} y={-46} width={48} height={86} rx={8} fill="#1B1E2B" /><rect x={-19} y={-40} width={38} height={70} rx={4} fill="#9FD3F0" /><circle cx={0} cy={-6} r={8} fill="#FFFFFF" /></g>;
const ENVELOPE = <g transform="rotate(-6)"><rect x={-56} y={-38} width={112} height={76} rx={6} fill="#F2E6C8" stroke="#0B0E1A" strokeWidth={4} /><path d="M -56 -38 L 0 6 L 56 -38" fill="none" stroke="#0B0E1A" strokeWidth={4} /><rect x={-36} y={14} width={72} height={14} rx={3} fill="#C8343F" /></g>;
const PAPER = <g transform="rotate(-4)"><rect x={-44} y={-58} width={88} height={112} rx={4} fill="#F7F3EA" stroke="#0B0E1A" strokeWidth={4} />{[0, 1, 2].map((i) => <rect key={i} x={-32} y={-42 + i * 16} width={64} height={6} fill="#8A8FA3" />)}<text x={0} y={40} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={30} fill="#C8343F">0%</text></g>;
const SWAB = <g transform="rotate(-20)"><rect x={-4} y={-70} width={8} height={90} rx={4} fill="#F7F3EA" stroke="#0B0E1A" strokeWidth={3} /><ellipse cx={0} cy={-74} rx={10} ry={16} fill="#FFFFFF" stroke="#0B0E1A" strokeWidth={3} /></g>;
const WILL = <g transform="rotate(-6)"><rect x={-40} y={-56} width={80} height={104} rx={4} fill="#F7F3EA" stroke="#0B0E1A" strokeWidth={4} />{[0, 1, 2, 3].map((i) => <rect key={i} x={-28} y={-38 + i * 18} width={56} height={6} fill="#8A8FA3" />)}<rect x={-28} y={30} width={30} height={8} fill="#C8343F" /></g>;
const CUFFS = <g><circle cx={-14} cy={0} r={13} fill="none" stroke="#C9CFE0" strokeWidth={6} /><circle cx={14} cy={0} r={13} fill="none" stroke="#C9CFE0" strokeWidth={6} /></g>;

// the judge behind the bench (main layer, so the bench and the judge stay where the camera points)
const Judge: React.FC<{ t: number; mood?: "neutral" | "deadpan" | "shocked" | "angry"; p?: ReturnType<typeof pose>; hold?: React.ReactNode }> = ({ t, mood = "deadpan", p = pose("stand"), hold }) => (
  <Person x={960} y={830} look={JUDGE} mood={mood} t={t} p={p} {...say(t, "JUDGE")} seed={14} hold={hold} />
);
// the gallery: a row of people with phones, Ella and her dad in it (dad = nothing / nervous / caught)
const Crowd: React.FC<{ t: number; phones?: boolean; look?: "judge" | "dad"; dadK?: number; ella?: React.ReactNode }> = ({ t, phones, look = "judge", dadK = 0, ella }) => (
  <Gallery t={t}>
    {[700, 820, 940].map((x, i) => <Person key={x} x={x} y={1010} s={0.92} look={extra(30 + i)} mood={look === "dad" ? "shocked" : i === 1 ? "shocked" : "neutral"} t={t + i * 0.2} p={pose(look === "dad" ? "point" : phones ? "holdUp" : "sit", { turn: 0.4 })} seed={60 + i} hold={phones && look !== "dad" ? PHONE : undefined} cut={1000} />)}
    {ella ?? <Person x={1070} y={1010} s={0.92} look={ELLA} mood={dadK > 0.5 ? "shocked" : "worried"} t={t} p={pose("sit", { turn: 0.4 })} seed={3} cut={1000} />}
    <Person x={1210} y={1010} s={0.92} look={pale(dadK)} mood={dadK > 0.5 ? "shocked" : "nervous"} t={t} p={pose(dadK > 0.5 ? "holdBoth" : "sit", { turn: -0.4 })} flip seed={5} sweat cut={1000} />
  </Gallery>
);

let HOOK: [string, string] = ["THE DNA TEST IS IN", "$2.4 BILLION ON IT"];
// 0-1: the judge holds up the envelope; then the room: you and the man who says he's your grandpa's son
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [
    [0, C(960, 540, 2.4), C(960, 525, 2.6)],
    [S(1) - 0.1, C(960, 600, 1.35), C(960, 590, 1.45)],
  ], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Court t={t} shown={0} plate={650} bench={<Judge t={t} p={pose("holdUp")} hold={ENVELOPE} />}>
          <Person x={820} y={985} s={0.92} look={ME} mood="worried" t={t} p={pose("stand", { turn: 0.3 })} seed={1} />
          <Person x={1100} y={985} s={0.92} look={UNCLE} mood="smug" t={t} p={pose("hips", { turn: -0.3 })} flip seed={21} />
        </Court>
      </VFrame>
      <HookCard t={t} l1={HOOK[0]} l2={HOOK[1]} c="#6BFFA6" until={S(1) - 0.1} top={1240} />
      {!React.useContext(LongCtx).on && <div style={{ position: "absolute", top: 1130, left: 50, zIndex: 3, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)", display: t > S(1) - 0.1 ? "none" : "block" }}>PART 5</div>}
      {t >= S(1) && <Label t={t} at={S(1) + 0.3} y={1250} text="HE SAYS HE'S GRANDPA'S SON" bg="#FF6B6B" />}
    </AbsoluteFill>
  );
};

// 2-3: catch-up over action: he waves "the real will" at you; you walk in, the vote on screen
const Recap: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(3)) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(2), C(980, 560, 1.6), C(980, 545, 1.75)]], t1)}>
        <Court t={t} shown={0} plate={650}>
          <Person x={840} y={985} look={ME} mood={t > F(2, 0.55) ? "shocked" : "neutral"} t={t} p={pose("stand", { turn: 0.4 })} seed={1} />
          <Person x={1110} y={985} look={UNCLE} mood="smug" t={t} p={pose("holdUp", { turn: -0.4 })} flip seed={21} hold={WILL} />
        </Court>
      </VFrame>
      <Label t={t} at={S(2) + 0.3} y={1250} text="16 · SECRETLY OWNS THE COMPANY" bg="#6BFFA6" />
      {t >= F(2, 0.6) && <BigWord t={t} at={F(2, 0.62)} text={'"IT\'S MINE"'} c="#FF6B6B" top={420} size={150} />}
    </AbsoluteFill>
  );
  const k = ease(t, S(3) + 0.1, S(3) + 0.9), w = ease(t, S(3), t1), bar = (n: number) => `${Math.round((n / 190) * 100 * k)}%`;
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(3), C(860, 580, 1.5), C(920, 565, 1.6)]], t1)}>
        <Court t={t} shown={0} plate={650}>
          <Person x={700 + 260 * w} y={985} look={ME} mood="determined" t={t} p={w < 1 ? pose(walk(t), { turn: 0.4 }) : pose("stand", { turn: 0.4 })} seed={1} />
        </Court>
      </VFrame>
      {YT && <BigWord t={t} at={S(3) + 0.2} text="DNA TEST" c="#6BFFA6" top={420} size={150} />}
      {!YT && <div style={{ position: "absolute", left: 70, right: 70, top: 380, borderRadius: 40, background: "#FFFFFF", border: "10px solid #0B0E1A", transform: `scale(${Math.min(1, ease(t, S(3), S(3) + 0.3))}) rotate(-2deg)`, fontFamily: font, fontWeight: 900, padding: "24px 30px" }}>
        <div style={{ fontSize: 38, color: "#6B7390" }}>YOUR VOTE · PART 4</div>
        {([["A  FIGHT HIM IN COURT", 190, "#6BFFA6"], ["B  ASK HER DAD", 9, "#9FD3F0"]] as const).map(([l, n, c]) => (
          <div key={l} style={{ marginTop: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 48, color: "#0B0E1A" }}><span>{l}</span><span>{Math.round(n * k)}</span></div>
            <div style={{ height: 34, borderRadius: 17, background: "#E8E8F0" }}><div style={{ width: bar(n), height: 34, borderRadius: 17, background: c }} /></div>
          </div>
        ))}
        <div style={{ marginTop: 18, fontSize: 40, color: "#C8343F" }}>+ "DNA TEST" · 52 COMMENTS</div>
      </div>}
    </AbsoluteFill>
  );
};

// 4-6: his "I have his eyes" close-up, your swab held up, then the gallery 3 days later: the whole city, Ella and her dad
const CourtShot: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t >= S(6) - 0.1) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(6) - 0.1, C(960, 600, 1.4), C(980, 590, 1.5)], [F(6, 0.5), C(1140, 580, 2.1), C(1140, 570, 2.25)]], t1)}>
        <Crowd t={t} phones />
      </VFrame>
      <Label t={t} at={S(6) + 0.3} y={1250} text="3 DAYS LATER · THE WHOLE CITY" bg="#FFE14A" />
    </AbsoluteFill>
  );
  const you = t >= S(5) - 0.1;
  const cam = cuts(t, [
    [0, C(1100, 520, 2.3), C(1100, 505, 2.5)],
    [S(5) - 0.1, C(880, 520, 2.3), C(880, 505, 2.5)],
  ], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Court t={t} shown={0} plate={650}>
          <Person x={840} y={985} look={ME} mood={you ? "determined" : "neutral"} t={t} p={you ? pose("holdUp", { turn: 0.4 }) : pose("stand", { turn: 0.4 })} {...say(t, "YOU")} seed={1} hold={you ? SWAB : undefined} />
          <Person x={1110} y={985} look={UNCLE} mood={you ? "worried" : "smug"} t={t} p={pose(you ? "stand" : "think", { turn: -0.4 })} flip {...say(t, "UNCLE")} seed={21} />
        </Court>
      </VFrame>
      {!you && <BigWord t={t} at={F(4, 0.35)} text="HIS EYES?" c="#FFE14A" top={420} size={140} />}
      {you && <BigWord t={t} at={F(5, 0.5)} text="OPEN UP" c="#6BFFA6" top={420} size={150} />}
    </AbsoluteFill>
  );
};

// 7-10: the judge reads it: 0%. The counter climbs back. His face drains, his own line comes back, the cuffs, the phones
const Result: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(8)) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(7), C(960, 435, 2.3), C(960, 428, 2.45)]], t1)}>
        <Court t={t} shown={0} bench={<Judge t={t} p={pose("holdUp")} hold={PAPER} />} />
      </VFrame>
      {t >= F(7, 0.6) && (
        <div style={{ position: "absolute", left: 140, right: 140, top: 1180, padding: "18px 20px 24px", borderRadius: 30, background: "#FFFFFF", border: "10px solid #0B0E1A", textAlign: "center", fontFamily: font, fontWeight: 900, transform: `scale(${Math.min(1, ease(t, F(7, 0.6), F(7, 0.6) + 0.25) * 1.15)}) rotate(-2deg)` }}>
          <div style={{ fontSize: 40, color: "#6B7390", letterSpacing: 3 }}>DNA MATCH</div>
          <div style={{ fontSize: 170, color: "#D9434F", lineHeight: 1 }}>0%</div>
        </div>
      )}
    </AbsoluteFill>
  );
  if (t < S(9)) {
    const drain = ease(t, S(8), S(8) + 1.6);
    return (
      <AbsoluteFill>
        <VFrame t={t} cam={cuts(t, [[S(8), C(1100, 520, 2.4), C(1100, 500, 2.7)]], t1)}>
          <Court t={t} shown={0} plate={650}>
            <Person x={1110} y={985} look={paleU(drain)} mood="shocked" t={t} p={pose("slump", { turn: -0.2 })} flip seed={21} sweat />
          </Court>
        </VFrame>
        <BigWord t={t} at={F(8, 0.3)} text="NOT HIS SON" c="#FF6B6B" top={420} size={130} />
      </AbsoluteFill>
    );
  }
  if (t < S(10)) {
    const step = ease(t, S(9), S(9) + 0.8);
    return (
      <AbsoluteFill>
        <VFrame t={t} cam={cuts(t, [[S(9), C(990, 560, 1.8), C(1000, 545, 2.0)]], t1)}>
          <Court t={t} shown={0} plate={650}>
            <Person x={820 + 80 * step} y={985} look={ME} mood="determined" t={t} p={step < 1 ? pose(walk(t, 0.6), { turn: 0.4 }) : pose("point", { turn: 0.4 })} {...say(t, "YOU")} seed={1} />
            <Person x={1110} y={985} look={paleU(1)} mood="cry" t={t} p={pose("holdBoth", { turn: -0.4, head: -10 })} flip seed={21} sweat tear={t > F(9, 0.6)} />
          </Court>
        </VFrame>
        {t < F(9, 0.5) && (
          <div style={{ position: "absolute", left: 80, right: 80, top: 380, padding: "22px 30px", borderRadius: 30, background: "#FBF4E2", border: "8px solid #0B0E1A", fontFamily: font, fontWeight: 900, transform: `scale(${Math.min(1, ease(t, S(9), S(9) + 0.3))}) rotate(2deg)` }}>
            <div style={{ fontSize: 34, color: "#8A6A4C", letterSpacing: 3 }}>BACKSTAGE</div>
            <div style={{ fontSize: 60, color: "#0B0E1A", lineHeight: 1.15 }}>"That will is fake."</div>
          </div>
        )}
        {t >= F(9, 0.55) && <BigWord t={t} at={F(9, 0.58)} text="YOU ARE" c="#6BFFA6" top={420} size={170} />}
      </AbsoluteFill>
    );
  }
  // 10: two officers walk him out, slowly; then the gallery: every phone up
  if (t >= F(10, 0.6)) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[F(10, 0.6), C(960, 600, 1.4), C(960, 590, 1.5)]], t1)}>
        <Crowd t={t} phones />
      </VFrame>
      <Label t={t} at={F(10, 0.62)} y={1250} text="LIVE ON EVERY CHANNEL" bg="#FF6B6B" />
    </AbsoluteFill>
  );
  const out = ease(t, S(10) + 0.3, F(10, 0.6) + 0.5);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(10), C(1000, 560, 1.6), C(1040, 545, 1.7)]], t1)}>
        <Court t={t} shown={0} plate={650}>
          <Person x={800} y={985} look={ME} mood="deadpan" t={t} p={pose("hips", { turn: 0.4 })} seed={1} />
          <Person x={960 + 160 * out} y={985} look={GUARD} mood="deadpan" t={t} p={out > 0 ? pose(walk(t, 0.6), { turn: -0.4 }) : pose("stand", { turn: -0.4 })} flip seed={31} />
          <Person x={1080 + 160 * out} y={985} look={paleU(1)} mood="cry" t={t} p={out > 0 ? pose(walk(t, 0.6), "holdBoth", { turn: -0.4, head: -14 }) : pose("holdBoth", { turn: -0.4, head: -14 })} flip seed={21} sweat tear hold={CUFFS} />
          <Person x={1200 + 160 * out} y={985} look={GUARD} mood="deadpan" t={t} p={out > 0 ? pose(walk(t, 0.6), { turn: -0.4 }) : pose("stand", { turn: -0.4 })} flip seed={32} />
        </Court>
      </VFrame>
      <BigWord t={t} at={S(10) + 0.5} text="CUFFED" c="#FF6B6B" top={420} size={170} />
    </AbsoluteFill>
  );
};

// 11-14: he twists back between the officers ("Somebody paid me!"), the judge stands, he points at the back row: her dad
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t >= S(12) - 0.1 && t < S(13)) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(12) - 0.1, C(960, 430, 2.0), C(960, 420, 2.15)]], t1)}>
        <Court t={t} shown={0} bench={<Judge t={t} mood="angry" p={pose("point")} />} />
      </VFrame>
      <BigWord t={t} at={F(12, 0.5)} text="WHO?" c="#FFE14A" top={1250} size={200} />
    </AbsoluteFill>
  );
  if (t >= F(13, 0.45)) {
    const caught = ease(t, F(13, 0.5), F(13, 0.5) + 1.2);
    const ella = t >= S(14) - 0.1;
    return (
      <AbsoluteFill>
        <VFrame t={t} cam={cuts(t, [[F(13, 0.45), C(1080, 600, 1.5), C(1120, 580, 1.75)], [S(14) - 0.1, C(1140, 560, 2.3), C(1140, 545, 2.5)]], t1)}>
          <Crowd t={t} look="dad" dadK={caught}
            ella={<Person x={1070} y={ella ? 985 : 1010} s={0.92} look={ELLA} mood={ella ? "cry" : "shocked"} t={t} p={ella ? pose("holdBoth", { turn: -0.4 }) : pose("sit", { turn: -0.4 })} flip {...say(t, "ELLA")} seed={3} tear={ella} cut={ella ? undefined : 1000} />} />
        </VFrame>
        {!ella && <Label t={t} at={F(13, 0.5)} y={1250} text="THE BACK ROW" bg="#FFE14A" />}
        {ella && <Label t={t} at={S(14) + 0.1} y={1250} text="ELLA'S DAD · RICK DAWSON" bg="#FF6B6B" />}
        {ella && <BigWord t={t} at={S(14) + 0.3} text="HER DAD?!" c="#FF6B6B" top={420} size={150} />}
      </AbsoluteFill>
    );
  }
  const point = t >= S(13);
  const cam = cuts(t, [
    [S(11), C(1100, 520, 2.2), C(1100, 505, 2.4)],
    [S(13) - 0.1, C(1060, 560, 1.7), C(1060, 545, 1.85)],
  ], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Court t={t} shown={0} plate={650}>
          <Person x={980} y={985} look={GUARD} mood="deadpan" t={t} p={pose("reach", { turn: 0.4 })} seed={31} />
          <Person x={1120} y={985} look={paleU(1)} mood={point ? "angry" : "shocked"} t={t} p={point ? pose("point", { turn: 0.4 }) : pose("holdBoth", { turn: 0.4 })} {...say(t, "UNCLE")} seed={21} sweat hold={point ? undefined : CUFFS} />
        </Court>
      </VFrame>
      {!point && <BigWord t={t} at={F(11, 0.5)} text="SOMEBODY PAID ME" c="#FFE14A" top={1250} size={100} />}
    </AbsoluteFill>
  );
};

// 15: the vote rides the last story shot: Ella standing over her dad, the gallery pointing at him
const End: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(1100, 600, 1.6), C(1100, 590, 1.7)]], t1)}>
      <Crowd t={t} look="dad" dadK={1} ella={<Person x={1070} y={985} s={0.92} look={ELLA} mood="cry" t={t} p={pose("holdBoth", { turn: -0.4 })} flip seed={3} tear />} />
    </VFrame>
    <Vote t={t} at={S(15) - 0.1} a={["ARREST HER DAD", "right now"]} b={["GET ELLA OUT", "first"]} top={330} />
    <Follow t={t} at={F(15, 0.6)} text="+ Follow for Part 6" top={1430} />
  </AbsoluteFill>
);

const back = () => F(7, 0.65);
const worth = (t: number) => (t < back() ? 0 : 2400000000 * ease(t, back(), back() + 1.4));
const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, recap: Recap, court: CourtShot, result: Result, twist: Twist, end: End };
const Main: React.FC = () => (
  <VShell titles={{ recap: "PREVIOUSLY", court: "COURT", twist: "THEN" }} timeline={YT ? TLY : TL} name={YT ? "own5yt" : "own5"} shots={shots} colors={{ ELLA: "#F2B33D", DAD: "#9FD3F0", YOU: "#7FE3DD", JUDGE: "#E9D9A8", UNCLE: "#FF6B6B" }} bg="#2A1E14"
    hud={(t) => <TopCounter t={t} label="WHAT I OWN" value={Math.round(worth(t))} moving={t >= back() && t < back() + 1.4} c={t < back() ? "#FF6B6B" : "#6BFFA6"} />} />
);
// shortcut: a module-level card, set by each export before it renders; fine while each render shows one composition
export const ShortYT: React.FC = () => { YT = true; HOOK = ["THE DNA TEST IS IN", "$2.4 BILLION ON IT"]; return <Main />; };
export const Short: React.FC = () => { YT = false; HOOK = ["THE DNA TEST IS IN", "$2.4 BILLION ON IT"]; return <Main />; };
export const ShortFollow: React.FC = () => { YT = false; HOOK = ["YOU VOTED: DNA TEST", "HERE'S THE RESULT"]; return <Main />; };
