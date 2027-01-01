# Everything that has to stay up to date

**User rule (2026-12-30):** "I've told you a lot of things that I want you to constantly improve and change... just make sure they're written down, so that every time there's something that needs to be improved, you know which
things to change, so that nothing is stuck on old information. I don't want something to be learned and then still have video creation stuck on some old information."

**When to go through this list (every chat):** after every studied video, every result at 24 h, every message from the user with a wish or a rule, every mistake, and at the start of every working day.

**Only useful changes (user, 2026-12-30):** as much useful new information as possible, but never a line just to have added something. A new line has to be new, true and make the next videos better; otherwise change nothing.
(A rule or wish from the user, a status and a posts log are always written down.)

## A. What happened? -> look at these, and change them if there is something useful
| What happened | Look here first | Also |
|---|---|---|
| **The user says a rule or a wish** | `CLAUDE.md` (short, with the date), `quality-check.md` (as a question, marked U), `lessons.md` | the guide it belongs to in B; replace the old rule everywhere (C); if it's for everybody, a message to the other chats |
| **We studied a video the user sent** | a study in `research/` + its line in `research/README.md`, **the guide for that kind of scene + a line in `learned.md`**, `reverse-engineering.md` (better questions), `quality-check.md` (as H) | `hq-animation.md` (picture), `viral-notes.md` or `playbook.md` (script), `lessons.md`; one try-out |
| **A video of ours has 24 h numbers** | the stats log of the channel, its lines in `extras.md`, `quality-check.md` (H becomes N, or goes), `lessons.md` only if it's new | `playbook.md` numbers, `part1-waiting-list.md` (cross out or continue), the series file (vote) |
| **A mistake got through** | `quality-check.md` (the question that would have caught it), `lessons.md` | make `scripts/quality-check.py` measure it if a machine can; "Mistakes to skip" in `hq-animation.md` |
| **A new drawing style, set, effect or script** | `hq-animation.md` | `motion.md`, `whatif-episode` skill |
| **Vote options worked or failed** | `quality-check.md` S26-S28, the series file | `playbook.md` B, `lessons.md` |
| **A thumbnail or title has numbers** | `research/thumbnails-2026-12-27.md` or `thumbnails-own-2026-12-29.md`, `quality-check.md` K04/K05 | `whatif-episode` skill step 9 |
| **Something about comments** | `comment-replies.md` | `quality-check.md`, part "After posting" |
| **A video changes status** (made, trial, posted, handed over) | `episodes.md`, the posts log | `part1-waiting-list.md`, `packaging.md` of the episode |
| **A channel changes** (200 followers, new kind of content, new name) | `CLAUDE.md`, the hand-over file of that chat | scheduled tasks (D), message to the other chats |

## B. The full list
**Every video goes through these**
| File | What it is | Changes when | Who |
|---|---|---|---|
| `youtube/quality-check.md` | the checklist every video must pass | whenever a studied video, a result or a mistake teaches something USEFUL and new; nothing useful = no change | all |
| `youtube/learned.md` | which guide and example to open before each kind of scene | after every study, after every new kind of scene | all |
| `youtube/body-guide.md` | natural poses, falling, lying, kneeling | when a pose looked wrong to the user or to us | all |
| `youtube/fight-guide.md` | the one guide for fights, with the list of moves we can't do yet | after every fight | all |
| `youtube/reverse-engineering.md` | how to take a video apart, per kind of video | after every study | all |
| `youtube/extras.md` | every extra we added to a video, how it did, and ideas on the shelf | every improvement round; numbers at 24 h | all |
| `youtube/playbook.md` | what works, with the numbers behind it | a number confirms or breaks something | all |
| `youtube/lessons.md` | diary of every do and don't | the same day | all |
| `youtube/hq-animation.md` | how to draw and animate, mistakes to skip | every film made in these styles, every picture tip | all |
| `youtube/film-look.md` (+ `video/film3d/`) | option: 12 rules for a realistic 3D picture, with the cartoon version of each | a study or a try-out about light, 3D or realism | all |
| `youtube/viral-notes.md` | why such videos break out, script engine | new proof about scripts and hooks | all |
| `youtube/voice.md` | how the narrator writes and talks | the user comments on scripts | all |
| `youtube/motion.md` | movement, sound and clarity rules | the user comments on pictures or sound | all |
| `.claude/skills/whatif-episode/SKILL.md` (+ `kit-reference.md`) | step by step from idea to finished long video | a step changes | all |
| `CLAUDE.md` | rules and decisions, read by every chat at the start | every decision of the user | all |

