"""Cuts the reel's soundtrack down for the upright version: its first three bars, then its last ones, 32.27 seconds.

The join sits 30 ms before a beat, where both sides are near -30 dB, under a 14 ms equal-power crossfade, as in
extend-sound.py. The result stays in film/assets/audio, which git ignores. Needs numpy and soundfile.

Usage: python3 build/upright-sound.py
"""
import os

import numpy as np
import soundfile as sf

LEAVE, RETURN = 14.8994, 60.3276  # the beats on either side of the join
LEAD, FADE, END = 0.030, 0.014, 77.7

folder = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "film", "assets", "audio")
old, rate = sf.read(os.path.join(folder, "mix.wav"), dtype="float64", always_2d=True)
leave, back, fade, end = (round(t * rate) for t in (LEAVE - LEAD, RETURN - LEAD, FADE, END))
ramp = np.linspace(0, np.pi / 2, fade)[:, None]
join = old[leave:leave + fade] * np.cos(ramp) + old[back:back + fade] * np.sin(ramp)
new = np.concatenate([old[:leave], join, old[back + fade:end]])
sf.write(os.path.join(folder, "mix-upright.wav"), new, rate, subtype="PCM_16")
print(f"{len(new) / rate:.3f} s, peak {np.abs(new).max():.3f}")
