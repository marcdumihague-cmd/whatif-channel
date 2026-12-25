// GHOST account, own series Part 3 (1080x1920): "My Crush's Dad Doesn't Know I Own His Company (Part 3)".
// The vote said B: fire her dad for real, in front of her. Built on the payoff-beat rule (playbook B, user feedback on
// own2): the firing is SHOWN slowly, his Part 1 insult comes back word for word, he pays in front of 400 phones (face
// drains, badge taken, his name falls off the door, he kneels, Ella turns on him), then a new problem: he goes on the news.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/own3/timeline.json";
import lips from "../../public/own3/lips.json";
import timelineYT from "../../public/own3yt/timeline.json";
import lipsYT from "../../public/own3yt/lips.json";
import { ease } from "../ll/kit";
import { Person, pose, walk, font, Layer, Grad, Bloom, Shafts, Dust, extra, HOST, Look, Pose } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell, LongCtx } from "../v2/vertical";
import { TopCounter, BigWord, HookCard, Follow, Label, Vote } from "../v2/shortkit";
import { T, Crowd, LivingRoom, Couch } from "../tw/sets";
import { LawOffice } from "../me/sets";
import { ME, ELLA, DAD, LAWYER, Porch, Will } from "../ow/Short";

const TL = timeline as Timeline, TLY = timelineYT as Timeline;
const IG = lines(TL, lips), YTL = lines(TLY, lipsYT);
// shortcut: module-level cut switch (YT = the TikTok/YouTube cut, no vote card), set by each export before it renders; fine while each render shows one composition
let YT = false;
const cur = () => (YT ? YTL : IG);
const S = (i: number) => cur().S(i), F = (i: number, k: number) => cur().F(i, k);
const say = (t: number, who: string) => cur().say(t, who);
export const DURATION = TL.duration, DURATION_YT = TLY.duration;

