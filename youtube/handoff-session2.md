# Hand-over to session 2: the user's new Instagram account + the GHOST series

**Written 2026-12-04, partly history (checked 2026-12-30).** Today: GHOST is finished; the kidney series runs now (`youtube/ghost-series.md`), session 2 runs the trials of all 3 channels, and the account is @ghost.animatedstories. The current jobs are in `CLAUDE.md` ("Several sessions at once") and every video passes
`youtube/quality-check.md`. The commands and traps below still work.

Written by session 1 on 2026-12-04. Session 2: read this first, then follow it. Everything you need is in this repo;
nothing from session 1's machine carries over (rendered videos and voice recordings are not in git).

## 1. Who you are
- You are **session 2**. You own the user's **new third Instagram account** (handle: ask the user) and the **GHOST
  series** ("My Crush Doesn't Know I'm Her Favorite YouTuber (Part N)").
- You run in the cloud environment **`whatif-ghost`** (its own token; it cannot reach session 1's accounts).
- Session 1 owns misterwhatif (the user posts) and lockedin.animatedstories (session 1 posts). Don't touch those.
- Rules for working side by side: `CLAUDE.md`, section "Several sessions at once". Most important: work only in your
  files (`episodes/ghost*/`, `video/src/gh*/`, `youtube/ghost-series.md`, `youtube/ghost-posts.md`); before every
  commit `git pull --rebase origin main`; on a conflict in lessons/episodes/README keep both sides; never force-push.

## 2. Read before doing anything (in this order)
1. `CLAUDE.md` (all channel rules)
2. `youtube/playbook.md` (the checklist every video must pass, incl. the stacked mini-peaks arc and the learning loop)
3. `youtube/lessons.md` (every lesson so far; newest at the bottom)
4. `youtube/ghost-series.md` (series bible: cast, looks, voices, rules, beat map, vote log)
5. `research/series-ghost-2026-12-04.md` (why this series; what's winning)
6. `.claude/skills/whatif-episode/SKILL.md` step 10 (how a Short is made) and `kit-reference.md`
7. Models to copy from: `video/src/gh/Short.tsx` (this series), `video/src/h2/Short.tsx` ($100 Part 2: catch-up +
   vote cards, the format for Part 2+), `video/src/v2/shortkit.tsx` (HookCard, PhoneCard, Bubble, Label, Vote, Follow).

## 3. Where Part 1 stands
| Step | Status | File |
|---|---|---|
| Research + pick | done | `research/series-ghost-2026-12-04.md` |
| Script (16 lines, ~53 s, beat map checked) | done | `episodes/ghost1/script.json` |
| Fact check | done | `research/fact-checks.md` (ghost1) |
| Animation | written, type-checks; **not yet checked on stills** | `video/src/gh/Short.tsx`, comp `Ghost1` in `video/src/Root.tsx` |
| Sound cues | done | `tts/mix.py`, `ghost1` branch |
| Packaging (title, captions, hashtags; IG caption linted READY) | done | `episodes/ghost1/packaging.md` |
| **Voice** | **not done** (session 1 stopped it at the hand-over) | - |
| Mix, stills check, render, deliver | not done | - |

## 4. Finish Part 1 (commands, from the repo root)
1. `./scripts/setup.sh` (installs the voice + video tools; ~30-60 min the first time). Check `df -h /`: keep > 2 GB free.
2. Voice in the background (~10 min for 16 lines when nothing else runs):
   `nohup scripts/voice-chain.sh ghost1 > /tmp/voice-ghost1.log 2>&1 &` ; wait for `VOICE-DONE`;
   `tr '\r' '\n' < /tmp/voice-ghost1.log | grep WARNING` -> tell the user which lines to listen to.
   Commit the updated `episodes/ghost1/script.json`, `video/public/ghost1/timeline.json` and `lips.json`.
3. `.venv-qwen/bin/python tts/mix.py ghost1` then `.venv-qwen/bin/python scripts/hf-check.py ghost1` (must say ok).
4. **Test the new GHOST mask look first** (it's new: the `face` prop on `Person`, the `Mask` component in
   `gh/Short.tsx`): one still at ~14 s (you masked on camera) and ~33 s (Jace in the mask).
5. Contact sheet, then read every tile (where / who / what):
   `cd video && REMOTION_CHROME=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell node sheet.mjs Ghost1 2.5 /tmp/sh 0.4`
   `rm -rf /tmp/remotion-webpack-bundle-*` ; `cd .. && .venv-qwen/bin/python scripts/grid.py /tmp/sh /tmp/g 10`
6. Render with a small public dir (saves ~380 MB of disk):
   `mkdir -p /tmp/pub && cp -r video/public/v2 video/public/ghost1 /tmp/pub/`
   `cd video && npx remotion render src/index.ts Ghost1 out/ghost1.mp4 --public-dir=/tmp/pub --browser-executable=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell --concurrency 4 --log=error`
   then `rm -rf /tmp/remotion-webpack-bundle-*`. Pull 3-4 frames with ffmpeg and look at them.
7. Send the video + `episodes/ghost1/packaging.md` to the user; update `youtube/episodes.md` and the series doc; commit, push.

## 5. Traps already hit (don't repeat them)
- **Vertical camera clamp**: in a 9:16 wide shot (z ~1.5) the camera centre can't go past x ~1010 (z 2.4: ~1350,
  z 3: ~1460). Keep wide two-shots between x ~650 and ~1300.
- **`Tag` is world-space SVG**: outside `VFrame` it renders nothing. Use `Label` (shortkit) for screen labels.
- **No camera shake** (user rule). **No emoji in on-screen text** (the render browser has no emoji font).
- Big words never over a face (put them at top ~420). The Follow pill sits under the vote/question box, never on captions.
- Don't run a render and the voice chain at the same time (4 cores; both crawl). Render one video at a time.
- Numbers the ear must catch get a spelled-out `say`; don't end a line on a weak short word.
- Every Whisper WARNING goes to the user; "3%" vs "3 percent" warnings are only spelling.

## 6. Posting to the new account (when the user allows it)
- Permission (CLAUDE.md): you may post Reels to the new account yourself, but only once the previous Reel's views have
  been flat for a few hours and won't grow much; otherwise ask the user first. Report what you posted and the numbers.
- Token: ask the user with the secure credential form (host `graph.facebook.com`, Authorization header), saved on
  `whatif-ghost`. Never in chat or the repo. The user also needs to give you the account's Instagram user id (or find
  it: `curl -s "https://graph.facebook.com/v23.0/me/accounts?fields=instagram_business_account{id,username}"`).
