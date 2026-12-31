#!/usr/bin/env bash
# Hand finished videos to the ghost chat for trial reels: copies them to the `media` branch. Posts nothing.
#   scripts/to-ghost.sh <name>...     takes video/out/<name>.mp4; then message the ghost chat (session 2) with the names
set -euo pipefail
cd "$(dirname "$0")/.."
tmp=$(mktemp -d); wt=$tmp/wt
for n in "$@"; do [ -f "video/out/$n.mp4" ] && [ -f "episodes/$n/packaging.md" ] || { echo "missing video or packaging.md: $n"; exit 1; }; done
git fetch -q origin media
git worktree add -q --no-checkout "$wt" -B media origin/media  # without the 100+ old videos: they filled the disk
trap 'git worktree remove --force "$wt"' EXIT
git -C "$wt" reset -q
for n in "$@"; do ffmpeg -v error -y -i "video/out/$n.mp4" -c copy -movflags +faststart "$wt/$n.mp4"; git -C "$wt" add "$n.mp4"; done
if git -C "$wt" diff --cached --quiet; then echo "already up to date: $*"; exit 0; fi
git -C "$wt" -c user.name=Claude -c user.email=noreply@anthropic.com commit -q -m "For ghost trials, not posted: $*"
git -C "$wt" push -q origin media
echo "on the media branch: $*"
