# The advanced animation styles (2026-12-27, ghost session): how to use them

**Living guide (user rule, 2026-12-27): "keep editing and improving that constantly every time you learn something new."** After every
video made in these styles, and after its numbers come in, improve this file the same day and push it to `main`: fix the section the
lesson belongs to (don't just append), delete what proved wrong, and add one line to "What changed" at the bottom.

The user asked for "a more advanced animation style... like it was made by a whole team of animators" and gave free rein on the
picture. Two new looks came out of it. Both are vertical (1080x1920, 30 fps), pure React + SVG, no images, no new packages.

| Style | Code | Example | Looks like |
|---|---|---|---|
| **HQ film** | `video/src/hq/` | `episodes/hearthq` (55.6 s, 16 shots) | animated film: inked outlines, 3-tone shading, rim light, deep detailed sets, acted faces and hands |
| **Comic page** | `video/src/kd/` (built on the HQ cast and sets) | `episodes/kidney1` (42.6 s, 12 pages) | black-and-white comic panels that fly onto a page; red is the main colour |

**Not proven yet:** as of 2026-12-27 13:15 UTC hearthq has just been posted as a trial (8 views) and kidney1 is not posted. The surgery
reel that passed 100K (heart1) used the OLDER style (`video/src/hr/`), so its story and its two end options did that, not this look.
Results go in the `youtube/ghost-series.md` "New starts" table (rows 13 and 14). Judge the styles there before moving a whole channel.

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
- **Emotions:** neutral, happy, love, smug, angry, furious, sad, cry, shocked, scared, worried, determined, laugh, asleep.
- `face` / `turn` from -1 (left) to 1 (right). `outfit="gown"` puts anyone in a hospital gown. `run={1}` runs. Feet stand at `FLOOR` (1690);
  faces of a standing teen are near y 690-740.
- `say(t, who)` (copy it from `Film.tsx`) feeds the mouth from `lips.json`.

**New character:** add the name to `Who` in `core.tsx`, then an entry to `CAST` (`head.tsx`) and `FIT` plus the body-size table next to it
(`body.tsx`). Hair is drawn per person in `head.tsx`, so a new hairstyle is a new drawing. TypeScript lists whatever is missing.

### Shots

- A film is a `LIST` of `[start, Shot]`; starts come from line ids (`s("trash")`, `f("trash", 0.78)` = 78% into that line), so re-voicing
  a line moves the pictures with it. Give every line in `script.json` an `id`.
- Camera = `{ x, y, z, r }`: the world point in the middle of the screen, zoom and roll. `cuts()` cuts inside one shot, `FX.handheld` keeps it
  alive, `FX.kick` shakes it on a hit.
- Layers: `<Plane d={0.6}>` is farther away, `d={1}` is where actors stand, `d={1.3}` is foreground.

### The comic page (`kd/Film.tsx`)

- `Panel` = one frame of the page holding a whole HQ scene, turned grey with contrast + dots. `color` keeps its colours (for the red things).
  `full={time}` = the panel owns the whole screen until then, then shrinks as the next one lands. **Always use it**: half-empty pages looked unfinished.
- `Tag` = label, `Focus` = manga speed lines, `Belly`, `Truck`, `Lot`, `Form` = drawings made for that story.
- Red only for what matters: the scar, the lie, the money, the blood.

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

## Mistakes to skip

- Title over a face in the first second: check stills at 0, 0.5, 1.0 and 1.5 s, not just frame 0.
- A slammed word must be gone BEFORE the cut: its letters keep falling for 0.45 s after `until`, so end it 0.5 s early.
- Captions sit at y 1560, vote cards at about y 230-560, the follow pill at about y 1345: keep faces, scars and bandages out of those bands.
- An ending needs faces. Two bellies with vote cards was unclear; adding you, the crush and the scared liar fixed it.
- Label people in scenes that show only a body part ("YOU", "BRETT").
- Speed lines need a wide empty centre, or they cover the actor.
- Look at the finished file at 2 frames a second over its whole length: transitions and leftovers don't show in stills.
- Captions are about 500 px wide in the middle of a panel: in a small panel, put a single face to one SIDE (aim the camera ~170 px past the
  person) or the caption covers the expression that sells the joke.
- A render can freeze at "Bundling 100%" with no error (once in ~20 chunks). Compare the chunk logs; if one stops moving while the rest
  finish, stop it and render only that chunk again.
- Changed one shot? Re-render only the chunk that holds it (`--frames=`) and join again: about 1-2 min instead of 5.
- Speed: no feTurbulence, feMorphology or large SVG filters, and blur on at most 2 layers per set.

## What changed

- 2026-12-27: first version (hearthq, kidney1). Same day: captions vs faces in small panels, frozen render chunks, re-rendering one chunk.
