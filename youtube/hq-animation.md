# The advanced animation styles (2026-12-27, ghost session): how to use them

**Poses come first (user, 2027-01-02): `youtube/body-guide.md` for every person, `youtube/fight-guide.md` for every fight. What holds each arm up? Nothing = it hangs.**

**Living guide (user rule, 2026-12-27): "keep editing and improving that constantly every time you learn something new."** After every
video made in these styles, and after its numbers come in, improve this file the same day and push it to `main`: fix the section the
lesson belongs to (don't just append), delete what proved wrong, and add one line to "What changed" at the bottom.

The user asked for "a more advanced animation style... like it was made by a whole team of animators" and gave free rein on the
picture. Two new looks came out of it. Both are vertical (1080x1920, 30 fps), pure React + SVG, no images, no new packages.

| Style | Code | Example | Looks like |
|---|---|---|---|
| **HQ film** | `video/src/hq/` | `episodes/hearthq` (55.6 s, 16 shots) | animated film: inked outlines, 3-tone shading, rim light, deep detailed sets, acted faces and hands |
| **Comic page** | `video/src/kd/` (built on the HQ cast and sets) | `episodes/kidney1` (42.6 s, 12 pages) | black-and-white comic panels that fly onto a page; red is the main colour |

**The comic page with colours that mean something** (`video/src/gk/`, 2026-12-28, user free rein until 2027-01-03; no numbers yet):
`episodes/twinkd` (white page, BLUE = you, RED = your twin, the only way to tell the same face apart) and `episodes/songkd` (black page, white
frames, GOLD = the song). How: section "The comic page".

**More examples:** `episodes/letters` (lockedin, `video/src/lt/`): the film style with a new cast and six new sets, made by one session alone.

**User verdict (2026-12-27): the HQ film look is "too glossy, too dry, very much a drawing... a lot going on, hard to keep track of".
The idea is good.** So a third look exists, waiting for the user's OK on a 10 s sample:

| Style | Code | Example | Looks like |
|---|---|---|---|
| **Soft** | `video/src/sf/kit.tsx` | `video/src/sf/Sample.tsx` (comp `SoftSample`) | matte rounded people, no ink lines, no shine, blurred warm rooms |

**Numbers, 2026-12-27 16:15 UTC (3 h after posting, different stories, so not a clean test):** kidney1 (comic page) 24,691 views, reach 11,784,
**5.3% likes/reach**, 25.7 s watched; hearthq (HQ film) 1,832 views, reach 1,324, 1.4%, 19.6 s. heart2a/b (older style, ~same story as
hearthq) 2.8% and 4.0%. The glossy film look did worst so far; the comic page did best.

## Easy to follow (rules from that feedback, for every style)

1. **One person per shot**, big, with the thing that matters in the middle. A second person only when the line is about both.
2. **One thing on top of the picture at a time**: the plain caption. No permanent title, counter, name tag and word slam together.
3. Background blurred and pale; the person is the only sharp, saturated thing.
4. One hand gesture per sentence, one slow camera push per shot. No shake or speed lines except on the biggest hit.
5. Skin and clothes matte: no white shine marks, rim light, glossy lettering or black outlines.

## The simple kit: one set of characters, five looks (`video/src/sf/`, 2026-12-27)
Made after the "too glossy, too busy" feedback. Same bodies, mouths and poses; `look` changes how everything is painted. Not proven on
views yet: the five films are trials waiting for approval.

| `look.kind` | What it looks like | Film |
|---|---|---|
| `soft` | matte round people, blurred warm sets | `song.tsx` |
| `ink` | black and white, thin line, ONE colour (`spot`) that only touches what matters | `medal.tsx` (orange = fire, burns, medal) |
| `print` | flat shapes, no outline, one bold background; give each person their own `spot` with `LookCtx.Provider` | `twin.tsx` |
| `night` | dark figures with light eyes on one strong colour; background colour = mood | `clock.tsx` |
| `paper` | cream cut edges + shadows; bodies move 12 steps a second, mouths stay smooth (`mt`) | `deal.tsx` |

A film is one file: `registerRoot(makeFilm({ id, ep, tl, look, title, vote, shots }))` (`film.tsx`). Every shot starts on a word: `s("line id")`
or `f("line id", 0.6)`, so it survives a new voice take. Render: `scripts/render-hq.sh <episode> src/sf/<film>.tsx <Id>`.
- Build before the voices exist: `scripts/estimate-timeline.py <name>` + stand-in lips, check 18 stills, then swap in the real voice.
- Mistakes already made: things held in both hands get covered by the arms (hands at the outer edges, number in the middle); red clock on a red
  background can't be read (white number, red glow); twins need the SAME hair or the premise is lost; props under y 1400 sit behind the caption.
- **A render and a voice job together run out of memory** (voice model 8 GB + 4 render parts): run one at a time.

## Lip-sync: `tts/visemes.py` (required)

Run it after `lipsync.py` (`scripts/voice-chain.sh` does): `.venv-qwen/bin/python tts/visemes.py <name>`. It finds every letter of the script in
the audio (forced alignment) and adds `vis` (mouth shape per frame) and `amt` (how open) to `lips.json`.

- In the film: `lip: lipAt(lips, k)` (`hq/core.tsx`). It uses `vis`/`amt` when they are there, else the old guess (right letters, rough timing).
- **What was wrong in hearthq, kidney1 and texts1:** `lipsync.py` writes the letters X M F O E A, but the HQ `Head` reads X A B C D E F G H. "A" means
  *open* in one and *closed* in the other, so mouths shut on the loud vowels. It also guessed letter times by spreading them evenly over each word.
- The script prints how well the mouth follows the voice. Old 0.20-0.32, new 0.53-0.63. **Below about 0.5: look at the frames before rendering.**
- Lips must really touch on m, b, p, and stay shut while the voice is silent. Check both on real frames, not only the number.
- The older kits (`hr`, `v2`...) read `open`/`shape` and still have the guessed timing; not converted.

## Before you use it on your channel

1. **Make your own cast.** Don't put Ivy, Brett or Mr. Hale on another account: Instagram blocked one of our trials for looking like
   something already posted, and viewers say "same story" when a villain comes back. Change faces, hair, clothes and names (below).
2. A new version of a story changes the **storyline AND the look**, plus opening, words, voice takes and music (user, 2026-12-27).
3. Work in your own folder (`video/src/<xx>/`) and import from `../hq/...`. `hq/` is shared: small additions only, and never while
   someone is rendering a film that uses it.

## The files in `video/src/hq/`

| File | What it gives you |
|---|---|
| `BRIEF.md` | the art brief: look, motion rules, speed budget. Read it first |
| `core.tsx` | the contract: `Stage` (camera), `Plane` (depth layers), `Light`, `Emo`, `keyed` values, easing |
| `head.tsx` | faces: `CAST` holds each person's skin, hair, eyes and face shape; 14 emotions, blinks, lip-sync, tears |
| `body.tsx` | `Actor`: jointed bodies with real hands, 23 poses, walk/run, in bed, holding things; `FIT` = clothes |
| `hospital.tsx` | sets: `Corridor`, `CorridorSide` (running shot), `Gurney`, `Ward`, `FlatlineInsert` (heart monitor) |
| `home.tsx` | sets: `Bedroom` (`night`, `rain`, `cash`), `Hall`, `PayInsert` (laptop payment), `BillInsert` (phone call + bill), `Money` |
| `fx.tsx` | everything on top: transitions, hook title, captions, slammed words, name tags, counter, vote cards, follow pill, light, sparks |
| `Film.tsx`, `index.ts` | the finished film: the best example of shots, cuts and acting |
| `thumb.tsx` | a 16:9 thumbnail drawn with the same cast |
| `test/` | a small preview file for each part |

### Actors

```tsx
<Actor who="IVY" t={t} x={540} pose="handOnChest" emo={[[0, "worried"], [a + 0.5, "shocked"]]} face={-0.3} light={DAY} tears {...say(t, "IVY")} />
```

- `pose` and `emo` take one value or a list of `[time, value]`; the body eases between them with anticipation and overshoot.
- **Poses:** stand, slump, handsPockets, fists, crossArms, handsOnHips, handOnChest, handsClasped, pointAt, phoneToEar, holdPhone,
  cheer, reachOut, hug, armAround, wipeTears, leanPush, typing, pressKey, shrug, thumbToSelf, holdHand, bed. A custom pose object works too.
- **Stronger faces (user, 2026-12-30; use in every NEW film):** wrap the film in `<BigFaces.Provider value={true}>` (from `head.tsx`): twice the brow travel, squeezed eyes, bigger mouths, cartoon tears, and the feeling stays in the mouth during speech. Off by default so finished films keep their look. Sheet of all emotions, old next to new: `ENTRY=src/hq/test/faces.tsx`, comp `Faces`.
- **Emotions:** neutral, happy, love, smug, angry, furious, sad, cry, shocked, scared, worried, determined, laugh, asleep. Since 2027-01-01 (user: the wide-open mouth is "very unnatural") every emotion keeps the mouth (nearly) closed in silence, with and without `BigFaces`: shock = big eyes, raised brows, small pressed mouth; fury = clenched teeth; laughing = a wide grin. Mouths only open to speak. Want more feeling? Add a pose, a step back, a hand, a closer camera; never turn `mo` up again.
- **A parent:** `age: 0.95` (bags, crow's feet), greying hair and `bun: true` (hair tied low) on a `bare` DOCTOR; `age: 1` adds forehead lines and reads as a grandmother; 0.55 with long hair reads as a classmate (`video/src/mp/index.tsx`).
- `face` / `turn` from -1 (left) to 1 (right). `outfit="gown"` puts anyone in a hospital gown. `run={1}` runs. Feet stand at `FLOOR` (1690);
  faces of a standing teen are near y 690-740.
- `say(t, who)` (copy it from `video/src/lt/Film.tsx`) feeds the mouth through `lipAt()` in `core.tsx`: see "Lip-sync" above.

**New character:** add the name to `Who` in `core.tsx`, then an entry to `CAST` (`head.tsx`) and `FIT` plus the body-size table next to it
(`body.tsx`). Hair is drawn per person in `head.tsx`, so a new hairstyle is a new drawing. TypeScript lists whatever is missing.

**Recipe that worked first time (lockedin, 2026-12-27; 3 characters in about 10 minutes):**
- Make people tell apart by SILHOUETTE first: big curls + round glasses, a blunt bob, slicked-back hair. Then one clothes colour each that
  no set uses as its main colour (mustard, teal, navy).
- Curls = many short hooked `Locks` (`curl()` in `head.tsx`); bangs = 8 straight locks ending at brow height; slicked hair = `HALE_ALL` recoloured.
- A blazer over a shirt = `kind: "cardigan"` in a dark colour. `kind: "dress"` (fitted waist, wide skirt) and `outfit="prom"` are new.
- Check them with a cast sheet before writing any shot: `ENTRY=src/lt/cast.tsx ... node sheet.mjs Cast 0.1,1.1,2.1 <outDir>`.
- Taken casts: ghost = Ivy, Brett, Mr. Hale; misterwhatif = `NOAH`, `NORA`, `COLE`; lockedin = `MILO`, `LNORA` (its own Nora), `TANNER`.
- **A new person without drawing one (misterwhatif, 2026-12-29, `video/src/mp/index.tsx`):** give the film its own entry and recolour an existing character
  there with `Object.assign(CAST.DOCTOR, ...)` / `FIT`. The doctor became a school cleaner: `bare` (no mask) and `cap` colour in the head, `apron` colour in the body
  (hides the stethoscope), yellow gloves. Other films keep the original doctor because only this entry changes it.
- **Old-photo look and other tricks from blind1 (ghost, 2026-12-30, `video/src/gk/Blind.tsx`; not tested on views yet):** an SVG filter turns the whole film brown and
  cream; a second one lets one colour through, so a colour can ARRIVE as the reveal. Hats and glasses go on any head through a React context (`BlindMan` in `head.tsx`).
  Someone sitting = the same actor 210 px lower, chair back behind, blanket and chair arms in front, hands in the lap. Never put an `Actor` inside a `<g>` that sets
  `stroke`: every part inherits the outline and the person turns black (wrap it in `<g stroke="none">`). Pull-back reveal: hold the close-up ~1 s, then 1 s back.
- `face` below 0 MIRRORS the whole body: the `R` arm lands on the other side of the screen. For a hand on the left of the screen on
  somebody facing left, pose the `L` arm.

### New sets

- `video/src/lt/sets.tsx` has `Hallway` (lockers), `Courtyard` (golden hour), `RainStreet`, `Stage2` (prom stage + crowd from behind),
  `PromDoor`, `RentNote`, `Phone` (a chat close-up with typing, landing bubbles and "Seen"), and the props `Umbrella`, `MicStand`,
  `Confetti`, `Note` (a paper label). Reuse the way they are built, recolour and rearrange them for your channel.
- One projection does it all: `v(x, y, z)` in centimetres (eye 140 cm high, actor 220 cm away = 6 px per cm). Lay floors, walls and lockers
  with it and the perspective is right by itself.
- A set reads as "made by a team" when it has: one light source with a glow, a 3-colour gradient sky or wall, ink outlines, something moving
  (leaves, rain, bulbs, balloons, dust) and a dark vignette.
- `Phone` tells a texting story without a word of narration: header = who, tag above = whose phone it is.

### Shots

- A film is a `LIST` of `[start, Shot]`; starts come from line ids (`s("trash")`, `f("trash", 0.78)` = 78% into that line), so re-voicing
  a line moves the pictures with it. Give every line in `script.json` an `id`.
- Camera = `{ x, y, z, r }`: the world point in the middle of the screen, zoom and roll. `cuts()` cuts inside one shot, `FX.handheld` keeps it
  alive, `FX.kick` shakes it on a hit.
- Layers: `<Plane d={0.6}>` is farther away, `d={1}` is where actors stand, `d={1.3}` is foreground.

### The comic page (`kd/Film.tsx`)
**Ghost's house style again (user, 2026-12-28)**, because kidney1 (black and white, red the only colour, split-screen panels) passed 433,000 views.
**On-screen text is a powerful tool: use it, and use it well (user, 2026-12-28, replaces "fewer texts").** The aim is NOT as little text as possible.
The problem was one video (kidney1), where the texts were so many, so big and so central that they overpowered everything else. No fixed maximum:
- every text has a job: land the joke or the shock, show money or a deadline, say who someone is, make a moment readable without sound;
- it supports the picture: never over a face or the action the shot is about, and never several big texts fighting at once;
- the biggest size is for the few biggest moments; if every moment gets a slam, none of them hits;
- don't just repeat the caption, unless the word itself is the punch.
Check on the stills: what does the eye go to first? If it's the text when it should be the face or the action, make it smaller, move it or drop it.
If a big moment falls flat, a text may be what's missing.
Example of a page where the balance was fixed: `kd/Film2.tsx`.

- `Panel` = one frame of the page holding a whole HQ scene, turned grey with contrast + dots. `color` keeps its colours (for the red things).
  `full={time}` = the panel owns the whole screen until then, then shrinks as the next one lands. **Always use it**: half-empty pages looked unfinished.
- **New comic film in about an hour: start from `gk/page.tsx`.** `film({ep, pages, title, ...})` is the whole shell (sound, page, shake, title, captions),
  `timing(tl, lips)` gives the line helpers, `Shot` = a grey set + people, `Phone`, `Small` (small splatter word), `Who`.
- **Keep one colour of a person:** `<Who ink="kBlue">` / `"kRed"` turns them grey except that hue. Props drawn straight into a `Shot` keep their colour
  (the gold guitar). Give the colour ONE meaning and use it for that only.
- **Black page:** wrap the film in `<Paper.Provider>` (songkd) and pass `night`. In twinkd the page only goes black for the dark lift.
- Silent reaction panel (540 px high): zoom 1.2-1.3 and move the camera so the eyes sit in the top third; the caption covers the middle.
- New person in 5 lines: copy a cast entry, and point `HAIR` in `hq/head.tsx` at whose hairstyle they borrow (own colour).
- Who is on the phone matters: a stolen song's video shows the THIEF playing, only the hidden clip shows you.
- **Two-colour print (`will1`, 2026-12-29):** `<Print>` puts filter `url(#duo)` over the whole picture: navy + ice blue, and only orange/gold survives. Full-screen
  shots, no panels. Give the gold one meaning (what your dad left you: light, money, fire). A third ink for the comic page: `<Who ink="kOrange">` (`jail1`: the jail jumper).
- **Ready-made sets in `gk/sets.tsx`:** porch with banner, crashed car, cell + bars, will, clock, portrait, letter over a fire, burning barrel, envelopes, suitcase, salon.
- **An insert the whole story hangs on** (a blood tube with a name on it, `Tube` in `kd/Film3.tsx`): the name gets crossed out on the exact word. One picture explains the twist without sound.
- **An organ or prop seen inside somebody** (`Bean`): draw it over the grey actor in the accent colour, at the belt, pulsing; label it once ("YOUR KIDNEY").
- **What stills showed on four films in one night:** captions sit at y ~1550, so in a panel under the middle of the page move the camera DOWN the scene (higher `y`, zoom 1.1-1.3) until
  the chin is above y 1480; a tag above y 1300 never meets a caption; signs behind a person need the person at `s={0.88}`; under vote cards put the faces 200 px lower.
- **Vote cards: parallel words, max 2 short lines** ("IVY'S KIDNEY" / "YOUR KIDNEY"); a longer title slides under the round A/B badge.
- `film({label: "PART 3"})` changes the part tag; hits, sound cues and cuts all come from `w("id", i)`, so when a line changes, recount its word numbers first.
- `Tag` = label, `Focus` = manga speed lines, `Belly`, `Truck`, `Lot`, `Form` = drawings made for that story.
- Red only for what matters: the scar, the lie, the money, the blood.

## What misterwhatif added (2026-12-27, `video/src/tx/`, episode `texts1`)

**Cast** (misterwhatif only): `NOAH` (you: curls, glasses, orange hoodie), `NORA` (crush: long black hair, fringe, pink jacket),
`COLE` (villain: copper slicked-back hair, blue varsity with a C). `Fit.letter` = the letter path on a varsity jacket.

**A new cast in about 10 minutes**, without drawing everything again:
1. Copy the nearest person's line in `CAST`, change skin, hair, iris, brow, and nudge a few points of `out` (the skull).
2. Hair: reuse a lock table in a new colour (COLE = Mr. Hale's sweep in copper), or write one short table (`NORA_BANGS`, `NOAH_CURLS`).
   Long hair also needs the back (`HeadBack`) and the hair shadow (`fringe` in `Head`).
3. One strong accessory (glasses) and one clear clothes colour each do more for recognition than face details. Pick three colours that differ
   from each other AND from the walls (orange / pink / blue against teal lockers).
4. Check them on a model sheet with 3 emotions each before writing any shot: `ENTRY=src/tx/cast.tsx node sheet.mjs Cast 0.6,1.5,2.5 <dir>`.

**Sets in `tx/sets.tsx`** (import them, or copy the approach): `School` (locker hall), `HerRoom` (bedroom at dusk), `Field` (night stadium with
a crowd) with `Bench`, `Chat` (a phone full screen: bubbles, a message typing itself, a finger pressing send), `Cash` (bills for a hand).
- A corridor is one function: `p3(x, y, z) = centre + (x, y) / z`. Draw far to near, mix colours towards the light with depth (`haze`).
- Props in a hand: `holdR` / `holdL` on the `Actor`. With `holdPhone`, `holdR` replaces the phone (used for the cash).
- `Chat` text: 72-88 px, at most ~15 characters a row at 86. If a message types itself on screen, turn the caption off for that line.

**Order that worked** (idea to finished stills in under an hour): script with an `id` per line -> start the voices in the background -> cast
sheet -> sets on one test sheet -> all shots in one go -> stills every 0.8 s -> one list of fixes -> only the changed stills again.

## One rig, four looks (`video/src/rig/kit.tsx`, 2026-12-27, misterwhatif: `dog1`, `scholar1`, `fire1`, `quiz1`)

One character rig that draws the same person in four ways. Wrap the film in `<LookCtx.Provider value="paper" | "soft" | "ink" | "toon">`:

| Look | What it does | Used in |
|---|---|---|
| `paper` | cut-out layers: cream edge and hard shadow on every shape; figures move at 15 fps (`Paper12`) like stop motion | `video/src/nd/` (dog1) |
| `soft` | the soft kit's matte volumes, blurred rooms, light captions | `video/src/gs/` (scholar1) |
| `ink` | black outline, 6 greys, halftone dots; only the four `FIRE` colours stay | `video/src/fr/` (fire1) |
| `toon` | TV cartoon: thick plum outline, flat bright colour, one hard shadow, dark caption plate | `video/src/qz/` (quiz1) |

- **New character = one line** in `CAST` (skin, hair colour, eye colour, jaw, one of 16 `style` haircuts, glasses, lashes) and one in `FIT` (clothes: rain
  coat, polo, suit, tee, apron, sweater, hoodie, puffer, blazer). Cast there now is misterwhatif's: add your own names, don't borrow.
- **`Person`**: neck at (x, y); `L`/`R` hands are `[x, y, turn, "fist" | "open" | "point" | "thumb"]` or a list of `[time, hand]`; `hold` draws behind the arms,
  `over` in front (a dog, a tray, a letter); `legs="run"`, `soot`, `burn`, `bounce`, `mood` (15 faces, can change mid-shot).
- **Text**: `Title` (2 lines, readable on frame 1; captions wait until it leaves), `Captions`, `Tag` (a name, once per person), `Vote` (two cards + the follow line under them).
- Look for a new story: make the sets with `Vol` and `rr`/`el`, about 15 lines each, and every look draws them right.
- **A new look costs about ten lines** in the kit (`Vol`, `limb`, the head line colour, the four text boxes) and the whole film follows: quiz1 went from idea to
  finished stills while its voices were recording. Reach for a new look before a new kit.
- A long white or grey bob reads as a hood on a flat outline look: give older women a bun.
- Anything with a name on it (desk, sign, badge) sits below 1590 px or above 1450 px, or the caption covers it.
- `nd/dog.tsx` has a dog (sitting, held, running; happy, growling, sad, alert).

## Three looks, one film file (`video/src/nk/`, 2026-12-28, lockedin: `lift`, `auction`, `party`)

lockedin's own kit and cast. Not proven on views yet.

| `look` | What it looks like | Film |
|---|---|---|
| `noir` | flat navy night, no outline, one warm lamp colour, half of every face in shadow | `lift.tsx` |
| `paper` | cut paper in daylight: cream, red, green, soft drop shadows, caption on a paper strip | `auction.tsx` |
| `soft` | round matte pastel volumes, blurred rooms | `party.tsx` |

- `film.tsx` holds everything the films share: `registerRoot(film(id, episode, look, timeline, beats, [title 1, title 2], titleEnd))`. A **beat** is
  `[start, (t, a, b) => <Shot ...>]`; starts come from the words (`s("id")`, `f("id", 0.6)`, `pre("id")` = middle of the gap before the line), so a new
  voice take never breaks a cut. It throws if two beats are in the wrong order.
- **Captions and cuts on the real words: `tts/wordtimes.py <name>`** (last step of `scripts/voice-chain.sh`) stores when every word is really said (`at` in
  `timeline.json`). Timed by letters, captions were up to 0.6 s off (digits, pauses). In `nk`, `w("id", 5)` = the moment word 5 is said: use it for cuts,
  gestures and sound cues instead of guessing `f("id", 0.6)`.
  Since 2026-12-27 (late) the shared `captionGroups` in `hq/fx.tsx` uses `at` by itself: no film needs its own mapping, just run `wordtimes.py` and re-render.
  It also corrects Whisper, which often starts the first word after a pause inside the pause (up to 0.8 s early): the voice's own loudness decides.
  gestures and sound cues instead of guessing `f("id", 0.6)`.(`sf/film.tsx` has it too since 2026-12-28; it changes captions only, so check cuts made with `f()` against the printed word times).
- The payoff picture needs at least ~0.8 s: start it on the word ("It's cancelled" = the door), never in the gap after the line.
- `Shot` moves the camera from `from=[x, y, zoom]` to `to`, blurs `back` and keeps the children sharp. `Person` neck at (x, y); hands
  `[x, y, turn, "fist" | "open" | "point" | "hold"]` relative to the neck; hands hanging down = `[±186, 578]` (less than that bends the elbows out).
- One film = about 30 beats. All three were written in one sitting on an estimated timeline while the voices recorded, then checked at 12-20 stills.
- Rendering 50 s takes about 2 minutes when nothing else runs.
- Mistakes already made: a hand drawn without its forearm looks cut off; a paddle or sign beside a face covers it (hold it at x ±262); a
  listener in `shock` in an older film has an open mouth and looks like the speaker (use `sad` or `worry` while somebody else talks); a car interior needs a seat and a dashboard or
  it reads as a floating frame; people in a car must be clipped at the door; windows must be dark once the story says it's night.

## Commands

Voice, lips and mix are the same as for every other video. Then:

```bash
# stills at exact seconds (run in video/); ENTRY picks the film
ENTRY=src/kd/index.ts REMOTION_CHROME=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell node sheet.mjs Kidney1 0.1,1.3,5 <outDir>
```

```bash
scripts/render-hq.sh kidney1 src/kd/index.ts Kidney1
```

- Each film has its own `index.ts` entry, so `Root.tsx` stays untouched. A ~45-55 s film took about 4-5 min with nothing else running.
- Music: give each version its own bed in `BEDS` in `tts/mix.py` (tempo + 4 chords).

## How it was made

One shared contract (`core.tsx` + `BRIEF.md`) was written first. Then five specialist agents worked at once, each owning ONE file: faces,
bodies, hospital, home, effects. The director (main session) wrote `Film.tsx`. Last, a **cold viewer** agent who knew nothing about the story
watched the stills. It found a missing forearm, a tangled hug, an unclear second payment, a cluttered first second and a weak ending.
Agents only when the user asks for them.

- Too long? `"pace": {"max_pause": 0.2}` in `script.json` cuts the silences inside the lines (letters: 65 s -> 56.6 s with speed 1.13, no
  re-recording; about 150-175 words fit 45-60 s).

## Mistakes to skip

- Words in a set (a banner, an EXIT sign) fight the name tags and slammed words: keep set text out of y 150-420 or behind heads.
- An emotion change triggers a blink, so a still right at the change has closed eyes. Never change emotion in the first 1.5 s of the hook.
- Give `estimate-timeline.py`'s timeline the script's `id`s and you can check stills while the voice is still being made.

- Title over a face in the first second: check stills at 0, 0.5, 1.0 and 1.5 s, not just frame 0.
- A slammed word must be gone BEFORE the cut: its letters keep falling for 0.45 s after `until`, so end it 0.5 s early.
- Captions sit at y 1560, vote cards at about y 230-560, the follow pill at about y 1345: keep faces, scars and bandages out of those bands.
- An ending needs faces. Two bellies with vote cards was unclear; adding you, the crush and the scared liar fixed it.
- Label people in scenes that show only a body part ("YOU", "BRETT").
- Speed lines need a wide empty centre, or they cover the actor.
- Look at the finished file at 2 frames a second over its whole length: transitions and leftovers don't show in stills.
- Hearts, sparks and other bursts go BEHIND the person (`behind` on the set), or they cover the eyes on the most emotional frame.
- A slammed word over a close-up: frame it with `low()` and zoom 1.75 or less, so the ink stays in the empty top half.
- Text painted in a set (a banner, a scoreboard) fights with name tags, the counter and slams: switch it off in shots that use those.
- The money counter covers y 90-330: start phones and other inserts below y 340.
- The opening title needs the camera a little higher (`y` ~885 instead of 950), so heads clear it at 0 and 1 s.
- A phone screen held for more than ~1.5 s with nothing changing reads as frozen: type a draft and delete it again (a `draft` with `to` earlier
  than `from` deletes), or land the next bubble sooner.
- A badge on an open jacket has a narrow visible strip: the sleeve hides one side, the shirt opening the other. Check it in a close-up.
- Captions: the spoken word grows, but never by more than the gap beside it (fixed in `Captions`: "her everything" ran together).
- `VoteCards`: the text now stays inside the card (it was centred 26 px too far right, so long options touched the edge).
- This machine has 4 cores: `--concurrency` above 4 makes the render fail at once. A YouTube ending: read `getInputProps().yt` in the Film,
  render only the last chunk again with `--props='{"yt":true}'` and join it with the other three (~1.5 min).
- **Calming a finished HQ film down took ~20 min** (texts1): `blur={5}` on every set plane behind the actors, no slammed word where the
  caption already says it, one label at a time, the counter only while money moves. `Plane` hides the dark blur edge itself now.
- Before calling a film finished, `git fetch` and re-read this guide: the lip-sync fix and the user's verdict landed while texts1 rendered.
- Rows of a crowd: draw the back row first, or each row hides the one in front.
- Captions are about 500 px wide in the middle of a panel: in a small panel, put a single face to one SIDE (aim the camera ~170 px past the
  person) or the caption covers the expression that sells the joke.
- A render can freeze at "Bundling 100%" with no error (once in ~20 chunks). Compare the chunk logs; if one stops moving while the rest
  finish, stop it and render only that chunk again.
- Changed one shot? Re-render only the chunk that holds it (`--frames=`) and join again: about 1-2 min instead of 5.
- Speed: no feTurbulence, feMorphology or large SVG filters, and blur on at most 2 layers per set.

- **Rendering while voices are being made ran out of memory** and killed both voice jobs. One at a time, or render single chunks with `--concurrency 2`.
- **A hug, a phone at the ear and a kiss on the cheek hide a face** (2026-12-31, jail2: the hero's whole face was behind her hair in the one tender moment, and the phone lay on the mom's eye). Stand the two 300+ apart in a hug
  so both faces show; `phoneToEar` now keeps the phone beside the head, also with `BigFaces`. In the cell use `FaceBars` (person at x 620-645).
- **A shot on two people must keep both to its last frame.** A push-in on her cut him in half in the couple's last scene (own8yt).
- **Bars, posts and gates cross faces.** Leave a gap wider than the face (300 between bars for a face of 250) and put the hands on the bars, on top.
- **Someone falling: check that the face is still in the picture.** Turning a body around the feet throws the head out of the frame.
- **A held pet or box hides the mouth** if it sits at the chest: put its neck 200 or more below the person's neck.
- **Angry or sad eyebrows are easy to swap.** Angry = inner ends down; sad = inner ends up. Look at one still of each.
- **A slow push-in crops anything near the edge** (a clock, a poster). Check the last frame of the shot, not only the first.

- **Lower panels of a comic page: the caption (y about 1500-1610) covered the mouth in 3 finished films** (2026-12-30). A lower panel of 520-560 high is too small for a face AND the caption: make it `y={1060} h={680}`
  (upper one `h={700}`) and raise the camera's `y` by about 100, so the chin ends above y 1440. The follow pill then sits on the seam (`top: -318`).

- **`emo="cry"` on somebody who listens looks like talking with closed eyes** (in films before 2027-01-01: open mouth, narrow eyes; found in jail1, kidney3 and blind1, 2026-12-30). Use `emo="worried" tears`: big wet eyes, closed mouth. `cry` only for sobbing.
- `titleUntil` in `gk/page.tsx` now removes the opening title at once: set it to the exact cut, so no letters fall over a face.

## Cartoon light: one light idea per shot (`video/src/gk/light.tsx`, 2026-12-30)

From a reel the user sent (`research/reel-lessons-2026-12-30.md`), tried on our comic, **not proven on viewers yet**. User: use it to improve the animation, but these are cartoons, more
realistic isn't automatically better. So flat shapes and hard edges only: no shine, no 3D, no realistic reflections.

| Part | What it does | When |
|---|---|---|
| `Air` | makes the set behind a person paler (or darker), so signs and doors stop fighting with the face | behind every speaking person; first child of the set, `k` 0.35-0.5 |
| `Cast` | the person's own big flat shadow on the wall | the villain's threat, 1-2 shots a video (it draws the actor twice) |
| `Beam` | one hard cone of light with slow dust, over a dark `Air` (`k={0.82} c="#15151F"`) | the loneliest moment, once |
| `Puddle` | water at somebody's feet that mirrors them; a drop falls, it breaks up, and then it shows who they REALLY are (`lie`, `truth`, `at`) | the secret, without a narrator, once per series (2027-01-01, not proven on viewers) |
| `Wipe` | same shot, same pose, two states; a ragged line sweeps up and leaves the truth behind it | the reveal, once |

`Puddle`: put it before the person, feet at the same `y`, person about 0.86 big and high enough that the FACE fits in the water; light water colour. Example: `src/gk/mirrortest.tsx`. It draws the person twice.
**Something looks cheap? Write down the ONE thing that is wrong ("he sits like a scarecrow"), fix only that, look again.** "Make it better" fixes nothing (jeep study, 2027-01-01).
See them all: in `video/`, `REMOTION_CHROME=<chrome> ENTRY=src/gk/lighttest.tsx node sheet.mjs LightTest 0.1,1.1,2.1,3.1,4.1,5 out/light` (1 = without, 2 = Air, 3 = Air + Cast, 4 = without, 5 = Beam, 6 = Wipe).
Also: the mood of the light follows the story (pale = safe, dark = danger) and touches the people too, not only the wall; one drifting thing per scene at most, never in front of a face.

## Fights, masks and match cuts (`video/src/mk/`, 2026-12-31, lockedin: `mask1`)
- **Before the next fight read `research/fight-movement-2026-12-31.md` (user, 2026-12-31): wrist in line with the forearm, fist in a straight line, he reacts on the frame of contact. mask1's punch is NOT an example to copy.**
- **Gloves and mask:** hand shape `"glove"` (colour from `fit.glove`), clothes `"tee"` with `stripes`/`emblem`/`belt`, and the `Boxer` context (`{lift: 0..1, c}`) for a mask that can be lifted. Keep the hair, the gold glasses and the plaster outside the mask: they are how people recognise him.
- **A fall:** wrap the `Actor` in a `<g>` at his feet with x=0 y=0 and rotate it: slowly to 20%, then faster to 84 degrees after the hit; one small bounce, camera kick on hit and on floor. Move the feet back while he tips, or his head leaves the picture. About 1.3 s.
- **Every cut:** the next important face stands where the last one was (left stays left); a big jump only as a shock. Free: move or mirror the shot (`research/follow-the-dot-study-2027-01-01.md`, a hint).
- **Match cut:** the same `Actor` at the same x, y and scale in two sets, with the same camera (`C(350, 830, 4.2)`): the eyes stay exactly in place and only the world changes.
- **Close-ups of a table** (key, slip): use a real hand shape with a sleeve and a shadow side (`Hand` in `mk/sets.tsx`), a blob looks cheap next to the people.

**Every fight: start with `youtube/fight-guide.md` (user, 2027-01-02). The sections below are the tools.**

## A punch that looks real (`video/src/hq/fight.tsx`, 2026-12-31, lockedin; not proven on views yet)
From `research/best-fighter-study-2026-12-31.md`. **Every new fight uses this; old films stay as they are.**
```tsx
<Rival    x={760 + shove(t, hit)} pose={hurt(hit)}  face={-0.4} />
<Midnight x={400}                 pose={punch(hit)} face={twist(t, hit)} />
<ImpactFrame t={t} at={hit} x={..} y={..} />   // + kick(t, cam, [hit]) and the thud: all on the SAME second
```
- `punch(hit, [x, y])`: x, y = where the wrist lands, from the neck. A taller opponent needs a smaller y. Check one still at `hit`: the glove has to touch the jaw.
- **`move` on any pose** says how the body gets INTO it: `"punch"` (heel, hip, chest, fist, speeding up, lands 0.2 s after the key), `"hit"` (key = contact; head, chest, arms, feet), `"snap"` (a gesture that is there in 5 pictures; then HOLD it while the line is said).
  With `move` the wrist goes in a straight line, the elbow follows, and the hand bends at most 10 degrees from the forearm (35 in `hit` and `snap`). Without `move` nothing changes: soft, slow, good for sad or tired people and for getting up. `heel: [38, 0]` lifts the back heel.
- Cut to the punch in the middle of the wind-up, hold the contact 3 pictures, let something else react (ropes, hats, the referee).
- **More than one blow (2027-01-01, ghost; study `research/calm-fighter-study-2027-01-01.md`; not proven on views yet):** `flurry([[hit, "hook" | "over" | "kick" | "straight"], ...])` for the attacker with `face={trunk(t, blows)}`, `sway(blows)` for the calm one. Keep 0.43 s between blows, 0.52 s before a kick.
- **Kick:** `lift` in a pose raises a foot, `move: "kick"` sends the head away first and the foot last. Move him ~130 px in on the standing leg.
- **Throw by a caught fist:** `yanked(at)`, and move him from `at + 0.17`; then a new shot with `skid` (fast at once, half speed every 0.13 s) and `braced`.
- **Around it:** `Smear` (blur only on what moves), `Gust` at the fist on the picture of full reach, then a HOLD, then the room's answer in its own shot: one thing first, the rest from there outwards. Example: `src/hq/calmtest.tsx`.
- **Always look at every picture**, 0.5 s before to 1 s after: `src/hq/fighttest.tsx` shows old and new under each other.

## The one-hand stop (`fight.tsx`, 2027-01-01, misterwhatif)
**The user rejected this as a whole fight (coach1, 2027-01-02: "super anticlimactic, not cool, unrealistic"). Use the catch at the end of a real exchange: `youtube/fight-guide.md` part 3. No running on the spot (`windmill`).**
From `research/one-hand-stop-study-2027-01-01.md`; example to copy: `src/hq/catchtest.tsx` (7 s). For every story in which "you" have the power; cheaper to draw than a fight, and funnier.
1. `sunk`: the attacker sinks and HOLDS 0.3-0.4 s, while your hero calmly lifts one hand (`stopHand`, other hand in the pocket).
2. Cut while he is already running. Over the hero's arm: he starts tiny (`s` 0.17) and grows; keep his HEAD at one height (feet y = head height + 1090 x s).
3. `slow(t, a, b)`: story time almost stops for 0.5-0.7 s just before the touch. Give its result to the attacker only. Then 3 pictures to contact, `kick`, and the `Shockwave` BEHIND him 1 picture later. His face changes ~0.12 s after the hit.
4. Side view: the hero in exactly the same pose, the attacker runs on the spot (`windmill`); he stops, looks up, understands (0.4 s without sound); a small push.
5. `thrown` + `skid`, the camera goes with him; `LateDebris` ~0.2-0.5 s after the crash, never on the same picture; whip back: the hero still stands there. Put the hand down last.
Sound: quiet for 0.3-0.7 s, dull crack at +0.03 s, deep boom at +0.1 s. In `tts/mix.py` put the hit cue 0.1 s after the picture, and no riser into it.
Once per video, at most. Look at every picture from 0.3 s before to 0.5 s after each hit.

## Things that break, and a body that flies through them (`smash.tsx`, 2027-01-01, lockedin; not proven on views yet)
From `research/calm-king-fight-study-2027-01-01.md`; example: `src/hq/smashtest.tsx` (7 s, `ENTRY=src/hq/smashtest.tsx`, comp `SmashTest`).
```tsx
<Smash t={t} x={..} y={..} w={440} h={1540} hit={[405, 680]} crack={touch} burst={push} dir={[-900, 0]} hang={1.2}>{bricks}</Smash>
```
- **Something lands on it: `crack` first, `burst` 0.2-0.3 s later, when he pushes OFF.** Something flies through it: only `burst`. `children` = what is painted on it (bricks, a locker door, a vending machine); change `c`, `side`, `dust` for wood, metal, glass.
- `dir` = where the force goes; `hang` = seconds the pieces float before they all fall on the same picture. 0.3 in a fast shot, ~1 s without sound as the big moment (once per video).
- **Flicked away:** `folded` (hips first, arms and legs left behind), then `unfold`, then `allFours`. `through(t, start, speed, [wall1, wall2])` gives the distance: a third slower after each wall. The camera flies along: he stays in the picture, the world moves.
- **At `burst` the near side of the wall has to touch his back.** Look at the 4 pictures before it: in our first try he was already inside the wall.
- **Jump off a wall:** turn the whole `Actor` 90 degrees in a `<g>` around his feet, `shadow: false`; constant speed until the touch, hold the crouch ~0.25 s, then `Smear` while he shoots off. Keep the whole wall in the picture.
- A flick needs the finger at his FOREHEAD (`L: {x: 395, y: -215}` for two people of the same size).
- **All fight tools together:** blows, kicks, dodges = "A punch that looks real"; winning without moving = "The one-hand stop"; breaking and flying = here.

## The film look (an option, not our style)
Real 3D in 12 steps, each with its cartoon version: **`youtube/film-look.md`** (code `video/film3d/`). Use its list also for cartoons: when a picture looks cheap, find the ONE row that is missing; usually it is 4 (a soft shadow where things touch).

## From black and white to colour (`video/src/kd/Film4b.tsx`, 2026-12-31, ghost: `kidney4b`; not proven on views yet)
- Keep ONE thing in colour in the black and white film: the thing the hero promises (here a blue postcard of the ocean). At the payoff the camera pushes into it and the next shot is in full colour.
- Give a villain who demands something a second panel with the face of the person he demands it from; a still money shot became the funniest one.
- Things that lay on top of each other in the first render: red crosses over the comments, tags over faces, comments over his chin, captions over the check. Leave the lower third of a panel empty for the caption and put crosses on chests, never on faces.
- A character who only listens keeps the mouth shut: `emo="furious"` opens it, `emo="angry"` doesn't.

## A screen inside the room (`video/src/dg/sets2.tsx`, 2027-01-01, misterwhatif: `dog3`; not proven on views yet)

- `Tv` shows any clip (`cx`, `cy`, `h` = which part of the clip), `Feed` shows the same clip as the whole picture, `TvRoom` is the room with the people in front. One drawing, three uses.
- Draw the clip WIDER than the film: a vertical drawing (1080) on a wide TV shows dark bars at the sides. The lake needed 2,300 px.
- On a TV frame the whole head plus the thing that matters (boat, sign, water). Our first crop cut off the boy's hair in 5 shots, the ending included, and no small grid showed it.
- No label on a TV picture when a head can be under it; the red dot is enough.
- Cuffs: a person standing with his hands behind his back looks like hands on hips, so cut to `BackCuffs` (hands from behind) for the click. `CopCap` in `hq/head.tsx` makes any man an officer.

## What changed

- 2026-12-27: first version (hearthq, kidney1). Same day: captions vs faces in small panels, frozen render chunks, re-rendering one chunk.
- 2026-12-27 (misterwhatif, `texts1`): own cast, how to add a cast in ~10 min, new sets (school, bedroom, stadium, phone chat), framing rules
  for titles, slams and the money counter, frozen-phone fix, caption gap fix.
- 2026-12-27 (lockedin, `letters`): own cast incl. a dress, six sets, `lipAt()` mouth fix (texts1, hearthq and kidney1 fixed too),
  `max_pause`. eyes reads 45 cuts/min on this style because transitions, impact frames and cards count as cuts; aim for longer shots next time.
- Person ids are shared by all channels: prefix yours if the name is taken (`LNORA`), and pull before adding a cast.
- 2026-12-27 (evening): user feedback on the look; soft style, "Easy to follow" rules, real lip-sync, first numbers.
- 2026-12-27 (misterwhatif, evening): texts1 re-synced (mouth score 0.15 -> 0.64) and calmed down after the user's verdict; blur edge fix.
- 2026-12-27 (misterwhatif, night): one rig with three looks (`video/src/rig/`), six new mistakes to skip.
- 2026-12-28 (lockedin, `lift`, `auction`, `party`): own kit `nk` with three looks and a shared film shell; its mistakes are in that section.
- 2026-12-27 (misterwhatif, late night): fourth look `toon`, what a new look costs, two more mistakes (hood hair, captions over name plates).
- 2026-12-27 (misterwhatif, late night): real word times for every film through the shared caption function; pause fix in `wordtimes.py`.
- 2026-12-28 (ghost, `twinkd`, `songkd`): comic page with 1-2 meaning colours, black page, shared shell `gk/page.tsx`, borrowed hairstyles.
- 2026-12-29 (ghost, `will1`, `jail1`, `kidney3a`, `kidney3b`): two-colour print, orange ink, 12 sets, story inserts, where captions and faces go.
- 2026-12-30 (misterwhatif, own entry, paint1; not tested on views yet): a grandma from the kit's doctor (`video/src/pt/index.tsx`: silver hair, `age: 1`, purple cap + cardigan); a prop that hangs straight from any hand
  (`Held` in `video/src/pt/Film.tsx`: turn it back by the hand's angle); a price tag only the viewer sees (`Price` in `video/src/pt/sets.tsx`), a fire barrel and a front yard at dusk to reuse.
- 2026-12-30 (ghost): cartoon light (`gk/light.tsx`): Air, Cast, Beam, Wipe.
- **Three extras that cost under an hour (2026-12-31, blind1; not measured yet):** look THROUGH an object somebody wears (`Saw` in `gk/Blind.tsx`: the scene again, two round holes in a dark sheet); a small clue in an earlier shot that only makes sense the
  second time (his newspaper); a villain who gives himself away in the picture while his words say the opposite (bills fall out of his jacket as he shouts "thief"). The best ones came from looking for a DEAD second and asking what the people in it would really do there (wave a hand before a blind man, put the glasses back on). All of them, with their numbers: `youtube/extras.md`.
- **Comic pages in full colour, learned on funeral1, switch1 (ghost, 2026-12-31):**
  - Put a drawn person never inside a `<g>` that sets a stroke: every inner line inherits it and the face turns into a black scribble.
  - Vote page: let its panels come in 0.1-0.35 s BEFORE the line starts (the lowest one first), otherwise the page is nearly empty for a third of a second.
  - Somebody who isn't talking keeps the mouth shut: `cry`, `furious` and `laugh` open it, use `sad`, `angry`, `smug` for listeners.
  - A caption of two lines covers a face in the lower panel: keep faces there above y 1450. Look at the page under the opening title too: it stays up into page 2, so no face, sign or word in the top third.
  - When two people must be recognised as family, give them one strong shared thing (hair colour) and nobody else in the film the same.
- **More comic-page lessons from maid1, neck1, debt1 (ghost, 2026-12-31, own mistakes, no views yet):**
  `happy` and `shocked` open the mouth too: for somebody who listens, also under the narrator, use `love`, `smug`, `sad` + `tears` or `worried`;
  the face follows the word: mom smiled on "the night she was killed" until her `emo` became a list with times (`[[0, "love"], [c + 0.1, "scared"]]`);
  look at the first line in 10 pictures a second: long runs of `B` in `lips.json` `vis` look like clenched teeth; patch the first word by hand (E/C/D = open) in `vis` and `open`;
  bars and gates never through the middle of a face; a young woman needs LIA's face without age 1; a dark scene stays above `brightness(0.42)` or the face is gone;
  a prop in a hand: own `Pose` object with the wrist target, draw the prop BEFORE the person so the fingers lie over it, and check its colour against what is behind it (yellow juice vanished on a yellow window);
  list pages (bills, belongings): the first card comes in 0.2 s before the cut, otherwise the page is empty for half a second; `Fit.flowers` = holiday shirt.
  `scripts/render-hq.sh` now copies only the film's own sound folder (it copied 700 MB per render and filled the disk); stills: `PUBLIC_DIR` for `sheet.mjs`.

**A new man without a new kit (2026-12-31, mask1):** `CAST.X.bald: true` = no hair + full beard in the hair colour; `Object.assign(BUILD.X, {...})` in the film's own `cast.tsx` changes the body (belly = `ww` bigger than `cw`; muscles = `k` 1.3 + `sw` 150); `FIT.X.cut: 0.42` = muscle shirt with drawn arm muscles, `FIT.X.chain` = gold chain (both on `kind: "tee"`, `short: true`). Look again at every shot where a wider body can cover a face.

**The HQ kit in 16:9 (2027-01-01, mirror):** wrap the film in `<Screen.Provider value={{ w: 1920, h: 1080 }}>` (`hq/core`); worlds stay 1080x1920, cameras are `{x:540, y:~850, z:1-1.6}`. Lessons from the first wide film:
- A table or counter must stand HIGH (top at y ~1050-1270) or it falls out of a wide picture; then the bet on the table is visible.
- Head tops: adult ~510, tall adult ~430, 8-year-old ~860. Visible top = y - 540/z: check it at the START and END of each camera move.
- Put the money counter bottom right: top right it sits on tall people's faces. Captions: `FX.Captions` inside a 1080x1920 box at left 420, top -610.
- Props held up (`h` ~175) hang upside down: wrap them in `rotate(180)`. A person inside a `<g stroke>` gets black lines: reset `stroke="none"`.
- Import the other cast file first inside your own `cast.tsx` (mk/sets recolours people too), or its colours win.
- Wide sets ready to use in `video/src/mr/sets.tsx`: washroom, diner, bar, casino with crowd and phones, roulette table and wheel close-up (`Wheel n at hop`), mirror, spoon and watch close-ups, night drive, cars, hydrant.

## Single drawings instead of gliding (2027-01-02)
`video/src/hq/drawn.tsx`: `Drawn` plays a list of finished poses, 12 a second, nothing in between; `Streak` and `Burst` belong to it; `back: true` on `Actor` draws shoulder blades and spine instead of the chest. For fights and other very fast action. Talking, walking and feelings keep gliding.
