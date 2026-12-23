# Episodes

Status: idea -> scripted -> voiced -> rendered -> packaged -> published (by the user).

| # | Title | Status | Notes |
|---|-------|--------|-------|
| 0 | Test scene (cold open of #1) | rendered | 33 s, `episodes/test-scene`. Pipeline test; waiting on the user's feedback on voices and style. |
| 1 | What if you woke up 10 times stronger? | idea | Pilot. Title "What If You Woke Up 10x Stronger?" lints 100/100 in title.py. |
| 2 | What If You Were the Last Liar on Earth? | rendered | `episodes/last-liar/`. 8:09, rendered to `video/out/last-liar.mp4` (not in git; re-render with `npx remotion render src/index.ts LastLiar`). Waiting for the user's feedback; no music yet. Title, description, chapters, Shorts: `packaging.md`. |
| 3 | What If You Could Call Anyone Who Died for 60 Seconds? | published by the user | `episodes/one-minute/`. 6:26, `video/out/one-minute.mp4` + `one-minute-thumbnail.png` (not in git; re-render `OneMinute` / `OneMinuteThumb`). Generated music + sound effects. Title, description, chapters, Shorts in `packaging.md`. Vertical teaser `video/out/one-minute-teaser.mp4` (61 s, cut after the rules) made for TikTok/Reels/Shorts. |
| 4 | What If You Could See the Dreams Your Parents Gave Up? | rendered | `episodes/dreams/`. 7:03, `video/out/dreams.mp4` + `dreams-thumb.png` (not in git; re-render `Dreams` / `DreamsThumb`). First episode with lip-sync (`tts/lipsync.py`), acted takes (`tts/act.py`, 12 of 28 kept), ghost costumes and crossfades. Research-backed title, thumbnail, description, tags, chapters, Shorts in `packaging.md`. |

| 5 | What If You Could Do Anything You've Watched on YouTube? | rendered | `episodes/watched/`. 6:50, `video/out/watched.mp4` + `watched-thumb.png` (not in git; re-render `Watched` / `WatchedThumb`). Idea #22. Chess hustlers + Magnus Carlsen, furniture flipping, a plane landing; a red progress bar over your head is the visual motif. Research-backed packaging in `packaging.md`. |
| 6 | What If Everyone Got a Superpower Except You? | rendered | `episodes/except/`. 6:37, `video/out/except.mp4` + `except-thumb.png` (not in git; re-render `Except` / `ExceptThumb`). First episode made under the clarity rule: defining objects per place, labelled powers, purple-eyed mind control, floating that reads as floating. Packaging in `packaging.md`. |
| 7 | What If You Could See Who Secretly Hates You? | rendered | `episodes/secretly/`. 5:05, `video/out/secretly.mp4` + `secretly-thumb.png` (not in git; re-render `Secretly` / `SecretlyThumb`). Idea #27. A glowing hate-% tag over every head is the motif; sneaker reselling (haggling every seller to 98%), a $50,000 teen pitch contest, Theo's 6-year grudge (the science-fair volcano), Maya's 0. Packaging in `packaging.md`. |
| 8 | What If You Could Stop Time for 10 Seconds a Day? | rendered | `episodes/stoptime/`. 5:01, `video/out/stoptime.mp4` + `stoptime-thumb.png` (not in git; re-render `StopTime` / `StopTimeThumb`). Idea #28. Frozen world turns blue-grey while you stay in colour, a stopwatch counts today's seconds. Dodgeball cold open, viral "real magic" videos with Theo, a $1,000,000 New Year's trick, saving a kid from a bus costs the seconds, the midnight refill saves the trick, Ava. Packaging in `packaging.md`. |
| 9 | What If You Lived Every Day Twice? | rendered | `episodes/twice/`. 5:33, `video/out/twice.mp4` + `twice-thumb.png` (not in git; re-render `Twice` / `TwiceThumb`). Packaging in `packaging.md`. First episode on the v2 graphics kit (`video/src/v2/kit.tsx`): jointed shaded characters, lit sets, camera cuts and close-ups, word-by-word captions. Take 1 (practice, erased at midnight) vs take 2 (real). 2-second hook ("Your crush just said no"), card-shop and storage-unit money, a $1,000,000 live question, and a twist after the payoff (Ava lives every day twice too). |
| 10 | What If You Got $1,000,000 Every Day? | rendered | `episodes/million/`. 5:03, `video/out/million.mp4` + `million-thumb.png` (not in git; re-render `Million` / `MillionThumb`). The million turns to smoke if spent on yourself; you give it away on camera and get rich from the views; the waitress you tipped had it before you (K). Packaging in `packaging.md`. |
| 11 | What If You Could Fix Anything You Touch? ($4M) | rendered | `episodes/fixit/`. 4:29, `video/out/fixit.mp4` + `fixit-thumb.png` (not in git; re-render `Fixit` / `FixitThumb`). Touch-to-fix for 3 seconds, each fix costs a memory; phones, a wrecked Porsche, the $4M mansion vs Rosa's bakery after the fire; grandpa can do it too (the watch). Packaging in `packaging.md`. |
| 12 | What If You Never Forgot Anything? ($1M) | rendered | `episodes/memory/`. 4:44, `video/out/memory.mp4` + `memory-thumb.png` (not in git; re-render `Memory` / `MemoryThumb`). Perfect memory: tests, a casino ban, a law firm's $250K email, a live $1M memory show vs one clear hour with grandma; the twist: she had the gift and gave it to you (red notebook). Packaging in `packaging.md`. |
## Ideas backlog

Checked 2026-11-11: no existing "what if" video found in YouTube's top results for 2-3 wordings of
each (not a guarantee that none exists anywhere).

1. ~~What If You Could Call Anyone Who Died, for One Minute?~~ (made: episode 3)
2. What If You Could Talk to Your Dad When He Was Your Age?
3. What If You Inherited Your Grandpa's Memories?
4. What If You Could Pause Your Parents' Aging?
5. What If Your Teacher Was You From the Future?
6. What If Your Grandparents Woke Up 60 Years Younger?
7. What If Everyone Forgot Your Grandma Except You?
8. What If Your Mom Got a Notification Every Time You Lied?
9. What If You Were the Only Person Who Could Still Cry?
10. What If Ads Stopped Working on You?

Second batch, checked 2026-11-12 the same way:

11. What If You Switched Places With Your Dad When He Was Your Age?
12. What If You Had to Live One Day as Every Person You Ever Hurt?
13. What If Your Camera Showed Everyone 50 Years Older?
14. What If You Could Fix Your Dad's Worst Day?
15. What If Someone Paid You $1,000,000 to Never Talk to Your Best Friend Again?
16. What If Your Grandparents' Love Letters Started Arriving in Your Mailbox?
17. What If Your Mom Sent You a Bill for Raising You?
18. What If Every Hug Gave You 1 Day of Someone's Memories?
19. What If Your Grandpa's Diary Predicted Your Whole Life?
20. ~~What If You Could See the Dreams Your Parents Gave Up for You?~~ (made: episode 4)

Third batch, 2026-11-12 (the user asked for realistic, not sentimental; checks in
`research/idea-checks-2026-11-12b.md`):

21. What If You Could See the Day Everything You Own Will Break?
22. ~~What If You Could Do Everything You've Ever Watched on YouTube?~~ (made: episode 5)
23. What If You Had to Say Everything You Type Out Loud?
24. What If Autocorrect Worked on Your Voice?
25. What If Your Phone Charged You $1 for Every Minute You Scroll?

Viral-first batch, 2026-11-13 (`research/idea-checks-2026-11-13-viral.md`):

26. ~~What If Everyone Got a Superpower Except You?~~ (made: episode 6)
27. **What If You Could See Who Secretly Hates You?** (made: episode 7)
    User's notes: the crush comes in when you realise she *doesn't* hate you (her number is 0).
    Money and the crush are ingredients, not the whole video: plenty of other beats too.
28. ~~What If You Could Stop Time for 10 Seconds a Day?~~ (made: episode 8)
29. What If Everyone Could See Your Search History?

Already taken (found on YouTube, don't use): promises that can't be broken, borrowing time, shadow
ahead of you, 100 words a day, undo one sentence/mistake, expiration dates, aging 10x slower, paid
when someone thinks of you, trading memories, lucky while others get unlucky, a 500 IQ sister, last
person who can dream, only one who can read, music disappearing, replaying memories, hearing inner
voices, trading years of life, nobody can say no, compliments come true, dog lives as long as you,
$100 per good deed, seeing everyone's future, feeling what others feel, parents' lies coming true,
only one who sees colour, paid per step, everyone's search history / salary / bank balance / screen time, real price of everything, rating everyone, texts from tomorrow, a body battery percentage, excuses coming true, grandma is a spy, buying back time, seeing who comes to your funeral, $1 when
someone says your name, your dog texting you, best friend is a time traveller, meeting your parents as
kids, a house that talks, waking up in the future, a parent aging backwards or getting younger daily.

Standalone Shorts (2026-11-30): `episodes/lies/` "$100 Every Time Someone Lies to You" (0:56, `video/out/lies-short.mp4`) and `episodes/looks/` "What If Every Look From Your Crush Paid $1,000?" (1:09, `video/out/looks-short.mp4`); vertical teasers for episodes 10-12 in `video/out/<name>-teaser.mp4`. All rendered, not posted. Packaging in each `packaging.md`.
Short for episode 12 (2026-11-30): `episodes/memshort/` "What If You Remembered Every Card? ($41,000)" (1:00, `video/out/memory-short.mp4`, re-render `MemoryShort`). Its own story, ends "Full video on my YouTube channel". Rendered, not posted.
Standalone Short (2026-12-02): `episodes/soulmate/` "POV: Your Soulmate Has $3" (0:55, `video/out/soulmate-short.mp4`, re-render `SoulmateShort`). First Short with the hype kit and full-screen layout. Rendered, not posted.
The $100 series, Part 1 (2026-12-02): `episodes/hundred1/` "$100 to $10,000 by Prom (Part 1)" (1:21, rewritten: pure-dialogue opening, busy restaurant, `video/out/hundred1-short.mp4`, re-render `Hundred1`). Ends "the most liked comment decides". Rendered, not posted. Plan + canon + vote log: `youtube/crush-series.md`.
Standalone Short (2026-12-03): `episodes/laugh/` "What If Every Laugh From Your Crush Paid $1,000?" (0:54, `video/out/laugh-short.mp4`, re-render `LaughShort`). Built on the crush-looks hit; every line over action. Rendered, not posted.
Standalone Short (2026-12-03): `episodes/thoughts/` "What If Every Thought Your Crush Had Paid $100?" (0:46, `video/out/thoughts-short.mp4`, re-render `ThoughtsShort`). First Short built on all the 2026-12-03 stats rules (frame-1 text hook, A/B vote in the last shot). Rendered, not posted.
Lion-account series (2026-12-03): `episodes/mall1/` "Locked in the Mall Overnight With My Crush (Part 1)" (0:42, `video/out/mall1.mp4`, re-render `Mall1`; profile picture `LockedAvatar`). Own cast (Kai, Lily, guard) and voices `kai`, `lily`. Posted by Claude on lockedin.animatedstories 2026-12-04 (https://www.instagram.com/reel/Dgh878rBpdS/, media 18157134652553422); Part 2 follows the top comment. Plan + vote log: `youtube/locked-series.md`.
The $100 series, Part 2 (2026-12-04): `episodes/hundred2/` "$100 to $10,000 by Prom (Part 2)" (1:26 v3, `video/out/hundred2.mp4`, re-render `Hundred2`). The vote: roulette, all on red -> $1,514; rigged button twist; ends A walk away / B expose Max. v2 (user: v1 stale, lost new viewers) adds a catch-up + party build-up + earshot foley; v3 new ending (user: twist boring): Max bets his car keys, the win was bait, A take the bet (Ava cuts the button) / B expose Max live. **Posted by the user on Instagram (misterwhatif12) 2026-12-04**; vote comments A (take the bet) / B (expose Max) pinned. YouTube/TikTok: not reported yet.

GHOST series, Part 1 (2026-12-04): `episodes/ghost1/` "My Crush Doesn't Know I'm Her Favorite YouTuber (Part 1)" (comp `Ghost1`, `video/out/ghost1.mp4`), series bible `youtube/ghost-series.md`, proposed for the new third account. First video built on `youtube/playbook.md`. Rendered by session 2 (voiced, mixed 50.3 s, checked); **Posted by Claude on @ghost.animatedstories 2026-12-04** (https://www.instagram.com/reel/DgigEHOh1Dk/); Part 2 follows the top comment.

Standalone Shorts for 2026-12-05 (made 2026-12-04): `episodes/choice/` "$1,000,000 or Your Crush? (10 Seconds)" (`ChoiceShort`), `episodes/balance/` "I Sent My Crush My $0.80 Bank Balance" (`BalanceShort`), `episodes/cringe/` "Every Cringe Moment = $1,000 (In Front of My Crush)" (`CringeShort`). Files `video/out/<name>-short.mp4`. Shared `Vote`, `Follow`, `HookCard`, `PhoneCard`, `Bubble`, `Label` added to `video/src/v2/shortkit.tsx`. Voiced, mixed (hf ok), stills checked; balance line "Wanna fix that? Together?" flagged by Whisper (0.67): the user should listen. balance (0:43) and cringe (0:44) rendered and sent 2026-12-04; choice (0:46) re-rendered without the camera shake and sent. All three ready to post 2026-12-05. Re-rendered 2026-12-05 by session 3 and sent again (balance line still flagged 0.67). Per the account-roles rule (user 2026-12-05) session 1 posts them on lockedin's Instagram first; the user takes the ones that do well to TikTok/YouTube.

lockedin new series (2026-12-05): `episodes/bg1/` "Paid $1,000 a Day to Protect My Crush (Part 1)" (comp `Bg1`, `video/out/bg1.mp4`, 0:50), bible `youtube/bodyguard-series.md`. Replaces Locked In (Part 1: 645 views, 0 follows). Posted by Claude 2026-12-05 05:18 UTC: https://www.instagram.com/reel/Dgjgj6PBPg2/ (media 18365275183218514).

The $100 series, Part 3: POSTED on IG misterwhatif12 2026-12-06 18:31 UTC (https://www.instagram.com/reel/DgngYBttVj7/, media 18120988319110163), B version (vote B won 4-3: expose him live): `episodes/hundred3/` "$100 to $10,000 by Prom (Part 3)" (1:05, `video/out/hundred3.mp4`, comp `Hundred3`). Live hits 48,000, +$600 tips = $2,114; you're fired; Max's dad: delete for $2,000 or your mom's lease is over. Vote comments posted by Claude (A take the $2,000 / B team up with Ava). YouTube cut without vote lines: still to make.
The $100 series, Part 4 (2026-12-07): `episodes/hundred4/` "$100 to $10,000 by Prom (Part 4)" (0:51, `video/out/hundred4.mp4`, comp `Hundred4`), B won 18-2 (team up with Ava): the ring drop sells out, $4,614; her dad, then 7 days to leave. Ends A go live on his dad's lawn / B bet all $4,614 on a prom drop. POSTED on IG misterwhatif12 2026-12-08 18:31 UTC (https://www.instagram.com/reel/Dgsp5_8Aw9t/, media 18098997725680335); vote comments posted. YouTube cut without vote lines: to make.
The $100 series, Part 5: POSTED on IG misterwhatif12 2026-12-09 19:31 UTC (https://www.instagram.com/reel/DgvVhW3KMTB/, media 18110776951983009). `episodes/hundred5/` (0:44, `video/out/hundred5.mp4`, comp `Hundred5`), B won 6-4 (bet it all): $114 left, 480 reserved, Max's green-finger photo -> 120, Ava's dad. Ends A test the rings live 24 h underwater / B crash Max's party. Passed the quality gate (stills of every second of the final file).

The $100 series, Part 6: POSTED on IG misterwhatif12 2026-12-10 12:02 UTC (https://www.instagram.com/reel/DgxG0RgCNXd/, media 18049984139842130). `episodes/hundred6/` (0:49, `video/out/hundred6.mp4`, comp `Hundred6`), A won 21-0 (test live): the 24 h underwater live, power cut at hour 23, still gold, 500 orders; $8,000 offer for Ava's brand. Ends A sell it for $8,000 / B say no, take 1,200 more orders. Passed the quality gate (stills of every second of the final file).

The $100 series, Part 7: POSTED on IG misterwhatif12 2026-12-11 22:32 UTC (https://www.instagram.com/reel/Dg0zu99NJ5Z/, media 18031117301921875). `episodes/hundred7/` (0:48, `video/out/hundred7.mp4`, comp `Hundred7`), B won 15-4 (said no to $8,000): the $10,800 bill in 48 h, the street sale ($2,314), Ava's $2,000, Max's dad buys the supplier. Ends A make 1,200 rings by hand in 30 h / B cash-only guy across town. Passed the quality gate (stills of every second of the final file).

The $100 series, Part 8: POSTED on IG misterwhatif12 2026-12-12 17:02 UTC (https://www.instagram.com/reel/Dg2yxlgByaR/, media 17920567029548926). `episodes/hundred8/` (0:41, `video/out/hundred8.mp4`, comp `Hundred8`), B won (thin, 2-1): the cash-only guy, 1,200 rings for $3,600 ($714 left), all fake (green in 10 s), "say hi to Max". Ends A crash Max's party / B tell all 1,700 buyers the truth live. Passed the quality gate (stills of every second of the final file).

The $100 series, Part 9: POSTED on IG misterwhatif12 2026-12-13 08:15 UTC, off-slot (https://www.instagram.com/reel/Dg4bRFvMJVx/, media 18129049717897429). `episodes/hundred9/` (0:37, `video/out/hundred9.mp4`, comp `Hundred9`, code `video/src/h9/Short.tsx`). Vote on Part 8: A (crash Max's party). One setting (Max's basement), a 0:60 countdown, $714 -> $4,314, Max goes live, cops called. Options: A run with the $3,600 / B show the cops the fake rings. YouTube/TikTok: the user uploads (packaging.md).

The $100 series, Part 10: POSTED on IG misterwhatif12 2026-12-14 15:00 UTC, Mon slot (https://www.instagram.com/reel/Dg7uolChg5s/, media 18645254320021461). `episodes/hundred10/` (0:40, `video/out/hundred10.mp4`, comp `Hundred10`, code `video/src/h10/Short.tsx`). Vote on Part 9: B (stay, show the cops). Line 1 asks one question, a believe meter answers it, the cop says keep it; twist: Ava's dad. Options: A let her go, fix it tomorrow / B tell her dad the truth, live. YouTube/TikTok: the user uploads (packaging.md).

The $100 series, Part 11: POSTED on IG misterwhatif12 2026-12-15 12:01 UTC (https://www.instagram.com/reel/Dg9-zj8i3-K/, media 18127508041908146). `episodes/hundred11/` (0:41, `video/out/hundred11.mp4`, comp `Hundred11`, code `video/src/h11/Short.tsx`). Vote on Part 10: B (tell her dad the truth). Tips climb $4,314 -> $5,814 on screen; twist: her dad raises the bet (miss $10,000 by prom and Ava changes schools). Options: A 1,000 real rings by hand / B sell the fakes as "Max's Fake Rings". YouTube/TikTok: the user uploads (packaging.md).

The $100 series, Part 12 (FINALE): RENDERED 2026-12-16, `episodes/hundred12/hundred12.mp4` (0:56, comp `Hundred12`, code `video/src/h12/Short.tsx`), given to the user to post (packaging.md). Ends the series on a question (keep Max's car or give it back?). Long 16:9 YouTube cut of all 12 parts: `episodes/hundredfull/` (comp `HundredFull`, code `video/src/hf/Long.tsx`, assembly `tts/long.py`): RENDERED 2026-12-19, `episodes/hundredfull/hundredfull.mp4` (8:55, 1920x1080, 12 chapter cards, cold open on the finale) + `thumb.png`, every second checked, POSTED by the user on YouTube 2026-12-19 (packaging.md).
The bank-balance series, Part 1 (`episodes/bank1/`, comp `Bank1`, code `video/src/bk/Short.tsx`): new series after the user's 2026-12-20 green light. RENDERED + every second checked 2026-12-20 (`bank1.mp4` 0:47, YouTube cut `bank1-youtube.mp4` 0:43, comp `Bank1YT`); POSTED on misterwhatif12 2026-12-20 12:05 UTC (DhK3LPIIcQ1); YouTube/TikTok files + packaging given to the user. DROPPED 2026-12-21: 2,136 views at 24 h, flat, inside the $100 range (`research/series-tip-2026-12-21.md`).
The tip series, Part 1 (`episodes/tip1/`, code `video/src/tp/Short.tsx`): "A Stranger Tipped Me $1,000,000", started 2026-12-21 after bank1 was dropped; tests a grounded money event + a 2.5 s vote line. POSTED on misterwhatif12 2026-12-21 12:48 UTC (media 18098944064672232); user to post YouTube (`tip1-youtube.mp4`) + TikTok. 24 h: 6,767 views, 55% watch, +8 followers (3.2x bank1): KEPT; Part 2 follows the vote "cash it".
The tip series, Part 2 (`episodes/tip2/`, code `video/src/tp/Part2.tsx`): plays the vote "cash it" (payoff: the dad pays, the penny back), twist: Walter Price is missing. POSTED on misterwhatif12 2026-12-22 13:33 UTC (media 18152627356575616); user to post YouTube (`tip2-youtube.mp4`) + TikTok.

Trial long video for the user's What-If-style channel test (2026-12-04/05, session 2): `episodes/doubt/` "What If You Got $1,000 Every Time Someone Doubted You?" (comp `Doubt`, thumb `DoubtThumb`, 5:41, `video/out/doubt.mp4` + `doubt-thumb.png`). Voiced (107 lines; Whisper flagged "Asch." and "Whose child is this?": the user should listen), mixed (hf ok), sheet checked, **rendered and sent to the user 2026-12-05**. Packaging in `packaging.md`. The user uploads it and then decides: new channel or keep this one.

GHOST YouTube Shorts cuts (2026-12-05): `video/out/ghost1yt.mp4` (0:49, comp `Ghost1YT`) and `ghost2yt.mp4` (0:55, `Ghost2YT`), no comment vote; rendered and sent to the user for the new GHOST YouTube channel (the user uploads).

GHOST Part 2 trial reel (2026-12-05): `video/out/ghost2t.mp4` (comp `Ghost2Trial`, 0:55): the Instagram cut with a stranger-first hook card "200 FANS / AT MY HOUSE". Posted 2026-12-05 ~09:55 UTC as trial B (https://www.instagram.com/reel/DgkDmPWRVBn/) against trial A = the normal cut (https://www.instagram.com/reel/DgkD5EMOPFQ/); the winner goes to followers ~19:30 UTC.

GHOST Part 2 re-cut (2026-12-05): new ending options (A go live on the lawn / B buy Mom a new house somewhere else; user asked for stronger options). Re-rendered `ghost2.mp4`, `ghost2t.mp4` (60.6 s) and `ghost2yt.mp4` (59.5 s). Old-ending versions kept in `video/out/old/` (and on the media branch). Trial C posted; ~19:30 UTC the best opening + ending goes to followers (plan in `episodes/ghost2/packaging.md`).
choice + cringe re-cut (2026-12-05): openings changed to dialogue (choice: the man "1 million dollars, or her. You have 10 seconds."; cringe: Ava "Did you just trip over NOTHING?" + "Every cringe, 1,000 dollars. Watch this." instead of the narrator rule line). Re-voiced, re-rendered, sent. Packaging: pin TWO separate option comments.

choice / cringe / balance moved to lockedin (user, 2026-12-05: lockedin is the only standalone account; misterwhatif and GHOST are series only). Spoken end question ("Comment A or B") cut from all three (playbook: no outro question after the payoff); the A/B card + follow pill now play silently over the last image for 1.3 s. New lengths: choice 42.0 s, cringe 36.9 s, balance 39.0 s. Queue on lockedin after `fake`: choice, cringe, balance, each once the previous Reel is flat.
fake posted on lockedin 2026-12-05 ~13:00 UTC (bg1 flat at 142 views; user said post as soon as ready): https://www.instagram.com/reel/DgkUbYRhQtK/ (media 17876642541640610). Option comments "A = take the $5,000" / "B = keep her" posted via API; pin by hand.
- 2026-12-05 19:35 UTC: Part 2 posted to followers (`ghost2t.mp4`: 200 FANS opening + new ending), https://www.instagram.com/reel/DglCd_bPLlf/ , after the 3-trial test.
choice posted on lockedin 2026-12-06 12:31 UTC (fake final 1,553, flat 7+ h): https://www.instagram.com/reel/Dgm3FSuBdM7/ (media 18353552449255828). Option comments "A = the money" / "B = my crush" posted via API; pin by hand. Next: cringe, then balance.
cringe posted on lockedin 2026-12-06 20:31 UTC (choice flat at 180 since 5 h): https://www.instagram.com/reel/DgnuDF3zn1y/ (media 18042807530895431). Options "A = keep going" / "B = stop now" posted via API; pin by hand. Next: balance.
balance posted on lockedin 2026-12-07 14:31 UTC (cringe flat at 298): https://www.instagram.com/reel/DgppnTahCpp/ (media 17881283337635450). Options "A = mad" / "B = flattered" posted; pin by hand. Standalone queue now empty.
away (new lockedin standalone, "My Crush Paid Me $20,000 to Never Talk to Her Again", comp `Away`, `video/src/aw/`) posted 2026-12-07 20:05 UTC (balance flat at 192): https://www.instagram.com/reel/DgqPyVdSw0x/ (media 18048988871832353). First test of the playbook Frame 1 rule (crush on screen saying line 1). Options posted; pin by hand. Whisper flagged "You're really not gonna say anything? Wow." (0.82): the user should listen.
YouTube uploads by the user (logged 2026-12-07): cringe and choice (already on YouTube before 2026-12-07). Sent for YouTube 2026-12-07: fake and choice (lockedin Instagram copies).
Next for YouTube (planned 2026-12-07): fake Tue 2026-12-08 ~19:00 Spain, balance Thu 2026-12-10 ~19:00 Spain.
oops (new lockedin standalone, "My Crush Accidentally Sent Me $10,000", comp `Oops`, `video/src/oo/`) posted 2026-12-08 12:56 UTC (away flat at 198): https://www.instagram.com/reel/DgsDjJCMwIy/ (media 17979995760188767). Options posted; pin by hand.
- 2026-12-08 (lockedin) `clock` standalone ("My Crush Gave Me 24 Hours to Make $10,000", 39 s, comp `Clock`): POSTED on lockedin 2026-12-09 12:53 UTC (https://www.instagram.com/reel/Dgun0GpoE84/), A/B comments posted. Test: spoken follow line as the last line.
- 2026-12-09 (lockedin) `dad` standalone ("Her Dad Paid Me $50,000 to Stay Away", 37 s, comp `Dad`): RENDERED POSTED on lockedin 2026-12-09 19:02 UTC (https://www.instagram.com/reel/DgvSIzPNwvv/), A/B comments posted. Test: the money counter jumps in the first second (fix for clock 27% watch).

Daily hand-off log (user rule 2026-12-10: every day at 16:00 Spain, Claude gives the user in chat the TikTok GHOST part + one YouTube standalone, files + packaging):
- 2026-12-10: TikTok GHOST Part 3 (`ghost3yt.mp4`; the user had reached Part 3 on TikTok) · YouTube standalone: oops (`video/out/yt/oops.mp4`)
- 2026-12-10 (second batch): YouTube standalone: dad (`video/out/yt/dad.mp4`). Parts 4-5 were sent by mistake: the user posts ONE GHOST part a day on TikTok, so Part 4 is 2026-12-11, Part 5 2026-12-12, and so on (user, 2026-12-10).
- 2026-12-11: TikTok GHOST Part 4 (`ghost4yt.mp4`) · YouTube standalone: laugh (`video/out/yt/laugh.mp4`, "What If Every Laugh From Your Crush Paid $1,000?")
- 2026-12-12: TikTok GHOST Part 5 (`ghost5yt.mp4`) · YouTube standalone: steal (`video/out/yt/steal.mp4`, "Split or Steal With My Crush ($100,000)"; best remaining lockedin standalone, 1,830 views at 2 h)
- 2026-12-12 (later): the user had NOT posted 12-11's videos, so they were re-sent (TikTok Part 4 + YouTube laugh) to post on 12-12. The schedule shifts by one day: 12-13 = TikTok Part 5 + YouTube steal (both already sent on 12-12: re-send them in full), 12-14 = TikTok Part 6 + the next standalone (car).
- 2026-12-12 (later): laugh was already on YouTube, so the user got `car` ("Last Hand on the Car Wins It ($200,000)") for YouTube today instead. 12-13 stays TikTok Part 5 + YouTube steal; 12-14 = TikTok Part 6 + the next standalone (away).
- 2026-12-12 (later): the user posted car and asked for another (they have 2 YouTube channels): got steal now. 12-13 = TikTok Part 5 + YouTube away; 12-14 = TikTok Part 6 + clock.
- 2026-12-13: TikTok GHOST Part 5 (`ghost5yt.mp4`) · YouTube standalone: away (`video/out/yt/away.mp4`, "My Crush Paid Me $20,000 to Never Talk to Her Again"). 12-14 = TikTok Part 6 + clock; after clock no standalone is left for YouTube (newer lockedin ones: number).
- 2026-12-14: TikTok GHOST Part 5 (`ghost5yt.mp4`; the user is on Part 5 on TikTok, Part 6 was sent by mistake) · YouTube standalone: clock (`video/out/yt/clock.mp4`, "My Crush Gave Me 24 Hours to Make $10,000"). 12-15 = TikTok Part 6 + the next standalone.
- 2026-12-14 (later): the user asked for another YouTube video: got number (`video/out/yt/number.mp4`, "$10,000 or Her Number? I Picked Wrong"). Left for YouTube: race, drop (lockedin standalones) and the long 16:9 trial `doubt` (5:41). 12-15 = TikTok Part 6 + race.
- 2026-12-15: TikTok Part 6 (`video/out/ghost6yt.mp4`) + YouTube race (`video/out/yt/race.mp4`, "Crypto vs Concert Tickets ($1,000 Each)"). Left for YouTube: drop and the long 16:9 `doubt`. 12-16 = TikTok Part 7 + drop.
- 2026-12-15 (later): the user did not post today ("save it for tomorrow"). 12-16 = TikTok Part 6 + YouTube race again (same files and text); then Part 7 + drop on 12-17.
- 2026-12-16: TikTok Part 6 (`video/out/ghost6yt.mp4`) + YouTube race (`video/out/yt/race.mp4`) given again. 12-17 = TikTok Part 7 + YouTube drop.
- 2026-12-16 (later): user posted both and asked for another: YouTube drop (`video/out/yt/drop.mp4`, "Money Fell From the Sky ($1,000,000)") given. YouTube standalones left: only the long 16:9 `doubt`. 12-17 = TikTok Part 7 (+ new standalones needed for YouTube).
- 2026-12-17: TikTok Part 7 (`video/out/ghost7yt.mp4`). No YouTube Short standalone left; suggested the GHOST Full Story (16:9) for YouTube and a no-vote own1 cut. 12-18 = TikTok Part 8.
- 2026-12-17 (later): own1 no-vote cut (`video/out/own1yt.mp4`, 46.4 s) given for TikTok + YouTube (326K -> 550K on IG). Its Part 2 cut comes next.
- 2026-12-17: user posted own1yt and asked for another. Part 2 cut started WITHOUT asking: wrong (user: no Part 2 on a channel without Part 1; ask first). Cancelled. Series parts go only to the channel that has Part 1, in order.
- 2026-12-18: TikTok GHOST Part 8 (`video/out/ghost8yt.mp4`). No YouTube standalone left: asked the user what to make (nothing made). 12-19 = TikTok Part 9.
- 2026-12-19: TikTok GHOST Part 9 (`video/out/ghost9yt.mp4`). Still no YouTube standalone: asked again (nothing made). 12-20 = TikTok Part 10.
- 2026-12-20: TikTok GHOST Part 10 (`video/out/ghost10yt.mp4`). No YouTube Short standalone left; the long YouTube video for today still waits on the user's pick (own Full Story vs new standalone, and which channel). 12-21 = TikTok Part 11.
- 2026-12-20 (later): user asked for own Part 2 on TikTok + a long YouTube video: own2yt (`video/out/own2yt.mp4`, 44.9 s, no-vote cut, comp `Own2YT`) and the own Parts 1-4 long video (`video/out/ownfull.mp4`, 3:16, 16:9, comp `OwnFull`, thumb `video/out/ownfull-thumb.png`, packaging `episodes/ownfull/packaging.md`). Next TikTok own part = Part 3 (needs an own3yt cut).
- 2026-12-21: TikTok GHOST Part 11 (`video/out/ghost11yt.mp4`). No YouTube Short standalone left (own Full Story was given 12-20); asked the user what to make. Own Part 3 for TikTok only if asked (needs an own3yt cut). 12-22 = TikTok GHOST Part 12 (final).
- 2026-12-22: TikTok GHOST Part 12, the FINAL (`video/out/ghost12.mp4`, 1:02, no vote). The GHOST series is complete on TikTok. Still no YouTube Short standalone left; asked the user again what to make (company series Part 3 for TikTok or a new YouTube Short).
- 2026-12-22 (later): user asked for ONE new Short for TikTok + YouTube: `lotto` (`video/out/yt/lotto.mp4`, "My Crush Threw Away a $10 Million Lottery Ticket", 38.7 s, the full story with the payoff, comp `Lotto`, packaging `episodes/lotto/packaging.md`).
- 2026-12-23: user asked again for own Part 2 for TikTok: re-sent `video/out/own2yt.mp4` (first given 2026-12-20). User also asked for a new series (own is fizzling): house1 Part 1 in progress.
- 2026-12-10 (lockedin) `steal` standalone ("Split or Steal With My Crush ($100,000)", 32 s, comp `Steal`): POSTED on lockedin 2026-12-10 12:56 UTC (https://www.instagram.com/reel/DgxNFcXOH7_/), A/B comments + a follow-reason comment posted (user to pin the follow one first).
- 2026-12-11 (lockedin) `car` standalone ("Last Hand on the Car Wins It ($200,000)", 29 s, comp `Car`): POSTED on lockedin 2026-12-11 12:53 UTC (https://www.instagram.com/reel/DgzxgaSz2yl/), A/B comments posted. steal flat at 1,983.
| number (lockedin standalone, "$10,000 or Her Number?") | posted 2026-12-12 ~12:55 UTC | https://www.instagram.com/reel/Dg2WIxmBHHO/ (media 18123238022095876); 29 s; she tests you, you win |
| drop (lockedin standalone, "Money Fell From the Sky ($1,000,000)") | posted 2026-12-13 ~12:47 UTC (Sunday) | https://www.instagram.com/reel/Dg46QFIhp6G/ (media 18114572447461056); 25 s; she rewards you |
| race (lockedin standalone, FORMAT BREAK: split screen, "Crypto vs Concert Tickets ($1,000 Each)") | posted 2026-12-14 12:20 UTC (Monday) | https://www.instagram.com/reel/Dg7cBsChK71/ (media 18100309025162058); 30 s; crush sets the test, you win |
| prom (lockedin standalone, split-screen race #2, "First to $10,000 Takes My Crush to Prom") | posted 2026-12-15 12:23 UTC (Tuesday) | https://www.instagram.com/reel/Dg-BPWttpAh/ (media 18815901202025378); 31 s |
lockedin standalone (2026-12-16): `episodes/pencil/` "I Secretly Sent My Crush $5,000" (0:25, comp `Pencil`, `video/out/pencil.mp4`), split screen #3; the share test (on-screen "WHO HAS YOUR PENCIL?", caption "Send this to the person who still has your pencil", no A/B vote). Every second checked on the final file; hf ok (-67.7 dB). Posted by Claude 2026-12-16 12:21 UTC (Wed): https://www.instagram.com/reel/DhAlxjezWTZ/ (media 17921786352263435).

GHOST Part 12, the FINAL (2026-12-16): `episodes/ghost12/`, comp `Ghost12`, `video/out/ghost12.mp4` (1:02). Ends the series (user request). IG post planned 2026-12-18 ~19:30 UTC; packaging in `episodes/ghost12/packaging.md`.
GHOST The Full Story (2026-12-17): `episodes/ghostfull/`, comp `GhostFull` (16:9, 8:04), `video/out/ghostfull.mp4` + thumbnail `video/out/ghostfull-thumb.png` (comp `GhostFullThumb`). Re-edited, not a compilation: cold open from the finale, 5 new bridge lines, chapter cards, recaps/votes cut. Every 4 s checked on the final file. For the user to upload to YouTube; packaging in `episodes/ghostfull/packaging.md`.
lockedin series Part 1 (2026-12-16): `episodes/rich1/` "I Secretly Won $50 Million. My Crush Has No Idea (Part 1)" (0:54, comp `Rich1`, `video/out/rich1.mp4`). First Part 1 for the 100K deadline (`research/100k-plan-2026-12-16.md`), on GHOST Part 1's engine. Voiced (no warnings), mixed (hf ok -67.9 dB), every second checked on the final file. POSTED on lockedin 2026-12-17 18:47 UTC: https://www.instagram.com/reel/DhD2xpVPcYq/ (media 18119759102272754).
lockedin series Part 1 #2 (2026-12-17): `episodes/rent1/` "He Rents MY Lamborghini to Impress My Crush (Part 1)" (0:51, comp `Rent1`, `video/out/rent1.mp4`). Backup Part 1 if rich1 does not work; GHOST engine. Voiced (no warnings), mixed (hf ok -68.3 dB), every second checked on the final file. READY; posts only if rich1 does not work (24 h verdict 2026-12-18 ~19:00 UTC).
lockedin series Part 1 (2026-12-16): `episodes/rich1/` "I Secretly Won $50 Million. My Crush Has No Idea (Part 1)" (0:54, comp `Rich1`, `video/out/rich1.mp4`). First Part 1 for the 100K deadline (`research/100k-plan-2026-12-16.md`), on GHOST Part 1's engine. Voiced (no warnings), mixed (hf ok -67.9 dB), every second checked on the final file. POSTED on lockedin 2026-12-17 18:47 UTC: https://www.instagram.com/reel/DhD2xpVPcYq/ (media 18119759102272754). 24 h: 145 views, 28% watch: DROPPED.
lockedin series Part 1 #2 (2026-12-17): `episodes/rent1/` "He Rents MY Lamborghini to Impress My Crush (Part 1)" (0:51, comp `Rent1`, `video/out/rent1.mp4`). Backup Part 1 if rich1 does not work; GHOST engine. Voiced (no warnings), mixed (hf ok -68.3 dB), every second checked on the final file. POSTED on lockedin 2026-12-18 19:02 UTC: https://www.instagram.com/reel/DhGdSGpSu_f/ (media 18084274910414595). 24 h: 396 views: DROPPED.
lockedin series Part 1 #3 (2026-12-18): `episodes/fake1/` "My Crush Pays Me $500 a Week to Be Her Fake Boyfriend (Part 1)" (0:54, comp `Fake1`, `video/out/fake1.mp4`). Applies the rich1 lesson (first 15 s on you, her and the secret). Voiced (1 WARNING: line 9, user should listen), mixed (hf ok -66.0 dB), eyes check passed, every second checked. POSTED on lockedin 2026-12-19 19:02 UTC: https://www.instagram.com/reel/DhJCC7sBn1C/ (media 18105433445093720). DROPPED 2026-12-20: 156 views at 24 h, flat since hour 2.
lockedin standalone (2026-12-20, first "one video, all the quality" piece): `episodes/dollar/` "He Gave Me $1 to Take My Crush to Prom" (0:58, comp `Dollar`, `video/out/dollar.mp4`). $1 trade-up ladder to a $12,000 convertible, planted twist (her photo on the garage-sale table), ends on "What would you do?" only. Voiced (no WARNING), mixed (hf -66.4 dB), 3 rounds of stills, eyes 29.2 cuts/min, every second of the final file checked. POSTED on lockedin 2026-12-20 19:03 UTC: https://www.instagram.com/reel/DhLm34-B4Ee/ (media 18016218005771713). DROPPED 2026-12-21: 184 views at 24 h, flat since hour 1.
