#!/usr/bin/env bash
# Turns a full render into the two files the site serves, plus a sharper copy for phones and social posts. Give it the
# upright film's render instead, with its own mix, and it writes the one upright file.
# The picture comes from the render. The sound is copied, unchanged, from the published reel, unless the film's length or
# music changed: then name the new mix, and it is encoded once.
# Usage: bash build/encode.sh [render.mp4] [new-mix.wav]     (default: out/reel.mp4 and the published sound)
#        bash build/encode.sh out/upright.mp4 film/assets/audio/mix-upright.wav
set -euo pipefail
cd "$(dirname "$0")/.."
in=${1:-out/reel.mp4}
sound=${2:-../dist/assets/reel/consensus-reel-1080p.mp4}
if [[ $sound == *.wav ]]; then audio=(-c:a aac -b:a 224k); else audio=(-c:a copy); fi
mkdir -p out
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
# work from a private copy: putting the first finished file on the page while the phone copy was still encoding replaced
# the published reel under the encoder, and damaged that copy's sound
cp "$sound" "$tmp/sound.${sound##*.}"
sound=$tmp/sound.${sound##*.}

encode () { # name width kbit/s level
  local rate=$(( $3 * 2 ))k
  local video=(-vf "scale=$2:-2:flags=lanczos,fps=30" -c:v libx264 -preset slow -profile:v high -level:v "$4"
    -b:v "$3k" -maxrate "$rate" -bufsize "$rate" -g 60 -passlogfile "$tmp/$1")
  ffmpeg -y -v error -i "$in" -map 0:v "${video[@]}" -pass 1 -an -f mp4 /dev/null
  ffmpeg -y -v error -i "$in" -i "$sound" -map 0:v -map 1:a "${video[@]}" -pass 2 "${audio[@]}" \
    -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -movflags +faststart "out/$1.mp4"
}

width=$(ffprobe -v error -select_streams v:0 -show_entries stream=width -of csv=p=0 "$in")
if [[ $width == 1080 ]]; then
  encode consensus-upright 1080 6500 4.1
  ls -l out/consensus-upright.mp4
  exit
fi
encode consensus-reel-1080p 1920 3400 4.1 & a=$!
encode consensus-reel-720p 1280 1450 3.1 & b=$!
encode consensus-reel-phone 1920 8700 4.1 & c=$!
wait $a; wait $b; wait $c
ls -l out/consensus-reel-*.mp4
