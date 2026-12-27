// New misterwhatif Part 1 (2026-12-27): "The Rich Kid Stole My App". Chase grabs your laptop: "Thanks for the app,
// broke boy." That night at pitch night an investor offers $1,000,000 for your app, to Chase. You press the secret button
// you hid in it: your face fills the giant screen, the million is yours, Ava is impressed. Then Chase shows the paper: he
// put the company in his name this morning. Vote (A punishes him): sue him, or build a better one?
// Script: episodes/app1/script.json. Testing length/story after locker1 (23 s) flopped.
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/app1/timeline.json";
import lips from "../../public/app1/lips.json";
import { ease, pop } from "../ll/kit";
import { keys, Person, pose, YOU, font, Look, walk } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell } from "../v2/vertical";
import { TopCounter, Follow, Label, PhoneCard } from "../v2/shortkit";
import { Classroom, Desk } from "../tw/sets";
import { PitchHall, AppScreen, Laptop, Remote, GiantCheck, OwnerPaper } from "./sets";

const TL = timeline as Timeline;
const { S, E, F, say } = lines(TL, lips);
export const DURATION = TL.duration;
const YT = React.createContext(false);

const AVA: Look = { skin: "#F6D2BC", hair: "#7A3E22", hairStyle: "long", top: "#E86A8A", outfit: "tee", pants: "#3A4A7A", shoes: "#F2F2F2", iris: "#3F7FB8", lashes: true, freckles: true };
const CHASE: Look = { skin: "#F0C8A8", hair: "#E8C25A", hairStyle: "slick", top: "#1F2A44", outfit: "jacket", under: "#F2F2F2", pants: "#2A2D3C", shoes: "#F2F2F2", iris: "#4A6A9A", tall: 1.1 };
const INV: Look = { skin: "#C98E6A", hair: "#3A3A42", hairStyle: "buzz", top: "#2A2D3C", outfit: "suit", under: "#F2F2F2", pants: "#2A2D3C", shoes: "#0B0B10", iris: "#4A3A2A", tall: 1.12, beard: "#3A3A42" };

