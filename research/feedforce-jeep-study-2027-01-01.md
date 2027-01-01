# Study: the toy jeep that becomes a film in 10 steps (feedforce.ai, sent by the user 2027-01-01)

Sent without a comment, so everything was studied. Kind: B (tips) + C (showcase). Instagram recording, 62.5 s, the last words are cut off. Only our own words and numbers here.
**Hard facts:** 6,543 likes, 595 comments, 2,041 shares, 211 reposts (one share for every 3 likes); saves, views and age not visible. "AI content" label. -14.4 LUFS. A new picture state every ~3-4 s, the camera never stands still.
**What they sell:** making videos for brands ("comment FEEDFORCE"). Their views and "10 prompts" are claims, nothing in the video proves them. We did not comment.

## The 10 tips: don't say "make it realistic", name the thing that is missing
They are words for real 3D. We draw flat with code, and **more realistic is not our goal** (user). So: the idea behind each, in cartoon form.

| # | Their word | What it does there | Do we have it? | Cartoon version |
|---|---|---|---|---|
| 1 | Procedural geometry | the block car gets a roll cage, seats, lamps, tyres | yes, detailed sets | a thing seen close needs 3-5 parts people know it by |
| 2 | GPU instancing | 12,000 plants from 10 | partly: crowds and leaves repeat | never copy the same shape: size, angle and shade a little different each time |
| 3 | PBR materials | mud, rust, worn paint | no | dirt tells a story: a patch, a dent, one old and one new shoe; flat shapes, no shine |
| 4 | Planar reflections | the puddle mirrors the car | **no** | **tried, see below: the puddle shows the truth** |
| 5 | Inverse kinematics | hands hold the bar instead of sticking out | yes (hands follow the wrist; P12 "things carried are held") | nothing new |
| 6 | Particles | mud and water fly at the bumps | yes (`Dust`, `Sparks`) | only where something touches something |
| 7 | Subsurface scattering | light shines through the leaves | no | one paler, warmer colour on leaves and ears against the light; small gain |
| 8 | Volumetric lighting | pale air between the trees | yes (`Air`, `LightShaft`) | nothing new |
| 9 | Per-object motion blur | only what moves fast is smeared | no | cartoons use a smear shape, not blur; only for the fastest picture of a punch or throw |
| 10 | ACES colour grading | the whole picture gold | yes (`Grade`) | ACES itself is a colour standard; the gold is their choice of light. One colour mood per scene |

**The real lesson of the tips:** when a picture looks cheap, don't ask for "better". Say which ONE thing is wrong ("they sit like scarecrows"), fix that, look again. That is how the big-pictures check in our quality list should be written down too.

## Why people watch 60 seconds of one car
1. **The prize first, then the fall:** 1.4 s of the finished film, then a glowing line swipes across and the same car is a toy. In 2 s you know where you are, where it goes, and you want to see the way.
2. **They say what you are thinking, just before they fix it:** "that water looks like cement", "they're sitting like scarecrows", "it still feels parked". Three times: complaint -> fix in 1-2 s. You feel understood and wait for the next.
3. **One thing never changes:** same car, same place in the picture. So every change is seen at once.
4. **The swipe:** a thin, slightly tilted line of light, left to right in about 0.35 s. Both sides show the same pose at the same moment. Ours (`Wipe`) goes upwards with a ragged edge.
5. **A bar of 10 small pieces** fills up: you know how far it is, and nobody leaves at 7 of 10.
6. **The last step brings something NEW, not just better:** the trees open, a wall of waterfalls, she stands up, birds fly off, the car stops. The place was kept secret until 39 s.
7. **The joke everybody knows:** a stack of chat messages getting more desperate ("the wheels are square now", "PLEASE"), then they fall down. The only laugh, exactly where the selling starts.
8. **It ends on a turn:** you didn't stay for the car, you stayed for the story.

Weak: the last 6 s are only an advert, with many small pictures at once; the word "realistic" decides what is good, which is not true for cartoons.
Movement: the car rocks on two axes at each bump and the camera follows a little later; she holds on, later stands up and shades her eyes. Two small human actions in a minute, and both come right when the picture needs life.

## Tried the same day: the puddle that knows the truth
`Puddle` in `video/src/gk/light.tsx`, test `video/src/gk/mirrortest.tsx` (4 s). A sad boy in a hoodie stands in front of his house; the puddle shows him upside down. A drop falls, the water breaks into strips, and when it calms down **Midnight, the masked boxer, looks up out of the water.** Then the boy smiles.
- Before: a boy in front of a house, and a narrator who has to say that he is secretly strong. After: no words needed.
- Lessons: the face has to be IN the water (first try cut it off: squash 0.58, person at 0.86); light water, or a dark figure disappears in it; a wobbly outline, not an egg; the swap hides in the moment the strips are wildest.
- It works for every secret of ours: rich in a poor coat, dead at his own funeral, the liar with his real face.

## To test
1. The next series opening uses `Puddle` (or a window, a spoon, a phone screen) to show the secret without the narrator: fewer people gone at 2.6-7.8 s, where the narrator's explaining costs us 12 points (kidney4b, 16,110 viewers).
2. One character says the viewer's objection out loud right before the answer ("Why don't you just tell her?!"): fewer "why didn't she just" comments.
3. A story with a number in it (7 days, 5 bids) gets a small bar that fills: more people at the end.
