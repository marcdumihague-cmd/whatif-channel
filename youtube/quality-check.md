# Quality check: every video, every chat, every time

**User rule (2026-12-30): no video goes anywhere (trial, profile, YouTube, TikTok, the user's hands) before it has passed this check.** It holds what we learned from every video so far.
It isn't a list to tick off: every answer needs PROOF (a second, a line, a number). "Looks good" is not an answer. Quality beats the schedule: a video that isn't ready is posted later or never.

**A PASS is the minimum, not the goal (U, 2026-12-31): "I never want the mindset of this is good enough or it passes the rules. I want extra stuff that makes it better and different. If what is always done is the minimum, then nothing
will ever be great."** After every stage, and once more at the end (Z06), ask: **"Is there a way I can improve it?"** There nearly always is. For videos, do it straight away, without asking the user.

**Make the video WITH this list, don't only test it afterwards (U, 2026-12-30: "have this checklist in mind when starting to make a video and throughout the process").** A mistake avoided costs nothing, a mistake found
in the finished film costs a new render. So:
- **Before the idea:** run `python3 scripts/quality-check.py mistakes`: the questions our own videos failed most often. Keep those in mind the whole way.
- **Before each step, read the questions of that stage first**, then make it: stage 1 before choosing the idea, 2 before writing, 3 before voicing, 4 before drawing the first shot (P16: plan where the caption sits BEFORE placing a
  face), 6 before the title and caption.
- **After each step, answer them** from what you really made, before starting the next one.
- **AT THE END, GO THROUGH THE WHOLE LIST AGAIN ON THE FINISHED FILE (U, 2026-12-30: "don't remove the part of checking the checklist at the end also, that is vital").** Stage 1 to 7, top to bottom, with the final mp4 open;
  every earlier answer that no longer fits is rewritten. Using the list along the way never replaces this. Something changed after it? Then the end check is done again on the new file.

**How it works**
1. When you start a video: `python3 scripts/quality-check.py new <name> reel|short|long` makes `episodes/<name>/quality.md` with every question below that fits.
   reel = Instagram series part or trial; short = vertical cut for YouTube/TikTok; long = 16:9 or full-story YouTube video.
2. (A scorecard made before 2026-12-31 has no Z06 row: add `Z06★ | yes | ...` above its VERDICT.) Answer stage by stage, BEFORE going on: `ID | yes / fixed / n/a / no | proof`. **Stages 1-2 before a single line is voiced, stage 4 before the full render.** Fixing a script costs minutes, a film costs hours.
3. Check a stage: `python3 scripts/quality-check.py check <name> 2`. Check everything: `python3 scripts/quality-check.py check <name> video/out/<name>.mp4`. It measures the file, refuses missing answers
   and proof that is too short, and writes the verdict. **`scripts/ig-post.sh` refuses to post a file without a PASS, and a file that changed after its PASS.**
   **Write an answer only AFTER doing the check, never in advance, and never for something you didn't do.** (2026-12-30: ghost had written "looked at the whole new film again" before it was rendered. Looking for real then found
   2 more captions over mouths.) **Proof is what is IN THE PICTURE, never what the script or code meant to draw.** A question that was added after a PASS is answered by looking at the film again, not by reasoning. Couldn't check it? Write that; a PASS that isn't true is worse than no video. After a fix, stages 4 and 5 are answered again from the new file.
4. ★ = a knock-out question. One "no" on a ★ = fix it, no exceptions, no "n/a". A "no" without ★ may stay only with a reason that names what the viewer gains.
5. Go through it twice: first as the maker, then as **a stranger who is bored, has the sound off and a thumb on the screen**. Name every weak moment you find, however many there are (stage 7).
6. Whenever we learn something USEFUL, it goes into this list (last section). Nothing useful learned = nothing added. Old question proved wrong? Take it out.

(U) = the user said it, only the user can change it. (N) = our own numbers. (H) = hint from few people or outside videos: worth asking, not worth a "no".

**Not good enough: improve it or drop it? (U, 2026-12-30)** The goal is to filter out poorly made videos and improve them, so every video meets the standard. Not every video is worth the tokens; the chat that made it decides, without asking
the user. Never lower a grade's meaning or bend an answer to get a video through.
- **Improve** when the idea and the story hold up (stage 1 passes, G02 and G03 could reach 7) and the problem is in how it's made: captions, faces, a weak first line, a dull stretch, sound, a few redrawn shots.
- **Drop** when the idea itself fails: a stranger wouldn't care (I02), no real injustice (I05), a copy of what we have (I06), a hole that breaks the story (I11), or it needs a new script AND new pictures. Then a new Part 1 from the
  waiting list is the better use of the same work. Finished isn't a reason to keep it.
