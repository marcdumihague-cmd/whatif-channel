#!/usr/bin/env bash
# Post a Reel to the experiment Instagram account (lion.42875907) through Meta's API.
#   scripts/ig-post.sh <video.mp4> <name> "<caption>"
# 1) makes a ~10 MB copy, 2) pushes it to the repo's `media` branch (Instagram fetches it by public URL; the
# upload host rupload.facebook.com needs an "OAuth" token prefix our network secret can't send), 3) creates the
# container, waits until FINISHED, publishes, prints the permalink and logs it in youtube/instagram-posts.md.
# The token is a network secret for graph.facebook.com (never in the repo).
set -euo pipefail
cd "$(dirname "$0")/.."
src=$1; name=$2; caption=$3
IG=17841432027796042; API=https://graph.facebook.com/v23.0
[ -f "$src" ] || { echo "no such video: $src"; exit 1; }
tmp=$(mktemp -d); wt=$tmp/wt
ffmpeg -v error -y -i "$src" -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p -r 30 -c:a aac -b:a 128k -ar 44100 -movflags +faststart "$tmp/$name.mp4"
git fetch -q origin media
git worktree add -q "$wt" -B media origin/media
cp "$tmp/$name.mp4" "$wt/$name.mp4"
(cd "$wt" && git add "$name.mp4" && git -c user.name="Claude" -c user.email="noreply@anthropic.com" commit -q -m "Reel copy for Instagram: $name" && git push -q origin media)
git worktree remove --force "$wt"
url="https://raw.githubusercontent.com/marcdumihague-cmd/whatif-channel/media/$name.mp4"
cid=$(curl -s -X POST "$API/$IG/media" --data-urlencode media_type=REELS --data-urlencode "video_url=$url" --data-urlencode "caption=$caption" --data-urlencode share_to_feed=true | python3 -c "import json,sys;d=json.load(sys.stdin);print(d.get('id') or sys.exit(str(d)))")
for i in $(seq 1 60); do
  st=$(curl -s "$API/$cid?fields=status_code" | python3 -c "import json,sys;print(json.load(sys.stdin).get('status_code',''))")
  [ "$st" = FINISHED ] && break
  [ "$st" = ERROR ] || [ "$st" = EXPIRED ] && { echo "container $st"; exit 1; }
  sleep 10
done
[ "$st" = FINISHED ] || { echo "timed out waiting for Instagram"; exit 1; }
mid=$(curl -s -X POST "$API/$IG/media_publish" --data-urlencode "creation_id=$cid" | python3 -c "import json,sys;d=json.load(sys.stdin);print(d.get('id') or sys.exit(str(d)))")
link=$(curl -s "$API/$mid?fields=permalink" | python3 -c "import json,sys;print(json.load(sys.stdin)['permalink'])")
echo "| $(date -u +%F) | $name | $mid | $link |" >> youtube/instagram-posts.md
echo "POSTED $link"
