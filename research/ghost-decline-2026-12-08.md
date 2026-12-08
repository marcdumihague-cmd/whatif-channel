# Why every GHOST part has done worse than the last (2026-12-08, session 2)

User, 2026-12-08: "every video since the first one has been doing worse and worse... I do not want you to sacrifice
quality. Never sacrifice quality." This is the honest read of the numbers (Meta API, 2026-12-08 22:07 UTC).

## The numbers
| Part | Best post (views) | All posts of the part (views) | Avg watch of the best post | Watched |
|---|---|---|---|---|
| 1 (50 s) | 123,870 | 123,870 | 34.2 s | 68% |
| 2 (61 s) | 56,071 (followers) | 83,681 | 40.6 s | 66% |
| 3 (65 s) | 24,023 (trial A) | 48,880 | 39.7 s | 61% |
| 4 (52 s) | 20,290 (trial B) | 28,822 | 30.1 s | 58% |
| 4 followers post (3 h old) | 2,406 | | 17.0 s | **33%** |

Every part loses about half the views of the one before, and the share of the video people watch falls each time
(68% -> 66% -> 61% -> 58% -> 33% on Part 4's follower post). Watch time falling is the clearest sign that the videos
themselves got worse, not just that a series loses viewers (some loss per part is normal; this is too steep).

## What we did that cost quality (our own mistakes)
1. **The premise disappeared.** The title is "My Crush Doesn't Know I'm Her Favorite YouTuber". Part 1 worked on that
   secret (dramatic irony). Since Part 2 the crush knows. Parts 3-4 became a generic rich-kid drama (move house, a
   neighbour films you, a brand deal, a lawyer dad). The thing that made people watch is gone.
2. **Rushed production.** Parts 3 and 4 were written, voiced and rendered in one evening each, to post the next day.
   Stills were checked at ~20 frames per video, and only the obvious problems were fixed. Nobody checked every second,
   nobody listened, and the script got one pass.
3. **Weaker first seconds.** Part 1 opened on an insult to "you" with the secret on screen. Part 4 opens on "So this is
   where GHOST films?", which is a question with no stake. The hook card promised $500,000, but the money only came at 27 s.
4. **Filler beats.** The horror-movie scene, Mom's kitchen line and "Next door, Jace is laughing" don't move the story;
   each one is a few seconds where people swipe.
5. **The follower post is a copy of a trial (likely factor, not proven).** From Part 3 on, the follower post was the
   exact same file as a trial that was already public (Part 3 final = trial A, Part 4 final = trial B). Both finals did
   worse than their own trial. Part 2's follower post was a new cut and did best. Instagram may treat a re-upload of a
   live video as unoriginal. Fix to test: graduate the winning trial in the app ("Share to profile", the user does it)
   instead of uploading it again.

## What changes now (rules written into CLAUDE.md, the playbook and the lessons log)
- **Never sacrifice quality, not for the daily rhythm or anything else.** If a part isn't the best it can be, it waits.
  A late great part beats an on-time weak one.
- A quality gate before ANY post (playbook section E): a frame every second checked, the script scored against Part 1,
  premise on screen, no filler line, and so on.
- The story goes back to its premise: the secret identity and dramatic irony (see `youtube/ghost-series.md`).
