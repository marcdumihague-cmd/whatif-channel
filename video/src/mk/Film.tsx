// "My Stepdad Bet Our House Against Me", Part 1 (lockedin, HQ style): shots, cuts, acting, camera. Same pattern as ../pt/Film.tsx.
import React from "react";
import { AbsoluteFill, Audio, getInputProps, staticFile, useCurrentFrame } from "remotion";
import tl from "../../public/mask1/timeline.json";
import lips from "../../public/mask1/lips.json";
import { Cam, Stage, camMove, clamp, ease, easeOut, lerp, lipAt } from "../hq/core";
import { BigFaces } from "../hq/head";
import { Actor } from "../hq/body";
import * as FX from "../hq/fx";
import { BLUE, GUARD, Midnight, Mom, Nana, PUNCH, REEL, Rick, Rival, WINDUP, You } from "./cast";
import { Arena, BAR_L, Bills, Bookie, Bowl, Crunch, Env, Fly, Foot, Full, House, Key, KeyDown, Kitchen, Loot, MORNING, Mailbox, Moon, RING_L, STREET, Slip, Street } from "./sets";

type Line = { id: string; scene: string; who: string; text: string; start: number; end: number; at?: number[] };
const L = tl.lines as Line[];
const li = (id: string) => { const l = L.find((x) => x.id === id); if (!l) throw new Error(`no line "${id}"`); return l; };
const s = (id: string) => li(id).start, e = (id: string) => li(id).end, f = (id: string, k: number) => lerp(s(id), e(id), k);
const w = (id: string, word: string) => { const l = li(id), i = l.text.split(/\s+/).findIndex((x) => x.toLowerCase().replace(/[^a-z0-9]/g, "") === word); if (i < 0) throw new Error(`no word ${word} in ${id}`); return l.at?.[i] ?? lerp(l.start, l.end, i / l.text.split(/\s+/).length); }; // when a word is said
const pre = (id: string) => { const i = L.indexOf(li(id)); return i ? Math.max((L[i - 1].end + L[i].start) / 2, L[i].start - 0.14) : 0; };
const say = (t: number, who: string) => L.some((l) => l.who === who && t >= l.start && t <= l.end) ? { talk: true, lip: lipAt(lips, Math.round(t * 30)) } : { talk: false };
const C = (x: number, y: number, z: number, r = 0): Cam => ({ x, y, z, r });
export const duration = e("vote") + 0.55 + 0.6;
const face = (x: number, y: number, z: number, r = 0) => C(x, y + 150 / z, z, r);
const cuts = (t: number, end: number, segs: [number, Cam, Cam?][], shake = 1): Cam => {
  let k = 0; segs.forEach((g, i) => { if (t >= g[0]) k = i; });
  const [a, A, B = { ...A, z: A.z * 1.07 }] = segs[k];
  return FX.handheld(t, camMove(t, a, k + 1 < segs.length ? segs[k + 1][0] : end, A, B, (x, p, q) => clamp((x - p) / Math.max(0.1, q - p))), shake, k);
};
type P = { t: number; a: number; b: number };
const R = { light: RING_L }, M = { light: MORNING }, B = { light: BAR_L }, N = { light: STREET };
const swing = (t: number) => Math.sin(t * 13) * 16;
// Rick outside the ring, hanging over the top rope, her key in his fist
const LEAN = { lean: 14, sh: 20, head: -4, hx: 12, hip: 0, R: { x: -190, y: 236, h: 30, s: "grip" as const, z: 1 as const }, L: { x: 190, y: 10, h: 172, s: "grip" as const, z: 2 as const } };
const RickRopes: React.FC<{ t: number; x?: number; y?: number; key_?: boolean; k?: number } & Partial<Omit<React.ComponentProps<typeof Rick>, "t" | "x">>> = ({ t, x = 560, y = 1790, key_ = true, k = 1, ...p }) => <><Rick t={t} x={x} y={y} s={1.08} emo="furious" face={0.3} turn={0.25} {...R} {...say(t, "RICK")} {...p} pose={p.pose ?? { ...LEAN, L: { ...LEAN.L, x: LEAN.L.x + swing(t) * k, y: LEAN.L.y + Math.cos(t * 9) * 18 * k } }} />{key_ && <g transform={`translate(${x + 232 + swing(t) * k * 1.1} ${y - 930 + Math.cos(t * 9) * 18 * k}) rotate(${swing(t - 0.12) * 1.2})`}><g transform="translate(0 86)"><Key s={1.05} tag="HERS" /></g></g>}</>;

// 0: he screams at the man who hits you, waving Mom's key. The first punch lands at 0.25 s
const H1 = 0.25, H2 = w("hook", "i");
const Hook: React.FC<P> = ({ t, a, b }) => { const h3 = f("hook", 0.72), hits = [H1, h3], me = [[-9, GUARD], [H1, REEL], [H1 + 0.55, GUARD], [h3, REEL], [h3 + 0.5, GUARD]] as any, him = [[-9, PUNCH], [H1 + 0.25, GUARD], [h3 - 0.16, PUNCH], [h3 + 0.3, GUARD]] as any; return <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(570, 900, 1.04, -2), C(560, 890, 1.08, 0)], [H2, C(545, 890, 1.08, 1), C(545, 880, 1.15, 2)]], 1.5), hits)}>
    <Arena t={t} hype={1} screen={false} outside={<RickRopes t={t} x={700} emo="furious" />}>
      <Midnight t={t} x={355} y={1930} s={1.12} pose={me} emo={[[0, "shocked"], [H1 + 0.6, "determined"], [h3, "shocked"], [h3 + 0.4, "angry"]]} face={0.45} turn={[[0, 0.5], [H1 + 0.7, 0.1]]} {...R} />
      <Rival t={t} x={1270} y={1990} s={1.16} pose={him} emo="angry" face={-0.5} turn={-0.6} {...R} />
      {hits.map((h) => <React.Fragment key={h}><FX.Sparks x={545} y={1070} t={t} at={h} c="#FFD23F" n={26} /><FX.Shockwave x={545} y={1070} t={t} at={h} r={200} /></React.Fragment>)}
    </Arena>
  </Stage>
  <FX.Grade mood="night" o={0.25} />
  <FX.HookTitle t={t} l1="MY STEPDAD BET" l2="OUR HOUSE AGAINST ME" until={e("hook") - 0.05} y={330} c="#FFE11F" />