// on both knees, hands clasped up: shins flat on the floor behind him (checked in a test still: reads as kneeling)
export const KNEEL: Partial<Pose> = { y: 106, hL: 6, kL: -100, hR: 14, kR: -104, aL: 30, eL: -140, aR: 30, eR: -140, head: 12, lean: -4 };
// his face drains: skin slides toward a grey-green paper white
const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mixC = (a: string, b: string, k: number) => "#" + hex(a).map((v, i) => Math.round(v + (hex(b)[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, "0")).join("");
export const pale = (k: number): Look => ({ ...DAD, skin: mixC(DAD.skin, "#DCDCCB", k) });
export const GUARD: Look = { ...HOST, skin: "#6E4A36", hair: "#17131A", hairStyle: "buzz", top: "#15161F", under: "#2A2D3C", glasses: true, tall: 1.1 };

const Badge: React.FC = () => (
  <g transform="rotate(-8)"><rect x={-34} y={-46} width={68} height={92} rx={8} fill="#FFFFFF" stroke="#0B0E1A" strokeWidth={4} /><rect x={-34} y={-46} width={68} height={22} rx={6} fill="#2FA39B" /><circle cx={0} cy={2} r={14} fill="#E9B694" /><rect x={-22} y={22} width={44} height={7} rx={3} fill="#3A3F52" /></g>
);
const Box: React.FC = () => (
  <g transform="translate(-60 -20)"><rect x={-90} y={-60} width={180} height={110} rx={4} fill="#C9A26A" stroke="#8A6A3A" strokeWidth={4} /><path d="M -60 -60 L -40 -110 M 10 -60 L 30 -120" stroke="#5FA86A" strokeWidth={10} strokeLinecap="round" /><rect x={-20} y={-100} width={46} height={46} rx={4} fill="#F7F3EA" stroke="#0B0E1A" strokeWidth={3} transform="rotate(12)" /></g>
);

// the open office: windows (no wall sign: the counter covers the top and it showed as a cut-off "ORS"), desks with workers in the back; in front, the corner office door with
// a name plate right behind Dad (kit cameras clamp x to <= 1920 - 960/zoom, so it sits at x 1000-1250) (on: slides in, fall: drops to the floor), drawn in the main layer so it stays where the camera points;
// crowd: the whole floor standing behind you with phones up (the vertical frame is ~430 px of world wide, so they
// stand between x 560-1500 on a deeper floor, heads level with the cast)
export const Office: React.FC<{ t: number; children?: React.ReactNode; on?: number; fall?: number; crowd?: boolean; mood?: "shocked" | "neutral" | "laugh" }> = ({ t, children, on = 0, fall = 0, crowd, mood = "shocked" }) => (
  <>
    <Layer d={0.5} blur={1.8}>
      <Grad id="oW" x={-200} y={0} w={2320} h={1000} from="#DDE3EE" to="#C3CBDA" />
      {[-120, 300, 720].map((x) => <g key={x}><rect x={x} y={90} width={360} height={430} fill="#5E86C8" /><Grad id={`oc${x}`} x={x + 10} y={100} w={340} h={410} from="#7FA6E0" to="#D4E2F6" />{[0, 1, 2, 3].map((i) => <rect key={i} x={x + 20 + i * 82} y={300 + (i % 2) * 60} width={60} height={210 - (i % 2) * 60} fill="#5A6E98" />)}</g>)}
      <Shafts x={-120} y={90} w={1200} h={800} skew={-260} t={t} o={0.16} />
    </Layer>
    <Layer d={0.8} blur={0.6}>
      {!crowd && [80, 420, 760].map((x, i) => <g key={x}><Person x={x} y={860} s={0.72} look={extra(i * 2 + 1)} mood={mood === "laugh" ? "nervous" : "neutral"} t={t} p={pose("write")} seed={30 + i} shadow={false} cut={760} /><rect x={x - 170} y={740} width={340} height={30} rx={6} fill="#F7F3EA" /><rect x={x - 150} y={770} width={300} height={110} fill="#B9C2D2" /><rect x={x - 70} y={650} width={140} height={90} rx={6} fill="#20264A" /><rect x={x - 60} y={660} width={120} height={68} rx={4} fill="#4BA7B8" /></g>)}
    </Layer>
    <Layer>
      <Grad id="oF" x={-200} y={780} w={2320} h={320} from="#A3ABBE" to="#5E667A" />
      {/* the glass corner office and its door */}
      <rect x={940} y={140} width={1100} height={660} fill="#A9C4DE" opacity={0.6} /><rect x={940} y={140} width={16} height={660} fill="#5A6478" /><rect x={940} y={140} width={1100} height={16} fill="#5A6478" />
      <rect x={1000} y={380} width={250} height={420} rx={6} fill="#8FB0D0" stroke="#5A6478" strokeWidth={10} /><rect x={1210} y={570} width={14} height={60} rx={6} fill="#3A3F52" />
      {on > 0 && (() => {
        const y = 330 + fall * 470 - Math.sin(fall * Math.PI) * 60, k = Math.min(1, on);
        return <g transform={`translate(${1125 + fall * 90} ${y}) rotate(${fall * 150}) scale(${0.6 + 0.4 * k})`} opacity={k}><rect x={-150} y={-38} width={300} height={76} rx={10} fill="#E8C060" stroke="#0B0E1A" strokeWidth={5} /><T x={0} y={13} s={36} w={900} c="#0B0E1A" ls={3}>RICK DAWSON</T></g>;
      })()}
      {crowd && <Crowd t={t} n={8} x0={540} x1={1520} y={830} s={0.7} phones seed={2} mood={mood} />}
      {children}
    </Layer>
    <Layer d={1.25} blur={4}><Dust t={t} n={8} o={0.2} /></Layer>
  </>
);

// the news on the TV: a red BREAKING bar and Dad at a microphone
const News: React.FC<{ t: number; talk: ReturnType<typeof say> }> = ({ t, talk }) => (
  <g>
    <rect width={660} height={374} fill="#2A3A6A" /><rect y={250} width={660} height={124} fill="#C8343F" />
    <Person x={330} y={470} s={0.75} look={pale(0.4)} mood="angry" t={t} p={pose("point")} seed={5} {...talk} shadow={false} sweat />
    <rect x={250} y={250} width={30} height={90} rx={10} fill="#11131E" /><circle cx={265} cy={246} r={22} fill="#11131E" />
    <rect y={292} width={660} height={82} fill="#C8343F" /><T x={330} y={346} s={40} w={900} c="#FFFFFF" ls={2}>FIRED BY A KID</T>
    <rect x={14} y={14} width={150} height={44} rx={6} fill="#C8343F" /><T x={89} y={46} s={26} w={300} c="#FFFFFF" ls={2}>LIVE</T>
  </g>
);

let HOOK: [string, string] = ["I FIRED MY CRUSH'S DAD", "IN FRONT OF HER"];
// 0-1: he's on his knees in the middle of the office, phones up all around, you standing over him
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [
    [0, C(930, 660, 1.3), C(930, 640, 1.42)],
    [S(1) - 0.1, C(1000, 620, 1.1), C(1000, 610, 1.18)],
  ], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Office t={t} crowd>
          <Person x={690} y={985} s={0.95} look={ELLA} mood="cry" t={t} p={pose("holdBoth", { turn: 0.4, head: -8 })} seed={3} tear />
          <Person x={880} y={985} look={ME} mood="determined" t={t} p={pose("hips", { turn: 0.4 })} seed={1} />
          <Person x={1150} y={985} look={pale(0.8)} mood="cry" t={t} p={pose(KNEEL, { turn: -0.4 })} flip {...say(t, "DAD")} seed={5} sweat tear />
        </Office>
      </VFrame>
      <HookCard t={t} l1={HOOK[0]} l2={HOOK[1]} c="#FF6B6B" until={S(1) - 0.1} top={1130} />
      {!React.useContext(LongCtx).on && <div style={{ position: "absolute", top: 1020, left: 50, zIndex: 3, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)", display: t > S(1) - 0.1 ? "none" : "block" }}>PART 3</div>}
      {t >= S(1) && <BigWord t={t} at={F(1, 0.4)} text="IN FRONT OF" c="#FFFFFF" top={420} size={120} />}
      {t >= S(1) && <BigWord t={t} at={F(1, 0.6)} text="EVERYONE" c="#FF6B6B" top={560} size={150} />}
      {t >= S(1) && <Label t={t} at={S(1) + 0.3} y={1250} text="HER DAD · ON HIS KNEES" bg="#FFE14A" />}
    </AbsoluteFill>
  );
};

// 2-4: recap: the will, Dad whispering to Ella on the porch, your vote
const Recap: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(3)) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(960, 600, 1.42), C(960, 580, 1.62)]], t1)}>
        <LawOffice t={t}>
          <Person x={1110} y={985} look={LAWYER} mood="deadpan" t={t} p={pose("hold", { turn: -0.4 })} flip seed={12} />
          <Person x={840} y={985} look={ME} mood={t > S(2) + 1 ? "smug" : "neutral"} t={t} p={pose(t > S(2) + 1 ? "cheer" : "stand", { turn: 0.4 })} seed={1} />
        </LawOffice>
      </VFrame>
      <Will t={t} at={S(2) + 0.3} />
      <Label t={t} at={F(2, 0.5)} y={1250} text="$2.4 BILLION · SECRET" bg="#6BFFA6" />
    </AbsoluteFill>
  );
  if (t < S(4)) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(3), C(950, 560, 1.8), C(950, 545, 2.0)], [F(3, 0.55), C(820, 520, 2.3), C(820, 505, 2.5)]], t1)}>
        <Porch t={t}>
          <Person x={1080} y={985} look={DAD} mood="smug" t={t} p={pose("point", { turn: -0.4, lean: -6 })} flip seed={5} />
          <Person x={820} y={985} look={ELLA} mood="cry" t={t} p={pose("holdBoth", { turn: 0.4, head: -8 })} seed={3} tear />
        </Porch>
      </VFrame>
      <Label t={t} at={F(3, 0.3)} y={1250} text="DATE HIM · OR WE LOSE THE HOUSE" bg="#FF6B6B" />
    </AbsoluteFill>
  );
  const k = ease(t, S(4) + 0.2, S(4) + 1.2), bar = (n: number) => `${Math.round((n / 761) * 100 * k)}%`;
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(4), C(960, 560, 1.6), C(960, 545, 1.8)]], t1)} tint="#3A5FC8" tintO={0.18}>
        <Porch t={t}>
          <Person x={1080} y={985} look={DAD} mood="happy" t={t} p={pose("hips", { turn: -0.4 })} flip seed={5} />
          <Person x={820} y={985} look={ELLA} mood="sad" t={t} p={pose("slump", { turn: 0.4 })} seed={3} />
        </Porch>
      </VFrame>
      {!YT && <div style={{ position: "absolute", left: 70, right: 70, top: 380, borderRadius: 40, background: "#FFFFFF", border: "10px solid #0B0E1A", transform: `scale(${Math.min(1, ease(t, S(4), S(4) + 0.3))}) rotate(-2deg)`, fontFamily: font, fontWeight: 900, padding: "24px 30px" }}>
        <div style={{ fontSize: 38, color: "#6B7390" }}>YOUR VOTE · PART 2</div>
        {([["A  TELL HER", 551, "#9FD3F0"], ["B  FIRE HIM", 761, "#FF6B6B"]] as const).map(([l, n, c]) => (
          <div key={l} style={{ marginTop: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 50, color: "#0B0E1A" }}><span>{l}</span><span>{Math.round(n * k)}</span></div>
            <div style={{ height: 34, borderRadius: 17, background: "#E8E8F0" }}><div style={{ width: bar(n), height: 34, borderRadius: 17, background: c }} /></div>
          </div>
        ))}
      </div>}
      {YT && <BigWord t={t} at={S(4) + 0.1} text="FOR REAL." c="#FFE14A" top={420} size={150} />}
      {t > S(4) + 1.2 && <BigWord t={t} at={S(4) + 1.2} text="FIRE HIM" c="#FF6B6B" top={1000} size={150} />}
    </AbsoluteFill>
  );
};

