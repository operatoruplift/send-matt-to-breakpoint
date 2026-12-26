#!/usr/bin/env python3
"""Packs the small pictures the portfolio shows together into one file each.

A visit then asks the host for far fewer files, which matters when a room full
of people on one network opens the site at once. Run it from the repository
root after changing a picture in art/, with Pillow installed:

    python3 tools/sheets.py

It writes dist/portfolio/assets/sheets/*.webp. A picture's place in its sheet is
its column and row, counted from 0, in the order listed below; the page gives
them as --c and --r. Every cell carries a 2 pixel margin of its own picture, so
nothing from a neighbour shows at the edges.

The bitmap logos share logos.webp too, each at three times the size it is shown.
Their places are printed as "x y width height", which is the viewBox of the
inner <svg> that shows each one and hides the rest. The vector logos are drawn
inside the page itself.
"""
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "dist/portfolio/assets/sheets"
EDGE = 2
FILMS, TIKTOK = "dist/assets/films/", "dist/assets/tiktok/tiktok-"

# name: (cell width, cell height, columns, quality, pictures in order)
SHEETS = {
    "clips": (420, 720, 6, 82, [
        FILMS + "interview-highlights.webp",
        TIKTOK + "7715856574576708877.webp",
        TIKTOK + "7715856728549625101.webp",
        TIKTOK + "7711753040448998670.webp",
        "art/clips/sf-snow.webp",
        "art/clips/one-way.webp",
        "art/clips/halo-montage.webp",
        "art/clips/binance-danang.webp",
        "art/clips/clix-headshot.webp",
        "dist/portfolio/assets/interview-bephrem.webp",
        "art/clips/london.webp",
        "art/clips/dflow-stage.webp",
    ]),
    "posters": (480, 600, 5, 84, ["art/posters/%s.webp" % n for n in (
        "velocity", "buffer", "allowance", "eva", "grok",
        "spotlight", "uplift", "cold", "tinkerers", "rwa",
        "dflow", "yatf", "last-alive")]),
    "faces": (660, 940, 2, 84, ["art/faces/%s.webp" % n for n in (
        "wins", "accounts", "dinner", "nightshot")]),
}

# name: (picture, greatest width, greatest height)
LOGOS = {
    "binance-logo": ("binance-logo.png", 400, 120),
    "nansen-logo": ("nansen-logo.png", 450, 122),
    "candles-logo": ("candles-logo.webp", 480, 120),
    "toshibet-mark": ("toshibet-mark.webp", 120, 120),
    "epic-logo": ("epic-logo.png", 120, 122),
    "quest-logo": ("quest-logo.png", 345, 120),
    "press-ceo-weekly-logo": ("press-ceo-weekly-logo.png", 580, 156),
    "press-voyage-logo": ("press-voyage-logo.png", 900, 120),
    "press-ny-weekly-logo": ("press-ny-weekly-logo.png", 900, 120),
}


def logos(width=908, gap=4):
    """The logos in rows on one transparent sheet; returns where each one sits."""
    places, x, y, row = {}, 0, 0, 0
    pictures = {}
    for name, (f, w, h) in LOGOS.items():
        im = Image.open(ROOT / "dist/portfolio/assets" / f).convert("RGBA")
        k = min(w / im.width, h / im.height, 1)
        pictures[name] = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
    for name, im in sorted(pictures.items(), key=lambda p: -p[1].height):
        if x + im.width > width:
            x, y, row = 0, y + row + gap, 0
        places[name] = (x, y, im.width, im.height)
        x, row = x + im.width + gap, max(row, im.height)
    sheet = Image.new("RGBA", (width, y + row), (0, 0, 0, 0))
    for name, im in pictures.items():
        sheet.paste(im, places[name][:2])
    f = OUT / "logos.webp"
    sheet.save(f, "WEBP", quality=88, alpha_quality=95, method=6)
    print(f"logos: {len(LOGOS)} pictures, {sheet.width} x {sheet.height}, {f.stat().st_size // 1024} KB")
    for name, place in places.items():
        print(" ", name, *place)
    return places, sheet.size


def fill(path, w, h):
    """The picture scaled to cover the cell, cropped evenly on both sides."""
    im = Image.open(ROOT / path).convert("RGB")
    k = max(w / im.width, h / im.height)
    cw, ch = w / k, h / k
    x, y = (im.width - cw) / 2, (im.height - ch) / 2
    return im.resize((w, h), Image.LANCZOS, box=(x, y, x + cw, y + ch))


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for name, (w, h, cols, quality, pictures) in SHEETS.items():
        rows = -(-len(pictures) // cols)
        cw, ch = w + 2 * EDGE, h + 2 * EDGE
        sheet = Image.new("RGB", (cols * cw, rows * ch), (13, 9, 20))
        for i, p in enumerate(pictures):
            sheet.paste(fill(p, cw, ch), (i % cols * cw, i // cols * ch))
        f = OUT / (name + ".webp")
        sheet.save(f, "WEBP", quality=quality, method=6)
        print(f"{name}: {len(pictures)} pictures, {sheet.width} x {sheet.height}, {f.stat().st_size // 1024} KB")
    logos()


if __name__ == "__main__":
    main()
