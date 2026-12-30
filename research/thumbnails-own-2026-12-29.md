# Thumbnail and title research for the long "I own his company" video (2026-12-29, misterwhatif)

Read first: `research/thumbnails-2026-12-27.md` (what 23 animated-story winners do). This page adds only what is new.
How: YouTube search pages (7 searches, about 90 different videos) for views and age; 20 thumbnails looked at one by one (`vidiq_get_images`, 0 credits).

## What is winning right now in "secretly rich" stories
| Views | Age | Title | Thumbnail |
|---|---|---|---|
| 873,393 | 3 weeks | What If Your Parents Pretended to Be Poor but Were Secretly Billionaires? (small channel, 10:39) | Boy eats noodles, 4 kids point and laugh, a tag over his head: NET WORTH: $4B |
| 481,047 | 3 weeks | Your Family Thinks You're the Failure, They Don't Know You're Secretly a Billionaire (10:15) | not looked at |
| 363,821 | 3 weeks | I PRETENDED to Be POOR at a RICH KIDS' SCHOOL (Roblox) | not looked at |
| 134,313 | 11 days | What If You Were Secretly a Billionaire but Your Card Got Declined in Front of Your Rich Crush (9:59) | not looked at |
| 4,808,926 | 2 days | I Got a Hot Bodyguard by Mistake (MSA) | huge shocked face, 2 guards bowing, THEY THINK I'M HER?! |
| 9,691,580 | 1 month | My Mom Thinks I'm a Curse (MSA) | huge crying face, parents behind, MY MOM THINKS I'M A CURSE?! |
| 16,252,169 | 2 months | I'm A secret Star (MSA) | he shouts, she hides behind a book, IS THAT YOU?! |

Views depend on the channel as much as on the picture (MSA has a huge audience), so this shows what winners look like, not what made them win.

## New findings
1. **The irony tag** (a number over the head that only the viewer sees, while everybody else laughs) is the clearest way to show "they don't know": it did 873K for a channel that isn't MSA.
2. **MSA's three newest hits all use the same recipe**: one face filling half the frame at the peak of an emotion, the other side of the story behind it, 3 to 5 tilted words with one red word and "?!".
   In 2021-2023 they mostly used no words at all.
3. "Secretly" + "billionaire" or "rich" + "doesn't know" is the wording of the current winners. "Card got declined" is a hit premise on its own (134K in 11 days): our last scene has exactly that.
4. The newest winners are as detailed as our HQ style; flat characters look cheap next to them. All 3 of ours use HQ.

## Our 3 (`video/src/owl/thumb.tsx`), checked at 320x180 between 9 winners
- **A, "TOO BROKE!" + $2,400,000,000** (recommended): her dad laughs and points, she is worried, you smirk under the number. The whole story in one look, both the crush and the money in it, and it needs no title.
- **B, "PLEASE, SIR!"**: he cries and begs an office chair; you sit in it with a finger on your lips. The strongest moment, but it takes a second longer to read that the chair is between you.
- **C, "HE'S MY BOSS?!"**: the MSA recipe: his shocked face, you in the big chair. The loudest, but it gives away that he finds out, while the title says he doesn't know.

If the click rate is under 2% after 1,000 impressions, change A to C (YouTube's Test & compare can run all 3 at once, on a computer).
