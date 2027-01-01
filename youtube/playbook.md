# Playbook: what works, with the numbers behind it

**The checklist to go through for every video is `youtube/quality-check.md` (user, 2026-12-30). This file holds the reasons and numbers behind it; read it before writing. Where the two differ, the newer line wins and the older one gets fixed the same hour (`youtube/keep-updated.md`).**

Distilled from `youtube/lessons.md` (400+ lines) on 2026-12-04, at the user's request ("apply everything you have
learned; keep learning after every video"). Read this before writing any script; tick every box before rendering.
When a new lesson lands in `lessons.md`, add or change the matching line here the same day.

## A. Pick (before writing)
- [ ] Copy what's working: run an outlier scan for the idea (vidIQ `instagram_tiktok_outlier_search` when there are
      credits; otherwise yt-dlp "this month, by views"). Write down 2+ winners and what exactly to borrow (hook shape,
      title pattern, length, frame-1 image, ending). Save in `research/`.
- [ ] Premise has a person (crush, mom, friend) + money/views/girls/survival, ideally all; wish fulfilment.
- [ ] Saturation: a proven family with an open exact framing is ideal (`research/series-*`, `shorts-batch-*`).

## B. Script
- [ ] **Standalone endings (user, 2026-12-20):** a standalone ends on its payoff/twist plus at most one short line,
      "What would you do?". Never 2 options, never "the most liked comment decides", never "Follow for Part 2": every
      extra second at the end is time to swipe away. Vote endings belong only to series parts.
- [ ] **A REAL STORY, not a 30-second sketch (user, 2026-12-16: "30-second videos with absolutely no story"; lockedin
      shrank 44 s -> 25 s and its views fell with it: oops 39 s 5,749, dad 37 s 2,545, steal 32 s 1,983, then 25-31 s
      at 1,700-1,900 or stalled; GHOST Part 1, 50 s, 16 lines, 5 places: 82K).** 45-60 s, 15-20 lines. "You" want
      something and someone is in the way; at least 3 escalating beats where things get worse before they get better;
      a secret the viewer knows by second 5; the crush is a person with her own want, not a prize; one moment of
      feeling (fear, embarrassment, loyalty) and an ending that pays off something planted. Test before voicing: tell
      the story in 3 sentences to someone; if it sounds like a gag or a stat, rewrite it.
- [ ] **Learn from every flop (user, 2026-12-16):** each Reel's 24 h verdict names what was different from the best
      Reel so far and changes ONE named thing in the next one. Growth means each Reel beats the last; if two in a row
      don't, stop and rethink the format, not the hook.
- [ ] Line 1 = the stake, under 2 s, ideally a dialogue line with conflict (our best opening: $100 Part 1). Never a
      narrator line explaining the premise: second 0 is the premise's best example happening; the text hook carries
      the rule (thoughts Short: ~40% left at 0:01 on TikTok).
- [ ] Seconds 3-6 keep the fight going (3 curves on 3 accounts, 2026-12-28/29: kidney1, texts1, auction all lose ~40-55% by second 5-6, then stay nearly flat): no jump back in time,
      no explaining, no neutral speaker; what the villain does to you is clear by second 3-5 (he need not shout it).
- [ ] Line 1 never sets the scene ("This morning...", "One day..."): it's the most shocking line (user, 2026-12-28).
- [ ] **Not always somebody screaming at somebody (user, 2027-01-01: "try starting with something different").** Choose a kind the last two videos of ALL channels did not use, loud and clear to hear but not shouted:
      (1) the proof in close-up (two baby bracelets, a hand with 4 fingers); (2) the impossible picture (your own photo on a coffin); (3) a secret act caught in the middle (someone swaps, hides, signs, cuts);
      (4) a friendly villain: a kind voice, a cruel deed in the same picture; (5) a whisper or a phone call you were not meant to hear; (6) your own calm line that shows your power; (7) something starts to count down or break.
      A shouted insult is the eighth kind, at most 1 video in 4.
- [ ] No rule line after the hook: show a second example in action (the rule line cost ~40%, lies Short).
- [ ] No promise line, no recap in the last third, fewest words on context.
- [ ] Dialogue first; introduce every character the first time; dialogue lines 2-8 words.
- [ ] A stakes scene: what losing costs a person we care about (series especially).
- [ ] **Stacked mini peaks** (user tip 2026-12-04, `short-form-story-arc` skill): open at ~70/100 (mid-story, never at
      zero), spike to ~90 within 5-10 s (a contrast, a contrarian take or a specific shocking number), a short release,
      then the next peak. Write the beat map with timestamps (from `estimate-timeline.py`) and flag any stretch over
      ~8 s with no new peak, and any setup line ("Every night, you...") that only explains. Valleys stay: they make
      peaks land; every peak must pay off. Check the real retention curve: put re-hooks just before the drops.
