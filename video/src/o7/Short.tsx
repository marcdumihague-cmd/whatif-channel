// GHOST account, own series Part 7 (1080x1920): "My Crush's Dad Doesn't Know I Own His Company (Part 7)".
// The vote said B: leave him in jail (trial 652 vs 14, followers 153 vs 48); top follower comment: "ask Ella first".
// Payoff beat (playbook B): he begs you through the visiting-room glass, you hold up his $1,000,000 bail, his Part 1
// line comes back ("You said I can't even afford her dinner. So it's hers.") and the check goes to Ella, who spends it
// on her own place; the guard drags him back past laughing inmates. New problem: someone paid his bail anyway, from
// your own company's account. Cut inside the hook line (eyes check on Part 6: 0 cuts in the first 3 s).
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../../public/own7/timeline.json";
import lips from "../../public/own7/lips.json";
import timelineYT from "../../public/own7yt/timeline.json";
import lipsYT from "../../public/own7yt/lips.json";
import { ease } from "../ll/kit";
import { Person, pose, walk, font, extra, Look, Layer, Grad } from "../v2/kit";
import { lines, cuts, C, ShotProps, Timeline } from "../v2/episode";
import { VFrame, VShell, LongCtx } from "../v2/vertical";
import { TopCounter, BigWord, HookCard, Follow, Label, Vote } from "../v2/shortkit";
import { Bedroom } from "../tw/sets";
import { ME, ELLA } from "../ow/Short";
import { pale, GUARD } from "../o3/Short";

const TL = timeline as Timeline, TLY = timelineYT as Timeline;
const IG = lines(TL, lips), YTL = lines(TLY, lipsYT);
// shortcut: module-level cut switch (YT = the TikTok/YouTube cut, no vote card), set by each export before it renders; fine while each render shows one composition
let YT = false;
const cur = () => (YT ? YTL : IG);
const S = (i: number) => cur().S(i), F = (i: number, k: number) => cur().F(i, k);
const say = (t: number, who: string) => cur().say(t, who);
export const DURATION = TL.duration, DURATION_YT = TLY.duration;

const ORANGE = "#F07A2A";
const INMATE = (k: number): Look => ({ ...pale(k), top: ORANGE, outfit: "tee", pants: ORANGE, under: undefined });
const PHONE = <g transform="rotate(-10)"><rect x={-12} y={-40} width={24} height={80} rx={10} fill="#1B1E2B" /></g>;
const CHECK = <g transform="rotate(-6)"><rect x={-62} y={-30} width={124} height={60} rx={5} fill="#E3F2E6" stroke="#0B0E1A" strokeWidth={4} /><text x={0} y={4} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={17} fill="#0B0E1A">$1,000,000</text><line x1={-44} y1={16} x2={36} y2={16} stroke="#0B0E1A" strokeWidth={2} /></g>;
const CELL = <g transform="rotate(-8)"><rect x={-24} y={-46} width={48} height={86} rx={8} fill="#1B1E2B" /><rect x={-19} y={-40} width={38} height={70} rx={4} fill="#9FD3F0" /></g>;

