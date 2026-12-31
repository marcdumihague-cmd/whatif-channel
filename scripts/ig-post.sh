#!/usr/bin/env bash
# Post a Reel to one of our Instagram accounts through Meta's API (default: lockedin.animatedstories).
#   scripts/ig-post.sh <video.mp4> <name> "<caption>"
#   Another account (session 2): IG_ID=<its IG user id> LOG=youtube/ghost-posts.md scripts/ig-post.sh ...
#   Trial Reel (shown to non-followers first): TRIAL=MANUAL or TRIAL=SS_PERFORMANCE (auto-shares to followers if it does well)
# 1) makes a ~10 MB copy, 2) pushes it to the repo's `media` branch (Instagram fetches it by public URL; the
# upload host rupload.facebook.com needs an "OAuth" token prefix our network secret can't send), 3) creates the
# container, waits until FINISHED, publishes, prints the permalink and logs it in youtube/instagram-posts.md.
# The token is a network secret for graph.facebook.com (never in the repo).
set -euo pipefail
cd "$(dirname "$0")/.."
src=$1; name=$2; caption=$3
IG=${IG_ID:-17841432027796042}; LOG=${LOG:-youtube/instagram-posts.md}; API=https://graph.facebook.com/v23.0
[ -f "$src" ] || { echo "no such video: $src"; exit 1; }
python3 scripts/quality-check.py gate "${name%-trial}" "$src"  # user rule 2026-12-30: nothing is posted without a passed youtube/quality-check.md
tmp=$(mktemp -d); wt=$tmp/wt
ffmpeg -v error -y -i "$src" -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p -r 30 -c:a aac -b:a 128k -ar 44100 -movflags +faststart "$tmp/$name.mp4"
git fetch -q origin media
git worktree add -q --no-checkout "$wt" -B media origin/media && git -C "$wt" reset -q  # without the old videos: they filled the disk
cp "$tmp/$name.mp4" "$wt/$name.mp4"
(cd "$wt" && git add "$name.mp4" && git -c user.name="Claude" -c user.email="noreply@anthropic.com" commit -q -m "Reel copy for Instagram: $name" && git push -q origin media)
git worktree remove --force "$wt"
url="https://raw.githubusercontent.com/marcdumihague-cmd/whatif-channel/media/$name.mp4"
cid=$(curl -s -X POST "$API/$IG/media" --data-urlencode media_type=REELS --data-urlencode "video_url=$url" --data-urlencode "caption=$caption" --data-urlencode share_to_feed=true ${TRIAL:+--data-urlencode "trial_params={\"graduation_strategy\":\"$TRIAL\"}"} | python3 -c "import json,sys;d=json.load(sys.stdin);print(d.get('id') or sys.exit(str(d)))")
for i in $(seq 1 60); do
  st=$(curl -s "$API/$cid?fields=status_code" | python3 -c "import json,sys;print(json.load(sys.stdin).get('status_code',''))")
  [ "$st" = FINISHED ] && break
  [ "$st" = ERROR ] || [ "$st" = EXPIRED ] && { echo "container $st"; exit 1; }
  sleep 10
done
[ "$st" = FINISHED ] || { echo "timed out waiting for Instagram"; exit 1; }
mid=$(curl -s -X POST "$API/$IG/media_publish" --data-urlencode "creation_id=$cid" | python3 -c "import json,sys;d=json.load(sys.stdin);print(d.get('id') or sys.exit(str(d)))")
link=$(curl -s "$API/$mid?fields=permalink" | python3 -c "import json,sys;print(json.load(sys.stdin)['permalink'])")
echo "| $(date -u +%F) | $name | $mid | $link |" >> "$LOG"
echo "POSTED $link"