- [ ] One number climbs on screen at least 3 times.
- [ ] Frame-1 hook card = a big number + a flex, a DOLLAR amount when there is one ("$500,000 TO FILM WITH MY CRUSH",
      "I BOUGHT MOM A $250K HOUSE"); never the ending's twist. GHOST trial tests: number cards won 3x and 3.3x over no
      number; a money number beat a views number 3.4x (2026-12-08) With two dollar cards, "I + what I did + $" ("I SUED MY BULLY FOR
      $1,000,000") beat the event/crowd card ("$1,000,000 COURT CASE / THE WHOLE SCHOOL CAME") 5.3x (2026-12-09).
- [ ] Twist flips what the viewer believed AND raises the stakes; no boring twist.
- [ ] Ending: EVERY series part, Part 1 included, ends on two tempting, risky options (heart1, kidney1: 1,100+ comments; the user, 2026-12-27: "the two
      options at the end are very good, learn from them"); from Part 2 on "You voted ___" early. YouTube cuts: no vote words at all.
- [ ] The two options rule each other out (misterwhatif 2026-12-28): if a viewer can answer "both", rewrite one (app1: "sue him and then build a better one" got 12 likes, the options 3 and 2).
- [ ] **Each letter is said with its option (user, 2027-01-01):** "Option A: ... Or option B: ...?", never a lone "A or B?" at the end (the voice swallows the A: 4 of our 21 newest endings). Checked by `tts/letters.py`.
- [ ] Vote options keep the series going (user 2026-12-05): neither option may end the story early; each one opens
      a new problem or raises the stakes; for each, write down the next 2-3 parts. Only the last 1-2 parts may end it.
- [ ] The ending is SHORT (user 2026-12-05): the 2 options in a few words each, then "follow for Part N", then the video
      ends. ~5 s of voice, 20 words max. Details go on the on-screen vote boxes, not in the voice line. GHOST Part 2's
      12 s ending ("...in front of 5 million people. Mom too... Tonight.") was too long: that's where people click off.
      Hint 2026-12-30 (kidney2 + kidney3a, 2 curves): the last 4 s lose 11-18 points, from the middle of the narrator's options line on. Options line 4 s at most, both cards on screen from its first word, stop right after option B.
- [ ] Series Part N stands alone: stake first, then a ~4-line catch-up over action (Part 2 v1 lost new viewers).
- [ ] Length: Shorts 45-65 s; series parts 42-60 s (82M "Seed" parts are 42-49 s, kidney1 42.6 s; user, 2026-12-22: 45 to 60 seconds).
- [ ] Never "That's real"; name the source. Numbers the ear must catch get a spelled-out `say`.
- [ ] Don't end a line on a weak short word; emotional lines get a `say` with "!" / CAPS.
- [ ] No `act` on recurring characters. 3-6 `hit` lines in a Short.

- [ ] **The payoff beat (user feedback 2026-12-18, own2; every hidden-power / revenge / reveal story).** The reveal and
      the revenge ARE the video: plan them first, give them 6-10 s, and make them better than anything else in it.
      1. Show the reveal happen on screen, slowly: hold the face back (chair turn, mask, door), then a close-up on the
         hero's calm face, then a crash zoom on the villain.
      2. The villain PAYS before any mercy, even when the vote says "save him": his own insult said back to him
         word for word ("You said I can't afford her dinner. I sign your paycheck."), then visible humiliation
         (he drops what he holds, stammers, apologises or begs on his knees, others in the room see it).
      3. Every emotion the voice names, the picture shows (pale face, sweat, shaking hands, knees), never a word card
         doing the acting.
      4. Mercy (if voted) comes AFTER he has paid, and costs him something.
      5. Sound-off test: watch the payoff muted. If a stranger can't tell who won and how the villain feels, redo it.

## C. Picture
- [ ] Frame 1 = the payoff image already happening + a 3-5 word text hook on a solid box (+ PART badge); no setup.
      Whoever says line 1 is in the frame, big, and speaking (no gaping mouth, user 2027-01-01): the villain insulting you (kidney1, 454K; own1, 638K) or the crush. Older numbers for
      "the crush says line 1" (small samples, replaced as the default 2026-12-27): lockedin 2026-12-05/07:
      crush-first openings fake 1,553 and mall1 1,364 views; a stranger (choice 184), you on the floor (cringe 298) or
      you alone with a phone (balance ~190) all died at ~200. NOT the whole cause: `away` (crush-first, 2026-12-07 20:05
      UTC) also stopped at 198 views / 138 reach with a higher like rate (2.2%) and watch share (50%) than fake. Keep the
      rule as the default; the skip rate is the best early filter we know (F.1b); the API shows it.
- [ ] A new place every 6-8 s, a new shot every 1.5-3 s, each beat a different visual idea.
- [ ] Something CHANGES on screen in the first second (the money counter jumps, an object pops in). lockedin 2026-12-09:
      oops (+$10,000 at 0.7 s) 60% watch, 5,749 views; clock (same recipe, $37 and one hallway two-shot for 13 s) 27% watch, 147 views.
      CONFIRMED 2026-12-09 by `dad` (counter to $50,000 at 0.7 s, a new shot every line): 1,824 views / 58% watch at 2 h.
      3 for 3: `steal` (2026-12-10, prize to $100,000 at 0.7 s) 1,830 views / 57% watch at 2 h.
      4 for 4: `car` (2026-12-11, prize to $200,000 at 0.7 s) 1,693 views / 51% watch at 2 h.
      BROKEN once (4 of 5): `number` (2026-12-12, offer to $10,000 at 0.7 s) stalled at 258 views / 170 reach at 2 h with
      the best watch share yet (61%). The rule is needed but not enough: watch share does not decide the push.
      2026-12-14: 3 stalls in a row (number, drop, race) with 53-71% watch and a shrinking first batch (170, 127, 52 reach
      at 2 h): first read again at ~24 h. `race` had 121 views at 3 h and 1,735 at 24 h (a late push), so it was not
      the account. Rotate the layout so no look runs more than ~4 Reels in a row.
- [ ] Every shot readable with the sound off (labels with `Label` in screen space; `Tag` only inside `VFrame`).
- [ ] Vertical camera: wide shots keep the action between x ~650 and ~1300 (centre clamp ~1010 at z 1.5).
- [ ] No camera shake (user 2026-12-03). No emoji in on-screen text. No 4 people lined up: reveal them.
- [ ] Background people move and change expression; nobody frozen with an open mouth.
- [ ] Big words only for the hook, money and stakes; never over a face (top ~420 or a free area).
- [ ] No end card and no spoken outro question after the payoff (laugh: -25 points on YouTube at the outro line): the vote rides the last story shot; a small "+ Follow" pill near the vote (never over captions).
- [ ] Hype kit sounds (swoosh, riser, hit), soft. Title cards at scene changes only in 16:9 videos; in vertical films the page or shot change does that job (user, 2026-12-27/28: "a lot going on", fewer splash texts).

## D. Sound
- [ ] Upbeat 116 bpm bed; soft low effects only; `hf-check` under -40 dB; earshot foley low-passed.
- [ ] Pace 1.1x. Every Whisper WARNING goes to the user to listen.

## E. Check and ship
**NEVER SACRIFICE QUALITY (user rule, 2026-12-08).** Not for the daily rhythm, not for a time slot, not for anything.
A part that isn't the best it can be doesn't get posted: it gets fixed, even if that means posting late or skipping
a slot. GHOST lost about half its views with every rushed part (`research/ghost-decline-2026-12-08.md`).
Quality gate, every video, before ANY post (trial or main):
- [ ] Line 1 is the loudest and clearest line of the video, with no boom or music over it (`tts/mix.py` checks it and fails otherwise; user, 2026-12-28).
- [ ] Lip-sync: `tts/visemes.py` was run, its score is about 0.5 or more, and mouth frames were looked at against the words (closed on m/b/p and in silence, open on vowels).
- [ ] Script scored against the best video of its account (GHOST: Part 1) point by point: conflict or insult in
      line 1, the premise / secret on screen by ~5 s, the hook card's promise paid off in the first 10-15 s, a new
      beat every ~3 s, two escalations in the last 20 s, short ending. Worse on any point = rewrite before voicing.
- [ ] Cut every line that doesn't move the story (read each line and ask "would anyone notice if it was gone?").
- [ ] A series keeps its premise: the title's promise must still be what the part is about.
- [ ] Frames of EVERY HALF SECOND of the final render (a still every 4 s missed 10 mistakes, 2026-12-30): every character fully in frame, nothing overlapping,
      every shot obvious with the sound off, motion in every shot. Fix and re-render the changed part.
- [ ] Re-read the whole video once more as a viewer before posting: would I watch to the end? If not, fix it.
- [ ] Pretty different from everything already posted on this account, trials included: no shared scenes, voice recordings or script (heart2c was blocked as "already posted", 2026-12-27)
- [ ] Never upload a file that is already live as a trial as the follower post (likely unoriginal-content hit): graduate
      the trial in the app ("Share to profile", the user) or post a new cut.
- [ ] Trials: each a DIFFERENT video, or a version with several big changes at once (user, 2026-12-19/27; replaces "2 trials + 1 follower cut" of the same video). The profile
      post is always its own new cut. The daily post never waits on a tap from the user.
- [ ] Contact sheet every ~2.5 s; ask "where / who / what" for every tile; fix and re-check changed seconds.
- [ ] Render one at a time (a render + the voice chain together is slow); free disk first.
- [ ] Packaging with research: title scored (title.py), exactly 3 hashtags (user, 2026-12-12), caption linted (ig-caption), follow
      line in the caption, pinned A/B comments, cover frame = crush + money/stake.

- [ ] **eyes check (all channels, 2026-12-17, `research/eyes-study-own1-2026-12-17.md`):** `eyes index video/out/<name>.mp4`,
      then `eyes dna <id>` (if `eyes` is missing: `./scripts/setup.sh`). Target band, measured on the two hits (own1
      638K, GHOST Part 1 191K): 18-21 cuts/min, median shot 2.3-3.0 s, at most 25% of shots over 4 s, 150-170 words/min,
      first word at 0.0 s, a cut in the first 3 s, the last 10 s NOT static (stage the vote as moving beats). Outside the
      band = look at that part again. Paste the numbers into the episode's packaging.md.
- [ ] **Cold-stranger test (2026-12-17):** read the script as someone who never saw the account. Any line that needs an
      earlier part ("you voted", a name or debt from Part 4) is cut or explained in 3 words. own1 (needs nothing) got
      638K; GHOST Parts 6-11 (same kit, same edit pace, needed the backstory) got 4-29K.

## F. Learn after every video (the loop)
**Small numbers are noise (user, 2026-12-18), read this before every change below.** On a reel with a few hundred
views, percentages (watch %, likes/reach, saves) swing a lot from one viewer more or less: 1 like out of 127 reach is
0.8%, 3 likes would be 2.4%. Don't change a rule, a format or a working habit because of one small reel's percentages.
Under ~1,000 reach, judge mostly by the total views against our other posts, and call any cause a hypothesis, not a
finding. Change something only when the same pattern repeats across several posts, or on large-scale data (a reel with
tens of thousands of views, like own1's 386K reach). The 5% / 3.5% likes/reach lines in item 8 were measured at
4K-386K reach; they don't apply to a 200-reach reel.
0. Series accounts post daily (user 2026-12-08). **Posting time (slot test result, 2026-12-15, misterwhatif12):**
   post the main part at **12:00-14:00 UTC**; if the part isn't through the quality gate by 14:00, post at
   **18:00-20:00 UTC**; never between 22:00 and 09:00 UTC. Lifetime views by slot (one part each, so content is mixed
   in): Thu 12:00 2,920 (best), Wed 19:30 2,483, Tue 18:30 2,166, Sun 08:15 1,997, Sat 17:00 1,777, Mon 15:00 1,590
   (17 h, still growing), Fri 22:30 855 (worst, the only slot under half the others). Weak evidence: only the late-night
   slot is clearly bad. GHOST adds its own result here (its main posts mostly went out at ~19:20 UTC). **GHOST result (2026-12-15):** the follower cut went out at 19:20-19:35 UTC on 6 of 8 days and got 2,000-3,500 views at ~11 h whatever the part; the two late ones (22:01, 22:41 UTC) were not better, and 22:41 was the weakest (1,319 at 8 h). The big numbers come from the trial reels posted at 06:30-08:00 UTC to non-followers (Part 5: 40,590 at 10.7 h; Part 8: 12,293 at 12 h; Part 10: 8,144 at 12.7 h). Keep GHOST trials at 06:30-08:00 UTC and the follower cut at ~19:30 UTC; the slot matters far less than the part (Part 9's 50 s cut lost 80% of the trial views; Part 10's 41 s cut got them back). Log every post's
   views at 3 h / 12 h / 24 h in `research/posting-times-2026-12.md`.
1. At ~24 h and ~72 h, get the numbers (user screenshots or the API): views, skip rate, avg watch, retention curve,
   comments, follows.
1b. **Read the skip rate of EVERY Reel at 2-3 h, 24 h and 72 h (user rule, 2026-12-29, every channel)**: `scripts/reel-stats.py <posts log>`,
   log it next to the views. Ghost trials 2026-12-20 to 28 (21 of them, no blocked copies): with a skip rate under 30%, 14 of 15 passed 11,000 views;
   above 30%, all 6 stayed under 6,000. Under 30% is needed, not enough: own5 had 20.1% and 36,285 views, kidney1 23.8% and
   453,307. Over 30% = the first 3 seconds are the problem: change the opening before anything else. Compare trials with trials:
   Reels to followers ran at 35-65%. The rate moves in the first hours (kidney2: 19.8% -> 28.5% in 35 min).
   lockedin's normal posts don't follow it (2026-12-29, 15 Reels): the 8 stalled ones (under 500 views) had 20.8-39.3%, the 7 at 1,700-6,100 views 23.6-36%.
   Small samples (119-312 reached on the stalled ones); use the 30% line for trials only.
   **On normal Reels:** misterwhatif (all 23 finished, corrected 2026-12-29): lower skip goes with more views (Spearman -0.57), and nothing over 35% passed
   2,100 views; like rate is the stronger sign (+0.72: under 2.0% never passed 2,535). lockedin (15): no link, but its stalled ones reached very few people.
   So use 30% as a warning about the opening, not as a forecast.
1c. **Instagram's own order of what matters for reach** (app, Reel insights, "What impacts your views: rates are listed in order of importance to reach",
   user screenshot 2026-12-29): 1 skip rate, 2 share rate, 3 like rate, 4 save rate, 5 repost rate, 6 comment rate. So comments come LAST:
   vote endings bring comments, but a low skip rate, then shares and likes, matter more. Shares are our weakest one that counts (kidney2 0.4%).
   **User rule (2026-12-29, every channel): never write a moment "to get shared" that feels obvious, and don't overdo it. The quality of the
   video always comes first.** A share has to come from a scene the story needs anyway; if it only exists for the share, cut it. No "send this to a friend".
2. Map every drop on the curve to the line and the picture on screen at that second.
3. Name the cause in one sentence, write it in `lessons.md`, and change the matching rule here.
4. Re-run the outlier scan in the niche at least weekly; borrow one new working element per video.
5. The next video must visibly apply the newest rule.
7. (user, 2026-12-05) After every insights check: push only what's NEW (grep lessons/playbook/research first);
   a repeat finding gets at most a one-line "confirmed again" with its numbers, never a re-written lesson.
6. (from GHOST Part 1, 60K views + 859 follows on a new account, `research/ghost1-why-it-worked-2026-12-05.md`)
   End on a dilemma with an obvious 3-word answer; give the viewer a secret by second 5; line 1 opens on the secret or the cruelty (kinds of openings: section B); two escalations
   in the last 20 s; judge a reel at 12-24 h, not 1 h.
8. (2026-12-17, `research/eyes-study-own1-2026-12-17.md`) **Judge a trial by likes/reach at 2-3 h, not watch %.** Every
   trial kept 55-69% watch, hit or flop; likes/reach separated them: own1 6.5%, GHOST's best parts 3.6-5.3%, stalled
   parts 2.2-3.3%. 5%+ = it's working, continue it. Under 3.5% = the premise isn't landing with strangers: make a new
   Part 1. A follower cut of a viral trial still pays: own1's started weak (30 min: 5.9 s avg watch, "u alr did dat vid") but
   at 2 h had 20,855 views, 18.6 s avg watch, 6.4% likes/reach. Keep posting it; judge it at 2 h, not 30 min.
9. (2026-12-17) Niche read for titles (YouTube Shorts, this month, 156 videos): first-person titles ("My Crush…",
   "I…") median 74K vs 1.8K; one emoji helps; "Part N" in the TITLE goes with low medians (keep it in the video,
   test dropping it from YouTube titles); on YouTube the crush hits run 96-140 s.

- **End options that get comments (ghost, 2026-12-27):** A = expose/punish the villain who wronged you (2-3 words, one hot verb: "Expose Brett"), B = the noble or secret path that keeps the story going. A one-sided vote (heart1 411:15) is GOOD for comments: viewers pile on. heart1: 303 comments in 3 h.
