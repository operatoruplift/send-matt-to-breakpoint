"""Lists the seconds where a new encode looks different from the published reel, so a small change can be shown to be small.

Usage: python3 build/compare.py [new.mp4] [published.mp4]
"""
import pathlib, re, subprocess, sys, tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
new = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else ROOT / "out/consensus-reel-1080p.mp4").resolve()
old = pathlib.Path(sys.argv[2] if len(sys.argv) > 2 else ROOT.parent / "dist/assets/reel/consensus-reel-1080p.mp4").resolve()
FLOOR = 0.97  # similarity of two encodes of the same frame stays above this

with tempfile.TemporaryDirectory() as tmp:
    subprocess.run(["ffmpeg", "-v", "error", "-i", str(new), "-i", str(old), "-lavfi",
                    "[0:v]settb=1/30,setpts=N[a];[1:v]settb=1/30,setpts=N[b];[a][b]ssim=stats_file=ssim.log", "-f", "null", "-"],
                   check=True, cwd=tmp)
    score = [float(m) for m in re.findall(r"Y:([\d.]+)", pathlib.Path(tmp, "ssim.log").read_text())]

print(f"{len(score)} frames, average similarity {sum(score) / len(score):.4f}, lowest {min(score):.4f}")
low = [n for n, s in enumerate(score) if s < FLOOR]
spans = []
for n in low:
    if spans and n - spans[-1][1] <= 8:
        spans[-1][1] = n
    else:
        spans.append([n, n])
for a, b in spans:
    print(f"  differs {a / 30:6.2f} s to {(b + 1) / 30:6.2f} s   lowest {min(score[a:b + 1]):.4f}")
if not spans:
    print("  no frame differs beyond what compression does")
