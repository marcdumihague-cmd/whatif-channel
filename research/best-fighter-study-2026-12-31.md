# "Secretly the best fighter alive": how a boxing series moves its people (2026-12-31, lockedin)

**User:** "Reverse engineer these videos and learn from every possible aspect of it. One thing I don't want you to miss is the movement of the people... study everything: the movement, the picture, the animation."
Kind: A (competitor series) + C (showcase). Two phone recordings of a TikTok series, about 7:45 in all: Part 1 whole, the end of Part 3, Part 4 whole, the start of Part 5. **Not seen: Part 2, the start of Part 3, the views (hidden).**
Everything here is a HINT: 1 series, 1 maker. All sheets looked at (2 pictures a second), 18 movements in strips of 12-30 pictures a second.

## Numbers
| | Likes | Comments | Saves | Shares | Age | Saves per 100 likes |
|---|---|---|---|---|---|---|
| Part 1 (~2:15) | 25.9K | 14 | 1,493 | 176 | 2 days | 5.8 |
| Part 3 | 14.3K | 40 | 1,297 | 59 | 2 days | 9.1 |
| Part 4 (~2:37) | 2,304 | 3 | 124 | 7 | 1 day | 5.4 |
| Part 5 | 2,830 | 2 | 91 | 12 | 1 day | 3.2 |

- Hardly any comments: no vote, no question. Ours get their comments from the vote, so we keep that. Later parts have far fewer likes, but they are a day younger: not a fair comparison yet.
- Cuts: Part 1 53 a minute, typical 1.0 s, longest 3.3 s; Parts 3-5 58 a minute, typical 0.8 s, longest 4.3 s. Camera still 16-20% of the time.
- 24 new pictures a second, and every one is new (not "on twos"). Ours is 30.

## Movement (the main question)
**The pattern in nearly every action: strong pose -> small move the other way -> 2-5 very fast pictures -> strong pose HELD with only a tiny drift.** Ours glides for about 0.5 s and never holds.

| Action | What happens, picture by picture |
|---|---|
| Punch, wide | Cut in the MIDDLE of the wind-up. 5 pictures: front foot planted, chest turns, shoulders cross. Contact held 3 pictures in which the whole image becomes two flat colours. Then the glove goes on across his own body and the chest keeps turning ~10 pictures |
| The one who is hit | Nothing before contact. Head on picture 1, chest 2-4, arms fly forward and up 5-8, hips and knees 9-10; the feet stay longest, then slide or leave the floor |
| Heel-to-fist punch | ~0.25 s set-up. A white line runs heel, knee, hip, shoulder, elbow, glove in ~10 pictures, and each part moves when the line reaches it: the heel lifts first, the arm last and only a little |
| Missed punch | The weight carries him on: the back leg swings off the floor, he turns almost all the way round and ends with his back to the hero. The hero only bends back from the knees, hands low, then straightens up in 4 pictures and STANDS |
| Duck | 3 pictures down, chin to the knees, the head leads; held while the glove passes; up in 2-3 |
| Glove in the face, close | Glove covers the head for ~7 pictures, the camera shakes, the scarf arrives 3 pictures later, then the glove slides away and the same eyes are still there |
| Stiff faint | From the heels like a plank: 0.27 s for the first 15 degrees, floor at 0.55 s, one small bounce, arms last. The other man hops from the shock |
| Knees give way | Pose held 0.4 s, knees fold first, then the bottom, head and scarf last |
| Asleep on his feet | The bottom hangs, arms dangle from the shoulders, the head nods, small steps to keep balance |
| Walk (feet) | ~0.43 s a step. The heel lands first, the sole rolls down in 2 pictures, the back heel peels off while the toe stays; the body is highest over the standing leg |
| Counting, pointing | Arm UP first (2 pictures), into the pose in 1, still ~0.5 s |
| Talking | One clear pose for the whole line (leaning on the rope, hat held out). Only the mouth, brows and a small nod on the loud word move. The free hand hangs loose over the rope |
| Throwing something | The arm sweeps, the hand turns over LAST, then stays stretched out |

**Wrist:** straight in line with the forearm in every punch. In talking it bends only when the arm rests on something or lets go. It is never the first thing to move.
**Cloth:** the scarf arrives 3-6 pictures after the body and is often the only thing moving in a held pose. That is why a hold never looks frozen.
**The world answers:** ropes swing, chairs jump, hats fall, the referee flinches, dust. A hit is mostly told by everything around it.

## Picture
- Two tones per colour with one hard shadow edge; thick outline on people, soft crowd without outline; grain and dark corners; warm brown arena, blue-violet night, green office. One colour per person, and it is always the same.
- Real space: the camera sits on the floor behind a shoe, looks between two legs, over a shoulder, through the ropes, straight down. Something big and close in front of the lens nearly everywhere.
- **Time stops = the colour goes.** Before a punch the world turns grey, only the red line of the punch and his scarf stay red. Then everything is back in colour at once.
- **The invisible drawn:** every punch leaves a red line; after 30 punches the ring is full of them, so you SEE how good he is. Facts are chalk figures on the floor, instructions are red words in the air.

## Story
- **Engine:** he wants something normal, but the bet turns it round (he has to LOSE a fight he is winning), and a plain thing shown earlier solves it (the ring that can be wound smaller, the two-finger punch, the ticket).
- Power from second 1, and it is his problem: the best fighter alive has to lose 1,000 times. Fits the user's rule of 2026-12-31 (a hero with power).
- First line: "This punch is going to miss you. You can't let that happen." Clear, short, upside down. The last line of Part 1 runs into it.
- **The villain has a code:** he always pays. So his offer is a good one, and that is the danger. He gets a reason in Part 3.
- People from the crowd come back with their own small joke (3 of them). The referee has to look up the rule for what never happened before.
- Long stretches without a word during the fights.

## Next to our mask1
He flew ~5 pictures before the glove, the fist drew a loop, the wrist folded ~90 degrees, hips and feet stood still, no held contact, all parts arrived almost together (0.46-0.62 s).

## Tried the same day: the punch in our own kit
`video/src/hq/fight.tsx` (`punch`, `hurt`, `twist`, `shove`) and `move: "punch" | "hit" | "snap"` on any pose in `hq/body.tsx`. Test film: `hq/fighttest.tsx` (old and new under each other). Looked at every picture:
the fist flies straight and lands on the exact frame, the wrist stays within 10 degrees, heel, hip, chest, arm go one after another, the head of the other one goes first, and there is a held contact. Old films do not change
(6 stills of mask1 before and after: identical files). Not proven on views, and I can't watch it run: the user judges the motion.

## Tests for our next videos
| What | Our version | Number that should move |
|---|---|---|
| 1. The new punch, contact held 3 pictures | `fight.ts` + `ImpactFrame` on the same second | seconds watched around the fight; no comment about the movement |
| 2. Snap and hold | `move: "snap"` for gestures, then hold the pose through the line | seconds watched |
| 3. World turns grey, one thing keeps its colour, before the big moment | once per video | the curve at that second |
| 4. Cut into the middle of an action | first shot starts with the arm already moving | skip rate |
| 5. The invisible drawn (his skill, the danger, the lie) | one mark that stays and piles up | shares |
| 6. The goal upside down: a hero with power who may NOT use it | next Part 1 idea | likes per person reached |
| 7. A villain who keeps his word | his offer is truly tempting | comments (A and B close together) |

## What we don't take
Hero, scarf, ball head, the lines, boxing for lost bets, the title. The 16:9 window in a vertical video (the user wants a full screen). Almost no comments: we keep the vote. 58 cuts a minute: only in a fight.
