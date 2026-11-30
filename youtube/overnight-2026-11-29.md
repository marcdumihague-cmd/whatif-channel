# Overnight batch, started 2026-11-29: three episodes + a Shorts teaser for each

The user asked: "create three videos overnight and the short. If the session runs out do it during the next
one." **A new session: read this file first, then continue from the first unchecked box.** Follow the
`whatif-episode` skill for every step. Update this file (tick boxes, add notes) and commit it after every step,
so the next session always knows where things stand.

Voice queue: the voice chains run one at a time in order million -> fixit -> memory (`scripts/voice-chain.sh <name>`).
Shared helpers for these episodes: `video/src/v2/episode.tsx`.

Order of work (so the CPU is never idle and never doubled up): voice runs alone in the background while the
next script or scenes are written; stills/renders run only when no voice is generating.

## Episodes

Names and premises are filled in once picked (step 1).

| # | Name | Premise | Status |
|---|---|---|---|
| 10 | `million` | $1,000,000 every morning, gone at midnight, and it turns to smoke if spent on yourself | rendered + sent; teaser waits for its voice |
| 11 | `fixit` | You can fix anything you touch; every fix costs sleep | script + scenes written, waiting for voice |
| 12 | `memory` | You remember everything you ever saw | script written, waiting for voice |

## Checklist per episode (copy of the skill's steps)

Episode 10
- [x] idea picked + saturation saved in research/ (`research/idea-checks-2026-11-29.md`)
- [x] script.json written, fact-checked (research/fact-checks.md)
- [x] voice chain done (WARNING lines noted below)
- [x] sets + scenes + thumbnail written, tsc clean
- [x] mix + hf-check ok (-77.6 dB)
- [x] stills checked on the real timeline (2 rounds; fixes committed)
- [x] rendered, final frames checked (`video/out/million.mp4`, 5:03; sent)
- [x] packaging.md (title scored, description, chapters, tags)
- [x] teaser rendered + Shorts/TikTok/Instagram captions in packaging.md
- [x] episodes.md + lessons.md updated, committed, pushed, files sent

Episode 11
- [x] idea picked + saturation saved in research/
- [x] script.json written, fact-checked
- [x] voice chain done (flag: "The oven's from 1979?")
- [x] sets + scenes + thumbnail written, tsc clean
- [x] mix + hf-check ok (-78.4 dB)
- [x] stills checked (2 rounds; fixes committed)
- [x] rendered, final frames checked (video/out/fixit.mp4, 4:29)
- [x] packaging.md
- [x] teaser + captions
- [x] episodes.md + lessons.md updated, committed, pushed, files sent

Episode 12
- [x] idea picked + saturation saved in research/
- [x] script.json written, fact-checked
- [x] voice chain done
- [x] sets + scenes + thumbnail written, tsc clean
- [x] mix + hf-check ok
- [x] stills checked (3 rounds)
- [x] rendered, final frames checked
- [x] packaging.md
- [x] teaser + captions
- [x] episodes.md + lessons.md updated, committed, pushed, files sent

## After the three episodes: 2 standalone Shorts (user, 2026-11-29)

"When you are done, I want you to learn from everything and make another 2 shorts before 5 pm tomorrow, no
long form video." Deadline: 2026-11-30, 5 pm (the user's time). These are NOT teasers of a long video: each is
a complete vertical (1080x1920) "what if" story of 45-60 s with its own hook, payoff and question, built from
the lessons of every episode so far (2-second hook, one twist, money/crush, no recap).

- [x] lessons reviewed (youtube/lessons.md, retention-hook research, teaser patterns) and 2 premises picked
- [x] short 1: script, voice, vertical scenes, render, captions per platform
- [x] short 2: script, voice, vertical scenes, render, captions per platform

## Titles (scored with title.py)

- 10: What If You Got $1,000,000 Every Day? (100) · thumbnail NOT FOR YOU
- 11: What If You Could Fix Anything You Touch? ($4M) (100) · thumbnail 3 SECONDS
- 12: What If You Never Forgot Anything? ($1M) (100) · thumbnail BANNED

Teasers: `video/src/{mi,fx,me}/Teaser.tsx` on the shared `video/src/v2/teaser.tsx`; their call-to-action lines are in
`episodes/<name>-teaser/script.json` and must be voiced (`.venv-qwen/bin/python tts/voice.py episodes/<name>-teaser/script.json`).

## Notes for the user and the next session

- Disk: ~2.8 GB free at the start. Delete `video/out/<name>-chunks` after each final file is checked.
  The older episodes' mp4s in `video/out/` (1.2 GB) were already delivered and can be re-rendered; delete
  them only if a render runs out of space, and say so.
- Flagged voice lines (the user should listen): episode 10: "Real cash. 10,000 hundred-dollar bills..." (0:03) and "Who's K?" (0:47).
