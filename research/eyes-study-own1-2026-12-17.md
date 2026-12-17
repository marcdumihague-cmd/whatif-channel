# Why own1 hit 638K, measured with eyes (2026-12-17, session 2 / ghost)

This is the first study made with `eyes` (claude-eyes, added 2026-12-17). The user asked: "analyze why this Part 1
went so viral, analyze other videos in the niche, then all the videos, put it all in the repo so every channel learns."

The reel: "My Crush's Dad Doesn't Know I Own His Company (Part 1)", @ghost.animatedstories. It was posted as a trial
reel on 2026-12-17 at 06:46 UTC (`episodes/own1/`, `video/src/ow/Short.tsx`). After 13 hours it had **638,069
views**, 386,282 reach and 25,171 likes, and **+3,700 followers** came the same day.

Data used:
- the Meta insights of every reel on the GHOST account, pulled at ~19:35 UTC;
- `eyes dna` on 15 of our renders (GHOST Parts 1-12, own1, own2). The `t` trial cuts measured the same as their
  main cut, so they are not listed separately;
- the 641 comments on own1;
- a YouTube search of 165 Shorts in the niche ("this month", Shorts only).

**Limit (read this before trying):** this cloud container can't download other creators' videos. YouTube asks it
to sign in ("confirm you're not a bot"), and Instagram's API returns no video file for other accounts. So eyes
measured only OUR videos, and the niche part uses only titles, lengths and view counts. To put eyes on a niche
reel, the user downloads it and uploads the mp4 to the session, then the session runs `eyes index <file>`. The
index stays in `~/.cache/eyes`: never commit other creators' files (the repo is public).

## 1. The numbers: trial reels, shown cold to non-followers

| reel | views | reach | watch % | likes/reach | comments/reach | shares/reach | saves/reach |
|---|---|---|---|---|---|---|---|
| **own1 trial (Part 1 of a new series)** | **638,069** | 386,282 | 64% | **6.5%** | 0.20% | 0.33% | **0.72%** |
| ghost1 (first post, new account) | 191,090 | 126,626 | 51% | 3.6% | 0.28% | 0.27% | 0.61% |
| ghost2 trial | 15,323 | 9,530 | 59% | 5.3% | 0.75% | 0.38% | 0.72% |
| ghost3 trial A | 24,107 | 15,752 | 61% | 5.0% | 0.90% | 0.19% | 0.44% |
| ghost4 trial B | 20,765 | 13,938 | 57% | 3.2% | 0.92% | 0.29% | 0.50% |
| ghost5 trial A | 48,615 | 30,192 | 64% | 4.3% | 0.21% | 0.19% | 0.44% |
| ghost6 trial A | 6,952 | 4,399 | 60% | 3.1% | 1.45% | 0.20% | 0.50% |
| ghost7 trial A | 29,390 | 18,686 | 69% | 3.1% | 1.27% | 1.01% | 0.28% |
| ghost8 trial B | 13,539 | 8,769 | 64% | 3.0% | 1.89% | 0.15% | 0.17% |
| ghost9 trial B | 3,979 | 2,831 | 56% | 3.2% | 2.83% | 0.21% | 0.32% |
| ghost10 trial B | 8,973 | 5,776 | 66% | 3.3% | 2.80% | 0.19% | 0.24% |
| ghost11 trial A | 4,179 | 3,006 | 55% | 2.2% | 3.89% | 0.30% | 0.47% |

What the table says:
1. **Watch % did NOT separate the hit from the flops.** own1 kept 64%; GHOST Parts 8 and 10 kept 64-66% and still
   stalled under 14K. Watch time is necessary, not sufficient.
2. **Likes per reach separated them.** own1 got 6.5%. The best GHOST parts (1-3, 5) got 3.6-5.3%. The stalled late
   parts (6-11) all sat at 2.2-3.3%. A stranger likes a reel when they understood the whole story and enjoyed it.
   Late parts need earlier parts ("you voted", "$300,000 debt", "Zoe's dad") that a stranger never saw, so they
   watch to the end but don't like it.
3. **Saves were the highest of all at 0.72%** (tied with ghost2). People saved it to see what happens next.
4. **A high comment rate on a small reel is not a growth signal.** Parts 9-11 had 2.8-3.9% comments/reach because
   followers voted on them, and those reels still died. own1's 0.20% is low because reach grew so fast; its comments
   matter through their likes (see 3).

