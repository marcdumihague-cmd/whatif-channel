#!/usr/bin/env bash
# When was every document in youtube/keep-updated.md last changed? Oldest first; a missing file is reported.
set -euo pipefail
cd "$(dirname "$0")/.."
grep -E '^\| `' youtube/keep-updated.md | cut -d'|' -f2 | grep -oE '[A-Za-z0-9_./-]+\.md' | sort -u | while read -r f; do
  [ "$f" = kit-reference.md ] && f=.claude/skills/whatif-episode/$f
  [ -f "$f" ] && echo "$(git log -1 --format=%cs -- "$f") $f" || echo "MISSING    $f"
done | sort