</>; };
const W1 = w("who", "he") - 0.05;
const Who: React.FC<P> = ({ t, a, b }) => { const up = W1 + 0.55, dn = b - 0.45, k = ease(t, up, up + 0.3) - ease(t, dn, dn + 0.25); return t < W1 ? <>
  <Stage cam={cuts(t, b, [[a, C(600, 800, 1.55, -2), C(600, 790, 1.72, 0)]])}><Arena t={t} hype={0.9} screen={false} outside={<RickRopes t={t} emo={[[0, "smug"]]} />} /></Stage>
  <FX.Grade mood="night" o={0.25} /><FX.NameTag t={t} at={a + 0.02} until={W1} text="YOUR STEPDAD" x={540} y={360} c="#D9303A" />
</> : <>
  <Stage cam={FX.kick(t, cuts(t, b, [[W1, face(545, 760, 1.55, 2), face(545, 750, 1.8, 0)]]), [W1])}>
    <Arena t={t} hype={0.6} screen={false}><Midnight t={t} x={540} y={1800} s={1.05} lift={k} pose={[[0, GUARD], [up - 0.3, { ...GUARD, crouch: 6, R: { x: -96, y: -150, h: 160, s: "glove", z: 2, hs: 1.05 } }], [up, { ...GUARD, crouch: 6, R: { x: -100, y: -250, h: 160, s: "glove", z: 2, hs: 1.05 } }], [dn, { ...GUARD, crouch: 6, R: { x: -96, y: -150, h: 160, s: "glove", z: 2, hs: 1.05 } }]] as any} emo={[[0, "determined"], [up, "smug"]]} face={0.12} turn={0.1} {...R} /></Arena>
  </Stage>
  <FX.Grade mood="night" o={0.25} /><FX.NameTag t={t} at={up + 0.1} until={b - 0.1} text="YOU" x={560} y={350} c="#1487D9" />
</>; };
// breakfast: he flicks your ear; you catch a fly out of the air without looking
const Fly1: React.FC<P> = ({ t, a, b }) => { const flick = w("fly", "hurt"), got = f("fly", 0.66), c = w("fly", "weakling") - 0.05, u = clamp((t - a) / (got - a)), fx = lerp(1040, 520, u) + Math.sin(t * 7) * 60 * (1 - u), fy = lerp(620, 905, u) + Math.cos(t * 9) * 80 * (1 - u); return <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(560, 930, 1.06, 1), C(560, 910, 1.14, 0)], [c, C(440, 1000, 1.38, -2), C(440, 1020, 1.46, 0)]]), [flick])}>
    <Kitchen t={t} table={<><Crunch x={575} /><Bowl x={330} /><g transform="translate(860 1330) rotate(70)"><Key s={0.62} tag="HERS" /></g></>}>
      <Rick t={t} x={830} y={1800} s={1.02} pose={[[0, { lean: 8, sh: 8, head: 4, R: { x: -150, y: 322, h: 38, s: "chest" }, L: { x: 250, y: 20, h: 110, s: "fist", z: 1 } }], [flick - 0.12, { lean: 14, sh: 10, head: 6, R: { x: -150, y: 322, h: 38, s: "chest" }, L: { x: 360, y: -10, h: 96, s: "point", z: 1, f: 1.1 } }], [flick + 0.4, { lean: -4, sh: 8, head: -8, R: { x: -150, y: 322, h: 38, s: "chest" }, L: { x: 150, y: 322, h: -38, s: "chest" } }]] as any} emo={[[0, "smug"], [flick + 0.4, "laugh"]]} face={-0.35} turn={-0.4} {...M} {...say(t, "RICK")} />
      <You t={t} x={350} y={1850} s={1.02} pose={[[0, { sh: -10, head: 6, lean: 3, R: { x: -90, y: 330, h: 40, s: "flat" }, L: { x: 90, y: 330, h: -40, s: "flat" } }], [flick, { sh: -4, head: -14, lean: -5, R: { x: -90, y: 330, h: 40, s: "flat" }, L: { x: 90, y: 330, h: -40, s: "flat" } }], [got - 0.14, { sh: 2, head: 4, lean: 2, R: { x: -90, y: 330, h: 40, s: "flat" }, L: { x: 190, y: 60, h: 160, s: "fist", z: 1 } }]] as any} emo={[[0, "sad"], [flick, "shocked"], [got, "neutral"], [got + 0.25, "smug"]]} face={0.12} turn={[[0, 0.15], [got, -0.1]]} {...M} />
      {t < got && <g transform={`translate(${fx} ${fy})`}><Fly t={t} s={1.5} /></g>}
      <FX.Sparks x={470} y={700} t={t} at={flick} c="#FFFFFF" n={10} power={0.5} /><FX.Shockwave x={545} y={905} t={t} at={got} r={130} c="#1FA8FF" dur={0.35} />
    </Kitchen>
  </Stage>
  <FX.Grade mood="golden" o={0.3} />
