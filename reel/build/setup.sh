#!/usr/bin/env bash
# One-time setup: installs the pinned libraries, converts the footage, takes the sound from the published reel,
# and builds the scenes. Needs Node, ffmpeg, and Python 3 with numpy and soundfile. Safe to run again.
set -euo pipefail
cd "$(dirname "$0")/.."

npm ci --ignore-scripts --no-audit --no-fund
mkdir -p out film/lib film/assets/{audio,fonts,footage}
cp node_modules/gsap/dist/gsap.min.js node_modules/three/build/three.module.min.js film/lib/
cp node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-{500,700,800}-normal.woff2 film/assets/fonts/
cp node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2 film/assets/fonts/inter-var.woff2
cp ../dist/assets/fonts/archivo-latin-variable.woff2 film/assets/fonts/archivo-var.woff2

# The browser that draws the film needs H.264, and TikTok serves HEVC.
for f in footage/*.mp4; do
  out="film/assets/footage/$(basename "$f")"
  if [ ! -s "$out" ]; then
    ffmpeg -v error -y -i "$f" -an -c:v libx264 -preset fast -crf 18 -pix_fmt yuv420p -r 60 "$out.part.mp4"
    mv "$out.part.mp4" "$out"
  fi
done

ffmpeg -v error -y -i ../dist/assets/reel/consensus-reel-1080p.mp4 -vn -c:a pcm_s16le film/assets/audio/mix.wav
python3 build/upright-sound.py
python3 build/assemble.py
echo "Ready. Preview with: cd film && npx --yes hyperframes@0.9.81 preview"
