# Hand-over to session 3: misterwhatif

**Written 2026-12-04/05, partly history (checked 2026-12-30).** The $100 series is finished, session 3 makes series only, its trials run on Ghost until 200 followers, and no TikTok hand-overs. The current jobs are in
`CLAUDE.md` ("Several sessions at once") and every video passes `youtube/quality-check.md`.

Written by session 1 on 2026-12-04. Session 3: read this first. Everything is in this repo. Rendered videos
(`video/out/*.mp4`) and voice recordings are not in git: re-render from the code if you need a file.

## 1. Your lane
- You own **misterwhatif**: YouTube, TikTok and Instagram **misterwhatif12**. The user posts YouTube and TikTok. Since
  2026-12-04 `whatif-main` holds misterwhatif12's own Meta token (network secret for graph.facebook.com): you read its
  insights and may post Reels there (frequency rule in `youtube/instagram.md`; log in `youtube/misterwhatif-posts.md`).
- Session 1 owns lockedin.animatedstories, session 2 the new third account + GHOST. Don't touch their files
  (`episodes/mall*`, `youtube/locked-series.md`, `episodes/ghost*`, `youtube/ghost-series.md`, `video/src/gh*`).
- Working side by side: `CLAUDE.md`, "Several sessions at once". Save everything you learn in the repo the same day,
  tag lessons "(misterwhatif)", pull before every commit, never force-push.

## 2. Read first
`CLAUDE.md`, `youtube/playbook.md`, `youtube/lessons.md` (all), `youtube/episodes.md`, `youtube/crush-series.md`,
`youtube/voice.md`, `youtube/viral-notes.md`, `youtube/motion.md`, `research/README.md`, and the `whatif-episode`
skill (step 10 = Shorts).

## 3. Where things stand (2026-12-04)
| What | Status | Next |
|---|---|---|
| $100 series Part 1 (`episodes/hundred1`) | posted | - |
| $100 series Part 2 (`episodes/hundred2`, comp `Hundred2`) | posted on IG misterwhatif12 2026-12-04 | ask the user for the vote result (A: take the bet / B: go live, expose Max) and the top commenter's username; then Part 3 |
| Standalone Reels for 2026-12-05: `choice`, `balance`, `cringe` (comps `ChoiceShort`, `BalanceShort`, `CringeShort`) | MOVED to lockedin (user, 2026-12-05): session 1 posts them there; misterwhatif = series only, never post these to misterwhatif12 | - |
| Laugh Short (`episodes/laugh`) | posted earlier | the user still owes its YouTube retention graph: ask for it |
| Stats reviews | due | ~24 h and ~72 h after each post: playbook section F (user screenshots or vidIQ) |

## 4. $100 Part 3 (when the vote is in)
Format from `video/src/h2/Short.tsx` and `youtube/crush-series.md`: "You guys voted for ___" with the real top
commenter's name early, a ~4-line catch-up over action, the build-up, a twist that flips what the viewer believed,
two tempting risky options + "Vote in the comments", "+ Follow for Part 4". 50-75 s. Log the winner in the vote log.

## 5. Commands and traps
Same pipeline and traps as `youtube/handoff-session2.md` sections 4-5 (setup, voice-chain, mix, hf-check, contact
sheet, render with a small `--public-dir`): read them there. Before every post: the packaging with research in the
episode's `packaging.md` (CLAUDE.md, "Before every post").
