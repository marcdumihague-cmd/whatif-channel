# Stats: "What If Every Laugh From Your Crush Paid $1,000?" (user screenshots, ~2 h after posting, 2026-12-03)

Our own channel's numbers (screenshots stay out of the repo; only our reading is kept).

| | Instagram | TikTok | YouTube Shorts |
|---|---|---|---|
| Views | 1,401 (1,180 viewers), far above "your typical reel" | 151 | 545 (took off ~1 h in) |
| Avg watch | 21 s of 54 s (~39%) | 11.7 s (22%) | retention not processed yet (up to 2 days) |
| Early loss | skip rate 31.6% (marked "Lower" = better than our usual) | "most viewers stopped watching at 0:01"; curve falls to ~35% within ~3 s | - |
| Full watch | - | 5.26% | - |
| Engagement | 14 likes, 0 comments, 0 shares, 1 save, 1 repost (save/repost "Higher", likes "Lower") | 3 likes, 0 comments, 0 shares | - |
| Source | Reels tab 94% | For You 94% | - |

## Reading

1. **The first second loses TikTok.** TikTok shows it to For You viewers (94%), and most leave at 0:01, before the
   premise is visible. The first frame is two boys standing (Ava at the edge, counter at $0). Confirms the
   frame-1 rule in `platform-gap-2026-12-03.md`.
2. **The middle works.** On Instagram the curve falls to ~55% in the first ~6 s, then stays almost flat at ~40-45%
   for ~40 seconds: people who get past the hook watch the whole story.
3. **The end card throws viewers away.** Instagram's curve drops off a cliff at ~0:50, exactly when the story ends and
   the 3-4 s question card starts. Viewers leave before the question; it also kills any loop.
4. **No comments anywhere** (0 / 0). The question "Would you fall on purpose for $1,000?" is on a dead end card
   after the story, so few people see it, and it isn't an easy one-word answer.
5. **Cover**: Instagram's cover is the opening frame (two boys, $0). A cover with Ava laughing + "+$1,000" would show
   the premise in the grid and in Explore.

## Changes for every Short from now on

- Frame 1 = the payoff image already happening (crush + money + big text + motion). Test it in a 1-second still.
- No separate end card: the last line (the question) plays over the final story image, 1-1.5 s, then the video ends
  on a frame that loops into frame 1.
- The comment question is a two-option, one-word answer, on screen during the twist ("Ava or the $47,000?").
- Pick a cover frame with the crush + the money for each platform.

## "$100 Every Time Someone Lies to You" on YouTube (user screenshot, 3 days, original 0:56 version)

1.2K views; average view duration 0:27 (49%). Curve mapped onto the script:
- 0-3 s: at or above 100% (people rewatch the opening): **the hook works** (mom's lie, $100 in your pocket).
- **3-8 s: the steepest drop (~100% -> ~62%) = the rule line** "Every lie anyone tells you pays 100 dollars. Cash.
  Instantly." Explaining the rule right after the hook costs more viewers than anything else.
- 20-30 s: a second slide (~55% -> ~35%) over the Dad line and the **narrated fact** ("A 2010 study of 1,000
  Americans..."), a talking line with no action.
- 31-48 s: nearly flat (~33%): **the Ava twist holds everyone who reached it.**
- 49 s on: drops to ~12% on the **end-card question**.

Same three lessons as the laugh Short: the first seconds after the hook must keep showing action (no rule line),
facts go on screen as tags while something happens (not narrated over a still), and no separate end card.

## YouTube at 47 h (user screenshot, 2026-12-05): the missing retention graph
1.2K views; avg view duration 0:26 (49.4%). Views: ~1.1K within the first ~5 h, then flat for ~40 h, a small bump
(+~80) at ~45 h. Curve mapped to `video/public/laugh/timeline.json`:
- 0-3 s: ~105% (rewatches): the hook holds.
- 3-10 s: ~105% -> ~63%: the end of the narrator's opening line (to 4.6 s) and the rule line "Every time Ava laughs,
  1,000 dollars hits your account" (6.3-9.5 s). Same drop, same size, as the lies Short (confirmed again).
- 10-47 s: slow slide ~63% -> ~38%: the story holds.
- ~48 s: cliff ~37% -> ~12% the moment the narrator's question starts ("Would you fall on purpose...? Tell me in the
  comments.", 48.3 s). The cliff isn't only a visual end card: a spoken outro question after the twist also sends
  people away.
