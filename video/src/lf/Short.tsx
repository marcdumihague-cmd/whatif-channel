// Standalone Short: "What If You Made $1,000 Every Time Your Crush Laughed?" (1080x1920, full screen, ~57 s).
// Built on our hit (crush-looks): crush + money, a climbing number, a reversal (she only laughs when you fail),
// a mutual payoff (she gets paid when you smile). Every line plays over action (user rule 2026-12-03).
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/laugh/timeline.json";
import lips from "../../public/laugh/lips.json";
import { pop, ease } from "../ll/kit";
import { keys, Person, pose, walk, Mood, Tag, YOU, THEO, AVA, extra, Look, font } from "../v2/kit";
import { lines, at, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { PlusMoney, TopCounter, BandCard, BigWord } from "../v2/shortkit";
import { Cafeteria, Hallway, Classroom, Desk, PhoneUp } from "../tw/sets";

const TL = timeline as Timeline;
const { S, E, F, find, say } = lines(TL, lips);
export const DURATION = TL.duration;
const KID1: Look = { ...extra(2) }, KID2: Look = { ...extra(7) }, KID3: Look = { ...extra(10) };
const cash = (t: number) => keys(t, [[F(0, 0.55), 0], [F(0, 0.75), 1000], [F(10, 0.1), 1000], [F(10, 0.4), 2000], [F(13, 0.1), 2000], [F(13, 0.95), 47000]]);

// falling: rotate a person around their feet (0 = standing, 1 = flat on the back)
const Fall: React.FC<{ x: number; k: number; children: React.ReactNode }> = ({ x, k, children }) => <g transform={`rotate(${-80 * k} ${x} 985)`}>{children}</g>;
const Stars: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => <g>{[0, 1, 2].map((i) => <path key={i} transform={`translate(${x + Math.cos(t * 6 + i * 2.1) * 70} ${y + Math.sin(t * 6 + i * 2.1) * 22})`} d="M 0 -16 L 5 -5 L 16 -4 L 7 3 L 10 15 L 0 8 L -10 15 L -7 3 L -16 -4 L -5 -5 Z" fill="#FFE14A" stroke="#0B0E1A" strokeWidth={3} />)}</g>;
const Tray: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><rect x={-60} y={-10} width={120} height={16} rx={6} fill="#5B8FD8" stroke="#2A4A7A" strokeWidth={3} /><circle cx={-25} cy={-18} r={14} fill="#F2C14E" /><rect x={10} y={-34} width={26} height={26} rx={4} fill="#FFFFFF" /></g>;
const Trash: React.FC<{ x: number }> = ({ x }) => <g transform={`translate(${x} 985)`}><path d="M -70 -170 L 70 -170 L 56 0 L -56 0 Z" fill="#6A7A8A" stroke="#3A4A5A" strokeWidth={5} /><rect x={-78} y={-186} width={156} height={20} rx={8} fill="#7A8A9A" /></g>;
const Peel: React.FC<{ x: number }> = ({ x }) => <g transform={`translate(${x} 980)`}><path d="M -40 0 q 20 -30 40 0 q 20 -30 40 0 q -40 14 -80 0 Z" fill="#FFE14A" stroke="#B89A1A" strokeWidth={4} /></g>;
const WetSign: React.FC<{ x: number }> = ({ x }) => <g transform={`translate(${x} 985)`}><path d="M -50 0 L 0 -160 L 50 0 Z" fill="#FFE14A" stroke="#0B0E1A" strokeWidth={5} /><text x={0} y={-50} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={22} fill="#0B0E1A">WET</text><text x={0} y={-24} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={22} fill="#0B0E1A">FLOOR</text></g>;
const Door: React.FC<{ x: number; open: number }> = ({ x, open }) => <g transform={`translate(${x} 985) scale(${1 - 0.8 * open} 1)`}><rect x={0} y={-420} width={160} height={420} fill="#8A5A3A" stroke="#5A3A22" strokeWidth={6} /><rect x={20} y={-380} width={120} height={120} fill="#BFE0FF" /><circle cx={140} cy={-200} r={10} fill="#FFD24A" /></g>;
const Notif: React.FC<{ t: number; at: number; text: string; sub: string; top?: number; c?: string }> = ({ t, at, text, sub, top = 380, c = "#3BE07A" }) => {
  if (t < at) return null;
  const k = Math.min(1, pop(t, at));
  return <div style={{ position: "absolute", left: 70, right: 70, top: top - (1 - k) * 300, padding: "22px 30px", borderRadius: 34, background: "#FFFFFF", border: "8px solid #0B0E1A", boxShadow: "0 18px 0 rgba(0,0,0,0.3)", fontFamily: font, fontWeight: 900, display: "flex", alignItems: "center", gap: 24 }}>
    <div style={{ width: 90, height: 90, borderRadius: 22, background: c, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 56, color: "#FFFFFF" }}>$</div>
    <div><div style={{ fontSize: 54, color: "#0B0E1A" }}>{text}</div><div style={{ fontSize: 34, color: "#5A6070" }}>{sub}</div></div>
  </div>;
};

// 0-3: you trip with your tray and land in the trash; Ava laughs; your phone buzzes; Theo
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const trip = ease(t, 0.1, 0.7);
  const cam = cuts(t, [[0, C(900, 640, 1.8), C(900, 640, 1.6)], [F(0, 0.5), C(1200, 520, 3.0), C(1200, 510, 3.3)], [S(1) - 0.1, C(980, 560, 1.42)], [S(2) - 0.1, C(820, 640, 2.4)], [S(3) - 0.1, C(1000, 520, 2.6), C(1000, 510, 2.9)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} shake={t > 0.6 && t < 0.9 ? 12 : 0} filter="saturate(1.1)" tint="#FFC27A" tintO={0.12}>
        <Cafeteria t={t}>
          <Person x={1350} y={985} look={KID1} mood={t < 0.7 ? "neutral" : "laugh"} t={t} p={pose(t < 0.7 ? "stand" : "holdUp", { turn: -0.5, aR: 130 })} flip seed={21} s={0.92} hold={t >= 0.7 ? <g transform="scale(-1 1)"><PhoneUp /></g> : undefined} />
          <Person x={1200} y={985} look={AVA} mood={t < 0.65 ? "neutral" : t < S(2) ? "laugh" : "happy"} t={t} p={pose(t < 0.65 ? "hold" : "think", { turn: -0.5 })} flip lookX={0.7} {...say(t, "AVA")} seed={3} />
          <Trash x={820} />
          <Fall x={760 + trip * 60} k={t < 0.7 ? trip * 0.6 : 0}>
            <Person x={760 + trip * 60} y={t < 0.7 ? 985 : 900} look={YOU} mood={t < 0.6 ? "happy" : "shocked"} t={t} p={t < 0.7 ? pose(walk(t), { turn: 0.5 }) : pose("cheer", { y: 0 })} lookX={0.7} {...say(t, "YOU")} seed={1} cut={t >= 0.7 ? -80 : undefined} hold={t < 0.5 ? <Tray /> : undefined} />
          </Fall>
          {t >= 0.5 && t < 1.2 && <g transform={`translate(${860 + ease(t, 0.5, 1.2) * 240} ${700 - Math.sin(ease(t, 0.5, 1.2) * Math.PI) * 200}) rotate(${t * 500})`}><Tray s={1.2} /></g>}
          <Person x={1020} y={985} look={THEO} mood={t < 0.7 ? "neutral" : t < S(3) ? "shocked" : "laugh"} t={t} p={pose(t >= S(1) && t < S(2) ? "point" : t >= S(3) ? "cheer" : "stand", { turn: -0.5 })} flip lookX={0.7} {...say(t, "THEO")} seed={2} />
        </Cafeteria>
      </VFrame>
      <PlusMoney t={t} at={F(0, 0.6)} text="+$1,000" y={760} />
      {t >= S(2) - 0.1 && t < S(3) && <Notif t={t} at={S(2) - 0.1} text="+$1,000" sub="Ava laughed 😂" />}
    </AbsoluteFill>
  );
};
// 4-8: knock knock (she walks by), juggling, voices, a fake mustache in chemistry; "Are you okay?"; $0
const Try: React.FC<ShotProps> = ({ t, t1 }) => {
  const juggle = t >= S(6) && t < F(6, 0.4), voices = t >= F(6, 0.4) && t < F(6, 0.68), chem = t >= F(6, 0.68) && t < S(8);
  if (chem) return (
    <VFrame t={t} cam={cuts(t, [[0, C(960, 640, 1.6)], [S(7) - 0.1, C(1160, 520, 3.0), C(1160, 510, 3.3)]], S(8))} filter="saturate(1.08)">
      <Classroom t={t}>
        <Person x={1160} y={1094} look={AVA} mood={t < S(7) ? "deadpan" : "worried"} t={t} p={pose("sit", { turn: -0.4 })} flip shadow={false} {...say(t, "AVA")} seed={3} />
        <Person x={780} y={1094} look={YOU} mood="smug" t={t} p={pose("sit", { aR: 90, eR: 60, turn: 0.4 })} shadow={false} seed={1} />
        <g transform="translate(800 568)"><path d="M -34 0 q 17 -14 34 0 q 17 -14 34 0 q -10 14 -34 6 q -24 8 -34 -6 Z" fill="#2A1D17" /></g>
        <Desk x={780} y={990} /><Desk x={1160} y={990} />
        <Tag t={t} at={F(6, 0.72)} x={960} y={330} text="FAKE MUSTACHE" bg="#FFB37A" size={40} />
      </Classroom>
    </VFrame>
  );
  const cam = cuts(t, [[0, C(900, 560, 2.6)], [S(5) - 0.1, C(1000, 560, 1.42)], [S(6) - 0.1, C(860, 520, 1.9)], [F(6, 0.4), C(860, 520, 2.6), C(860, 510, 3.0)], [S(8) - 0.1, C(900, 560, 1.6)]], t1);
  const passK = Math.min(1, Math.max(0, (t - S(5) + 0.4) / 1.6));
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.08)">
        <Hallway t={t}>
          {t < S(6) && <Person x={1300 - passK * 700} y={985} look={AVA} mood="deadpan" t={t} p={pose(walk(t), { turn: -0.6 })} flip lookX={0.6} {...say(t, "AVA")} seed={3} />}
          <Person x={860} y={985} look={YOU} mood={t < S(8) ? (juggle ? "nervous" : "happy") : "sad"} t={t} p={juggle ? pose("cheer", { aL: 120 + Math.sin(t * 12) * 30, aR: 120 - Math.sin(t * 12) * 30 }) : voices ? pose("holdBoth", { aL: 100, aR: 100, eL: -150, eR: -150 }) : t >= S(8) ? pose("slump") : pose("hips", { turn: 0.5 })} lookX={0.6} lookY={juggle ? -0.8 : 0} {...say(t, "YOU")} seed={1} talk={voices} />
          {juggle && [0, 1, 2].map((i) => { const ph = (t * 2.4 + i / 3) % 1; const hit = i === 2 && t > F(6, 0.3); return <circle key={i} cx={hit ? 870 : 860 + Math.cos(ph * Math.PI * 2) * 70} cy={hit ? 470 : 380 - Math.sin(ph * Math.PI) * 160} r={22} fill="#FF9A3C" stroke="#B85A1A" strokeWidth={4} />; })}
          {juggle && t > F(6, 0.3) && <Stars x={870} y={470} t={t} />}
          {voices && <Tag t={t} at={F(6, 0.4)} x={860} y={330} text="VOICES" bg="#C9B0FF" size={44} />}
        </Hallway>
      </VFrame>
      {t >= S(8) && <BigWord t={t} at={S(8) + 0.05} text="$0" c="#FF8A8A" top={360} size={220} />}
    </AbsoluteFill>
  );
};
// 9-11: you stare at Ava and walk into a door; she laughs; +$1,000; Theo figures it out
const Fail: React.FC<ShotProps> = ({ t, t1 }) => {
  const walkK = ease(t, S(9), F(9, 0.75));
  const bonk = t >= F(9, 0.75);
  const cam = cuts(t, [[0, C(980, 560, 1.42)], [S(10) - 0.1, C(1220, 520, 3.0), C(1220, 510, 3.4)], [S(11) - 0.1, C(760, 520, 2.8), C(760, 510, 3.1)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} shake={bonk && t < F(9, 0.95) ? 14 : 0} filter="saturate(1.08)">
        <Hallway t={t}>
          <Door x={1050} open={0} />
          <Person x={1220} y={985} look={AVA} mood={bonk ? "laugh" : "neutral"} t={t} p={pose(bonk ? "think" : "hold", { turn: -0.5 })} flip lookX={0.7} seed={3} />
          <Fall x={bonk ? 1030 : 760 + walkK * 270} k={bonk ? Math.min(1, (t - F(9, 0.75)) * 3) * 0.25 : 0}>
            <Person x={bonk ? 1030 : 760 + walkK * 270} y={985} look={YOU} mood={bonk ? "shocked" : "love"} t={t} p={bonk ? pose("facepalm") : pose(walk(t), { turn: 0.5 })} lookX={0.9} seed={1} />
          </Fall>
          {bonk && t < S(11) && <Stars x={1030} y={480} t={t} />}
          {t >= S(11) && <Person x={760} y={985} look={THEO} mood="shocked" t={t} p={pose("point", { turn: 0.5 })} lookX={0.7} {...say(t, "THEO")} seed={2} />}
          {t >= S(11) && <g transform={`translate(760 330) scale(${pop(t, S(11) + 0.2)})`}><circle r={46} fill="#FFE14A" stroke="#0B0E1A" strokeWidth={5} /><rect x={-16} y={40} width={32} height={22} rx={4} fill="#9AA0AA" /></g>}
        </Hallway>
      </VFrame>
      <PlusMoney t={t} at={F(10, 0.1)} text="+$1,000" y={760} />
    </AbsoluteFill>
  );
};
// 12-15: the week of fails: banana peel, wet floor, tray on the head; the counter races; everyone films; "A rich clown."
const Week: React.FC<ShotProps> = ({ t, t1 }) => {
  const a = S(13), b = E(13), seg = (b - a) / 3;
  const gag = t < a ? -1 : Math.min(2, Math.floor((t - a) / seg));
  const gk = gag < 0 ? 0 : Math.min(1, (t - a - gag * seg) / (seg * 0.5));
  if (t < S(14) - 0.1) return (
    <AbsoluteFill>
      <VFrame t={t} cam={gag === 1 ? C(900, 560, 1.6) : C(940, 600, 1.6)} shake={gk > 0.6 && gk < 0.9 ? 10 : 0} filter="saturate(1.1)">
        {gag === 2 ? (
          <Cafeteria t={t}>
            <Person x={1150} y={985} look={AVA} mood="laugh" t={t} p={pose("think", { turn: -0.5 })} flip seed={3} />
            <Person x={900} y={985} look={YOU} mood={gk < 0.6 ? "smug" : "shocked"} t={t} p={pose("hold", { turn: 0.4 })} seed={1} />
            <g transform={`translate(900 ${200 + gk * 230}) rotate(${180 * Math.min(1, gk)})`}><Tray s={1.3} /></g>
          </Cafeteria>
        ) : (
          <Hallway t={t}>
            {gag === 1 ? <WetSign x={760} /> : <Peel x={920} />}
            <Person x={1180} y={985} look={AVA} mood={gk > 0.6 ? "laugh" : "neutral"} t={t} p={pose(gk > 0.6 ? "think" : "hold", { turn: -0.5 })} flip seed={3} />
            <Fall x={900} k={gag >= 0 ? Math.min(1, Math.max(0, (gk - 0.4) / 0.3)) : 0}>
              <Person x={900} y={985} look={YOU} mood={gag >= 0 && gk > 0.4 ? "shocked" : "smug"} t={t} p={gag >= 0 && gk > 0.4 ? pose("cheer") : pose(walk(t), { turn: 0.5 })} seed={1} />
            </Fall>
          </Hallway>
        )}
      </VFrame>
      {t < a && <BigWord t={t} at={S(12) + 0.1} text="FAIL ON PURPOSE" c="#FFE14A" top={360} size={96} />}
      {gag >= 0 && <BigWord key={gag} t={t} at={a + gag * seg + 0.05} text={["BANANA PEEL", "WET FLOOR", "LUNCH TRAY"][gag]} c="#FFFFFF" top={360} size={90} />}
      {gag >= 0 && gk > 0.6 && <PlusMoney key={`p${gag}`} t={t} at={a + gag * seg + seg * 0.3} text="+$1,000" y={760} />}
    </AbsoluteFill>
  );
  return (
    <VFrame t={t} cam={cuts(t, [[0, C(960, 560, 1.42), C(960, 560, 1.55)], [S(15) - 0.1, C(900, 520, 2.8), C(900, 510, 3.1)]], t1)} filter="saturate(1.08)">
      <Hallway t={t}>
        <Person x={700} y={985} look={KID2} mood="laugh" t={t} p={pose("holdUp", { turn: 0.5, aR: 130 })} seed={22} s={0.94} hold={<PhoneUp />} />
        <Person x={1260} y={985} look={KID3} mood="laugh" t={t} p={pose("point", { turn: -0.5 })} flip seed={24} s={0.94} />
        <Person x={1080} y={985} look={THEO} mood="worried" t={t} p={pose("shrug", { turn: -0.5 })} flip {...say(t, "THEO")} seed={2} />
        <Person x={900} y={985} look={YOU} mood="smug" t={t} p={pose(t >= S(15) ? "holdUp" : "hips", { turn: 0.4, aR: 120 })} {...say(t, "YOU")} seed={1}
          hold={t >= S(15) ? <g>{[0, 1, 2, 3].map((i) => <rect key={i} x={-40 + i * 10} y={-70 - i * 4} width={60} height={30} rx={3} fill="#7BC98A" stroke="#2F7A4A" strokeWidth={3} transform={`rotate(${-20 + i * 12})`} />)}</g> : undefined} />
        <g transform="translate(880 520)"><rect x={-26} y={-8} width={52} height={16} rx={6} fill="#F7E2C2" stroke="#C9A27A" strokeWidth={2} transform="rotate(-20)" /></g>
      </Hallway>
    </VFrame>
  );
};
// 16-19: Ava walks up; "Because you're cute. Idiot."; her phone: +$1,000 every time you smile
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  const inK = Math.min(1, Math.max(0, (t - S(16) + 0.3) / 1.0));
  const cam = cuts(t, [[0, C(980, 560, 1.42)], [S(17) - 0.1, C(820, 520, 3.0)], [S(18) - 0.1, C(1100, 520, 3.0), C(1100, 510, 3.4)], [S(19) - 0.1, C(820, 520, 3.0), C(820, 510, 3.3)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam} filter="saturate(1.1)" tint="#FFB3C8" tintO={t >= S(18) ? 0.18 : 0.06}>
        <Hallway t={t}>
          <Person x={1100 + (1 - inK) * 400} y={985} look={AVA} mood={at<Mood>(t, [[0, "smug"], [S(18), "love"]])} t={t} p={inK < 1 ? pose(walk(t), { turn: -0.6 }) : t >= S(19) ? pose("holdUp", { turn: -0.5, aR: 120 }) : pose("hold", { turn: -0.5 })} flip lookX={0.7} {...say(t, "AVA")} seed={3} hold={t >= S(19) ? <g transform="scale(-1 1)"><PhoneUp /></g> : undefined} />
          <Person x={820} y={985} look={YOU} mood={at<Mood>(t, [[0, "nervous"], [S(17), "shocked"], [F(18, 0.6), "love"], [S(19), "laugh"]])} t={t} p={pose({ turn: 0.5 })} lookX={0.7} {...say(t, "YOU")} seed={1} />
          {t >= F(18, 0.5) && [0, 1, 2].map((i) => <path key={i} transform={`translate(${960 + Math.sin(t * 2 + i * 2) * 120} ${520 - ((t * 60 + i * 70) % 210)}) scale(1.4)`} d="M 0 8 C -14 -4 -8 -16 0 -9 C 8 -16 14 -4 0 8 Z" fill="#FF6B9A" opacity={0.85} />)}
        </Hallway>
      </VFrame>
      {t >= F(19, 0.25) && <Notif t={t} at={F(19, 0.25)} text="+$1,000" sub="He smiled 😊" c="#FF6B9A" />}
      {t >= F(19, 0.6) && <Notif t={t} at={F(19, 0.6)} text="+$1,000" sub="He smiled again 😊" c="#FF6B9A" top={560} />}
    </AbsoluteFill>
  );
};
const End: React.FC<ShotProps> = ({ t, t0 }) => (
  <BandCard t={t} at={t0} bg="#11131E">
    <div style={{ fontSize: 88, color: "#FFFFFF", lineHeight: 1.05 }}>WOULD YOU<br /><span style={{ color: "#FFE14A" }}>FALL ON PURPOSE</span><br />FOR $1,000?</div>
    <div style={{ fontSize: 130, transform: `translateY(${Math.abs(Math.sin(t * 5)) * 40}px)` }}>👇</div>
  </BandCard>
);

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, try: Try, fail: Fail, week: Week, twist: Twist, end: End };
export const Short: React.FC = () => (
  <VShell titles={{ try: "PLAN A", fail: "THEN...", week: "ONE WEEK", twist: "FRIDAY" }} timeline={TL} name="laugh" shots={shots} colors={{ THEO: "#FFB37A", YOU: "#7FE3DD", AVA: "#C9B0FF" }} bg="#3A1E2A"
    hud={(t, scene) => scene !== "end" && <TopCounter t={t} label="EVERY TIME AVA LAUGHS: $1,000" value={cash(t)} moving={Math.abs(cash(t + 0.05) - cash(t)) > 1} />} />
);
