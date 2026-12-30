#!/usr/bin/env bash
# Post one finished film from the `media` branch as a Ghost trial reel + its option comments.
#   scripts/ghost-trial.sh <episode> ["A = ..." "B = ..."]     (standalones: no option comments)
# Caption: episodes/<n>/caption.txt on main, else the ``` block in episodes/<n>/packaging.md.
set -euo pipefail
cd "$(dirname "$0")/.."
n=$1; shift; LOG=youtube/ghost-posts.md
grep -q "| $n-trial |" $LOG && { echo "$n is already posted"; exit 1; }
git fetch -q origin main media
cap=$(git show "origin/main:episodes/$n/caption.txt" 2>/dev/null || awk '/^```/{k++;next} k==1' "episodes/$n/packaging.md")
[ "$(grep -o '#[a-z]*' <<< "$cap" | wc -l)" = 3 ] || { echo "caption needs exactly 3 hashtags: $cap"; exit 1; }
src=$(mktemp -d)/$n.mp4; git show "origin/media:$n.mp4" > "$src"
[ -f "episodes/$n/quality.md" ] || git show "origin/main:episodes/$n/quality.md" > "episodes/$n/quality.md" || { rm -f "episodes/$n/quality.md"; echo "$n has no quality check yet"; exit 1; }
IG_ID=17841453463285166 LOG=$LOG TRIAL=MANUAL scripts/ig-post.sh "$src" "$n-trial" "$cap"
id=$(grep "| $n-trial |" $LOG | cut -d'|' -f4 | tr -d ' ')
for c in "$@"; do curl -s -X POST "https://graph.facebook.com/v23.0/$id/comments" --data-urlencode "message=$c"; echo; done
