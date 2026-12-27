#!/usr/bin/env bash
# Install everything the video pipeline needs. Safe to run again.
set -euo pipefail
cd "$(dirname "$0")/.."

command -v uv >/dev/null || pip install -q --user uv
export PATH="$HOME/.local/bin:$PATH"

# Voices (Qwen3-TTS) + pronunciation check (faster-whisper). Qwen needs Python 3.12.
[ -d .venv-qwen ] || uv venv -q -p 3.12 .venv-qwen
VIRTUAL_ENV=.venv-qwen uv pip install -q qwen-tts faster-whisper num2words
# earshot: sound effects rendered by code (MIT). Pinned to the commit we reviewed; its numpy/scipy/numba are already here.
VIRTUAL_ENV=.venv-qwen uv pip install -q --no-deps "earshot @ git+https://github.com/Leonxlnx/earshot@7a7f7c5c70d4a763a1eca4b3666af7c77e313f97"
export PATH="$HOME/.local/bin:$PATH"
# claude-eyes: lets Claude "watch" videos (MIT, third_party/README.md). Pinned to the reviewed commit; whisper.cpp built static for transcripts.
command -v eyes >/dev/null || uv tool install -q "git+https://github.com/moritzkremb/claude-eyes@a5409613b2bfba96147efbebb6c92b400fe305c8"
if ! command -v whisper-cli >/dev/null; then
  w=$(mktemp -d) && git -C "$w" init -q && git -C "$w" fetch -q --depth 1 https://github.com/ggml-org/whisper.cpp c331e9ca30b539cb5104150cabd654b6d6cd011c \
    && git -C "$w" checkout -q FETCH_HEAD \
    && cmake -S "$w" -B "$w/build" -DCMAKE_BUILD_TYPE=Release -DBUILD_SHARED_LIBS=OFF -DWHISPER_BUILD_TESTS=OFF >/dev/null \
    && cmake --build "$w/build" -j"$(nproc)" --target whisper-cli >/dev/null && install -Dm755 "$w/build/bin/whisper-cli" "$HOME/.local/bin/whisper-cli"
  rm -rf "$w"
fi
[ -f "$HOME/.cache/eyes/models/ggml-base.en.bin" ] || eyes setup --download-model base.en >/dev/null
# Download the voice model ahead of the first episode (about 4 GB).
.venv-qwen/bin/python -c "from huggingface_hub import snapshot_download as d; d('facebook/wav2vec2-base-960h', allow_patterns=['*.json', '*.txt', 'model.safetensors']); d('Qwen/Qwen3-TTS-12Hz-1.7B-Base'); d('Systran/faster-whisper-base.en')"

# Acted takes (optional, tts/act.py): the VoiceDesign model, and a second venv for the speaker-similarity check.
.venv-qwen/bin/python -c "from huggingface_hub import snapshot_download as d; d('Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign')"
[ -d .venv-chatterbox ] || uv venv -q -p 3.12 .venv-chatterbox
VIRTUAL_ENV=.venv-chatterbox uv pip install -q chatterbox-tts

(cd video && npm install --no-audit --no-fund --silent)
echo "setup done"
