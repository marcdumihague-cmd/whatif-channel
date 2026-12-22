# Series: "My Crush Doesn't Know I'm Her Favorite YouTuber" (vertical Shorts, started 2026-12-04)

Why: `research/series-ghost-2026-12-04.md` (secret-identity crush stories 2.4M this month; 82M/45M short numbered
series; no vertical animated series of this framing). Built on `youtube/playbook.md` from Part 1 on.
Account: the user's new third account, run by session 2 (environment `whatif-ghost`, its own token; see CLAUDE.md
"Several sessions at once"). Never duplicated on misterwhatif or lockedin.animatedstories.
Status at hand-over (2026-12-04): script, animation (`video/src/gh/Short.tsx`, comp `Ghost1`), mix cues (`tts/mix.py`
ghost1 branch) and packaging done; NOT voiced yet (session 1 stopped its voice run at the hand-over). Session 2 (2026-12-04): voiced (no warnings), mixed 50.3 s,
hf-check ok, sheet checked (fixed "$" on the subscriber counter, PART badge), rendered `video/out/ghost1.mp4`. Token saved on
`whatif-ghost`; **Part 1 posted by Claude 2026-12-04 ~19:55 UTC: https://www.instagram.com/reel/DgigEHOh1Dk/** (log `youtube/ghost-posts.md`).

## Canon
- **You** (POV, unnamed, 16; voice `you`): navy hoodie, quiet at school. Secretly **GHOST**: a masked, faceless
  YouTuber, 4 million subscribers, white mask with two black eye slits. The channel paid mom's rent this month;
  mom thinks you fix laptops.
- **Zoe** (the crush; voice `roommate`): pink jacket, blonde ponytail, popular, a bit mean to "nobodies", GHOST's
  biggest fan ("If I ever meet GHOST, I'm marrying him").
- **Jace** (the rival; voice `rich`): football captain, red letterman jacket. Claims to be GHOST in Part 1 and
  secretly knows the truth: he has a photo of you without the mask.
- **Dev** (best friend, the only one who knows; voice `theo`): glasses, green hoodie, edits your videos.
- **Mom** (voice `mom`): works long shifts; the stakes person.
- HUD: "GHOST · SUBSCRIBERS" with the running count (4,000,000 at Part 1). Money shows on phones (YouTube Studio).

## Rules for every part (on top of the playbook)
- Frame 1: the payoff image + "PART N" badge + a 3-5 word text hook on a solid box.
- Part 1 ends "The most liked comment decides what happens next" (no options). **From Part 2's vote on, ALL comments decide (user,
  2026-12-05):** "Comment A or B", count every A and B comment, most votes wins (not the top comment). Part 2+: "You guys voted for ___"
  early, a ~4-line catch-up over action, two tempting risky options, "Vote in the comments".
  Since Part 9 (2026-12-14): one vote per person (two accounts posted 40 and 30 "B" comments each on Part 9).
- Follow nudge: "+ Follow for Part N+1" pill near the end question; caption line "Follow so you don't miss Part N+1".
- 50-65 s per part. A new place every 6-8 s.
- After 4-6 parts: "The Full Story (All Parts)".

## Account profile (proposed 2026-12-04; the user sets it, the API can't)
- Name (the field Instagram search matches): **GHOST | Animated Crush Story** (28/30). Same pattern as
  "Locked In | Animated Stories": series name + searched words ("animated", "crush", "story" are the top terms in
  `research/hashtags-crush-stories-2026-12-04.md`).
- Username: **@ghost.animatedstories** (set by the user 2026-12-04). IG user id 17841453463285166.
- Bio (132/150):
  Animated POV stories 👻
  My crush doesn't know I'm her favorite YouTuber
  New parts often · the top comment decides what happens next 👇
- Profile picture: `video/out/ghost-avatar.png` (comp `GhostAvatar`): you, smug, GHOST's glowing mask beside your face,
  "GHOST" under it; checked as a 110 px circle.
- Category: Digital creator. Professional account (needed for the API). No link for now. Pin Part 1 once posted.

