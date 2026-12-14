#!/usr/bin/env bash
# After a push, once GitHub Pages has deployed: compare every Games file on the live site with the repository.
# GitHub Pages once served many Games files as empty (200, 0 bytes) after a deploy; a fresh commit redeployed them.
# Usage (from the repository root): bash games/tools/check_live.sh [base URL]
B=${1:-https://garycki.github.io/garycki.com}; bad=0
for f in $(git ls-files index.html games | grep -v 'tools/\|README\|pages.json'); do
  read code size < <(curl -s -o /dev/null -w '%{http_code} %{size_download}' "$B/$f?r=$RANDOM")
  if [ "$code" != 200 ] || [ "$size" != "$(stat -c %s "$f")" ]; then echo "$f: live $code, $size bytes; repo $(stat -c %s "$f")"; bad=$((bad+1)); fi
done
echo "$bad file(s) differ"; [ $bad = 0 ]
