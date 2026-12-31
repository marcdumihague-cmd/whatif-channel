#!/usr/bin/env bash
# Everything needed to take a video apart, in one command. Manual: youtube/reverse-engineering.md
#   scripts/study-video.sh <video.mp4> <outDir OUTSIDE the repo> [captionTop captionHeight]    (caption band as fractions of the height, default 0.55 0.10)
# Writes: info.txt, hook.png (first 3 s, 6 per second), sheet-01.png... (2 per second), captions-1.png... (5 per second), shots.txt (cuts and camera).
# CROP=w:h:x:y before the command cuts away app buttons or a frame around the animation (every camera and cut number is wrong without it).
# How people MOVE (step 2b of the manual): scripts/study-video.sh strip <video> <out.jpg> <start> <seconds> [picturesPerSecond=30]   -> every picture, 6 across
# shortcut: one-minute-ish work for a 2-minute video; for a long one cut it into pieces of 3 minutes first (ffmpeg -ss A -t 180).
set -euo pipefail
crop=${CROP:+crop=$CROP,}
if [ "${1:-}" = strip ]; then
  n=${6:-30}; rows=$(python3 -c "import math,sys;print(math.ceil(float(sys.argv[1])*float(sys.argv[2])/6-1e-6))" "$5" "$n")
  case "$(realpath -m "$3")" in "$(cd "$(dirname "$0")/.." && pwd)"/*) echo "write it outside the repo: other people's frames never go in it"; exit 1;; esac
  ffmpeg -v error -y -ss "$4" -t "$5" -i "$2" -vf "${crop}fps=$n,scale=330:-2,setpts=PTS+$4/TB,drawtext=text='%{pts\\:hms}':x=4:y=4:fontsize=18:fontcolor=yellow:box=1:boxcolor=black,tile=6x$rows:padding=2" -frames:v 1 "$3"
  echo "$3"; exit 0
fi
root=$(cd "$(dirname "$0")/.." && pwd); v=$(realpath "$1"); o=$2; top=${3:-0.55}; ch=${4:-0.10}
mkdir -p "$o"; o=$(realpath "$o"); case "$o/" in "$root"/*) echo "outDir must be outside the repo: it is public, other people's frames never go in it"; exit 1;; esac
py=/root/.local/share/uv/tools/claude-eyes/bin/python; [ -x "$py" ] || { echo "run scripts/setup.sh first (it installs eyes)"; exit 1; }
{ ffprobe -v error -show_entries stream=codec_type,width,height,avg_frame_rate:format=duration -of compact "$v"
  if ffprobe -v error -select_streams a -show_entries stream=index -of csv=p=0 "$v" | grep -q .; then ffmpeg -hide_banner -i "$v" -af ebur128 -f null - 2>&1 | grep -E "^ +(I|LRA):" | tail -2
    echo "SOUND: yes. Words: eyes index '$v'; eyes transcript <id>"; else echo "NO SOUND in this file: read the words from captions-*.png, and ask the user for a recording with sound if there are no captions"; fi; } > "$o/info.txt"
# phones record with a changing frame rate: make it a steady 30 first, or every time below is wrong
ffmpeg -v error -y -i "$v" -vf "${crop}fps=30,scale='min(720,iw)':-2" -c:v libx264 -preset veryfast -crf 18 -an "$o/steady.mp4"
s="drawtext=text='%{pts\:hms}':x=6:y=6:fontsize=20:fontcolor=yellow:box=1:boxcolor=black"
ffmpeg -v error -y -t 3 -i "$o/steady.mp4" -vf "fps=6,scale=330:-2,$s,tile=6x3:padding=3" -frames:v 1 "$o/hook.png" &
ffmpeg -v error -y -i "$o/steady.mp4" -vf "fps=2,scale=300:-2,$s,tile=7x4:padding=3" "$o/sheet-%02d.png" &
ffmpeg -v error -y -i "$o/steady.mp4" -vf "fps=5,crop=iw*0.8:ih*$ch:iw*0.1:ih*$top,scale=240:-2,tile=8x25:padding=2" "$o/captions-%d.png" &
"$py" -I "$root/scripts/shot-moves.py" "$o/steady.mp4" "$o/shots.json" > /dev/null &
wait
"$py" -I - "$o/shots.json" > "$o/shots.txt" <<'P'
import json, sys, statistics as st
s = json.load(open(sys.argv[1])); s = [x for x in (s if isinstance(s, list) else s["shots"]) if x["d"] >= 0.3]
T = sum(x["d"] for x in s); still = sum(x["d"] for x in s if x["path"] <= 3)
print(f"{len(s)} shots, {len(s) / T * 60:.0f} a minute, typical {st.median(x['d'] for x in s):.1f} s, camera still {still / T:.0%} of the time")
for x in s: print(f"{x['t']:7.1f} s  {x['d']:4.1f} s  zoom {x['zoom']:+4.0f}%  travel {x['path']:4.0f}  change {x['mot']:.1f}")
P
head -1 "$o/shots.txt"; cat "$o/info.txt"; ls "$o"