// 5-7: Monday: he struts in with a coffee, brags to the workers, screws his name onto the corner office
const Strut: React.FC<ShotProps> = ({ t, t1 }) => {
  const k = ease(t, S(5), S(5) + 2.2);
  const cam = cuts(t, [
    [S(5), C(700, 560, 1.5), C(900, 545, 1.6)],
    [S(6) - 0.1, C(980, 500, 2.2), C(980, 490, 2.4)],
    [S(7) - 0.1, C(1060, 470, 2.2), C(1080, 440, 2.4)],
  ], t1);
  const x = t < S(7) ? 300 + 600 * k : 900 + 140 * ease(t, S(7), S(7) + 1);
  const moving = (t < S(7) && k < 1) || (t >= S(7) && t < S(7) + 1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Office t={t} on={ease(t, S(7) + 1, S(7) + 1.4)} mood={t >= S(6) ? "laugh" : "neutral"}>
          <Person x={x} y={985} look={DAD} mood={t >= S(6) && t < S(7) ? "smug" : "happy"} t={t}
            p={moving ? pose(walk(t), { turn: 0.4 }) : t < S(7) ? pose("hips", { turn: 0.4 }) : pose("reach", { aR: 150, eR: 10, turn: 0.4 })} {...say(t, "DAD")} seed={5}
            hold={t < S(7) ? <g><rect x={-18} y={-40} width={36} height={48} rx={6} fill="#F7F3EA" stroke="#0B0E1A" strokeWidth={3} /><rect x={-18} y={-30} width={36} height={12} fill="#6A4A3A" /></g> : undefined} />
        </Office>
      </VFrame>
      {t < S(6) && <Label t={t} at={S(5) + 0.6} y={1250} text="MONDAY · HIS FIRST DAY AS 'FAMILY'" bg="#FFE14A" />}
      {t >= S(6) && t < S(7) && <BigWord t={t} at={F(6, 0.6)} text="UNTOUCHABLE" c="#FFE14A" top={430} size={120} />}
      {t >= S(7) && <BigWord t={t} at={S(7) + 1.2} text="HIS OFFICE?" c="#FFFFFF" top={1330} size={140} />}
    </AbsoluteFill>
  );
};

