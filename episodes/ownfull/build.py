"""Build the long YouTube cut of the own series ("My Crush's Dad Doesn't Know I Own His Company", Parts 1-7 + own8's new scenes) from the
parts' own recordings, the way episodes/ghostfull/build.py does it (vote endings, recaps and flash-forwards are left out).

    .venv-qwen/bin/python episodes/ownfull/build.py && .venv-qwen/bin/python tts/voice.py episodes/ownfull/script.json
"""
import json
from pathlib import Path

import numpy as np
import soundfile as sf

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "episodes/ownfull"
PUB = lambda n: ROOT / "video/public" / ("own1yt" if n == 1 else f"own{n}")
N8 = json.loads((ROOT / "video/public/own8/timeline.json").read_text())["lines"]


def new(first, last=None):
    """Lines of the new scenes (own8), found by how they start: one line, or a run up to and including `last`."""
    find = lambda s: next(i for i, l in enumerate(N8) if l["text"].startswith(s))
    return [(8, i) for i in range(find(first), find(last or first) + 1)]


HITS = {n: {i for i, l in enumerate(json.loads((ROOT / f"episodes/own{n}/script.json").read_text())["lines"]) if l.get("hit")} for n in range(1, 9)}
HIT = lambda n, i: i in HITS[n]
# (chapter number, title) shown on the first line after it
CH = lambda n, title: f"CHAPTER {n} · {title}"
# (part, line) plays that part's recording over its own picture. Left out: hook cards, recaps, vote calls, flash-forwards.
# Part 8 = the new scenes: bridges, the fake date and the ending (episodes/own8, video/src/o8).
EDIT = [
    *[(1, i) for i in range(4)], *new("He made you", "And 1 sealed"),
    *[(1, i) for i in range(4, 7)], *new("This is Vera", "Sign the layoff"), *[(1, i) for i in range(8, 12)],
    *new("One signature", "Then you turn"),
    CH(2, "THE DEAL"), (2, 0), (2, 1), *[(2, i) for i in range(5, 12)], *new("No. I saved", "Then he'll say"),
    CH(3, "THE FAKE DATE"), *new("So you go on", "And on the porch"),
    CH(4, "FIRED"), *[(3, i) for i in range(5, 18)], *new("Go on the show"),
    CH(5, "LIVE TV"), (4, 0), (4, 1), *[(4, i) for i in range(4, 15)], *new("By midnight", "No. He gets"),
    CH(6, "THE TEST"), (5, 4), (5, 5), (5, 6), (5, 0), (5, 1), *[(5, i) for i in range(7, 15)],
    (6, 0), *[(6, i) for i in range(4, 15)], *new("Don't pay it"),
    CH(7, "THE BAIL"), (7, 0), *new("He called you a thief"), *[(7, i) for i in range(4, 15)],
    CH(8, "THE TRAITOR"), *new("Only 3 people", "The woman who"),
    CH(9, "THE VOTE"), *new("8 a.m.", "Security walks"),
    CH(10, "THE DINNER"), *new("Her dad doesn't", "And the next"),
    "HOLD",  # 8 s of music under the end screen (YouTube's end-screen elements go here)
]

takes = OUT / "takes"
takes.mkdir(parents=True, exist_ok=True)
cache = {}
lines, chapter = [], None
for e in EDIT:
    if e == "HOLD":
        f = takes / "hold.wav"
        sf.write(f, np.zeros(8 * 24000, dtype=np.float32), 24000)
        last = lines[-1]
        lines.append({**last, "text": "", "take": str(f.relative_to(ROOT)), "speed": 1, "endcard": True,
                      "src": [*last["src"][:2], last["src"][2] + 3]})
        continue
    if isinstance(e, str):
        chapter = e
        continue
    n, i = e
    if n not in cache:
        audio, sr = sf.read(PUB(n) / "voice.wav", dtype="float32")
        cache[n] = (json.loads((PUB(n) / "timeline.json").read_text())["lines"], audio, sr)
    tl, audio, sr = cache[n]
    l = tl[i]
    f = takes / f"p{n}_{i}.wav"
    sf.write(f, audio[int(l["start"] * sr):int(l["end"] * sr)], sr)
    line = {"scene": f"p{n}:{l['scene']}", "who": l["who"], "text": l["text"], "take": str(f.relative_to(ROOT)), "speed": 1,
            "src": [n, i, l["start"]]}
    if n == 8 and l["scene"] == "glass":  # a new line over Part 7's wide shot of the visiting room
        line["src"] = [7, 1, cache[7][0][1]["start"]]
    if n == 8 and l["scene"] == "next":
        line["endcard"] = True
    if l.get("hit") or HIT(n, i):
        line["hit"] = True
    if chapter:
        line["chapter"], chapter = chapter, None
    lines.append(line)

cast = {}
for n in range(1, 9):
    cast.update(json.loads((ROOT / "episodes" / ("own1yt" if n == 1 else f"own{n}") / "script.json").read_text())["cast"])
script = {"title": "My Crush's Dad Doesn't Know I Own His Company (Full Story)", "series": "own",
          "pace": {"gap": 0.18, "scene_gap": 0.3}, "cast": cast, "facts": [], "lines": lines}
(OUT / "script.json").write_text(json.dumps(script, indent=1, ensure_ascii=False))
print(len(lines), "lines;", sum(1 for l in lines if "chapter" in l), "chapters;", sum(1 for l in lines if l.get("hit")), "hits")
