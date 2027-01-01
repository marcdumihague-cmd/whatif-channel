# Fights and wrists: how real movement works, and what ours did wrong (2026-12-31, lockedin)

User, after mask1: "I want the wrist movement to be a bit more natural and realistic. For future fights in videos, find a way to make it more
realistic. Study some real movement and look at competitors and the video I will send you." mask1 itself stays as it is.
**Status: done. Real movement read (search summaries, not the full papers), our punch measured, the user's videos studied (`best-fighter-study-2026-12-31.md`, 1 competitor), and the new punch is in the kit: `video/src/hq/fight.tsx`. Still open: how it does in a posted video.**

## What our punch did (mask1, 42.55-43.55 s, looked at all 30 frames)
1. The opponent flies BEFORE the glove arrives: sparks and his fall start on one frame, the glove reaches his height about 5 frames later.
2. The glove swings down past the belly and up again: the elbow angle and the shoulder angle are blended separately, so the fist draws a loop instead of a line.
3. The wrist folds about 90 degrees on the way: `h` (where the hand points) is an absolute angle that arrives later than the arm (`k3` in `hq/body.tsx`), nothing ties it to the forearm.
4. The feet, hips and back leg do not move: only an arm punches.
5. After the hit nothing stops: no held contact frame.

## Real movement
- Force starts in the legs and travels through pelvis, trunk and arm to the fist (proximal to distal): <https://pmc.ncbi.nlm.nih.gov/articles/PMC9798280/>, <https://repositorio.comillas.edu/items/0a69562a-a4d7-4077-ad1e-d0173bcc87cc>
- 29 elite boxers: on impact the wrist bends only about 9 degrees (jab) and 6 degrees (hook), plus 3-5 degrees sideways: <https://irep.ntu.ac.uk/id/eprint/51318>
- Daily tasks (40 people): most need about 40 degrees of bending each way, 40 in total sideways: <https://mayoclinic.elsevierpure.com/en/publications/functional-ranges-of-motion-of-the-wrist-joint/>
- Animators: four poses (wind-up, extension, contact, recovery), 10-16 frames in all: <https://wxndiipng.blogspot.com/2025/03/how-to-animate-character-punch-step-by.html>; the contact picture is held a little longer and the arm goes slightly further after it: <https://www.slynyrd.com/blog/2024/11/25/pixelblog-53-punches-and-kicks>

## What it had to do (built the same day)
- **Wrist:** the hand angle belongs to the FOREARM: at most 10 degrees off in a punch, at most 40 in normal gestures; it lags 1-2 frames behind the forearm and settles.
- **Punch:** the fist travels in a straight line from chin to target (blend the wrist POSITION, solve the elbow from it), wind-up 4-6 frames, 2-3 frames out, contact held 2-3 frames, back to the chin.
- **Order:** back heel turns, hip, shoulder, then the fist, 1-2 frames apart; the other hand stays at the chin.
- **Contact:** the reaction starts on the exact frame the glove touches; head first, then the chest, then the feet.
