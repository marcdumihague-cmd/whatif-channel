# Ring fight: every drawing of a 27-second fight, so it can be drawn again without the video

Sent by the user, 2027-01-02: "I want you to be able to replicate it in a week just by what you wrote."
Source: a Reel by mag.art00 (episode 1 of an animated series, 104 s, the first 27.5 s are the fight). 96.5K likes, 8,498 saves, 4,279 shares, 2,086 reposts, only 135 comments: people save and send it, they don't talk about it.
**One video = hints, not rules.** We take the movement, the timing and the camera. Never their characters, story, title or look.

**Proof that this page is enough:** `video/src/hq/ringtest.tsx` (comp `RingFight`, 27.5 s) is the whole fight, rebuilt in our own style from the tables below. Tools: `video/src/hq/drawn.tsx` (`Drawn`, `Streak`, `Burst`), `scripts/fight-sound.py`.
It was compared with the notes, not with the eye of a stranger, and nobody has seen it on Instagram yet.

## 0. To make one in 10 steps
1. Read part 1 (the five secrets) and part 6 (the order of the fight).
2. Copy `ringtest.tsx` to your own folder. Change the cast (top of the file), the place (`Hall`, `Ropes`, `Floor`, `Beam`) and the colours.
3. Pick the shots you need from part 3. A 9 s fight = shots 1, 2 (second half), 7, 9, 11, 12, 13.
4. One blow = take its row from part 2. Write each drawing as one `Cel`.
5. Put a `Streak` and a `Burst` on the drawing of contact. Never earlier.
6. The one who is hit changes his drawing ON the contact drawing. One drawing earlier looks like a fake (we made that mistake).
7. Render small: `npx remotion render src/hq/ringtest.tsx RingFight out.mp4 --scale=0.3` (45 s), make pages of 12 pictures a second, look at every drawing.
8. Fix, render big (1 min), look again from the first to the last second.
9. Sound: `scripts/fight-sound.py out.wav <seconds> hits=... misses=... ko=...` with the seconds of your contact drawings.
10. Checks of part 8.

## 1. The five secrets
1. **Nothing glides.** The film runs at 24 pictures a second, every drawing of a person stands still for 2 of them: **12 drawings a second, each held 1/12 s (0.083 s)**. Between two drawings a fist may jump half a picture. The eye makes the movement, the streak shows the way.
   Our old fights slid from pose to pose at 30 a second. That is what made them float. The camera, the dust and the light do move on every picture.
2. **The blow itself is ONE drawing.** Ready to hit -> arm already straight in the belly. There is no drawing of the fist halfway. Power comes from the drawing before (arm far BEHIND the body) and from the hold after.
3. **Contact is held 2-3 drawings (0.17-0.25 s).** Everything else is 1 drawing. So the eye only rests on the good pictures.
4. **The whole body changes, every drawing.** Hips drop 1/10 to 1/3 of his height, feet go from shoulder width to twice that, his back turns to us and away again. Only an arm that moves = a puppet.
5. **Every 2-3 seconds a new distance and a new kind of movement:** far, middle, very close, middle, wide, low, very close, high, pulled along, wide and still, close, flash, from above. 13 shots, no angle twice, and each shot has its OWN move that no other shot has.

## 2. Each movement, drawing by drawing
Numbers are ours and already tried: `lean` = degrees forward, `down` = px his hips sink (he is ~1,000 px tall), `feet` = px of both feet from the middle, fist = px from the neck (forward, down). One row = one drawing of 1/12 s unless it says "held".

**Guard** (between everything): lean 10, down 92, feet -215/165, near fist 60/34, far fist 170/16. Back heel off the floor. Never straight legs.

