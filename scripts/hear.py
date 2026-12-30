"""What does a finished video or voice file really say? (V01 in youtube/quality-check.md)  .venv-qwen/bin/python scripts/hear.py <file>..."""
import subprocess, sys
import numpy as np
from faster_whisper import WhisperModel
m = WhisperModel("base.en", device="cpu", compute_type="int8", cpu_threads=2)
for f in sys.argv[1:]:
    pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout
    print(f, "->", " ".join(s.text.strip() for s in m.transcribe(np.frombuffer(pcm, np.float32), language="en")[0]))
