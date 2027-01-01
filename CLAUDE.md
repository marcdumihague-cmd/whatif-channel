# What If channel

A YouTube channel of "What if...?" videos, made by Claude. Each video takes a made-up scenario
("What if you woke up 10 times stronger?"), explains it, and walks through what would most likely
happen, scene by scene. Visual style: simple, flat, colored animations.

Format: second-person story ("you" are the main character), roughly 7 to 10 minutes (never boring matters more than length), 16:9, with a
narrator plus short lines from a small recurring cast, and real facts woven in. Full style rules:
`youtube/voice.md` (writing), `youtube/viral-notes.md` (what makes these videos break out: read
before writing any script) and `youtube/motion.md` (animation: nothing is ever still).

Read this file, `youtube/episodes.md`, `youtube/lessons.md` and `youtube/playbook.md` (the checklist every video must pass) at the start of every session. They are the project
memory: update `youtube/episodes.md` whenever an episode changes status, and update this file when
a decision about the channel changes.

**QUALITY CHECK (user rule, 2026-12-30, every chat, every video):** no video goes anywhere (trial, profile, YouTube, TikTok, the user) before it passed `youtube/quality-check.md`: 100+ questions in 7 stages,
each answered with proof, in `episodes/<name>/quality.md` (`scripts/quality-check.py new|check`). **Use it from the first idea on (user, 2026-12-30): read a stage's questions BEFORE making that part, answer them after**, **and go through the WHOLE list again on the finished file (user, same day: "that is vital"; never skipped)**, and add to the list whenever there is something USEFUL to add, as much as possible, but never just to have added something (user, same day; it is not required after every video). `scripts/ig-post.sh` refuses a file without a PASS.
**Since 2026-12-31 (user: "the checklist can't have let this video through", kidney4): judge drawings only in BIG pictures and write what you SEE for every second (`quality-check.py look <name> <video.mp4>`, no PASS without it), and give the ending its own round (S33-S35, G11, Z07).**
Not good enough = improve it if the idea holds up, drop it if it isn't worth the tokens; the chat decides (user, 2026-12-30; how: `youtube/quality-check.md`).
**"IS THERE A WAY I CAN IMPROVE IT?" (user rule, 2026-12-31, every chat, after EVERY task):** "I don't want you doing enough. I want you doing the best possible." Passing the rules is the minimum, never the goal; "good enough"
is not a reason to stop. Every task ends with this question, and the answer is nearly always yes: look for the extra that nobody asked for and that makes it better and different.
- **Videos: improve them right away, without asking.** It is question Z06 of the quality check and no video is posted without it. **No minimum and no maximum (user, same day): "If you have to do 10 new ideas, then do 10. If you have 1 or 2 or 0, then 1 or 2 or 0. I want to go overboard."** Keep asking until a
  fresh look finds nothing better. Never turn this into a number: a quota is just a new "enough". What was added and how it did: `youtube/extras.md`. It may take longer; a stock of finished videos keeps the posting steady.
- **Every other task** (documents, scripts, tools, plans, profiles, replies, schedules): finish what was asked, then name the best improvement in one or two lines and ASK the user before doing it. Routine jobs that send no message keep
  their ideas for the next message; never write to the user only for that.
**NATURAL, AND LOOK AT IT (user rule, 2027-01-02, every chat, every video; above style, speed and schedule):** "I want movements to be natural and things to look natural... Why do you just make the video and forget about it and not even look at it? If you just take one look at it, you'll notice." So:
1. Every pose and movement is one a real body could do and hold. Ask of every body part: **"what is holding this up?"** No reason = it hangs or lies. No square elbows, no stiff raised arms, no falling like a stick, no broken wrists, no wobbling joints, no glove bigger than a head (`youtube/body-guide.md`).
2. Things behave naturally too: they fall, swing, splash, hang and land where they would, in the right size, on the right place.
3. **The finished film is watched, large, from the first to the last second, before anybody else sees it**, also after the smallest change. Seeing something odd and sending it anyway is the worst mistake. Ask at each picture: "would the user laugh at this or stop at it?"
4. It is written down: LOOK and BODY rows in the quality check, which refuses a video without them (P34-P39, F11).
**USE WHAT WE LEARNED (user rule, 2027-01-02, every chat, every video):** before writing or drawing a scene open `youtube/learned.md`, start from the guide and example it names (fights: `youtube/fight-guide.md`; every pose of every person: `youtube/body-guide.md`, "what is holding this up?"; user: "put them in natural positions... more details, for everything"), and prove it in the quality check (P34-P39). A study is only finished when it is in there.
**KEEP EVERYTHING UP TO DATE (user rule, 2026-12-30):** `youtube/keep-updated.md` lists every document that has to change when we learn something, and which one for which kind of news. Go through it after every
studied video, every result and every message with a new rule. A new rule REPLACES the old one everywhere, the same hour: no old rule may stay written down as if it still counted.

