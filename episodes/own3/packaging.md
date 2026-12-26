# Packaging: "My Crush's Dad Doesn't Know I Own His Company" (Part 3)

Part 2's vote (2026-12-19 06:21 UTC): **B "fire her dad for real, in front of her" 761** (690 trial + 71 followers) vs
A "tell her everything" 551 (301 + 250). Followers alone leaned A; the trial audience (cold strangers) wanted revenge.
No vidIQ (user rule 2026-12-16): choices come from our own results (own1, own2).

## Why this part is built around the payoff (user feedback on own2, playbook B "The payoff beat")
own2's reveal failed: the reveal wasn't shown, he paid nothing, "his face goes white" was said over an unchanged face.
Part 3 is the revenge, so every beat of it is on screen, slowly, in front of witnesses:
1. Frame 1: Dad on his knees in the middle of the office, face drained, phones up all around, you standing over him.
   Hook card "I FIRED MY CRUSH'S DAD / IN FRONT OF HER".
2. He gets taller first (setup = bigger fall): struts in, "Nobody can touch me", screws his name onto the corner office.
3. His Part 1 insult comes back word for word on a card ("Kid, you can't even afford her dinner."), then
   "I can. I just can't afford you. You're fired." (3 hits).
4. He pays, shown: a white flash, his skin drains to grey in close-up, the crowd turns shocked, security takes his badge,
   his name plate falls off the door, he kneels to Ella, she says "You used me, Dad" and turns her back, he walks out
   with a box past 400 phones. No mercy in this part.
5. New problem (both options lead on): that night he's on the news: "Ask him where his money really came from."
   A: go on TV and tell your side (fame, the money question, Ella sees it) / B: find Ella first (she's hurt you hid
   it; the news hunts you both).
New kit pieces, in `video/src/o3/Short.tsx`: KNEEL pose, `pale()` skin drain, `Office` set with a falling name plate,
badge, box, security guard, TV news screen.

## Cuts
- Trial `video/out/own3.mp4`: "I FIRED MY CRUSH'S DAD / IN FRONT OF HER".
- Follower `video/out/own3f.mp4`: "YOU VOTED: FIRE HIM / SO I DID".
- Trial as soon as it passes the quality gate (own1/own2's 06:30-08:00 UTC slot is gone today: quality first); follower
  cut ~19:30 UTC.

## Instagram caption (both cuts)
```
Her dad called me broke. So I fired him in front of 400 people 💸 Part 3
A or B? Vote in the comments 👇 Follow for Part 4 🔥
#animation #crush #storytime
```
Option comments (pin both): "A: go on TV and tell your side 📺" / "B: find Ella first 🏃".

## Quality gate (2026-12-19)
- Stills of every second checked; four fixes before render: (1) the crowd stood outside the vertical frame, so "in front of
  everyone" and "400 phones" showed nobody; (2) the name plate sat on a far layer and drifted off screen; (3) the kit
  camera clamps x to <= 1920 - 960/zoom, so anything placed right of ~x 1070-1250 can't be reached (door moved to
  x 1000-1250); (4) frame 1 was a face close-up, now a wide shot of him kneeling with the crowd. Big words moved off faces.
- First render showed a cut-off wall sign reading "ORS" by the counter in every office shot: removed, re-rendered.
- eyes (first render, same cuts): 26.4 cuts/min (band 18-21: fast, like own2's 22.8, fine for a payoff part), median
  shot 2.02 s, 3.6% of shots over 4 s (longest 4.1 s), 175 words/min, first word at 0.0 s, 1 cut in the first 3 s,
  last 10 s at 24 cuts/min. 61.4 s, 19 lines, 4 hits.
- Playbook C read again before the final render (skipped while building): removed camera shake (hook + "fired"; banned
  2026-12-03), put Ella in frame 1 (the card says "IN FRONT OF HER"), crowd laughs as he walks out (was one frozen
  open-mouth face for 20 s). The camera clamp in fix (3) was already logged 2026-12-03/04: rediscovered because the
  checklist was read after building, not before.
