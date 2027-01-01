# A fight scene that works: every movement picture by picture (2027-01-01, ghost)

User: "Analyze the movement of the fight and the physics of it to be able to recreate it. THIS is a good fight scene... Study everything about it and learn from it." And: "The most important things to take away are the fight mechanics. Please focus on the movements during the fight and the details of everything surrounding it."

Source: a 43 s Reel (screen recording), two famous cartoon fighters in an AI-made realistic look, no words. 1.1M likes, 134K shares, 80K saves; views and age not visible. **One video = hints, not rules.** The fame of the characters explains part of the numbers.
How it was read: 2 pictures a second for everything, 14 strips of 30 pictures a second, 9 moves again at large size. It was made at about 24 a second, so "pictures" below are 1/30 s with a doubled one now and then. I can measure the sound (loudness), not hear it.
**Built and tried:** `video/src/hq/fight.tsx` (`flurry`, `sway`, `trunk`, `yanked`, `skid`, `braced`, `Smear`, `Gust`), feet that can leave the floor (`lift` in a pose, `move: "kick"`), test film `video/src/hq/calmtest.tsx` (comp CalmFight, 7.8 s).

## The five laws
1. **Short swing, long hold.** 3-5 pictures of swing, then 4-7 pictures completely still at full reach (a big one 18). The holds make a fast fight readable. One exchange every ~0.33 s (12.77, 13.03, 13.30, 13.60, 13.95 s).
2. **The body starts it, the fist or foot arrives last.** And something always goes the OTHER way: the free arm, the head, the rear elbow.
3. **The world answers after the body, in a new shot.** Fist stops, hold, cut, then the mountain splits. Never everything on one picture.
4. **Nothing stops dead and nothing moves evenly.** Thrown bodies lose half their speed every 0.1-0.15 s; what is loose (ears, tail, cloth, spray) arrives 2-4 pictures later and swings past.
5. **Effort against no effort shows who is stronger.** One fights with his whole body; the other keeps a hand behind his back and moves half a head.

## The movements (pictures of 1/30 s)
| Move | Order and count | Detail that sells it |
|---|---|---|
| Straight punch (7.70-8.17) | free arm reaches OUT to the front 3, chest open to us; trunk turns 2; fist is only a streak 1; full reach; held 7 | In 4 pictures he turns from chest towards us to BACK towards us. The free elbow goes back as far as the fist goes out. Hips sink and go forward, trunk leans ~30 degrees, chin disappears behind the punching shoulder. Fist, shoulder and rear elbow make one line |
| Overhand (6.93-7.27) | fist up behind the head 4, down 3, held 4 low | the trunk folds over the front knee; the arm finishes bent at knee height, not stretched |
| Knee (7.43-7.63) | pulls both arms back 2, knee up 2, held 4 | arms and knee go opposite ways, the back leans away |
| High kick (26.50-27.40) | head and chest drop AWAY 3, hip comes up 1, knee up and still bent 1, leg unfolds 2, contact, held 18 | near arm flies back over the head, far arm swings down; standing leg straight; at contact the head is almost as low as the hip |
| Hammer from above (15.40-15.90) | fist held high 5, trunk turns first 2, elbow leads 2, the hand whips over last 1 | the one hit is out of the picture in 2 pictures; the camera falls after him a beat later |
| Caught punch (0.00-0.60) | open hand is there 1 picture BEFORE the fist; fingers close 1; then no movement | dust flies fast for 2 pictures and then nearly hangs: time slows at the contact |
| Throw by the fist (3.77-4.10) | hand rolls over the fist 2; fist pulled down and across 2; his shoulder is dragged 1; the chest 1; he is gone 2 | the pull travels fist, elbow, shoulder, body, one picture apart. The head leaves last. The thrower's other hand never leaves his back |
| Parry into knee (12.97-13.17) | palm pushes the punch down 2, same-side knee comes up 2, contact, held 3 | the impact cloud comes out on the FAR side of the body: the force went through him |
| Duck and lift (9.00-10.20) | head under the arm 5, palm on the belly, STILL for 0.75 s while the light grows, burst 3, arm stays up 5 | the longest wait comes before the biggest hit |
| Dodge (6.63-8.17) | starts with or after the blow, never before; half a head; chest first, feet do not move | the fist passes exactly where the head was |
| Charge (25.00-25.67) | 14 pictures as a dot, 6 pictures from dot to full height | speed is growth: most of it in the last 0.2 s. Body low, arm back, streaks only behind him |
| Skid (4.20-5.90) and (28.03-28.83) | fast at once, half speed every ~4 pictures; front foot digs in, then still for 8 | feet wide, hips low, trunk folded forward against the slide, arms out. Spray grows BEHIND the direction of travel and stays hanging after he stops |
| Being kicked (26.77-27.40) | head turned by the foot 1, chest 2 later, hands last | then the eye rolls back to look at the kicker while the foot is still on the face: unhurt and annoyed, without a word |