// the visiting room: cinderblock wall, the glass down the middle (x 960), the counter across the front;
// your side on the left, the inmates' side on the right, other inmates in the booths behind him
const Visit: React.FC<{ t: number; children?: React.ReactNode; back?: React.ReactNode; laugh?: boolean }> = ({ t, children, back, laugh }) => (
  <>
    <Layer d={0.4} blur={1.4}>
      <Grad id="visW" x={-200} y={0} w={2320} h={900} from="#9AA1AC" to="#767D8A" />
      {Array.from({ length: 14 }, (_, r) => Array.from({ length: 16 }, (_, i) => <rect key={`${r}-${i}`} x={-200 + i * 150 + (r % 2) * 75} y={r * 64} width={142} height={56} rx={4} fill="#8B929E" opacity={0.7} />))}
      <rect x={-200} y={430} width={2320} height={22} fill="#E9C46A" />
      {[1120, 1300, 1480].map((x, i) => <g key={x}><rect x={x - 70} y={470} width={140} height={330} fill="#5E6672" /><Person x={x} y={800} s={0.75} look={INMATE(0.1 * i)} mood={laugh ? "laugh" : "neutral"} t={t + i * 0.3} p={pose(laugh ? "point" : "phone", { turn: -0.4 })} flip seed={70 + i} hold={laugh ? undefined : PHONE} /></g>)}
      {[440, 620].map((x) => <rect key={x} x={x - 70} y={470} width={140} height={330} fill="#5E6672" />)}
    </Layer>
    <Layer>
      <Grad id="visF" x={-200} y={900} w={2320} h={200} from="#A3A9B3" to="#7C8390" />
      {back}
      {children}
      <rect x={-200} y={940} width={2320} height={110} fill="#4F5663" stroke="#2A2F38" strokeWidth={6} />
      <rect x={934} y={360} width={52} height={590} fill="#BFE6F5" opacity={0.45} />
      <rect x={926} y={360} width={12} height={590} fill="#2A2F38" /><rect x={982} y={360} width={12} height={590} fill="#2A2F38" />
      <rect x={910} y={348} width={100} height={18} rx={4} fill="#2A2F38" />
      {[420, 520, 640].map((y) => <line key={y} x1={944} y1={y + 40} x2={976} y2={y} stroke="#FFFFFF" strokeWidth={5} opacity={0.8} />)}
    </Layer>
  </>
);
const Dad: React.FC<{ t: number; mood?: any; p?: ReturnType<typeof pose>; x?: number; hold?: React.ReactNode; k?: number }> = ({ t, mood = "nervous", p = pose("phone", { turn: -0.4 }), x = 1080, hold = PHONE, k = 0.35 }) => (
  <Person x={x} y={985} look={INMATE(k)} mood={mood} t={t} p={p} flip {...say(t, "DAD")} seed={5} sweat hold={hold} />
);
const Me: React.FC<{ t: number; mood?: any; p?: ReturnType<typeof pose>; hold?: React.ReactNode }> = ({ t, mood = "deadpan", p = pose("phone", { turn: 0.4 }), hold = PHONE }) => (
  <Person x={870} y={985} look={ME} mood={mood} t={t} p={p} {...say(t, "YOU")} seed={1} hold={hold} />
);
const Ella: React.FC<{ t: number; mood?: any; p?: ReturnType<typeof pose>; hold?: React.ReactNode; x?: number }> = ({ t, mood = "sad", p = pose("holdBoth", { turn: 0.4 }), hold, x = 780 }) => (
  <Person x={x} y={985} look={ELLA} mood={mood} t={t} p={p} {...say(t, "ELLA")} seed={3} hold={hold} />
);

let HOOK: [string, string] = ["HE TRIED TO STEAL MY $2.4B", "NOW HE NEEDS MY MONEY"];
// 0: he slams his hand on the glass, begging; cut inside the line to your face; 1: wide: the glass between you
const Hook: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(1) - 0.1) {
    const you = t >= F(0, 0.45);
    return (
      <AbsoluteFill>
        <VFrame t={t} cam={you ? cuts(t, [[F(0, 0.45), C(860, 520, 2.2), C(860, 505, 2.4)]], t1) : cuts(t, [[0, C(1060, 530, 2.0), C(1060, 515, 2.2)]], t1)}>
          <Visit t={t}><Me t={t} mood={you ? "smug" : "deadpan"} /><Dad t={t} mood="cry" p={pose(you ? "phone" : "holdBoth", { turn: -0.4 })} hold={you ? PHONE : null} /></Visit>
        </VFrame>
        <HookCard t={t} l1={HOOK[0]} l2={HOOK[1]} c="#6BFFA6" until={S(1) - 0.1} top={1130} />
        {!React.useContext(LongCtx).on && <div style={{ position: "absolute", top: 1020, left: 50, zIndex: 3, padding: "10px 30px", borderRadius: 20, background: "#FFE14A", border: "6px solid #0B0E1A", fontFamily: font, fontWeight: 900, fontSize: 68, color: "#0B0E1A", transform: "rotate(-4deg)" }}>PART 7</div>}
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(1) - 0.1, C(970, 590, 1.45), C(970, 580, 1.55)]], t1)}>
        <Visit t={t}><Me t={t} /><Dad t={t} mood="sad" /></Visit>
      </VFrame>
      <Label t={t} at={S(1) + 0.3} y={1250} text="COUNTY JAIL · VISITING ROOM" bg="#9FD3F0" />
      <BigWord t={t} at={F(1, 0.6)} text="BEGGING" c="#FFE14A" top={420} size={170} />
    </AbsoluteFill>
  );
};

