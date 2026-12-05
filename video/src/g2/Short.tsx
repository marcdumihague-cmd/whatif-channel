// GHOST Part 2 (1080x1920): the vote "show ur face" (@jakemurphyyea) honoured in full, and the series goes on.
// Beat map: Jace on stage in your mask (0) -> "You are." (3) -> catch-up over action (5-17) -> you take the mask off
// Jace, do the voice, unmask in front of everyone (19-27) -> 9M views, +1M subs, Zoe flirts (28-37) -> home: 200
// fans on the lawn, Jace posted your address, Mom at the door (38-48) -> A/B vote, both lead to more parts.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/ghost2/timeline.json";
import lips from "../../public/ghost2/lips.json";
import timelineYT from "../../public/ghost2yt/timeline.json";
import lipsYT from "../../public/ghost2yt/lips.json";
import timelineOld from "../../public/ghost2old/timeline.json";
import lipsOld from "../../public/ghost2old/lips.json";
import { ease } from "../ll/kit";
import { Person, pose, walk, Mood, MOM, extra, font, Layer, Grad, Bloom, Dust, rnd } from "../v2/kit";
import { lines, at, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { PlusMoney, TopCounter, BigWord, HookCard, Follow, PhoneCard, Bubble, Label, Vote } from "../v2/shortkit";
import { Cafeteria, LunchTable, Bedroom, Hallway, Street } from "../tw/sets";
import { ME, ZOE, JACE, DEV, Mask, MaskHeld } from "../gh/Short";



// yt = the YouTube cut: no comment vote (votes live on Instagram)
// hook = the first card (the trial-reel variant tests a stranger-first hook)
// vote = the end options (new: user 2026-12-05; old: kept to test which gets more comments)
const NEW_VOTE = { a: ["GO LIVE", "on the lawn · 5M watching"], b: ["BUY MOM A NEW HOUSE", "somewhere else · $250,000"] } as const;
const OLD_VOTE = { a: ["TELL MOM", "even the money"], b: ["HIDE AT ZOE'S", "tonight"] } as const;
const make = (TL: Timeline, lp: Parameters<typeof lines>[1], yt: boolean, hook: [string, string] = ["I SHOWED", "MY FACE"], vote: { a: readonly [string, string]; b: readonly [string, string] } = NEW_VOTE) => {
const { S, E, F, say } = lines(TL, lp);
// subscribers: 4.03M creeping up, +1M during the viral lines, then still climbing
const subs = (t: number) => Math.round(4030000 + t * 380 + 1000000 * ease(t, S(11), E(12)));
const Part: React.FC<{ t: number }> = ({ t }) => t > S(1) ? null : (
  <div style={{ position: "absolute", top: 300, left: 50, zIndex: 2, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 2</div>
);
const crowd = (t: number, mood: Mood, n = 3, x0 = 1260) => [...Array(n)].map((_, i) => (
  <Person key={i} x={x0 + i * 130} y={1094} look={extra(5 + i)} mood={mood} t={t} p={pose(mood === "shocked" ? "phone" : "sit", { turn: -0.4 })} flip shadow={false} seed={40 + i} s={0.95} />
));

// 0-1: the cafeteria. Jace in your mask, Zoe hypes the "unmasking"; the real GHOST watches
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(1000, 680, 1.5), C(1000, 670, 1.62)], [S(1) - 0.1, C(760, 520, 2.6), C(760, 510, 2.9)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)" tint="#FFC27A" tintO={0.1}>
        <Cafeteria t={t}>
          {crowd(t, "laugh", 2, 1330)}
          <LunchTable x={1300} y={985} />
          <Person x={1150} y={985} look={JACE} mood="smug" t={t} p={pose("cheer", { turn: -0.3 })} flip seed={9} face={<Mask />} />
          <Person x={970} y={985} look={ZOE} mood="love" t={t} p={pose("phone", { turn: 0.4 })} {...say(t, "ZOE")} seed={3} />
          <Person x={760} y={985} look={ME} mood={t < S(1) ? "deadpan" : "smug"} t={t} p={pose("hips", { turn: 0.5 })} lookX={0.7} seed={1} />
        </Cafeteria>
      </VFrame>
      <HookCard t={t} l1={hook[0]} l2={hook[1]} c="#F27BA8" until={S(1) - 0.1} top={390} />
      <Part t={t} />
      <Label t={t} at={S(1) + 0.3} y={1250} text="THE REAL GHOST" bg="#F4F6FA" />
    </AbsoluteFill>
  );
};

// 2-5: the catch-up, one place per line: you recording masked, Jace hugging Zoe in your mask, the threat, the vote
const Recap: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(3) - 0.05) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(860, 580, 2.0), C(860, 570, 2.3)]], t1)} tint="#5A6BFF" tintO={0.14}>
        <Bedroom t={t} clock="11:52" day="MON" night>
          <g transform="translate(1110 600)"><circle r={90} fill="none" stroke="#FFF6D8" strokeWidth={18} /><circle r={130} fill="#FFF6D8" opacity={0.12} /></g>
          <Person x={860} y={985} look={ME} mood="laugh" t={t} p={pose("cheer", { turn: 0.5 })} seed={1} face={<Mask />} />
        </Bedroom>
      </VFrame>
      <Label t={t} at={S(2) + 0.2} y={1250} text="GHOST = YOU" bg="#7FE3DD" />
    </AbsoluteFill>
  );
  if (t < S(4) - 0.05) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(960, 580, 1.8), C(960, 570, 2.0)]], t1)} filter="saturate(1.1)">
        <Street t={t} light="green">
          <Person x={900} y={985} look={ZOE} mood="love" t={t} p={pose("hug", { turn: 0.5 })} seed={3} />
          <Person x={1040} y={985} look={JACE} mood="smug" t={t} p={pose("hips", { turn: -0.5 })} flip seed={9} face={<Mask />} />
        </Street>
      </VFrame>
      <Label t={t} at={S(3) + 0.2} y={1250} text="JACE: FAKE GHOST" bg="#FF8A8A" />
    </AbsoluteFill>
  );
  if (t < S(5) - 0.05) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(900, 540, 2.4), C(900, 530, 2.7)]], t1)} filter="saturate(0.9)" tint="#7FA0FF" tintO={0.12}>
        <Hallway t={t}><Person x={900} y={985} look={ME} mood="worried" t={t} p={pose("phone", { turn: 0.3 })} lookY={0.6} seed={1} sweat /></Hallway>
      </VFrame>
      <PhoneCard t={t} at={S(4) + 0.1} title="Jace" top={480} glow="#FF8A8A">
        <div style={{ alignSelf: "flex-start", width: "70%", height: 300, borderRadius: 24, overflow: "hidden", background: "#2A2F4F" }}>
          <svg viewBox="-200 -260 400 300" style={{ width: "100%", height: "100%" }}><Person x={0} y={40} look={ME} mood="shocked" t={2} s={0.55} p={pose("holdUp")} hold={<MaskHeld />} shadow={false} /></svg>
        </div>
        <Bubble t={t} at={F(4, 0.45)}>Play along, or everyone sees your face.</Bubble>
      </PhoneCard>
    </AbsoluteFill>
  );
  const hi = t >= F(5, 0.35);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(900, 640, 1.6), C(900, 640, 1.8)]], t1)} tint="#3A5FC8" tintO={0.18}>
        <Bedroom t={t} clock="11:02" day="TUE" night>
          <Person x={900} y={985} look={ME} mood={hi ? "determined" : "nervous"} t={t} p={pose("phone", { turn: 0.3 })} lookY={0.4} seed={1} />
        </Bedroom>
      </VFrame>
      {yt ? <BigWord t={t} at={S(5) + 0.2} text="SHOW YOUR FACE" c="#FFE14A" top={420} size={110} /> :
      <div style={{ position: "absolute", left: 90, right: 90, top: 380, borderRadius: 40, background: "#FFFFFF", border: "10px solid #0B0E1A", transform: `scale(${Math.min(1, ease(t, S(5), S(5) + 0.3))}) rotate(-2deg)`, fontFamily: font, fontWeight: 900, overflow: "hidden" }}>
        <div style={{ padding: "18px 28px", fontSize: 36, color: "#0B0E1A", borderBottom: "4px solid #E8E8F0" }}>Top comment · Part 1</div>
        <div style={{ display: "flex", alignItems: "center", padding: "22px 28px", background: hi ? "#FFF0A8" : "transparent" }}>
          <div style={{ flex: 1 }}><div style={{ fontSize: 30, color: "#8A90A8" }}>@jakemurphyyea</div><div style={{ fontSize: 64, color: "#D9434F" }}>show ur face</div></div>
          <div style={{ fontSize: 40, color: "#E0245E" }}>♥ 1,297</div>
        </div>
      </div>}
      {hi && !yt && <BigWord t={t} at={F(5, 0.4)} text="1,297 AGREED" c="#FFE14A" top={1000} size={110} />}
    </AbsoluteFill>
  );
};

