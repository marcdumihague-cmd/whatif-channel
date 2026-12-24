// Sets and props for the Crane series (misterwhatif, 2026-12-23): the school gate by day, a black limo, the
// principal's office.
import React from "react";
import { Layer, Grad, Bloom, Dust, GroundShadow, Shafts, font } from "../v2/kit";
import { T } from "../tw/sets";

type SetProps = { t: number; children?: React.ReactNode; fg?: React.ReactNode };

// Westbrook High from the sidewalk: brick front, iron gate, trees; the gate posts frame the old man's spot
export const SchoolGate: React.FC<SetProps> = ({ t, children, fg }) => (
  <>
    <Layer d={0.4} blur={2.4}>
      <Grad id="cgSky" x={-200} y={0} w={2320} h={800} from="#7FB8E6" to="#DCEFFA" />
      {[0, 1].map((i) => <ellipse key={i} cx={((t * 12 + i * 1100) % 2400) - 200} cy={120 + i * 60} rx={150} ry={36} fill="#FFFFFF" opacity={0.9} />)}
    </Layer>
    <Layer d={0.6} blur={1.6}>
      <rect x={160} y={250} width={1600} height={560} fill="#B8644A" />
      {Array.from({ length: 13 }, (_, i) => <rect key={i} x={160} y={250 + i * 43} width={1600} height={4} fill="#9E5440" />)}
      <rect x={140} y={230} width={1640} height={30} fill="#8A4A38" />
      <g transform="translate(960 320)"><rect x={-330} y={-46} width={660} height={92} rx={10} fill="#1E3A5A" /><T x={0} y={18} s={50} w={900} c="#F2E6C8" ls={4}>WESTBROOK HIGH</T></g>
      {Array.from({ length: 8 }, (_, i) => <g key={i}><rect x={230 + (i % 4) * 400} y={420 + Math.floor(i / 4) * 170} width={150} height={120} rx={6} fill="#BFE3F6" /><rect x={230 + (i % 4) * 400} y={420 + Math.floor(i / 4) * 170} width={150} height={120} rx={6} fill="none" stroke="#F2E6C8" strokeWidth={8} /></g>)}
      {[-60, 1980].map((x) => <g key={x}><rect x={x - 14} y={420} width={28} height={380} fill="#6A4A32" /><circle cx={x} cy={420} r={170} fill="#5FA060" /><circle cx={x + 80} cy={470} r={120} fill="#4E8E52" /></g>)}
    </Layer>
    <Layer>
      <Grad id="cgWalk" x={-200} y={800} w={2320} h={300} from="#C9CED8" to="#9AA3B5" />
      {Array.from({ length: 12 }, (_, i) => <line key={i} x1={-200 + i * 200} y1={800} x2={-300 + i * 230} y2={1100} stroke="#8A93A5" strokeWidth={3} opacity={0.6} />)}
      {/* the iron gate behind the people: two brick posts and bars */}
      {[640, 1320].map((x) => <g key={x}><rect x={x - 40} y={470} width={80} height={330} fill="#A85A42" /><rect x={x - 52} y={450} width={104} height={30} rx={4} fill="#8A4A38" /></g>)}
      {Array.from({ length: 15 }, (_, i) => <rect key={i} x={690 + i * 40} y={520} width={8} height={280} fill="#2A2D3C" />)}
      <rect x={680} y={540} width={600} height={10} fill="#2A2D3C" /><rect x={680} y={700} width={600} height={10} fill="#2A2D3C" />
      {children}
    </Layer>
    <Layer d={1.25} blur={4}><Dust t={t} n={10} o={0.25} />{fg}</Layer>
  </>
);
// a long black limo, nose to the left; x = its middle
export const Limo: React.FC<{ x: number; y: number; t: number; door?: number }> = ({ x, y, t, door = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <GroundShadow x={0} y={4} rx={460} />
    <path d="M -440 -60 L -420 -120 L -330 -132 L -270 -200 L 300 -200 L 360 -132 L 430 -120 L 446 -60 Z" fill="#14161E" />
    <path d="M -256 -186 L -150 -186 L -150 -136 L -300 -136 Z" fill="#3A4258" />
    {[-130, 10, 150].map((wx) => <rect key={wx} x={wx} y={-186} width={120} height={50} rx={4} fill="#3A4258" />)}
    <path d="M 290 -186 L 340 -136 L 290 -136 Z" fill="#3A4258" />
    {/* the back door, swinging open toward the camera */}
    <g transform={`translate(10 -60) scale(${1 - 0.55 * door} 1)`}><rect x={0} y={-140} width={130} height={136} rx={4} fill="#1C1F2A" stroke="#2C3040" strokeWidth={3} /><rect x={100} y={-90} width={20} height={6} rx={3} fill="#C9CED8" /></g>
    <rect x={-446} y={-104} width={26} height={18} rx={6} fill="#FFF1B8" /><Bloom x={-446} y={-95} r={140} color="#FFF1B8" o={0.5} />
    <line x1={-420} y1={-90} x2={430} y2={-90} stroke="#3A3F52" strokeWidth={3} />
    {[-300, 300].map((w) => <g key={w}><circle cx={w} cy={-50} r={46} fill="#0B0B10" /><circle cx={w} cy={-50} r={22} fill="#C9CED8" /><line x1={w - 22} y1={-50} x2={w + 22} y2={-50} stroke="#0B0B10" strokeWidth={5} transform={`rotate(${t * 500} ${w} -50)`} /></g>)}
  </g>
);
// the principal's office: wood panels, a window, diplomas, a flag; the door on the left
export const Office: React.FC<SetProps & { door?: number }> = ({ t, children, fg, door = 0 }) => (
  <>
    <Layer d={0.55} blur={1.6}>
      <Grad id="ofW" x={-200} y={0} w={2320} h={1000} from="#E8DCC4" to="#CDBB98" />
      <rect x={-200} y={560} width={2320} height={240} fill="#8A6444" />{Array.from({ length: 16 }, (_, i) => <rect key={i} x={-200 + i * 150} y={560} width={4} height={240} fill="#6A4A32" />)}
      <rect x={1160} y={120} width={640} height={400} rx={8} fill="#F7F3EA" /><Grad id="ofSky" x={1176} y={136} w={608} h={368} from="#8FC3E6" to="#E3F3FB" />
      <rect x={1474} y={136} width={12} height={368} fill="#F7F3EA" />
      <Shafts x={1176} y={136} w={608} h={760} skew={-320} t={t} o={0.18} />
      {[640, 840].map((x, i) => <g key={x}><rect x={x - 70} y={180} width={140} height={110} rx={4} fill="#C9A24A" /><rect x={x - 58} y={192} width={116} height={86} fill="#F7F3EA" /><T x={x} y={244} s={18} w={800} c="#3A3F52">{i ? "M.Ed." : "DIPLOMA"}</T></g>)}
      <g transform="translate(740 380)"><rect x={-170} y={-40} width={340} height={80} rx={8} fill="#1E3A5A" /><T x={0} y={14} s={34} w={900} c="#F2E6C8" ls={3}>PRINCIPAL</T></g>
      {/* the door */}
      <rect x={160} y={180} width={280} height={620} fill="#5A3A28" />
      <g transform={`translate(170 190) scale(${1 - 0.8 * door} 1)`}><rect x={0} y={0} width={260} height={610} fill="#7A5236" /><rect x={30} y={40} width={200} height={220} rx={6} fill="#6A4630" /><rect x={30} y={320} width={200} height={240} rx={6} fill="#6A4630" /><circle cx={225} cy={320} r={12} fill="#C9A24A" /></g>
    </Layer>
    <Layer>
      <Grad id="ofF" x={-200} y={790} w={2320} h={310} from="#7A2E2E" to="#4A1A1A" />
      {children}
    </Layer>
    <Layer d={1.25} blur={4}><Dust t={t} n={14} o={0.3} />{fg}</Layer>
  </>
);
// the principal's desk, front view: whoever sits behind it is drawn first and cut at the desk top
export const BigDesk: React.FC<{ x: number; y: number; children?: React.ReactNode }> = ({ x, y, children }) => (
  <g>
    <GroundShadow x={x} y={y + 4} rx={300} />
    <rect x={x - 280} y={y - 250} width={560} height={250} fill="#5A3A28" /><rect x={x - 250} y={y - 220} width={500} height={180} rx={8} fill="#6A4630" />
    <rect x={x - 300} y={y - 272} width={600} height={30} rx={8} fill="#7A5236" />
    <g transform={`translate(${x} ${y - 272})`}>{children}</g>
  </g>
);
// an open briefcase full of cash (world space, on a desk)
export const Briefcase: React.FC<{ open: number }> = ({ open }) => (
  <g>
    <rect x={-110} y={-70} width={220} height={70} rx={8} fill="#2A2D3C" />
    {open > 0 && Array.from({ length: 8 }, (_, i) => <g key={i}><rect x={-96 + (i % 4) * 48} y={-62 + Math.floor(i / 4) * 26} width={44} height={22} rx={3} fill="#5FB878" stroke="#2E6B40" strokeWidth={2} /><rect x={-80 + (i % 4) * 48} y={-62 + Math.floor(i / 4) * 26} width={10} height={22} fill="#E8D9A0" /></g>)}
    <g transform={`translate(0 -70) scale(1 ${1 - 2 * Math.min(1, open)})`}><rect x={-110} y={0} width={220} height={70} rx={8} fill="#3A3F52" /></g>
    <rect x={-20} y={-80} width={40} height={14} rx={5} fill="#C9A24A" />
  </g>
);
// the old man's paper cup and cardboard sign on the sidewalk
export const Cup: React.FC = () => (
  <g><path d="M -18 0 L -22 -44 L 22 -44 L 18 0 Z" fill="#E9ECF2" stroke="#8A93A5" strokeWidth={2} /><rect x={-22} y={-50} width={44} height={8} rx={3} fill="#C9CED8" /></g>
);
export const Sandwich: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}><path d="M -40 0 L 40 0 L 0 -46 Z" fill="#F2D49A" stroke="#C9A26A" strokeWidth={3} /><path d="M -30 -6 L 30 -6" stroke="#6DB46F" strokeWidth={6} /><path d="M -24 -14 L 24 -14" stroke="#E25C5C" strokeWidth={5} /></g>
);
export { font };
