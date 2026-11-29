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
| 10 | `million` | $1,000,000 every morning, gone at midnight, and it turns to smoke if spent on yourself | voice running |
| 11 | `fixit` | You can fix anything you touch; every fix costs sleep | script + scenes written, waiting for voice |
| 12 | `memory` | You remember everything you ever saw | script written, waiting for voice |

## Checklist per episode (copy of the skill's steps)

Episode 10
- [x] idea picked + saturation saved in research/ (`research/idea-checks-2026-11-29.md`)
- [x] script.json written, fact-checked (research/fact-checks.md)
- [ ] voice chain done (WARNING lines noted below)
- [x] sets + scenes written, tsc clean (thumbnail still to do)
- [ ] mix + hf-check ok
- [ ] stills checked on the real timeline (3 rounds)
- [ ] rendered, final frames checked
- [ ] packaging.md (title scored, description, chapters, tags)
- [ ] teaser rendered + Shorts/TikTok/Instagram captions in packaging.md
- [ ] episodes.md + lessons.md updated, committed, pushed, files sent

Episode 11
- [x] idea picked + saturation saved in research/
- [x] script.json written, fact-checked
- [ ] voice chain done
- [x] sets + scenes written, tsc clean (thumbnail still to do)
- [ ] mix + hf-check ok
- [ ] stills checked (3 rounds)
- [ ] rendered, final frames checked
- [ ] packaging.md
- [ ] teaser + captions
- [ ] episodes.md + lessons.md updated, committed, pushed, files sent

Episode 12
- [x] idea picked + saturation saved in research/
- [x] script.json written, fact-checked
- [ ] voice chain done
- [ ] sets + scenes + thumbnail written, tsc clean
- [ ] mix + hf-check ok
- [ ] stills checked (3 rounds)
- [ ] rendered, final frames checked
- [ ] packaging.md
- [ ] teaser + captions
- [ ] episodes.md + lessons.md updated, committed, pushed, files sent

## Notes for the user and the next session

- Disk: ~2.8 GB free at the start. Delete `video/out/<name>-chunks` after each final file is checked.
  The older episodes' mp4s in `video/out/` (1.2 GB) were already delivered and can be re-rendered; delete
  them only if a render runs out of space, and say so.
- Flagged voice lines (the user should listen): none yet.