// 6-10: back in the cafeteria. You walk up, take the mask off Jace, do GHOST's intro, then unmask yourself
const Reveal: React.FC<ShotProps> = ({ t, t1 }) => {
  const w = ease(t, S(6), S(6) + 1.2);
  const youMasked = t >= S(8) - 0.3 && t < F(9, 0.55);
  const jaceMasked = t < S(8) - 0.3;
  const off = t >= F(9, 0.55);
  const cam = cuts(t, [[0, C(960, 600, 1.6)], [S(7) - 0.1, C(1150, 500, 2.8), C(1150, 490, 3.0)], [S(8) - 0.1, C(980, 560, 2.0)], [S(9) - 0.1, C(1000, 620, 1.5)], [F(9, 0.5), C(960, 500, 2.6), C(960, 490, 2.9)], [S(10) - 0.1, C(820, 500, 2.8), C(820, 490, 3.1)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)" tint="#FFC27A" tintO={0.1}>
        <Cafeteria t={t}>
          {crowd(t, t >= S(8) ? "shocked" : "laugh", 2, 1330)}
          <LunchTable x={1300} y={985} />
          <Person x={1150} y={985} look={JACE} mood={t < S(7) ? "smug" : "nervous"} t={t} p={pose(t < S(7) ? "cheer" : "shrug", { turn: -0.4 })} flip {...say(t, "JACE")} seed={9} sweat={!jaceMasked} face={jaceMasked ? <Mask /> : undefined} />
          <Person x={820} y={985} look={ZOE} mood={t >= S(10) ? "love" : t >= S(8) ? "shocked" : "happy"} t={t} p={pose(t >= S(9) ? "holdBoth" : "phone", { turn: 0.4 })} {...say(t, "ZOE")} seed={3} />
          <Person x={640 + w * 320} y={985} look={ME} mood={off ? "smug" : "determined"} t={t} p={w > 0 && w < 1 ? pose(walk(t), { turn: 0.5 }) : pose(youMasked ? "cheer" : off ? "holdUp" : "point", { turn: 0.5 })} {...say(t, "YOU")} seed={1} face={youMasked ? <Mask /> : undefined} hold={off ? <MaskHeld /> : undefined} />
        </Cafeteria>
      </VFrame>
      <Label t={t} at={S(8)} until={S(9) - 0.1} y={1250} text="GHOST'S INTRO" bg="#7FE3DD" />
      {off && t < S(10) && <BigWord t={t} at={F(9, 0.58)} text="UNMASKED" c="#FFE14A" top={420} size={140} />}
    </AbsoluteFill>
  );
};

// 11-13: the hallway, later. The clip on every phone, +1M subscribers, Zoe suddenly interested
const Viral: React.FC<ShotProps> = ({ t, t1 }) => {
  const views = Math.round(9000000 * Math.min(1, ease(t, S(11) + 0.3, E(11))));
  const cam = cuts(t, [[0, C(960, 580, 1.6), C(960, 570, 1.75)], [S(12) - 0.1, C(760, 520, 2.6), C(760, 510, 2.9)], [S(13) - 0.1, C(1080, 500, 2.8), C(1080, 490, 3.1)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)">
        <Hallway t={t}>
          {[0, 1].map((i) => <Person key={i} x={1250 + i * 120} y={985} look={extra(8 + i)} mood="shocked" t={t} p={pose("phone", { turn: -0.5 })} flip seed={30 + i} s={0.95} />)}
          <Person x={1080} y={985} look={ZOE} mood="love" t={t} p={pose(t >= S(13) ? "hug" : "phone", { turn: -0.5 })} flip {...say(t, "ZOE")} seed={3} />
          <Person x={760} y={985} look={DEV} mood={t < S(12) ? "shocked" : "laugh"} t={t} p={pose("phone", { turn: 0.5 })} {...say(t, "DEV")} seed={2} />
          <Person x={920} y={985} look={ME} mood={t < S(13) ? "smug" : "nervous"} t={t} p={pose({ turn: t < S(13) ? -0.5 : 0.5 })} flip={t < S(13)} seed={1} />
        </Hallway>
      </VFrame>
      {t < S(12) - 0.1 && <PhoneCard t={t} at={S(11) + 0.1} title="Trending" top={480}>
        <div style={{ height: 300, borderRadius: 24, background: "linear-gradient(#FFC27A, #E8935A)", overflow: "hidden" }}>
          <svg viewBox="-200 -260 400 300" style={{ width: "100%", height: "100%" }}><Person x={0} y={40} look={ME} mood="smug" t={1} s={0.55} p={pose("holdUp")} hold={<MaskHeld />} shadow={false} /></svg>
        </div>
        <div style={{ fontSize: 44, fontWeight: 900, color: "#0B0E1A" }}>GHOST UNMASKED IN SCHOOL</div>
        <div style={{ fontSize: 48, fontWeight: 900, color: "#D9434F" }}>{views.toLocaleString("en-US")} views</div>
      </PhoneCard>}
      <PlusMoney t={t} at={F(12, 0.5)} text="+1,000,000 SUBS" y={1430} />
      {t >= S(13) && <Label t={t} at={F(13, 0.3)} y={1250} text="SHE NOTICED YOU" bg="#F7A8C8" />}
    </AbsoluteFill>
  );
};

// your house at night: lawn, porch light, the front door (opens for Mom)
const Lawn: React.FC<{ t: number; door: number; children?: React.ReactNode }> = ({ t, door, children }) => (
  <>
    <Layer d={0.4} blur={1.4}>
      <Grad id="lawnSky" x={-200} y={0} w={2320} h={1000} from="#0B1030" to="#2D3470" />
      <circle cx={1500} cy={260} r={60} fill="#F4F0D8" /><Bloom x={1500} y={260} r={260} color="#C9D4FF" o={0.4} />
      {[...Array(30)].map((_, i) => <circle key={i} cx={rnd(i) * 2100 - 100} cy={rnd(i + 50) * 420} r={2 + rnd(i + 9) * 2} fill="#FFFFFF" opacity={0.5 + 0.5 * Math.sin(t * 2 + i)} />)}
      {[-100, 260, 1560, 1820].map((x, i) => <g key={x}><rect x={x} y={560} width={300} height={260} fill="#1E2450" /><polygon points={`${x - 20},560 ${x + 150},440 ${x + 320},560`} fill="#171C40" /><rect x={x + 110} y={620} width={70} height={60} fill="#FFD98A" opacity={i % 2 ? 0.8 : 0.25} /></g>)}
      <rect x={-200} y={800} width={2320} height={200} fill="#1C3A2A" />
    </Layer>
    <Layer>
      <rect x={-200} y={900} width={2320} height={200} fill="#2E5A3E" />
      <polygon points="560,470 960,250 1360,470" fill="#5A3A3A" stroke="#0B0E1A" strokeWidth={6} />
      <rect x={600} y={470} width={720} height={515} fill="#8A9AC8" stroke="#0B0E1A" strokeWidth={6} />
      {[680, 1120].map((x) => <g key={x}><rect x={x} y={560} width={120} height={110} fill="#FFD98A" stroke="#0B0E1A" strokeWidth={6} /><line x1={x + 60} y1={560} x2={x + 60} y2={670} stroke="#0B0E1A" strokeWidth={4} /></g>)}
      <rect x={890} y={700} width={140} height={285} fill="#2A1E18" />
      <rect x={890} y={700} width={140 * (1 - door * 0.85)} height={285} fill="#C8343F" stroke="#0B0E1A" strokeWidth={6} />
      <circle cx={1060} cy={690} r={14} fill="#FFE6A0" /><Bloom x={1060} y={690} r={200} color="#FFD98A" o={0.6} />
      <rect x={900} y={985} width={120} height={120} fill="#B8B2A8" />
      {children}
    </Layer>
    <Layer d={1.25} blur={4}><Dust t={t} n={8} o={0.25} color="#C9D4FF" /></Layer>
  </>
);
const Sign: React.FC<{ text: string; c: string; flip?: boolean }> = ({ text, c, flip }) => (
  <g transform="translate(0 -60) rotate(-6)"><line x1={0} y1={0} x2={0} y2={70} stroke="#6B4A2E" strokeWidth={8} /><rect x={-80} y={-70} width={160} height={70} rx={8} fill={c} stroke="#0B0E1A" strokeWidth={4} /><text x={0} y={-24} transform={flip ? "scale(-1 1)" : undefined} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={30} fill="#0B0E1A">{text}</text></g>
);
// 14-16: home. 200 fans on the lawn, Jace's post with your address, Mom opens the door
const Home: React.FC<ShotProps> = ({ t, t1 }) => {
  const w = ease(t, S(14), S(14) + 1.6);
  const door = ease(t, S(16) - 0.5, S(16));
  const cam = cuts(t, [[0, C(960, 600, 1.5), C(960, 590, 1.6)], [S(15) - 0.1, C(700, 540, 2.4)], [S(16) - 0.1, C(960, 580, 1.7)], [F(16, 0.35), C(960, 560, 2.4), C(960, 550, 2.6)]], t1);
  const fans: [number, string?][] = [[640, "GHOST!!"], [760], [1180, "MARRY ME"], [1290], [1390, "GHOST"]];
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.05)" tint="#5A6BFF" tintO={0.12}>
        <Lawn t={t} door={door}>
          {door > 0 && <Person x={960} y={985} look={MOM} mood="angry" t={t} p={pose("hips")} {...say(t, "MOM")} seed={6} />}
          {fans.map(([x, s], i) => <Person key={x} x={x + (t >= F(16, 0.35) ? (x > 960 ? 260 : -260) : 0)} y={1060} look={extra(10 + i)} mood="laugh" t={t} p={pose(s ? "holdUp" : i % 2 ? "cheer" : "phone", { turn: x < 960 ? 0.5 : -0.5 })} flip={x > 960} seed={50 + i} s={1.05} hold={s ? <Sign text={s} c={i % 2 ? "#F7A8C8" : "#FFE14A"} flip={x > 960} /> : undefined} />)}
          <Person x={400 + w * 180} y={1060} look={ME} mood={t < S(16) ? "shocked" : "worried"} t={t} p={w > 0 && w < 1 ? pose(walk(t), { turn: 0.5 }) : pose("phone", { turn: 0.5 })} seed={1} s={1.05} sweat={t >= S(15)} />
        </Lawn>
      </VFrame>
      <Label t={t} at={S(14) + 0.6} until={S(15) - 0.1} y={1250} text="200 FANS · YOUR HOUSE" bg="#FFE14A" />
      {t >= S(15) && t < S(16) - 0.1 && <PhoneCard t={t} at={S(15) + 0.05} title="Jace · story" top={480} glow="#FF8A8A">
        <div style={{ fontSize: 50, fontWeight: 900, color: "#0B0E1A", lineHeight: 1.15, marginTop: 30 }}>GHOST lives on Maple Street.</div>
        <div style={{ fontSize: 50, fontWeight: 900, color: "#D9434F" }}>Go say hi.</div>
        <div style={{ fontSize: 34, fontWeight: 800, color: "#6B7390", marginTop: 20 }}>Seen by 48,210</div>
      </PhoneCard>}
    </AbsoluteFill>
  );
};

