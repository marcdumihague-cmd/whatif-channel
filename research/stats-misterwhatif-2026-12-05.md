# misterwhatif12 vs GHOST: why $100 Part 2 didn't break out (2026-12-05, session 3)

Numbers from the Meta API, 2026-12-05 ~10:30 UTC. GHOST from `research/ghost1-why-it-worked-2026-12-05.md`.

| | $100 Part 2 (16 h) | GHOST Part 1 (13.5 h) |
|---|---|---|
| Views / reach | 2,914 / 2,001 | 60,050 / 39,540 |
| Avg watch | 39.1 s of 86 s (45%) | 33.8 s of 50 s (68%) |
| Likes / comments | 94 / 13 | - / 191 |
| Likes on the top comment | **0** | **1,174** |
| New followers | **~0** (8 total, same as yesterday) | 859 |

## Causes (most to least certain)
1. **The vote couldn't run on likes.** Our options were ONE comment ("• A = ... • B = ..."), so nobody could like A
   or B. GHOST's engine was likes on comments (1,174 on the top one): each liker comes back to the post. Our 4 votes
   were typed ("A", "B"), none got a like. Fix: two SEPARATE comments, "A = ..." and "B = ...", posted right after the
   Reel (by Claude through the API), so liking one IS the vote.
2. **No obvious answer.** "Take the bet, Ava cuts his button" vs "go live and expose Max" are both fine; GHOST's
   dilemma had one tempting 3-word answer ("show ur face") that 70% typed. Part 3's ending fixes it: B (team up with
   the crush) is the one people want.
3. **A Part 2 is a mid-story drop-in.** New viewers met a recap first; GHOST was a Part 1 (a clean start). 45% of
   86 s watched vs 68% of 50 s: our part is 36 s longer. Part 3 is 70 s.
4. **Line 1.** Ours was the stake from "you" ("757 dollars. Every dollar I have. On one spin."); GHOST's was an
   insult from the crush at 0.0 s. Part 3's line 1 is now a threat from Max ("My car against everything you have,
   burger boy. One spin.").
5. **Follow conversion is zero** even with views: the series is the follow reason, but nothing tells a cold viewer
   there are 3 parts already. Pin Parts 1-3 on the profile (bio done 2026-12-04) and keep "Follow for Part N".

Can't tell from one post: luck, and GHOST's "first post on a new account" boost.
