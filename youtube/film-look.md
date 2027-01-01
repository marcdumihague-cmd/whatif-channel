# The film look: how to make a picture go from "made by a computer" to "shot by a camera"

**User, 2027-01-01:** "study the graphics of this and write these rules, write them all down to have the option of making videos like these."
**This is an OPTION.** Our normal style stays the flat cartoon (`hq-animation.md`); "more realistic does not always mean better" (user, 2026-12-30). Study with all the numbers: `research/rally-12-words-study-2027-01-01.md`.
Everything here is a hint: seen in one big reel (420K likes) and tried once by us, never posted.

## When to use it
| Good for | Not for |
|---|---|
| a car, a house, a storm, a prize, a place: things without a face | people who talk: we have no 3D people, and ours are liked as cartoons |
| one shot in a story where the picture itself is the wow (the villa you won, the car he stole) | a whole 50 s series part: too slow to draw, and the cast would not fit in |
| a "watch it get better" video: ugly to beautiful in steps | hiding a weak story |

## The 12 rules, in the order to build them
For each: what is wrong before, what to do, how it is made in our 3D (`video/film3d/scene.js`), and the cartoon version for our normal films.

| # | Name | Looks wrong because | Do this | In `film3d` | In our cartoon kit |
|---|---|---|---|---|---|
| 1 | **Procedural noise** | every surface is one clean colour | nothing in the world is even: lumps, stains, dirt on the thing that moves; trees, rocks and far things get real shapes | textures drawn from layered noise: road, bricks, mud on the van | 3-5 stains or cracks per big surface, one dirty or repaired thing that tells a story |
| 2 | **Normal maps** | the surface is flat like paper | small dents that catch light on one side and are dark on the other: tyre tracks, joints | made from the SAME noise as rule 1, so stain and dent match | a light line above and a dark line under every groove |
| 3 | **Roughness** | everything shines the same | decide per material: ice, glass, wet = sharp shine; rubber, cloth, snow = none | puddles 0.06, asphalt 0.9 | one hard white highlight only on glass, metal, water and eyes |
| 4 | **Ambient occlusion** | things float | dark where two things touch: under the car, at the foot of a wall, under branches | soft dark planes under van, kerb and walls | a soft shadow under every foot, chair and box. The cheapest big win |
| 5 | **Sky light (HDRI)** | the light comes from nowhere | choose ONE time of day; the sky colours everything, also the main thing | a painted sunset sky lights the whole scene | one tint over set AND people (`Grade`), never only the background |
| 6 | **Soft shadows** | no sun, no time | long shadows from things outside the picture, soft far away; light stripes and dark stripes behind each other | low sun, soft shadow map | a big soft shadow of a window, tree or person across the floor |
| 7 | **Reflections** | water looks like cement | the mirror picture, stretched downwards and broken up by ripples; only where it is wet | `Reflector`, only in the puddles | `Puddle` (`gk/light.tsx`), and let it TELL something |
| 8 | **Subsurface** | snow, skin and cloth look like plastic | light goes in and comes out warmer: glowing edge where thin | awnings glow from behind | warm red in ears, fingers and leaves against the light |
| 9 | **Particles** | big balls | hundreds of small ones in different sizes, from the place of contact, plus mist behind | spray from the wheels, rain | `Dust`, `Smash`: many crumbs, some fist-size, few big |
| 10 | **Volumetric light** | the air is empty | light you can see in the air; let it stand BEHIND or in front of the main thing so its outline is clear | light cones and fog | `Air`, `LightShaft`, `Beam` |
| 11 | **Motion blur** | it looks parked | blur the world, never the thing you look at; near the camera most, far away hardly | the average of 6 moments; the camera rides along, so the van stays sharp | `Smear`, `SpeedLines`; background smeared sideways, face sharp |
| 12 | **Colour grade** | colours fight | warm light parts, blue dark parts, darker corners, one main thing in the opposite colour (orange in blue) | bloom, curve, tint, corners, grain | `Grade`; one warm thing in a cool picture |

