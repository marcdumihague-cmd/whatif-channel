// GHOST account, own series Part 2 (1080x1920): "My Crush's Dad Doesn't Know I Own His Company (Part 2)".
// Part 1 broke out (27.6K views in 3 h); its top comment (384 likes) was "Save him but show him who you are first".
// Opens on the reveal (his shock at 0.0 s), 3-line recap with the winning comment, then the twist: he uses your secret
// on Ella. Ends on 2 options that both keep the series going (CLAUDE.md vote rule).
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/own2/timeline.json";
import lips from "../../public/own2/lips.json";
import timelineYT from "../../public/own2yt/timeline.json";
import lipsYT from "../../public/own2yt/lips.json";
import { ease } from "../ll/kit";
import { Person, pose, walk, font } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell, LongCtx } from "../v2/vertical";
import { TopCounter, BigWord, HookCard, Follow, Label, Vote } from "../v2/shortkit";
import { LawOffice } from "../me/sets";
import { ME, ELLA, DAD, LAWYER, Porch, Board, List, Will } from "../ow/Short";

const TL = timeline as Timeline, TLY = timelineYT as Timeline;
const IG = lines(TL, lips), YTL = lines(TLY, lipsYT);
// the TikTok/YouTube cut (no vote wording) has its own recording: every lookup follows the cut being rendered
let YT = false;
const cur = () => (YT ? YTL : IG);
const S = (i: number) => cur().S(i), F = (i: number, f: number) => cur().F(i, f);
const say: typeof IG.say = (...a) => cur().say(...a);
export const DURATION = TL.duration, DURATION_YT = TLY.duration;

// 0-1: the chair turns around: it's you. Her dad steps back, pointing
let HOOK: [string, string] = ["HE BEGGED THE NEW OWNER", "IT WAS ME"];
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const up = ease(t, 0.15, 0.6);
  const cam = cuts(t, [
    [0, C(1000, 520, 2.0), C(1000, 510, 2.2)],
    [S(1) - 0.1, C(960, 600, 1.5), C(960, 590, 1.6)],
  ], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} shake={t < 0.6 ? 4 : 0}>
        <Board t={t} screen="">
          <Person x={850} y={985} look={ME} mood="smug" t={t} p={pose(up < 1 ? "point" : "hips", { turn: 0.4 })} {...say(t, "YOU")} seed={1} />
          <Person x={1130} y={985} look={DAD} mood="shocked" t={t} p={pose("point", { turn: -0.4, lean: -6 })} flip {...say(t, "DAD")} seed={5} sweat />
        </Board>
      </VFrame>
      <HookCard t={t} l1={HOOK[0]} l2={HOOK[1]} c="#FFE14A" until={S(1) - 0.1} top={390} />
      {!React.useContext(LongCtx).on && <div style={{ position: "absolute", top: 300, left: 50, zIndex: 3, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)", display: t > S(1) - 0.1 ? "none" : "block" }}>PART 2</div>}
      {t >= S(1) && <BigWord t={t} at={F(1, 0.45)} text="THE BROKE KID" c="#FFFFFF" top={420} size={120} />}
      {t >= S(1) && <BigWord t={t} at={F(1, 0.7)} text="OWNS IT" c="#6BFFA6" top={560} size={150} />}
      {t >= S(1) && <Label t={t} at={S(1) + 0.3} y={1250} text="HER DAD · VANCE MOTORS" bg="#FFE14A" />}
    </AbsoluteFill>
  );
};

