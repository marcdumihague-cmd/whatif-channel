"""Exact mouth shapes for the HQ cast: every letter of the script is found in the audio (forced alignment), not guessed.

    .venv-qwen/bin/python tts/visemes.py <name>      (after voice.py; adds "vis" and "amt" to lips.json, which lipsync.py wrote)

"vis": one mouth shape per frame, the codes video/src/hq/head.tsx draws: X rest, A closed (m b p), B teeth (s t n k...),
C open (e, short a), D wide open (ah), E round (o), F pucker (oo w), G lip under teeth (f v), H tongue up (l th).
"amt": one digit per frame, how far that shape opens (loudness of the voice, 0-9).
Prints how well the opening follows the voice, for the old guess and for this one.
"""
import json, re, sys
from pathlib import Path

import librosa
import numpy as np
import soundfile as sf
import torch
from huggingface_hub import snapshot_download
from num2words import num2words
from torchaudio.functional import forced_align
from transformers import AutoProcessor, Wav2Vec2ForCTC

FPS, SR = 30, 16000
LEAD = 0.035  # s: a mouth is in place slightly before its sound is heard
pub = Path(__file__).resolve().parent.parent / "video/public" / sys.argv[1]
raw, sr = sf.read(pub / "voice.wav", dtype="float32")
audio = librosa.resample(raw if raw.ndim == 1 else raw[:, 0], orig_sr=sr, target_sr=SR)
L = json.loads((pub / "timeline.json").read_text())["lines"]
lips = json.loads((pub / "lips.json").read_text())
n = len(lips["open"])
ID = "facebook/wav2vec2-base-960h"
def local(repo):  # the copy on disk when there is one: no request to Hugging Face (they limit us when several sessions start)
    try:
        return snapshot_download(repo, local_files_only=True)
    except Exception:
        return repo


ID = local(ID)
proc, net = AutoProcessor.from_pretrained(ID), Wav2Vec2ForCTC.from_pretrained(ID).eval()
vocab = proc.tokenizer.get_vocab()
# two letters that make one sound come first; the second letter then adds nothing ("-")
PAIRS = {"th": "H", "sh": "F", "ch": "F", "ph": "G", "wh": "F", "oo": "F", "ou": "E", "ow": "E", "ew": "F", "ee": "B", "ea": "C", "ai": "C", "ay": "C",
         "ck": "B", "ng": "B", "qu": "F", "au": "D", "aw": "D", "oa": "E", "oi": "E", "oy": "E", "kn": "-B", "wr": "-F", "gh": "--"}
ONE = {**dict.fromkeys("mbp", "A"), **dict.fromkeys("fv", "G"), **dict.fromkeys("sztdnckgjxhr", "B"), "l": "H", "w": "F", "u": "C", "o": "E", "a": "D", "e": "C", "i": "C", "y": "B"}
VOWEL = set("aeiouy")


def words(text):
    text = re.sub(r"\$?(\d[\d,]*)(%)?", lambda m: " " + num2words(int(m[1].replace(",", ""))) + (" percent " if m[2] else " "), text.lower())
    return re.sub(r"[^a-z' ]+", " ", text).split()


def shapes(w):  # one code per letter, "-" = silent
    out, i = [], 0
    while i < len(w):
        p = PAIRS.get(w[i:i + 2])
        if p:
            out += list(p) if len(p) == 2 else [p, "-"]; i += 2
        else:
            out.append(ONE.get(w[i], "-")); i += 1
    if len(w) > 2 and w[-1] == "e" and w[-2] not in VOWEL:  # "like", "alive": silent e, long i opens wide
        out[-1] = "-"
        if w[-3] == "i": out[-3] = "D"
    if re.match(r"i('|$)|my$|by$|why$", w): out[w.index("i") if w[0] == "i" else -1] = "D"
    return out


