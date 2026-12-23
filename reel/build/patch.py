#!/usr/bin/env python3
"""Drops re-rendered scenes into a finished render, so changing one scene does not mean rendering the whole film.

Render each changed scene with a little of its neighbours on both sides (from film/):
    npx --yes hyperframes@0.9.81 render -q delivery -f 60 -w 4 --start 42.5 --end 47.4 -o ../out/span/c10.mp4
then, from reel/:
    python3 build/patch.py out/reel.mp4 out/span/c10.mp4@42.5 out/span/c12.mp4@52

It first checks that every scene's first and last frames match the full render, which is what makes the joins invisible:
a mismatch means the span starts or ends inside something that changed. Then it writes out/reel-patched.mp4, which
build/encode.sh takes in place of out/reel.mp4.
"""
import re
import subprocess
import sys

FPS = 60
OUT = "out/reel-patched.mp4"
MATCH_DB = 40  # the same frame from two renders measures 43 dB or more; one frame out during a wipe measures about 20


def frames(path):
    out = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-count_packets", "-show_entries",
                          "stream=nb_read_packets,r_frame_rate", "-of", "csv=p=0", path], capture_output=True, text=True, check=True).stdout
    rate, count = out.strip().split(",")[:2]
    if rate != f"{FPS}/1":
        sys.exit(f"{path} runs at {rate}, not {FPS}")
    return int(count)


def psnr(a, at, b, bt):
    """How alike frame `at` of a and frame `bt` of b are, in decibels."""
    err = subprocess.run(["ffmpeg", "-v", "info", "-ss", f"{(at - 0.5) / FPS if at else 0:.6f}", "-i", a,
                          "-ss", f"{(bt - 0.5) / FPS if bt else 0:.6f}", "-i", b,
                          "-frames:v", "1", "-lavfi", "[0:v]trim=end_frame=1,setpts=0[x];[1:v]trim=end_frame=1,setpts=0[y];[x][y]psnr", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    m = re.search(r"average:(\S+)", err)
    return float(m.group(1)) if m else 0.0


def main():
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    base = sys.argv[1]
    total = frames(base)
    spans = []
    for arg in sys.argv[2:]:
        path, _, start = arg.rpartition("@")
        first = round(float(start) * FPS)
        spans.append((first, first + frames(path), path))
    spans.sort()
    at = 0
    for first, end, path in spans:
        if first < at or end > total:
            sys.exit(f"{path} overlaps another span or runs past the end")
        at = end
        for where, bf, sf in (("first", first, 0), ("last", end - 1, end - 1 - first)):
            db = psnr(base, bf, path, sf)
            print(f"{path}: {where} frame against the full render at {bf / FPS:.3f} s: {db:.1f} dB")
            if db < MATCH_DB:
                sys.exit("not the same picture there: render a wider span")
    parts, chain, at = [], [], 0
    for i, (first, end, path) in enumerate(spans, 1):
        if first > at:
            parts.append(f"[0:v]trim=start_frame={at}:end_frame={first},setpts=PTS-STARTPTS[b{i}]")
            chain.append(f"[b{i}]")
        parts.append(f"[{i}:v]setpts=PTS-STARTPTS[s{i}]")
        chain.append(f"[s{i}]")
        at = end
    if at < total:
        parts.append(f"[0:v]trim=start_frame={at},setpts=PTS-STARTPTS[z]")
        chain.append("[z]")
    graph = ";".join(parts) + ";" + "".join(chain) + f"concat=n={len(chain)}:v=1:a=0[v]"
    cmd = ["ffmpeg", "-y", "-v", "error", "-i", base]
    for _, _, path in spans:
        cmd += ["-i", path]
    cmd += ["-filter_complex", graph, "-map", "[v]", "-r", str(FPS), "-c:v", "libx264", "-preset", "veryfast", "-crf", "8",
            "-pix_fmt", "yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", OUT]
    subprocess.run(cmd, check=True)
    n = frames(OUT)
    print(f"{OUT}: {n} frames, {n / FPS:.3f} s")
    if n != total:
        sys.exit(f"expected {total} frames")


main()
