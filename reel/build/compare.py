"""Lists the seconds where a new encode looks different from the published reel, so a small change can be shown to be small.

Usage: python3 build/compare.py [new.mp4] [published.mp4]

Each frame is shrunk to a quarter and smoothed, which cancels out film grain, compression and half-pixel shifts in the
lettering. What is left is the largest difference anywhere in the frame, from 0 to 255.
"""
import pathlib, re, subprocess, sys, tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
new = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else ROOT / "out/consensus-reel-1080p.mp4").resolve()
old = pathlib.Path(sys.argv[2] if len(sys.argv) > 2 else ROOT.parent / "dist/assets/reel/consensus-reel-1080p.mp4").resolve()
LIMIT = 45  # measured: unchanged frames reach 29, and changing only the small “Updated” date gives 84 or more

prepare = "settb=1/30,setpts=N,scale=480:270:flags=area,format=gray"
with tempfile.TemporaryDirectory() as tmp:
    subprocess.run(["ffmpeg", "-v", "error", "-i", str(new), "-i", str(old), "-lavfi",
                    f"[0:v]{prepare}[a];[1:v]{prepare}[b];[a][b]blend=all_mode=difference:shortest=1,avgblur=1,signalstats,"
                    "metadata=print:key=lavfi.signalstats.YMAX:file=diff.log", "-f", "null", "-"], check=True, cwd=tmp)
    diff = [float(m) for m in re.findall(r"YMAX=([\d.]+)", pathlib.Path(tmp, "diff.log").read_text())]

print(f"{len(diff)} frames compared")
spans = []
for n in (n for n, d in enumerate(diff) if d > LIMIT):
    if spans and n - spans[-1][1] <= 8:
        spans[-1][1] = n
    else:
        spans.append([n, n])
for a, b in spans:
    print(f"  differs {a / 30:6.2f} s to {(b + 1) / 30:6.2f} s   by up to {max(diff[a:b + 1]):.0f}")
rest = [d for n, d in enumerate(diff) if not any(a <= n <= b for a, b in spans)]
print(f"  everything else matches (largest difference {max(rest):.0f}, limit {LIMIT})" if rest else "  every frame differs")