</>; };
// 3 men, 3 punches: each flies out of the picture
const FOES: [React.ComponentProps<typeof Actor>["who"], number][] = [["BRETT", 1.14], ["COLT", 1.06], ["DEAN", 1.1]];
const Wins: React.FC<P> = ({ t, a, b }) => { const step = (e("wins") - a) * 0.62 / 3, end = a + step * 3, i = Math.min(2, Math.floor((t - a) / step)), st = a + i * step, hit = st + (i ? 0.26 : 0.06), u = clamp((t - hit) / 0.42), foe = FOES[i], fin = t >= end; return <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(540, 900, 1.04, -2), C(540, 900, 1.1, 1)], [end, C(540, 850, 1.0, 0), C(540, 780, 1.24, 0)]]), [hit])}>
    <Arena t={t} hype={1}>{fin
      ? <Midnight t={t} x={540} y={1740} s={1.02} pose={[[0, GUARD], [end, { lean: -3, sh: 20, hip: 0, head: -4, feet: [-110, 104], R: { x: -230, y: -230, h: 190, s: "glove", z: 2, hs: 1.3 }, L: { x: 240, y: -230, h: -190, s: "glove", z: 2, hs: 1.3 } }]] as any} emo="smug" face={0.1} {...R} />
      : <><Midnight t={t} x={270} y={1740} s={1} pose={i ? [[0, WINDUP], [hit - 0.22, PUNCH]] as any : PUNCH} emo="furious" face={0.5} turn={0.5} {...R} />
        <g transform={`translate(${760 + u * u * 760 + u * 120} ${1740 - u * 640}) rotate(${u * 75} 0 -700)`} opacity={u >= 1 ? 0 : 1}><Actor who={foe[0]} t={t} x={i ? lerp(260, 0, easeOut(t, st, hit)) : 0} y={0} s={foe[1]} pose={[[0, GUARD], [hit, REEL]] as any} emo={t < hit ? "angry" : "shocked"} face={-0.4} turn={-0.4} shadow={u === 0} {...R} /></g>
        <FX.Sparks x={690} y={740} t={t} at={hit} c={BLUE} n={34} power={1.3} /><FX.ImpactLines x={690} y={740} t={t} at={hit} c="#FFFFFF" dur={0.3} /></>}
    </Arena>
  </Stage>
  <FX.Grade mood="night" o={0.2} />
  {!fin ? <FX.Slam key={i} pop={i > 0} t={t} at={i ? st : hit + 0.02} until={st + step - 0.05} text={`${29 + i} - 0`} c="#FFE11F" y={330} /> : <FX.Slam t={t} at={end + 0.05} until={b} text="NEVER LOST" c="#FFE11F" y={330} />}
</>; };
const MomEnv: React.FC<P> = ({ t, a, b }) => { const op = f("env", 0.12), c = w("env", "who"); return <>
  <Stage cam={cuts(t, b, [[a, C(560, 930, 1.05, -1), C(560, 910, 1.12, 0)], [c, C(555, 1010, 1.2, 2), C(570, 1020, 1.28, 1)]])}>
    <Kitchen t={t} table={<><Crunch x={520} /><Bowl x={290} /></>}>
      <Mom t={t} x={770} y={1800} s={1.04} pose={{ lean: -2, sh: 14, head: -4, R: { x: -90, y: 300, h: 120, s: "grip", z: 1 }, L: { x: 110, y: 290, h: -120, s: "grip", z: 1 } }} emo={[[0, "shocked"], [op + 0.4, "happy"], [c, "love"]]} face={-0.15} turn={[[0, -0.1], [c, -0.35]]} {...M} {...say(t, "MOM")} />
      <g transform={`translate(${762} ${1172 + Math.sin(t * 5) * 6}) rotate(${Math.sin(t * 4) * 4})`}><Env s={0.95} open={ease(t, op, op + 0.25)} money={t > op + 0.1} /></g>
      <FX.Sparks x={762} y={1060} t={t} at={op + 0.12} c="#7CFFB2" n={22} />
      <You t={t} x={300} y={1870} s={1.02} pose={{ sh: -8, head: 10, lean: 6, R: { x: -90, y: 330, h: 40, s: "flat" }, L: { x: 170, y: 190 + Math.sin(t * 5) * 30, h: 170, s: "grip", z: 1 } }} emo={[[0, "neutral"], [c, "smug"]]} face={0.2} turn={[[0, 0.3], [c + 0.2, -0.15]]} {...M} holdL={<g transform="rotate(10)"><path d="M0 40V-60" stroke="#1A1428" strokeWidth={20} strokeLinecap="round" /><path d="M0 40V-60" stroke="#D9DDEA" strokeWidth={10} strokeLinecap="round" /><ellipse cy={-78} rx={18} ry={26} fill="#D9DDEA" stroke="#1A1428" strokeWidth={6} /></g>} />
    </Kitchen>
  </Stage>
  <FX.Grade mood="golden" o={0.3} />
  <FX.NameTag t={t} at={a + 0.05} until={c - 0.05} text="YOUR MOM" x={770} y={400} c="#E8588A" />
</>; };
const BillsShot: React.FC<P> = ({ t, a, b }) => { const c = w("bills", "with") - 0.05, put = f("bills", 0.4); return t < c ? <>
  <Stage cam={cuts(t, b, [[a, C(560, 940, 1.04, 1), C(580, 920, 1.12, 0)]])}>
    <Street t={t} house={760}><Mailbox x={800} open={t < put + 0.12 ? 1 : 0} flag={ease(t, put + 0.15, put + 0.35)} /><You t={t} x={330} s={1.02} pose={[[0, { R: { x: -150, y: 438, h: -2, s: "relaxed" }, L: { x: 170, y: 330, h: 40, s: "grip", z: 1 } }], [put - 0.45, "reachOut"], [put + 0.15, { ...GUARD, crouch: 4, feet: [-66, 64], R: { x: -150, y: 438, h: -2, s: "relaxed" }, L: { x: 60, y: -150, h: 150, s: "point", z: 2 } }]] as any} emo={[[0, "worried"], [put + 0.15, "smug"]]} face={0.4} turn={[[0, -0.4], [put - 0.5, 0.5], [put + 0.2, 0.05]]} {...N} holdL={t < put + 0.05 ? <g transform="translate(20 100) rotate(-46)"><Env s={0.8} /></g> : undefined} />
    </Street>
  </Stage>
  <FX.Grade mood="night" o={0.3} /><FX.Slam t={t} at={a + 0.1} until={c - 0.1} text="YOU DO" c="#5CC4FF" y={185} />
</> : <>
  <Stage cam={FX.kick(t, cuts(t, b, [[c, C(540, 900, 1.1, -1), C(540, 890, 1.18, 0)]]), [c])}>
    <Arena t={t} hype={1}><Midnight t={t} x={500} y={1760} s={1.04} pose={{ lean: -3, sh: 8, hip: 10, head: -3, feet: [-100, 100], R: { x: -240, y: -220, h: 190, s: "glove", z: 2, hs: 1.3 }, L: { x: 140, y: 200, h: 70, s: "glove", z: 1, hs: 1.1 } }} emo="happy" face={0.15} {...R} /><g transform="translate(740 1010) rotate(12)"><Bills n={6} s={1.5} /></g></Arena>
  </Stage>
  <FX.Grade mood="night" o={0.2} /><FX.Slam t={t} at={c + 0.05} until={b} text="$2,000 A WEEK" c="#3DDC84" y={330} />
</>; };
const Bank: React.FC<P> = ({ t, a, b }) => { const gr = f("bank", 0.24), bend = f("bank", 0.62), k = ease(t, gr, gr + 0.25); return <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(650, 900, 1.16, -1), C(640, 890, 1.24, 0)], [bend, C(260, 860, 1.42, 2), C(260, 860, 1.56, 1)]]), [gr])}>
    <Kitchen t={t} table={<Bowl x={210} />}>
      <Mom t={t} x={620} y={1800} pose={[[0, { R: { x: -90, y: 190, h: 120, s: "grip", z: 1 }, L: { x: 110, y: 180, h: -120, s: "grip", z: 1 } }], [gr, "slump"]] as any} emo={[[0, "happy"], [gr, "shocked"], [gr + 0.5, "worried"]]} face={0.2} turn={0.35} {...M} />
      <Rick t={t} x={920} y={1800} s={1.04} pose={[[0, { lean: 12, sh: 8, head: 4, R: { x: -150, y: 322, h: 38, s: "chest" }, L: { x: 260, y: 170, h: 100, s: "open", z: 1 } }], [gr + 0.08, { lean: -6, sh: 10, head: -6, R: { x: -150, y: 322, h: 38, s: "chest" }, L: { x: 80, y: 250, h: 160, s: "grip", z: 1 } }]] as any} emo="smug" face={-0.35} turn={-0.4} {...M} {...say(t, "RICK")} />
      <g transform={`translate(${lerp(655, 850, k)} ${lerp(1115, 1120, k)}) rotate(${lerp(0, -14, k) + Math.sin(t * 6) * 4})`}><Env open={1} money s={0.9} /></g>
      <You t={t} x={215} y={1880} s={1.02} pose={{ sh: 6, head: 6, lean: 4, R: { x: -90, y: 330, h: 40, s: "flat" }, L: { x: 130, y: 90, h: 180, s: "fist", z: 1 } }} emo={[[0, "neutral"], [gr, "worried"], [bend, "angry"]]} face={0.25} turn={0.4} {...M} holdL={<g><path d={`M0 40Q0 -20 ${ease(t, bend, bend + 0.3) * 60} -60`} stroke="#1A1428" strokeWidth={20} strokeLinecap="round" fill="none" /><path d={`M0 40Q0 -20 ${ease(t, bend, bend + 0.3) * 60} -60`} stroke="#D9DDEA" strokeWidth={10} strokeLinecap="round" fill="none" /><ellipse cx={ease(t, bend, bend + 0.3) * 78} cy={-64 + ease(t, bend, bend + 0.3) * 14} rx={22} ry={20} fill="#D9DDEA" stroke="#1A1428" strokeWidth={6} /></g>} />
    </Kitchen>
  </Stage>
  <FX.Grade mood="golden" o={0.3} />
