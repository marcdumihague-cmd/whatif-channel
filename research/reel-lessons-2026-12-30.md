# Two reels the user sent (2026-12-30): the "story ladder" and the "12 words"

Screen recordings without sound. Reel 1 (2:04) shows every spoken word as a caption, so its narration was read from the picture; reel 2 (0:37) works with on-screen text.
Both looked at twice a second, the key moments at 5-8 pictures a second. **Status: hints from 2 reels in another niche (creators teaching creators), not rules.** The user's
condition: use it to improve our animation, but **these stories stay cartoons: more realistic does not always mean better.**

| | Likes | Comments | Saves | Shares | Reposts |
|---|---|---|---|---|---|
| 1. Story ladder (kallawaymarketing) | 11.6K | 1,389 | 13.2K | 4,811 | 404 |
| 2. 12 words (omnyalab) | 3,824 | 2,346 | 6,025 | 2,206 | 127 |

More saves than likes in both: lists people want to use later. Our stories can't copy that. Views are hidden, so nothing here says how far they reached.

## 1. The story ladder: six levels of telling a story
| Level | Name | What it adds | The question for OUR script |
|---|---|---|---|
| 1 | Reporter | the facts in order: "this happened, then this happened" | Can I put "and then" between the scenes? Then rewrite: every joint must be **but** or **so** |
| 2 | Illusionist | hooks at the start AND inside. A hook is a misdirection: lean the viewer one way, snap back the other way. A couple of times per story | Where does the viewer believe something wrong, and in which second does it snap? |
| 3 | Champion | stakes: problems and characters the viewer feels personally | What does "you" lose, by when? Would a 15-year-old feel it? |
| 4 | Architect | arcs = waves of tension and release (his graph: a high first peak, then 3-4 smaller ones); loops = small subplots that open and close | Draw the wave: where can they breathe? Which question is open at every second? |
| 5 | Translator | clear 100% of the time: say it simpler, better pictures, polish | Mute it: does every shot still tell its line? |
| 6 | Maestro | your own fingerprint | Would a follower recognise it without the name? (ours: comic page, one colour that means something, 2 options that hurt) |

**Our kidney series on the ladder.** Part 2: 1 yes, 2 yes ("You won. Then your legs give out."), 3 yes (midnight), 4 yes, 5 mostly, 6 yes. Part 3, trial a: the blood test is a real snap ("This isn't Brett's
blood!"), but two stretches are weak: lines 2-3 only report what was known (level 1), and there's no breath between Brett leaving and the test.
A viewer also found a hole at level 5: if Ivy matches, why didn't she give her own dad a kidney? The profile cut has to answer that.

### How the reel itself is built
- **0-2 s: proof before promise.** Five clips with their view counts (1.3M to 11.8M) on a light page, title on a red bar, and the first sentence is already running.
- **One picture carries the whole video: the ladder.** All six names are there from second 6, but blurred. Each one sharpens when its turn comes, the earlier ones stay as grey text. You always see how much is left and what you don't know
  yet: **an open loop you can look at.**
- **It zooms INTO the object:** ladder -> blur -> one rung fills the screen -> that rung's page. No random cuts.
- **One drawing that grows:** the same page of lines gets red lines (hooks), then yellow (stakes), pink and green (arcs, loops). A colour keeps its meaning to the end.
- Two layouts in turn, full face and drawing + small face, 38 shots in 124 s; inside a shot something always changes on the spoken word.
- One word at a time as caption, always at the same height; the one special word in thin italics.
- His example of misdirection is drawn while he says it: a red dot goes one way along a dashed line, then snaps the other way in green.
- End: the names of known creators circle the ladder, then "comment LADDER". 

## 2. The 12 words: what each one does, and the cartoon version
The reel shows the finished flight for 2.5 s, drops to the ugly first version ("You asked for this / It gave you this"), then adds one thing at a time, 1-2.5 s each.

| Word | What changes in the reel | Cartoon version for us | Use |
|---|---|---|---|
| HDRI sky | the sky colours everything | **One light colour per scene, and it touches the people too**, not only the background. In the comic: white page = safe, dark page = danger | yes |
| Water shader / planar reflection | flat blue becomes water with reflections | A floor reflection only when the story needs it (wet street, phone screen, glasses). Never glossy skin | seldom |
| Textures | surfaces get detail | One small mark per material: wood = 3 lines, brick = 5 bricks. Detail near the action, empty elsewhere | light |
| Normal maps | plastic turns into stone | Thick and thin ink line; we have it | have it |
| Soft shadows | things sit on the ground | Shadow under every foot and object; ours have it. New: **the person's own big flat shadow on the wall = threat** (`Cast`) | yes |
| Ambient occlusion | dark where things meet | Dark line where two shapes touch: under the chin, body on the bed, hand on the table | check it |
| Particles | the waterfall falls | One thing drifting per scene (rain, dust, ash, paper), slow, never in front of a face | yes, one |
| Environment map | glass catches the clouds | Glass = two white diagonal strokes, or it shows what the hero sees | small |
| Volumetric light | you can see the air | **One hard-edged cone of light with a few dust dots** on the loneliest or most important moment (`Beam`) | yes, once |
| Path tracing | light bounces inside | No. This is realism, it costs time and says nothing in a cartoon | no |
| Color grade | a render becomes a film | **The same scene in another mood:** pale, normal, dark. The picture changes the moment the story does | yes |

**Tested on our own comic the same day** (`video/src/gk/light.tsx`, test film `gk/lighttest.tsx`): making the set behind a person paler (`Air`) was the biggest gain: signs and doors were as black as the face and fought with it. `Cast` and
`Beam` read at once. Nothing became realistic. Not proven on viewers yet.

### How the reel itself is built
- **Best picture first, then the fall, then the climb.** Second 0 is the result, second 3.5 the ugly one. For us: show the peak, then how it broke.
- **One flight, no visible cuts, one change at a time.** Because nothing else changes, you see exactly what each word does. For us: at a reveal keep the camera and the pose, change ONE thing.
- **A ragged white line sweeps over the picture and leaves the new version behind it** (~0.5 s). Best transition of the two reels: it says "same place, now you see the truth". Ours is `Wipe`: the lie above the line, the truth below.
- Two lines of text: the word, and under it what your eyes see ("and the glass catches the clouds"). Name + effect, never an explanation.
- Counters at the top (height, speed, 12 boxes filling white -> orange -> red): progress without a word. Fits a clock or money counter of ours, small.
- At 0:33 it falls back to the ugly version for one second ("Same flight") and climbs again: **before/after once more, right before the end.**
- The last frame runs into the first one: a loop.

## 3. What we test (one at a time; a rule only after several videos)
| # | Test | Where | We look at |
|---|---|---|---|
| R1 | `Air` behind every speaking person | kidney Part 3 profile cut, then the next trials | skip rate, watch time |
| R2 | One `Cast` on the villain and one `Beam` on the loneliest moment, never more | same | likes, comments about the picture |
| R3 | `Wipe` on the reveal: same pose, lie -> truth | next new Part 1 | watch time around the reveal |
| R4 | "But / so" check on every joint, one snap in the middle | every script from now, free | watch time |
| R5 | A thing you can see but not read yet (blurred name, covered photo) from second ~5 to the payoff | next new Part 1 | watch time, comments |
| R6 | Peak first, then "this is how it broke" | one trial | skip rate |

## 4. What we don't take
Realistic light, shine and 3D; "comment WORD and I send you the guide" (we have no guide, and our votes already work); teaching and lists; an account's own look.