## Everything around the blow
| What | When | Numbers |
|---|---|---|
| Air at the fist | on the picture of full reach, hit or miss | a curtain as tall as the fighter, gone in 4-5 pictures |
| Shock wave on the ground (2.20-3.20) | cut to very wide, 2 pictures of nothing, then | a flat disc growing evenly for 8-10 pictures; cracks appear under it 7 pictures later |
| Far object (8.20-8.97) | cut to over the fist | a line first, then it opens from that line outwards; 0.8 s |
| Debris | flies at the hit | fast 2-3 pictures, then almost floats; big pieces close to the camera out of focus |
| Ground | keeps every mark | the cracks of the first punch are still there in later shots |
| Rings behind a falling body (16.2-16.7) | one each time he passes a layer | a new small one inside the older, bigger one |
| Blur | only on what moves fast | body, face and the other fighter stay sharp; in a hold everything is sharp |
| Light and colour | one colour each, red and purple | his colour falls on the other one and on the ground before he arrives |
| Sound | dips before the biggest moments | -48 dB, then -5 dB 0.2 s later (2.3 s); -25 to -7 (35.5 s); two full seconds of near silence before the last round |

## Camera
59 shots found, 86 a minute (the count splits fast moves, so it is high), typical shot 0.5 s, camera still 34% of the time.
- Side view at hip height for exchanges, so that arms and distance are readable. It drifts round them by a few degrees per blow and never cuts IN the middle of a swing.
- Extremes next to each other: an eye, then two dots in a landscape. Very close = who feels what; very wide = how strong it was.
- On a throw the camera stays 2 pictures, then whips after him and arrives late, pulling back while he slows down.
- It pushes in on a hold, never on a swing.

## Order of the scene
catch, answer of the world, throw, slide, rush back, 4 blows all dodged, far damage, ONE counter, air fight of 5 blows, heads pressed together for 0.5 s, hammer, fall, power up, charge, the first blow that really lands, he wipes his mouth, both do their strongest move, silence, respect. The last picture (an eye) runs into the first (a fist stopped at that eye): a loop.
**Every 4-5 blows somebody gets the upper hand, and a face says so.** The first hit on the calm one comes at 26.8 s: 60% in.

## Ours next to it
| | fight.ts until today | now |
|---|---|---|
| Blows | one punch, one reaction | 4 kinds in a row, each with its own dodge |
| Turn of the body | small | chest open in the wind-up, turned past the side on the blow (`trunk`) |
| Free arm | at the chin | reaches out first, pulled back as the counterweight |
| Legs | could not leave the floor | knee, then the leg unfolds; head and arms the other way |
| After contact | flash and sparks at once | hold, then the world in its own shot |
| Thrown body | one shove | `yanked`, then `skid` |

Found while building it: (1) a dodge must leave a gap we can SEE: first version, the fist ended behind the hero and read as a hit; (2) a duck has to be finished ON the blow, so it starts 0.2 s before it; (3) a kicker needs a hop in on the standing leg (130 px) or the foot stops short; (4) give wind-ups room on the side they lean to: zoom 0.88, not 1; (5) the caught fist belongs beside the face, or the cheek hides it.
**Still not possible in our kit:** a body seen from behind (the punch ends with the back to us), and a head snapped round by a kick. Both need new drawings.

## Tests in our own videos (hints until then)
1. **Calm hero, hands in his pockets, 4 blows dodged, one catch** in a story where he secretly has power. Number: watch time in those seconds and "how is he doing that" comments.
2. First picture = the fist already caught next to his face, as the opening of a Part 1. Number: skip rate.
3. Any slap, shove, slammed door or thrown bag in normal scenes: short swing, hold of 4+ pictures, answer of the room in the next shot. Number: none of its own; it is a quality step.
4. 0.2-0.3 s without any sound before the biggest moment. Number: dip in the graph at that second or not.

## What we do not take
The characters, their look, gods and planets, realistic skin. Ours stays a cartoon in a school or a kitchen: lockers instead of a mountain, a bin instead of an explosion. And a fight only where the story asks for one.
