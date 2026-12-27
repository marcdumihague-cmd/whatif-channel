"""Real start time of every spoken word, for captions that match the voice (letter counts drift up to 0.6 s on digits and pauses).
  .venv-qwen/bin/python tts/wordtimes.py <name>     run after voice.py; adds "at": [seconds, one per written word] to timeline.json
Words Whisper hears the same way are anchors; a word in between ("5" heard as "five") gets its place by letters."""
import difflib, json, sys
from pathlib import Path


def align(ws, heard, start, end):  # ws = written words, heard = [(word, seconds)]
    clean = lambda w: "".join(c for c in w.lower() if c.isalnum())
    at = [None] * len(ws)
    for i, j, n in difflib.SequenceMatcher(None, [clean(w) for w in ws], [clean(w) for w, _ in heard], autojunk=False).get_matching_blocks():
        for k in range(n):
            at[i + k] = heard[j + k][1]
    at[0] = start
    known = [i for i, a in enumerate(at) if a is not None] + [len(ws)]
    for a, b in zip(known, known[1:]):
        t0, t1, tot = at[a], end if b == len(ws) else at[b], sum(len(w) for w in ws[a:b])
        for i in range(a + 1, b):
            at[i] = t0 + (t1 - t0) * sum(len(w) for w in ws[a:i]) / tot
    return [round(max(at[: i + 1]), 2) for i in range(len(at))]  # never backwards


if __name__ == "__main__":
    assert align(["Wait.", "5", "more"], [("Wait,", 0.0), ("five", 0.5), ("more", 0.9)], 0.0, 1.5) == [0.0, 0.75, 0.9]
    import librosa
    from faster_whisper import WhisperModel

    pub = Path(__file__).resolve().parent.parent / "video/public" / sys.argv[1]
    asr = WhisperModel("base.en", device="cpu", compute_type="int8")
    tl = json.load(open(pub / "timeline.json"))
    voice, _ = librosa.load(pub / "voice.wav", sr=16000)
    for l in tl["lines"]:
        segs, _ = asr.transcribe(voice[int(l["start"] * 16000):int((l["end"] + 0.1) * 16000)], word_timestamps=True)
        heard = []
        for w in (w for s in segs for w in s.words):
            if w.word.startswith(" ") or not heard:
                heard.append((w.word, l["start"] + float(w.start)))
            else:  # ",000." belongs to the "40" before it
                heard[-1] = (heard[-1][0] + w.word, heard[-1][1])
        l["at"] = align(l["text"].split(), heard, l["start"], l["end"])
        print(" ".join(f"{a - l['start']:.2f}:{w}" for a, w in zip(l["at"], l["text"].split())))
    json.dump(tl, open(pub / "timeline.json", "w"), indent=1, ensure_ascii=False)
