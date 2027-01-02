# How to draw a fight (the one guide, for every chat)

The user's measure (2027-01-02): **"If you want to make a fight scene, make it like the one in the video the Ghost channel made."** That is `video/src/hq/calmtest.tsx` (comp `CalmFight`, 7.8 s).
Made from 4 studies in `research/` (best-fighter, calm-fighter, calm-king, one-hand-stop). You don't have to read those first; everything you need is here. 1 picture = 1/30 s. Not proven on views yet.

## 1. What the user threw out (coach1, first version) and what replaces it
| Wrong | Why it looked wrong | Right |
|---|---|---|
| A punch with a bent arm | the wrist was sent to a point too close to his own shoulder, so the elbow had to fold | at the hit the arm is STRAIGHT: shoulder, elbow and fist on one line. Move the two people apart until it is; never shorten the reach |
| Glove bigger than a head | drawing size x body size x pose size | a glove is about 2/3 of a head wide, a bare fist about 1/2. The kit limits gloves now |
| Wrist folded 90 degrees | the hand had its own angle | fist and forearm are one line, always. In the kit a glove cannot bend any more |
| One charge, one stop, over ("super anticlimactic") | no exchange, so nothing to beat; the winner's hand was the only event | several blows first, each one missed, the danger shown, THEN the catch (part 3) |
| Running on the spot, arms like a windmill | a joke that makes the villain harmless | he fights seriously with his whole body until he is thrown |
| Knocked out with one arm bent in the air | the end pose was copied from a fighting pose | both arms lie on the floor, loose, each in another direction |
| Falls like a stick | the whole drawing was turned around the feet | knees, hips, shoulder, head, one after another |
| Sitting on the floor like a doll | legs drawn by hand, belonging to nobody | one knee (`low` in `co/Film.tsx`) or on his side (`Flat`), with his own legs |
| "Every joint is going all over the place" | each joint drifted by itself the whole time | `CALM` 0.4 in `hq/body.tsx`; a pose is HELD, only breath, eyes and cloth move |

## 2. One blow, body part by body part
Straight punch, seen from the side, puncher on the left:
| Picture | Feet | Hips | Chest | Hitting arm | Free arm | Head |
|---|---|---|---|---|---|---|
| -10 to -5: wind-up | weight on the back foot | pulled back | open, towards us | fist at his own chin | reaches OUT to the front | chin down |
| -4 | back heel lifts | start to go forward | starts to turn | still at the chin | starts to come back | still |
| -3 to -1 | back heel up 38 degrees | forward and a little down | turned past the side | flies in a straight line, only a smear | elbow goes back as far as the fist goes out | behind the shoulder |
| 0: full reach | front foot flat, carries him | furthest forward | leans ~26 degrees | straight; fist at the height of the other one's FACE | fist at his ribs | looks along the arm |
| +1 to +7: HOLD | nothing moves | | | | | |
| then | the next wind-up starts | | | | | |

Other blows: **hook** = same, the arm stays a little rounder, lower lean. **Over the top** = fist up behind the head (4 pictures), then down past the knee (3); the chest folds over the front leg. **Kick** = head and chest drop AWAY first, knee up and bent, leg unfolds last; he hops 130 px closer on the standing leg.
Code: `flurry([[second, "straight" | "hook" | "over" | "kick"], ...], undefined, 105)` (105 = aim at the face), `face={trunk(t, blows)}`, gloves with `gl()`, all inside `<Smear on={near the hit}>`.

**The one who dodges** (`sway(blows)`): starts 3-4 pictures before full reach, never earlier. Chest first, half a head, feet stay, hands stay in his pockets. The fist ends exactly where his head was, and there is a GAP you can see (15-40 px on the phone).
**The one who is hit** (`hurt`): head on the picture of contact, chest 2 later, arms 5-8, hips and feet last.

## 3. The order of a whole fight (about 9 s)
1. His first blow, missed. Say or show in one word why the hero knew it.
2. Two more, each a different kind, 0.45 s apart once the talking is over. The hero's face never changes.
3. **Show what the punch can do:** he misses and hits something behind the hero, in its own shot (a punching bag tears open, lockers fly open). Now the viewer is afraid of the next one.
4. He winds up for the big one: 0.35 s completely still, quiet.
5. **The catch:** one open hand is there 1 picture before the fist. Ring on the floor, dull crack, boom 0.1 s later.
6. Close-up, 0.8 s: fist, hand, calm eyes. He pushes, the fist only trembles.
7. Wide: he understands. A flick down: his fist, his shoulder, his chest, his feet, each 1 picture later (`yanked`).
8. New shot: he slides away on his feet, half the speed every 0.13 s (`skid`, `braced`), dust in front of his shoes. He has just stopped when something small falls on him.
9. The hero in the same pose as in step 1. Then the line that hurts.
Every blow needs a reason in the STORY (coach1: you trained him, so you name each punch before it comes).

