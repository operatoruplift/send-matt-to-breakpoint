# The Consensus Hong Kong reel

The source of the 78-second reel on [consensus.rvaclassic.xyz](https://consensus.rvaclassic.xyz/). It is a [HyperFrames](https://github.com/heygen-com/hyperframes) film: HTML scenes animated with GSAP over a three.js globe, cut to the hits of YG's "Pop It". The site serves only the finished files in `dist/assets/reel/`; nothing in this folder is published.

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
   (cd film && npx --yes hyperframes@0.9.81 snapshot --at 23.9,46.8)
   ```

   Then let the checker look for cut-off text, low contrast and lines that leave too soon:

   ```bash
   (cd film && npx --yes hyperframes@0.9.81 check)
   ```

4. **Render.** About 20 minutes on four cores.

   ```bash
   (cd film && npx --yes hyperframes@0.9.81 render -q delivery -f 60 -w 4 -o ../out/reel.mp4)
   ```

   If `out/reel.mp4` is still there from a full render and you then change one scene, render only that scene, with a little of its neighbours on both sides, and drop it in. This takes about two minutes a scene. The script checks that both joins match before it writes `out/reel-patched.mp4`; give that file to the next step.

   ```bash
   (cd film && npx --yes hyperframes@0.9.81 render -q delivery -f 60 -w 4 --start 42.5 --end 47.4 -o ../out/span/c10.mp4)
   python3 build/patch.py out/reel.mp4 out/span/c10.mp4@42.5
   ```

5. **Encode** the 1080p and 720p files for the site, and a sharper copy for phones and social posts:

   ```bash
   bash build/encode.sh
   ```

6. **Check that only your change changed.** Lists the seconds that differ from the published reel.

   ```bash
   python3 build/compare.py
   ```

7. **Publish.** Copy `out/consensus-reel-1080p.mp4` and `out/consensus-reel-720p.mp4` to `dist/assets/reel/`. If the title scene or the dates changed, `bash build/poster.sh` makes the player's cover again; copy that too. In `dist/index.html`, change the date in every `consensus-reel-…?v=` address, or browsers keep playing the copy they have saved, and correct the sizes in the download links. If a number changed, change it on the page, in `dist/llms-consensus.txt` and in the main README too.

## Where each fact is

| Fact | File |
|---|---|
| Dates | `src/c0-open.html`, `src/c1-slam.html`, `src/c14-steps.html`, `src/c15-end.html` |
| Attendance at the 2026 event, from [the organizers' release](https://investingnews.com/consensus-hong-kong-2026-concludes-with-11000-attendees-driving-the-global-dialogue-on-finance-and-digital-assets/) | `src/c3-room.html` |
| Name, events in a year, prize finishes | `src/c4-who.html` |
| Title and brands | `src/c5-brands.html` |
| Views on the three TikToks, and their date | `src/c6-tiktok.html` |
| Views on the Consensus recap and Interview Highlights | `src/c7-coverage.html` |
| Followers, the pinned post's impressions, and their date | `src/c8-x.html` |
| The two trading results | `src/c9-compete.html` |
| Where a tournament jersey is seen | `src/c10-screens.html` |
| Merch on camera, and the views on the OKX posts | `src/c11-merch.html` |
| Talks, podcasts and interviews | `src/c12-press.html` |
| Prices and what each package includes | `src/c13-packages.html`, `src/c15-end.html` |
| When each scene starts | `film/index.html` |

A number that counts up is written twice in its file: once as text, and once in the `FX.count` line that animates it. Change both.

## What is where

| Path | Contents |
|---|---|
| `src/` | The scenes, one file each, and their shared styles (`_base.css`) |
| `film/index.html` | The film: which scene plays when, and the sound |
| `film/compositions/world.html` | The globe, light rays and dust behind every scene |
| `film/lib/fx.js` | The beat grid and the shared motion helpers |
| `film/assets/img/` | Portrait, mark, film grain, globe map, brand tiles, and the tournament, stage and press pictures |
| `footage/` | Five TikToks, as posted, and four short cuts from other videos, all with their sound removed |
| `build/` | Setup, assembly, sound, scene replacement, encoding, cover and comparison scripts |

## The music

The song has no separate copy here. `build/setup.sh` takes the finished sound from the published reel and `build/encode.sh` puts it back unchanged, so a change to the picture never touches it.

The song file is lost, so new music needs it sent again. New timing can sometimes be made from the finished sound: the reel was 55 seconds until its sixth cut, and `build/extend-sound.py` made the longer mix by playing bars four to seven twice. Encode a new mix once, by naming it:

```bash
bash build/encode.sh out/reel.mp4 film/assets/audio/mix.wav
```

The 55-second mix was made like this:

- **Song:** 55 seconds from 1.9805 s, through `volume=-3dB,alimiter=limit=0.84:attack=2:release=40:level=disabled,afade=t=in:st=0:d=0.02,afade=t=out:st=53.4:d=1.6`. It comes out at -14 LUFS.
- **Whooshes:** the three from `build/whooshes.py`, in turn, at 28% volume, starting 0.34 s before the hits at 6.49, 14.90, 24.43, 33.41, 42.94 and 51.35 s and cut to half a second.
- **Beat grid:** `build/grid.json`. One eighth note is 0.280421 s (106.98 BPM). The same numbers are at the top of `film/lib/fx.js`, which is the copy the scenes read.

## Sources

- **Footage:** Matt's own, from [@rvaclassic](https://www.tiktok.com/@rvaclassic): [Consensus Hong Kong recap](https://www.tiktok.com/t/ZTyK62ekQ/), [Interview Highlights](https://www.tiktok.com/t/ZTyK6YPv7/), [Nightshot](https://www.tiktok.com/@rvaclassic/video/7715856574576708877), [Night out](https://www.tiktok.com/@rvaclassic/video/7715856728549625101) and [Only possible on Solana](https://www.tiktok.com/@rvaclassic/video/7711753040448998670).
  - `hkcec-slow.mp4` is the convention centre shot from the Consensus Hong Kong recap, slowed 3.5 times with motion interpolation.
  - `aster-broadcast.mp4` and `aster-clip.mp4` are cut from Matt's [Binance Blockchain Week recap](https://x.com/RVAClassic/status/2130338609643602205). The second is @Aster_DEX's own clip of Matt, credited on screen.
  - `okx-unboxing.mp4` is cut from Matt's [OKX Vietnam unboxing](https://x.com/RVAClassic/status/2133222838173888824).
- **Pictures:** the tournament stills come from the same recap (the big screen at 45.6 s, brightened) and from the photo on the sponsor page. The Superteam Spotlight picture is a frame of [the interview](https://x.com/RVAClassic/status/2122781154160030103), at 14.8 s, where the sign is whole. The talk posters and the other podcast and interview pictures are the ones on the sponsor page.
- **Brand tiles:** Binance and OKX from [Simple Icons](https://simpleicons.org/), Solflare's app icon from solflare.com, KAST's mark from kast.xyz, and Toshi.bet's X profile picture. Each mark belongs to its owner.
- **Globe map:** the earth specular map from the three.js examples (r170).
- **Installed by setup:** GSAP, three.js, Lucide icons, Inter and JetBrains Mono, at the versions in `package.json`. Archivo comes from the site's own fonts.