</>; };
const BookieMan: React.FC<{ t: number; x?: number } & Partial<React.ComponentProps<typeof Actor>>> = ({ t, x = 800, ...p }) => <Actor who="TANNER" t={t} x={x} y={1840} pose="handsClasped" emo="smug" face={-0.3} turn={-0.35} {...B} {...p} />;
const BK2 = w("bookie", "loses") - 0.3, BK3 = w("bookie", "so") - 0.05;
const BookieShot: React.FC<P> = ({ t, a, b }) => { const slam = w("bookie", "bookie"), sw = ease(t, BK2 + 0.25, BK2 + 0.65), down = w("bookie", "key") + 0.05; return t >= BK3 ? <Full t={t} a={BK3} r={1}><KeyDown t={t} at={down} /></Full> : <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(540, 920, 1.05, 1), C(540, 905, 1.12, 0)], [BK2, C(430, 860, 1.25, -2), C(420, 850, 1.36, -3)]]), [slam, BK2 + 0.3])}>
    <Bookie t={t} bookie={<BookieMan t={t} pose={[[0, "handsClasped"], [BK2 + 0.1, { lean: 8, L: { x: 330, y: 250, h: 80, s: "flat", z: 1 } }]] as any} emo={[[0, "smug"], [BK2, "laugh"]]} />} counter={t < slam - 0.06 ? null : <g transform={`translate(${540 + sw * 330} 1330) rotate(${sw * 10})`}><Bills n={6} s={0.95} /></g>}>
      <Rick t={t} x={250} y={1880} s={1.06} pose={[[0, { lean: 6, sh: 12, R: { x: -150, y: 322, h: 38, s: "chest" }, L: { x: 190, y: 210, h: 100, s: "grip", z: 1 } }], [slam - 0.2, { lean: 14, sh: 4, R: { x: -150, y: 322, h: 38, s: "chest" }, L: { x: 260, y: 260, h: 60, s: "flat", z: 1 } }], [BK2 + 0.15, { lean: -4, sh: 26, head: -8, R: { x: -96, y: -170, h: 150, s: "grip", z: 2 }, L: { x: 100, y: -170, h: -150, s: "grip", z: 2 } }]] as any} emo={[[0, "smug"], [BK2 + 0.1, "shocked"], [BK2 + 0.6, "furious"]]} face={0.3} turn={0.4} {...B} holdL={t < slam - 0.06 ? <g transform="translate(0 40) rotate(180)"><Bills n={6} s={0.95} /></g> : undefined} />
    </Bookie>
  </Stage>
  <FX.Grade mood="emergency" o={0.12} />
  <FX.Slam t={t} at={BK2 + 0.3} until={BK3 - 0.1} text="LOST IT ALL" c="#FF4A4A" y={330} />
