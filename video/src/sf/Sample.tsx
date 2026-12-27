// ~10 s sample of the soft style, on three lines of kidney1 (dad wakes up, Brett lies): for the user to judge the look and the lip-sync.
import React from "react";
import { AbsoluteFill, Audio, Composition, registerRoot, staticFile, useCurrentFrame } from "remotion";
import tl from "../../public/kidney1/timeline.json";
import lips from "../../public/kidney1/lips.json";
import { captionGroups } from "../hq/fx";
import { BedBack, BellyShot, Blanket, Caption, Person, Room, Shot, easeOut, lerp } from "./kit";

const L = tl.lines as any[], li = (id: string) => L.find((x) => x.id === id), s = (id: string) => li(id).start as number, e = (id: string) => li(id).end as number, f = (id: string, k: number) => lerp(s(id), e(id), k);
const T0 = s("wake") - 0.12, T1 = e("lie") + 0.45, CUT1 = (e("wake") + s("brett")) / 2, CUT2 = (e("brett") + s("lie")) / 2, LIFT = f("brett", 0.3);
const Sample: React.FC = () => {
  const t = T0 + useCurrentFrame() / 30, l = L.find((q: any) => t >= q.start && t < q.end + 0.1), g = l && [...captionGroups(l)].reverse().find((q) => t >= q[0].a);
  return <AbsoluteFill><Audio src={staticFile("kidney1/mix.wav")} startFrom={Math.round(T0 * 30)} />
    {t < CUT1 ? <Shot t={t} a={T0} b={CUT1} from={[540, 900, 1.12]} to={[540, 830, 1.32]} back={<Room t={t} />}>
        <BedBack /><Person who="DAD" t={t} x={540} y={1010} s={1.12} outfit="gown" mood={[[0, "shock"], [f("wake", 0.12), "joy"], [f("wake", 0.42), "moved"]]} turn={0.12} lips={lips} L={[[0, [-190, 420, 20]], [f("wake", 0.05), [-330, -60, -20, true]], [f("wake", 0.5), [-70, 250, 50, true]]]} R={[[0, [190, 420, -20]], [f("wake", 0.05), [330, -60, 20, true]], [f("wake", 0.5), [250, 190, 30, true]]]} /><Blanket t={t} /></Shot>
      : t < LIFT ? <Shot t={t} a={CUT1} b={LIFT} from={[540, 860, 1.2]} to={[540, 840, 1.27]} back={<Room t={t} wall="#C8BEC6" />}>
        <Person who="BRETT" t={t} x={lerp(900, 540, easeOut(t, CUT1, CUT1 + 0.6))} y={890} s={1.15} outfit="varsity" mood="smug" turn={-0.25} L={[-190, 640, 0]} R={[190, 640, 0]} /></Shot>
      : t < CUT2 ? <Shot t={t} a={LIFT} b={CUT2} from={[540, 960, 1]} to={[500, 1010, 1.12]} back={<Room t={t} wall="#C8BEC6" />}><BellyShot t={t} at={LIFT + 0.12} who="BRETT" cloth="#F3EEE6" jacket="#B23A42" /></Shot>
      : <Shot t={t} a={CUT2} b={T1} from={[540, 830, 1.35]} to={[540, 800, 1.55]} back={<Room t={t} wall="#C8BEC6" />}>
        <Person who="BRETT" t={t} x={540} y={960} s={1.15} outfit="varsity" mood={[[0, "smug"], [s("lie"), "fake"], [e("lie") - 0.1, "smug"]]} turn={0.2} lips={lips} L={[[0, [-190, 640, 0]], [s("lie") - 0.1, [20, 250, 62, true]]]} R={[190, 640, 0]} /></Shot>}
    {g && <Caption key={g[0].a} text={g.map((q: any) => q.w).join(" ")} k={easeOut(t, g[0].a - 0.04, g[0].a + 0.12)} />}
  </AbsoluteFill>;
};
registerRoot(() => <Composition id="SoftSample" component={Sample} durationInFrames={Math.round((T1 - T0) * 30)} fps={30} width={1080} height={1920} />);
