import { Composition, Still } from "remotion";
import { TestScene } from "./TestScene";
import { Episode, DURATION } from "./ll/Episode";
import { Episode as OneMinute, DURATION as OM_DURATION } from "./om/Episode";
import { Thumb as OneMinuteThumb } from "./om/Thumb";
import { Teaser as OneMinuteTeaser, TEASER_DURATION } from "./om/Teaser";
import { Episode as Dreams, DURATION as DR_DURATION } from "./dr/Episode";
import { Thumb as DreamsThumb } from "./dr/Thumb";
import { Episode as Watched, DURATION as WT_DURATION } from "./wt/Episode";
import { Thumb as WatchedThumb } from "./wt/Thumb";
import { Teaser as WatchedTeaser, TEASER_DURATION as WT_TEASER, TEASER_BIO_DURATION as WT_TEASER_BIO } from "./wt/Teaser";
import { Episode as Except, DURATION as EX_DURATION } from "./ex/Episode";
import { Thumb as ExceptThumb } from "./ex/Thumb";
import { Episode as Secretly, DURATION as SH_DURATION } from "./sh/Episode";
import { Thumb as SecretlyThumb } from "./sh/Thumb";
import { Teaser as SecretlyTeaser, TEASER_DURATION as SH_TEASER, TEASER_BIO_DURATION as SH_TEASER_BIO } from "./sh/Teaser";
import { Episode as StopTime, DURATION as ST_DURATION } from "./st/Episode";
import { Thumb as StopTimeThumb } from "./st/Thumb";
import { Teaser as StopTimeTeaser, TEASER_DURATION as ST_TEASER } from "./st/Teaser";
import { Test as V2Test } from "./v2/Test";
import { Episode as Twice, DURATION as TW_DURATION } from "./tw/Episode";
import { Thumb as TwiceThumb } from "./tw/Thumb";
import { Teaser as TwiceTeaser, TEASER_DURATION as TW_TEASER } from "./tw/Teaser";
import { Episode as Million, DURATION as MI_DURATION } from "./mi/Episode";
import { Episode as Fixit, DURATION as FX_DURATION } from "./fx/Episode";
import { Episode as Memory, DURATION as ME_DURATION } from "./me/Episode";
import { Thumb as MillionThumb } from "./mi/Thumb";
import { Thumb as FixitThumb } from "./fx/Thumb";
import { Thumb as MemoryThumb } from "./me/Thumb";
import { Cover as MillionCover } from "./mi/Cover";
import { Cover as FixitCover } from "./fx/Cover";
import { Avatar } from "./brand/Avatar";
import { Teaser as MillionTeaser, TEASER_DURATION as MI_TEASER } from "./mi/Teaser";
import { Teaser as FixitTeaser, TEASER_DURATION as FX_TEASER } from "./fx/Teaser";
import { Teaser as MemoryTeaser, TEASER_DURATION as ME_TEASER } from "./me/Teaser";
import { Short as LiesShort, DURATION as LI_DURATION } from "./li/Short";
import { Short as LooksShort, DURATION as LK_DURATION } from "./lk/Short";
import { Short as MemoryShort, DURATION as MS_DURATION } from "./ms/Short";
import { Short as SoulmateShort, DURATION as SM_DURATION } from "./sm/Short";
import { Short as Hundred1, DURATION as H1_DURATION } from "./h1/Short";
import { Short as LaughShort, DURATION as LF_DURATION } from "./lf/Short";
import { Short as ThoughtsShort, DURATION as TH_DURATION } from "./th/Short";
import { Short as ChoiceShort, DURATION as CH_DURATION } from "./ch/Short";
import { Short as BalanceShort, DURATION as BA_DURATION } from "./ba/Short";
import { Short as CringeShort, DURATION as CR_DURATION } from "./cr/Short";
import { Short as Ghost1, DURATION as GH1_DURATION, ShortYT as Ghost1YT, DURATION_YT as GH1Y_DURATION, Avatar as GhostAvatar } from "./gh/Short";
import { Episode as Doubt, DURATION as DT_DURATION } from "./dt/Episode";
import { Thumb as DoubtThumb } from "./dt/Thumb";
import { Short as Ghost5, DURATION as GH5_DURATION, ShortYT as Ghost5YT, ShortTrial as Ghost5Trial, ShortFollow as Ghost5Follow, DURATION_YT as GH5Y_DURATION } from "./g5/Short";
import { Short as Ghost6, DURATION as GH6_DURATION, ShortYT as Ghost6YT, ShortTrial as Ghost6Trial, ShortFollow as Ghost6Follow, DURATION_YT as GH6Y_DURATION } from "./g6/Short";
import { Short as Ghost4, DURATION as GH4_DURATION, ShortYT as Ghost4YT, ShortTrial as Ghost4Trial, DURATION_YT as GH4Y_DURATION } from "./g4/Short";
import { Short as Ghost3, DURATION as GH3_DURATION, ShortYT as Ghost3YT, ShortTrial as Ghost3Trial, DURATION_YT as GH3Y_DURATION } from "./g3/Short";
import { Short as Ghost2, DURATION as GH2_DURATION, ShortYT as Ghost2YT, ShortTrial as Ghost2Trial, DURATION_YT as GH2Y_DURATION } from "./g2/Short";
import { Short as Bg1, DURATION as BG1_DURATION } from "./bg/Short";
import { Short as Fake, DURATION as FAKE_DURATION } from "./fk/Short";
import { Short as Away, DURATION as AWAY_DURATION } from "./aw/Short";
import { Short as Oops, DURATION as OOPS_DURATION } from "./oo/Short";
import { Short as ClockShort, DURATION as CLOCK_DURATION } from "./cl/Short";
import { Short as DadShort, DURATION as DAD_DURATION } from "./dd/Short";
import { Short as StealShort, DURATION as STEAL_DURATION } from "./st/Short";
import { Short as CarShort, DURATION as CAR_DURATION } from "./ca/Short";
import { Short as NumberShort, DURATION as NUMBER_DURATION } from "./nm/Short";
import { Short as DropShort, DURATION as DROP_DURATION } from "./dp/Short";
import { Short as RaceShort, DURATION as RACE_DURATION } from "./rc/Short";
import { Short as PromShort, DURATION as PROM_DURATION } from "./pm/Short";
import { Short as PencilShort, DURATION as PENCIL_DURATION } from "./pc/Short";
import { Short as Rich1Short, DURATION as RICH1_DURATION } from "./wn/Short";
import { Short as Rent1Short, DURATION as RENT1_DURATION } from "./rn/Short";
import { Short as Fake1Short, DURATION as FAKE1_DURATION } from "./fb/Short";
import { Short as DollarShort, DURATION as DOLLAR_DURATION } from "./dl/Short";
import { Short as Mall1Short, DURATION as ML_DURATION, Avatar as LockedAvatar } from "./ml/Short";
import { Short as Hundred2Short, DURATION as H2_DURATION } from "./h2/Short";
import { Short as Hundred3Short, DURATION as H3_DURATION } from "./h3/Short";
import { Short as Hundred4Short, DURATION as H4_DURATION } from "./h4/Short";
import { Short as Hundred5Short, DURATION as H5_DURATION } from "./h5/Short";
import { Short as Hundred6Short, DURATION as H6_DURATION } from "./h6/Short";
import { Short as Hundred7Short, DURATION as H7_DURATION } from "./h7/Short";
import { Short as Hundred8Short, DURATION as H8_DURATION } from "./h8/Short";
import { Short as Hundred9Short, DURATION as H9_DURATION } from "./h9/Short";
import { Short as Hundred10Short, DURATION as H10_DURATION } from "./h10/Short";
import { Short as Hundred11Short, DURATION as H11_DURATION } from "./h11/Short";
import { Short as Hundred12Short, DURATION as H12_DURATION } from "./h12/Short";
import { Short as Bank1Short, ShortYT as Bank1YTShort, DURATION as BK1_DURATION, YT_DURATION as BK1YT_DURATION } from "./bk/Short";
import { Short as Tip1Short, ShortYT as Tip1YTShort, DURATION as TIP1_DURATION } from "./tp/Short";
import { Short as Tip2Short, ShortYT as Tip2YTShort, DURATION as TIP2_DURATION } from "./tp/Part2";
import { Short as Crane1Short, ShortYT as Crane1YTShort, DURATION as CRANE1_DURATION } from "./cn/Short";
import { Short as Tip3Short, ShortYT as Tip3YTShort, DURATION as TIP3_DURATION } from "./tp/Part3";
import { Short as Locker1Short, ShortYT as Locker1YTShort, DURATION as LOCKER1_DURATION } from "./lc/Short";
import { Short as App1Short, ShortYT as App1YTShort, DURATION as APP1_DURATION } from "./ap/Short";
import { Long as HundredFull, DURATION as HF_DURATION } from "./hf/Long";
import { Thumb as HundredFullThumb } from "./hf/Thumb";
import timeline from "../public/test-scene/timeline.json";
import { Short as Own8YT, DURATION as OWN8YT_DURATION } from "./o8v/Short";
import { Long as OwnFull, Thumb as OwnFullThumb, DURATION as OWNF_DURATION } from "./owl/Long";

