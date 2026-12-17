"""Assemble the long 16:9 YouTube cut of the $100 series ("The Full Story"): .venv-qwen/bin/python tts/long.py

Reads every part's video/public/hundredN/{timeline.json,stem.wav} (stem = voice + effects, no music; written by mix.py)
and the bridge narration in video/public/hundredbridge/. Writes video/public/hundredfull/:
  edit.json      clips (part, at, src, len in frames) and chapter cards, read by video/src/hf/Long.tsx
  voice.wav      the trimmed stems + bridge lines, laid end to end
  timeline.json  every spoken line at its new time (mix.py ducks the music under it)
Then run: .venv-qwen/bin/python tts/mix.py hundredfull  (adds the one continuous music bed and a swoosh per card).
Cuts: each part's recap (line 1 on, up to the first story line) and its vote call; a chapter card with a new bridge line
stands in for them. Line numbers below are the parts' timeline lines.
"""
import json
from pathlib import Path

import numpy as np
import soundfile as sf

ROOT = Path(__file__).resolve().parent.parent
PUB = ROOT / "video/public"
FPS, SR = 30, 24000
TL = {p: json.loads((PUB / f"hundred{p}/timeline.json").read_text())["lines"] for p in range(1, 13)}
BR = json.loads((PUB / "hundredbridge/timeline.json").read_text())["lines"]
bvoice, bsr = sf.read(PUB / "hundredbridge/voice.wav", dtype="float32")

# (part, first line, last line) runs; ("card", n, title, money before, money now)
PLAN = [
    (12, 5, 5), (12, 7, 7),  # cold open: midnight, $25 short
    ("card", 1, "THE BET", 0, 100), (1, 0, 32),
    ("card", 2, "ONE SPIN", 100, 757), (2, 0, 0), (2, 5, 20),
    ("card", 3, "THE BUTTON", 757, 1514), (3, 0, 0), (3, 5, 13),
    ("card", 4, "AVA'S RINGS", 1514, 2114), (4, 0, 0), (4, 4, 12),
    ("card", 5, "ALL IN", 2114, 4614), (5, 0, 0), (5, 2, 8),
    ("card", 6, "UNDERWATER", 4614, 114), (6, 0, 0), (6, 2, 8),
    ("card", 7, "SELL EVERYTHING", 114, 114), (7, 0, 0), (7, 2, 7),
    ("card", 8, "THE CASH GUY", 114, 4314), (8, 0, 0), (8, 2, 7),
    ("card", 9, "MAX'S PARTY", 4314, 714), (9, 0, 0), (9, 2, 6),
    ("card", 10, "THE COPS", 714, 4314), (10, 0, 0), (10, 2, 7),
    ("card", 11, "THE TRUTH", 4314, 4314), (11, 0, 0), (11, 2, 7),
    ("card", 12, "PROM NIGHT", 4314, 5814), (12, 0, 0), (12, 2, 12),
    ("card", 13, "THANKS FOR WATCHING", 5814, 10000),
]

def bounds(p, a, b):
    """Source seconds for lines a..b of part p: a little air around them, never into a neighbouring cut scene."""
    L = TL[p]
    mid = lambda i: (L[i - 1]["end"] + L[i]["start"]) / 2  # VShell switches scenes here
    s = 0.0 if a == 0 else max(L[a]["start"] - 0.3, mid(a) if L[a - 1]["scene"] != L[a]["scene"] else L[a - 1]["end"] + 0.03)
    e = L[b]["end"] + 0.4
    if b + 1 < len(L):
        e = min(e, mid(b + 1) if L[b + 1]["scene"] != L[b]["scene"] else L[b + 1]["start"] - 0.03)
    return s, e

clips, cards, lines, pieces = [], [], [], []  # pieces: (out sample, audio)
at = 0
stems = {}
for step in PLAN:
    if step[0] == "card":
        _, n, title, prev, money = step
        bl = BR[n - 1]
        a0, a1 = int(bl["start"] * bsr), int(bl["end"] * bsr)
        lead, tail = 0.45, 0.5
        length = round((lead + bl["end"] - bl["start"] + tail) * FPS)
        start = at / FPS + lead
        pieces.append((int(start * SR), bvoice[a0:a1]))
        line = {"who": "NARRATOR", "text": bl["text"], "start": round(start, 3), "end": round(start + bl["end"] - bl["start"], 3)}
        cards.append({"at": at, "len": length, "n": n, "title": title, "prev": prev, "money": money, "line": line})
        lines.append(line)
    else:
        p, a, b = step
        if p not in stems:
            stems[p], sr = sf.read(PUB / f"hundred{p}/stem.wav", dtype="float32")
            assert sr == SR
        s, e = bounds(p, a, b)
        src, length = round(s * FPS), round((e - s) * FPS)
        seg = stems[p][int(src / FPS * SR):int((src + length) / FPS * SR)].copy()
        f = int(0.03 * SR)
        seg[:f] *= np.linspace(0, 1, f)
        seg[-f:] *= np.linspace(1, 0, f)
        pieces.append((int(at / FPS * SR), seg))
        clips.append({"part": p, "at": at, "src": src, "len": length})
        for l in TL[p][a:b + 1]:
            lines.append({"who": l["who"], "text": l["text"], "scene": f"p{p}", "start": round(l["start"] - src / FPS + at / FPS, 3), "end": round(l["end"] - src / FPS + at / FPS, 3)})
    at += length

total = at
voice = np.zeros(int(total / FPS * SR) + SR, dtype=np.float32)
for i, seg in pieces:
    voice[i:i + len(seg)] += seg[:len(voice) - i]
voice = voice[:int(total / FPS * SR)]
out = PUB / "hundredfull"
out.mkdir(exist_ok=True)
for l in lines:
    l.setdefault("scene", "card")
assert all(0 <= l["start"] < l["end"] <= total / FPS for l in lines), "a line falls outside the cut"
assert sum(c["len"] for c in clips) + sum(c["len"] for c in cards) == total
sf.write(out / "voice.wav", voice, SR)
(out / "timeline.json").write_text(json.dumps({"duration": total / FPS, "lines": lines}, indent=1))
(out / "edit.json").write_text(json.dumps({"frames": total, "clips": clips, "cards": cards}, indent=1))
print(f"long cut: {total / FPS / 60:.2f} min, {len(clips)} clips, {len(cards)} cards")
for c in cards:
    print(f"  {int(c['at'] / FPS // 60)}:{int(c['at'] / FPS % 60):02d} chapter {c['n']} {c['title']}")
