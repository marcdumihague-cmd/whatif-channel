"""Design one new character voice with Qwen3-TTS VoiceDesign and save it as voices/<role>.wav + voices.json.

    .venv-qwen/bin/python tts/design_voice.py <role> "<voice description>" [seed ...]

With several seeds it writes voices/<role>_<seed>.wav candidates and keeps the first as <role>.wav; listen and
swap if another sounds better. Every line is later cloned from voices/<role>.wav by tts/voice.py.
"""
import json, os, sys
from pathlib import Path

import numpy as np
import soundfile as sf
import torch
from qwen_tts import Qwen3TTSModel

ROOT = Path(__file__).resolve().parent.parent
role, desc = sys.argv[1], sys.argv[2]
seeds = [int(s) for s in sys.argv[3:]] or [7]
TEXT = os.environ.get("DESIGN_TEXT") or "Honestly, I have no idea what's going on today, but everyone I talk to is acting completely different."  # an expressive line gives an expressive clone
model = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign", device_map="cpu", dtype=torch.float32)
for k, seed in enumerate(seeds):
    torch.manual_seed(seed)
    wavs, sr = model.generate_voice_design(text=TEXT, language="English", instruct=desc)
    audio = np.asarray(wavs[0], dtype=np.float32)
    assert len(audio) > sr, "designed clip is too short"
    sf.write(ROOT / f"voices/{role}{'' if len(seeds) == 1 else f'_{seed}'}.wav", audio, sr)
    if k == 0:
        sf.write(ROOT / f"voices/{role}.wav", audio, sr)
v = json.loads((ROOT / "voices/voices.json").read_text())
v[role] = {"text": TEXT, "design": desc}
(ROOT / "voices/voices.json").write_text(json.dumps(v, indent=1, ensure_ascii=False))
print("DESIGNED", role)