**Log every lesson (user's standing rule):** every do and every don't, from the user's feedback or
from our own mistakes, however small, goes into `youtube/lessons.md` the same day, then gets committed
and pushed.

**To make an episode, use the `whatif-episode` skill** (`.claude/skills/whatif-episode/SKILL.md` + `kit-reference.md`):
the full step-by-step process used for episode 9, with every command, check and known mistake. The summary
below is the short version. Helper scripts: `scripts/saturation.sh` (how big existing videos are),
`scripts/estimate-timeline.py`, `scripts/voice-chain.sh`, `scripts/grid.py` (contact-sheet grids),
`scripts/hf-check.py` (no high-pitched sound), `scripts/render.sh` (resumable chunked render).

**Ghost (session 2) runs the trials for all 3 channels (user, 2026-12-29; wins over older lines about who trials or gets what):**
- **FEWER trials, better videos (user, 2026-12-31):** "post less trial reels because it looks like each one is doing worse... put more effort into the videos". At most 2 a day for all 3 channels together, and a day with 0 is fine:
  only a video we really believe in. This replaces "as many as it can", 3-5 a day and 6-7 a day. Ghost posts trials without asking each time; it still asks the user before a profile post on Ghost. If Instagram's trial limit is reached, it tells the user.
- Session 2 decides from the numbers and tells the others what to post and what not. Priority: best video -> Ghost, second -> misterwhatif, third -> lockedin. If
  Ghost is in the middle of a series the best goes to misterwhatif; if misterwhatif can't use it either, to lockedin. Never give a channel the third best while a better one is free.
- Ghost's own quality, study time and data come first: it is the most important account.
- **One shared waiting list of Part 1s (user, 2026-12-29): `youtube/part1-waiting-list.md`.** Session 2 controls how many new series are tried: write the idea there before making it, one new Part 1
  per channel at a time, good ones wait there until a channel's series dies, and anyone may get anyone's.
- **When this ends (user, 2026-12-29):** per channel, the moment it can post Trial Reels itself (200 followers). It then runs its own trials and decides for itself.
  The other channel stays under session 2. If misterwhatif unlocks trials first, lockedin moves up and gets the SECOND best video. Once both can, the rule is over.
  Each channel tells session 2 the day it unlocks. Sharing findings between the 3 chats does not end.
- Sessions 1 and 3 keep finished series Part 1s coming (`scripts/to-ghost.sh`, then a message), so they don't post blindly. Never upload the file that was a trial on Ghost
  as it is: a new cut or a rebuild in the channel's own look (copies get blocked).
**The 3 chats teach each other (user, 2026-12-29):** a finding that is important and useful goes into `youtube/lessons.md` on `main` AND in a short message to the other two
chats, the same day. Always say how many people and videos it was tested on: the more people, the more reliable. Never build a rule on a small test; call it a hint until a bigger
one confirms it, and test the others' findings on your own numbers before trusting them.

**No wide-open mouths (user, 2027-01-01, every channel):** "stop abusing the face where the characters open their mouths because it is a very unnatural and unrealistic facial expression." A mouth only opens to speak; shock, fear, anger, crying and laughing are acted with eyes, brows, head and hands, mouth (nearly) closed. The HQ kit does this by itself since 2027-01-01; older films get a new render before they are used again. At most ONE gasp in a whole video, and only when the story needs it.

**Message the user only when it matters (user rule, 2026-12-28, every chat):** no running updates on what's going on; give those only when the user
asks. Write only when it is imperative that the user knows, or when it needs an action from them (a file to post, a yes/no, a login, something broken they must
know about). Routine work (posting approved videos, comment rounds, numbers, checks, messages between chats) goes into the repo, not into chat. You may
always ask the user for a video's retention graph when you need it.

## Production pipeline (working, proven on `episodes/test-scene`)

Setup once per session: `./scripts/setup.sh` (Python 3.12 venv `.venv-qwen` with Qwen3-TTS and
faster-whisper, model download, Remotion). The session must run in the `whatif-channel` cloud
environment, which allows the Hugging Face hosts the models download from.

1. Script: `/yt-script`, saved as `episodes/<name>/script.json`: `facts` (each with a source) and
   `lines` (`scene`, `who` = a role in `voices/`, `text`, optional `say` = spelling for the voice,
   optional `take` = a ready-made recording to use as-is). Write numbers as digits ("30 to 45").
2. Voice: `.venv-qwen/bin/python tts/voice.py episodes/<name>/script.json` -> `video/public/<name>/`
   `voice.wav` + `timeline.json`. About 30 s per line on CPU, so run it in the background.
   It transcribes every line with Whisper and regenerates mismatches (Claude cannot listen; a
   `WARNING` line means the user should listen to that line).
   Optional acting: mark a line `"act": "<emotion>"` and run `tts/act.py` (step 1 in `.venv-qwen`,
   step 2 `pick` in `.venv-chatterbox`) before voice.py; a take is kept only if it still sounds like
   the character (speaker similarity >= 0.80). Lip-sync: `.venv-qwen/bin/python tts/lipsync.py <name>`
   writes `lips.json` (mouth opening + shape per frame); pass `lip` to the speaking `Person`.
3. Visuals: Remotion in `video/` (React + SVG, 1920x1080, 30 fps). From episode 9 on, the v2 kit
   `video/src/v2/kit.tsx` (jointed shaded characters, multi-plane camera with cuts and close-ups, light,
   grain, word-by-word captions; rules in `youtube/motion.md`). Older kits: `video/src/ll/kit.tsx`, `cartoon.tsx`. Scenes are timed from
   `timeline.json`. Contact sheet: `node sheet.mjs <Comp> <everySec> <outDir>` (in `video/`). Render stills to check layout before a full render:
   `REMOTION_CHROME=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell npx remotion still|render src/index.ts <Composition> out/...`
   **Advanced styles (2026-12-27):** animated-film look (`video/src/hq/`) and black-and-white comic look (`video/src/kd/`) for vertical
   videos: read `youtube/hq-animation.md` first (own cast per channel; not proven on views yet). **Every session that learns something
   new about these styles improves that guide the same day and pushes it to `main`** (user rule, 2026-12-27).
   **Option (user, 2027-01-01):** the realistic "film look" in real 3D, 12 rules: `youtube/film-look.md`, code `video/film3d/`. Only as an option; the cartoon stays our style.
   **misterwhatif videos are made in this style from now on (user, 2026-12-27):** cast NOAH, NORA, COLE, code `video/src/tx/`.
4. Sound: `.venv-qwen/bin/python tts/mix.py <name>` mixes voice + a generated music bed + generated
   phone/knock effects into `mix.wav` (all synthesised, nothing to license; cues mirror the shots).
5. Thumbnail: a `<Name>Thumb` still composition (1280x720), checked at feed size.
6. Packaging: `/yt-package` (title + thumbnail), `/yt-seo` (description), `/yt-chapters`, `/yt-shorts`.

### Voices (decided)

Qwen3-TTS (Apache-2.0, OK for a monetized channel). Each role was designed once with the
VoiceDesign model (description in `voices/voices.json`) and every line is then cloned from
`voices/<role>.wav` with the Base model. Reason: VoiceDesign alone drifts between lines (speaker
similarity ~0.7, the same as a different person); cloning measures ~0.81 between lines.
Narrator = the user's chosen "take 4" (playful, knowing). New character: design a reference clip
with VoiceDesign (see `tts/compare/qwen_clone_test.py`), save it in `voices/`, add it to
`voices/voices.json`.

Rejected: Kokoro (flat, user found it not entertaining), Chatterbox (word slips), VoiceStudio
(default OmniVoice weights are non-commercial, needs a desktop/GPU). ElevenLabs: the user's API key
was rejected (401); untested. Comparison scripts: `tts/compare/`.

**First line (user rule, 2026-12-28):** the most important line of any video: never hard to hear, always the loudest (`tts/mix.py` enforces it), and never scene-setting like "This morning...".
**Not always someone screaming at someone (user, 2027-01-01):** each video opens in another way than the last two; the menu of 8 kinds is in `youtube/playbook.md` B.
Every video: the first 2 seconds carry the stake (striking moving image + the stake as the first sentence); a second open loop runs through the main payoff and closes with a twist in the last 20 seconds; no recap in the last third (user feedback 2026-11-16, `youtube/viral-notes.md`); ends on a "what would you do?" question; no promise line ("in the next 30 days you'll...") and the fewest possible words on context and rules: as much action as possible, Shorts most of all (user rule 2026-12-02); no gag repeated more than 2-3 times; less explaining, more action; wish-fulfilment situations; money, girls, views or survival in it, ideally as the premise; most videos show "you" exploiting the situation to make large amounts of money, even when the premise isn't about money (user rules, `youtube/voice.md`). Scripts weave in things the average viewer has seen on YouTube (money-making videos, famous creators); graphics keep episode 5's detail level with one premise motif (user rules, see `youtube/voice.md` and `youtube/motion.md`). Characters never stand blinking while the narrator talks: every line plays over visible action, and the graphics themselves must entertain (user rule 2026-12-03, `youtube/motion.md`). Every shot must be impossible to misunderstand (defining objects, establishing views, labels; see `youtube/motion.md`). Sound effects: soft and low only, never high-pitched (user rule, see `youtube/motion.md`). **Hype kit (user tip 2026-12-02, every video and Short):** title cards at scene changes in 16:9 videos (`titles` prop on `Shell`; vertical films use the page change instead) and three soft synthesised effects from `tts/mix.py`: an airy swoosh on every scene change, a metallic riser building into each dramatic line and an impact hit on it (mark the line `"hit": true` in `script.json`; 3-6 per Short, one every ~40-60 s in a long video). Facts: never say "That's real"; name the study instead (see `youtube/voice.md`).

Music: an upbeat 116 bpm bed generated by `tts/mix.py` (`beat()`, since 2026-12-03; the old slow pad made videos sleepy).

**Shorts are a main attraction (user rule, 2026-11-30):** every Short is its own hooked, content-packed story
made to get views on its own; it never describes the long video, and ends with one line saying the full video
is on the channel.
Every Short is a native vertical video, 9:16 (1080x1920): the picture fills the WHOLE screen, top to bottom, with
the counter and captions laid over it; never a 16:9 picture inside a vertical one and never blank, dark or blurred
bands above or below (user rule, 2026-11-30). See step 10 of the `whatif-episode` skill.

**Talking pace (user rule, 2026-11-30):** a little faster than the raw voice, never rushed: `tts/voice.py` speeds
every line up 1.1x without changing pitch (about 165 -> 180 words a minute; `"pace": {"speed": ...}` in
`script.json` overrides it). Too slow is boring and tiring; don't go above ~1.15.

**Keep learning after every video (user rule, 2026-12-04):** "constantly, non stop be learning"; copy what works in
similar reels. Before each video: an outlier scan of what's winning now and one borrowed element; after each video's
stats: map the curve to the script, write the lesson, update `youtube/playbook.md` (section F) the same day.
**Read the skip rate of every Reel (user rule, 2026-12-29, every channel):** `scripts/reel-stats.py <posts log>` at 2-3 h, 24 h and 72 h, logged next to the views;
over 30% on a trial = fix the first 3 seconds first (`youtube/playbook.md` F.1b).
**Measure every video with eyes (user rule, 2026-12-17, every channel):** before each post run the eyes check and the
cold-stranger test (`youtube/playbook.md` E), and after each post judge trials by likes/reach at 2-3 h (F.8). Each new
finding goes into `research/` + `youtube/lessons.md` the same day, pushed to `main`. Baseline study:
`research/eyes-study-own1-2026-12-17.md` (why own1 got 638K).
**Share only NEW learnings (user rule, 2026-12-05, given to every session):** every time a session posts a video and reads
its insights, it writes what it learned to the repo and pushes it to `main` (merge `origin/main` first) so the other
channels get it. First read `youtube/lessons.md`, `youtube/playbook.md` and `research/` and add only what is new:
a new finding, a number that confirms or breaks an existing rule (then update that rule, don't add a duplicate).
Nothing new? Log just the stats row.

**Finished series:** GHOST ("My Crush Doesn't Know I'm Her Favorite YouTuber", 11 parts, `youtube/ghost-series.md`), the $100 series (`youtube/crush-series.md`) the own series (8 parts) and
the kidney series ("I Secretly Gave My Crush's Dad My Kidney", 4 parts, ended 2026-12-31). How to read votes: every A and B comment counts, one per person.
**The last line says each letter WITH its option (user, 2027-01-01, every channel: "the words are all messed up, please make sure it doesn't happen again"):** "Option A: walk in, and say, hi, Dad. Or option B: take it all, while he sleeps?" Never
"...? Or ...? A or B?" again: the voice swallowed the lone "A" in debt1, jail1, blind1 and will1, so viewers heard "...while he sleeps, or B?". `tts/voice.py` now records again until both letters are heard, and `quality-check.py check` listens to the finished file and refuses it otherwise.
**Vote options keep the series going (user rule, 2026-12-05):** every option at the end of a series part must lead to more parts. No option may let the story wrap up early (win the bet, expose the villain, confess and get the girl) before the planned end. Each choice opens a new problem, raises the stakes or brings in a new obstacle. Only the last 1-2 parts of a series may offer options that end it. Check both options before writing them: "if this wins, what are the next 2-3 parts?" If one has no answer, change it.

Nothing is ever uploaded by Claude, with ONE exception (user OK, 2026-12-03): Claude may post Reels (Trial Reels once the account has enough followers;
normal Reels until then) to the experiment Instagram account lockedin.animatedstories (formerly lion.42875907) through Meta's API on its own and report what it posted and the numbers
(`youtube/instagram.md`). Since 2026-12-04 session 3 may also post Reels to Instagram misterwhatif12 with that account's own token (on `whatif-main`), same rules; YouTube and TikTok stay with the user. **How often (user rule, 2026-12-04):** Claude may post as many videos there as it wants, as long as the previous one has stopped getting views for a few hours (its insights show views flat for hours) and Claude is sure it won't get much more; otherwise ask the user first. Everything else (YouTube, TikTok, other accounts) the user publishes.
The lion account (now lockedin.animatedstories) is its OWN channel with its OWN series (user rule, 2026-12-03): never post videos that are already on
misterwhatif (duplicates count as unoriginal content).

**Current goal (user, 2026-12-04): 200 followers on each of misterwhatif12, lockedin.animatedstories and the user's
new third account**, so they can post Trial Reels. Every packaging and posting choice serves follows: a follow
nudge in every video and caption, series parts that make people want the next one, and a steady posting rhythm.

**No vidIQ credits (user, 2026-12-16).**
**lockedin rebrand (user, 2026-12-27):** new videos use the HQ animated-film style with the account's own cast (Milo, Nora, Tanner), and the
account gets a new name and picture not tied to the mall series: "Nobody Knows" (`youtube/nobodyknows-profile.md`; the user sets it in the
app). The 2026-12-26 deadline above passed without a 100K Reel; the user chose to go on with the new style.
**lockedin makes SERIES now, no more standalones (user, 2026-12-29):** "I am changing the lockedin account from standalone videos to series." This
replaces every "standalone only" line about lockedin in this file. One video at a time and quality first still count; a Part 1 that doesn't work is
dropped, and series rules apply (2 vote options that rule each other out, parts in order).
**lockedin: ONE video at a time, quality first (user, 2026-12-20):** several days of work and visible changes in quality per video, each testing something new. A Part 1 that
works gets Part 2, 3...; one that doesn't is dropped, never continued (user, 2026-12-16).

**Money goal (set in stone, user 2026-12-04):** Instagram pays nothing per view, so the money engine is the YouTube
Partner Program on ONE YouTube channel: every vertical part also goes up there as a Short, and once a series is finished (user, 2026-12-26: never a partial "Parts 1-4" video) a
long "The Full Story (All Parts)" video (8+ min) earns the long-form ads (10-30x Shorts per view). Milestones: 1,000
subs -> YPP (4,000 watch hours or 10M Shorts views/90 days) -> first €100 month -> €1,000/month. Extras: Facebook Page
cross-posts, IG Gifts/brand deals. TikTok Creator Rewards isn't open in Spain: growth only. Plan + sources:
`research/money-plan-2026-12-04.md`. The GHOST series gets its own new YouTube channel (user, 2026-12-04; the user uploads).
**YouTube cuts (user rule, 2026-12-04):** votes happen only in Instagram comments, so the YouTube version of a series
part never asks to vote or says "you voted": its own end line ("Which one would you pick?") and no comment card.
GHOST: comps `Ghost1YT`, `Ghost2YT` (episodes `ghost1yt`, `ghost2yt`; only the changed lines are re-voiced).

**Reading the numbers + when to switch (user rule, 2026-12-18):** weigh every stat by its sample size. A video with
more views gives numbers that are more accurate (tested on more people), so they count more; a small video's watch %,
skip rate or likes are noisy and must not overturn a finding from a bigger one. Whenever a series feels stuck or isn't
working, just start a new series. The moment an account reaches 200 followers, post Trial Reels and use them to test.

**Fewer trial reels, more work in each (user rule, 2026-12-31, replaces "post 3-5 a day" of 2026-12-19):** at most 2 a day in total, each a DIFFERENT video, never hook-card copies of the same one (tested 2026-12-19: 9 and 52 views).
The first 3 seconds decide: of 17 trials since 12-28 the 5 with a skip rate under 25% got 10,800-46,500 views; 9 of the 11 with 29% or more stayed under 6,000 (`youtube/lessons.md`, 2026-12-31).
**How a new series must be built (user, 2026-12-31, every chat):**
- **Title = one short continuous sentence, never a full stop in the middle or at the end.** "It takes longer to read... people will scroll away." Good: "I Walked Into My Own Funeral", "My Brother Tells Everyone I'm His Maid".
- **It has to be able to become a SERIES**, not one great moment ("great for the moment that she pulls up... but I don't see how you can turn that into a series"). Write the next parts before drawing.
- **The main character has POWER**: a secret that makes the viewer sure he can win at any moment (rich, strong, holds the proof), "not just feeling bad for him the whole story".
- **The twist is clear at once**: if the title needs explaining ("my name was on the bag"), drop it.
- **Crush titles appeal less to the user now:** most new series are about family, friends, money, revenge.
**Ghost: ask the user before a PROFILE post (user, 2026-12-28; trials no longer need it, 2026-12-29)**; redraws in the kidney comic style or similar, free to experiment until 2027-01-03.
**misterwhatif trials go through ghost** (user, 2026-12-28): rule under "Several sessions at once"; hand over with `scripts/to-ghost.sh <name>...`, then message session 2.
**Trials must be pretty different from each other (user, 2026-12-27):** Instagram blocked a trial for looking like one already
posted (5 views). Versions of one series are fine only with several big changes at once: storyline AND drawing style, plus
opening, words, voice takes and music. Then see which one works.
**The ghost account tests series ideas for both series channels (user, 2026-12-27):** session 2 posts the trials on ghost. The best
one stays on ghost; the second best goes to misterwhatif12, where session 3 rebuilds it with its own cast, look and voices
(a near copy gets blocked). Hand over only after 24 h of numbers.
**Ghost also trials the other chats' videos (user, 2026-12-27):** sessions 1 and 3 make their videos but don't post them first. They push the
finished mp4 to the `media` branch, session 2 runs it as a trial on ghost, and the numbers decide which ones get posted where. The
night videos of 2026-12-27 wait for the user's OK before any trial.

**Comment replies (user rule, 2026-12-11):** every session replies to the comments on its own Instagram posts for the
user: **at most 4 words + 1 emoji, a plain "A"/"B" just an emoji or 1-2 words (user, 2026-12-31: "way too long")**, personal, emoji ok, answer questions but never promise anything, never offensive, never engage offensive
comments. **The first hours of each new video matter most**: reply to its first comments in rounds ~30 min, 1 h, 2 h
and 3 h after posting. Style and API: `youtube/comment-replies.md`.
**How many to answer (user, 2026-12-29, given to sessions 2 and 3):** hours 0-2 after posting: answer ALL comments; hours 2-5: only some of them; the next day: some more.
Rounds at ~30 min, 1 h, 2 h (all), 3 h, 4 h, 5 h (some), next day (some).

**Hashtags (user rule, 2026-12-12):** exactly THREE hashtags on every video on every platform, never #pov
(TikTok/Instagram `#animation #crush #storytime`, YouTube `#shorts #animation #crush`).

**When the user sends a video to learn from (user, 2026-12-30, every chat):** follow the step-by-step manual `youtube/reverse-engineering.md` (skill `study-video`, tool `scripts/study-video.sh`). Findings are hints until
our own videos confirm them; the manual has separate questions per kind of video (competitor story, tips, showcase, our own), and **every chat improves it after every study** (user, 2026-12-30: "keep updating the instructions/guide"); every picture tip gets a cartoon version: "these stories are still meant to be cartoons and more realistic does not always mean better."

**Before every post (user's standing rule):** before the user posts any video anywhere (YouTube,
TikTok, Instagram), give them the title, thumbnail, description and tags (or caption and hashtags)
for that platform, each backed by research done for that video: keyword search volume and
competition, what titles/thumbnails are winning in the niche right now (vidIQ), and our own channel's
results. Say where each choice came from; no "sounds good" picks. Save it in the episode's
`packaging.md`.

**misterwhatif: no TikTok hand-overs (user, 2026-12-27):** "Stop giving me tiktok videos, I will do it myself." Session 3 no longer
sends TikTok files, captions or upload reminders, and leaves TikTok out of `packaging.md`. YouTube hand-overs continue.

**Reuse research, don't redo it.** All research is in `research/` (index: `research/README.md`).
Read it before researching anything. Reuse the lasting findings (format rules, thumbnail patterns,
what separates hits from flops). Only re-run what goes stale or is new: a new video's own keywords
and title scores, and the "what's breaking out" outlier scan when the last one is over ~4 weeks old.
Save every new result in `research/` the same day.

**The repo is public** (private for part of 2026-11-12, public again since). Never commit other
creators' transcripts, screenshots or thumbnails; store only our own analysis of them. Never commit
the user's personal details.

## Several sessions at once (user, 2026-12-04)

The user may run several Claude Code sessions on this repo at the same time, each owning one lane (e.g. misterwhatif
Shorts + $100 series / the GHOST series / lockedin.animatedstories). Rules:
- Work only in your lane's files (`episodes/<name>/`, `video/src/<xx>/`, its series doc). Shared files (`CLAUDE.md`,
  `youtube/lessons.md`, `youtube/playbook.md`, `youtube/episodes.md`, `research/README.md`, `video/src/Root.tsx`,
  `tts/mix.py`, `video/src/v2/*`): small edits only.
- Before every commit: `git pull --rebase origin main`. On a conflict in an appended file (lessons, episodes, README),
  keep both sides. Never force-push.
- **Shared learning (user rule, 2026-12-04):** every session saves EVERYTHING it learns in this repo the same day
  (lessons in `youtube/lessons.md` tagged with the account, e.g. "(lockedin)", "(ghost)", "(misterwhatif)"; stats and
  research in `research/`; rule changes in `youtube/playbook.md`), commits and pushes, so every channel learns from
  the others. A lesson that only lives in one chat is lost.
  **After every post's insights (user rule, 2026-12-05):** each time a session reads a posted video's insights, it pushes
  what it learned to the repo, but ONLY new findings: grep `youtube/lessons.md`, `youtube/playbook.md` and `research/`
  first, and skip anything already there (at most a one-line "confirmed again" with the new numbers). At the start of each task, pull and re-read
  `youtube/lessons.md` and `youtube/playbook.md`, and apply what the other channels learned.
- Only the session that owns lockedin.animatedstories posts there (never two sessions posting).
- **Account roles (user, 2026-12-29):** all three accounts (misterwhatif, GHOST, lockedin.animatedstories) post SERIES ONLY. lockedin posted standalones
  from 2026-12-05 to 2026-12-29. No account posts standalones to Instagram any more unless the user asks. Each account keeps its own series and cast.
- **Series accounts post and produce EVERY DAY, automatically (user rule, 2026-12-08):** the two series accounts
  (GHOST on Instagram, session 2; misterwhatif12 on Instagram, session 3) each make and post one new series part every
  day without asking: count the last part's vote, write, voice, render, post the trial reels, then post the winner to
  followers at that day's time slot, post the 2 option comments, read insights, log, push. This replaces the "wait
  until the previous Reel is flat, otherwise ask" rule for these two accounts. Each session keeps its own daily
  scheduled task so the cycle runs even when the user is away. YouTube/TikTok uploads stay with the user (give them the
  file + packaging every day).
- **New series (user, 2026-12-16/20, every channel):** when a series stalls or a Part 1 fails, drop it and take the next Part 1 from `youtube/part1-waiting-list.md`; continue only what works
  (about 20,000 views in 24 h and 5%+ likes on a trial). "Keep making changes until something works, and keep learning from it."
- **misterwhatif's trial reels go up on Ghost (user, 2026-12-28), until misterwhatif12 has enough followers for Trial Reels (200); then this rule
  ends:** session 3 sends its finished videos to session 2 (`media` branch + caption). Session 2 decides which ones to post as trials on Ghost, posts
  them, sends the numbers back at ~3 h and 24 h, and tells session 3 what to post and what not to post on misterwhatif12. Session 3 tells session 2
  when the account reaches 200. When session 3 has a doubt or needs help, it asks the ghost chat first (user, 2026-12-28).
- **misterwhatif12 posting time (slot test, 2026-12-15):** 12:00-14:00 UTC, fallback 18:00-20:00 UTC, never 22:00-09:00 UTC (`youtube/playbook.md` F.0).
- **NEVER SACRIFICE QUALITY (user rule, 2026-12-08), above every other rule including daily posting:** recheck every
  video against the quality gate in `youtube/playbook.md` (section E) before ANY post; if it isn't the best it can be,
  fix it first and post late. Every rushed GHOST part did about half as well as the one before
  (`research/ghost-decline-2026-12-08.md`).
- **Lanes decided (user, 2026-12-04):**
  - **Session 1** (the original session, environment `whatif-channel`) = lockedin.animatedstories (Claude posts, token
    saved on `whatif-channel`). **SERIES from 2026-12-29 (user; was standalones only)**: new series, Locked In and
    the bodyguard series stay stopped; each Reel must pass the whole playbook before posting; post as soon as the previous
    Reel's views have gone flat (no need to ask).
  - **Session 2** = the user's new third account (handle: ask the user) and the GHOST series (`youtube/ghost-series.md`),
    environment `whatif-ghost` with that account's own token. Hand-over: `youtube/handoff-session2.md`.
  - **Session 3** = misterwhatif (YouTube, TikTok, Instagram misterwhatif12; the user posts YouTube/TikTok; since 2026-12-04
    session 3 has misterwhatif12's Instagram token on `whatif-main` and may post Reels + read insights there):
    the $100 series (`youtube/crush-series.md`) and the standalone Shorts. Environment `whatif-main`. Hand-over:
    `youtube/handoff-session3.md`.
  - No session can reach another's account. Session 1 (lockedin) posts once the previous Reel's views
    have been flat for a few hours; sessions 2 and 3 post their series daily (rule above). All report what they posted
    and the numbers.

## Voice profile

The yt-* skills look for `~/.claude/youtube/voice.md`. In this repo, use `youtube/voice.md`
instead (it is the channel's voice). It is a draft until the user approves it.

## Skills in this repo (`.claude/skills/`)

- `whatif-episode`: this channel's own end-to-end process for making an episode (ours, written 2026-11-16).
- `yt-*`: YouTube workflow skills (script, package, seo, chapters, shorts, edit, retention,
  comment, plan, viral, audit). From Jakeschincariol/youtube-agent-skill.
- `ig-*`: Instagram workflow skills (reel hooks, caption, human, profile, audit, plan, viral, carousel, story,
  comment, reply, dm, repurpose). From Jakeschincariol/instagram-agent-skill. Offline; they never post. They look
  for `~/.claude/instagram/voice.md` and `log.md`: use `youtube/voice.md` (misterwhatif) or `youtube/locked-series.md`
  (lockedin.animatedstories) and `youtube/instagram-posts.md` instead. Hashtags: our own research wins
  (`research/hashtag-count-2026-12-04.md`).
- `ponytail*`: lazy-senior-dev coding mode, plus `/ponytail-review`, `/ponytail-audit`,
  `/ponytail-debt`. From DietrichGebert/ponytail.
- `headroom`: how to add Headroom context compression to code that calls an LLM. From
  headroomlabs-ai/headroom. To wrap Claude Code itself on a local machine, see
  `scripts/install-headroom.sh`.

- `graphify`: turns a folder (code, docs, papers, images) into a knowledge graph Claude can query
  (`/graphify .`, `/graphify query "..."`). From safishamsi/graphify. It installs its Python tool on
  first use and writes to `graphify-out/` (gitignored). Building a graph of documents costs tokens: only
  when the user asks for it.

- `caveman` (+ `ultracave`, `megacave`): terse reply style to save output tokens (`/caveman`, "talk like
  caveman"; off with "normal mode"). From JuliusBrussee/caveman. Only when the user turns it on, and only
  for chat replies: scripts, packaging text, lessons and anything saved to a file stay in normal writing.

- `eyes` (claude-eyes): lets Claude "watch" a video: `eyes index <url-or-file>`, then `eyes dna ID` (cuts/min, shot
  lengths, words/min, on-screen text, loudness), `eyes search`, `eyes compare REF ID`. Use it to measure what a winning
  reel does and to check our renders against it. Installed by `scripts/setup.sh` (pinned). Public repo: other creators'
  transcripts/frames stay in `~/.cache/eyes`, only our numbers go to `research/`. From moritzkremb/claude-eyes, added
  2026-12-17 at the user's request after a safety review.

- `find-skills`: finds other skills ("is there a skill for...?"). From vercel-labs/skills, added 2026-12-31 at the user's request.
  Read a found skill first and never install one without the user's yes (`third_party/README.md`).

Sources, versions and licences: `third_party/README.md`.

## Coding rules

Ponytail mode is on for all code in this repo:

@.claude/rules/ponytail.md