- **As many rounds as still make it clearly better (U, 2026-12-31; replaces "two rounds at most").** Stop only when the next change would no longer be seen or felt by a viewer. If two rounds went by and the IDEA is still what's
  weak, drop it or keep only the idea and start fresh.
- The next part of a series that works is worth more rounds than a new Part 1 nobody has seen.
- Dropped: write `DROPPED <date>: <why>` at the top of its `quality.md`, cross it out in `part1-waiting-list.md`, and put the reason in `lessons.md` if it's new, so nobody makes it again.

---
## 1. The idea (before writing)
- **I01 ★** Say the story in 3 sentences. Is it a story (someone wants something, someone stands in the way, it gets worse), not a gag or a statistic? (U; 30-second sketches killed three lockedin reels)
- **I02 ★** Would a stranger who never saw the account care within 5 seconds? What exactly makes them care? (N: own1 needs no backstory, 638K; Ghost Parts 6-11 needed it, 4-29K)
- **I03** Which two are in the premise: a person close to you, money, love, views, survival, public humiliation? (U)
- **I04** What does the viewer secretly wish for here (being proven right, being rich, being seen by the crush)? Who gives it to them, and when?
- **I05 ★** What is the injustice? Name the villain, his lie or cruelty, and why a normal person would be furious. (N: "you did something huge in secret + a liar takes the credit" passed 100K with 3 of 6 reels)
- **I06 ★** Is it really different from everything on this account and from what the other two chats are making? Compared with: waiting list, posts log, last 10 videos. (N: Instagram blocked heart2c as a copy, 5 views; the same template three times in 4 days fell from 27.8K to 4.1K)
- **I07** Is it somewhere real, with a real problem (hospital, job, school, family), rather than a superpower? (N: a grounded money event beat a superpower on the same account)
- **I08** What have similar videos done lately? Name 2 winners and the ONE thing borrowed from them. Never their characters, lines or look.
- **I09 ★ [reel]** Can this carry 6+ parts, or is it one great moment (mom at the drive-through: moment, no series)? Write one line for each of the next 3 parts. (U)
- **I12 ★ [reel]** What POWER does the main character have (rich, strong, the proof in his hand), and in which second does the viewer know he can win at any moment? Only feeling sorry for him = rewrite. (U)
- **I10** What are we testing with this video, and which number should move? One named thing. If the last video failed: what is different this time?
- **I11 ★** Logic: list every smart objection a viewer could make ("why didn't she just...?"). Where does the script answer each one? (N: kidney Part 3, two viewers asked why Ivy didn't give her own dad a kidney) Ask it about everyday tools too: his own phone, the police, a doctor, her parents (forgot1: "show her the photos on YOUR phone")

## 2. The script (before voicing)
**The first 5 seconds**
- **S01 ★** Read only line 1. Is it the most shocking, cruel or unbelievable sentence of the video? Which of the 8 kinds of opening is it (`playbook.md` B), and which kinds did the last two videos use? The same kind again, or a third scream in a row = write another one. (U 2027-01-01: "instead of always using the method of someone screaming at someone else")
- **S02 ★** No scene-setting ("This morning", "One day", "It's Monday"), no "imagine", no promise of what comes, no narrator explaining the premise. (U)
- **S03 ★** What does the viewer know after 1, 3 and 5 seconds? Write the three answers. What the villain does to you is clear by second 5 (he need not shout). (N: every curve loses most of its people before second 5-6) Does line 2 tell something NEW (a secret, a stake), or only what the picture already shows? When does the hero get his first hope: by second 10-12? (hint: dog2's curve, 2026-12-31)
- **S04** Seconds 3-6 keep the fight going: no jump back in time, no neutral speaker, no rule line. (N: rule line after the hook cost ~40%)
- **S05** Which question is open after 5 seconds, and at which second is it answered? Write it in the viewer's own words and mark it WHY ("why does he let her?"), WHEN ("when does he find out?") or NEITHER, **before posting**. Do line 1, line 2 or the title already tell how it ENDS? Then rewrite: they may tell the secret, never the outcome. (H, outside reel 2027-01-01. A "why?" alone proves nothing: 10 of our 13 openings with one stayed under 5,000 views)

**The story**
- **S06 ★** Put "but" or "so" between every two lines. Where only "and then" fits, rewrite. (H, two outside reels)
- **S07 ★** Beat map with seconds: hook, each peak, each breath, twist, ending. No stretch over ~8 seconds without something new; at least 3 steps where it gets worse. (N, U)
- **S08** One moment in the middle where the viewer believed the wrong thing and it snaps. Which second? (H)
- **S09** Two escalations in the last 20 seconds. (N: Ghost Part 1)
- **S10 ★** Read every line and ask: would anybody notice if it was gone? Cut those. No repeated information, no recap in the last third. (U) Part 2 and later: no narrator recap in seconds 2-8 either, put what a stranger must know into the villain's line or a picture (kidney3 and kidney4b both lost people there, 12-31 and 01-01).
- **S11 ★** The villain is hateful for what he DOES, the insult really hurts, and he isn't a copy of the villain in our other series. (U) **Put his drawing next to the villains of all 3 channels: other head, body AND clothes, not the same man in other colours (user, mask1).**
- **S12** Why does the lie work? One line makes it believable. Write every age at every date: do they add up? And which line answers "why doesn't he just tell / arrest / expose him?" (U, 2027-01-01: neck1's killer was grown up when he killed the mother, and 20 years later he married her little daughter) (N: "he says he's her boyfriend" was weak until one line explained it)
- **S13** The crush or victim is a person with her own want, not a prize. Everyone is introduced the first time they appear.
- **S14** One moment of real feeling (fear, shame, loyalty, love). Which line? Does somebody ACT on it, not only say it?
- **S15 ★** Reveal or revenge planned first: it happens on screen, slowly, 6-10 seconds; the villain PAYS (his own words back, visible humiliation) before any mercy. n/a only if this part has none. (U: "completely undramatic")
- **S16** An object planted early that comes back with a new meaning. Which one, which seconds?
- **S17** A number that climbs, falls or runs out (money, time, votes), if the story has one. At least 3 changes.
- **S18** No scene exists only "to be shared". No obvious bait. (U)

**The words**
- **S19** Mostly people talking to each other; the narrator only bridges. Dialogue lines 2-8 words, everything sayable in one breath. (U)
- **S20** A 12-year-old understands every line on first hearing. No word needs a dictionary.
- **S21** Each character sounds different: cover the names, can you still tell who speaks?
- **S22** Numbers are digits in `text` and spelled out in `say` where the ear must catch them. No line ends on a weak short word.
- **S23** 45-60 seconds for a reel, 15-20 lines (series parts from ~40 s are fine when nothing is missing). Longer only if every second earns it. (U)
- **S24** Never "That's real"; real facts name their study, and every fact has a source. No gag more than 2-3 times. (U)

**Series parts and endings**
- **S25 ★ [reel]** Part 2+: a new viewer gets the story in at most ~4 short lines, over action, after the stake. Read it as someone who missed every other part. n/a only for Part 1. (U)
- **S26 ★ [reel]** The part honours the last vote, shows it, and says so. Count: one vote per person. Real usernames only, no invented likes. n/a only for Part 1. (U)
- **S27 ★ [reel]** Two options: both tempting, both cost something, they rule each other out. Try to answer "both", "neither" and "C". What do people win with B? (N: "both" 714 of 1,148 votes on kidney1; "take nothing" from every third viewer on kidney 3; 22-0 and 16-0 votes when B promised nothing) The word "first" in an option is a hidden "both" (mop1) Does each option still make sense after what JUST happened? (N: mask1, the villain had recognised you one second before "next week he bets everything")
- **S28 ★ [reel]** For each option: the next 2-3 parts in one line each. Neither ends the story early. (U)
- **S29 [reel]** The ending is short: options in a few words, "Follow for Part N", over at most ~6 seconds and 20 words. The line is "Option A: ... Or option B: ...?", each letter in front of its own option, never a lone "A or B?". Read it out loud as someone who can't see the cards. (U, 2027-01-01)
- **S30 ★ [short] [long]** No word about voting, comments deciding or "you voted"; it ends on "Which one would you pick?" or "What would you do?". No reference to a part this channel doesn't have. (U)
- **S31** The title's and hook card's promise is paid off. In which second?

**Script against our best**
- **S32 ★** Put it next to the best video of this account (Ghost: kidney1, 454K; own1, 638K). First line, stakes by second 5, villain, twist, choice: on which point is ours weaker, and what did you change?

**The ending gets its own round (U, 2026-12-31: "The ending is horrible. The checklist has to be improved because it can't have let this video through", kidney4)**
- **S33 ★** Write THREE different endings before drawing one. What does the viewer FEEL at the very last picture (one word), and which line or picture makes them feel it? Why does the chosen one beat the other two? (U) Last part of a series: hold it next to kidney4b, the ending the user called "amazing": the villain trips over his own words, the hero gets the reward, spends it on his promise to her, and the title's secret closes between the two of them (five steps in `lessons.md`, 12-31; never the same scenes). Ask the last open question BEFORE the happy part: kidney4b lost 9 points there, because nothing was open any more (01-01).
- **S34 ★** The last third brings in nobody and nothing new that matters: who or what decides the ending was seen AND understood by the viewer long before. Name the second. (N: kidney4 gave the hero's heart to a girl nobody had met; she had only stood in the back of one shot)
- **S35 ★ [reel] [short]** The LAST part of a series: the two people it was about get their own last scene together (his last words, her face, at least 5 seconds), the secret of the title is paid off between THEM, and nobody laughs or cheers in the picture that remembers a death. n/a only if this isn't the last part. (U; kidney4: Ivy holds his hand for 2 seconds, then stands smiling next to his ghost)

## 3. Voice and sound
- **V01 ★** Every line was transcribed and matches; every WARNING was checked again. Which lines need the user's ear? (we can't listen) Write down the last line exactly as heard in the FINISHED file: are both letters there? (N: a swallowed "A" passed in debt1, jail1, blind1, will1; `check` now refuses it)
- **V02 ★** Line 1 is the loudest and clearest line, nothing over it. Paste the numbers from `tts/mix.py`. (U)
- **V03 ★** The first word starts within 0.3 seconds. (N: 0.8 s of silence in scholar1)
- **V04** The voices fit the characters: age, authority, cruelty. Would this voice annoy you after a minute? Measure every voice with a big part (Dad ~95 Hz, not 235; a mother ~200-220 Hz with small swings, not 284 with jumps to 434: the user found that one annoying). Two people who talk to each other don't sound alike. (U)
- **V05** Same character = same voice in every part. No `act` on recurring characters. (U)
- **V06** Emotional lines have "!" or a `say` that carries the feeling; no flat reading on the most important line.
- **V07** 150-190 words a minute, pauses only where they hurt. One real silence before the biggest moment.
- **V08 ★** Effects soft and low, `hf-check` under -40 dB, nothing beeping, ringing or piercing. (U)
- **V09** Music fits the mood, has its own chords (not those of the last video), and never covers a word.
- **V10** Every visible event has its sound (door, steps, heartbeat), and no sound without a picture. Proof = the film's own block in `tts/mix.py` (`grep '"<name>"' tts/mix.py`): without one it only has the default swoosh and hit. For film sounds (bark, splash, rip, pour, creak, gasp): `.venv-qwen/bin/earshot sounds`.

## 4. Picture (on stills, before the full render)
**The first frame**
- **P01 ★** Frame 0 as a picture on its own: big face, strong emotion, eyes open, mouth speaking. Would you stop scrolling? Look at 0, 0.1, 0.5, 1.0, 1.5 s.
- **P02 ★** The caption of line 1 is visible from frame 1, and a hook title of 3-5 words adds something the caption doesn't say. The whole title is ONE vibrant colour that stands out from what is behind it, never white; you see it in the first second. (U)
- **P03 ★** Can the title be misread next to THIS face? (N: "HE HAS MY KIDNEY" over Brett said the wrong man had it)
- **P04** Something changes in the first second (a cut, a hand, a number). (N: 4 of 5 lockedin reels)

**Clear for everyone**
- **P05 ★** Sound off: for every shot write where / who / what happens. Any answer that isn't obvious = redraw or label. (U)
- **P06 ★** One idea per shot, one person where possible, one overlay at a time. Count what moves or shouts in the busiest frame. (U: "a lot going on, hard to keep track of")
- **P07 ★** The eye lands on the right thing first. The set is paler or darker than the person; no sign, door or pattern fights with the face. (U + H)
- **P08** People and roles are clear: "YOU" is labelled early, similar-looking people are impossible to mix up, a parent looks a generation older than the child without sound (N: the mom in mop1 looked like a classmate), extras don't resemble the main cast.
- **P09** A new place opens with something that defines it. At least 3 places, a new one every 6-10 seconds.
- **P10** Every line has its picture: what the voice says is SHOWN happening, at that word, not told over a standing person. (U)
- **P11** Pointing hands, looks and props point at the thing the line is about.

**Drawn well**
- **P12 ★** Anatomy: arms not longer than the body, right number of hands and fingers, no rude gesture, nobody floating, heads not cut off, no blink on a key frame. (N: the only comment on one reel was "Why was his arm so long") Everything somebody carries is really IN a hand, from the first frame of the shot on (N: mask1, an envelope and a fan of money hung in the air next to him) **Fights and hands: look at every hit at 30 pictures a second: the glove touches on the SAME frame he reacts, moves in a straight line, the wrist stays in line with the forearm (user, mask1). Use `video/src/hq/fight.tsx`.** (H, 1 series: big gestures SNAP into the pose in ~5 pictures and hold it through the line, only cloth, breath and face still move; `research/best-fighter-study-2026-12-31.md`)
- **P13 ★** Emotion: **nobody has a wide-open mouth unless he is speaking (U, 2027-01-01: "very unnatural"); count the gaping faces in the whole film: 0, at most 1 that the story needs.** Shock and laughter are in the eyes, brows and body. Whoever listens has a closed mouth and open eyes on the key moment. Cover the caption; can you name each feeling from the face? Angry brows point down inside, sad ones up. No smile on a sad line.
- **P14** Continuity: same clothes, shoes, props and wounds as in the shot before; nobody wears the mark of something that hasn't happened yet; day and night fit.
- **P15** Text in the picture: spelled right, not mirrored, not cut off, no emoji, no real logos.
- **P16 ★** Nothing covers a face, eyes, mouth or the important object: captions, title, labels, vote cards, bursts. Labels don't touch captions. (U) Things held up count too (forgot1: a ticket over her eye for 2.5 s). Look at every LOWER panel first (N: 3 of 3
  finished films checked on 2026-12-30 had a caption, card or object over a mouth or eye there)
- **P17** Every text on screen has a job. Which one could go? Splash words few, small and never in the middle, except a real label. (U)
- **P18** Safe zones: nothing important in the top 200 px, the bottom 330 px or behind the buttons on the right. Name tags in a lower panel count too. (N: jail1 had 4 at y 1800, under the caption)
- **P19** Matte cartoon, clean lines, no gloss, no realism for its own sake. Would the user call it "too glossy" or "too dry"? (U)
- **P20** One or two colours that MEAN something, the same meaning all the way through.
- **P21** Light follows the story (pale = safe, dark = danger). At most one special light per shot; the big shadow or beam only once or twice. (H)

**Alive**
- **P22 ★** Nothing stands still: people breathe, react, do something; backgrounds have life with a reason. Nobody just blinks while the narrator talks. (U)
- **P23** Camera: a calm drift, the big move saved for the reveal. No shake. (U)
- **P24** Each cut has a reason (new speaker, new fact, reaction). The listener's REACTION is shown on every cruel or shocking line.
- **P25** The best shot of the video: which second? Is it on the most important line? If not, move it.
- **P26 [reel]** The vote shows faces and what each choice costs, moves, and stays on screen long enough to read twice.
- **P27** At each cut: is the next important thing where the viewer was already looking (speaker right -> next face right), unless the jump is meant as a shock? (H: `research/follow-the-dot-study-2027-01-01.md`) And watch the EDGES at the start and at the END of each camera move: does the push-in cut a face in half? Is a price tag or label still whole? (N: 6 shots in paint1 and mop1 had passed two earlier checks)
- **P28** A big word that leaves the screen, the hook title too: do its falling letters cross a face in the next shot? Take it away exactly on the cut (`{t < cut && <FX.Slam until={cut} />}`); ending it earlier only drops the letters on the face in the same shot.

- **P29** Everything small (a photo grid, a crowd, a picture on a phone or wall) opened at full size: does every face have its hair, eyes and mouth? (N: forgot1, Mia was bald in 1 of 9 photos)
- **P30** When the voice says somebody fell, ran, broke or hit something: is the PERSON in the picture doing it, not only the thing afterwards? (N: forgot1 showed a lonely bike)
- **P31 ★** Everything that belongs IN or ON a body sits in the right place, looked at in a full-size picture: heart = left side of the CHEST, kidney = lower back or side, wound, necklace, badge, bag. Also when the person is small, moves or lifts the arms. Give the second and where on the body it is. (U: "the girl's heart is in her stomach", kidney4, 40-45 s; a viewer asked the same within 25 minutes)
- **P32 ★** The LAST picture opened on its own, full size: is it as good as frame 0? One clear thing to look at, nobody half hidden behind somebody else, a set that isn't an empty white field, faces that fit the feeling of S33. (U, kidney4: four people in a row in a blank park, the hero hidden behind Ivy)
- **P33** A blow, throw, slap or fall: short swing (3-5 pictures), then a real HOLD (4+), then the answer of the room AFTER it, one thing after another or in its own shot? Quiet before it, the boom just after the picture? Does the free arm or head go the other way, is a dodge a gap you can SEE, and does the strong one move the least? No fight in it: n/a. When somebody hits a thing: do the 4 pictures before it show him in FRONT of it, not inside it, and does it crack before it bursts? (H: `research/calm-fighter-study-2027-01-01.md`, `one-hand-stop-study-2027-01-01.md` and `calm-king-fight-study-2027-01-01.md`, 3 videos; the 4 pictures: N, our own wall test)
- **P38 ★** Learned: which scenes of this video are in `youtube/learned.md`? One by one: which guide and example did you START from, what did you take, in which second do we see it? "I read it" is not an answer. (U, 2027-01-02: "everything you learned in the past you just forget")
- **P39 ★** Ours next to the example of the guide, the same moments, large (fights: `CalmFight`). What is weaker in ours? It has to be at least as good. (U) No such scene: n/a.
- **P34 ★** Body check in every shot, large: wrist straight on the forearm, glove or fist smaller than the head, arm straight at the end of a punch, legs that belong to the body (no doll sitting on the floor), standing firmly with the weight on a foot? (U, 2027-01-02, all five were wrong in coach1)
- **P36 ★** "What is holding this up?" asked for head, both arms, both hands, back and legs of every person (`youtube/body-guide.md`). Nothing in the air without a reason, no square elbows, no two arms that mirror each other; who is out cold or asleep lies with everything on the floor. (U, 2027-01-02: "How do you not think when you make the videos?")
- **P37 ★** Everybody who falls goes joint by joint (knees, hips, shoulder, head), looked at picture by picture; not "like a stick"? Nobody falls: n/a. (U)
- **P35 ★** A fight follows `youtube/fight-guide.md` part 3: several different blows, each answered, the danger shown, then the turn? One charge and one stop is "anticlimactic" (U). No fight: n/a.

## 5. The finished file (watch all of it)
- **F01 ★** Frames of EVERY half second of the final file were looked at, in order, all of them. Write down each problem with its second. (N: this found 10 mistakes that a still every 4 s had missed)
- **F11 ★** The BODY list (made by `look`, one row every 2 seconds and the last picture): for each person where each hand is AND why, and what carries the weight. The script refuses empty rows. Write it from the large picture, not from the code. (U, 2027-01-02: "The checklist is obviously not good enough")
- **F02 ★** Every page change and transition looked at closely: nothing half-drawn, no empty panel longer than a blink, no leftover word.
- **F03 ★** Mouths: strips of 10 pictures a second for at least 3 speaking moments against the words: closed on m/b/p and in silence, open on vowels. Lip score 0.5 or more. (U)
- **F04** Captions word by word with the voice, two lines at most, readable on light and dark.
- **F05 ★** Watched once more without sound: can you retell the story? Once more reading only the words: does it still make sense?
- **F06** Rhythm: shots mostly 1.5-3 s, none over 5 s without a change. Compare with `eyes dna` or `scripts/study-video.sh` numbers of our best one.
- **F07** The last 3 seconds: no dead time after the last word, no static card, and the end can run into the start.
- **F08 ★** It isn't a file that was already posted, on any account, trial or not. For a new cut: which things are different (opening, title, lines, drawing, music)? Lay both films side by side at the same seconds and compare the voice files with md5sum. (N: kidney3 reused 10 of 12 recordings)
- **F09** Fixed something? Then the WHOLE file was looked at again, not only the fixed second.
- **F10 ★** The LOOK list is filled in from BIG pictures (`python3 scripts/quality-check.py look <name> <video.mp4>`: at most 8 pictures a page, 1 a second, 2 a second in the last 12 seconds). For every second write what you SEE, as if you never read the script: who, where each hand and object is, which feeling is on each face. Then: does that fit the words beside it? Never judge a drawing from a small overview grid. (N: kidney4 had "the heart on her chest shows it" as proof; it was written from the plan, seen only 200 px wide, and false)

## 6. Packaging
- **K01 ★** Caption: the first line is a hook that works alone (~100 characters), true to the video, no spoiler of the twist.
- **K02 ★** Exactly 3 hashtags, never #pov. Instagram/TikTok `#animation #crush #storytime`, YouTube `#shorts #animation #crush`. (U)
- **K03 [reel]** Both options and "Follow for Part N" in the caption, and two separate option comments ready, 2-6 words each, a hot verb first.
- **K04** Title: ONE short continuous sentence, no full stop in it or after it, understood in one glance, also as the title on the picture. (U) [short] [long]: under 60 characters, first person or the searched phrase, the stake in the first 40. Where does each choice come from (research, our own numbers)? (U)
- **K05 ★ [long]** Thumbnail at phone size: a MOMENT, not a pose; 1-2 big faces with one clear feeling, the object with the secret, 0-4 words that aren't in the title. Compared next to 5 current winners. (U, N: a posed one got 1 click in 125)
- **K06 [short] [long]** Description, tags and best time to post in Spain time, everything ready to copy. TikTok as one block. (U)
- **K07** Right channel, right order: this account has all earlier parts, and the previous one is up. (U)
- **K08** Time: not within an hour of another trial, never 22:00-06:00 UTC. The user's yes for a Ghost profile post. (U)

## 6b. Only for long videos
- **L01 ★ [long]** The series is finished, and the whole story is in it. (U)
- **L02 [long]** The first 30 seconds show the strongest conflict of the WHOLE story, not Part 1's beginning.
- **L03 [long]** No "Part 3", no recaps, no votes, no doubled scenes left from the short parts. It feels like one film. (U)
- **L04 [long]** Something new every 60-90 seconds: a twist, a place, a gain or a loss. Which minute is the weakest, and what was done about it?
- **L05 [long]** Rebuilt for 16:9: cards, letters and phones don't sit on faces, no empty sides, no vertical picture in the middle.
- **L06 [long]** Chapters from the real timeline, first at 0:00. The whole film watched at 2 pictures a second.
- **L07 [long]** The ending pays off the first scene, then one question to the viewer.

## 7. The verdict
Grade 1-10 against our best video, with the second where it is weakest. **Under 7 = fix it before posting.** Be stricter than you like: the viewers are.
- **G01 ★** First 3 seconds
- **G02 ★** Story: I want to know what happens next, all the way
- **G03 ★** Villain and injustice: I'm angry
- **G04 ★** Feeling: something touches me
- **G05 ★** Easy to follow, also without sound
- **G06 ★** Drawing: faces, bodies, light, colours
- **G07 ★** Movement and rhythm: never boring
- **G08 ★** Voice, sound, mouths
- **G09 ★** Ending: I want to comment or see the next part
- **G10 ★** New: nothing on our accounts looks or feels like this one
- **G11 ★** The last 10 seconds alone, as if you only saw those: would you tell somebody about this ending? (kidney4's ending got a 9 from us and "horrible" from the user)
- **Z01 ★** Every weak moment with its second, and what was done about each one. No fixed number: stop looking when there are no more, not after three.
- **Z02 ★** What got better BECAUSE of this check? (nothing = do stage 5 again)
- **Z03 ★** The honest question: would I send this to the user as the best we can do right now? Why?
- **Z05** Did this video teach us something that makes the NEXT videos better, and that isn't in this list yet? Then add it on `main` and name it here. If not, answer `n/a | nothing new this time`: that is a good answer. Never add something just to have added something. (U, 2026-12-30: "when something new is added, it has to be useful and it has to add value")
  of the video depends on it")
- **Z04** Made by lockedin or misterwhatif: Ghost looked at the finished file too, before the trial. Made by Ghost: a second look with fresh eyes, at least one task later.
- **Z06 ★** **"Is there a way I can improve it?"** (U, 2026-12-31) Asked last, and then again, and again. **No number, no minimum, no maximum:** 10 improvements if it needs 10, 1 if it needs 1, 0 if you looked hard and there is none. "I want to go
  overboard." How: watch the whole finished file, ask "what could take THIS video from 300,000 views to a million?", make every idea that really makes it better, watch the new file, ask again. A round that found something is never the last round:
  stop only when a fresh look at the newest file finds nothing that would make it better. Never stop because enough ideas were done, and never add something that doesn't help only to have added it. Write down every idea (second + what), made or
  why not, and what the last look found. Good ideas that don't fit this video go on the shelf in `youtube/extras.md`; every extra that was made gets a line there too.
- **Z07 ★** **The mean comments.** Watch the finished film as somebody who wants to make fun of it and write the 5 comments he would post, at least 2 about the ending and 1 about a body or an object. Each one: fixed (what changed) or not true (which second shows it). (U; kidney4 got "Why was her heart in her stomach?" and "What a bad ending" from strangers within 30 minutes: both could be found by asking)

---
## After posting (not needed for the PASS, but the video isn't done without it)
1. Comments: hours 0-2 all, hours 2-5 some, next day some. Read them for logic holes and invented options.
2. `scripts/reel-stats.py` at 2-3 h, 24 h and 72 h: skip rate, views, reach, watch, likes, saves. What matters most, from 40 finished trials and 1.5 million people: likes per person reached (+0.65), seconds
   watched (+0.51), saves (+0.49), skip rate (-0.40). 5%+ likes = it works; over 30% skip on a trial = the opening is the problem. The 2-3 h numbers are only a first sign.
3. Compare the grades above with the numbers. Did we give a 9 to something people left? Then our eye was wrong: write down why, and change the question.
4. Small numbers are noise: under ~1,000 people reached it's a guess; judge a retention graph from ~500 viewers on.

## Keeping this list good (user, 2026-12-30; the last message wins)
**Update it as often as there is something useful, with as much useful new information as possible. Adding something after every video is NOT required.** (U: "I do not want unuseful or damaging information and rules on there added just to have something added.")
Look for something to learn after every studied video, every result and every mistake. It goes in only if ALL of these are true:
- **It would change what we do:** it would have prevented a real mistake, or made a real video better. Name that video and second.
- **It is new:** no question here says it already. An example that makes an old question sharper is worth more than a new question.
- **It is true as far as we know:** (N) with the number of people and videos, or (H) for a hint. One small test is never a rule.
- **It does no harm:** it doesn't contradict the user or a bigger test, and it doesn't make good videos all look the same.
In doubt: write it in `youtube/lessons.md` and wait until it is seen again.

Taking out is just as useful: a hint our own videos disprove, a question that never found anything in 10 videos, two questions that say the same. A list nobody reads carefully protects nothing.
New IDs go at the end of their stage; never reuse an old ID. Change it on `main`, add a line below, then go through `youtube/keep-updated.md`.

| Date | Chat | Learned from | What changed |
|---|---|---|---|
| 2027-01-01 | ghost | debt1, passed; the user heard "...while he sleeps? or B?": the A was 0.09 s of silence | S29 letter in front of its option, V01 last line as heard; `voice.py` and `check` now refuse a missing letter |
| 2026-12-31 | ghost | kidney4, passed with a 9 for its ending; the user: "The ending is horrible" | S33-S35 the ending, P31 things on a body, P32 the last picture, F10 + `look` (big pictures, what you SEE for every second, the tool refuses a PASS without it), G11, Z07 mean comments. Every PASS from before is open again |
| 2026-12-31 | lockedin | mask1 through the new questions: the big pictures showed 11 things a PASS had missed, S27 + S33 a hole in the vote | S27: does the option make sense after what just happened; P12: things carried are held |
| 2026-12-30 | ghost | everything so far: lessons.md, the playbook, 40 finished trials, 4 studied videos, the user's feedback | first version |
| 2026-12-30 | misterwhatif | mop1 and paint1, both already called finished | S25/S26 can be n/a in Part 1; "first" = hidden "both" (S27); P27 edges of a camera move; P28 falling letters |
| 2026-12-30 | ghost | first use: jail1, kidney3, forgot1 (lockedin), all "finished" | made WITH the list from the first idea on, `mistakes`, Z05 (user); improve or drop (user); answers only after looking; P16 lower panels; P13 listeners' mouths and eyes |
| 2026-12-31 | ghost | the user: "there should be no minimum or maximum... I want to go overboard" | Z06 without a number (it asked for 3 ideas for one hour: a quota becomes the new "enough"); Z01 and I11 lost their "3" too; `extras.md` |
| 2026-12-31 | ghost | the user: "I don't want you doing enough, I want you doing the best possible" | Z06, a PASS is the minimum, no more limit of two rounds; the gate also refuses an older PASS without Z06 |
| 2027-01-01 | lockedin | a tips reel about first lines, checked against 18 of our own trials | S05: the question in the viewer's words, WHY / WHEN / NEITHER, and no ending given away |
| 2026-12-30 | lockedin | forgot1, called finished before; 11 fixes in 2 rounds | I11 everyday tools; P16 things held up; P29 small pictures; P30 the person is in the action |
