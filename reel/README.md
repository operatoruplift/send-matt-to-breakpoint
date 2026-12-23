# The Consensus Hong Kong reel

The source of the 55-second reel on [consensus.rvaclassic.xyz](https://consensus.rvaclassic.xyz/). It is a [HyperFrames](https://github.com/heygen-com/hyperframes) film: HTML scenes animated with GSAP over a three.js globe, cut to the hits of YG's "Pop It". The site serves only the finished files in `dist/assets/reel/`; nothing in this folder is published.

[NOTES.md](NOTES.md) has the scene list with timings, the design decisions and the history of each cut.

## Change something and publish it

Needs Node, Python 3 and ffmpeg. Run everything from this folder.

1. **Set up, once.** Installs the pinned libraries, converts the footage, takes the sound from the published reel and builds the scenes.

   ```bash
   bash build/setup.sh
   ```

2. **Edit the scene** in `src/` (see the table below), then rebuild. Never edit `film/compositions/c*.html`: they are generated.

   ```bash
   python3 build/assemble.py
   ```

3. **Look at it.** This saves stills at the seconds you name, in `film/.hyperframes/`:

   ```bash
   (cd film && npx --yes hyperframes@0.9.81 snapshot --at 23.9,29.2)
   ```

   Then let the checker look for cut-off text, low contrast and lines that leave too soon:

   ```bash
   (cd film && npx --yes hyperframes@0.9.81 check)
   ```

4. **Render.** About 15 minutes on four cores, and another five to encode. To try one scene first, add `--start 24.4 --end 29.6`.

   ```bash
   (cd film && npx --yes hyperframes@0.9.81 render -q delivery -f 60 -w 4 -o ../out/reel.mp4)
   ```

5. **Encode** the 1080p and 720p files for the site, and a sharper copy for phones and social posts:

   ```bash
   bash build/encode.sh
   ```

6. **Check that only your change changed.** Lists the seconds that differ from the published reel. Until a render from this project has been published, moments between 26.6 s and 29.5 s are always listed: the Minara card there was edited into the finished video, and this one moves up to a frame differently.

   ```bash
   python3 build/compare.py
   ```

7. **Publish.** Copy `out/consensus-reel-1080p.mp4` and `out/consensus-reel-720p.mp4` to `dist/assets/reel/`. In `dist/index.html`, change the date in every `consensus-reel-…mp4?v=` address, or browsers keep playing the copy they have saved, and correct the sizes in the download links. If a number changed, change it on the page, in `dist/llms-consensus.txt` and in the main README too.

## Where each fact is

| Fact | File |
|---|---|
| Followers; the pinned post's impressions, likes and replies; the "Updated" date | `src/c5-x.html` |
| Title, brands, main-stage talks, Operator Uplift's account count | `src/c4-who.html` |
| Prize finishes, events, the two trading results | `src/c6-record.html` |
| Views on the three latest TikToks, and their date | `src/c7-tiktok.html` |
| Views on the Consensus recap and Interview Highlights | `src/c8-recap.html` |
| Prices | `src/c9-packages.html`, `src/c10-ask.html`, `src/c11-steps.html`, `src/c12-end.html` |
| Dates, venue, filming window | `src/c0-open.html`, `src/c1-slam.html`, `src/c3-event.html`, and `src/c9-packages.html` to `src/c12-end.html` |
| When each scene starts | `film/index.html` |

A number that counts up is written twice in its file: once as text, and once in the `FX.count` line that animates it. Change both.

## What is where

| Path | Contents |
|---|---|
| `src/` | The scenes, one file each, and their shared styles (`_base.css`) |
| `film/index.html` | The film: which scene plays when, and the sound |
| `film/compositions/world.html` | The globe, light rays and dust behind every scene |
| `film/lib/fx.js` | The beat grid and the shared motion helpers |
| `film/assets/img/` | Portrait, mark, film grain, globe map, brand tiles |
| `footage/` | The five TikToks, as posted, with their sound removed |
| `build/` | Setup, assembly, encoding and comparison scripts |

## The music

The song has no separate copy here. `build/setup.sh` takes the finished sound from the published reel and `build/encode.sh` puts it back unchanged, so a change to the picture never touches it.

Changing the timing or the music needs the song file again. The mix was made like this:

- **Song:** 55 seconds from 1.9805 s, through `volume=-3dB,alimiter=limit=0.84:attack=2:release=40:level=disabled,afade=t=in:st=0:d=0.02,afade=t=out:st=53.4:d=1.6`. It comes out at -14 LUFS.
- **Whooshes:** the three from `build/whooshes.py`, in turn, at 28% volume, starting 0.34 s before the hits at 6.49, 14.90, 24.43, 33.41, 42.94 and 51.35 s and cut to half a second.
- **Beat grid:** `build/grid.json`. One eighth note is 0.280421 s (106.98 BPM). The same numbers are at the top of `film/lib/fx.js`, which is the copy the scenes read.

## Sources

- **Footage:** Matt's own, from [@rvaclassic](https://www.tiktok.com/@rvaclassic): [Consensus Hong Kong recap](https://www.tiktok.com/t/ZTyK62ekQ/), [Interview Highlights](https://www.tiktok.com/t/ZTyK6YPv7/), [Nightshot](https://www.tiktok.com/@rvaclassic/video/7715856574576708877), [Night out](https://www.tiktok.com/@rvaclassic/video/7715856728549625101) and [Only possible on Solana](https://www.tiktok.com/@rvaclassic/video/7711753040448998670).
- **Brand tiles:** Binance and OKX from [Simple Icons](https://simpleicons.org/), Solflare's app icon from solflare.com, KAST's mark from kast.xyz, and Toshi.bet's X profile picture. Each mark belongs to its owner.
- **Globe map:** the earth specular map from the three.js examples (r170).
- **Installed by setup:** GSAP, three.js, Lucide icons, Inter and JetBrains Mono, at the versions in `package.json`. Archivo comes from the site's own fonts.
