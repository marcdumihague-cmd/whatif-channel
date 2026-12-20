"""Build the long YouTube cut of the own series ("My Crush's Dad Doesn't Know I Own His Company", Parts 1-4) from the
parts' own recordings, the way episodes/ghostfull/build.py does it (same rules: EDIT tuples reuse a part's line, dicts
are new narrator lines; vote endings, recaps and repeated flash-forwards are left out).

    .venv-qwen/bin/python episodes/ownfull/build.py && .venv-qwen/bin/python tts/voice.py episodes/ownfull/script.json
"""
import json
from pathlib import Path

import numpy as np
import soundfile as sf

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "episodes/ownfull"
PUB = lambda n: ROOT / "video/public" / ("own1yt" if n == 1 else f"own{n}")
NEW = lambda text, vis, **kw: {"who": "NARRATOR", "text": text, "vis": vis, **kw}

CHAPTERS = {1: "THE SECRET", 2: "THE DEAL", 3: "FIRED", 4: "LIVE TV"}
EDIT = [
    (4, 0), (4, 1),  # cold open: live TV, "He's a thief!"
    NEW("How does a 16 year old end up on live TV with her dad? 1 month ago, you were just the broke kid on her porch.", [1, 0]),
    *[(1, i) for i in range(12)],
    NEW("One signature, and he's gone. So you save his job. But first, you show him who you are.", [1, 11]),
    *[(2, i) for i in (0, 1, *range(5, 12))],
    NEW("You never answer her. Because now you know what he is. And you're done.", [2, 11]),
    *[(3, i) for i in (0, 1, *range(5, 18))],
    NEW("So you say yes to the TV show. Which brings us back to right now.", [3, 17]),
    *[(4, i) for i in range(0, 15) if i not in (1, 2, 3)],
    NEW("Fake will? The company, the money, Ella. All of it, gone? Would you fight him in court, or ask her dad for help? Tell me in the comments.", [4, 14]),
    NEW("Want another story like this? It's right here.", [4, 14], endcard=True),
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
for n in range(1, 5):
    cast.update(json.loads((ROOT / "episodes" / ("own1yt" if n == 1 else f"own{n}") / "script.json").read_text())["cast"])
script = {"title": "My Crush's Dad Doesn't Know I Own His Company (The Full Story)", "series": "own",
          "pace": {"gap": 0.18, "scene_gap": 0.3}, "cast": cast,
          "facts": [], "lines": lines}
(OUT / "script.json").write_text(json.dumps(script, indent=1, ensure_ascii=False))
print(len(lines), "lines;", sum(1 for l in lines if "take" in l), "reused;", sum(1 for l in lines if "chapter" in l), "chapters")