export const FPS = 30;

export const Root = () => (
  <>
    <Composition id="Own8YT" component={Own8YT} durationInFrames={Math.ceil(OWN8YT_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="OwnFull" component={OwnFull} durationInFrames={Math.ceil(OWNF_DURATION * FPS)} fps={FPS} width={1920} height={1080} />
    <Still id="OwnFullThumb" component={OwnFullThumb} width={1280} height={720} />
    <Composition id="TestScene" component={TestScene} durationInFrames={Math.ceil(timeline.duration * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="OneMinute" component={OneMinute} durationInFrames={Math.ceil(OM_DURATION * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="OneMinuteThumb" component={OneMinuteThumb} durationInFrames={1} fps={FPS} width={1280} height={720} />
    <Composition id="OneMinuteTeaser" component={OneMinuteTeaser} durationInFrames={Math.ceil(TEASER_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="LastLiar" component={Episode} durationInFrames={Math.ceil(DURATION * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="Dreams" component={Dreams} durationInFrames={Math.ceil(DR_DURATION * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="DreamsThumb" component={DreamsThumb} durationInFrames={1} fps={FPS} width={1280} height={720} />
    <Composition id="Watched" component={Watched} durationInFrames={Math.ceil(WT_DURATION * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="WatchedThumb" component={WatchedThumb} durationInFrames={1} fps={FPS} width={1280} height={720} />
    <Composition id="WatchedTeaser" component={WatchedTeaser} durationInFrames={Math.ceil(WT_TEASER * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="WatchedTeaserBio" component={WatchedTeaser} defaultProps={{ bio: true }} durationInFrames={Math.ceil(WT_TEASER_BIO * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Except" component={Except} durationInFrames={Math.ceil(EX_DURATION * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="ExceptThumb" component={ExceptThumb} durationInFrames={1} fps={FPS} width={1280} height={720} />
    <Composition id="Secretly" component={Secretly} durationInFrames={Math.ceil(SH_DURATION * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="SecretlyThumb" component={SecretlyThumb} durationInFrames={1} fps={FPS} width={1280} height={720} />
    <Composition id="SecretlyTeaser" component={SecretlyTeaser} durationInFrames={Math.ceil(SH_TEASER * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="SecretlyTeaserBio" component={SecretlyTeaser} defaultProps={{ bio: true }} durationInFrames={Math.ceil(SH_TEASER_BIO * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="StopTime" component={StopTime} durationInFrames={Math.ceil(ST_DURATION * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="StopTimeThumb" component={StopTimeThumb} durationInFrames={1} fps={FPS} width={1280} height={720} />
    <Composition id="StopTimeTeaser" component={StopTimeTeaser} durationInFrames={Math.ceil(ST_TEASER * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="V2Test" component={V2Test} durationInFrames={30} fps={FPS} width={1920} height={1080} />
    <Composition id="Twice" component={Twice} durationInFrames={Math.ceil(TW_DURATION * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="TwiceThumb" component={TwiceThumb} durationInFrames={1} fps={FPS} width={1280} height={720} />
    <Composition id="TwiceTeaser" component={TwiceTeaser} durationInFrames={Math.ceil(TW_TEASER * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Million" component={Million} durationInFrames={Math.ceil(MI_DURATION * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="Fixit" component={Fixit} durationInFrames={Math.ceil(FX_DURATION * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="Memory" component={Memory} durationInFrames={Math.ceil(ME_DURATION * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="MillionThumb" component={MillionThumb} durationInFrames={1} fps={FPS} width={1280} height={720} />
    <Composition id="FixitThumb" component={FixitThumb} durationInFrames={1} fps={FPS} width={1280} height={720} />
    <Composition id="MemoryThumb" component={MemoryThumb} durationInFrames={1} fps={FPS} width={1280} height={720} />
    <Composition id="MillionCover" component={MillionCover} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="FixitCover" component={FixitCover} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="Avatar" component={Avatar} durationInFrames={1} fps={FPS} width={1080} height={1080} />
    <Composition id="MillionTeaser" component={MillionTeaser} durationInFrames={Math.ceil(MI_TEASER * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="FixitTeaser" component={FixitTeaser} durationInFrames={Math.ceil(FX_TEASER * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="MemoryTeaser" component={MemoryTeaser} durationInFrames={Math.ceil(ME_TEASER * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="LiesShort" component={LiesShort} durationInFrames={Math.ceil(LI_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="LooksShort" component={LooksShort} durationInFrames={Math.ceil(LK_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="MemoryShort" component={MemoryShort} durationInFrames={Math.ceil(MS_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="SoulmateShort" component={SoulmateShort} durationInFrames={Math.ceil(SM_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Hundred1" component={Hundred1} durationInFrames={Math.ceil(H1_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="LaughShort" component={LaughShort} durationInFrames={Math.ceil(LF_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="ThoughtsShort" component={ThoughtsShort} durationInFrames={Math.ceil(TH_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="ChoiceShort" component={ChoiceShort} durationInFrames={Math.ceil(CH_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="BalanceShort" component={BalanceShort} durationInFrames={Math.ceil(BA_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="CringeShort" component={CringeShort} durationInFrames={Math.ceil(CR_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Ghost1" component={Ghost1} durationInFrames={Math.ceil(GH1_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Ghost2" component={Ghost2} durationInFrames={Math.ceil(GH2_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Doubt" component={Doubt} durationInFrames={Math.ceil(DT_DURATION * FPS)} fps={FPS} width={1920} height={1080} />
    <Still id="DoubtThumb" component={DoubtThumb} width={1280} height={720} />
    <Composition id="Ghost1YT" component={Ghost1YT} durationInFrames={Math.ceil(GH1Y_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Ghost2Trial" component={Ghost2Trial} durationInFrames={Math.ceil(GH2_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Ghost5" component={Ghost5} durationInFrames={Math.ceil(GH5_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Ghost5Trial" component={Ghost5Trial} durationInFrames={Math.ceil(GH5_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Ghost5Follow" component={Ghost5Follow} durationInFrames={Math.ceil(GH5_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Ghost5YT" component={Ghost5YT} durationInFrames={Math.ceil(GH5Y_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Ghost6" component={Ghost6} durationInFrames={Math.ceil(GH6_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Ghost6Trial" component={Ghost6Trial} durationInFrames={Math.ceil(GH6_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Ghost6Follow" component={Ghost6Follow} durationInFrames={Math.ceil(GH6_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Ghost6YT" component={Ghost6YT} durationInFrames={Math.ceil(GH6Y_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Ghost4" component={Ghost4} durationInFrames={Math.ceil(GH4_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Ghost4Trial" component={Ghost4Trial} durationInFrames={Math.ceil(GH4_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Ghost4YT" component={Ghost4YT} durationInFrames={Math.ceil(GH4Y_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Ghost3" component={Ghost3} durationInFrames={Math.ceil(GH3_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Ghost3Trial" component={Ghost3Trial} durationInFrames={Math.ceil(GH3_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Ghost3YT" component={Ghost3YT} durationInFrames={Math.ceil(GH3Y_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Ghost2YT" component={Ghost2YT} durationInFrames={Math.ceil(GH2Y_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Still id="GhostAvatar" component={GhostAvatar} width={1080} height={1080} />
    <Composition id="Bg1" component={Bg1} durationInFrames={Math.ceil(BG1_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Fake" component={Fake} durationInFrames={Math.ceil(FAKE_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Away" component={Away} durationInFrames={Math.ceil(AWAY_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Oops" component={Oops} durationInFrames={Math.ceil(OOPS_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Clock" component={ClockShort} durationInFrames={Math.ceil(CLOCK_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Dad" component={DadShort} durationInFrames={Math.ceil(DAD_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Steal" component={StealShort} durationInFrames={Math.ceil(STEAL_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Car" component={CarShort} durationInFrames={Math.ceil(CAR_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Number" component={NumberShort} durationInFrames={Math.ceil(NUMBER_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Drop" component={DropShort} durationInFrames={Math.ceil(DROP_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Race" component={RaceShort} durationInFrames={Math.ceil(RACE_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Prom" component={PromShort} durationInFrames={Math.ceil(PROM_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Rent1" component={Rent1Short} durationInFrames={Math.ceil(RENT1_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Fake1" component={Fake1Short} durationInFrames={Math.ceil(FAKE1_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Dollar" component={DollarShort} durationInFrames={Math.ceil(DOLLAR_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Rich1" component={Rich1Short} durationInFrames={Math.ceil(RICH1_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Pencil" component={PencilShort} durationInFrames={Math.ceil(PENCIL_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Mall1" component={Mall1Short} durationInFrames={Math.ceil(ML_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Hundred2" component={Hundred2Short} durationInFrames={Math.ceil(H2_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Hundred3" component={Hundred3Short} durationInFrames={Math.ceil(H3_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Hundred4" component={Hundred4Short} durationInFrames={Math.ceil(H4_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Hundred5" component={Hundred5Short} durationInFrames={Math.ceil(H5_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Hundred6" component={Hundred6Short} durationInFrames={Math.ceil(H6_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Hundred7" component={Hundred7Short} durationInFrames={Math.ceil(H7_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Hundred8" component={Hundred8Short} durationInFrames={Math.ceil(H8_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Hundred9" component={Hundred9Short} durationInFrames={Math.ceil(H9_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Hundred10" component={Hundred10Short} durationInFrames={Math.ceil(H10_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Hundred11" component={Hundred11Short} durationInFrames={Math.ceil(H11_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Hundred12" component={Hundred12Short} durationInFrames={Math.ceil(H12_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Bank1" component={Bank1Short} durationInFrames={Math.ceil(BK1_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Bank1YT" component={Bank1YTShort} durationInFrames={Math.round(BK1YT_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Tip1" component={Tip1Short} durationInFrames={Math.ceil(TIP1_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Tip1YT" component={Tip1YTShort} durationInFrames={Math.ceil(TIP1_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Tip2" component={Tip2Short} durationInFrames={Math.ceil(TIP2_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Tip2YT" component={Tip2YTShort} durationInFrames={Math.ceil(TIP2_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Crane1" component={Crane1Short} durationInFrames={Math.ceil(CRANE1_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Crane1YT" component={Crane1YTShort} durationInFrames={Math.ceil(CRANE1_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Tip3" component={Tip3Short} durationInFrames={Math.ceil(TIP3_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Tip3YT" component={Tip3YTShort} durationInFrames={Math.ceil(TIP3_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Locker1" component={Locker1Short} durationInFrames={Math.ceil(LOCKER1_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Locker1YT" component={Locker1YTShort} durationInFrames={Math.ceil(LOCKER1_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="App1" component={App1Short} durationInFrames={Math.ceil(APP1_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="App1YT" component={App1YTShort} durationInFrames={Math.ceil(APP1_DURATION * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="HundredFull" component={HundredFull} durationInFrames={Math.round(HF_DURATION * FPS)} fps={FPS} width={1920} height={1080} />
    <Still id="HundredFullThumb" component={HundredFullThumb} width={1280} height={720} />
    <Still id="LockedAvatar" component={LockedAvatar} width={1080} height={1080} />
  </>
);