// 8-11: everyone gathered; he plays family; your callback; the firing, his face draining in close-up
const Meeting: React.FC<ShotProps> = ({ t, t1 }) => {
  const k = ease(t, S(8), S(8) + 1.8);
  const cam = cuts(t, [
    [S(8), C(960, 560, 1.4), C(960, 545, 1.5)],
    [S(9) - 0.1, C(1060, 520, 2.0), C(1060, 505, 2.2)],
    [S(10) - 0.1, C(830, 500, 2.4), C(830, 485, 2.6)],
    [S(11) - 0.1, C(830, 500, 2.4), C(830, 490, 2.5)],
    [F(11, 0.62), C(1120, 470, 2.9), C(1120, 455, 3.2)],
  ], t1);
  const fired = t >= F(11, 0.62), drain = ease(t, F(11, 0.66), F(11, 0.66) + 1.6);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} tint={fired ? "#FFFFFF" : undefined} tintO={fired ? 0.2 * (1 - drain) : 0}>
        <Office t={t} crowd on={1} mood={fired ? "shocked" : "neutral"}>
          <Person x={640} y={985} s={0.95} look={ELLA} mood={fired ? "shocked" : "worried"} t={t} p={pose(fired ? "holdBoth" : "stand", { turn: 0.4 })} seed={3} />
          <Person x={t < S(9) ? 300 + 530 * k : 830} y={985} look={ME} mood={t >= S(10) ? "determined" : "neutral"} t={t}
            p={t < S(9) && k < 1 ? pose(walk(t), { turn: 0.4 }) : t >= S(11) ? pose("point", { turn: 0.4 }) : pose(t >= S(10) ? "hips" : "stand", { turn: 0.4 })} {...say(t, "YOU")} seed={1} />
          <Person x={1120} y={985} look={pale(drain)} mood={fired ? "shocked" : t >= S(9) ? "happy" : "smug"} t={t}
            p={pose(fired ? "slump" : t >= S(9) && t < S(10) ? "hug" : "hips", { turn: -0.4 })} flip {...say(t, "DAD")} seed={5} sweat={fired} />
        </Office>
      </VFrame>
      {t < S(9) && <Label t={t} at={S(8) + 0.5} y={1250} text="400 WORKERS · AND ELLA" bg="#F2B33D" />}
      {t >= S(9) && t < S(10) && <BigWord t={t} at={F(9, 0.5)} text="FAMILY" c="#FFE14A" top={1330} size={160} />}
      {t >= S(10) && t < S(11) && (
        <div style={{ position: "absolute", left: 80, right: 80, top: 380, padding: "22px 30px", borderRadius: 30, background: "#FBF4E2", border: "8px solid #0B0E1A", fontFamily: font, fontWeight: 900, transform: `scale(${Math.min(1, ease(t, S(10), S(10) + 0.3))}) rotate(2deg)` }}>
          <div style={{ fontSize: 34, color: "#8A6A4C", letterSpacing: 3 }}>PART 1 · HIS PORCH</div>
          <div style={{ fontSize: 56, color: "#0B0E1A", lineHeight: 1.15 }}>"Kid, you can't even afford her dinner."</div>
        </div>
      )}
      {t >= S(11) && !fired && <BigWord t={t} at={F(11, 0.3)} text="I CAN" c="#6BFFA6" top={430} size={160} />}
      {fired && <BigWord t={t} at={F(11, 0.64)} text="FIRED" c="#FF6B6B" top={1290} size={220} />}
    </AbsoluteFill>
  );
};