**The order matters:** surface (1-3), contact and light (4-6), what light does to things (7-8), air (9-10), camera (11-12). A grade over a picture without shadows only makes an ugly picture yellow.
**If a picture looks cheap, don't say "nicer". Go down this list and name the ONE row that is missing.**

## Fire, smoke and falling things (rocket reel, 2027-01-01; not tried)
| Thing | Looks cheap | Do this | Cartoon version |
|---|---|---|---|
| fire | one orange cone | almost white at the source, then yellow, orange, and it LIGHTS everything near it | white core, two colours round it, and a warm edge on the people who stand by it |
| smoke | white balls in a column | rolls outwards over the ground, warm and bright near the fire, blue-grey and dark further away | big soft shapes in 3 tones, the light side towards the fire |
| falling things | one or two blocks | many sizes, and every ~2 s one big dark piece falls past CLOSE to the camera, blurred: depth for almost nothing | one dark blurred shape across the foreground (a chair, a brick, confetti) |
| shaking off | nothing on it moves | ice or dust comes loose from the thing itself when it starts | dust or snow falls off a door, car or statue on its first move |
| air | far mountains as sharp as near ones | far = paler and closer to the sky colour | 2-3 layers, each paler |

## Light and dark, with numbers (average brightness 0-255)
Plain 189 -> contact shadows 165 -> evening 114 -> light in the air 72 (darkest) -> end 131-166. **It gets dark just before the end, so the end looks bright.** Colours at the end: light parts cream `#EBDCD5`, dark parts blue `#28354C`, the thing itself orange.

## Camera and composition
- Camera low (bumper height) behind the thing, which fills ~60% of the width in the lower middle and never leaves that place. So you see every change at once.
- The road runs to one point at ~38% of the height; trees or houses frame both sides; the sky stays empty and a little darker for the words.
- Detail everywhere, but nothing in front of the main thing.
- The camera shakes with the road: small, always, a bit later than the car.

## A video that shows the steps
1. **The finished picture first (2 s), then the fall** to the ugly one.
2. Say the wrong way ("make it look real") and cross it out. Then the promise with a number: twelve words.
3. One step every 2-2.7 s: the word appears, the change comes **~0.8 s after it**. Under the word one small line says what the EYES see, not how it is made.
4. **The swipe goes through depth:** near things change first (0.03 s), then the road from near to far, the sides, the sky last; 0.45 s, with a ragged white glowing edge.
5. Something is being WON meanwhile: place 4 -> 3 -> 2 -> 1, speed going up, a bar of 12 boxes (white, orange, red).
6. Twice it says it's still not right ("the light is still wrong"). Close to the end it falls back to ugly for 0.7 s, then the best picture.
7. A new place halfway (there: a frozen lake), and the best step last.

## Making it here (`video/film3d/`, three.js 0.188, no graphics card needed)
```bash
cd video/film3d && npm i
node shot.mjs 540 out "1,12,12,1"            # one picture: second 1, from step 12 to step 12, swipe done
node film.mjs 720 film 0 2 & node film.mjs 720 film 1 2 ; wait    # all pictures in 2 halves; stops and goes on where it was
ffmpeg -framerate 30 -i film/%04d.jpg -c:v libx264 -crf 17 -pix_fmt yuv420p film.mp4
```
- Scene: our own little pizza van in a rainy town. `scene.js` has every step as `level >= n`, so any step can be switched off to compare.
- **Time at 720 x 1280:** steps 1-10 take 1-3 s a picture, steps 11-12 take 6-10 s (six moments each), with two halves running at once. At 1080 wide about double. So: one or two shots per video, not a whole part.
- **Also draw the LAST second before the long render.** Our first film drove out of the end of the town exactly at the best steps: `LEN` must be at least 130 m longer than speed x seconds.
- Look at step 0, 6 and 12 in big before the long render. Ours was first too yellow with burnt-out windows: less glow, bluer shadows, shelves in the shop windows.
- **Can't yet:** people, faces, cloth, snow with real depth. To put it in one of our films: render the shot, use it as a video behind our cartoon cast, and give the cast the same tint and shadow. Not tried.
