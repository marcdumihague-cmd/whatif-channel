# A fight in which the winner hardly moves (2027-01-01, misterwhatif)

**User:** "The most important things to take away are the fight mechanics. Please focus on the movements during the fight and the details of everything surrounding it."
Kind: C (showcase) + A. One phone recording of an Instagram Reel labelled "AI content": a calm god against an armoured man in a cape, 42.3 s, wide format. 109K likes, 1,062 comments, 24.1K shares, 9,883 saves (22 shares and 9 saves per 100 likes); views hidden.
All seconds looked at (3 pictures a second), 12 movements at 20-30 pictures a second, loudness per 0.1 s. Everything here is a HINT: 1 video, known characters, realistic look.
Not repeated here because we already had it: snap and hold, held contact, grey world (`best-fighter-study-2026-12-31.md`).

## The fight, step by step
| Second | What moves | What stays still |
|---|---|---|
| 5.5-9.5 | The winner lifts ONE open hand; small stones start to float | his face, his feet. He has answered before the attack starts |
| 9.5-12.3 | Three close-ups of ~1 s: eye, hand, stones lifting off the ground | no fighter moves: waiting makes it big |
| 17.2-18.0 | The attacker lands, sinks into his knees (~8 pictures) | |
| 18.0-18.3 | nothing | **he holds the low pose ~0.3 s** |
| 18.3-19.15 | Comes up, leans back, slides off on his feet, sparks under the soles, cape last. Leaves past the lens in the last 5 pictures | the camera keeps him the same size, the GROUND races by |
| 19.2-19.7 | New shot over the winner's arm: the attacker is tiny for 0.5 s | the arm, big, in front of everything |
| 19.7-19.95 | tiny to half the picture in ~6 pictures | the arm |
| **19.95-20.7** | **time almost stops: 0.7 s in which the face drifts into the open fingers** | the arm |
| 20.73-20.8 | 3 pictures: the hand closes, the camera jumps in with it | |
| 20.87-21.45 | a white ring opens BEHIND the head, colour after it | both hold ~0.6 s |
| 21.45-22.25 | without a cut the camera pulls back from the hand to the whole scene; he lifts the man in an arc (head held, legs and cape trail), then down in ~5 pictures | the other hand stays at his hip |
| 22.27 | light and a flat ring on the ground on the picture of contact | |
| 22.7-23.8 | **the ground answers LATE: ~0.45 s after the hit the big pieces rise behind him and hang there for more than a second** | he holds the end pose ~1.4 s |
| 23.8-24.3 | slow turn (8 pictures), then the throw in 3 | his arm stays stretched out |
| 24.3-25.35 | the camera flies along; the man gets small, a dust trail shows the way, rings in the air | |
| 25.4-25.75 | the camera whips back: **he still stands in the same pose** | |
| 26-27 | dust from everywhere is pulled INTO one fingertip, and becomes one small ball | |
| 28.75 | one finger tips it away, 3 pictures, no sound | his face |
| 29-37.5 | the smallest move has the biggest result: through the clouds, past a planet | |
| 41.0 | black for ~0.7 s, then the first shot again: it loops | |

## What makes it work
1. **Strength = how little he moves.** All the work is done by the attacker, the camera and the world. Each next move of the winner is smaller than the one before (hand, throw, finger) and its result is bigger.
2. **Three speeds inside ONE move:** fast, almost still, slam. The slow part is BEFORE the touch, when you can still wonder who wins; ours only held the contact itself.
3. **The attacker shows what is coming:** down, hold, go. Without the hold the run comes out of nowhere.
4. **The world answers in order:** contact, ring (1-2 pictures later), deep boom, then the big pieces (~0.5 s later). Together it is one bang, one after another it feels heavy.
5. **The camera does the cutting:** close-up to wide, and along with the flying man and back, without a cut; so you always know who is where.

## Sound (measured)
| Hit | Just before | Loudest |
|---|---|---|
| catch, 20.8 | falls from -12 to -22 dB in the 0.7 s before | dull crack at 21.0, deep boom (30-150 Hz) at 21.1 |
| slam, 22.27 | -22 to -23 dB for 0.3 s | 22.5, low sound stays for ~1 s |
| throw, 24.07 | -22 dB | 24.3-24.4 |
| finger, 28.75 | -25 dB, and it stays quiet | only on the next shot, 29.1 |

So: **first quiet, then the hit, and the boom 0.1-0.3 s AFTER the picture.** Our mixes put everything on one frame and never get quiet first.

## Tried the same day, in our cartoon style
`video/src/hq/catchtest.tsx` (6.9 s, comp `CatchTest`): Cole runs at Noah, Noah holds up one hand, Cole's face slowly drifts into it, his arms go round and hit nothing, he understands it, one small push, boxes jump late and one lands on his head; Noah still stands there.
What changed for a cartoon: the stop is a JOKE (running on the spot against one hand), boxes instead of a crater, no light or blood. Looked at every picture around the three hits and repaired: hand behind his back, flying above the boxes, a box hanging in the air, arms that jumped.
New in the kit: `slow`, `stopHand`, `sunk`, `windmill`, `thrown` (`fight.tsx`), `LateDebris` (`fx.tsx`), `back` on `Hand`. Old films don't change (only additions). Not proven on views; I can't watch it run, so the user judges the movement.

## Two studies, same answer
The same day ghost took another fight apart (`calm-fighter-study-2027-01-01.md`, 1.1M likes). Found separately in both: the strong one makes no effort, a real hold after each fast move, silence before the biggest hit, the world answers later. Only here: the slow part BEFORE the touch. Blows, kicks and dodges: use that study.

## Tests for our next videos
| What | Number that should move |
|---|---|
| 1. The hero stops somebody without moving (a bully, a guard, a brother) | likes per person reached; seconds watched around it |
| 2. Slow just before the touch, 0.5-0.7 s, once per video | the curve at that second |
| 3. Quiet before the hit, boom after it | same second |
| 4. The world answers late | comments about the scene |
| 5. Same pose before and after the chaos | shares |

## What we don't take
The characters, the realistic look, the destroyed world, the wide format, a first 5 seconds with little happening, a fight without a story: ours needs a reason to cheer.