</>; };
const HouseBet: React.FC<P> = ({ t, a, b }) => { const c = w("house", "against") - 0.04; return <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, face(330, 730, 1.5, 3), face(330, 725, 1.7, 4)], [c, C(560, 860, 1.12, -2), C(570, 850, 1.24, -1)]], 1.4), [a + 0.1, c])}>
    <Bookie t={t} bookie={<BookieMan t={t} emo={[[0, "shocked"], [c + 0.3, "smug"]]} pose={{ sh: 14, R: { x: -60, y: 230, h: 90, s: "chest", z: 1 } }} />} counter={<g transform="translate(560 1270) rotate(64)"><Key s={0.95} tag="HERS" /></g>}>
      <Rick t={t} x={290} y={1880} s={1.08} pose={{ lean: 16, sh: 14, head: 2, R: { x: -170, y: 300, h: 30, s: "fist" }, L: { x: 330, y: 200, h: 70, s: "point", z: 1 } }} emo="furious" face={0.3} turn={0.35} {...B} {...say(t, "RICK")} />
    </Bookie>
  </Stage>
  <FX.Grade mood="emergency" o={0.2} />
  <FX.Slam t={t} at={w("house", "house") - 0.05} until={b} text="THE HOUSE" c="#FFE11F" y={310} />
</>; };
const Y1 = w("yours", "every"), Y2 = w("yours", "so") - 0.05;
const Yours: React.FC<P> = ({ t, a, b }) => { const own = w("yours", "yours"); return t < Y2 ? <Full t={t} a={a} r={-1} z={0.04}><Slip t={t} at={Y1} /></Full> : <>
  <Stage cam={FX.kick(t, cuts(t, b, [[Y2, C(540, 930, 1.0, 0), C(540, 910, 1.1, 0)]]), [own - 0.1])}>
    <Street t={t} day house={600} sign={<g transform={`translate(520 500) scale(${t > own - 0.15 ? lerp(1.5, 1, easeOut(t, own - 0.15, own)) : 0}) rotate(-8)`}><rect x={-250} y={-78} width={500} height={150} rx={18} fill={BLUE} stroke="#1A1428" strokeWidth={12} /><text x={0} y={38} textAnchor="middle" fontFamily={FX.font} fontWeight={900} fontSize={112} fill="#FFFFFF">YOURS</text></g>}>
      <Midnight t={t} x={760} y={1740} s={1.02} pose={{ lean: -4, sh: 6, hip: 14, head: -4, R: { x: -150, y: 322, h: 38, s: "glove", hs: 1 }, L: { x: 190, y: 60, h: 150, s: "glove", z: 1, hs: 1.1 } }} emo="smug" face={-0.3} turn={-0.15} light={MORNING} /><g transform={`translate(560 ${900 + Math.sin(t * 5) * 8}) rotate(${Math.sin(t * 4) * 12})`}><Key s={0.8} tag={t > own - 0.15 ? "YOURS" : "HERS"} /></g>
      <g transform="translate(180 1790)" stroke="#1A1428" strokeWidth={8} strokeLinejoin="round"><rect x={-130} y={-190} width={260} height={190} rx={18} fill="#8A5636" /><path d="M-50 -190V-226H50V-190M-80 -190V0M80 -190V0" fill="none" strokeWidth={12} /></g>
      <Rick t={t} x={190} y={1960} s={0.86} pose={{ sh: 10, head: 10, lean: 8, R: { x: -70, y: -20, h: 150, s: "flat", z: 2 }, L: { x: 70, y: -20, h: -150, s: "flat", z: 2 } }} emo="cry" tears face={0.2} light={MORNING} />
    </Street>
  </Stage>
  <FX.Grade mood="golden" o={0.2} />
</>; };
const NanaShot: React.FC<P> = ({ t, a, b }) => { const c = w("nana", "hit") - 0.05; return <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(530, 930, 1.12, 1), C(530, 910, 1.2, 0)], [c, C(500, 900, 1.14, -3), C(505, 890, 1.24, -2)]], 1.2), [c])}>
    <Arena t={t} hype={0.8} screen={false}>
      <g stroke="#1A1428" strokeWidth={8} strokeLinejoin="round"><rect x={610} y={1530} width={330} height={190} fill="#C98F58" /><path d="M610 1590H940M610 1650H940" /></g>
      <Midnight t={t} x={280} y={1760} s={1.02} pose={[[0, { ...GUARD, crouch: 60, lean: 10, sh: -4, head: 10, R: { x: -110, y: 330, h: 30, s: "glove", z: 1 }, L: { x: 120, y: 330, h: -30, s: "glove", z: 1 } }], [c + 0.05, REEL]] as any} emo={[[0, "worried"], [c, "shocked"]]} face={0.35} turn={0.4} {...R} />
      <Nana t={t} x={770} y={1532} s={0.88} pose={[[0, { lean: 10, sh: 8, head: 4, R: { x: -150, y: 322, h: 38, s: "chest" }, L: { x: 260, y: 90, h: 92, s: "point", z: 1 } }], [c - 0.1, { lean: 18, sh: 16, head: 6, R: { x: 210, y: 40, h: 100, s: "fist", z: 1 }, L: { x: 300, y: 10, h: 100, s: "fist", z: 1 } }]] as any} emo={[[0, "angry"], [c, "furious"]]} face={-0.35} turn={-0.4} {...R} {...say(t, "NANA")} />
      <FX.Sparks x={400} y={860} t={t} at={c + 0.05} c="#8FD8FF" n={40} dir={-160} spread={120} power={1.1} />
    </Arena>
  </Stage>
  <FX.Grade mood="night" o={0.2} />
  <FX.NameTag t={t} at={a + 0.05} until={c - 0.05} text="NANA, YOUR COACH" x={760} y={400} c="#D98A00" />
