"""Voice an episode script: one WAV plus a timeline of when each line is spoken.

    .venv-qwen/bin/python tts/voice.py episodes/<name>/script.json

Every role is cloned from its reference clip in voices/ (Qwen3-TTS 1.7B Base, Apache-2.0), so a
character sounds like the same person on every line. A line may carry:
  "say":  a spelling for the voice when the caption text reads badly aloud
  "take": a ready-made recording to use instead of generating one
  "lang": the spoken language (default English; non-English lines skip the Whisper check)
  "caption": on-screen text when it differs from the spoken text
An optional "cast" maps speaker labels to voices, so several small parts can share one voice.
Each generated line is transcribed with Whisper and regenerated (up to 2 more tries) when the
words don't match the script, since nobody listens to the lines one by one.

Writes video/public/<name>/voice.wav and video/public/<name>/timeline.json.
"""
import difflib, hashlib, json, re, subprocess, sys
from pathlib import Path

import librosa
import numpy as np
import soundfile as sf
import torch
from faster_whisper import WhisperModel
from huggingface_hub import snapshot_download
from qwen_tts import Qwen3TTSModel

from letters import letters_ok

ROOT = Path(__file__).resolve().parent.parent
SR = 24000
GAP, SCENE_GAP, TAIL = 0.35, 0.7, 1.2  # seconds of silence: between lines, at a scene change, at the end
MATCH = 0.85  # minimum word similarity between script and transcript

script_path = Path(sys.argv[1])
script = json.loads(script_path.read_text())
GAP = script.get("pace", {}).get("gap", GAP)  # an episode can tighten the pauses
SCENE_GAP = script.get("pace", {}).get("scene_gap", SCENE_GAP)
SPEED = script.get("pace", {}).get("speed", 1.1)  # user rule 2026-11-30: a little faster than the raw voice (~165 -> ~180 wpm), never rushed
out = ROOT / "video" / "public" / script_path.parent.name
out.mkdir(parents=True, exist_ok=True)

refs = json.loads((ROOT / "voices/voices.json").read_text())
def local(repo):  # the copy on disk when there is one: no request to Hugging Face (they limit us when several sessions start)
    try:
        return snapshot_download(repo, local_files_only=True)
    except Exception:
        return repo


tts = Qwen3TTSModel.from_pretrained(local("Qwen/Qwen3-TTS-12Hz-1.7B-Base"), device_map="cpu", dtype=torch.float32)
cast = script.get("cast", {})  # speaker label -> voice in voices/ (default: the label itself)
voice_of = lambda who: cast.get(who, who)
prompts = {v: tts.create_voice_clone_prompt(ref_audio=str(ROOT / f"voices/{v}.wav"), ref_text=refs[v]["text"])
           for v in {voice_of(l["who"]) for l in script["lines"]}}
asr = WhisperModel("base.en", device="cpu", compute_type="int8")

NUM = {w: str(i) for i, w in enumerate("zero one two three four five six seven eight nine ten eleven twelve "
                                         "thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty".split())}
NUM |= {w: str(10 * i) for i, w in enumerate("thirty forty fifty sixty seventy eighty ninety".split(), 3)}
SCALE = {"hundred": 100, "thousand": 1000, "million": 1000000}


def words(s: str) -> list[str]:
    """Normalised words; number phrases ("a hundred and ten", "11,500 dollars") become digits.
    Whisper writes numbers as digits or words at random, and "$" for "dollars"."""
    s = s.lower().replace("-", " ").replace("$", "")
    toks = re.sub(r"(\d),(\d)", r"\1\2", s)
    toks = [w for w in re.sub(r"[^a-z0-9 ]", " ", toks).split() if w != "dollars"]
    out, total, cur, inside = [], 0, 0, False
    for i, w in enumerate(toks):
        nxt = toks[i + 1] if i + 1 < len(toks) else ""
        if w in NUM or w.isdigit():
            cur += int(NUM.get(w, w)); inside = True
        elif w in SCALE and (inside or out[-1:] == ["a"]):
            if not inside: out.pop()
            cur = max(cur, 1) * SCALE[w]
            if SCALE[w] > 100: total, cur = total + cur, 0
            inside = True
        elif w == "and" and inside and (nxt in NUM or nxt.isdigit()):
            continue
        else:
            if inside: out.append(str(total + cur)); total, cur, inside = 0, 0, False
            out.append(w)
    if inside: out.append(str(total + cur))
    return out


assert words("went up ten times") == words("went up 10 times")
assert words("we'd go to a hundred and ten.") == words("we'd go to $110.")
assert words("You get eleven thousand five hundred dollars.") == words("You get $11,500.")
assert words("up two thousand dollars") == words("up $2,000")


def heard(audio: np.ndarray) -> str:
    segs, _ = asr.transcribe(librosa.resample(audio, orig_sr=SR, target_sr=16000))
    return " ".join(s.text for s in segs)


cache = script_path.parent / "lines"  # each finished line, so a restart resumes instead of starting over
cache.mkdir(exist_ok=True)