// props held by a flipped Person come out mirrored: flip them back
const M = (n: React.ReactNode) => <g transform="scale(-1 1)">{n}</g>;
const Part: React.FC = () => (
  <div style={{ position: "absolute", top: 300, left: 36, padding: "10px 30px", borderRadius: 20, background: "#FFD86B", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 62, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 1</div>
);
const Pill: React.FC<{ t: number; at: number; text: string; top: number; c?: string; size?: number }> = ({ t, at, text, top, c = "#FFE14A", size = 54 }) => t < at ? null : (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", transform: `scale(${Math.min(1, pop(t, at))})` }}>
    <span style={{ padding: "8px 26px", borderRadius: 18, background: "rgba(11,14,26,0.9)", border: `5px solid ${c}`, fontFamily: font, fontWeight: 900, fontSize: size, color: c }}>{text}</span>
  </div>
);
// what the giant screen shows: the app "by CHASE", or your face "MADE BY YOU"
const AppByChase: React.FC<{ t: number }> = ({ t }) => <AppScreen w={840} h={390} by="by CHASE ✨" t={t} />;
const MadeByYou: React.FC<{ t: number }> = ({ t }) => (
  <g><rect width={840} height={390} fill="#FFE9A8" />
    <g transform="translate(220 0)"><Person x={0} y={720} s={1.2} look={YOU} mood="happy" t={t} p={pose({})} seed={1} /></g>
    <text x={500} y={170} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={62} fill="#0B0E1A">MADE BY</text>
    <text x={500} y={270} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={100} fill="#D9434F">YOU</text></g>
);

// 0-1: class; Chase yanks the laptop out of your hands; then the app on screen, with the gold star = the secret button
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  const grab = Math.min(1, ease(t, 0.15, 0.5));
  const cam = cuts(t, [[0, C(900, 600, 1.75), C(900, 590, 1.9)], [S(1) - 0.1, C(1000, 620, 1.5), C(1000, 610, 1.6)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <Classroom t={t}>
          <Desk x={820} y={985}>{grab < 0.5 && <Laptop t={t} s={1.1} />}</Desk>
          <Person x={760} y={985} look={YOU} mood={grab > 0.5 ? "shocked" : "happy"} t={t} p={grab > 0.5 ? pose("reach", { turn: 0.4 }) : pose("write", { turn: 0.4 })} lookX={0.6} seed={1} />
          <Person x={1040 - 40 * grab} y={985} look={CHASE} mood="smug" t={t} p={grab > 0.5 ? pose("holdUp", { turn: -0.5 }) : pose("reach", { turn: -0.5 })} flip lookX={0.6} {...say(t, "CHASE")} seed={5} hold={grab > 0.5 ? M(<Laptop t={t} s={0.9} by="by YOU" />) : undefined} />
          <Person x={1300} y={985} look={AVA} mood={grab > 0.5 ? "shocked" : "happy"} t={t} p={pose({ turn: -0.3 })} flip lookX={0.6} seed={3} />
        </Classroom>
      </VFrame>
      <Part />
      <PhoneCard t={t} at={S(1) + 0.2} title="💻 6 months of work" top={560} h={520} glow="#FFC83A">
        <svg viewBox="0 0 400 244" style={{ width: "100%", display: "block" }}><AppScreen w={400} h={244} by="by YOU" t={t} /></svg>
      </PhoneCard>
      {t >= F(1, 0.5) && <Label t={t} at={F(1, 0.5)} y={1150} text="⭐ THE SECRET BUTTON" bg="#FFD86B" />}
    </AbsoluteFill>
  );
};
// 2-6: pitch night; the investor holds up the check for Chase; Ava turns to you; you jump up; "Prove it"
const Pitch: React.FC<ShotProps> = ({ t, t1 }) => {
  const up = t >= S(5) - 0.1;
  const cam = cuts(t, [[0, C(960, 560, 1.35), C(960, 550, 1.45)], [S(3) - 0.1, C(820, 560, 2.2), C(820, 545, 2.35)],
    [S(4) - 0.1, C(1290, 600, 2.1), C(1290, 590, 2.2)], [S(6) - 0.1, C(820, 560, 2.4), C(820, 545, 2.6)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <PitchHall t={t} screen={<AppByChase t={t} />}>
          <Person x={820} y={985} look={CHASE} mood={t >= S(6) ? "smug" : "happy"} t={t} p={t >= S(6) ? pose("hips", { turn: 0.4 }) : pose("wave", { turn: 0.3 })} lookX={0.6} {...say(t, "CHASE")} seed={5} />
          <Person x={1080} y={985} look={INV} mood="happy" t={t} p={pose("holdUp", { turn: -0.4 })} flip lookX={0.6} seed={8} hold={M(<GiantCheck to="CHASE" s={0.55} />)} />
          <Person x={1240} y={985} look={AVA} mood={t >= S(4) ? "shocked" : "happy"} t={t} p={pose({ turn: t >= S(4) ? 0.4 : -0.3 })} flip={t < S(4)} lookX={0.6} {...say(t, "AVA")} seed={3} />
          <Person x={1380} y={985} look={YOU} mood={up ? "angry" : "sad"} t={t} p={up ? pose("point", { turn: -0.5 }) : pose("slump", { turn: -0.4 })} flip lookX={0.6} {...say(t, "YOU")} seed={1} />
        </PitchHall>
      </VFrame>
      {t < F(2, 0.6) && <Label t={t} at={S(2)} y={1240} text="PITCH NIGHT 🎤" bg="#FFD86B" />}
      {t >= F(2, 0.6) && t < S(4) && <Label t={t} at={F(2, 0.6)} y={1240} text="YOUR APP 😡" bg="#FF8A8A" />}
    </AbsoluteFill>
  );
};
// 7-10: you grab the remote, press the star: flash, your face on the giant screen, the crowd gasps, the check turns to you
const Proof: React.FC<ShotProps> = ({ t, t1 }) => {
  const press = F(7, 0.7), flash = Math.max(0, 1 - Math.abs(t - press) * 3);
  const cam = cuts(t, [[0, C(1220, 580, 1.9), C(1220, 570, 2.0)], [S(8) - 0.1, C(960, 480, 1.2), C(960, 470, 1.28)], [S(9) - 0.1, C(1150, 600, 1.9), C(1150, 590, 2.0)], [S(10) - 0.1, C(1320, 560, 2.4), C(1320, 545, 2.55)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <PitchHall t={t} flash={flash} gasp={t >= press} screen={t < press ? <AppByChase t={t} /> : <MadeByYou t={t} />}>
          <Person x={820} y={985} look={CHASE} mood={t >= press ? "shocked" : "smug"} t={t} p={pose({ turn: 0.4 })} lookX={0.6} seed={5} sweat={t >= press} />
          <Person x={1080} y={985} look={INV} mood={t >= press ? "happy" : "deadpan"} t={t} p={t >= S(9) ? pose("reach", { turn: -0.5 }) : pose("hold", { turn: -0.4 })} flip lookX={0.6} {...say(t, "INVESTOR")} seed={8} hold={M(<GiantCheck to={t < S(9) ? "CHASE" : "YOU"} s={0.55} />)} />
          <Person x={1400} y={985} look={AVA} mood={t >= press ? "love" : "worried"} t={t} p={pose({ turn: -0.4 })} flip lookX={0.6} {...say(t, "AVA")} seed={3} />
          <Person x={1250} y={985} look={YOU} mood={t >= press ? "happy" : "determined"} t={t} p={t < press + 0.4 ? pose("holdUp", { turn: -0.5 }) : pose("cheer")} flip lookX={0.6} seed={1} hold={t < press + 0.4 ? <Remote /> : undefined} />
        </PitchHall>
      </VFrame>
      {t >= press && t < S(9) && <Pill t={t} at={press} text="PROOF 🔥" top={1180} c="#6BFFA6" size={70} />}
    </AbsoluteFill>
  );
};
// 11-13: Chase holds up the paper (close-up), the investor turns the check back to Chase
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  const cam = cuts(t, [[0, C(900, 560, 2.0), C(900, 550, 2.15)], [S(12) - 0.1, C(960, 480, 2.35), C(960, 465, 2.5)], [S(13) - 0.1, C(1150, 600, 1.9), C(1150, 590, 2.0)]], t1);
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cam}>
        <PitchHall t={t} screen={<MadeByYou t={t} />}>
          <Person x={820} y={985} look={CHASE} mood="smug" t={t} p={pose("holdUp", { turn: 0.4 })} lookX={0.6} {...say(t, "CHASE")} seed={5} hold={<OwnerPaper s={0.9} />} />
          <Person x={1170} y={985} look={INV} mood="deadpan" t={t} p={pose("holdUp", { turn: 0.4 })} lookX={0.6} {...say(t, "INVESTOR")} seed={8} hold={<GiantCheck to={t >= S(13) ? "CHASE" : "YOU"} s={0.55} />} />
          <Person x={1450} y={985} look={AVA} mood="shocked" t={t} p={pose({ turn: -0.4 })} flip lookX={0.6} seed={3} />
          <Person x={1310} y={985} look={YOU} mood={t >= S(12) ? "sad" : "shocked"} t={t} p={pose({ turn: -0.5 })} flip lookX={0.6} seed={1} sweat />
        </PitchHall>
      </VFrame>
      {t >= F(12, 0.5) && <Label t={t} at={F(12, 0.5)} y={1240} text="IT'S LEGALLY HIS 😳" bg="#FF8A8A" />}
    </AbsoluteFill>
  );
};
// 14: the vote; Chase walks off with the check; you stare after him
const End: React.FC<ShotProps> = ({ t, t1 }) => {
  const yt = React.useContext(YT);
  const go = Math.min(1, ease(t, 0, E(14) - S(14) + 0.5));
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[0, C(1000, 600, 1.45), C(1000, 590, 1.55)]], t1)}>
        <PitchHall t={t} screen={<AppByChase t={t} />}>
          <Person x={860 - 140 * go} y={985} look={CHASE} mood="laugh" t={t} p={pose(walk(t), "holdUp", { turn: -0.6 })} flip lookX={0.6} seed={5} hold={M(<GiantCheck to="CHASE" s={0.5} />)} />
          <Person x={1290} y={985} look={AVA} mood="worried" t={t} p={pose({ turn: -0.3 })} flip lookX={0.6} seed={3} />
          <Person x={1110} y={985} look={YOU} mood="determined" t={t} p={pose({ turn: -0.4 })} flip lookX={0.6} seed={1} />
        </PitchHall>
      </VFrame>
      <div style={{ position: "absolute", top: 1180, left: 50, right: 50, display: "flex", gap: 30, fontFamily: font, fontWeight: 900, transform: `scale(${Math.min(1, pop(t, S(14) - 0.15))})` }}>
        {([["SUE HIM ⚖️", "#FF8A8A"], ["BUILD A BETTER ONE 💻", "#6BFFA6"]] as const).map(([l, c]) => <div key={l} style={{ flex: 1, padding: "22px 10px", borderRadius: 30, background: "rgba(11,14,26,0.92)", border: `6px solid ${c}`, textAlign: "center", fontSize: 42, color: "#FFFFFF", lineHeight: 1.05 }}>{l}</div>)}
      </div>
      <Pill t={t} at={F(14, 0.4)} text={yt ? "WHICH ONE WOULD YOU PICK? 👇" : "LIKE THE COMMENT YOU PICK 👇"} top={1440} c="#FFE14A" size={44} />
      <Follow t={t} at={F(14, 0.5)} text={yt ? "Subscribe for Part 2" : "+ Follow for Part 2"} top={110} />
    </AbsoluteFill>
  );
};

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, pitch: Pitch, proof: Proof, twist: Twist, end: End };
// the HUD: what the app earns and who gets it: CHASE GETS $1M (red), then YOU GET $1M (green), then YOU GET $0
const hud = (t: number) => t < S(2) ? null : t < F(7, 0.7) ? { label: "CHASE GETS", v: keys(t, [[F(2, 0.3), 0], [F(2, 0.9), 1000000]]), c: "#FF8A8A" }
  : t < S(13) ? { label: "YOU GET", v: 1000000, c: "#6BFFA6" } : { label: "YOU GET", v: keys(t, [[S(13), 1000000], [S(13) + 0.8, 0]]), c: "#FF8A8A" };
export const Short: React.FC = () => (
  <VShell titles={{}} timeline={TL} name="app1" shots={shots} colors={{ YOU: "#7FE3DD", AVA: "#FFB0C8", CHASE: "#FF8A8A", INVESTOR: "#C9D2DE" }} bg="#141A3A"
    hud={(t, scene) => { const h = scene === "end" ? null : hud(t); return h && <TopCounter t={t} label={h.label} value={h.v} moving={(t > F(2, 0.3) && t < F(2, 0.95)) || (t > S(13) && t < S(13) + 0.85)} c={h.c} />; }} />
);
export const ShortYT: React.FC = () => <YT.Provider value><Short /></YT.Provider>;
