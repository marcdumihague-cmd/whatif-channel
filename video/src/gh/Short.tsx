// Series Short: "My Crush Doesn't Know I'm Her Favorite YouTuber (Part 1)" (1080x1920, full screen). Built on
// youtube/playbook.md: frame 1 = Zoe obsessed with GHOST while GHOST stands next to her, PART badge + text hook;
// a new place every few seconds (cafeteria, bedroom, hallway, school front, lockers); no end card.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/ghost1/timeline.json";
import lips from "../../public/ghost1/lips.json";
import timelineYT from "../../public/ghost1yt/timeline.json";
import lipsYT from "../../public/ghost1yt/lips.json";
import { ease } from "../ll/kit";
import { Person, pose, walk, Mood, Look, YOU, MOM, extra, font, World, Layer } from "../v2/kit";
import { lines, at, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell, LongCtx } from "../v2/vertical";
import { PlusMoney, TopCounter, BigWord, HookCard, Follow, PhoneCard, Bubble, Label } from "../v2/shortkit";
import { Cafeteria, LunchTable, Bedroom, Hallway, Street } from "../tw/sets";


export const ME: Look = { ...YOU, top: "#2E3F73" };
export const ZOE: Look = { ...extra(2), hair: "#E9C46A", hairStyle: "pony", top: "#F27BA8", outfit: "jacket", under: "#FFF1F6", lashes: true, skin: "#F2C4A4", iris: "#4F86C6", pants: "#2B2F45", shoes: "#F2F4F8" };
export const JACE: Look = { ...extra(4), hair: "#3A2418", hairStyle: "slick", top: "#C8343F", outfit: "jacket", under: "#F2F4F8", skin: "#D9A07A", tall: 1.07, pants: "#2E3550", iris: "#6B4A2E" };
export const DEV: Look = { ...extra(1), hair: "#1D1614", hairStyle: "buzz", top: "#3BA55C", outfit: "hoodie", skin: "#8A5A40", glasses: true, iris: "#6B4A2E" };

