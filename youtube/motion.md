# Motion and visual vocabulary

**What still counts (checked 2026-12-30).** Movement, clarity and sound rules count for every video. The drawing itself: vertical films use the comic and film styles in `youtube/hq-animation.md` (its rules win there: fewer texts,
one overlay at a time, matte, no title cards, page changes instead); long 16:9 videos use the v2 kit described below.

From reference screenshots the user picked (an established "what if" story channel). Use the
techniques, never their character design or exact look: our cast is our own.

**Above every rule here (user, 2027-01-02): movements and poses are NATURAL. "I want movements to be natural and things to look natural."** Read `youtube/body-guide.md` before posing anybody.

The rule: **nothing is ever fully still.** Every shot has at least one ambient loop and one camera
move, and every beat of narration gets a visual response.

## Every shot

- **Ambient loop** in the background: rain streaks on a window, blinking city lights, floating
  dust or soft light specks (bokeh), a ticking clock, a heart-monitor line, a spinning mobile.
- **Camera**: slow push-in or pan for the whole shot (a few percent), plus quick punch-in zooms on
  reactions and jokes.
- **Soft lighting**: radial glow or vignette behind the subject, a light source that glows.

## Characters

- Faces are simple shapes; emotion comes from eyelids, brows and eye shapes (half-closed lids =
  tired or smug, wide = shocked, side glance = guilty). Change expression on almost every line.
- Blink every few seconds; small idle motion (breathing, a head bob) so no one is frozen.

## Explaining things (the "pop-up" layer)

- **Thought / memory bubbles**: circles pop out of the head (spring scale-in) with a trail of
  small dots, each holding a mini animated scene. Use for memories, plans, "imagine this".
- **Chips**: a pill label in a corner for time and place, slid in at each time jump
  (e.g. `1999 · AGE 0`). Matches the "time stamps as scene changes" rule in `voice.md`.
- **Insets**: framed photos or screens that pop in beside the main action.
- **Data cards** (bar chart like the test scene's grip-strength card): only for a real number that
  matters, one or two per episode at most.

## Title card

Bold uppercase, the key words in an accent colour, on a dark gradient, with an animated dotted
line (it can pulse with the narrator's voice).

## Open decision

Art style: the test scene uses "cartoon with outlines" (the user's earlier pick). The references
use a softer flat look (muted palette, no outlines, glows, bokeh). Ask the user before the first
episode which to keep; the motion rules above apply to both.

## Every line plays over action (the user's rule, 2026-12-03)

**"Nothing is ever still" is about the PICTURE, not every limb (2026-12-31, hint from `research/best-fighter-study-2026-12-31.md`):** a person moves fast into a strong pose and holds it; in the hold the cloth, breath, face, camera or people behind keep moving. Gliding all the time looks weightless.

Never characters standing and blinking while the narrator talks. Each narrated line is shown as something happening
(a chase, a build, a fail, a reaction); background characters act (eat, film, whisper, turn); props move. No action
to show = cut the line or make it dialogue.

## No camera shake; reveal, don't crowd (the user's rules, 2026-12-03)

No camera shake (distracting, hides the action). Don't line up 3-4 characters in one frame: start on two and move
the camera to reveal who steps in. Background characters move or change expression; nobody frozen with an open mouth.

## Sound effects (the user's rule, 2026-11-12)

No high-pitched, piercing or buzzy sounds: no alarms or sirens, no square-wave engines, no glassy
high chimes or sparkles, no beeps or "ka-ching" bells. The user found them disturbing. Keep effects
soft and low: filtered whooshes, low thumps, gentle low hums, low-passed noise for planes and wind.
Music (2026-12-03): an upbeat 116 bpm bed (`beat()` in `tts/mix.py`), not the old slow pad, which the user found sleepy.
Everything above ~2 kHz in an effect is cut (`tts/mix.py` low-passes every effect).

**Hype kit (user tip, 2026-12-02), in every video and Short, never loud:**
- **Title cards**: a yellow slammed ribbon with the scene's name (1-3 words: "DAY 1", "BUSTED") for 1.4 s at the
  scene change, over the moving picture. `titles` prop on `Shell`. Only in 16:9 videos (vertical films use page changes since 2026-12-27).
- **Airy swoosh** on every scene change (automatic in `tts/mix.py`).
- **Metallic riser** building for 1.6 s into a dramatic line, and an **impact hit** (deep boom) on it: mark the
  line `"hit": true` in `script.json`.

## Detail level (the user's rule, 2026-11-13)

Graphics should be "a little more detailed" than the first episodes, and every episode from now on
keeps that level:

- **Textured sets with real props**: tiles, cabinets with handles, a fridge with magnets, a pegboard
  with tools, shelves of paint cans, a clock that ticks, plants, a windsock that moves. Never a flat
  wall with one window.
- **Character details**: shoes and collars (in the kit), props in hand, and a seat drawn under anyone sitting.
- **One recurring visual motif tied to the premise**, readable at a glance (episode 5: a red progress
  bar over your head that stops where you stopped watching). Use it in the thumbnail too.
- **Generic UI only**: watch-history lists, phones and screens are drawn without real logos.

## Clarity: impossible to misunderstand (the user's rule, 2026-11-13)

"Mostly understandable" is not enough: a viewer with the sound off must be able to tell where we
are, who is there and what is happening in every shot. Episode 5's plane had no seats and no
control panel; that is the kind of gap to close.

- **Every location gets its defining objects**, drawn properly: a plane has seats, a control panel
  with a yoke, windows; a classroom has desks, a board and a teacher's desk; a hospital has a bed and
  a monitor. If one object makes the place obvious, draw it big and early.
- **Open each new location with an establishing view** (the building, the sign, the room) before
  the close-up.
- **Show the action itself, not just the result**: the hand reaching, the object moving, a clear
  before and after. Exaggerate the poses.
- **Label anything new the first time it appears** (a power, a rule, a number): a short tag.
- **Clarity check before every render**: for each still on the contact sheet, write one line
  "where / who / what is happening". If a line is hard to write, the shot gets fixed.

## The v2 look (the user's rule, 2026-11-16: "a whole different level"), from episode 9 on

Kit: `video/src/v2/kit.tsx`. Every new episode uses it; the older kits stay for re-renders only.

- **Characters**: jointed limbs (shoulder, elbow, hip, knee) posed with `pose()` and keyframed with
  `poseAt()`; walk cycles (`walk()`); hands gesture while a character talks; eyes have irises, lashes,
  lids, brows and small darts; faces and bodies are shaded on the side away from the light.
- **Camera**: a set is one 1920x1080 world, and a scene cuts between framings of it (`cuts()`): wide to
  establish, a two-shot, then close-ups on whoever speaks or reacts. A cut every 2-5 seconds, each framing
  drifting. Close-ups at zoom 2.2-2.8; a head sits at `feetY - 452 * scale`.
- **Depth**: `Layer d` far/subject/foreground planes move at different speeds; far and foreground layers
  blur as the camera zooms in. Anything that must be read (labels, key props) goes in the subject layer.
- **Light**: every set has a light source with bloom, window shafts or spotlights, dust in the air, a
  vignette and film grain over everything.
- **Text**: word-by-word captions with the spoken word highlighted (`Captions`), slammed-in key phrases
  (`Slam`), pill labels (`Tag`), fact cards and phone-video cards (`Card`). Keep big props and labels
  above y ~780: captions own the bottom.
- **One motif per episode**, graded into the picture (episode 9: TAKE 1 is drained and blue with a dashed
  frame, TAKE 2 is warm; a clapper badge sits top-left; a rewind marks midnight).
