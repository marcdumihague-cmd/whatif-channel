# Study: "just try to touch me" (a fight sent by the user 2027-01-01)

**User:** "The fight mechanics is the most important part to study... how the rocks break, study absolutely every single detail." The three chats each got a different fight by the same makers.
Kind: C (showcase) + A (story, "Part 2"). 88.4 s, wide picture in a reel, 58 shots (42 a minute, mostly 1.3 s). **103K likes, 306 comments, 1,922 reposts, 7,141 shares, 6,362 saves.** AI-made, famous characters: we take the mechanics, never the figures or the look.
Every second looked at, 12 actions picture by picture (30 a second). Hints, 1 video.
**Read together with:** `calm-fighter-study-2027-01-01.md` (ghost: blows, kicks, dodges, throws) and `one-hand-stop-study-2027-01-01.md` (misterwhatif: slow before the touch, late answer). Only what those two don't have is here.

## The engine: a game instead of a fight
A tiny calm king, hands behind his back, tells the furious big one: try to touch me. That one sentence makes the rule, the goal and the joke clear. Then **7 tries, each with a new method and a new kind of failure:** run straight | vanish and come from behind | circle and jump off a wall | charge a shot from close by | run through everything | throw a ball and grab him from behind | very slowly, one finger. He kneels. The king is kind for one line, then: "my turn", and the planet starts moving. The last picture is the first one: it loops and ends on a threat.
- **A raindrop reaches the king's head while the strongest fighter can't.** Shown at 30 s, remembered at 73 s. Best joke in it, no words.
- He uses force once: one finger.
- About 15 short lines in 88 s.
- **Only 306 comments:** nothing is asked. 3 comments per 1,000 likes; our vote endings do far better, so keep them.

## Movements, in pictures of 1/30 s
| Action | In order |
|---|---|
| **Landing from high up** | knees fold in 2, he comes back up with arms wide in 4, feet wide, **slides backwards ~0.7 s** leaning against it; spray behind the feet AND as a wall along the track; loose things trail the other way; then a hand down, knees down, **the head last, 0.3 s later** |
| **Dash at the camera** | the ring of air or water FIRST (2), he is tiny for 0.35 s, then a dot to full size in ~5, then a slow creep with the finger getting bigger; the free arm far back |
| **Vanishing** | he shrinks into a hollow ring in 2; the EMPTY ring grows 0.4 s; he bursts out of it; hand smeared 1, then frozen 0.55 s while only drops and cloth move |
| **Missing, and the jump off the wall** (one shot of 1.6 s, no cut) | passes very close, blurred 3 | swings round behind | feet land on the wall sideways | **deep crouch, held 4-5, only cracks and crumbs** | pushes off 2 | **only THEN the wall bursts** and flies past behind the calm one, who just turns his head |
| **Flicked away by one finger** | after the touch nothing for 2; then **the hips go first**, the body folds to a C, head, arms and legs are left behind; gone in 3-4 |
| **Flying through walls** | back first, still a C | each wall takes 3-4 | between walls he stretches out and turns | **slower after every wall** | feet come down, arms wide | lands on his feet, then hands, crawls backwards, head low |
| **Running through everything** | on all fours 3, launch as one long line; side camera keeps him in the middle and **an obstacle comes every ~0.3 s, each handled differently:** through, pushed off, splashed, through |
| **Giving up** | shoulders drop, then the head, then he sits on his heels. No tears needed |

## How things break
1. **Landing only cracks. The push breaks it.** Two events, 0.2-0.3 s apart. That is why the jump feels strong.
2. **Flying through:** almost nothing on the side he enters; the FAR side crumbles first; then a hole with the body in it. In 2-3 pictures the middle is powder; top and bottom stay as big chunks that lean and wait.
3. **Three sizes:** very many crumbs, some like a fist, a few big ones. Every big one has one light face and one dark face, sharp corners, and turns in its own way. One or two fly close to the camera, out of focus.
4. **Fast, float, fall:** 2-3 pictures very fast, then almost hanging, then **all fall on the same picture.**
5. **Dust** is double size after 2 pictures and then hardly grows, only thins out. Warm in the sun, dark brown against it. Pieces fly out ahead of it.
6. **Water:** a ring of white spray at the foot of the breaking wall; each falling rock throws up its own column; a body through a wave leaves a round hole with a shiny rim, and a jet shoots BACK to where he came from.
7. **The rubble stays** in the next shots.

## Camera and colour
- The calm one big in front, the attacker small behind him: you see who is not afraid.
- From an extreme close-up straight to two dots in a landscape, and back.
- Gold and brown against blue-green water; **purple exists only when power is used**, and then it colours everything around it.
- "He never gets there": the finger stops in front of the face, the camera goes into the gap, and there is a whole universe in it. Second time: the sides of the picture stretch away.

## Sound (per 0.25 s)
Almost silent (-36 to -54 dB) **seven times**, for 0.5 to 3 s; then -8 to -11 dB at the hit. Longest silence: everything hangs in the air (1 s at -36 to -54), then -8 when it all falls. The last, slow try is nearly silent for 2.7 s. Same as both other studies: silence makes the blow.

## Tried the same day, in our cartoon style
`video/src/hq/smashtest.tsx` (7 s, comp `SmashTest`): FINN flicks COLT away with one finger; COLT flies folded through two brick walls, slower after each, lands on his feet, then hands; he jumps off a third wall, which cracks when he lands and bursts when he pushes off; FINN leans aside; the bricks hang in the air, then all drop. New tools in `video/src/hq/smash.tsx`: how to use them is in `youtube/hq-animation.md`.
Repaired after looking at every picture: he was inside the wall for 8 pictures before it broke (its near side has to touch his back at `burst`); he hung still just before landing on the wall (constant speed until the touch, no easing); the wall was half outside the picture; the finger pointed at his chest instead of his forehead.

## To test
| What | Number that should move |
|---|---|
| 1. **A rule of a game in one sentence** ("If you can take this hat, you get the house"), then 3-4 tries, each another way | fewer people gone between 10 and 35 s |
| 2. Cracks when he lands, bursts when he leaves (walls, lockers, a vending machine, a table) | likes per person reached |
| 3. Everything hangs for 0.5-1 s without sound, then falls at once; once per video | the curve at that second |
| 4. Something small manages what the strong one can't (a fly, a raindrop, a child) | comments and shares |
| 5. One colour that appears only with the hero's power | comments about it |
