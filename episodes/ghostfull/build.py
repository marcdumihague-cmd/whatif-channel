"""Build the long YouTube cut of the GHOST series ("The Full Story") from the 12 parts' own recordings.

    .venv-qwen/bin/python episodes/ghostfull/build.py && .venv-qwen/bin/python tts/voice.py episodes/ghostfull/script.json

EDIT lists the story in order: (part, line) reuses that line of the part's YouTube cut (its exact recording, as a take
at speed 1); a dict is a new line, voiced fresh, shown over part `vis[0]` from the start of its line `vis[1]`. Every reused line
keeps `src` = [part, line, source start] so the long video (video/src/gl) can show that part's picture at that moment.
Left out: each part's vote ending, the recap lines that retell what the viewer just saw, and flash-forward hooks
that a straight telling makes redundant.
"""
import json
from pathlib import Path

import numpy as np
import soundfile as sf

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "episodes/ghostfull"
PUB = lambda n: ROOT / "video/public" / ("ghost12" if n == 12 else f"ghost{n}yt")
NEW = lambda text, vis, **kw: {"who": "NARRATOR", "text": text, "vis": vis, **kw}

CHAPTERS = {1: "THE SECRET", 2: "THE FACE", 3: "THE HOUSE", 4: "THE SLEEPOVER", 5: "THE LAWSUIT", 6: "BROKE",
            7: "THE LIVE", 8: "THE RESTAURANT", 9: "THE DEBT", 10: "THE DEAL", 11: "THE PROM", 12: "THE MASK"}
EDIT = [
    (12, 0), (12, 1),  # cold open: the finale's stake, then back to the start
    NEW("How does a 16 year old end up here? 3 months ago, you were holding a lunch tray.", [1, 0]),
    *[(1, i) for i in range(15)],
    NEW("So you have 2 choices. Play along with Jace. Or show your face.", [1, 14]),
    *[(2, i) for i in (0, 1, 5, *range(6, 17))],
    *[(3, i) for i in (3, 0, *range(4, 18))],
    *[(4, i) for i in (2, 0, 1, *range(3, 16))],
    NEW("Keep that lawyer in mind. He's going to cost you a lot more than money.", [4, 14]),
    *[(5, i) for i in (2, 0, *range(3, 14))],
    *[(6, i) for i in (0, 1, *range(3, 11))],
    *[(7, i) for i in (2, 1, *range(3, 11))],
    NEW("This is the night that puts you 300,000 dollars in debt.", [8, 2]),
    *[(8, i) for i in (2, 1, *range(3, 10))],
    *[(9, i) for i in (2, 1, *range(3, 11))],
    NEW("Remember the prom from the start? This is how you get there.", [10, 1]),
    *[(10, i) for i in range(1, 8)],
    *[(11, i) for i in range(1, 8)],
    NEW("Which brings us back to right now.", [12, 0]),
    *[(12, i) for i in range(0, 16) if i != 1],
    NEW("Want another story like this? It's right here.", [12, 15], endcard=True),
    "HOLD",  # 6 s of music under the end screen (YouTube's end-screen elements go here)
]

takes = OUT / "takes"
takes.mkdir(parents=True, exist_ok=True)
cache = {}
lines, prev = [], None
for e in EDIT:
    if e == "HOLD":
        f = takes / "hold.wav"
        sf.write(f, np.zeros(6 * 24000, dtype=np.float32), 24000)
        lines.append({**lines[-1], "text": "", "take": str(f.relative_to(ROOT)), "speed": 1, "endcard": True})
        lines[-1]["vis"] = [lines[-1]["vis"][0], lines[-1]["vis"][1] + 3]
        continue
    n, i = e["vis"] if isinstance(e, dict) else e
    if n not in cache:
        tl = json.loads((PUB(n) / "timeline.json").read_text())["lines"]
        audio, sr = sf.read(PUB(n) / "voice.wav", dtype="float32")
        cache[n] = (tl, audio, sr)
    tl, audio, sr = cache[n]
    if isinstance(e, dict):
        lines.append({"scene": f"p{n}:new{len(lines)}", **e, "vis": [n, tl[i]["start"]]})
        continue
    l = tl[i]
    f = takes / f"p{n}_{i}.wav"
    sf.write(f, audio[int(l["start"] * sr):int(l["end"] * sr)], sr)
    line = {"scene": f"p{n}:{l['scene']}", "who": l["who"], "text": l["text"], "take": str(f.relative_to(ROOT)), "speed": 1,
            "src": [n, i, l["start"]]}
    if len(lines) > 2 and n != prev:  # a new part starts a chapter (the cold open's 2 lines play again in the finale)
        line["chapter"] = f"PART {n} · {CHAPTERS[n]}"
    prev = n
    lines.append(line)

cast = {}
for n in range(1, 13):
    cast.update(json.loads((ROOT / "episodes" / ("ghost12" if n == 12 else f"ghost{n}yt") / "script.json").read_text())["cast"])
script = {"title": "My Crush Doesn't Know I'm Her Favorite YouTuber (The Full Story)", "series": "ghost",
          "pace": {"gap": 0.18, "scene_gap": 0.3}, "cast": cast,
          "facts": [], "lines": lines}
(OUT / "script.json").write_text(json.dumps(script, indent=1, ensure_ascii=False))
print(len(lines), "lines;", sum(1 for l in lines if "take" in l), "reused;", sum(1 for l in lines if "chapter" in l), "chapters")