// 12-15: the badge taken, the name plate falls; he kneels to Ella; she turns her back; he walks out past the phones
const Payoff: React.FC<ShotProps> = ({ t, t1 }) => {
  const taken = t >= F(12, 0.32), plate = ease(t, F(12, 0.58), F(12, 0.58) + 1.4);
  const cam = cuts(t, [
    [S(12), C(1100, 500, 2.2), C(1100, 490, 2.4)],
    [F(12, 0.55), C(1120, 500, 2.0), C(1120, 520, 2.1)],
    [S(13) - 0.1, C(830, 680, 1.55), C(830, 660, 1.7)],
    [S(14) - 0.1, C(700, 500, 2.5), C(700, 485, 2.7)],
    [S(15) - 0.1, C(960, 560, 1.35), C(960, 550, 1.4)],
  ], t1);
  const out = ease(t, S(15), t1);
  const dadX = t < S(13) ? 1120 : t < S(15) ? 940 : 940 + 320 * out;
  const dadP = t < S(13) ? pose(taken ? "slump" : "reach", { turn: 0.4 }) : t < S(15) ? pose(KNEEL, { turn: -0.4 }) : pose(walk(t, 0.7), "holdBoth", { turn: 0.4, head: -14 });
  const ellaTurned = t >= F(14, 0.55);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Office t={t} crowd on={1} fall={plate} mood={t >= S(15) ? "laugh" : "shocked"}>
          {t < S(15) && <Person x={t < S(13) ? 380 : 560} y={985} look={ME} mood="determined" t={t} p={pose("hips", { turn: 0.4 })} seed={1} />}
          <Person x={t < S(13) ? 640 : 700} y={985} s={0.95} look={ELLA} mood={t >= S(14) ? "angry" : "sad"} t={t} p={pose(t >= S(14) && !ellaTurned ? "point" : "holdBoth", { turn: ellaTurned ? -0.5 : 0.4 })} flip={ellaTurned} {...say(t, "ELLA")} seed={3} tear={t >= S(13)} />
          <Person x={dadX} y={985} look={pale(1)} mood={t >= S(14) ? "cry" : "shocked"} t={t} p={dadP} flip={t >= S(13) && t < S(15)} {...say(t, "DAD")} seed={5} sweat tear={t >= S(13)}
            hold={t < S(12) + 0.1 || !taken ? <Badge /> : t >= S(15) ? <Box /> : undefined} />
          {t < S(13) && <Person x={1330} y={985} look={GUARD} mood="deadpan" t={t} p={pose(taken ? "holdUp" : "reach", { turn: -0.4 })} flip seed={9} hold={taken ? <Badge /> : undefined} />}
        </Office>
      </VFrame>
      {t < F(12, 0.55) && taken && <BigWord t={t} at={F(12, 0.34)} text="BADGE" c="#FFFFFF" top={430} size={160} />}
      {t >= F(12, 0.55) && t < S(13) && <BigWord t={t} at={F(12, 0.72)} text="NAME OFF" c="#FF6B6B" top={1330} size={150} />}
      {t >= S(13) && t < S(14) && <BigWord t={t} at={F(13, 0.4)} text="BEGGING" c="#FFE14A" top={430} size={150} />}
      {t >= S(14) && t < S(15) && <BigWord t={t} at={F(14, 0.5)} text="USED" c="#FF6B6B" top={430} size={200} />}
      {t >= S(15) && <BigWord t={t} at={F(15, 0.55)} text="400 PHONES" c="#FFFFFF" top={430} size={140} />}
    </AbsoluteFill>
  );
};