## Vote log
| Part | Ending | Winner (Part 1: most liked comment; Part 2 on: most A/B comments) |
|---|---|---|
| 1 | Jace texts: "I know it's you. Play along, or everyone sees your face." Open: the top comment decides | @jakemurphyyea "show ur face" (25 likes at 2.5 h, 52 at 3 h) |
| 2 | You unmask in front of the school, +1M subs, Zoe flirts; Jace posts your address, 200 fans on the lawn, Mom at the door. A: go live on the lawn, 5M watching, Mom too / B: spend $250,000, buy Mom a new house somewhere else tonight (the user's option) (first options "tell Mom / hide at Zoe's" dropped as too weak, user 2026-12-05) | **B, 90 to 32** (typed A/B comments on the 2 posts with these options, 2026-12-06 09:00 UTC; ~15 said "both", several "C: sue Jace", not counted). Part 3 trials posted 2026-12-06 09:1x UTC |
| 3 | The move: $250K house paid in cash, new school, Zoe transferred, Jace moved in next door. A: let Zoe stay over (Jace is watching) / B: pay Jace $100K to move away | **A, 99 to 14** (all typed A/B comments, 2026-12-07; write-ins "sue Jace" / "call the police" for the 2nd time -> Part 4 option B) |
| 4 | Zoe stays over, Jace films it, 9M views, a $500K brand deal, her dad (a lawyer) threatens to sue. A: film the $500K video anyway / B: sue Jace first | **B, 186 to 27** (all typed A/B comments, 2026-12-09 06:30 UTC) |
| 5 | You sue Jace for $1M and win; the IRS wants $2M in taxes. A: pay it all / B: make 2 million in 7 days | **A, 37 to 22** (all comments; ~6 write-ins "he's a minor") |
| 6 | Broke, $12; brands cancel; Jace offers $1M for GHOST; Zoe booked an $800 birthday table. A: sell GHOST to Jace / B: tell the truth on camera, tonight | **B, 37 to 2** (all comments, 2026-12-12 06:20 UTC; write-ins "break up with Zoe", "she's a gold digger") |
| 7 | You confess live; fans send $90,000; Zoe alone at her $800 birthday table, Jace sits down and pays. A: run there, still live / B: buy out the whole restaurant | **B, 92 to 55** (all comments, 2026-12-13 06:30 UTC; write-ins "slime Jace", "leave Zoe") |
| 8 | You buy the restaurant live, Jace kicked out, then page 2: $300,000 of debt. A: open GHOST's restaurant, live every night / B: sell Jace half, debt included | **A, 86 to 3** (all comments, 2026-12-14 06:30 UTC; ~6 more A written other ways) |
| 9 | GHOST's opens: $40,000 night 1, Zoe's family of 30 eats free, Jace buys your debt from the bank: 30 days. A: cook-off vs Jace, winner takes all / B: call Zoe's lawyer dad | **B, 35 to 1** (one vote per person, all 3 posts, 2026-12-15 06:30 UTC; 2 spam accounts posted 70 B between them; write-ins "slime Jace", "break up with Zoe") |
| 10 | Zoe's lawyer dad voids the $300,000 loan (you're 16), his price: break up with Zoe tonight; Zoe bursts in "GHOST is taking me to prom!". A: take the deal, date Zoe in secret / B: say no, owe Jace $300,000 | **A, 48 to 20** (one vote per person, all 3 posts, 2026-12-16 06:20 UTC; write-ins "get another lawyer" x5, "break up, she's a gold digger" x3) |
| 11 | Masquerade prom with Zoe; the chaperone is her dad; Jace: "Mr. Hale! I know who it is." A: pull off your mask in front of him / B: grab Zoe and run | **A, 13 to 6** (one vote per person, 2026-12-16; write-in "dump Zoe, gold digger") |

## Beat map, Part 1 (stacked mini peaks; estimated times)
0 s insult (70) · 9 s "standing right next to her" (contrast, 90) · 13 s you, masked, on camera · 17 s mom at the
door while you're masked (near miss) · 20 s rent: release · 25 s "$38,214" (specific number) · 28 s Zoe "I'm marrying
him" · 32 s Jace in YOUR mask · 35 s "I'm GHOST" · 41-44 s the threat (biggest peak) · 48 s the open question.

**Back to the premise (2026-12-08):** views halved every part since the crush learned the secret in Part 2 and the story
turned into generic drama. From Part 5 on, every part must run on a secret the viewer knows and a character doesn't
(dramatic irony), like Part 1. Quality comes before the daily rhythm (CLAUDE.md).