- **Possible blocker**: earlier on 2026-12-04 the Meta app answered every call with "API access blocked" (code 200, subcode
  5258005); it cleared by itself a few hours later. If you see it, wait a few hours, and if it stays, tell the user to check the app dashboard on developers.facebook.com; don't retry in a loop.
- Post: `IG_ID=<id> LOG=youtube/ghost-posts.md scripts/ig-post.sh video/out/ghost1.mp4 ghost1 "<caption from packaging.md>"`
  (create `youtube/ghost-posts.md` with a header row first). Trial Reels need 200 followers; normal Reels until then.
- Instagram notes: `youtube/instagram.md` (API details, insights metrics, how the media branch upload works).

## 7. After every part: learn
At ~24 h and ~72 h read the insights (views, skip rate, avg watch, retention, comments, follows), map each drop to the
line on screen, write the lesson in `youtube/lessons.md` and change `youtube/playbook.md`. Log the vote winner (and the
top commenter's real username, shown on screen in the next part) in `youtube/ghost-series.md`.

## 8. Part 2 onward
"You guys voted for ___" early (with the real top commenter's name), a ~4-line catch-up over action for new viewers
(GHOST secret, Zoe, Jace's claim and threat), the build-up, a twist that flips what the viewer believed, two tempting
risky options + "Vote in the comments", follow pill "+ Follow for Part 3". 50-65 s. After 4-6 parts: "The Full Story
(All Parts)".