## 2. eyes: the editing DNA of every video (`eyes dna <id>`)

| video | sec | cuts/min | median shot | shots >4 s | words/min | best trial views |
|---|---|---|---|---|---|---|
| **own1** | 48 | 18.8 | 2.95 s | 12% | 156 | **638K** |
| ghost1 | 50 | 19.1 | 2.87 s | 24% | 155 | 191K (first post) |
| ghost2 | 61 | 20.8 | 2.33 s | 9% | 165 | 15K (follower cut 119K) |
| ghost3 | 65 | 19.5 | 2.37 s | 23% | 140 | 24K |
| ghost4 | 52 | 18.5 | 2.27 s | 29% | 139 | 21K |
| ghost5 | 57 | 14.8 | 3.63 s | 47% | 168 | 49K |
| ghost6 | 46 | 16.8 | 3.03 s | 21% | 153 | 7K |
| ghost7 | 42 | 14.2 | 3.20 s | 27% | 158 | 29K |
| ghost8 | 38 | 19.0 | 2.20 s | 15% | 154 | 14K |
| ghost9 | 50 | 19.0 | 2.50 s | 24% | 148 | 4K |
| ghost10 | 42 | 15.9 | 3.58 s | 33% | 146 | 9K |
| ghost11 | 38 | 14.3 | 3.15 s | 40% | 180 | 4K |
| ghost12 | 62 | 17.5 | 2.73 s | 37% | 150 | not posted yet |
| own2 | 45 | 20.1 | 2.53 s | 12% | 169 | not posted yet |

Every video speaks from 0.0 s and has speech for ~99% of its length. Loudness is -20 LUFS everywhere.

What eyes says:
1. **Editing pace was not why own1 broke out.** own1 is cut almost exactly like ghost1: 19 cuts a minute, ~2.9 s
   shots, ~155 words a minute. Every video we make sits at 14-21 cuts/min and 140-180 wpm. Inside that band, pace
   doesn't predict views (ghost5 at 14.8 cuts/min did 49K; ghost9 at 19.0 did 4K).
2. **The two big hits share one band:** 18.8-19.1 cuts/min, a median shot of 2.9 s, 155 wpm, 48-50 s long. That is
   now the target (section 5). Slower parts (ghost7, 10, 11: 14-16 cuts/min and up to 40% shots over 4 s) did not
   do better.
3. **own1 is the only video with a cut in its first 3 seconds and a busy last 10 seconds** (7.7 cuts/min vs 0 for
   every GHOST part). Its ending stages the vote on screen ("FIRE HIM?" then "SAVE HIM?" as separate beats, the
   counter, the begging dad), so the last 6 seconds keep moving instead of holding a static card. own2 has 2 cuts
   in its first 3 s but a still ending: check it before it goes out tomorrow.

## 3. Why own1 broke out: the story, beat by beat (eyes transcript)

```
0:00  You want to date my daughter, kid? You can't even afford her dinner.     <- insult, line 1, 0.0 s
0:04  He has no idea you own the company he works for.                          <- the secret, by 5 s
0:07  Last month, your grandpa left you everything. 4,000 workers, $2.4 billion. You're 16. So nobody knows.
0:16  Dad, be nice. He's my best friend. / Friend. Good. Keep it that way.      <- friend-zoned: a second sting
0:22  Monday, your first board meeting. You show up in a hoodie.
0:26  Sir, sign the layoff list. 300 names. Today. / Name number one.          <- twist: name 1 is HER DAD
0:31  If my dad loses his job, we lose the house.                               <- the girl's stake
0:34  Then the door opens. It's her dad, here to beg the new owner.             <- escalation 2, 13 s before the end
0:38  Please, whoever you are, I have a daughter.
0:41  Fire him, or save his job. The most liked comment decides what happens next.
```

1. **It is a complete story a stranger understands from zero.** It needs no Part 0 and no "you voted". This is the
   single biggest difference from GHOST Parts 6-11 (same team, same kit, same editing, 10-100x fewer views).
