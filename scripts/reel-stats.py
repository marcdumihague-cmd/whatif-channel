#!/usr/bin/env python3
"""Numbers of our own posted Reels, skip rate first (Instagram API; the token is added by the proxy).
  scripts/reel-stats.py [log.md] [how many, default 15]
log = youtube/ghost-posts.md (default), youtube/misterwhatif-posts.md or youtube/instagram-posts.md (lockedin)."""
import json, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
log = sys.argv[1] if len(sys.argv) > 1 else "youtube/ghost-posts.md"
n = int(sys.argv[2]) if len(sys.argv) > 2 else 15
M = "views,reach,likes,comments,shares,saved,reposts,reels_skip_rate,ig_reels_avg_watch_time"
posts = re.findall(r"^\| (\S+) \| ([^|]+?) \| (\d{15,}) \|", open(log).read(), re.M)[-n:]
def stats(p):
    d = json.loads(subprocess.run(["curl", "-sg", f"https://graph.facebook.com/v23.0/{p[2]}/insights?metric={M}"], capture_output=True, text=True).stdout or "{}")
    return p, {m["name"]: m["values"][0]["value"] for m in d.get("data", [])}, d.get("error", {}).get("message", "")
print("| Date | Reel | Skip % | Views | Reach | Watch s | Likes % | Comments % | Shares % | Saves % | Reposts % |  (rates per reach; reach lags in the first hours)")
with ThreadPoolExecutor(4) as ex:
    for (day, name, _), v, err in ex.map(stats, posts):
        if not v: print(f"| {day} | {name} | no numbers: {err[:90]}"); continue
        r = v.get("reach") or 1
        print(f"| {day} | {name} | {v.get('reels_skip_rate', '?')} | {v.get('views')} | {v.get('reach')} | {v.get('ig_reels_avg_watch_time', 0) / 1000:.1f} | "
              + " | ".join(f"{100 * v.get(k, 0) / r:.1f}" for k in ("likes", "comments", "shares", "saved", "reposts")) + " |")