</>; };
const CH1 = w("cheat", "but") - 0.1, CH2 = w("cheat", "foot") - 0.05, FT = CH2 + 0.4;
const Cheat: React.FC<P> = ({ t, a, b }) => t < CH1 ? <>
  <Stage cam={cuts(t, b, [[a, C(540, 900, 1.12, -3), C(480, 850, 1.36, -5)]], 0.6)}>
    <Arena t={t} hype={1} screen={false}><Rival t={t} x={860} y={1750} s={1.1} pose={{ ...REEL, lean: -6 }} emo={[[0, "worried"], [a + 0.5, "scared"]]} face={-0.4} turn={-0.4} {...R} /><circle cx={70} cy={1040} r={190 + Math.sin(t * 20) * 16} fill={BLUE} opacity={0.35} /><circle cx={70} cy={1040} r={120} fill="#BFE9FF" opacity={0.5} />
      <Midnight t={t} x={330} y={1760} s={1.04} pose={WINDUP} emo="furious" face={0.5} turn={0.5} {...R} /></Arena>
  </Stage>
  <FX.Grade mood="night" o={0.35} /><FX.Slam t={t} at={w("cheat", "punch") - 0.1} until={CH1} text="1 PUNCH" c="#5CC4FF" y={330} />
</> : t < FT ? <><Full t={t} a={CH1} r={-2} z={0.08}><g transform="translate(1080 0) scale(-1 1)"><Foot t={t} a={CH1} at={CH2 - 0.1} /></g></Full><FX.Grade mood="night" o={0.2} /></> : (() => {
  // he yanks: you tip over slowly, the orange glove lands, then the floor
  const hit = FT + 0.5, land = b - 0.42, u = t < hit ? 0.2 * ease(t, FT, hit) : 0.2 + 0.8 * clamp((t - hit) / (land - hit)) ** 2.2, bounce = t > land ? Math.abs(Math.sin((t - land) * 16)) * Math.exp(-(t - land) * 9) : 0;
  return <>
    <Stage cam={FX.kick(t, cuts(t, b, [[FT, C(520, 960, 1.06, -3), C(560, 1010, 1.09, 3)]], 1.2), [hit, land])}>
      <Arena t={t} hype={1} screen={false} outside={<RickRopes t={t} x={110} emo="laugh" key_={false} pose={{ crouch: 150, lean: 16, sh: 10, head: 8, R: { x: -170, y: 200, h: 30, s: "grip" }, L: { x: 150, y: 360, h: 60, s: "grip", z: 1 } }} />}>
        <Rival t={t} x={980} y={1740} s={1.08} pose={[[0, GUARD], [hit - 0.18, { ...PUNCH, L: { ...PUNCH.L, x: 235 } }], [hit + 0.3, GUARD]] as any} emo={[[0, "angry"], [hit + 0.3, "smug"]]} face={-0.5} turn={-0.5} {...R} />
        <g transform={`translate(${lerp(400, -60, u)} ${1740 - bounce * 26}) rotate(${84 * u - bounce * 3})`}><Midnight t={t} x={0} y={0} s={1.0} pose={[[0, WINDUP], [FT + 0.12, { ...REEL, lean: 0, feet: [-60, 50] }]] as any} emo={[[0, "shocked"], [land, "sad"]]} face={0.2} turn={0.2} shadow={false} {...R} /></g>
        <FX.Sparks x={660} y={860} t={t} at={hit} n={26} /><FX.Shockwave x={600} y={1720} t={t} at={land} r={420} /></Arena>
    </Stage><FX.Grade mood="emergency" o={0.18} />
  </>; })();
// lying on the canvas, head to the right; the actor is drawn on his back
const Down: React.FC<{ t: number; emo: React.ComponentProps<typeof Actor>["emo"]; k?: number }> = ({ t, emo, k = 0 }) => <g transform={`translate(${lerp(-70, 160, k)} ${lerp(1690, 1720, k)}) rotate(${lerp(84, 58, k)})`}><Midnight t={t} x={0} y={0} s={0.98} pose={{ feet: [-60, 50], lean: 0, head: -6, R: { x: -190, y: 200, h: 20, s: "glove", z: 1 }, L: { x: 170, y: 190, h: -40, s: "glove", z: 1 } }} emo={emo} face={-0.1} turn={-0.2} shadow={false} {...R} /></g>;
const Count: React.FC<P> = ({ t, a, b }) => { const c = w("count", "8") - 0.05, n = t < c ? 7 : 8; return <>
  <Stage cam={FX.kick(t, C(540, 1000, 1.08, t < c ? -4 : 4), [a, c])}>
    <Arena t={t} hype={1} screen={false}><Actor who="NURSE" t={t} x={690} y={1590} s={1.02} pose={[[0, { lean: 26, sh: 14, head: 14, hip: -20, R: { x: -150, y: 322, h: 38, s: "chest" }, L: { x: 260, y: -60, h: 160, s: "open", z: 1 } }], [c, { lean: 30, sh: 18, head: 16, hip: -20, R: { x: -150, y: 322, h: 38, s: "chest" }, L: { x: 290, y: 130, h: 80, s: "open", z: 1 } }]] as any} emo="shocked" face={0.3} turn={0.4} {...R} {...say(t, "REF")} /><Down t={t} emo="sad" /></Arena>
  </Stage>
  <FX.Grade mood="emergency" o={0.2} /><FX.Slam key={n} t={t} at={(t < c ? a : c) + 0.02} until={b} text={`${n}!`} c="#FFE11F" y={360} />
</>; };
const DownShot: React.FC<P> = ({ t, a, b }) => <>
  <Stage cam={cuts(t, b, [[a, C(560, 900, 1.2, 7), C(570, 850, 1.4, 5)]], 1.3)}>
    <Arena t={t} hype={0.8} screen={false} outside={<RickRopes t={t} emo={[[0, "laugh"], [w("down", "weakling"), "smug"]]} pose={{ lean: 20, sh: 14, head: 10, hx: 16, R: { x: -190, y: 236, h: 30, s: "grip", z: 1 }, L: { x: 250, y: 190, h: 40, s: "point", z: 1 } }} key_={false} />}><Down t={t} emo="sad" /></Arena>
  </Stage><FX.Grade mood="emergency" o={0.15} />