// 17: the vote, over your face at the door
const End: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(900, 520, 2.6), C(900, 510, 2.9)]], t1)} tint="#5A6BFF" tintO={0.14}>
      <Lawn t={t} door={1}>
        <Person x={1060} y={985} look={MOM} mood="angry" t={t} p={pose("hips", { turn: -0.4 })} flip seed={6} />
        <Person x={880} y={1000} look={ME} mood="worried" t={t} p={pose("think", { turn: 0.3 })} seed={1} sweat />
      </Lawn>
    </VFrame>
    <Vote t={t} at={S(17) + 0.2} a={[...vote.a]} b={[...vote.b]} top={360} />
    <Follow t={t} at={F(17, 0.85)} text={yt ? "Subscribe for Part 3" : "+ Follow for Part 3"} top={690} />
  </AbsoluteFill>
);

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, recap: Recap, reveal: Reveal, viral: Viral, home: Home, end: End };
const Short: React.FC = () => (
  <VShell titles={{ recap: "PREVIOUSLY", viral: "6TH PERIOD", home: "THAT NIGHT" }} timeline={TL} name={yt ? "ghost2yt" : vote === OLD_VOTE ? "ghost2old" : "ghost2"} shots={shots} colors={{ ZOE: "#F7A8C8", YOU: "#7FE3DD", JACE: "#FF8A8A", DEV: "#8EE59B", MOM: "#FF9DB0" }} bg="#1E2A4A"
    hud={(t) => <TopCounter t={t} label="GHOST · SUBSCRIBERS" value={subs(t)} moving={t > S(11) && t < E(12)} unit="" />} />
);
return Short;
};
export const Short = make(timeline as Timeline, lips, false);
export const DURATION = (timeline as Timeline).duration;
export const ShortYT = make(timelineYT as Timeline, lipsYT, true);
export const ShortTrial = make(timeline as Timeline, lips, false, ["200 FANS", "AT MY HOUSE"]);
export const ShortOld = make(timelineOld as Timeline, lipsOld, false, undefined, OLD_VOTE);
export const ShortOldTrial = make(timelineOld as Timeline, lipsOld, false, ["200 FANS", "AT MY HOUSE"], OLD_VOTE);
export const DURATION_OLD = (timelineOld as Timeline).duration;
export const DURATION_YT = (timelineYT as Timeline).duration;