// 2: you, the owner: label; 3: the vote card; Ella walks in behind you
const Recap: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(3) - 0.1) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(2) - 0.1, C(900, 560, 1.8), C(900, 545, 1.95)]], t1)}>
        <Visit t={t}><Me t={t} mood="determined" /><Dad t={t} mood="worried" /></Visit>
      </VFrame>
      <Label t={t} at={S(2) + 0.3} y={1250} text="16 · SECRETLY OWNS HIS COMPANY" bg="#6BFFA6" />
    </AbsoluteFill>
  );
  const w = ease(t, S(3), F(3, 0.8)), k = ease(t, S(3), S(3) + 0.8), bar = (n: number) => `${Math.round((n / 652) * 100 * k)}%`;
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(3) - 0.1, C(900, 590, 1.45), C(900, 580, 1.55)]], t1)}>
        <Visit t={t}><Ella t={t} x={600 + 190 * w} mood="sad" p={w < 1 ? pose(walk(t, 0.8), { turn: 0.4 }) : pose("holdBoth", { turn: 0.4 })} /><Me t={t} /><Dad t={t} mood="shocked" /></Visit>
      </VFrame>
      {!YT && <div style={{ position: "absolute", left: 70, right: 70, top: 1100, borderRadius: 40, background: "#FFFFFF", border: "10px solid #0B0E1A", transform: `scale(${Math.min(1, ease(t, S(3), S(3) + 0.3))}) rotate(-2deg)`, fontFamily: font, fontWeight: 900, padding: "22px 30px" }}>
        <div style={{ fontSize: 38, color: "#6B7390" }}>YOUR VOTE · PART 6</div>
        {([["B  LEAVE HIM IN JAIL", 652, "#6BFFA6"], ["A  PAY HIS BAIL", 14, "#FF6B6B"]] as const).map(([l, n, c]) => (
          <div key={l} style={{ marginTop: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 46, color: "#0B0E1A" }}><span>{l}</span><span>{Math.round(n * k)}</span></div>
            <div style={{ height: 32, borderRadius: 16, background: "#E8E8F0" }}><div style={{ width: bar(n), height: 32, borderRadius: 16, background: c }} /></div>
          </div>
        ))}
        <div style={{ marginTop: 16, fontSize: 40, color: "#C8343F" }}>+ "ASK ELLA FIRST"</div>
      </div>}
    </AbsoluteFill>
  );
};

// 4: he turns on the charm for Ella; 5: you hold up the check; 6: he lunges at the glass
const VisitShot: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(5) - 0.1) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(4) - 0.1, C(1040, 530, 2.0), C(1040, 515, 2.15)]], t1)}>
        <Visit t={t}><Ella t={t} x={790} mood="sad" /><Me t={t} hold={null} p={pose("stand", { turn: 0.4 })} /><Dad t={t} mood="happy" p={pose("phone", { turn: -0.4 })} /></Visit>
      </VFrame>
      <BigWord t={t} at={F(4, 0.5)} text={"\"I'M YOUR DAD\""} c="#9FD3F0" top={420} size={130} />
    </AbsoluteFill>
  );
  if (t < S(6) - 0.1) {
    const up = ease(t, S(5), S(5) + 0.5);
    return (
      <AbsoluteFill>
        <VFrame t={t} cam={cuts(t, [[S(5) - 0.1, C(880, 500, 2.2), C(880, 485, 2.4)]], t1)}>
          <Visit t={t}><Ella t={t} x={790} mood="worried" /><Me t={t} mood="deadpan" p={pose(up < 1 ? "hold" : "holdUp", { turn: 0.4 })} hold={CHECK} /><Dad t={t} mood="shocked" /></Visit>
        </VFrame>
        {t >= F(5, 0.35) && (
          <div style={{ position: "absolute", left: 120, right: 120, top: 1150, padding: "18px 20px 24px", borderRadius: 30, background: "#E8F6EA", border: "10px solid #0B0E1A", textAlign: "center", fontFamily: font, fontWeight: 900, transform: `scale(${Math.min(1, ease(t, F(5, 0.35), F(5, 0.35) + 0.25) * 1.15)}) rotate(-2deg)` }}>
            <div style={{ fontSize: 40, color: "#6B7390", letterSpacing: 3 }}>HIS BAIL</div>
            <div style={{ fontSize: 130, color: "#1FA463", lineHeight: 1 }}>$1,000,000</div>
          </div>
        )}
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(6) - 0.1, C(1050, 520, 2.15), C(1040, 505, 2.35)]], t1)}>
        <Visit t={t}><Me t={t} mood="deadpan" p={pose("holdUp", { turn: 0.4 })} hold={CHECK} /><Dad t={t} x={1070} mood="laugh" p={pose("holdBoth", { turn: -0.4 })} hold={null} /></Visit>
      </VFrame>
      <BigWord t={t} at={F(6, 0.4)} text="GIVE IT!" c="#FF6B6B" top={420} size={170} />
    </AbsoluteFill>
  );
};

