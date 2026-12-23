"""Makes the reel's three whoosh sounds in film/assets/audio/. Needed only if the music is mixed again. Needs numpy and soundfile."""
import pathlib
import numpy as np, soundfile as sf
SR = 48000
OUT = pathlib.Path(__file__).resolve().parent.parent / 'film/assets/audio'
OUT.mkdir(parents=True, exist_ok=True)
def sweep_noise(dur, f_start, f_end, q=1.4, shape=None, seed=0):
    r = np.random.default_rng(seed)
    n = int(dur * SR); x = r.normal(0, 1, n)
    hop, win = 256, 1024
    w = np.hanning(win)
    y = np.zeros(n + win)
    norm = np.zeros(n + win)
    freqs = np.fft.rfftfreq(win, 1 / SR)
    for i in range(0, n - win, hop):
        p = i / max(1, n - win)
        fc = f_start * (f_end / f_start) ** (shape(p) if shape else p)
        bw = fc / q
        mask = np.exp(-0.5 * ((freqs - fc) / bw) ** 2)
        seg = np.fft.irfft(np.fft.rfft(x[i:i+win] * w) * mask)
        y[i:i+win] += seg * w; norm[i:i+win] += w * w
    y = y[:n] / np.maximum(norm[:n], 1e-3)
    return y / (np.abs(y).max() + 1e-9)
def fade(y, a=0.005, b=0.02):
    n = len(y); e = np.ones(n)
    ia, ib = int(a*SR), int(b*SR)
    if ia: e[:ia] = np.linspace(0, 1, ia)
    if ib: e[-ib:] = np.linspace(1, 0, ib)
    return y * e
def st(y, width=0.0, seed=1):
    # pseudo-stereo by small decorrelated delay
    d = int(0.004 * SR)
    l = y; r = np.concatenate([np.zeros(d), y[:-d]]) if width else y
    return np.stack([l, r], 1)
def write(name, y, peak_db):
    y = y / (np.abs(y).max() + 1e-9) * (10 ** (peak_db / 20))
    sf.write(str(OUT / name), y.astype('float32'), SR, subtype='PCM_16')
    print(name, len(y)/SR, 'peak at', np.argmax(np.abs(y if y.ndim==1 else y[:,0]))/SR)

# whooshes: band sweep up then down, envelope peaks at ~0.30 s
for k, (fa, fb, d, seed) in enumerate([(400, 3200, 0.55, 21), (600, 4200, 0.5, 22), (350, 2600, 0.6, 23)]):
    n = int(d*SR); tt = np.linspace(0, 1, n)
    pk = 0.30 / d
    env = np.where(tt < pk, (tt/pk)**2.2, np.exp(-(tt-pk)/(1-pk)*4.5))
    y = sweep_noise(d, fa, fb, q=1.1, shape=lambda p: np.sin(np.pi*min(p/pk,1)*0.5) if p < pk else 1-(p-pk)/(1-pk)*0.6, seed=seed) * env
    write(f'whoosh{k+1}.wav', st(fade(y, 0.003, 0.03), 1), -8)