## 4. Camera, air, sound
- Side view at hip height, zoom 0.86-0.9, both people whole from head to shoes for every exchange. A close-up only on a hold. Never cut in the middle of a swing.
- Two people of ~1050 px: about 910 px between their feet (`x` -25 and 885), so that a straight arm just fits.
- `Gust` at the fist on the picture of full reach, also on a miss. Dust at the back foot. The camera shakes only on real contact.
- Sound: soft swish 0.12 s before each miss. Before the big one quiet for 0.3 s or more. Contact +0.02 s dull, +0.1 s deep.

## 5. Falling
- **Slide:** step 8. **On one knee:** `low`, entered with `move: "hit"`; one hand rests on the knee, the other HANGS.
- **Knocked out:** joint by joint, knees, hips, shoulder, head (`fall` in `co/Film.tsx`, table in `youtube/body-guide.md` part 3). He ends on his side with both arms lying on the floor. The user threw out both the plank ("like a stick") and the arm that stayed in the air.

## 5b. Fights that are more than this one
**User, 2027-01-02: "the video I showed you is a simple fight, you should be able to do more complicated ones."** `CalmFight` is the floor, not the goal. Each new fight adds at least ONE thing from this list that we have not used yet, and writes down here how it went.
| Building block | How | Used in |
|---|---|---|
| Combination | jab, jab, then the other hand over the top: the third one starts before the second is back | |
| His other fist while one is held | he steps in, the free arm comes round; the hero sinks under it, his hand keeps the grip | coach1 |
| Counter | the hero dodges TO the open side and his own short blow lands while the other arm is still out | |
| Block and answer | forearm up, shake through the shoulder, same arm pushes the blow away, the other one answers | |
| Sweep | the hero sinks, a leg draws a half circle at the floor, both feet of the other leave it, he lands on his hip first | |
| Throw over the hip | turn the back to him, his arm over your shoulder, his feet go over the top, back lands flat | |
| Grab and wall | two hands at the collar, three steps, his back hits first, his head 2 pictures later | |
| Two or three against one | never all at once: the others circle, one comes each 0.6-0.8 s; each one is used against the next (pushed into his friend) | |
| Something in the hand | towel, chair, mop, lid: picked up in the picture first, it catches or turns the blow away, no blood | |
| The place joins in | ropes throw him back, a bag swings back and hits him, water makes him slip; show the thing 3 s earlier | coach1 (bag, bucket) |
| The hero is in trouble | one blow lands, he goes to a knee, the sound goes dull, he sees the mistake of the other, gets up | |
| Same move twice | fails the first time, works the second time because we learned why | |
| Camera goes round | 3 angles of one exchange: side, over the shoulder, low from the floor; the line between the two people is never crossed | |
**Shape of a long fight (12-20 s):** he is better, he is stopped, he changes his plan, the hero is in danger, the hero finds the answer (shown earlier in the story), one clear end. Each part has its own pace: fast 2 s, still 0.5 s, fast 2 s.
**Plan it before you draw:** write per beat: who attacks, with what, which foot and hand, how the other answers, distance, angle, what is heard, what is different afterwards. First as 8 grey stills, then as a film.

## 5c. Draw it in single drawings (2027-01-02, newest and best; from one video, so a hint until our own numbers confirm it)
Full tables: `research/ring-fight-study-2027-01-02.md`. Code to copy: `video/src/hq/ringtest.tsx`. Use this for every NEW fight; gliding from pose to pose (the older `punch()` helpers) is for a single shove or slap inside a talking scene.
- 12 drawings a second, each stands still for 1/12 s (`Drawn`, a list of `Cel`). The blow is ONE drawing, contact is held 2-3, everything else 1.
- The drawing before the blow has the arm far BEHIND the body. The one who is hit changes ON the contact drawing, never before.
- `Streak` (the way of the fist, gone after 4 drawings) + `Burst` (star, on the exact spot).
- Every 2-3 seconds another distance and a move no other shot has. Slow down before every important moment. One flash per film. Silence after the last blow.
- Story: he hits and the big one is not impressed -> one blow back floors him -> he stops hitting and only dodges -> one blow.

## 6. Before you call it done: look, large
Make one still of each of these and open it at 3 in a row: wind-up, full reach, dodge, catch, close-up, slide, end.
- [ ] Shoulder, elbow, fist on one line at full reach?
- [ ] Glove smaller than the head? Wrist straight in EVERY picture, also when he only stands there?
- [ ] Is the gap of each dodge visible? Does the fist touch what it should touch?
- [ ] Both bodies whole, feet on the floor, nobody covering the thing that gets hit?
- [ ] Every raised arm has a reason; whoever is out cold or tired has nothing in the air (`body-guide.md`)?
- [ ] One building block of 5b that we never used before?
- [ ] Nobody with a gaping mouth unless he speaks?
- [ ] Next to the same moments of `CalmFight`: is ours at least as good? Name what is weaker and fix that first.