// 16-17: that night, on your couch: he's on TV
const Night: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [
    [S(16), C(960, 560, 1.4), C(1100, 520, 1.6)],
    [S(17) - 0.1, C(1390, 420, 2.4), C(1390, 410, 2.6)],
  ], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <LivingRoom t={t} tv={<News t={t} talk={say(t, "DAD")} />}>
          <Couch x={760} y={990} />
          <Person x={760} y={985} look={ME} mood={t >= S(17) ? "shocked" : "happy"} t={t} p={pose(t >= S(17) ? "facepalm" : "sit", { turn: 0.3 })} seed={1} cut={t >= S(17) ? undefined : 900} />
        </LivingRoom>
      </VFrame>
      {t < S(17) && <Label t={t} at={S(16) + 0.5} y={1250} text="THAT NIGHT · THE NEWS" bg="#FF6B6B" />}
      {t >= S(17) && <BigWord t={t} at={F(17, 0.7)} text="WHERE'S IT FROM?" c="#FFE14A" top={1150} size={110} />}
    </AbsoluteFill>
  );
};

// 18: the vote: A on the TV, B on your phone with Ella's name, then pull back
const End: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [
      [0, C(1390, 420, 2.3), C(1390, 410, 2.45)],
      [F(18, 0.35), C(820, 560, 2.2), C(820, 545, 2.35)],
      [F(18, 0.62), C(1000, 540, 1.4), C(1000, 525, 1.5)],
    ], t1)}>
      <LivingRoom t={t} tv={<News t={t} talk={{ talk: false }} />}>
        <Couch x={760} y={990} />
        <Person x={820} y={985} look={ME} mood="worried" t={t} p={pose("phone", { turn: 0.3 })} seed={1}
          hold={<g transform="rotate(-10)"><rect x={-24} y={-46} width={48} height={86} rx={8} fill="#1B1E2B" /><rect x={-19} y={-40} width={38} height={70} rx={4} fill="#F2B33D" /></g>} />
      </LivingRoom>
    </VFrame>
    <Vote t={t} at={S(18) + 0.2} a={["GO ON TV", "and tell your side"]} b={["FIND ELLA", "first"]} top={330} />
    <Follow t={t} at={F(18, 0.75)} text="+ Follow for Part 4" top={1430} />
  </AbsoluteFill>
);