**Planning, numbers and people**
| File | What it is | Changes when | Who |
|---|---|---|---|
| `youtube/part1-waiting-list.md` | new series ideas and finished Part 1s for all channels | before a new Part 1 is made, after its verdict | ghost runs it |
| `youtube/episodes.md` | status of every video, daily hand-over log | every change of status | all |
| `youtube/ghost-series.md` | Ghost's series: story, votes, next parts | every part and vote | ghost |
| `youtube/misterwhatif-posts.md` | misterwhatif's posts and numbers | every post, 3 h, 24 h, 72 h | misterwhatif |
| `youtube/instagram-posts.md` | lockedin's posts | every post | lockedin |
| `youtube/ghost-posts.md` | Ghost's posts and trials (written by the script) | every post | ghost |
| `research/ghost-trials-2026-12-27.md` | trial numbers of all 3 channels, with skip rate | 3 h, 24 h, 72 h | ghost |
| `youtube/comment-replies.md` | how to answer comments, and how many | the user corrects a reply or the amount | all |
| `research/README.md` | list of all studies | every new study | all |
| `research/posting-times-2026-12.md` | best times to post | a clear new pattern | all |
| `research/thumbnails-2026-12-27.md` | what thumbnails win | before every long video, after its click rate | all |
| `research/money-plan-2026-12-04.md` | the way to the first income | a milestone or a rule of a platform changes | all |
| `youtube/handoff-session2.md`, `youtube/handoff-session3.md` | what a new chat must know to take over | the job of that chat changes | ghost, misterwhatif |
| `youtube/nobodyknows-profile.md` | lockedin's name, bio and picture | the profile changes | lockedin |

**Open tests:** the test tables in `research/mafia-boss-study-2026-12-29.md` (T1-T8) and `research/reel-lessons-2026-12-30.md` (R1-R6). After each test: write worked / didn't / not clear next to it, with the number of people.

## C. Replacing an old rule (so it's really gone)
1. Search for it in all files: `grep -rnEi "old words|other words for it" CLAUDE.md youtube .claude/skills --include=*.md`.
2. In the guides (everything in B except `lessons.md`): **change or delete it**, don't add the new one next to it. Two rules that contradict each other = the wrong one will be used some day.
3. In `lessons.md` (a diary) the old line stays but gets "(REPLACED <date>: ...)" at its front.
4. Look in the scripts too (`scripts/`, `tts/`): a rule can be built in. And in the scheduled tasks (D).
5. Write the change in the table below, push to `main`, tell the other chats if it concerns them.

**If two rules still clash:** the user's newest word wins, then the newest number from the most people, then the older rule.

| Date | Old (don't use any more) | Now |
|---|---|---|
| 2026-12-31 | Z06: "3 ideas, at least one made" (counted for one hour) | no number at all: improve until a fresh look finds nothing better |
| 2026-12-31 | passed the check = finished; two rounds of fixes at most | a PASS is the minimum: "Is there a way I can improve it?" after every task (videos: just do it; other tasks: ask the user first); rounds go on while they make it better |
| 2026-12-30 | a still every 2.5-4 s, or every second, is enough | every half second of the finished file, all of it |
| 2026-12-30 | playbook = the checklist | `quality-check.md` = the checklist, the playbook holds the reasons |
| 2026-12-29 | lockedin makes standalones | all three channels make series only |
| 2026-12-29 | ask the user before every trial on Ghost | trials without asking; only profile posts on Ghost need a yes |
| 2026-12-28 | the crush says line 1 | the most shocking line, usually the villain's insult, loudest of all |
| 2026-12-28 | title cards at every scene change, many splash words | only in 16:9; vertical films: page change, few small words |
| 2026-12-27 | Part 1 ends without options, "the top comment decides" | every part ends on two options that rule each other out |
| 2026-12-27 | 2 trials + 1 follower cut of the same video | every trial a different video or a version with several big changes |
| 2026-12-26 | long video from Parts 1-4 | only when the series is finished, the whole story |
| 2026-12-22 | parts of 50-75 s; 23-31 s sketches | 45-60 s (from ~40 s when nothing is missing) |
| 2026-12-12 | 4-5 researched hashtags, #pov | exactly 3, never #pov |
| 2026-12-02 | "in the next 30 days you'll..." promise line; Shorts as trailers | no promise line; every Short is its own story |

## D. Things outside the files that can also be out of date
- **Scheduled tasks:** their stored text holds rules too. When a rule changes, each chat checks its own tasks and rewrites the ones that still say the old thing.
- **Finished videos that wait:** a new rule counts for them too if they aren't posted yet: run the quality check again before posting. (Videos that are already posted are not changed; user, 2026-12-02.)
- **Other chats:** they only see `main`. Not pushed = not learned.

## E. Is anything getting old?
`scripts/stale-docs.sh` shows when each file above was last changed, the oldest first. Every Monday the ghost chat runs it, opens everything older than 14 days, and asks: is every rule in here still true? Then updates it, or adds a line below.

| Date | Checked by | Found and fixed |
|---|---|---|
| 2026-12-30 | ghost | playbook (hashtags, ending of Part 1, trials, title cards, length, stills), CLAUDE.md (passed deadline, finished series, December posting test), skill (hashtags), viral-notes, voice, motion, hand-over files 2 and 3 (what still counts today, on top) |
