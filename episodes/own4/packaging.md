# Packaging: "My Crush's Dad Doesn't Know I Own His Company" (Part 4)

Part 3's vote (2026-12-20 06:20 UTC): **A "go on TV and tell your side" 1,008** (trial comment 791 + follower comment 217)
vs B "find Ella first" 221 (125 + 96). Comments: "find ella and get puh" (88 likes), "go on tv with Ella" (24 + 5),
"tell them about the inheritance" (9). Strangers and followers agree this time. Used: Ella comes to the TV studio and
the inheritance is the question the host asks.
No vidIQ (user rule 2026-12-16): choices come from our own results (own1-own3).

## The payoff (playbook B) and the curve lessons (2026-12-20)
1. Frame 1: live TV, Dad on his feet pointing at you ("He's a thief!"), the host recoils, you sit there smug. Card
   "I EXPOSED HER DAD / ON LIVE TV" (consequence card, 3x the action card in GHOST Part 2's test).
2. Recap in 2 lines over action (curve lesson: own3's 10 s recap block was a step down): yesterday's firing with his
   name falling off the door, then the vote card over you walking to the set.
3. He gets taller first: "Ask him. He's a broke kid in a borrowed suit." and the audience laughs at you.
4. He pays, shown: his own voice on the big screen ("Date him. Or we lose the house.", the clip Ella recorded), his
   face drains in close-up, 2.4 -> 3.0 million heard it, the audience gasps, the host turns on him ("You used your own
   daughter? For money?"), Ella stands up in the audience with her phone ("It's true, Dad. I recorded you."), his
   Part 1 insult on a card, "She was never for sale.", the chyron flips to DAD USED HIS OWN DAUGHTER, the audience boos
   and he walks off his own interview. No mercy in this part.
5. New problem (both options lead on): backstage, your grandpa's son: "That will is fake. The company is mine." The
   counter drops to $0. A: fight him in court (a trial arc, the will, the "sue him" comments) / B: ask her dad for help
   (the enemy who knows the company from inside: a forced alliance, Ella in the middle).
6. Ending: a 2.5 s spoken vote line, options on screen over the last story shot (curve lesson: the spoken vote line was
   a cliff on own1-own3).
New kit pieces in `video/src/o4/Short.tsx`: talk-show set with a big screen (chyron / phone clip / new chyron),
host desk and guest sofa, a studio audience that reacts (laugh / shocked / angry, Ella standing in the front row),
backstage corridor with the ON AIR light.

## Cuts
- Trial `video/out/own4.mp4`: "I EXPOSED HER DAD / ON LIVE TV".
- Follower `video/out/own4f.mp4`: "YOU VOTED: GO ON TV / SO I DID".

## Instagram caption (both cuts)
```
Her dad called me a thief on live TV. So I played what he said to his daughter 📺 Part 4
A or B? Vote in the comments 👇 Follow for Part 5 🔥
#animation #crush #storytime
```
Option comments (pin both): "A: fight him in court ⚖️" / "B: ask her dad for help 🤝".

## Quality gate
- Stills of every second checked. Fixes before render: the frame was too tight (TV screen text and you cut off at the
  right edge): screen shrunk to x 752-1158, cast spaced 770/960/1140 at 0.92 scale, audience kept inside x 720-1200;
  desk text sat under the captions (removed); the money counter showed decimals (rounded); NEVER FOR SALE overlapped
  the screen chyron (moved to top 1250); the dad's walk-off was too fast to read (380 px, not 560).
- eyes (final trial render): 23.7 cuts/min, median shot 2.05 s, 1 cut in the first 3 s, 168 words/min, first word at
  0.0 s, 53.2 s, 16 lines, 6 hits. Inside the band except cuts/min (fast, like own2/own3: fine for a payoff part).
