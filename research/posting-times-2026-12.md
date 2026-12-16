# Best posting time: one-week test (2026-12-08 to 2026-12-15)

User rule 2026-12-08: the two series accounts post a new part every day, automatically, and for the next week we
collect data on WHEN to post. Sessions 2 (GHOST, @ghost.animatedstories) and 3 (misterwhatif12, $100 series) both run
this. Session 1 (lockedin, standalones) adds its post times and numbers to the log too, so we get three audiences.

## What we already know (before the test)
- GHOST Parts 1-3 all went to followers at 19:30-20:00 UTC (20:30-21:00 Spain = US afternoon): Part 1 60K views at
  13.5 h, Part 2 35K, Part 3 posted 2026-12-06 19:2x. Part 1 took off overnight in the US, not in the first hour.
- lockedin: 12:50 and 14:47 UTC both started well; 05:18 UTC died (142 views total).
- misterwhatif $100 Part 2: a second wave came in the European daytime (10:30-16:15 UTC).
- Marketing studies (`research/upload-timing-2026-11-13.md`): weekdays 2-5 PM ET, ~17:00 UTC; weak evidence.
So we only know 19:30 UTC works for GHOST. We have never tried any other slot on a series account.

## The plan
Every day each series account posts ONE main part to followers, at that day's slot (UTC, Spain = UTC+1). The two
accounts use different slots on the same day, so one week covers 7 slots twice. Trial reels go out ~6-10 h before the
main post (they also give time data: they reach non-followers).

| Day | GHOST main post (session 2) | misterwhatif12 main post (session 3) |
|---|---|---|
| Tue 12-08 | 19:30 (baseline) | 15:00 |
| Wed 12-09 | 15:00 | 19:30 |
| Thu 12-10 | 22:30 | 12:00 |
| Fri 12-11 | 12:00 | 22:30 |
| Sat 12-12 | 01:00 (Fri evening US) | 17:00 |
| Sun 12-13 | 17:00 | 01:00 |
| Mon 12-14 | 19:30 (baseline repeat) | 15:00 (repeat) |
If a slot can't be hit (render late), post at the next free slot and log the real time. Never skip a day.
If a slot is clearly worse (under half the account's median at 3 h), still finish the week: one bad day is noise.

## What to log for every post (table below, one row per post)
Post time (UTC), weekday, account, part, trial or main, views and reach at 1 h, 3 h, 12 h and 24 h (set a reminder or
read them in the next cycle), avg watch, comments, followers before and 24 h after. Each day also try
`GET /<ig-user-id>/insights?metric=online_followers&period=lifetime` (hours when followers are online; empty on GHOST on
2026-12-08, Instagram fills it in later) and log any hours it returns.

Compare slots by the **3 h and 24 h views as a share of that account's median** (so a weaker part doesn't make a slot
look bad), and by follows per 1,000 reach. Note the part's quality next to it (a vote count, a cliffhanger rating).