| Move | Drawing 1 | 2 | 3 | 4 | 5+ |
|---|---|---|---|---|---|
| **Straight to the body** | near arm FAR back: fist -190/130, lean 16, down 120, feet -200/130, we see his back | **contact, held 2:** lean 30, down 128, hips +60, feet -250/150, back heel 46 up, arm dead straight at belly height, other fist at the chin | back to guard or straight to the next wind-up | | |
| **Hook to the head** | arm back at shoulder height, fist -200/-60, other hand at the chin | **contact, held 2:** hips +80 and a step of 70 px in, lean 24, arm up to his head; streak in a big arch from behind the own hip over the own head | arm follows through down to the other hip | wind up the other side | |
| **Uppercut** | sink: down 190, lean 26, fist at the knee (-30/300). **Held 2** | **contact:** legs straight (down 6), fist under the chin, head back; streak like a J: down, forward, straight up | arm up beside his head, **held 2** | guard | |
| **Knee** | grab his head with both hands; the kicking leg is stretched far back on its toes (-330) | **contact, held 2-3:** lean -14 (he pulls back while the knee goes up), knee at belly height, standing leg straight; streak from the floor, diagonal | leg down | | |
| **Low kick** | knee up, trunk back -14 | **contact, held 3:** trunk leans AWAY -24, leg straight, slightly down, heel turned; near arm swings back for balance | guard, held 2 | | |
| **Heel kick with a turn** | 1. feet together, back to him. 2. face away, both fists in front of the chest. 3. kicking knee up, trunk 26 away | 4. trunk 50, head drops, he looks back over his shoulder. 5. **contact:** trunk 64, leg shoots out level BEHIND his back | 6. **held 3:** trunk 76 (nearly flat), leg level, standing leg a pillar: a letter T. Heel in the belly | 7. trunk 66, leg folds. 8. trunk 34, foot down | 9. turned back to him. 10. guard: and then he does NOTHING for a second |
| **Elbow from above** | fist up behind the head, held 2, body tall | **contact, held 2:** lean 34, whole body drops with the arm; streak curls over his head like a hook | both hands back | | |
| **Duck** | lean 30, down 150 (1-2 drawings, BEFORE the swing is there) | **held 2:** lean 44, down 215, fists at the chin, eyes on him; the arm passes one fist above the hair | up to lean 30 | hit back at once, straight into the ribs | |
| **Lean back** | | **held 2:** lean -24, 60-70 px back, feet stay, head 10 more; the fist stops just before his face | guard | | |
| **Roll under** (the best one: 0.6 s) | 1. shoulder turns away, fists low. 2. turned round, lean 52, down 150 | 3. **held 2:** folded double, lean 104, down 250, head at knee height, AWAY from him; now his uppercut rises past, streak straight up | 4. same ball, but the head is on HIS side, lean 118 | 5. lean 84 | 6. lean 40, fist already far back. 7. wind-up. 8. body blow. The rise IS the wind-up |
| **Block** | forearms crossed in front of the face, sink | **contact on the glove, held 2**, he sinks 40 more | eyes look out between the arms | | |
| **Thrown down and up again** (0.9 s) | 1. tips back 38 degrees, knees bend. 2. **on his back, held 2:** one arm over the head, other hand up, both legs in the air | 3. legs pull him over his shoulder (140). 4. ball, upside down (205) | 5. on hands and feet, head down. 6. **held 2:** hands on the floor, looks up | 7. half up, fists low. 8. guard. He never stops: the fall becomes the way up | |

**The one who gets hit** (same drawing as the contact):
| Hit on | He does |
|---|---|
| belly | folds over the fist: lean 44, then 58; hips 50-80 px BACK, head comes forward, forearms up, one heel leaves the floor. Like a closing knife |
| side of the head | trunk straight, head tilts 26-34 to the far side, arms hang low. Then his eyes come back to you first |
| chin | head 44 back, lean -12, both arms drop behind, up on his toes |
| thigh | that knee gives way, hips sink 120, hands low |
| belly by the heel kick | letter C: arms AND legs forward, hips 110 back, both feet off the floor, held while he flies. Lands on his feet, slides bent over, one hand near the floor, brakes, looks up |

