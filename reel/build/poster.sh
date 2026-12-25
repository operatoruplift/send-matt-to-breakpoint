#!/usr/bin/env bash
# The still behind the site's play button: the reel's title scene, laid out so the button covers nothing.
#   bash build/poster.sh        writes out/consensus-reel-poster.webp
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p out
work=$(mktemp -d); trap 'rm -rf "$work"' EXIT
cp -r film/index.html film/compositions film/lib "$work/"
for f in film/*.json; do [ -e "$f" ] && cp "$f" "$work/"; done
ln -s "$PWD/film/assets" "$work/assets"
python3 - "$work/compositions/c1-slam.html" <<'PY'
import re, sys
p = sys.argv[1]; s = open(p, encoding="utf-8").read()
for a, b in [
    ("</style>", """
    #c1-type { top: 72px; }
    #c1-l1, #c1-l2 { font-size: 176px; }
    #c1-days, #c1-open { display: none; }
    #root #c1-film { top: 800px; font-size: 104px; font-weight: 700; font-stretch: 100%; letter-spacing: 0.04em; line-height: 1.2; }
    #c1-cy { top: 620px; } #c1-pk { top: 560px; }
  </style>"""),
]:
    assert s.count(a) == 1, a
    s = s.replace(a, b)
# the offer line makes way for the dates, in the gold capitals of the reel's small headings
s, n = re.subn(r'<div class="disp" (id="c1-film">).*?(</div>)', r'<div class="kick" \g<1>2 and 3 Feb 2027\g<2>', s)
assert n == 1, "the title scene has no #c1-film line"
open(p, "w", encoding="utf-8").write(s)
PY
found=$(cd "$work" && npx --yes hyperframes@0.9.81 snapshot --at 5.8 2>&1 | grep -o '/[^ ]*snapshots/[0-9a-f-]*' | head -1)
ffmpeg -v error -y -i "$(ls "$found"/frame-*5.8*.png | head -1)" -vf "scale=1280:720:flags=lanczos" -c:v libwebp -quality 84 out/consensus-reel-poster.webp
ls -la out/consensus-reel-poster.webp
