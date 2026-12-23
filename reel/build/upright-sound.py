"""Cuts the reel's soundtrack down for the upright version, 35.4 seconds: its opening, then its third to its 16th bar.

It leaves out two whole bars, so the beat carries on across the join (extend-sound.py says why that matters). The join sits
30 ms before the beat, under a 14 ms equal-power crossfade, and the end fades out. The result stays in film/assets/audio,
which git ignores. Needs numpy and soundfile.

Usage: python3 build/upright-sound.py
"""
import os

import numpy as np
import soundfile as sf

EIGHTH = 30 / 107
LEAVE, RETURN = 2.0, 2.0 + 112 * EIGHTH  # the first beat, and the reel's return to the third bar, which then plays on unbroken
LEAD, FADE, OUT, END = 0.030, 0.014, 1.5, 35.4

folder = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "film", "assets", "audio")
old, rate = sf.read(os.path.join(folder, "mix.wav"), dtype="float64", always_2d=True)
leave, back, fade, out, end = (round(t * rate) for t in (LEAVE - LEAD, RETURN - LEAD, FADE, OUT, END))
ramp = np.linspace(0, np.pi / 2, fade)[:, None]
join = old[leave:leave + fade] * np.cos(ramp) + old[back:back + fade] * np.sin(ramp)
new = np.concatenate([old[:leave], join, old[back + fade:back + end - leave]])
new[-out:] *= np.cos(np.linspace(0, np.pi / 2, out))[:, None] ** 2
sf.write(os.path.join(folder, "mix-upright.wav"), new, rate, subtype="PCM_16")
print(f"{len(new) / rate:.3f} s, peak {np.abs(new).max():.3f}")
