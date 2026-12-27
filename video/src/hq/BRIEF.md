# HQ style brief (read fully before writing code)

Goal: one ~48 s vertical story video (1080x1920, 30 fps, Remotion = React + SVG/CSS, no images, no new packages) that looks
like a whole studio of 2D animators made it: a modern animated feature / high-end anime-cartoon look. The channel's old look
(flat shapes, round heads, stick limbs, blank rooms) is exactly what we are leaving. It is watched on a phone.

Story: "I secretly paid for my crush's dad's surgery". Shots: (1) corridor: doctors race her dad on a gurney, Ivy runs beside
it crying, you watch; (2) night bedroom: you press PAY $200,000 on a laptop, in secret; (3) hospital room at sunset: her dad,
awake in bed, points at you and calls you trash; (4) your bedroom, 2 years ago: you sold an app for $3,000,000, money rain;
(5) hospital room: Ivy says she'd marry whoever paid; bully Brett walks in and says it was him; dad cries and hugs him;
(6) front hall of Ivy's house at golden hour: dad announces Brett takes her to prom; (7) night bedroom, rain: the hospital
calls, second payment $100,000; (8) final choice: you, Ivy, Brett in the hospital corridor.

Characters (new designs, consistent everywhere): ME = teen boy, messy dark-brown hair, green eyes, navy hoodie, dark jeans,
white sneakers. IVY = teen girl, long wavy auburn hair, teal eyes, freckles, violet jacket over a pale pink top, dark jeans.
HALE = her dad, about 58, tan-brown skin, grey swept-back hair, heavy grey moustache, thick brows, deep lines, broad; in
hospital a pale blue gown, at home a burgundy cardigan over a shirt. BRETT = tall, blond swept hair, blue eyes, square jaw,
red-and-white varsity jacket, white tee. DOCTOR = woman, teal scrubs, surgical cap, mask. NURSE = man, blue scrubs.

Look: clean tapered ink lines (#1A1428, thicker outside, thinner inside; draw as real paths/strokes, not as filters), 3-tone
cel shading (light, mid, shadow shape) plus a rim light, rich but controlled colour, strong light direction, deep backgrounds
with believable clutter and depth, foreground objects. Everything overlaps, nothing stands in an evenly lit empty box.
Motion: nothing is ever still. Anticipation, overshoot, follow-through; hair, cloth, cables and hands lag behind the body;
offset timing between body parts; no mechanical sine loops that all share one phase.

Rules
- Contract: `video/src/hq/core.tsx` (portrait world, camera, `Plane`, `Light`, `Emo`, `Lip`, `keyed`). Do NOT edit it; if it
  needs a change, say so in your report. Edit ONLY the files you own. Everything is a pure function of `t` (seconds): no
  Math.random, no CSS animations, no state, no timers. Unique ids for gradients/clipPaths: `React.useId().replace(/:/g, "")`.
- SVG content only inside `Plane` (sets, actors); full-screen overlays are absolutely positioned HTML.
- Speed budget: the final render is software-rasterised. No feMorphology, feTurbulence, feDisplacementMap or big SVG filters.
  CSS blur on at most 2 planes per set; prefer gradients and layered shapes. Memoise big static drawings (module constants).
- Machine: 4 cores shared by several people. One still job at a time, at most ~8 stills per job, never a full video render.
  Do not start background loops. Do not touch video/out, git, posting scripts, or anyone else's files.
- Preview: write `video/src/hq/test/<you>.tsx` that calls `registerRoot` with a `Composition` (1080x1920, 30 fps), then from
  `video/`: `ENTRY=src/hq/test/<you>.tsx REMOTION_CHROME=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell node sheet.mjs <CompId> 0.5,1,2 <outdir>`
  (outdir under /tmp/claude-0/s/505698954164/scratchpad/hq-<you>/). LOOK at the stills with the Read tool, be your own harshest
  art director, and iterate at least 4 rounds. Ask each time: would a stranger believe a studio drew this? What looks cheap,
  empty, stiff, wrong anatomically? Fix that. Also check motion with 4-5 frames 0.1 s apart. Type check:
  `npx tsc --noEmit -p .` (only your own files need to be clean).
- Prefix the preview command with `TMPDIR=/tmp/hq-<you>` (create it first): another job cleans /tmp bundles.
- Never copy a real show's characters or a real person's likeness. No text that could be a real brand.
- Report at the end, short: exported API, what is good, what is still weak, ms per still if you measured it.
