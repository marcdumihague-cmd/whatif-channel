# Night plan, misterwhatif (user, 2026-12-29 21:52 UTC, said in the Ghost chat)

Ready by the morning of 2026-12-30. Post nothing. No vidIQ credits. Quality before number.

1. [x] LONG YOUTUBE VIDEO: the "own" series ("My Crush's Dad Doesn't Know I Own His Company"), Parts 1-7 + a NEW ending, 16:9.
   - [x] Sources fetched from `claude/blissful-brown-ohcnay` (episodes/own*, video/src/ow,o2..o7,owl, v2 LongCtx).
   - [x] New scenes written: `episodes/own8/script.json` (bridges, the fake date, who paid the bail, the vote, the dinner).
   - [x] Voice: `nohup scripts/voice-chain.sh own8 > /tmp/voice-own8.log &` (wait for VOICE-DONE).
   - [x] Old recordings from Ghost (`media` branch, `own-voice/<n>/voice.wav, stem.wav`) -> `video/public/<n>/voice.wav`.
   - [x] New scenes drawn (stills still to check): `video/src/o8/Short.tsx` (part 8 of the long cut).
   - [x] `episodes/ownfull/build.py` (new edit list) -> voice.py -> mix.py -> hf-check.
   - [x] (whole final file viewed, 01:20 UTC) render (`scripts/render.sh ownfull OwnFull`), view the whole file, eyes check.
2. [x] THUMBNAIL: read `research/thumbnails-2026-12-27.md`, look at current winners, 3 different ones, check at 320x180, recommend one.
3. [x] Title, description, chapters, tags: `episodes/ownfull/packaging.md`. File to the user; one message to Ghost.
4. [ ] (mop1 done, on `media` 01:25 UTC; second one next) TRIALS: one or two new series Part 1s (different story and look) -> `scripts/to-ghost.sh`, message Ghost.
5. Meanwhile: fire1 reply rounds 22:07, 23:05 UTC and 12-30 11:00 UTC (some only); 24 h verdict 12-30 18:08 UTC.
When all is done: delete the hourly task (trig_011iWCrUb2sbeVWjWku1GhpS).

## The new ending (why it closes the story)
Everything planted in Parts 1-7 gets one answer: Vera, the assistant who handed you the layoff list. Ella asks where a man losing
his house got the $50,000 for the fake heir; the books show the fake heir, the TV show and the bail were all paid from inside.
Vera calls a vote to remove "the child"; Ella's dad walks through the same door as in Part 1 and testifies, with the same words
("I have a daughter"). Your list has one name on it. Second open loop: grandpa's sealed envelope (0:20 -> last minute).
Last joke: your card is declined, so his first insult comes true ("you can't even afford my dinner").