// 2-4: recap: the will, the list, the winning comment
const Recap: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(3)) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(960, 600, 1.42), C(960, 580, 1.62)]], t1)}>
        <LawOffice t={t}>
          <Person x={1110} y={985} look={LAWYER} mood="deadpan" t={t} p={pose("hold", { turn: -0.4 })} flip seed={12} />
          <Person x={840} y={985} look={ME} mood={t > S(2) + 1.4 ? "shocked" : "neutral"} t={t} p={pose(t > S(2) + 1.4 ? "cheer" : "stand", { turn: 0.4 })} seed={1} />
        </LawOffice>
      </VFrame>
      <Will t={t} at={S(2) + 1.1} />
      <Label t={t} at={F(2, 0.5)} y={1250} text="$2.4 BILLION · NOBODY KNOWS" bg="#6BFFA6" />
    </AbsoluteFill>
  );
  if (t < S(4)) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(3), C(1000, 560, 1.7), C(1000, 550, 1.9)]], t1)}>
        <Board t={t}>
          <Person x={850} y={985} look={ME} mood="shocked" t={t} p={pose("facepalm", { turn: 0.4 })} seed={1} />
          <Person x={1100} y={985} look={DAD} mood="worried" t={t} p={pose("holdBoth", { turn: -0.4, head: -6 })} flip seed={5} />
        </Board>
      </VFrame>
      <List t={t} at={S(3) + 0.1} hi={S(3) + 0.6} />
      <BigWord t={t} at={F(3, 0.55)} text="HER DAD" c="#FF6B6B" top={1180} size={150} />
    </AbsoluteFill>
  );
  const hi = t >= F(4, 0.4);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(4), C(960, 560, 1.8), C(960, 550, 2.0)]], t1)} tint="#3A5FC8" tintO={0.18}>
        <Board t={t} screen="">
          <Person x={850} y={985} look={ME} mood="sad" t={t} p={pose("think", { turn: 0.4 })} seed={1} />
          <Person x={1100} y={985} look={DAD} mood="cry" t={t} p={pose("holdBoth", { turn: -0.4, head: -6 })} flip seed={5} tear />
        </Board>
      </VFrame>
      {YT && <BigWord t={t} at={F(4, 0.1)} text="SAVE HIM?" c="#6BFFA6" top={420} size={140} />}
      {YT && <BigWord t={t} at={F(4, 0.5)} text="BUT FIRST..." c="#FFE14A" top={1000} size={120} />}
      {!YT && <div style={{ position: "absolute", left: 70, right: 70, top: 380, borderRadius: 40, background: "#FFFFFF", border: "10px solid #0B0E1A", transform: `scale(${Math.min(1, ease(t, S(4), S(4) + 0.3))}) rotate(-2deg)`, fontFamily: font, fontWeight: 900, overflow: "hidden" }}>
        <div style={{ padding: "18px 28px", fontSize: 36, color: "#0B0E1A", borderBottom: "4px solid #E8E8F0" }}>Top comment · Part 1</div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "22px 28px", background: hi ? "#FFF0A8" : "transparent" }}>
          <div style={{ flex: 1 }}><div style={{ fontSize: 30, color: "#8A90A8" }}>@idontknowimataloss</div><div style={{ fontSize: 52, color: "#D9434F", lineHeight: 1.1 }}>Save him but show him who you are first</div></div>
          <div style={{ fontSize: 40, color: "#E0245E" }}>♥ 384</div>
        </div>
      </div>}
      {hi && !YT && <BigWord t={t} at={F(4, 0.45)} text="YOU SAID IT" c="#FFE14A" top={1000} size={120} />}
    </AbsoluteFill>
  );
};

// 5-7: you stand up: "You're not fired." He goes white, then smiles way too wide
const Reveal: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [
    [0, C(960, 600, 1.5), C(960, 590, 1.6)],
    [S(6) - 0.1, C(1130, 500, 2.3), C(1130, 490, 2.5)],
    [S(7) - 0.1, C(1050, 520, 2.0), C(1050, 510, 2.2)],
  ], t1);
  const grin = t > S(6) + 1.4;
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} tint={t >= S(6) && !grin ? "#FFFFFF" : undefined} tintO={0.25}>
        <Board t={t} screen="">
          <Person x={850} y={985} look={ME} mood={t >= S(7) ? "worried" : "determined"} t={t} p={pose(t < S(6) ? "point" : "hips", { turn: 0.4 })} {...say(t, "YOU")} seed={1} />
          <Person x={1130} y={985} look={DAD} mood={t < S(6) ? "shocked" : grin ? "happy" : "nervous"} t={t} p={pose(t >= S(7) ? "hug" : t >= S(6) ? "stand" : "holdBoth", { turn: -0.4 })} flip {...say(t, "DAD")} seed={5} sweat={t >= S(6)} />
        </Board>
      </VFrame>
      {t < S(6) && <BigWord t={t} at={F(5, 0.5)} text="NOT FIRED" c="#6BFFA6" top={430} size={150} />}
      {t >= S(6) && t < S(7) && <BigWord t={t} at={S(6) + 0.3} text="WHITE" c="#FFFFFF" top={430} size={160} />}
      {t >= S(6) && t < S(7) && grin && <Label t={t} at={S(6) + 1.5} y={1250} text="WAY TOO WIDE" bg="#FFE14A" />}
      {t >= S(7) && <BigWord t={t} at={F(7, 0.55)} text="SON?!" c="#FF6B6B" top={430} size={180} />}
    </AbsoluteFill>
  );
};