// GHOST's mask: white, two black slits; drawn over the head (Person `face`)
export const Mask: React.FC = () => (
  <g>
    <path d="M -70 -8 C -100 -8 -100 4 -112 10 M 70 -8 C 100 -8 100 4 112 10" stroke="#1B1E2B" strokeWidth={6} fill="none" />
    <ellipse cx={0} cy={6} rx={66} ry={76} fill="#F4F6FA" stroke="#B9C0CE" strokeWidth={4} />
    <path d="M -50 -12 L -14 -2 L -18 8 L -48 0 Z M 50 -12 L 14 -2 L 18 8 L 48 0 Z" fill="#1B1E2B" />
    <path d="M -12 44 Q 0 50 12 44" stroke="#B9C0CE" strokeWidth={5} fill="none" strokeLinecap="round" />
  </g>
);
export const MaskHeld: React.FC = () => <g transform="translate(0 -40) scale(0.55)"><Mask /></g>;
// yt = the YouTube cut: no comment vote (votes live on Instagram)
const make = (TL: Timeline, lp: Parameters<typeof lines>[1], yt: boolean) => {
const { S, E, F, say } = lines(TL, lp);
const subs = (t: number) => Math.round(4012000 + t * 420);
const Part: React.FC<{ t: number }> = ({ t }) => React.useContext(LongCtx).on || t > S(1) ? null : (
  <div style={{ position: "absolute", top: 300, left: 50, zIndex: 2, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 1</div>
);
// GHOST's video, as it looks on a phone (an inline SVG thumbnail)
const GhostVideo: React.FC<{ title: string }> = ({ title }) => (
  <>
    <div style={{ height: 380, borderRadius: 24, background: "linear-gradient(#2A2F4F, #0B0E1A)", overflow: "hidden", position: "relative" }}>
      <svg viewBox="-200 -260 400 300" style={{ width: "100%", height: "100%" }}><Person x={0} y={40} look={ME} mood="happy" t={1} s={0.55} p={pose("cheer")} face={<Mask />} shadow={false} /></svg>
      <div style={{ position: "absolute", left: 16, bottom: 14, padding: "4px 14px", borderRadius: 10, background: "#E33", color: "#FFF", fontWeight: 900, fontSize: 30 }}>NEW</div>
    </div>
    <div style={{ fontSize: 40, fontWeight: 900, color: "#0B0E1A", lineHeight: 1.15 }}>{title}</div>
    <div style={{ fontSize: 34, fontWeight: 800, color: "#6B7390" }}>GHOST · 4.1M subscribers</div>
  </>
);

// 0-3: cafeteria. Zoe sends you away, watches GHOST; you are GHOST, holding a tray
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(960, 680, 1.5), C(960, 670, 1.62)], [S(1) - 0.1, C(1080, 560, 2.6)], [S(3) - 0.1, C(760, 520, 2.6), C(760, 510, 2.9)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)" tint="#FFC27A" tintO={0.1}>
        <Cafeteria t={t}>
          <Person x={1260} y={1094} look={extra(6)} mood={t < S(1) ? "laugh" : "happy"} t={t} p={pose("sit", { turn: -0.4 })} flip shadow={false} seed={21} />
          <Person x={1080} y={1094} look={ZOE} mood={at<Mood>(t, [[0, "deadpan"], [S(1), "love"]])} t={t} p={pose(t < S(1) ? "point" : "phone", { turn: -0.4 })} flip shadow={false} {...say(t, "ZOE")} seed={3} />
          <LunchTable x={1100} y={985} />
          <Person x={760} y={985} look={ME} mood={at<Mood>(t, [[0, "sad"], [S(3), "smug"]])} t={t} p={pose("holdBoth", { turn: 0.5 })} lookX={0.7} seed={1} hold={<g transform="translate(-60 -40)"><rect x={-90} y={-14} width={180} height={18} rx={6} fill="#C9CED8" stroke="#0B0E1A" strokeWidth={3} /><circle cx={-30} cy={-24} r={18} fill="#E8B04A" /><rect x={20} y={-40} width={30} height={30} rx={4} fill="#D9434F" /></g>} />
        </Cafeteria>
      </VFrame>
      <HookCard t={t} l1="MY CRUSH IS MY" l2="BIGGEST FAN" c="#F27BA8" until={S(1) - 0.1} top={390} />
      <Part t={t} />
      {t >= F(1, 0.4) && t < S(3) - 0.1 && <PhoneCard t={t} at={F(1, 0.4)} title="YouTube" top={480}><GhostVideo title="I Spent $10,000 in 10 Minutes" /></PhoneCard>}
      <Label t={t} at={S(3) + 0.3} y={1250} text="HE IS GHOST" bg="#F4F6FA" />
    </AbsoluteFill>
  );
};
// 4-6: your bedroom at night. Mask on, recording; mom at the door (masked: a near miss); the rent she doesn't know you paid
const Night: React.FC<ShotProps> = ({ t, t1 }) => {
  const masked = t >= S(4) - 0.25 && t < S(5) + 0.2;
  const momIn = ease(t, S(5) - 0.4, S(5) + 0.2), momOut = ease(t, S(6) + 0.4, E(6));
  const cam = cuts(t, [[0, C(860, 560, 2.4), C(860, 550, 2.7)], [S(4) - 0.1, C(900, 580, 1.6)], [S(5) - 0.1, C(1000, 600, 1.5)], [S(6) - 0.1, C(1120, 560, 2.0), C(1120, 550, 2.2)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.05)" tint="#5A6BFF" tintO={0.14}>
        <Bedroom t={t} clock="11:52" day="TUE" night>
          {/* the ring light and the camera on its tripod */}
          <g transform="translate(1110 600)"><circle r={90} fill="none" stroke="#FFF6D8" strokeWidth={18} /><circle r={130} fill="#FFF6D8" opacity={0.12} /><line x1={0} y1={90} x2={0} y2={385} stroke="#3B3F4F" strokeWidth={8} /></g>
          <g transform="translate(1010 760)"><rect x={-40} y={-26} width={80} height={52} rx={8} fill="#1B1E2B" /><circle cx={10} r={16} fill="#3B4A6B" /><circle cx={-26} cy={-14} r={6} fill={masked && t % 1 < 0.6 ? "#FF4B4B" : "#5A2A2A"} /><line x1={0} y1={26} x2={-30} y2={225} stroke="#3B3F4F" strokeWidth={6} /><line x1={0} y1={26} x2={30} y2={225} stroke="#3B3F4F" strokeWidth={6} /></g>
          <Person x={820} y={985} look={ME} mood={t < S(4) ? "determined" : t < S(5) ? "laugh" : "nervous"} t={t} p={pose(t >= S(4) && t < S(5) ? "cheer" : t < S(4) - 0.25 ? "holdUp" : "stand", { turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} face={masked ? <Mask /> : undefined} hold={t < S(4) - 0.25 ? <MaskHeld /> : undefined} />
          {momIn > 0 && <Person x={1500 - momIn * 260 + momOut * 300} y={985} look={MOM} mood={t < S(6) ? "sleepy" : "happy"} t={t} p={pose(t < S(6) ? "stand" : "holdUp", { turn: -0.5 })} flip lookX={0.7} {...say(t, "MOM")} seed={6} hold={t >= S(6) ? <g transform="rotate(-8)"><rect x={-50} y={-70} width={100} height={64} rx={4} fill="#FFFFFF" stroke="#0B0E1A" strokeWidth={3} /><text x={0} y={-30} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={22} fill="#3BA55C">PAID</text></g> : undefined} />}
        </Bedroom>
      </VFrame>
      {masked && <Label t={t} at={S(4)} until={S(5)} y={1250} text="REC · GHOST" bg="#FF8A8A" />}
      {t >= S(6) && <Label t={t} at={S(6) + 0.3} y={1250} text="RENT: PAID (BY GHOST)" bg="#6BFFA6" />}
    </AbsoluteFill>
  );
};
// 7-9: the hallway. Dev shows the payout; Zoe at her locker: "If I ever meet GHOST..."
const School: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(860, 560, 2.2)], [S(8) - 0.1, C(1160, 520, 2.6), C(1160, 510, 2.9)], [S(9) - 0.1, C(960, 580, 1.55)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)">
        <Hallway t={t}>
          <Person x={1300} y={985} look={extra(6)} mood="happy" t={t} p={pose("hold", { turn: -0.5 })} flip lookX={0.7} seed={21} />
          <Person x={1160} y={985} look={ZOE} mood={t < S(9) ? "love" : "deadpan"} t={t} p={pose(t < S(9) ? "hug" : "hips", { turn: -0.5 })} flip lookX={0.7} {...say(t, "ZOE")} seed={3} />
          <Person x={700} y={985} look={DEV} mood={t < S(8) ? "shocked" : "smug"} t={t} p={pose(t < S(8) ? "phone" : "stand", { turn: 0.5 })} lookX={0.7} {...say(t, "DEV")} seed={2} />
          <Person x={880} y={985} look={ME} mood={t < S(9) ? "nervous" : "smug"} t={t} p={pose({ turn: t < S(8) ? -0.5 : 0.5 })} flip={t < S(8)} lookX={0.7} {...say(t, "YOU")} seed={1} />
        </Hallway>
      </VFrame>
      {t < S(8) - 0.1 && <PhoneCard t={t} at={S(7) + 0.1} title="YouTube Studio" top={480}>
        <div style={{ textAlign: "center", marginTop: 50, fontSize: 34, fontWeight: 800, color: "#6B7390", letterSpacing: 3 }}>GHOST · THIS MONTH</div>
        <div style={{ textAlign: "center", fontSize: 130, fontWeight: 900, color: "#0B0E1A" }}>${Math.round(38214 * Math.min(1, ease(t, S(7) + 0.3, F(7, 0.8)))).toLocaleString("en-US")}</div>
        <div style={{ textAlign: "center", fontSize: 32, fontWeight: 800, color: "#3BA55C" }}>Estimated revenue</div>
        <div style={{ textAlign: "center", fontSize: 28, fontWeight: 700, color: "#6B7390", marginTop: 30 }}>YouTube pays creators 55% of the ad money</div>
      </PhoneCard>}
      <PlusMoney t={t} at={F(7, 0.7)} text="+$38,214" y={1430} />
    </AbsoluteFill>
  );
};
// 10-12: the school front. Jace walks in wearing your mask, takes it off: "I'm GHOST." Zoe jumps on him.
const Jace: React.FC<ShotProps> = ({ t, t1 }) => {
  const w = ease(t, S(10), E(10));
  const off = t >= F(11, 0.35);
  const cam = cuts(t, [[0, C(960, 580, 1.5)], [S(11) - 0.1, C(1080, 500, 2.8), C(1080, 490, 3.1)], [S(12) - 0.1, C(1000, 560, 1.9)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)">
        <Street t={t} light="green">
          {[0, 1].map((i) => <Person key={i} x={1280 + i * 120} y={985} look={extra(8 + i)} mood={t < S(11) ? "shocked" : "laugh"} t={t} p={pose("phone", { turn: -0.5 })} flip lookX={0.7} seed={30 + i} s={0.95} />)}
          <Person x={t < S(12) ? 820 : 960} y={985} look={ZOE} mood={t < S(11) ? "shocked" : "love"} t={t} p={pose(t >= S(12) ? "hug" : "holdBoth", { turn: 0.5 })} lookX={0.7} {...say(t, "ZOE")} seed={3} />
          <Person x={1500 - w * 420} y={985} look={JACE} mood={off ? "smug" : "neutral"} t={t} p={w > 0 && w < 1 ? pose(walk(t), { turn: -0.5 }) : pose(off ? "holdUp" : "hips", { turn: -0.5 })} flip lookX={0.7} {...say(t, "JACE")} seed={9} face={off ? undefined : <Mask />} hold={off ? <MaskHeld /> : undefined} />
          <Person x={640} y={985} look={ME} mood={t < S(11) ? "shocked" : "angry"} t={t} p={pose({ turn: 0.5 })} lookX={0.7} seed={1} />
        </Street>
      </VFrame>
      <Label t={t} at={S(10) + 0.3} until={S(11)} y={1250} text="JACE · CAPTAIN OF EVERYTHING" bg="#FF8A8A" />
      {t >= S(11) && t < S(12) && <BigWord t={t} at={F(11, 0.5)} text={`"I'M GHOST"`} c="#FFFFFF" top={420} size={120} />}
    </AbsoluteFill>
  );
};
// 13-15: alone at your locker. Jace's text with the photo. The open question rides the last shot.
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(900, 560, 2.2)], [S(15) - 0.1, C(900, 520, 2.8), C(900, 510, 3.1)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(0.9)" tint="#7FA0FF" tintO={0.12}>
        <Hallway t={t}>
          <Person x={900} y={985} look={ME} mood={t < S(14) ? "neutral" : "worried"} t={t} p={pose("phone", { turn: 0.3 })} lookX={0.4} lookY={0.6} seed={1} sweat={t >= S(14)} />
        </Hallway>
      </VFrame>
      {t >= F(13, 0.4) && t < S(15) - 0.1 && <PhoneCard t={t} at={F(13, 0.4)} title="Jace" top={480} glow="#FF8A8A">
        <div style={{ alignSelf: "flex-start", width: "70%", height: 300, borderRadius: 24, overflow: "hidden", background: "#2A2F4F" }}>
          <svg viewBox="-200 -260 400 300" style={{ width: "100%", height: "100%" }}><Person x={0} y={40} look={ME} mood="shocked" t={2} s={0.55} p={pose("holdUp")} hold={<MaskHeld />} shadow={false} /></svg>
        </div>
        <Bubble t={t} at={S(14)}>I know it's you.</Bubble>
        <Bubble t={t} at={F(14, 0.4)}>Play along, or everyone sees your face.</Bubble>
      </PhoneCard>}
      {!React.useContext(LongCtx).on && t >= S(15) - 0.1 && <div style={{ position: "absolute", top: 380, left: 60, right: 60, padding: "22px 10px", borderRadius: 30, background: "rgba(11,14,26,0.92)", border: "6px solid #FFE14A", textAlign: "center", fontFamily: font, fontWeight: 900, fontSize: 60, color: "#FFFFFF", lineHeight: 1.1 }}>{yt ? "WHAT WOULD YOU DO?" : "WHAT DO I DO?"}<div style={{ fontSize: 40, color: "#FFE14A", marginTop: 8 }}>{yt ? "PART 2 IS NEXT" : "TOP COMMENT DECIDES"}</div></div>}
      <Follow t={t} at={S(15) + 0.6} text={yt ? "Subscribe for Part 2" : "+ Follow for Part 2"} />
    </AbsoluteFill>
  );
};

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, night: Night, school: School, jace: Jace, twist: Twist, end: Twist };
const Short: React.FC = () => (
  <VShell titles={{ night: "EVERY NIGHT", school: "NEXT DAY", jace: "THEN..." }} timeline={TL} name={yt ? "ghost1yt" : "ghost1"} shots={shots} colors={{ ZOE: "#F7A8C8", YOU: "#7FE3DD", JACE: "#FF8A8A", DEV: "#8EE59B", MOM: "#FF9DB0" }} bg="#1E2A4A"
    hud={(t) => <TopCounter t={t} label="GHOST · SUBSCRIBERS" value={subs(t)} moving={false} unit="" />} />
);
return Short;
};
export const Short = make(timeline as Timeline, lips, false);
export const DURATION = (timeline as Timeline).duration;
export const ShortYT = make(timelineYT as Timeline, lipsYT, true);
export const DURATION_YT = (timelineYT as Timeline).duration;

// profile picture (1080x1080, shown as a small circle): you, smug, holding GHOST's mask up next to your face
export const Avatar: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, #3A4F8F 0%, #1E2A4A 55%, #0B0E1A 100%)" }}>
    <div style={{ position: "absolute", left: -470, top: 110, width: 1920, height: 1080 }}><World cam={C(960, 640, 2.4)} t={1}>
      <Layer><Person x={900} y={985} look={ME} mood="smug" t={1} p={pose({ turn: 0.3 })} lookX={0.6} seed={1} /></Layer>
    </World></div>
    <svg viewBox="-150 -150 300 300" style={{ position: "absolute", left: 500, top: 140, width: 600, height: 600, transform: "rotate(12deg)", filter: "drop-shadow(0 0 30px #9FB6FF)" }}><Mask /></svg>
    <div style={{ position: "absolute", top: 800, left: 0, right: 0, textAlign: "center", fontFamily: font, fontWeight: 900, fontSize: 170, letterSpacing: 4, color: "#FFFFFF", WebkitTextStroke: "20px #0B0E1A", paintOrder: "stroke fill", textShadow: "0 0 40px #9FB6FF" }}>GHOST</div>
  </AbsoluteFill>
);