**Daily (user rule, 2026-12-08):** a new part every day, made and posted automatically (vote count -> script -> voice -> render -> trial reels -> main post at the day's slot from `research/posting-times-2026-12.md` -> option comments -> insights -> log). Give the user the YouTube/TikTok cut and packaging each day.

**Short endings (user rule, 2026-12-05):** the voice says the 2 options in a few words each, then "follow for Part N", and the video ends (~5 s, 20 words max). Details only on the vote boxes. Part 2's 12 s ending was too long.

**Vote options (user rule, 2026-12-05):** both options must lead to more parts; neither may end the story early. Test each with "if this wins, what are the next 2-3 parts?". Only the last 1-2 parts may offer an ending.
- **Option rule (user, 2026-12-05):** an option must be something people WANT to type: a flex, a payback or a bold move ("show ur face" got 1,174 likes). Defensive options (hide, explain, wait) get few comments. Both options keep the stakes high and open a new problem.
- **Option comments (user, 2026-12-05):** right after posting a part with options, Claude posts the two comments "A: ..." and "B: ..." itself (API; it can't pin them).

## STOPPED after Part 11 (user, 2026-12-16)
Best post per part fell from 133,520 (Part 1) to 3,708 (Part 11). The user gave 10 days (to 2026-12-26) to get one video
over 100,000 views. The account now posts brand-new Part 1s until one works (~20,000 views in 24 h with >=50% watch share),
then continues only that series.

## Part 12, the FINAL (user, 2026-12-16) and the long YouTube cut
Posted to followers 2026-12-18 12:52 UTC: https://www.instagram.com/reel/DhFzAdZhR7u/ (media 17915482923575679). 0.5 h: 1,815 views, reach 527, 38 likes, 16.3 s avg watch. 1 h: 4,423 views, reach 2,015, 86 likes, 19.9 s avg watch. 2 h: 7,315 views, reach 4,635, 145 likes, 22.7 s avg watch. 3 h: 9,608 views, reach 6,384, 191 likes (3.0%), 23.6 s avg watch (38%), 20 saves.
The user asked for a last part ending the series and a long YouTube version "edited well, not just a compilation".
- Part 12 (`episodes/ghost12/`, comp `Ghost12`, `video/out/ghost12.mp4`, 1:02): you unmask yourself, Dad's deal is off and
  exposed in front of 400 masks, the clip gets 30M views and $1M of brand deals, you pay Jace all $300,000, Dad becomes
  your lawyer ("10 percent. And dinner on Sundays"), Zoe: "I'm marrying GHOST". No options. Packaging: its `packaging.md`.
- The Full Story (`episodes/ghostfull/`, comp `GhostFull`, 16:9, 8:04): built by `episodes/ghostfull/build.py` from the
  parts' own takes (cold open from Part 12, recaps/votes/hooks cut, 5 new narrator bridges, chapter cards); drawn by
  `video/src/gl/Long.tsx` through `LongCtx` in `video/src/v2/vertical.tsx`. Packaging: its `packaging.md`.

## New starts
| # | Date | Story | Hook card | Best post views (3 h / 24 h) | Watch | Verdict |
|---|---|---|---|---|---|---|
| 1 | 2026-12-17 | own1 "My Crush's Dad Doesn't Know I Own His Company" | | trial 06:46 UTC (https://www.instagram.com/reel/DhCkW-8gJg1/): 0.5 h 174 · 1 h 2,085 · 2 h 7,540 · **3 h 27,592** (reach 13,041, 750 likes, 110 comments, 49 shares, 138 saves) | 21.0 s → 29.3 s of 47.8 s (61%) · followers post 19:26 UTC (https://www.instagram.com/reel/DhD7asNh5O9/, media 18082537481768715) · followers post 0.5 h: 1,652 views, avg watch 5.9 s (followers already saw the trial: one comment 'u alr did dat vid') · 1 h: 5,524 views, reach 2,331, avg watch 10.2 s, 199 likes, 41 saves · 2 h: 20,855 views, reach 11,996, avg watch 18.6 s, 763 likes, 41 shares, 172 saves (it reached non-followers too) · 3 h: 35,350 views, reach 19,952, avg watch 20.5 s, 1,185 likes (5.9%), 79 shares, 266 saves. Followers post at 11 h (2026-12-18 06:20 UTC): 97,158 views, reach 86,667, avg watch 23.7 s, 4,126 likes (4.8%), 407 shares, 819 saves; account 5,700 followers. Trial at 23.5 h: 723,961 views, 449,607 reach, 31,888 likes (7.1%), 1,554 shares, 3,472 saves. Trial at 15.7 h: 687,875 views, reach 416,947, 28,057 likes, 1,389 shares, 3,102 saves | **WORKS at 3 h** (past 20K, >50% watch). **326,257 views** by ~16:00 UTC same day (reach 191K, avg watch 30.8 s = 64%): the 100K goal is passed. Account 3,763 followers. Top comment 384 likes: "Save him but show him who you are first". Part 2 next. |
| 2 | (on hold) | fakeg1 "My Crush Is Paying Me $1,000 to Be Her Fake Boyfriend" (`episodes/fakeg1/`, renamed 2026-12-18: session 1 posted its own fake-boyfriend Part 1 as `fake1` on lockedin, so pick a different premise before using this): fake-dating trope + secret crush, bet, rival's dad's $10,000 check at the end | | | | |
| 3 | 2026-12-20 | hotel1 "The Rich Kid Doesn't Know I Own This Hotel" (`episodes/hotel1/`, own1's engine in a new world: prom, drink spilled on purpose, manager calls you "sir") | HE CALLED ME BROKE / I OWN THIS HOTEL | trial 09:01 UTC (https://www.instagram.com/reel/DhKiSeeBTeF/, media 18122808605468767) 0.5 h: 210 views, reach 27, 11 likes, 23.5 s avg watch (own4 at 0.5 h: 164 views) · 1 h: 2,310 views, reach 1,306, 34 likes (2.6%, weak), 17.8 s avg watch (33%), 13 comments; votes lean "make him serve" (top 12 likes) · 2 h: 6,172 views, reach 3,517, 139 likes (4.0%, recovering), 24.6 s avg watch (45%), 25 comments, 24 saves · **3 h: 9,225 views, reach 5,819, 214 likes (3.7%), 27.2 s avg watch (50%), 31 comments, 13 shares, 41 saves** | 54.2 s | **3 h: borderline** (3.7%: above the 3.5% drop line, under the 5% Part 2 line; own1 at 3 h had 27,592 views). Top comment "Make him serve" 104 likes. Hold: no Part 2 unless the 24 h check shows 20K+ views and likes climbing toward 5% | **24 h (12-21 09:05 UTC): 22,793 views, reach 13,675, 582 likes (4.3%), 29.6 s avg watch, 48 shares, 127 saves; flat since 06:20 (22,504). DROPPED**: 20K+ but under 5%, and flat.
| 4 | 2026-12-20 | car1 "The Salesman Laughed At My Mom" (`episodes/car1/`, own1's engine: the insult is to your mom, you pay $300K cash on your phone, the girl who served you gets the commission) | HE LAUGHED AT MY MOM / I PAID $300K CASH | trial 10:06 UTC (https://www.instagram.com/reel/DhKpkWgBnWF/, media 18459754426122478) 0.5 h: 212 views, reach 56, 5 likes, 23.6 s avg watch · 1 h: 2,041 views, reach 1,058, 42 likes (4.0%), 15.8 s avg watch (30%), 2 comments (hotel1 at 1 h: 2,310 / 2.6%) · 2 h: 2,952 views, reach 2,001, 65 likes (3.2%), 22.7 s avg watch (44%), 10 comments; votes lean "wash her car" (hotel1 at 2 h: 6,172) · **3 h: 3,755 views, reach 2,414, 93 likes (3.9%), 23.5 s avg watch (45%), 15 comments, 16 saves** | 51.8 s | **3 h: weak** (3.9% likes but only 3,755 views, under half of hotel1 at 3 h: 9,225). Not a Part 2 candidate; 24 h check (2026-12-21) makes the drop final unless it jumps. Both own1-engine copies (hotel1 3.7%, car1 3.9%) sit far under own1 at 3 h (27,592 views, 5.7%): same engine in a new world is not enough | **24 h: 10,882 views, reach 6,984, 327 likes (4.7%), 28.2 s avg watch; flat. DROPPED** (under 20K).

## Decision 2026-12-17 (user: "do what you think is best")
- The **own series** ("My Crush's Dad Doesn't Know I Own His Company") is the main series: one part a day, trial 06:30-08:00
  UTC + follower cut ~19:30 UTC, A/B vote from Part 2 on. Code pattern `video/src/o2/`.
- The **GHOST series stays finished**: Part 12 (final) posts 2026-12-18 12:50 UTC; its Full Story is the YouTube long video.
  Reason: its main posts still get ~30K from followers, but its trials stalled at 4-9K, and the story has a proper ending.
- **Reach rule:** when an own part's trial is under ~10K at 24 h, the morning trial slot goes to a new Part 1 (fake1 is
  ready to animate) and that own part goes to followers only.

## own series log
| Part | Posted | Link | Vote / options | Numbers |
|---|---|---|---|---|
| 2 | trial 2026-12-18 06:46 UTC | https://www.instagram.com/reel/DhFJLJMPFAo/ (media 18189731188438722) | Part 1's top comment "Save him but show him who you are first" (14,109 likes). Options: A tell her everything / B fire her dad for real, in front of her (comments 17876652786644469 / 18113060774638454; pin both in the app) | 0.5 h: 298 views, 11 likes, 17.7 s avg watch · 1 h: 3,998 views, reach 879, 105 likes (11.9%, mostly followers so far), 17.5 s, 9 saves; early votes lean A · **2 h: 22,245 views, reach 9,325, 723 likes (7.8%), 27.6 s avg watch (62%), 72 saves**: ahead of own1 at 2 h (7,540); votes now lean B · **3 h: 39,881 views, reach 21,531, 1,369 likes (6.4%), 29.0 s avg watch (65%), 58 shares, 143 saves**: reach rule passes (>=5%), the own series continues; Part 1 at 3 h was 27,592 |
| 2 | followers 2026-12-18 19:31 UTC | https://www.instagram.com/reel/DhGgsc_uX0k/ (media 18097378274203066) | option comments 18003209196101938 / 18132880672849308 (pin both) | trial at 12.7 h: 134,808 views, reach 81,387, 5,498 likes (6.8%) · follower 0.5 h: 1,926 views, 98 likes, 24.4 s avg watch · 1 h: 5,133 views, reach 2,190, 219 likes, 23.6 s · 2 h: 8,315 views, reach 4,848, 347 likes (7.2%), 23.2 s, 34 saves · 3 h: 10,856 views, reach 6,612, 442 likes (6.7%), 23.8 s, 49 saves (own1 follower at 2 h: 20,855, mostly because own1 itself was still spreading) · **24 h (2026-12-19 06:21 UTC): trial 143,927 views, reach 86,686, 5,960 likes (6.9%), 298 comments, 245 shares, 604 saves, 29.6 s avg watch; follower post 24,289 views, reach 14,584, 986 likes (6.8%), 25.9 s; account 6,437 followers. Vote: B 761 (690 trial + 71 followers) vs A 551 (301 + 250): B wins, followers alone leaned A** |
| 3 | trial 2026-12-19 07:25 UTC | https://www.instagram.com/reel/DhHyR1WPvqc/ (media 18185355694433377) | Part 2 vote B won (761 vs 551). Options: A go on TV and tell your side / B find Ella first (comments 17980607247174427 / 17892281196486677; pin both in the app). Built on the payoff-beat rule after the user's own2 feedback: the firing shown slowly in front of a crowd with phones, his Part 1 insult said back, face drains, badge taken, name plate falls, he kneels, Ella turns on him; then he goes on the news | 0.5 h: 279 views, reach 81, 8 likes, 24.4 s avg watch, 2 votes (both B) · 1 h: 3,054 views, reach 1,295, 75 likes (5.8%), 23.7 s avg watch, 9 saves; option comments A 35 / B 13 likes (own2 at 1 h: 3,998 views) · **2 h: 18,459 views, reach 9,451, 570 likes (6.0%: working), 36.1 s avg watch (59% of 61.4 s; own2 27.6 s), 69 comments, 39 shares, 49 saves** (own2 at 2 h: 22,245). Votes lean A; top comment (40 likes) 'A + sue him' · **3 h: 31,938 views, reach 17,750, 985 likes (5.5%), 37.3 s avg watch (61%), 104 comments, 49 shares, 88 saves** (own1 3 h 27,592 / own2 39,881); option comments A 390 / B 81, but 'B) get the puh' has 355 and 'A + sue him' 114; account 6,482 followers |
| 3 | trial B 2026-12-19 17:11 UTC (hook "HER DAD CALLED ME BROKE / SO I FIRED HIM") | https://www.instagram.com/reel/DhI1mMEQlgE/ (media 18105713783650354) | options 18135638749882614 / 18121972994034314 | 0.7 h: 7 views, reach 7 · 2.3 h: 9 views · 3 h: 9 views, reach 9, 0 likes (never pushed; trial A at 2 h had 18,459) |
| 3 | trial C 2026-12-19 17:52 UTC (hook "HE BEGGED ON HIS KNEES / 400 PEOPLE WATCHED") | https://www.instagram.com/reel/DhI6PwDKYKx/ (media 17967034755052546) | options 18157372207548925 / 17984838369149310 | 1.6 h: 33 views, reach 18, 4 likes · 2.3 h: 45 views, reach 30, 4 likes (never pushed). No hook winner can be read: B and C were held back, likely as near-copies of trial A |
| 3 | followers 2026-12-19 19:30 UTC | https://www.instagram.com/reel/DhJFiQ2JtHQ/ (media 18084762572392329) | options 18159971968530939 / 18046887956836097 | trial A at 12 h: 76,367 views, reach 49,626, 2,700 likes (5.4%), 36.3 s · follower 0.5 h: 998 views, reach 303, 51 likes, 25.0 s · 1 h: 3,444 views, reach 1,501, 154 likes, 24.1 s, 14 saves · 2 h: 7,203 views, reach 4,408, 305 likes (6.9%), 26.2 s, 34 saves. Trials B/C at ~4 h: 9 and 52 views: confirmed not pushed · 3 h: 9,940 views, reach 6,183, 409 likes (6.6%), 27.7 s, 48 saves; account 6,573 followers |
| 4 | trial 2026-12-20 06:48 UTC | https://www.instagram.com/reel/DhKS-t6KpOw/ (media 18089770202708136) | Part 3 vote A won (1,008 vs 221, trial + followers agree). Options: A fight him in court / B ask her dad for help (comments 17975751627210548 / 18117872084239901; pin both in the app). Payoff on live TV: his own voice on the big screen, host + Ella turn on him, booed off; twist: grandpa's son says the will is fake. Recap cut to 2 lines, 2.5 s vote line (curve lessons) | 0.5 h: 164 views, reach 30, 8 likes, 31.3 s avg watch (own3 at 0.5 h: 279 views) · 1 h: 2,356 views, reach 742, 55 likes (7.4%), 22.3 s; top comment idea "DNA test" (23 likes, repeated 6+ times) · **2 h: 8,313 views, reach 3,920, 267 likes (6.8%), 33.3 s avg watch (63% of 53.2 s), 41 comments, 7 shares, 36 saves** (own3 at 2 h: 18,459, so slower start, better ratios); option comments A 37 / B 2 likes; "DNA test" now 112 likes, the clear Part 5 idea · **3 h: 14,301 views, reach 6,849, 486 likes (7.1%), 35.9 s avg watch (67%), 65 comments, 61 saves** (3 h: own1 27,592 / own2 39,881 / own3 31,938: own4 has the fewest views but the best like and watch ratios of the series); option comments A 62 / B 2; "DNA test" 231 likes |
| 4 | followers 2026-12-20 19:29 UTC | https://www.instagram.com/reel/DhLqGbRTTgH/ (media 17944721676404130) | options 18034780187864300 / 18227484481351303 (pin both in the app) | 0.5 h: 930 views, reach 322, 42 likes, 22.5 s avg watch, 11 comments (own3 follower at 0.5 h: 998); "DNA test" again the top idea · 1 h: 1,565 views, reach 680, 65 likes (9.6%), 22.5 s, 17 comments, 8 saves (own3 follower 1 h: 3,444) · 2 h: 2,362 views, reach 1,171, 92 likes (7.9%), 25.0 s, 23 comments, 13 saves (own3 follower 2 h: 7,203); option comments A 11 / B 4, "C: DNA test" 25 · 3 h: 2,890 views, reach 1,436, 106 likes (7.4%), 25.7 s, 26 comments, 14 saves (own3 follower 3 h: 9,940). **Vote at 3 h (trial + followers): A 190 (143 option likes + 47 typed) vs B 9 (8 + 1); "DNA test" in 52 comments (top 231 + 30 likes) -> Part 5 = A, fought with a DNA test** |
| 5 | trial 2026-12-21 06:48 UTC | https://www.instagram.com/reel/DhM4DsUPBH8/ (media 18139823036505819) | Part 4 vote A won (190 vs 9; "DNA test" in 52 comments). Options: A have her dad arrested right now / B get Ella out first (comments 17912976159331055 / 18139839958670438; pin both in the app). Payoff: DNA 0%, his Part 4 line thrown back, cuffed on live cameras, counter $0 -> $2.4B; twist: "Somebody paid me!", he points at Ella's dad in the back row | 0.5 h: 150 views, reach 8, 3 likes, 17.9 s avg watch (own4 at 0.5 h: 164 views); first comment "Arrest him" · 1 h: 2,421 views, reach 506, 45 likes (8.9%), 20.7 s avg watch (37%), 15 comments, 4 saves (own4 at 1 h: 2,356 views / 7.4%); option comments A 23 / B 3; typed A 4 / B 5 · **2 h: 6,635 views, reach 3,187, 181 likes (5.7%), 35.2 s avg watch (63% of 55.5 s), 54 comments, 25 saves** (own4 at 2 h: 8,313 / 6.8% / 33.3 s); option comments A 76 / B 28; typed A ~25 / B ~11 · **3 h: 11,856 views, reach 5,884, 358 likes (6.1%), 37.3 s avg watch (67% of 55.5 s), 87 comments, 10 shares, 42 saves** (own4 at 3 h: 14,301 / 7.1% / 35.9 s). Above the 3.5% reach-rule line: series not stalling by likes, but views keep the halving trend. Top typed idea: "arrest him but make him confess first" (6 likes) |
| 5 | followers 2026-12-21 19:30 UTC | https://www.instagram.com/reel/DhOPGLFhWl-/ (media 18099443402703539) | follower cut "YOU VOTED: DNA TEST / HERE'S THE RESULT"; option comments 18152412169604968 / 17868651795694174 (pin both). Trial at 12.7 h: 33,114 views, reach 19,192, 1,224 likes (6.4%), 39.5 s avg watch (71%) | 0.5 h: 719 views, reach 64, 31 likes, 18.8 s avg watch, 8 comments, 5 saves; option comments A 9 / B 3 · 1 h: 2,970 views, reach 726, 104 likes, 21.5 s avg watch, 17 comments; options A 29 / B 6 · 2 h: 5,160 views, reach 3,223, 196 likes (6.1%), 23.5 s avg watch, 27 comments, 16 saves · **3 h: 5,800 views, reach 3,642, 211 likes (5.8%), 24.0 s avg watch (43%), 30 comments, 22 saves** (own4 follower at 3 h: 5,647 views at 24 h-ish read; follower posts grow for 3-4 days, judge then) |
| 6 | trial 2026-12-22 06:42 UTC | https://www.instagram.com/reel/DhPb_Vzvlli/ (media 18108240395373324) | Part 5 vote A won (trial 602 vs 131, followers 107 vs 32; agree). Top comment (56 likes): "ask him if it is really true". Options: A pay his bail, for Ella / B leave him in jail (comments 18100421999694752 / 18151409407588511; pin both). Payoff: "prove it" -> $50,000 transfer with his name, "You're the thief", Ella turns on him, cuffed; new problem: $1M bail | 0.5 h: 128 views, reach 52, 5 likes, 4 comments (own5 at 0.5 h: 150) · 1 h: 1,568 views, reach 412, 30 likes (7.3%), 13.8 s avg watch (27%, own5 at 1 h: 20.7 s), 8 comments, 4 saves; options A 1 / B 16 (B leads, unlike every earlier part) |