</>;
const E1 = w("eyes", "and") - 0.08;
const BREAK: React.FC<{ t: number }> = ({ t }) => <><Stage cam={C(350, 830, lerp(4.2, 4.5, ease(t, E2, E3)), 0)}><Kitchen t={t} bare><You t={t} x={350} y={1850} s={1.02} pose="stand" emo="neutral" face={0.12} turn={0.1} {...M} /></Kitchen></Stage><FX.Grade mood="flash" o={1} /></>;
// still on the canvas: he pushes himself up a little, opens his eyes and looks up at Rick
const FloorUp: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => { const k = easeOut(t, a + 0.15, a + 0.6); return <><Stage cam={cuts(t, b, [[a, C(800, 1440, 1.6, -3), C(850, 1430, 1.85, 0)]], 0.7)}><Arena t={t} hype={0.3} screen={false}><g transform={`translate(${lerp(-70, -40, k)} ${lerp(1700, 1770, k)}) rotate(${lerp(84, 76, k)})`}><Midnight t={t} x={0} y={0} s={0.98} pose={{ feet: [-60, 50], lean: 0, head: lerp(-6, -34, k), R: { x: -170, y: 200, h: 20, s: "glove", z: 1 }, L: { x: lerp(170, 250, k), y: lerp(190, 120, k), h: -60, s: "glove", z: 1 } }} emo={[[0, "sad"], [a + 0.2, "determined"]]} face={-0.1} turn={-0.2} look={{ x: -1, y: -0.2 }} shadow={false} {...R} /></g></Arena></Stage><FX.Grade mood="night" o={0.3} /></>; };
const E2 = w("eyes", "eyes") - 0.12, E3 = E2 + 0.66;
const CLOSE: React.FC<{ t: number }> = ({ t }) => <><Stage cam={C(350, 830, lerp(3.9, 4.2, ease(t, E2 - 0.12, E2 + 0.24)), 0)}><Arena t={t} hype={0} screen={false}><Midnight t={t} x={350} y={1850} s={1.02} pose="stand" emo="determined" face={0.12} turn={0.1} {...R} /></Arena></Stage><FX.Grade mood="night" o={0.25} /></>;
const Eyes: React.FC<P> = ({ t, a, b }) => t < E1 ? <FloorUp t={t} a={a} b={E1} /> : t >= E2 - 0.12 && t < E2 + 0.24 ? <CLOSE t={t} /> : t >= E2 && t < E3 ? <BREAK t={t} /> : <>
  <Stage cam={FX.kick(t, cuts(t, b, [[E1, C(590, 830, 1.5, 3), C(590, 800, 1.75, 0)], [E3, C(590, 780, 2.0, 0), C(590, 770, 2.3, -2)]]), [E3])}>
    <Arena t={t} hype={0.2} screen={false} outside={<RickRopes t={t} k={0.1} emo={[[0, "smug"], [E3 - 0.1, "shocked"]]} key_={false} pose={LEAN} />} />
  </Stage><FX.Grade mood="night" o={0.35} />