vis, amt = ["X"] * n, np.zeros(n)
hop = int(0.01 * SR)
env = librosa.feature.rms(y=librosa.effects.preemphasis(audio, coef=0.5), frame_length=400, hop_length=hop)[0]
for l in L:
    s = int(l["start"] * SR); clip = audio[s:int(l["end"] * SR)]
    W = words(l.get("say") or l["text"]); chars = "|".join(W).upper()
    x = proc(clip, sampling_rate=SR, return_tensors="pt").input_values
    with torch.no_grad(): lp = net(x).logits.log_softmax(-1)
    path, _ = forced_align(lp, torch.tensor([[vocab[c] for c in chars]]), blank=vocab["<pad>"])
    path, step = path[0].tolist(), len(clip) / SR / lp.shape[1]
    at, prev = [], vocab["<pad>"]  # start time of every letter
    for k, p in enumerate(path):
        if p != vocab["<pad>"] and p != prev: at.append(k * step)
        prev = p
    if len(at) != len(chars):  # a double letter without a gap: aligned as one
        c2 = [c for k, c in enumerate(chars) if k == 0 or c != chars[k - 1]]
        assert len(at) == len(c2), (l["text"], len(at), len(chars))
        it = iter(at); at = [(t := next(it)) if k == 0 or chars[k] != chars[k - 1] else t for k in range(len(chars))]
    code = "|".join("".join(shapes(w)) for w in W)
    keys = [(a, c) for a, c in zip(at, code) if c not in "-"]  # word gaps stay as "|"
    # the aligner marks a vowel near its middle: open it right after the consonant before it
    for k in range(1, len(keys)):
        if keys[k][1] in "CDEF" and keys[k - 1][1] in "ABGH": keys[k] = (min(keys[k][0], keys[k - 1][0] + 0.08), keys[k][1])
    top = np.percentile(env[s // hop:(s + len(clip)) // hop + 1], 92)
    for f in range(int(l["start"] * FPS), min(n, int(l["end"] * FPS) + 1)):
        t = f / FPS - l["start"] + LEAD
        i = max((k for k, (a, _) in enumerate(keys) if a <= t), default=-1)
        loud = float(np.clip(env[min(len(env) - 1, int((l["start"] + t) * 100))] / top, 0, 1)) ** 0.6
        if i < 0 or (keys[i][1] == "|" and loud < 0.25) or (t - keys[i][0] > 0.12 and loud < 0.16): continue  # silence: at rest
        c = keys[i][1] if keys[i][1] != "|" else keys[i - 1][1]
        vis[f], amt[f] = c, loud
    # lips must be SEEN closing: every m b p gets at least 2 frames
    for a, c in keys:
        if c == "A":
            f = round((l["start"] + a - LEAD) * FPS)
            for g in (f, f + 1):
                if 0 <= g < n: vis[g] = "A"
# single-frame flicker of open shapes reads as noise
for f in range(1, n - 1):
    if vis[f] != vis[f - 1] and vis[f] != vis[f + 1] and vis[f] not in "AG": vis[f] = vis[f - 1]

lips["vis"], lips["amt"] = "".join(vis), "".join(str(min(9, int(v * 10))) for v in amt)
(pub / "lips.json").write_text(json.dumps(lips))
OPEN = dict(X=0, A=0, B=.33, C=.6, D=1, E=.65, F=.33, G=.26, H=.56)
voice = np.interp(np.arange(n) / FPS, np.arange(len(env)) * hop / SR, env)
drawn = lambda v, o: np.array([OPEN.get(c, 0) * (0.3 + 0.7 * int(d) / 9) for c, d in zip(v, o)])
on = np.array([any(l["start"] <= f / FPS <= l["end"] and l["who"] != "NARRATOR" for l in L) for f in range(n)])
if on.any():
    for name, v, o in (("old", lips["shape"], lips["open"]), ("new", lips["vis"], lips["amt"])):
        m = drawn(v, o); best = max(range(-6, 7), key=lambda k: np.corrcoef(np.roll(m, k)[on], voice[on])[0, 1])
        print(f"{name}: follows the voice {np.corrcoef(m[on], voice[on])[0, 1]:.2f} (best if moved {best:+d} frames)")