// 7: his Part 1 line, quoted, then the check goes to Ella; 8: Ella, check in hand; 9: the guard drags him back,
// the booths laugh; 10: he screams her name through the glass
const Payoff: React.FC<ShotProps> = ({ t, t1 }) => {
  if (t < S(8) - 0.1) {
    const give = ease(t, F(7, 0.6), F(7, 0.85));
    return (
      <AbsoluteFill>
        <VFrame t={t} cam={cuts(t, [[S(7) - 0.1, C(900, 540, 1.85), C(880, 525, 2.0)]], t1)}>
          <Visit t={t}>
            <Me t={t} mood="smug" p={pose(give > 0.5 ? "stand" : give > 0 ? "reach" : "holdUp", { turn: give > 0 ? -0.4 : 0.4 })} hold={give > 0.5 ? null : CHECK} />
            <Ella t={t} x={790} mood={give > 0.5 ? "shocked" : "sad"} p={pose(give > 0.5 ? "hold" : "holdBoth", { turn: 0.4 })} hold={give > 0.5 ? CHECK : undefined} />
            <Dad t={t} mood={give > 0.5 ? "shocked" : "nervous"} hold={null} p={pose("stand", { turn: -0.4 })} />
          </Visit>
        </VFrame>
        {t < F(7, 0.55) && (
          <div style={{ position: "absolute", left: 80, right: 80, top: 370, padding: "22px 30px", borderRadius: 30, background: "#FBF4E2", border: "8px solid #0B0E1A", fontFamily: font, fontWeight: 900, transform: `scale(${Math.min(1, 0.6 + ease(t, S(7) - 0.1, S(7) + 0.15))}) rotate(2deg)` }}>
            <div style={{ fontSize: 34, color: "#8A6A4C", letterSpacing: 3 }}>PART 1 · HIM, ON HIS PORCH</div>
            <div style={{ fontSize: 60, color: "#0B0E1A", lineHeight: 1.15 }}>"Kid, you can't even afford her dinner."</div>
          </div>
        )}
        {t >= F(7, 0.6) && <BigWord t={t} at={F(7, 0.62)} text="SO IT'S HERS" c="#6BFFA6" top={420} size={150} />}
      </AbsoluteFill>
    );
  }
  if (t < S(9) - 0.1) return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(8) - 0.1, C(800, 520, 2.15), C(800, 505, 2.35)]], t1)}>
        <Visit t={t}><Me t={t} mood="happy" hold={null} p={pose("stand", { turn: -0.2 })} /><Ella t={t} x={740} mood="determined" p={pose("hold", { turn: 0.4 })} hold={CHECK} /></Visit>
      </VFrame>
      <Label t={t} at={F(8, 0.3)} y={1250} text="HER OWN PLACE" bg="#FFE14A" />
    </AbsoluteFill>
  );
  if (t < S(10) - 0.1) {
    const d = ease(t, S(9) + 0.2, t1 > S(10) ? S(10) : t1);
    return (
      <AbsoluteFill>
        <VFrame t={t} cam={cuts(t, [[S(9) - 0.1, C(1130, 590, 1.5), C(1150, 580, 1.6)]], t1)}>
          <Visit t={t} laugh back={<Person x={1220 + 120 * d} y={985} look={GUARD} mood="deadpan" t={t} p={pose(d > 0 ? walk(t, 0.7) : "stand", { turn: 0.4 })} seed={31} />}>
            <Me t={t} mood="smug" hold={null} p={pose("hips", { turn: 0.4 })} />
            <Dad t={t} x={1080 + 140 * d} mood="cry" hold={null} p={pose("holdBoth", { turn: -0.4 })} />
          </Visit>
        </VFrame>
        <BigWord t={t} at={F(9, 0.5)} text="HA HA HA" c="#FFE14A" top={420} size={160} />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={cuts(t, [[S(10) - 0.1, C(1170, 530, 2.0), C(1180, 515, 2.15)]], t1)}>
        <Visit t={t} laugh back={<Person x={1340} y={985} look={GUARD} mood="deadpan" t={t} p={pose("stand", { turn: 0.4 })} seed={31} />}>
          <Dad t={t} x={1220} mood="cry" hold={null} p={pose("reach", { turn: -0.4 })} />
        </Visit>
      </VFrame>
    </AbsoluteFill>
  );
};