</>;
// the fly from breakfast is back, and sits down on his nose
const Lands: React.FC<{ t: number; a: number; x: number; y: number }> = ({ t, a, x, y }) => { const k = ease(t, a, a + 0.3), wk = 1 - ease(t, a + 0.4, a + 0.75); y += 70 * wk; x += 26 * wk; return <g transform={`translate(${lerp(x + 330, x, k) + Math.sin(t * 11) * 50 * (1 - k)} ${lerp(y - 260, y, k) + Math.cos(t * 13) * 50 * (1 - k)})`}><Fly t={k < 1 ? t : 0.1 + (wk > 0 && wk < 1 ? Math.sin(t * 40) * 0.004 : 0)} s={1.15} /></g>; };
const Wait: React.FC<P> = ({ t, a, b }) => { const c = w("wait", "eyes") - 0.05; return <>
  <Stage cam={FX.kick(t, cuts(t, b, [[a, C(590, 770, 1.9, -2), C(590, 760, 2.15, 0)], [c, C(540, 860, 1.12, 0), C(530, 850, 1.24, 0)]]), [c])}>
    <Arena t={t} hype={0.1} screen={false} outside={<RickRopes t={t} x={t < c ? 560 : 700} k={0} emo="scared" pose={{ ...LEAN, L: { x: 250, y: 60, h: 110, s: "point", z: 1 } }} face={t < c ? 0.3 : -0.35} turn={t < c ? 0.25 : -0.45} key_={false} />}>
      <Lands t={t} a={t < c ? a - 0.1 : a - 2} x={t < c ? 654 : 612} y={t < c ? 625 : 710} />{t >= c && <Midnight t={t} x={200} y={1950} s={1.12} pose={[[0, { ...GUARD, crouch: 120, lean: 20 }], [c, GUARD]] as any} emo="determined" face={0.4} turn={0.45} {...R} />}</Arena>
  </Stage><FX.Grade mood="emergency" o={0.18} />
</>; };
const V2 = w("vote", "or"), VS = w("vote", "and") - 0.05, VK = w("vote", "but") - 0.05, V3 = w("vote", "a") - 0.05;
// option A costs something: he holds your cereal box next to your face, and finally looks
const CaughtShot: React.FC<{ t: number }> = ({ t }) => { const see = VK + 0.4; return <><Stage cam={FX.kick(t, cuts(t, V2, [[VK, C(560, 890, 1.1, 1), C(560, 880, 1.2, -1)]]), [see])}><Kitchen t={t} table={<Bowl x={250} />}>
  <g transform={`translate(545 ${1085 + Math.sin(t * 7) * 6}) scale(1.25)`}><Crunch x={0} y={0} /></g>
  <Rick t={t} x={860} y={1800} s={1.02} pose={{ lean: -6, sh: 12, head: -4, R: { x: -150, y: 322, h: 38, s: "chest" }, L: { x: 165, y: 165, h: 100, s: "grip", z: 1 } }} emo={[[0, "angry"], [see, "shocked"]]} face={-0.4} turn={-0.45} {...M} />
  <You t={t} x={300} y={1850} s={1.02} pose={{ sh: 14, head: -6, lean: -4, R: { x: -90, y: 330, h: 40, s: "flat" }, L: { x: 90, y: 330, h: -40, s: "flat" } }} emo={[[0, "neutral"], [see + 0.05, "scared"]]} face={0.1} turn={0.05} {...M} />
</Kitchen></Stage><FX.Grade mood="golden" o={0.3} /></>; };
const VoteShot: React.FC<P> = ({ t, a, b }) => { const hit = s("vote") + 0.14, own = w("vote", "house"), nx = [VS + 0.08, w("vote", "week"), w("vote", "bets")] as [number, number, number], u = clamp((t - hit) / 0.36); return <>{t >= VK && t < V2 ? <CaughtShot t={t} /> : t >= V2 && t < VS ? <><Stage cam={cuts(t, VS, [[V2, C(540, 960, 1.05, 4), C(540, 950, 1.12, 2)]])}><Arena t={t} hype={1} screen={false} outside={<RickRopes t={t} emo="laugh" y={1960} pose="cheer" key_={false} />}><Down t={t} emo="smug" /></Arena></Stage></> : t >= VS && t < V3 ? <Full t={t} a={VS} z={0.03}><Loot t={t} at={nx} /></Full> : <><Stage cam={FX.kick(t, cuts(t, b, [[a, C(540, 930, 1.04, 0), C(540, 920, 1.12, 0)], [V3, C(540, 860, 1.12, 0), C(540, 830, 1.3, 0)]], 0.8), [hit])}>
    <Arena t={t} hype={t < V3 ? 1 : 0.4} screen={false} outside={t >= V3 ? <RickRopes t={t} x={800} y={1880} emo="scared" key_={false} face={-0.1} turn={0} k={0} pose={{ sh: 16, head: -4, R: { x: -84, y: -20, h: 150, s: "flat", z: 2 }, L: { x: 84, y: -20, h: -150, s: "flat", z: 2 } }} /> : undefined}>
      {t < V3 ? <><g transform={`translate(${800 + u * u * 700} ${1850 - u * 620}) rotate(${u * 75} 0 -700)`} opacity={u >= 1 ? 0 : 1}><Rival t={t} x={0} y={0} s={1.1} pose={[[0, GUARD], [hit, REEL]] as any} emo={t < hit ? "angry" : "shocked"} face={-0.4} turn={-0.4} shadow={u === 0} {...R} /></g>
        <Midnight t={t} x={300} y={1760} s={1.02} pose={[[0, WINDUP], [hit - 0.2, PUNCH], [own - 0.08, GUARD]] as any} emo={[[0, "furious"], [own - 0.1, "smug"]]} face={0.4} turn={0.35} {...R} />
        <FX.Sparks x={700} y={760} t={t} at={hit} c={BLUE} n={34} power={1.3} />
        {t > own && <g transform={`translate(790 1090) scale(${0.86 * easeOut(t, own, own + 0.22) + 0.02 * Math.sin(t * 5)})`}><House s={0.68} /><g transform="translate(-150 -40) rotate(-20)"><Key s={0.8} tag="YOURS" /></g></g>}</>
        : <Midnight t={t} x={360} y={1800} s={1.06} pose={GUARD} emo="determined" face={0.1} turn={0.05} {...R} />}
    </Arena>
  </Stage><FX.Grade mood="night" o={0.2} /></>}
  <FX.VoteCards t={t} at={a + 0.05} a={["WIN THE HOUSE", "but he knows"]} b={["LOSE TONIGHT", "then take it all"]} />
  <FX.FollowPill t={t} at={V2 + 0.2} text={getInputProps().yt ? "Subscribe for Part 2" : "Follow for Part 2"} /></>; };
const SHOTS: [string, React.FC<P>][] = [["hook", Hook], ["who", Who], ["fly", Fly1], ["wins", Wins], ["env", MomEnv], ["bills", BillsShot], ["bank", Bank], ["bookie", BookieShot], ["house", HouseBet], ["yours", Yours], ["nana", NanaShot], ["cheat", Cheat], ["count", Count], ["down", DownShot], ["eyes", Eyes], ["wait", Wait], ["vote", VoteShot]];
const LIST: [number, React.FC<P>][] = SHOTS.map(([id, S]) => [pre(id), S]);
const CUTS: [string, "whip" | "ink" | "flash" | "iris" | "shatter", string?][] = [["env", "whip"], ["bookie", "whip"], ["nana", "whip"], ["vote", "flash", "#BFE6FF"]];
const COLORS = { NARRATOR: "#FFFFFF", RICK: "#FFB3A6", MOM: "#FFC2D6", NANA: "#FFE27A", REF: "#D9DDEA" };
export const Film: React.FC = () => {
  const t = useCurrentFrame() / 30;
  let k = 0; LIST.forEach((l, i) => { if (t >= l[0]) k = i; });
  const Shot = LIST[k][1], b = k + 1 < LIST.length ? LIST[k + 1][0] : duration;
  return <BigFaces.Provider value={true}><AbsoluteFill style={{ background: "#0B0918" }}>
    <Shot t={t} a={LIST[k][0]} b={b} />
    <FX.Captions t={t} lines={L.filter((l) => l.who !== "REF")} colors={COLORS} />
    {CUTS.map(([id, kind, c]) => <FX.Transition key={id} t={t} at={pre(id)} kind={kind} c={c} />)}
    <Audio src={staticFile("mask1/mix.wav")} />
  </AbsoluteFill></BigFaces.Provider>;
};