2. **The GHOST Part 1 engine, run again:** an insult at 0.0 s, dramatic irony by 4 s, a money number on screen from
   frame 1 (the $2.4B counter), two escalations in the last 20 s, and a vote with an obvious answer. Two hits on the
   same engine is now proof, not luck.
3. **Revenge plus mercy in one decision.** "Fire the man who called you broke" (revenge) against "save the girl's
   home" (being the good guy). Both are tempting, so people argue. Comments: 332 said save, 148 fire, 112 "show him
   who you are". The top comment, "Save him but show him who you are first", has **14,109 likes**. People liked a
   comment that combined both answers.
4. **Everyday status reversal.** The poor kid secretly owns the rich man's world. The rich-vs-poor and "secret
   owner" titles in the niche scan (section 4) show the same appetite.

## 4. The niche right now (YouTube Shorts search, this month, 156 non-kids videos)

Biggest crush hits this month:
- 13.4M "STUCK in a Car With My CRUSH 😭" (139 s);
- 11.3M "What if your CRUSH can feel EVRYTHING you do!" (39 s);
- 10.1M "I Accidentally Said Love You To My Crush" (122 s);
- 3.5M "My Crush Thinks I Can't Hear Her 🎧" (Roblox story, 96 s);
- 2.9M "My Crush HATES Me… But Her Shadow Doesn't 😳" (140 s);
- 1.9M "RICH Kevin vs BROKE Seed 💸" (36 s).

Median views by title feature (search-ranked sample, so read it as direction, not law):

| feature | with | without |
|---|---|---|
| title starts with "I", "My" or "I'm" (first person) | **74,228** (n=36) | 1,770 |
| "crush" in the title | 29,810 (n=55) | 1,953 |
| emoji in the title | 26,472 (n=60) | 1,337 |
| rich / money / $ / broke / poor | 14,791 (n=30) | 2,581 |
| "Part N" in the title | 1,301 (n=67) | 23,217 |
| an ALL-CAPS word | 1,321 (n=37) | 4,033 |

Median views by length: 0-40 s 1.6K · 40-60 s 2.5K · 60-90 s 1.4K · 90-130 s 4.0K · **130-180 s 45.9K**.

Read:
1. **First-person crush titles win:** "My Crush …" / "I …" plus one emoji, exactly our title shape. Keep it.
2. **"Part N" in the title goes with low medians on YouTube.** It is used mostly by small serial channels; the hits
   leave it out. Our YouTube cuts of a Part 1 can drop "(Part 1)" from the title and keep it in the video.
   This is untested for us.
3. **On YouTube Shorts the crush hits run 2-2.5 minutes.** Shorts can now be 3 minutes, and the 96-140 s story
   Shorts (Roblox and animated) take the most views. On Instagram our 45-50 s parts work. A test worth one try:
   the YouTube version of a series as a 2-3 minute "Part 1-3" Short.

## 5. Rules from this study (added to `youtube/playbook.md`)

1. **The cold-stranger test:** a reel that goes to non-followers (trial, or any Part 1) must be understood with zero
   context. Read the script as someone who never saw the account. Any line that needs an earlier part ("you voted",
   a name from Part 4, a debt from Part 9) is cut or explained in 3 words. This is why own1 beat GHOST Parts 6-11
   with the same edit.
2. **Judge a trial by likes/reach at 2-3 h, not by watch %.** 5%+ = push it (make the next part / the follower
   cut). Under 3.5% = the premise isn't landing cold; start a new Part 1 instead of continuing.
3. **The eyes check before posting:** `eyes index video/out/<name>.mp4`, then `eyes dna <id>`. Target band: 18-21
   cuts/min, median shot 2.3-3.0 s, at most 25% of shots over 4 s, 150-170 wpm, first word at 0.0 s, a cut in the
   first 3 s, the last 10 s not static. Outside the band = look at that part again (it's a flag, not a law).
4. **A follower post of a reel that already went viral as a trial still works: judge it at 2 h, not 30 min.**
   own1's follower cut looked dead at 30 min (1,652 views, 5.9 s avg watch, one "u alr did dat vid" comment), then
   at 2 h had 20,855 views, 11,996 reach, 18.6 s avg watch, 763 likes (6.4% likes/reach), 172 saves. Instagram
   showed it to non-followers too. (Corrected the same evening; the 30-minute reading had said to skip it.)