## Decide on 2026-12-15
Pick the best 2-hour window per account (and whether it's the same for all three), write it in `youtube/playbook.md`
(section E) and in `CLAUDE.md`, and keep posting there daily. Log anything surprising in `youtube/lessons.md`.

## Log
| Posted (UTC) | Day | Account | Post | Type | 1 h | 3 h | 12 h | 24 h views | Reach 24 h | Avg watch | Comments | Followers before -> +24 h |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 21:08 | Mon | ghost | Part 4 trial A (9 MILLION) | trial | | | | 5,861 (22 h) | 4,087 | 27.3 s | 97 | 2,040 -> 2,370 (both trials + Part 3) |
| 2026-12-07 21:08 | Mon | ghost | Part 4 trial B ($500,000) | trial | | | | 20,140 (22 h) | 13,524 | 30.1 s | 126 | |
| 2026-12-08 19:22 | Tue | ghost | Part 4 main ($500,000 card; identical re-upload of trial B) | main | | 2,406 (2.7 h) | 3,478 (11 h) | | 2,424 (11 h) | 19.7 s (38%) | 48 | 2,370 -> 2,393 (11 h) |
| 2026-12-09 07:23 | Wed | ghost | Part 5 trial A (I SUED MY BULLY) | trial | | | 31,613 (7.5 h) | | 18,760 (7.5 h) | 37.6 s (66%) | 48 | 2,393 -> 2,466 (7.5 h, both trials) |
| 2026-12-09 07:23 | Wed | ghost | Part 5 trial B (COURT CASE) | trial | | | 5,949 (7.5 h) | | 3,660 (7.5 h) | 33.8 s (60%) | 35 | |
| 2026-12-10 07:19 | Thu | ghost | Part 6 trials A / B (I PAID $2M IN TAXES / I WENT FROM $2M TO $0) | trial | | | 6,141 / 216 (14 h) | | 3,954 / 158 (14 h) | 27.4 s / 21.3 s of 46.4 s | 30 / 5 | 2,491 -> 2,566 |
| 2026-12-10 22:01 | Thu | ghost | Part 5 follower cut (late: Part 5 had never reached the profile; Thu 22:30 slot used for it, so Thu counts for the slot test) | main | | | 4,586 (8.3 h) | | 2,855 (8.3 h) | 27.8 s (49%) | 17 | 2,566 -> 2,584 (8 h) |
| 2026-12-11 22:41 | Fri | ghost | Part 6 follower cut (I PAID $2M IN TAXES / NOW I HAVE $12). Fri slot 12:00 was moved to 19:00 UTC (user questioned off-hours), then the trigger reached the session 3.7 h late: posted 22:41 UTC = 17:41 US Eastern | main | | 1,319 views / 706 reach / 23.7 s avg of 46.4 s, 51% (8 h); 45 likes, 36 comments, 8 saves. Part 5 follower cut at 8 h: 4,586 / 2,855 | | | | | 36 | 2,584 -> 2,600 |
| 2026-12-12 07:02 | Sat | ghost | Part 7 trials A / B (I TOLD 5 MILLION PEOPLE I'M BROKE / MY FANS SENT ME $90,000 IN 1 HOUR) | trial | | | 25,066 / 7 (12.5 h) | | 15,858 / 4 (12.5 h) | 28.9 s (69%) / 20.5 s of 42.1 s | 116 / 2 | 2,600 -> 2,644 |
| 2026-12-12 19:3x | Sat | ghost | Part 7 follower cut (I WENT LIVE BROKE / SHE WAS WATCHING); Sat slot 01:00 UTC had passed before the cycle ran, posted 20:30 Spain | main | | | | | | | | 2,644 -> |
| 2026-12-13 07:14 / 07:45 | Sun | ghost | Part 8 trials B / A (I SPENT $90,000 ON A RESTAURANT / I BOUGHT A WHOLE RESTAURANT), posted 31 min apart | trial | | | 4,436 / 7 (3 h / 2.5 h) | | 2,663 / 3 | 21.3 s of 37.8 s (56%) / 19.4 s | 73 / 1 | trial B at 12 h: 12,293 views / 7,865 reach / 24.0 s (63%) / 229 likes / 118 comments; trial A 12 views |
| 2026-12-13 19:31 | Sun | ghost | Part 8 follower cut (BOUGHT IT FOR HER / NEVER READ PAGE 2), 20:31 Spain | main | | 2,687 views / 1,820 reach / 20.2 s of 37.8 s (53%) (3 h); 64 likes, 20 comments, 8 saves | | | | | | 2,690 -> 2,688 (3 h) |
| 2026-12-14 07:21 / 07:53 | Mon | ghost | Part 9 trials B / A (I'M 16 AND I OWE $300,000 / I OPENED A RESTAURANT AT 16), 32 min apart | trial | | | 976 / 1,340 (3 h / 2.5 h) | | | 11.4 s (23%) / 17.2 s (34%) of 50.4 s | 20 / 24 | At 12 h: 2,641 / 1,499 views, 25.2 s (50%) / 23.7 s (47%): the 3 h watch share was far below the final one. At 23 h: 3,809 / 1,542 views, 28.2 s (56%) / 23.7 s (47%), 87 / 24 likes, 10 / 6 saves |
| 2026-12-14 19:31 | Mon | ghost | Part 9 follower cut (SHE DOESN'T KNOW / I OWE $300,000), 20:31 Spain | main | | 1,954 views / 1,466 reach / 19.1 s of 50.4 s (38%) (3 h); 49 likes, 63 comments, 6 saves. At 11 h: 2,744 views / 1,882 reach / 21.6 s (43%), 76 likes, 72 comments, 16 saves | | | | | | 2,701 -> 2,701 (3 h) -> 2,703 (11 h) |
| 2026-12-15 06:47 / 07:35 | Tue | ghost | Part 10 trials B / A (MY CRUSH'S DAD WANTS ONE THING / HER DAD CAN ERASE MY $300,000 DEBT), 48 min apart; 41.5 s (Part 9: 50.4 s), new event in line 0, debt counter drains to $0 in the first 4 s | trial | | | 3,892 / 0 (3.5 h / 2.75 h) | | | 24.6 s (59%) / - of 41.5 s | 73 / 2 | B at 3.5 h: 2,562 reach, 65 likes, 5 saves, 4 shares; 4x Part 9's first trial at 3 h (976) and above its 12 h share (50%). A got no batch at all (like Part 8's 2nd trial, 7 views). At 12.7 h: B 8,144 views / 5,267 reach / 27.8 s (67%), 174 likes, 119 comments, 14 saves; A 2 views. At 23.5 h: B 8,812 views / 5,631 reach / 27.9 s (67%), 190 likes, 160 comments, 15 saves, 9 shares (flattening: +668 in 11 h); A 4 |
| 2026-12-15 19:31 | Tue | ghost | Part 10 follower cut ($300,000 GONE / IF I DUMP HER), 20:31 Spain | main | | 2,811 views / 1,897 reach / 22.0 s of 41.5 s (53%) (3 h); 57 likes, 24 comments, 5 saves, 2 shares; Part 9 at 3 h 1,954 / 38%, Part 8 2,687 / 53% | 4,125 views / 2,670 reach / 22.1 s (53%) (10.8 h); 95 likes, 35 comments, 11 saves, 3 shares | | | | | 2,710 -> 2,712 (10.8 h) |
| 2026-12-16 06:52 / 07:26 | Wed | ghost | Part 11 trials A / B (SNEAKING MY CRUSH PAST HER DAD / $300,000 IF I DUMP MY CRUSH), 34 min apart; 37.6 s, masquerade prom, debt drains to $0 in the first 3 s | trial | 1,451 / 0 (1.1 h / 0.6 h) | | | | | 14.6 s (39%) / - of 37.6 s | 4 / 2 | A at 1.1 h: 1,114 reach, 17 likes; B no batch yet. At 3.2 h: A 1,966 views / 1,514 reach / 17.1 s (45%), 21 likes, 8 comments, 5 saves, 0 shares (Part 10's first trial at 3.5 h: 3,892 / 59%); B still 0 views at 2.6 h (the 2nd same-morning trial got 0 on 3 of the last 4 days); followers 2,712 -> 2,714  At 12.5 h: A 3,672 views / 2,704 reach / 20.3 s (54%), 58 likes, 65 comments, 14 saves, 4 shares (Part 10's B at 12.7 h: 8,144 / 67%); B 0 |
| 2026-12-16 19:27 | Wed | ghost | Part 11 follower cut (HER DAD IS THE CHAPERONE), 20:27 Spain | main | 1,977 views / 1,450 reach / 17.5 s (47%) at 3 h; 36 likes, 21 comments, 6 saves, 23 shares (Part 10 follower cut at 3 h was higher; shares 23 vs 4 on the trial: followers share, strangers comment) | | | | | | | |
| 2026-12-09 15:00 | Wed | ghost | Part 5 main: missed the slot; the user shared trial A to profile ~18:20 UTC, so this day does not count for the slot test (trial A alone trial A alone: 40,590 views / 25,421 reach / 36.9 s at 10.7 h) | main | | | | | | | 58 | 2,393 -> 2,491 (10.7 h) |
| 2026-12-08 18:31 | Tue | misterwhatif | $100 Part 4 (planned slot 15:00; posted at the slot set before the test began) | main | | 1,063 views / 676 reach / 19.5 s avg (3 h) | | | | | 0 | 20 -> |

## Instagram "followers online" (GHOST, first data 2026-12-09; hours as the API returns them, assumed Pacific time)
Day ending 2026-12-08: lowest 631 at hour 23 and 646 at hour 0; highest 1,140 at hour 5 and 1,107 at hour 4, with a
broad plateau ~1,000-1,070 from hours 6-18. If the hours are Pacific: peak 12:00-14:00 UTC, low 07:00-09:00 UTC. Followers
are online most of the day, so the slot test (views) decides, not this curve alone. Re-read daily.
| 2026-12-08 19:22 | Tue | ghost | Part 4 main ($500,000 card) | main | | | | | | | | 2,370 -> |
| 2026-12-08 18:31 | Tue | misterwhatif | $100 Part 4 (planned slot 15:00; posted at the slot set before the test began) | main | | 1,063 views / 676 reach / 19.5 s avg (3 h) | | 1,757 (20 h) | 1,402 | 21.4 s | 3 | 20 -> 20 |
| 2026-12-09 19:31 | Wed | misterwhatif | $100 Part 5 (one-line recap test) | main | | 1,886 views / 1,314 reach / 21.0 s avg of 44 s, 48% (3 h); Part 4 at 3 h: 1,063 / 676 / 38%. Early sign for the one-line recap: 1.8x the views and +10 points of watch share (slot differs, so confounded) | 2,043 (12 h) | | 1,538 (12 h) | 20.9 s | 9 | 20 -> 20 |
| 2026-12-10 12:02 | Thu | misterwhatif | $100 Part 6 (24 h underwater live) | main | | 2,221 views / 1,604 reach / 29.0 s avg of 48.8 s, 59% (3 h); 46 likes, 1 save; Part 5 at 3 h 1,886 / 1,314 / 48%. First part to beat the one before at 3 h since Part 2 | | | | | 6 | 20 -> 21 (3 h) |
| 2026-12-11 22:32 | Fri | misterwhatif | $100 Part 7 (street sale, HOURS LEFT clock) | main | | 240 views / 186 reach / 16.5 s avg of 47.8 s, 35% (3 h); 5 likes, 3 comments; Part 6 at 3 h 2,221 / 1,604 / 59%. Stalled in the first batch: the series' worst start (slot and content confounded) | | | | | 3 | 23 -> 23 (3 h) |
| 2026-12-12 17:02 | Sat | misterwhatif | $100 Part 8 (van opens in frame 1, ring turns green) | main | | 556 views / 404 reach / 14.2 s avg of 41.2 s, 35% (3 h); 8 likes, 0 viewer comments, 1 save; 2.3x Part 7 at 3 h (240) but the same 35% watch | | | | | 0 | 23 -> 24 (3 h) |
| 2026-12-13 08:15 | Sun | misterwhatif | $100 Part 9 (one setting, 0:60 countdown, Max goes live) - OFF-SLOT (the 01:00 UTC slot had passed when the daily cycle started at 07:44) | main | | 1,692 views / 1,291 reach / 15.5 s avg of 37.1 s, 42% (3 h); 20 likes, 1 viewer comment, 1 save; 1 h 1,357, 2 h 1,566 (front-loaded); 3x Part 8 at 3 h (556) | | | | | 1 | 24 -> 25 (3 h) |
| 2026-12-14 15:00 | Mon | misterwhatif | $100 Part 10 (one question in line 1, a WHO DO 40,000 BELIEVE? meter answers it; Ava's dad twist) | main | | 395 views / 305 reach / 15.8 s avg of 40.3 s, 39% (3 h); 7 likes, 1 viewer comment, 3 saves, 0 shares; 1 h 128, 2 h 264 (stuck in the first batch, like Part 7); 0.23x Part 9 at 3 h (1,692) | | | | | 1 | 24 -> 24 (3 h) |
| 2026-12-15 12:01 | Tue | misterwhatif | $100 Part 11 (first post at the chosen 12:00-14:00 slot; live count ticking from frame 1, tips climb $4,314 -> $5,814, dad raises the bet) | main | 299 / 111 reach | 928 views / 667 reach / 19.9 s avg of 40.9 s, 49% (3 h); 9 likes, 0 viewer comments, 3 saves; 2 h 717; 2.3x Part 10 at 3 h (395) | 1,409 views / 1,083 reach / 20.3 s, 50% (12 h); 15 likes, 3 saves, 1 share | | | | 0 | 24 -> 25 (12 h) |

## Result for misterwhatif12 (session 3, 2026-12-15)
Lifetime views read 2026-12-15 07:50 UTC: Tue 12-08 18:31 Part 4 2,166 / Wed 19:31 Part 5 2,483 / Thu 12:02 Part 6 2,920
(59% watch, the best part too) / Fri 22:32 Part 7 855 / Sat 17:02 Part 8 1,777 / Sun 08:15 Part 9 1,997 (off-slot) / Mon
15:02 Part 10 1,590 (17 h; 395 at 3 h, so mid-afternoon starts slow and grows overnight). Decision: 12:00-14:00 UTC,
fallback 18:00-20:00 UTC, never 22:00-09:00 UTC (written into `youtube/playbook.md` F.0). Only the late-night slot is
clearly worse; the rest sit within noise of one part each. Re-check at 100 followers with `online_followers`.