**The big one throwing** (heavier = more wind-up, more overshoot): wind-up 2 drawings with his whole back to us, blow 2, his arm swings past and pulls him round 2-3. Small one: 1, 2, 1. That difference tells who is strong and who is fast.

## 3. The shots
| Second | Distance and camera | What happens | What only this shot has |
|---|---|---|---|
| 0-2.0 | very far, straight from the side, slow drift | **black figures** under one lamp, people 1/4 of the height. In the first picture a fist is already on its way. Big one swings, kicks; small one ducks, 3 quick hits, a kick | no colour, no faces. 24 drawings that tell the whole fight |
| 2.0-5.0 | head to knee, still | he misses a straight, misses a hook, gets one in the ribs, misses an uppercut: roll under, body, body, knee. Then his straight comes... cut | the roll |
| 5.0-6.5 | **so close only eyes and glove fit**, slow motion | ...and passes under the ear. The glove fills half the picture, goes on slowly, sweat drops hang still, hair blows back | **the eye stays open and looks at him. No blink** |
| 6.5-10 | middle, a bit from below, tilted 2.5 degrees, drifts | inside his reach: body, body, hook, hook, uppercut, low kick. The big one only GRINS, swings (blocked), knee (blocked) | 6 hits, each at another height |
| 10-13 | whole bodies | both run in, grab: knee, knee (other rhythm), elbow, **turning heel kick**. He flies, slides 300 px, dust. **0.6 s nobody moves.** He springs up and runs | the longest move + the first silence |
| 13-15 | from the floor, over the small one's shoulder | his kick goes over the head, **the sole of the shoe passes right in front of the lens** and fills half the picture. Straight, swing, answer: hook there and back with one arm. He turns his face back slowly: now he is angry | something huge close by |
| 15-16.5 | face, slow motion | **the small one is hit.** See part 4 | the only time he loses |
| 16.5-18.5 | from above, over the big shoulder (a dark wall on the right) | 2 blows on his arms, the second throws him down, rolls over, hands and feet, looks up, stands | height shows who is winning |
| 18.5-22 | middle, camera pulled along: background slides, sparks become lines | **9-10 swings, one every 3-4 drawings** (0.42 s, later 0.33 s), from left and right in turn. Down, back, down, back. 2 pale copies of his earlier drawings hang behind him | he has understood him. He does not hit once |
| 22-24 | wide, nearly frozen | the last swing hangs over his shoulder for 2 s. Only he moves: long lunge, sinks, opens his chest, fist travels slowly from hip to knee | 24 drawings for one wind-up |
| 24-24.75 | two faces | he smiles with a CLOSED mouth. The big one's teeth clench. The fist rises between them, faster and faster, touches the beard | decision |
| 24.75-25 | flash | 2 pictures black ink on white, 1 white fist in black rays, 1 black fist on red, 1 pale red, 2 white (pictures of 1/30 s) | 0.23 s, once in the film |
| 25-27.5 | high above, people 1/7 of the height | a ring of air stands up, a ring runs over the floor, the big one flies in an arc (his shadow stays on the floor: that shows how high), lands on his back, dust. The small one stays in the end of the blow 1 s, then stands up slowly, fist in the air. **1 s of nothing** | silence |

## 4. The two slow close-ups
They belong together: at 5.0 the fist misses by a finger, at 15.0 the same fist hits.
**The hit, second by second:** 0.00 eyes see it, half a head of air between. 0.17 contact: star on the glove, ring of spikes stands round the glove. For 1.0 s the glove goes only 1/10 of the picture further (fast start, then slower and slower), and THIS happens:
cheek folds in 3 lines at the edge of the glove, mouth pulled to the other side with clenched teeth, head turns only 10-15 degrees, drops fly out slowly, spikes fade. Hair moves last. 1.25 s the glove leaves, a purple mark is under the eye and **stays for the rest of the fight**.
Rule: slow motion is not "the same slower". The body nearly stops and small things travel: drops, folds, hair, light.

