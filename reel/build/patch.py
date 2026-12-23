#!/usr/bin/env python3
"""Drops re-rendered scenes into a finished render, so changing one scene does not mean rendering the whole film.

Render each changed scene with a little of its neighbours on both sides (from film/):
    npx --yes hyperframes@0.9.81 render -q delivery -f 60 -w 4 --start 42.5 --end 47.4 -o ../out/span/c10.mp4
then, from reel/:
    python3 build/patch.py out/reel.mp4 out/span/c10.mp4@42.5 out/span/c12.mp4@52

It first checks that every scene's first and last frames match the full render, which is what makes the joins invisible:
a mismatch means the span starts or ends inside something that changed. Then it writes out/reel-patched.mp4, which
build/encode.sh takes in place of out/reel.mp4. The upright film works the same way (out/upright.mp4, rendered from
upright/film/), and gives out/upright-patched.mp4.
"""
import re
import subprocess
import sys
import tempfile

FPS = 60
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
    out = base.removesuffix(".mp4") + "-patched.mp4"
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
    # One short file at a time, then one join without re-encoding. A single ffmpeg filter doing all of it keeps the waiting
    # frames in memory: with three spans it passed 9 GB and was killed.
    pieces, at = [], 0
    for first, end, path in spans:
        if first > at:
            pieces.append((base, at, first - at))
        pieces.append((path, 0, end - first))
        at = end
    if at < total:
        pieces.append((base, at, total - at))
    with tempfile.TemporaryDirectory(dir="out") as tmp:
        for i, (path, start, count) in enumerate(pieces):
            seek = ["-ss", f"{(start - 0.5) / FPS:.6f}"] if start else []
            piece = f"{tmp}/{i:02d}.mp4"
            subprocess.run(["ffmpeg", "-y", "-v", "error", *seek, "-i", path, "-vf", "setpts=PTS-STARTPTS", "-frames:v", str(count),
                            "-r", str(FPS), "-an", "-c:v", "libx264", "-preset", "veryfast", "-crf", "8", "-bf", "0",
                            "-pix_fmt", "yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", piece],
                           check=True)
            if frames(piece) != count:
                sys.exit(f"{path}: wanted {count} frames from {start}, got {frames(piece)}")
        with open(f"{tmp}/list.txt", "w") as f:
            f.writelines(f"file '{i:02d}.mp4'\n" for i in range(len(pieces)))
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-i", f"{tmp}/list.txt", "-c", "copy", out], check=True)
    n = frames(out)
    print(f"{out}: {n} frames, {n / FPS:.3f} s")
    if n != total:
        sys.exit(f"expected {total} frames")


main()