def faster(audio: np.ndarray, speed: float = None) -> np.ndarray:
    """Speed speech up without changing its pitch (ffmpeg atempo)."""
    speed = SPEED if speed is None else speed
    if abs(speed - 1) < 1e-3:
        return audio
    out = subprocess.run(["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "pipe:", "-filter:a", f"atempo={speed}", "-f", "f32le", "pipe:"],
                         input=audio.astype(np.float32).tobytes(), capture_output=True, check=True).stdout
    return np.frombuffer(out, dtype=np.float32).copy()


def tighten(audio: np.ndarray, most: float) -> np.ndarray:
    """Cut silences longer than `most` seconds down to it (pace.max_pause); lead-in and tail count too."""
    hop = SR // 100
    loud = np.array([np.sqrt(np.mean(audio[i:i + hop] ** 2)) for i in range(0, len(audio), hop)])
    quiet, keep, i = loud < loud.max() * 0.02, np.ones(len(audio), dtype=bool), 0
    while i < len(quiet):
        j = i
        while j < len(quiet) and quiet[j]: j += 1
        extra = (j - i) - round(most * 100)
        if extra > 0:
            mid = (i + j - extra) // 2
            keep[mid * hop:(mid + extra) * hop] = False
        i = max(j, i + 1)
    return audio[keep]


_t = np.concatenate([np.ones(SR), np.zeros(SR), np.ones(SR)]).astype(np.float32)
assert abs(len(tighten(_t, 0.2)) / SR - 2.2) < 0.03


def speak_at_once(audio: np.ndarray) -> np.ndarray:
    """Cut the silence before the first word of the video: a viewer swipes in that gap (scholar1 opened with 0.8 s of it)."""
    hop = SR // 100
    loud = np.array([np.sqrt(np.mean(audio[i:i + hop] ** 2)) for i in range(0, len(audio), hop)])
    return audio[max(0, int(np.argmax(loud > loud.max() * 0.03)) - 8) * hop:]  # keep 0.08 s so a soft first letter stays whole


assert abs(len(speak_at_once(np.concatenate([np.zeros(SR), _t]))) / SR - 3.08) < 0.03


def cached(line: dict) -> np.ndarray:
    key = hashlib.sha1(json.dumps([voice_of(line["who"]), line.get("say", line["text"]), line.get("lang"), line.get("take")]).encode()).hexdigest()[:12]
    path = cache / f"{key}.wav"
    if path.exists():
        return sf.read(path, dtype="float32")[0]
    audio = voice(line)
    sf.write(path, audio, SR)
    return audio


def voice(line: dict) -> np.ndarray:
    if "take" in line:
        audio, sr = sf.read(ROOT / line["take"], dtype="float32")
        return audio if sr == SR else librosa.resample(audio, orig_sr=sr, target_sr=SR)
    best, best_score, best_ok = None, -1.0, True
    for attempt in range(8):  # 3 tries, up to 8 while a vote letter is missing
        if attempt > 2 and best_ok: break
        torch.manual_seed(attempt)
        lang = line.get("lang", "English")
        wavs, sr = tts.generate_voice_clone(text=line.get("say", line["text"]), language=lang, voice_clone_prompt=prompts[voice_of(line["who"])],
                                             max_new_tokens=400)  # ~32 s of audio: a runaway take (default 2048) blocked the queue for 25 minutes
        assert sr == SR, sr
        audio = np.asarray(wavs[0], dtype=np.float32)
        if lang != "English":  # the Whisper check is English-only
            return audio
        got = heard(audio)
        score, ok = difflib.SequenceMatcher(None, words(line["text"]), words(got)).ratio(), letters_ok(line["text"], got)
        if best is None or (ok, score) > (best_ok, best_score):
            best, best_score, best_ok = audio, score, ok
        if ok and score >= MATCH:
            break
        print(f"  retry ({score:.2f}): {line['text']!r} was heard as {got.strip()!r}")
    assert best_ok, f"the A or the B is never said in {line['text']!r}: word it differently"
    if best_score < MATCH:
        print(f"  WARNING kept best ({best_score:.2f}) for {line['text']!r}: listen to it")
    return best


chunks, timeline, t = [], [], 0.0
for i, line in enumerate(script["lines"]):
    if i:
        gap = line.get("pause", SCENE_GAP if line["scene"] != script["lines"][i - 1]["scene"] else GAP)  # "pause": seconds of silence before a big line
        chunks.append(np.zeros(int(gap * SR), dtype=np.float32))
        t += gap
    audio = faster(cached(line))
    if "max_pause" in script.get("pace", {}):
        audio = tighten(audio, script["pace"]["max_pause"])
    if i == 0:
        audio = speak_at_once(audio)
    chunks.append(audio)
    timeline.append({**line, "start": round(t, 3), "end": round(t + len(audio) / SR, 3)})
    t += len(audio) / SR
    print(f"{i + 1}/{len(script['lines'])} {line['who']}: {line['text']}")

chunks.append(np.zeros(int(TAIL * SR), dtype=np.float32))
sf.write(out / "voice.wav", np.concatenate(chunks), SR)
(out / "timeline.json").write_text(json.dumps({"duration": round(t + TAIL, 3), "lines": timeline}, indent=1))

assert all(a["end"] <= b["start"] for a, b in zip(timeline, timeline[1:])), "lines overlap"
print(f"{len(timeline)} lines, {t + TAIL:.1f}s -> {out}")