## 5. Air, floor, camera, sound
- **Streak:** 7-12 thin white brush lines beside each other, pointed at the start, fat near the fist. Full on the contact drawing, 70%, 40%, 20%, gone: 4 drawings. It follows the WHOLE way of the fist, also the part behind the body. Width: fist 60-90, big one 120, heel kick 130.
- **Star:** 44 thin needles of different length, 2 drawings; then 18 loose drops for 3. Radius 170-230, the heel kick 300-330. On the spot of contact, never beside it.
- **Dust** only where a foot pushes or slides. White specks float through the whole hall, always.
- **Light:** one lamp from above, one pale spot, sharp dark shadow. People are the brightest thing, the public is a dark mass without faces.
- **Camera:** still during exchanges (the drawings do the work), 16 px shake for 0.2 s on a hit. It moves only when it has a reason: sinks with the roll, flies with the kicked man, pulled along during the dodges, creeps in on the frozen wind-up.
- **Sides never change:** small one left, big one right, all 13 shots. That is why 13 angles don't confuse.
- **Sound:** between hits nearly nothing (-25 to -35 dB), a hit -8 to -12: **a jump of 20 dB**, on the contact drawing or one later. Misses are only air (-10 to -17). No music until 22.0; then a swell, and the last blow stays loud for 2 s (one long boom). No voice, no crowd.

## 6. Why people watch it to the end (the story inside the fight)
1. It starts in the middle. First picture: a fist on its way.
2. 2-10 s: he is faster and hits 12 times, and the big one GRINS. So: this will not be enough. Danger goes up while he is winning.
3. 15 s: one blow back is worth all of his. He falls. That was the fear, now it is real.
4. He gets up with another look and another way of fighting: he stops hitting. He reads him.
5. The mistake he waited for, a smile, ONE blow.
6. Silence. He does not cheer, he breathes.
Speed: fast 5 s, slow 1.5, fast 8.5, slow 1.5, fast 5.5, very slow 2.7, flash 0.25, still 2.5. **Before every important moment it gets slow.**

## 7. What our rebuild does differently, and what it can't do yet
- Ours is upright (9:16), theirs was wide. Two people beside each other fit if they stand 600-650 px apart; the big one's back foot may leave the picture.
- Our people turn their face to us also when the back is turned (`back: true` only draws the shoulder blades). Theirs show a real back of the head. It reads fine at this speed, not in a still picture.
- Our big one clenches his teeth instead of grinning (rule: no open mouths).
- A cheek that really dents and hair that flies back are not in our kit: three fold lines and drops do the job.

## 8. Checks (each one was a mistake in our first versions)
- [ ] Does he react on the contact drawing, not before? (He bent 2 drawings too early at the heel kick.)
- [ ] Is the fist ON him in the contact drawing? Star, fist and body at the same spot. (Glove hung a hand's width beside the cheek; hooks ended at his neck.) Push the one who hits 60-80 px closer for a hook.
- [ ] Are all arms and legs his own, and two of each? (With the big shoe in front he had three legs; with the big fist between the two faces he had three arms. The arm that is drawn big hangs down out of the picture on the figure itself.)
- [ ] Is everybody inside the picture when he lies? (The head of the fallen one was cut off.)
- [ ] Close-up: do you see the WHOLE face? Aim the camera at y = 610, not at the chest.
- [ ] No blink in a slow close-up (freeze the clock of the face: `t={5}`).
- [ ] Is the small one hidden behind the big one's arm in the shot from above? Big one further out.
- [ ] No line of the floor or streak that looks like a thing (our first ring of air looked like a spring, the ink fist like a keyhole).
- [ ] Knees bent in every guard? Straight legs look like people waiting for a bus.