// 11: night, your phone buzzes; 12: the news alert; 13: you; 14: the bank screen: your company's account
const Twist: React.FC<ShotProps> = ({ t, t1 }) => {
  const phone = t >= S(12) - 0.1;
  return (
    <AbsoluteFill>
      <VFrame t={t} cam={t < S(13) - 0.1 ? cuts(t, [[S(11) - 0.1, C(1060, 640, 1.5), C(1060, 630, 1.6)]], t1) : cuts(t, [[S(13) - 0.1, C(1000, 560, 2.2), C(1000, 545, 2.4)]], t1)}>
        <Bedroom t={t} clock="11:47" day="WED" night>
          <Person x={1000} y={985} look={ME} mood={t < S(12) ? "sleepy" : t < S(14) ? "shocked" : "angry"} t={t} p={pose("phone", { turn: 0.2, head: 6 })} {...say(t, "YOU")} seed={1} hold={CELL} />
        </Bedroom>
      </VFrame>
      {phone && t < S(14) - 0.1 && (
        <div style={{ position: "absolute", left: 90, right: 90, top: 360, padding: "22px 30px", borderRadius: 34, background: "#FFFFFF", border: "8px solid #0B0E1A", fontFamily: font, fontWeight: 900, transform: `scale(${Math.min(1, ease(t, S(12) - 0.1, S(12) + 0.2))})` }}>
          <div style={{ fontSize: 32, color: "#6B7390" }}>NEWS · NOW</div>
          <div style={{ fontSize: 58, color: "#0B0E1A", lineHeight: 1.15 }}>Rick Dawson released. Bail paid in full.</div>
        </div>
      )}
      {t >= S(14) - 0.1 && (
        <div style={{ position: "absolute", left: 90, right: 90, top: 340, padding: "22px 30px", borderRadius: 34, background: "#FFFFFF", border: "10px solid #D9434F", fontFamily: font, fontWeight: 900, transform: `scale(${Math.min(1, ease(t, S(14) - 0.1, S(14) + 0.2))}) rotate(-2deg)` }}>
          <div style={{ fontSize: 34, color: "#6B7390" }}>BAIL PAYMENT · $1,000,000</div>
          <div style={{ fontSize: 34, color: "#6B7390", marginTop: 14 }}>PAID FROM</div>
          <div style={{ fontSize: 62, color: "#D9434F", lineHeight: 1.1 }}>YOUR COMPANY · MAIN ACCOUNT</div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// 15: the vote rides the last story shot: you, phone in hand, at night
const End: React.FC<ShotProps> = ({ t, t1 }) => (
  <AbsoluteFill>
    <VFrame t={t} cam={cuts(t, [[0, C(1040, 600, 1.7), C(1040, 590, 1.8)]], t1)}>
      <Bedroom t={t} clock="11:48" day="WED" night>
        <Person x={1000} y={985} look={ME} mood="determined" t={t} p={pose("phone", { turn: 0.2 })} seed={1} hold={CELL} />
      </Bedroom>
    </VFrame>
    <Vote t={t} at={S(15) - 0.1} a={["FIND THE TRAITOR", "in your company"]} b={["MAKE HER DAD", "talk"]} top={330} />
    <Follow t={t} at={F(15, 0.6)} text="+ Follow for Part 8" top={1430} />
  </AbsoluteFill>
);

const shots: Record<string, React.FC<ShotProps>> = { hook: Hook, recap: Recap, visit: VisitShot, payoff: Payoff, twist: Twist, end: End };
const Main: React.FC = () => (
  <VShell titles={{ recap: "PREVIOUSLY", twist: "THAT NIGHT" }} timeline={YT ? TLY : TL} name={YT ? "own7yt" : "own7"} shots={shots} colors={{ ELLA: "#F2B33D", DAD: "#F07A2A", YOU: "#7FE3DD" }} bg="#2A2F38"
    hud={(t) => <TopCounter t={t} label="WHAT I SECRETLY OWN" value={2400000000} moving={false} c="#6BFFA6" />} />
);
// shortcut: a module-level card, set by each export before it renders; fine while each render shows one composition
export const Short: React.FC = () => { YT = false; HOOK = ["HE TRIED TO STEAL MY $2.4B", "NOW HE NEEDS MY MONEY"]; return <Main />; };
export const ShortFollow: React.FC = () => { YT = false; HOOK = ["YOU VOTED: JAIL", "ELLA GETS A SAY"]; return <Main />; };
export const ShortYT: React.FC = () => { YT = true; HOOK = ["HE TRIED TO STEAL MY $2.4B", "NOW HE NEEDS MY MONEY"]; return <Main />; };
