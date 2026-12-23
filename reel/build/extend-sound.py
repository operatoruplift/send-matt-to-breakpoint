"""Made the 82-second soundtrack out of the 55-second one, so every scene could stay on screen longer.

Plays the old mix to the end of its 14th bar, goes back to the start of the third, and plays on to the end: twelve whole
bars twice. A jump that is not a whole number of bars trips the beat (the seventh cut's was half a beat out, and people
heard the music skip), so measure one in bars of eight eighth notes at 107 BPM. This one also falls between two lines of
the song. The join sits 30 ms before the beat, under a 14 ms equal-power crossfade. Needs numpy and soundfile.

Usage: python3 build/extend-sound.py old-55s.wav new.wav

The old sound is in the last 55-second reel that was published:
  git show 6573516:dist/assets/reel/consensus-reel-1080p.mp4 > old.mp4 && ffmpeg -i old.mp4 -vn old-55s.wav
"""
import sys

import numpy as np
import soundfile as sf

EIGHTH = 30 / 107
FIRST = 2.0                                      # the first beat of the first bar
LEAVE, RETURN = FIRST + 112 * EIGHTH, FIRST + 16 * EIGHTH  # the first beats of bars 15 and 3
LEAD, FADE, END = 0.030, 0.014, 55.0

old, rate = sf.read(sys.argv[1], dtype="float64", always_2d=True)
leave, back, fade, end = (round(t * rate) for t in (LEAVE - LEAD, RETURN - LEAD, FADE, END))
ramp = np.linspace(0, np.pi / 2, fade)[:, None]
join = old[leave:leave + fade] * np.cos(ramp) + old[back:back + fade] * np.sin(ramp)
new = np.concatenate([old[:leave], join, old[back + fade:end]])
sf.write(sys.argv[2], new, rate, subtype="PCM_16")
print(f"{len(new) / rate:.3f} s, peak {np.abs(new).max():.3f}")