const worth = (t: number) => 2400000000 * ease(t, 0.2, 1.6);
const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, recap: Recap, office: Strut, meeting: Meeting, payoff: Payoff, news: Night, end: End };
const Main: React.FC = () => (
  <VShell titles={{ recap: "PREVIOUSLY", office: "MONDAY", news: "THAT NIGHT" }} timeline={YT ? TLY : TL} name={YT ? "own3yt" : "own3"} shots={shots} colors={{ ELLA: "#F2B33D", DAD: "#9FD3F0", YOU: "#7FE3DD" }} bg="#1E2236"
    hud={(t) => <TopCounter t={t} label="WHAT I SECRETLY OWN" value={Math.round(worth(t))} moving={t > 0.2 && t < 1.6} c="#6BFFA6" />} />
);
// shortcut: a module-level card, set by each export before it renders; fine while each render shows one composition
export const ShortYT: React.FC = () => { YT = true; HOOK = ["I FIRED MY CRUSH'S DAD", "IN FRONT OF HER"]; return <Main />; };
export const Short: React.FC = () => { YT = false; HOOK = ["I FIRED MY CRUSH'S DAD", "IN FRONT OF HER"]; return <Main />; };
export const ShortFollow: React.FC = () => { YT = false; HOOK = ["YOU VOTED: FIRE HIM", "SO I DID"]; return <Main />; };
// extra trials (user, 2026-12-19: post 3-5 trials): same video, a different frame-1 card each, to test hooks
export const ShortB: React.FC = () => { YT = false; HOOK = ["HER DAD CALLED ME BROKE", "SO I FIRED HIM"]; return <Main />; };
export const ShortC: React.FC = () => { YT = false; HOOK = ["HE BEGGED ON HIS KNEES", "400 PEOPLE WATCHED"]; return <Main />; };
