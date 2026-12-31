#!/usr/bin/env bash
# Render a film that has its own entry file (HQ and comic styles), in 4 parallel chunks, joined with the episode's mix.
#   scripts/render-hq.sh <episode> <entry.ts> <Composition> [extra seconds at the end]     e.g. scripts/render-hq.sh kidney1 src/kd/index.ts Kidney1
# Bundles once; a chunk that shows no progress for 60 s is restarted (chunks used to hang at "Bundling 100%").
# Length = end of the last line + 0.55 s, the same formula as `duration` in the Film files. Writes video/out/<episode>.mp4.
set -euo pipefail
cd "$(dirname "$0")/../video"
name=$1 entry=$2 comp=$3 hold=${4:-0}
O=out/$name-hq T=${TMPDIR:-/tmp}/hq-$name
mkdir -p "$O"
N=$(python3 -c "import json,math,sys; print(math.ceil((json.load(open(sys.argv[1]))['lines'][-1]['end'] + 0.55 + float(sys.argv[2])) * 30))" "public/$name/timeline.json" "$hold")
Q=$(( (N + 3) / 4 )); pids=()
rm -rf "$T/site" "$T/pub"; mkdir -p "$T/b" "$T/pub"; cp -rL public/v2 "public/$name" "$T/pub/" || { echo "failed: no video/public/$name (needs the sound folder of this film)"; exit 1; }  # only this film's own files: copying all of public/ cost 700 MB per render
TMPDIR=$T/b timeout 300 npx remotion bundle "$entry" --out-dir "$T/site" --public-dir "$T/pub" > "$O/bundle.log" 2>&1 || { echo "bundling failed, see video/$O/bundle.log"; exit 1; }
part() {  # one chunk; a part that writes nothing to its log for 60 s has hung: stop it and try again, 3 tries
  local k=$1 B=$(( ($1 + 1) * Q - 1 )) log="$O/p$1.log" try p; [ $B -ge "$N" ] && B=$((N - 1))
  mkdir -p "$T/$k"
  for try in 1 2 3; do
    TMPDIR=$T/$k timeout 1200 npx remotion render "$T/site" "$comp" "$O/p$k.mp4" --frames=$((k * Q))-$B --muted --concurrency 3 --crf 16 \
      --browser-executable="${REMOTION_CHROME:-/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell}" > "$log" 2>&1 &
    p=$!
    while kill -0 $p 2>/dev/null; do
      sleep 2
      [ $(( $(date +%s) - $(stat -c %Y "$log") )) -gt 60 ] && { echo "part $k hung, restarting"; kill $p; pkill -P $p || true; }
    done
    wait $p && return 0
  done
  return 1
}
for k in 0 1 2 3; do part $k & pids+=($!); done
for p in "${pids[@]}"; do wait "$p" || { echo "a chunk failed, see video/$O/p*.log"; exit 1; }; done
printf "file 'p%s.mp4'\n" 0 1 2 3 > "$O/list.txt"
ffmpeg -v error -y -f concat -safe 0 -i "$O/list.txt" -i "public/$name/mix.wav" -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p \
  -c:a aac -b:a 192k -shortest -movflags +faststart "out/$name.mp4"
echo "RENDER-DONE video/out/$name.mp4"