// 8-11: next morning, Ella at your door, crying
const Door: React.FC<ShotProps> = ({ t, t1 }) => {
  const k = ease(t, 0.2, 1.6);
  const cam = cuts(t, [
    [0, C(960, 600, 1.42), C(960, 590, 1.55)],
    [S(9) - 0.1, C(820, 520, 2.1), C(820, 510, 2.3)],
    [S(10) - 0.1, C(980, 560, 1.7), C(980, 550, 1.85)],
    [S(11) - 0.1, C(820, 500, 2.4), C(820, 490, 2.6)],
  ], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Porch t={t} day>
          <Person x={1060} y={985} look={ME} mood={t >= S(10) ? "shocked" : "worried"} t={t} p={pose(t >= S(10) ? "facepalm" : "stand", { turn: -0.4 })} flip {...say(t, "YOU")} seed={1} />
          <Person x={380 + 440 * k} y={985} look={ELLA} mood={t >= S(11) ? "angry" : "cry"} t={t} p={k < 1 ? pose(walk(t), { turn: 0.4 }) : pose(t >= S(11) ? "point" : "phone", { turn: 0.4 })} {...say(t, "ELLA")} seed={3} tear={t < S(11)} />
        </Porch>
      </VFrame>
      {t < S(9) && <Label t={t} at={S(8) + 0.8} y={1250} text="ELLA · AT YOUR DOOR" bg="#F2B33D" />}
      {t >= S(9) && t < S(10) && <BigWord t={t} at={F(9, 0.45)} text="BILLIONAIRE" c="#6BFFA6" top={430} size={130} />}
      {t >= S(9) && t < S(10) && <BigWord t={t} at={F(9, 0.75)} text="DATE HIM" c="#FF6B6B" top={570} size={130} />}
      {t >= S(10) && t < S(11) && <BigWord t={t} at={S(10) + 0.5} text="ON HER" c="#FF6B6B" top={430} size={170} />}
      {t >= S(11) && <BigWord t={t} at={F(11, 0.3)} text="BOUGHT?" c="#FFE14A" top={430} size={150} />}
    </AbsoluteFill>
  );
};

// 12: the vote staged as beats (eyes: own1's moving ending vs a held two-shot): A on you, B on her, pull back to vote
const End: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [
      [0, C(1060, 500, 2.3), C(1060, 490, 2.45)],
      [F(12, 0.35), C(820, 500, 2.3), C(820, 490, 2.45)],
      [F(12, 0.62), C(940, 540, 1.6), C(940, 520, 1.75)],
    ], t1)}>
      <Porch t={t} day>
        <Person x={1060} y={985} look={ME} mood="worried" t={t} p={pose("shrug", { turn: -0.4 })} flip seed={1} />
        <Person x={820} y={985} look={ELLA} mood="cry" t={t} p={pose("holdBoth", { turn: 0.4, head: -6 })} seed={3} tear />
      </Porch>
    </VFrame>
    <Vote t={t} at={S(12) + 0.2} a={["TELL HER", "everything, right now"]} b={["FIRE HER DAD", "for real, in front of her"]} top={330} />
    <Follow t={t} at={F(12, 0.75)} text="+ Follow for Part 3" top={1430} />
  </AbsoluteFill>
);

const worth = (t: number) => 2400000000 * ease(t, 0.2, 1.6);
const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, recap: Recap, reveal: Reveal, porch: Door, end: End };
const Main: React.FC = () => (
  <VShell titles={{ recap: "PREVIOUSLY", porch: "NEXT MORNING" }} timeline={YT ? TLY : TL} name={YT ? "own2yt" : "own2"} shots={shots} colors={{ ELLA: "#F2B33D", DAD: "#9FD3F0", YOU: "#7FE3DD" }} bg="#1E2236"
    hud={(t) => <TopCounter t={t} label="WHAT I SECRETLY OWN" value={Math.round(worth(t))} moving={t > 0.2 && t < 1.6} c="#6BFFA6" />} />
);
// shortcut: a module-level card, set by each export before it renders; fine while each render shows one composition
export const Short: React.FC = () => { YT = false; HOOK = ["HE BEGGED THE NEW OWNER", "IT WAS ME"]; return <Main />; };
export const ShortYT: React.FC = () => { YT = true; HOOK = ["HE BEGGED THE NEW OWNER", "IT WAS ME"]; return <Main />; };
export const ShortFollow: React.FC = () => { YT = false; HOOK = ["THE BROKE KID", "IS HIS BOSS"]; return <Main />; };
