// Places and props of "He's Burning My Grandma's Painting" (misterwhatif, HQ style): the front yard at dusk, the fire barrel, the ugly cat painting.
import React from "react";
import { Plane, DAY, INK, Light, clamp, noise, rnd, spring } from "../hq/core";
import { font } from "../hq/fx";
import { Actor } from "../hq/body";
import { CAST } from "../hq/head";
export const FIRE_LIGHT: Light = { side: -1, key: "#FFB46A", rim: "#FFD08A", amb: "#4A2F78", dim: 0.04 };
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
export const Flame: React.FC<{ t: number; x: number; y: number; h: number; w?: number; i?: number }> = ({ t, x, y, h, w = h * 0.36, i = 0 }) => {
  const H = h * (0.86 + 0.2 * noise(t * 5, i)), q = noise(t * 3.4, i + 9) * w * 0.4;
  const d = (k: number) => `M${-w * k} 0C${-w * k * 1.25} ${-H * k * 0.42} ${-w * k * 0.2 + q} ${-H * k * 0.5} ${q} ${-H * k}C${w * k * 0.35 + q} ${-H * k * 0.6} ${w * k * 1.3} ${-H * k * 0.45} ${w * k} 0Q0 ${w * k * 0.4} ${-w * k} 0Z`;
  return <g transform={`translate(${x} ${y})`} strokeLinejoin="round"><path d={d(1)} fill="#FF6A1A" stroke={INK} strokeWidth={7} /><path d={d(0.68)} fill="#FFAA2E" /><path d={d(0.38)} fill="#FFE98A" /></g>;
};
// an oil drum with grandma's things burning in it; y = the ground
export const Barrel: React.FC<{ t: number; x: number; y?: number; s?: number; boost?: number }> = ({ t, x, y = 1700, s = 1, boost = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={8} strokeLinejoin="round">
  <circle cy={-420} r={560} fill="url(#yd-fire)" stroke="none" opacity={0.75 + 0.15 * noise(t * 6, 3)} />
  <ellipse cy={-380} rx={150} ry={34} fill="#3A1420" />
  <path d="M70 -380L120 -560L148 -550L104 -376Z" fill="#8A5636" /><path d="M-96 -380L-138 -520L-112 -528L-62 -380Z" fill="#6E4028" />
  <Flame t={t} x={-74} y={-372} h={260 * boost} i={1} /><Flame t={t} x={80} y={-372} h={240 * boost} i={2} /><Flame t={t} x={4} y={-364} h={370 * boost} i={3} />
  <path d="M-152 -380Q0 -316 152 -380L144 -10Q0 48 -144 -10Z" fill="#5B6480" /><path d="M-150 -262Q0 -204 150 -262M-147 -130Q0 -72 147 -130" fill="none" stroke="#39405A" strokeWidth={14} /><path d="M-118 -350L-112 -20" stroke="#A9B4D2" strokeWidth={14} opacity={0.7} />
  {[-70, 0, 70].map((d, i) => <ellipse key={d} cx={d} cy={-90 + (i === 1 ? 12 : 0)} rx={17} ry={24} fill="#FF9B3A" strokeWidth={6} />)}
</g>;
// the cat itself: on the painting, and alive in the old photo
export const Puss: React.FC = () => <g stroke={INK} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round">
  <path d="M-74 156Q-92 60 -50 40H52Q92 62 76 156Z" fill="#4F86D9" /><path d="M74 130Q128 110 100 50" fill="none" stroke={INK} strokeWidth={27} /><path d="M74 130Q128 110 100 50" fill="none" stroke="#4F86D9" strokeWidth={14} />
  <path d="M-88 -30L-92 -124L-40 -84Q0 -98 42 -82L96 -128L88 -26Q80 62 0 62Q-82 60 -88 -30Z" fill="#5C97EA" />
  <ellipse cx={-36} cy={-26} rx={32} ry={36} fill="#FFFFFF" strokeWidth={5} /><ellipse cx={38} cy={-32} rx={27} ry={30} fill="#FFFFFF" strokeWidth={5} /><circle cx={-19} cy={-20} r={11} fill={INK} /><circle cx={24} cy={-38} r={10} fill={INK} />
  <path d="M-8 8H12L2 20Z" fill="#F0708F" strokeWidth={4} /><path d="M2 20Q-8 40 -34 30M2 20Q16 44 44 24" fill="none" strokeWidth={5} /><path d="M8 34Q12 58 26 52Q32 42 24 32Z" fill="#F0708F" strokeWidth={4} />
  <path d="M-60 10L-112 0M-60 20L-110 30M62 8L112 -4M62 18L110 26" strokeWidth={4} />
</g>;
// the moment it burns, the painted cat notices: wide eyes, right through the mud, looking at the flames
const PussSees: React.FC<{ k: number }> = ({ k }) => <g stroke={INK} strokeWidth={6}><ellipse cx={-38} cy={-28} rx={32 + 12 * k} ry={36 + 14 * k} fill="#FFFFFF" /><ellipse cx={44} cy={-32} rx={27 + 14 * k} ry={30 + 17 * k} fill="#FFFFFF" /><circle cx={-19 - 38 * k} cy={-20 + 14 * k} r={10} fill={INK} /><circle cx={24 + 4 * k} cy={-38 + 26 * k} r={10} fill={INK} />{k > 0.5 && <ellipse cx={4} cy={42} rx={17} ry={22} fill="#7A1F2C" />}</g>;
// the $30,000,000 painting: a cross-eyed blue cat in a gold frame, centre at 0,0, about 330 x 390. mud 0..1 = boot stripes
export const Cat: React.FC<{ s?: number; mud?: number; burn?: number; t?: number }> = ({ s = 1, mud = 0, burn = 0, t = 0 }) => <g transform={`scale(${s})`} stroke={INK} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round">
  <rect x={-168} y={-200} width={336} height={400} rx={10} fill="#E8B83A" /><rect x={-152} y={-184} width={304} height={368} rx={6} fill="none" stroke="#FFE48C" strokeWidth={7} /><rect x={-128} y={-160} width={256} height={320} fill="#F2A7A0" />
  <path d="M-124 60Q-40 20 124 70V156H-124Z" fill="#8CCB6E" strokeWidth={4} /><circle cx={82} cy={-112} r={26} fill="#FFD84A" strokeWidth={4} />
  <Puss />
  {mud > 0 && range(4).map((i) => { const k = clamp(mud * 4 - i); return k > 0 && <path key={i} d={`M${-110 + i * 14} ${-70 + i * 52}q${70 * k} ${-26 + i * 5} ${120 * k} ${8}t${96 * k} ${-6}`} fill="none" stroke={i % 2 ? "#6B4226" : "#54321C"} strokeWidth={32} opacity={0.93} />; })}
  {burn > 0 && <PussSees k={clamp(burn * 3)} />}
  {burn > 0 && <g transform={`translate(-168 200) scale(${burn})`}><path d="M-8 8V-150Q20 -120 34 -128Q50 -84 84 -92Q92 -50 130 -46Q134 -10 170 8Z" fill="#1C1020" /><path d="M0 -146Q24 -116 38 -122Q54 -78 88 -86Q96 -44 134 -40Q138 -8 166 2" fill="none" stroke="#FF8A2A" strokeWidth={9} /></g>}
  {burn > 0 && [[-158, 40, 150], [-166, 130, 210], [-120, 210, 270], [-50, 212, 190], [10, 214, 130]].map(([x, y, h], i) => <Flame key={i} t={t} x={x} y={y} h={h * clamp(burn * 1.5 - (i === 2 ? 0 : i === 0 || i === 4 ? 0.5 : 0.2))} i={i} />)}
</g>;
// the price only you (and the viewer) can see
export const Price: React.FC<{ t: number; at: number; x?: number; y?: number; s?: number; text?: string; c?: string }> = ({ t, at, x = 0, y = -290, s = 1, text = "$30,000,000", c = "#3DDC84" }) => { const k = spring(t, at, 0.45); return t < at ? null : <g transform={`translate(${x} ${y + Math.sin(t * 3) * 6}) scale(${s * k})`}>
  <path d="M-24 44L0 82L24 44Z" fill="#10231C" stroke={INK} strokeWidth={6} /><rect x={-text.length * 18 - 45} y={-50} width={text.length * 36 + 90} height={98} rx={26} fill="#10231C" stroke={c} strokeWidth={8} /><text y={24} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={66} fill={c}>{text}</text></g>; };
const Box: React.FC<{ x: number; y: number; w: number; h: number; r?: number; label?: string }> = ({ x, y, w, h, r = 0, label }) => <g transform={`translate(${x} ${y}) rotate(${r})`} stroke={INK} strokeWidth={7} strokeLinejoin="round"><rect x={-w / 2} y={-h} width={w} height={h} fill="#C98F58" /><path d={`M${-w / 2} ${-h}L${-w / 2 - 44} ${-h - 40}M${w / 2} ${-h}L${w / 2 + 44} ${-h - 40}`} strokeWidth={10} /><rect x={-16} y={-h} width={32} height={h * 0.45} fill="#E8C795" strokeWidth={4} />{label && <text y={-h * 0.2} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={38} fill={INK} stroke="none">{label}</text>}</g>;
export const Yard: React.FC<{ t: number; behind?: React.ReactNode; children?: React.ReactNode; front?: React.ReactNode }> = ({ t, behind, children, front }) => <>
  <Plane d={0.45} blur={4}>
    <defs><linearGradient id="yd-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2B2A72" /><stop offset="0.45" stopColor="#8A4B9A" /><stop offset="0.8" stopColor="#FF8A6A" /><stop offset="1" stopColor="#FFC27A" /></linearGradient>
      <linearGradient id="yd-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7C8A4A" /><stop offset="1" stopColor="#3C4A3E" /></linearGradient><linearGradient id="yd-h" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#F2D9B0" /><stop offset="1" stopColor="#B98FA0" /></linearGradient>
      <radialGradient id="yd-fire"><stop offset="0" stopColor="#FFB04A" stopOpacity="0.85" /><stop offset="0.4" stopColor="#FF8A3A" stopOpacity="0.32" /><stop offset="1" stopColor="#FF7A2A" stopOpacity="0" /></radialGradient></defs>
    <rect x={-700} y={-300} width={2500} height={2600} fill="url(#yd-s)" />
    {range(5).map((i) => <path key={i} d={`M${-500 + i * 470 + t * 5} ${190 + (i % 3) * 150}q60 -56 130 -20q80 -60 150 8q90 -10 100 40h-420q-20 -30 40 -28Z`} fill="#FFB9A0" opacity={0.42} />)}
    {range(9).map((i) => { const x = -560 + i * 260, h = 200 + rnd(i) * 130; return <g key={i} fill="#5B3A78"><path d={`M${x} 1100V${1100 - h}L${x + 100} ${1020 - h}L${x + 200} ${1100 - h}V1100Z`} /><rect x={x + 40} y={1140 - h} width={38} height={46} fill="#FFD98A" /><rect x={x + 122} y={1140 - h} width={38} height={46} fill={i % 2 ? "#FFD98A" : "#432A60"} /></g>; })}
  </Plane>
  <Plane d={0.66} blur={3}>
    <rect x={-700} y={1090} width={2500} height={1300} fill="url(#yd-g)" />
    {/* grandma's little house: porch, open door, warm windows */}
    <g stroke={INK} strokeWidth={7} strokeLinejoin="round"><rect x={150} y={560} width={800} height={560} fill="url(#yd-h)" />{range(9).map((i) => <path key={i} d={`M150 ${620 + i * 56}H950`} stroke="#B4906E" strokeWidth={3} />)}<path d="M80 570L550 250L1020 570Z" fill="#8C3F4E" /><path d="M430 420h240v-10L550 330L430 410Z" fill="#F2D9B0" /><circle cx={550} cy={400} r={34} fill="#FFD98A" />
      <rect x={740} y={290} width={80} height={170} fill="#8C5A4A" /><rect x={470} y={760} width={170} height={360} fill="#3A2030" /><path d="M640 760L720 790V1130L640 1120Z" fill="#3F8E86" /><circle cx={704} cy={960} r={9} fill="#FFD23F" />
      {[220, 770].map((x) => <g key={x}><rect x={x} y={730} width={160} height={190} fill="#FFDC8C" /><path d={`M${x + 80} 730V920M${x} 825H${x + 160}`} stroke="#FFF6E0" strokeWidth={11} /><path d={`M${x} 730Q${x + 34} 800 ${x} 880M${x + 160} 730Q${x + 126} 800 ${x + 160} 880`} fill="#F0A0A8" /><rect x={x - 10} y={924} width={180} height={34} fill="#A8603E" />{range(5).map((i) => <circle key={i} cx={x + 14 + i * 33} cy={916} r={15} fill={["#FF6E7A", "#FFD25A", "#C98BFF"][i % 3]} strokeWidth={4} />)}</g>)}
      <path d="M120 1120H980L1010 1160H90Z" fill="#B98A62" /></g>
    {/* autumn tree and picket fence */}
    <g stroke={INK} strokeWidth={7}><path d="M-86 1180Q-60 820 -110 560L-40 560Q-30 830 20 1180Z" fill="#6E4636" />{[[-190, 520, 170], [20, 480, 180], [-80, 360, 190], [-240, 380, 130], [90, 620, 110]].map(([x, y, r], i) => <circle key={i} cx={x + noise(t * 0.6, i) * 8} cy={y} r={r} fill={["#E8743B", "#F0982E", "#D9563B", "#F0A53A", "#E2653A"][i]} />)}</g>
    {range(9).map((i) => i !== 6 && <path key={i} d={`M${1010 + i * 62} 1190V1010L${1032 + i * 62} 980L${1054 + i * 62} 1010V1190Z`} fill="#FFF1DC" stroke={INK} strokeWidth={5} />)}
  </Plane>
  <Plane d={0.84} blur={1.5}>
    <path d="M430 1190L640 1190L980 2300H160Z" fill="#B9A08E" stroke={INK} strokeWidth={5} opacity={0.85} />
    {/* her things thrown out on the lawn */}
    <Box x={905} y={1330} w={230} h={180} r={-3} label="PHOTOS" /><Box x={990} y={1165} w={180} h={140} r={6} /><g transform="translate(180 1330) rotate(-14)" stroke={INK} strokeWidth={7} strokeLinejoin="round"><path d="M-110 -190Q-130 -330 0 -330Q120 -330 110 -190V-60H-110Z" fill="#C8586A" /><path d="M-150 -170Q-150 -210 -112 -200V-40H-150ZM150 -170Q150 -210 112 -200V-40H150Z" fill="#A9445A" /><path d="M-120 -110H120V-30H-120Z" fill="#E07A88" /><path d="M-100 -30V6M100 -30V6" strokeWidth={16} /></g>
    <g transform="translate(350 1350) rotate(74)" stroke={INK} strokeWidth={7} strokeLinejoin="round"><path d="M0 0V-230" stroke="#C99A3A" strokeWidth={14} /><path d="M-70 -210L-40 -310H40L70 -210Z" fill="#FFE2A0" /></g>
  </Plane>
  <Plane>{behind}{children}</Plane>
  <Plane d={1.12} blend="screen">{range(26).map((i) => { const p = ((t * (0.22 + rnd(i) * 0.2) + rnd(i + 40)) % 1); return <circle key={i} cx={rnd(i + 7) * 1300 - 110 + noise(t * 0.8 + i, i) * 90} cy={1750 - p * 1500} r={3 + rnd(i + 3) * 4} fill={i % 3 ? "#FFA84A" : "#FFE08A"} opacity={0.85 * (1 - p)} />; })}</Plane>
  {front && <Plane d={1.2}>{front}</Plane>}
</>;
// your phone, 10 minutes ago: the photo search finds the lost masterpiece. k 0..1 plays it
export const Search: React.FC<{ t: number; k: number }> = ({ t, k }) => { const hit = k > 0.42, sc = (t * 1.6) % 2, u = sc < 1 ? sc : 2 - sc; return <g><path d="M1000 1240Q1130 1330 1120 1560L1300 3000H760L700 1640Z" fill={CAST.NOAH.skin} stroke={INK} strokeWidth={9} />
  <g stroke={INK} strokeLinejoin="round"><rect x={120} y={210} width={840} height={1420} rx={84} fill="#2B2F48" strokeWidth={14} /><rect x={160} y={256} width={760} height={1328} rx={50} fill="#FFFFFF" strokeWidth={6} /></g>
  <text x={540} y={370} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={54} fill={INK}>{hit ? "MATCH FOUND" : "SEARCHING..."}</text>
  <g transform="translate(540 700)"><Cat s={1.32} />{!hit && <rect x={-220} y={-264 + u * 510} width={440} height={16} fill="#3DDC84" />}{hit && <path d="M-240 -200V-284H-156M156 -284H240V-200M240 200V284H156M-156 284H-240V200" fill="none" stroke="#1FB866" strokeWidth={16} />}</g>
  {hit && <><text x={540} y={1100} textAnchor="middle" fontFamily={font} fontWeight={800} fontSize={56} fill={INK}>"The Blue Cat", 1974</text><text x={540} y={1168} textAnchor="middle" fontFamily={font} fontWeight={700} fontSize={44} fill="#6A7090">painter: never found</text>
    <g transform={`translate(540 1310) scale(${spring(k, 0.5, 0.2)})`}><rect x={-330} y={-84} width={660} height={168} rx={36} fill="#10A858" stroke={INK} strokeWidth={8} /><text y={33} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={90} fill="#FFFFFF">$30,000,000</text></g></>}
  <g fill={CAST.NOAH.skin} stroke={INK} strokeWidth={9} strokeLinejoin="round">{range(4).map((i) => <rect key={i} x={78} y={1010 + i * 122} width={104} height={112} rx={52} />)}<path d="M1040 1290L930 1160Q880 1106 846 1140Q814 1176 854 1232Q930 1340 1000 1430" /></g>
</g>; };
// his savings: a jar with a label; k 0..1 = how full. Bottom at 0,0
export const Jar: React.FC<{ k?: number; lid?: boolean }> = ({ k = 1, lid = true }) => <g stroke={INK} strokeWidth={8} strokeLinejoin="round"><path d="M-104 -250Q-134 -220 -134 -180V-30Q-134 0 -104 0H104Q134 0 134 -30V-180Q134 -220 104 -250Z" fill="#DDF1F6" />
  {range(12).map((i) => i < k * 12 && <g key={i} transform={`translate(${((i * 53) % 130) - 65} ${-26 - i * 16}) rotate(${((i * 47) % 50) - 25})`}><rect x={-54} y={-20} width={108} height={40} rx={5} fill={i % 2 ? "#7CC98A" : "#9BD9A4"} strokeWidth={5} /><circle r={10} fill="#3E8E57" stroke="none" /></g>)}
  {lid ? <rect x={-112} y={-284} width={224} height={40} rx={12} fill="#FFFFFF" /> : <ellipse cy={-252} rx={106} ry={18} fill="#A9C8D6" />}<path d="M-112 -200V-60" stroke="#FFFFFF" strokeWidth={14} strokeLinecap="round" opacity={0.8} /><rect x={-122} y={-150} width={244} height={88} rx={8} fill="#FFF6E0" /><text y={-86} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={46} fill={INK} stroke="none">COLLEGE</text></g>;
// what the $9,000 cost him: night after night, one more bill in the jar
export const Savings: React.FC<{ t: number; k: number }> = ({ t, k }) => { const u = (k * 4) % 1; return <g><rect width={1080} height={1920} fill="#3B3F86" />{range(10).map((i) => <path key={i} d={`M${i * 120} 0V1400`} stroke="#444A96" strokeWidth={34} />)}
  <g stroke={INK} strokeWidth={8}><rect x={660} y={330} width={300} height={360} rx={10} fill="#1C2458" /><path d="M810 330V690M660 510H960" stroke="#C9A46A" strokeWidth={14} /><circle cx={740} cy={420} r={34} fill="#FFF3C0" stroke="none" /></g>
  <Actor who="NOAH" t={t} x={400} y={1800} s={1.12} pose={{ lean: 8, sh: 6, head: 8, L: { x: 235, y: 110 + Math.sin(u * Math.PI) * -46, h: 120, s: "grip", z: 1 } }} emo="determined" face={0.35} turn={0.4} look={{ x: 0.6, y: 0.6 }} light={{ ...FIRE_LIGHT, side: 1 }} shadow={false} holdL={u < 0.55 ? <g transform="rotate(-60) translate(20 40)" stroke={INK} strokeWidth={6}><rect x={-60} y={-26} width={120} height={52} rx={6} fill="#9BD9A4" /><circle r={13} fill="#3E8E57" stroke="none" /></g> : undefined} />
  <rect y={1330} width={1080} height={700} fill="#8A5636" stroke={INK} strokeWidth={8} /><path d="M0 1380H1080" stroke="#A8704A" strokeWidth={14} /><g transform="translate(720 1395) scale(1.4)"><Jar k={0.12 + 0.88 * k} lid={false} /></g></g>; };
// the reveal, 1974: young Grandma paints the cat that sits for her; the last whisker goes on. Same wall as the photo
export const Past: React.FC<{ t: number; at: number }> = ({ t, at }) => { const u = Math.sin((t - at) * 9); return <g><rect width={1080} height={1920} fill="#EBC48C" />{range(10).map((i) => <path key={i} d={`M${i * 120} 0V1240`} stroke="#DDAE72" strokeWidth={34} />)}<rect y={1240} width={1080} height={700} fill="#A8704A" />{range(6).map((i) => <path key={i} d={`M0 ${1290 + i * 110}H1080`} stroke="#8A5636" strokeWidth={6} />)}
  <circle cx={540} cy={330} r={460} fill="#FFF2C0" opacity={0.45} />
  <g stroke={INK} strokeWidth={8} strokeLinejoin="round"><path d="M250 640L130 1560M410 640L530 1560" stroke="#7A4A2A" strokeWidth={26} /><rect x={120} y={1052} width={420} height={36} fill="#9A6238" /></g><g transform="translate(330 800)"><Cat s={1.24} /></g>
  <Actor who="LNORA" t={t} x={790} y={1700} s={1.1} pose={{ lean: -5, sh: 6, head: -4, L: { x: 300 + u * 20, y: 90 + u * 26, h: 80, s: "grip", z: 1 }, R: { x: -150, y: 322, h: 38, s: "chest" } }} emo="love" face={-0.35} turn={-0.4} light={DAY} shadow={false} holdL={<g transform="rotate(-125)" stroke={INK} strokeWidth={6}><path d="M0 60V-96" stroke="#C99A3A" strokeWidth={16} /><path d="M-13 -92Q0 -160 13 -92Z" fill="#5C97EA" /></g>} />
  <g transform={`translate(330 1330) rotate(${Math.sin(t * 2) * 2})`}><Puss /></g><path d="M200 1486h260v40h-30V1690h-34V1526h-132V1690h-34V1526h-30Z" fill="#C8586A" stroke={INK} strokeWidth={8} />
  <rect width={1080} height={1920} fill="#C98A3A" opacity={0.14} /></g>; };
// what is under the house: 12 more of them. A lamp swings, they light up row by row; `at` = the start
export const Basement: React.FC<{ t: number; at: number; out?: number }> = ({ t, at, out = 1e9 }) => { const sw = Math.sin(t * 2.4) * 7; return <g><rect width={1080} height={1920} fill="#2A2450" />{range(9).map((i) => range(6).map((k) => <rect key={`${i}-${k}`} x={k * 210 - (i % 2) * 100} y={i * 215} width={200} height={205} rx={8} fill={(i + k) % 3 ? "#332C5E" : "#3A3268"} />))}
  <circle cx={540 + sw * 14} cy={760} r={760} fill="#FFD98A" opacity={0.2} />
  {range(12).map((i) => { const g = i < 11 ? clamp((t - out - i * 0.12) / 0.2) : 0, k = spring(t, at + 0.1 + i * 0.06, 0.35) * (1 - g), c = i % 3, w = Math.floor(i / 3); return t > at + 0.1 + i * 0.06 && g < 1 && <g key={i} transform={`translate(${210 + c * 330} ${600 + w * 290 - g * 120}) rotate(${((i * 37) % 7) - 3}) scale(${0.62 * k})`}><Cat /></g>; })}
  {range(4).map((w) => <rect key={w} x={30} y={724 + w * 290} width={1020} height={26} fill="#7A4A2A" stroke={INK} strokeWidth={7} />)}
  <g transform={`translate(540 -20) rotate(${sw})`} stroke={INK} strokeWidth={8}><path d="M0 0V300" /><path d="M-80 370Q-70 290 0 290Q70 290 80 370Z" fill="#E2574C" /><circle cy={384} r={28} fill="#FFF6D0" /></g></g>; };

// the old photo: him, her, the painting, and the cat that really looked like that
export const Photo: React.FC<{ t: number; at: number }> = ({ t, at }) => { const k = clamp((t - at) / 0.16); return <g><rect width={1080} height={1920} fill="#3B2440" /><circle cx={540} cy={900} r={900} fill="#7A4A5C" opacity={0.6} />
  <g transform={`translate(540 840) rotate(${-9 + 6 * k}) scale(${1.12 - 0.12 * k}) translate(-540 -900)`}><rect x={90} y={300} width={900} height={1230} rx={14} fill="#FFF8EA" stroke={INK} strokeWidth={9} /><clipPath id="ph"><rect x={135} y={345} width={810} height={960} /></clipPath>
    <g clipPath="url(#ph)"><rect x={135} y={345} width={810} height={960} fill="#EBC48C" />{range(9).map((i) => <path key={i} d={`M${170 + i * 100} 345V1305`} stroke="#DDAE72" strokeWidth={30} />)}
      <Actor who="HALE" t={t} x={330} y={1640} s={0.92} pose={{ sh: 6, L: { x: 120, y: 250, h: 40, s: "relaxed", z: 1 } }} emo="happy" face={0.2} turn={0.2} light={DAY} shadow={false} /><Actor who="LNORA" t={t} x={770} y={1640} s={0.96} pose="handsClasped" emo="love" face={-0.25} turn={-0.25} light={DAY} shadow={false} />
      <g transform="translate(552 1010) rotate(3)"><Cat s={0.78} /></g><g transform="translate(845 1190) scale(0.86)"><Puss /></g></g>
    <rect x={135} y={345} width={810} height={960} fill="#C98A3A" opacity={0.16} /><rect x={135} y={345} width={810} height={960} fill="none" stroke={INK} strokeWidth={7} />
    <text x={540} y={1440} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={84} fill="#5B2E4A">GRANDPA, 1974</text></g></g>; };
