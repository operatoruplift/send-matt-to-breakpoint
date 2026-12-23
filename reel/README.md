# The Consensus Hong Kong reel

The source of the 82-second reel for [consensus.rvaclassic.xyz](https://consensus.rvaclassic.xyz/), and of a [35-second upright version](#the-upright-version) for messages and TikTok. Both are [HyperFrames](https://github.com/heygen-com/hyperframes) films: HTML scenes animated with GSAP over a three.js globe, cut to the hits of YG's "Pop It". The site serves only the finished files in `dist/assets/reel/`; nothing in this folder is published.

[NOTES.md](NOTES.md) has the scene lists with timings, the design decisions and the history of each cut.

## Change something and publish it

Needs Node, ffmpeg, and Python 3 with numpy and soundfile. Run everything from this folder.

1. **Set up, once.** Installs the pinned libraries, converts the footage, takes the sound from the published reel and builds the scenes.

   ```bash
   bash build/setup.sh
   ```

2. **Edit the scene** in `src/` (see the table below), then rebuild. Never edit `film/compositions/c*.html` or anything in `upright/film/compositions/`: they are generated.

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
   (cd film && npx --yes hyperframes@0.9.81 render -q delivery -f 60 -w 4 --start 46.7 --end 51.6 -o ../out/span/c11.mp4)
   python3 build/patch.py out/reel.mp4 out/span/c11.mp4@46.7
   ```

5. **Encode** the 1080p and 720p files for the site, and a sharper copy for phones and social posts:

   ```bash
   bash build/encode.sh
   ```

6. **Check that only your change changed.** Lists the seconds that differ from the published reel.

   ```bash
   python3 build/compare.py
   ```

7. **Publish.** Copy `out/consensus-reel-1080p.mp4` and `out/consensus-reel-720p.mp4` to `dist/assets/reel/`. If the title scene or the dates changed, `bash build/poster.sh` makes the player's cover again; copy that too. In `dist/index.html`, change the date in every `consensus-reel-…?v=` address, or browsers keep playing the copy they have saved, and correct the sizes in the download links. If a scene changed its subject, change its name in the chapter list at the top of `dist/reel-player.js`, and the line under the player that says where the footage is from. If a number changed, change it on the page, in `dist/llms-consensus.txt` and in the main README too.

## The upright version

35 seconds at 1080 × 1920, for messages and TikTok, where people watch on a phone. It has eight scenes of its own in `upright/src/`, and shares the reel's styles, footage, globe and helpers. `build/assemble.py` builds both films. Stills and checks work as above, from `upright/film`. Then:

```bash
(cd upright/film && npx --yes hyperframes@0.9.81 render -q delivery -f 60 -w 4 -o ../../out/upright.mp4)
bash build/encode.sh out/upright.mp4 film/assets/audio/mix-upright.wav
```

- **Text stays inside `.safe`**, clear of TikTok's tabs, buttons and caption (`upright/src/_base.css` has the numbers). The checker still warns about its lower part, because it measures the smaller area that TikTok asks for in paid ads.
- **Sound:** the reel's opening, then the reel from its 15th bar on, made by `build/upright-sound.py`. Its hits are in `upright/film/grid.js`.
- **Posting it as a promotion on TikTok:** [TikTok says](https://ads.tiktok.com/business/en-US/blog/audio-library-royalty-free-music) songs from its general library are not cleared for promotional content. Mute the original sound in the app and add a track from its Commercial Music Library.

## Where each fact is

| Fact | Reel | Upright version |
|---|---|---|
| Dates | `src/c1-slam.html`, `src/c2-recap.html`, `src/c16-end.html` | `upright/src/u1-recap.html` |
| The year of the recap footage | `src/c2-recap.html` | `upright/src/u1-recap.html` |
| The days the show floor is open, from [the organizers' FAQ](https://consensus-hongkong.coindesk.com/faq/) | `src/c1-slam.html` | |
| What a brand gets, as an example post | `src/c3-get.html` | `upright/src/u2-offer.html` |
| Attendance at the 2026 event, from [the organizers' release](https://investingnews.com/consensus-hong-kong-2026-concludes-with-11000-attendees-driving-the-global-dialogue-on-finance-and-digital-assets/) | `src/c9-room.html` | |
| Name, events in a year, prize finishes | `src/c4-who.html` | |
| Title and brands | `src/c5-brands.html` | `upright/src/u7-end.html` |
| Videos made for brands | `src/c6-films.html` | `upright/src/u3-films.html` |
| Events covered | `src/c7-events.html` | |
| Followers, the pinned post's impressions, and their date | `src/c8-x.html` | `upright/src/u7-end.html` (followers) |
| The two trading results | `src/c10-compete.html` | |
| Where a tournament jersey is seen | `src/c11-screens.html` | `upright/src/u4-jersey.html` |
| Merch on camera, and the views on the OKX posts | `src/c12-merch.html` | `upright/src/u4-jersey.html` (add-on only) |
| Talks, podcasts and interviews | `src/c13-press.html` | |
| Prices and what each package includes | `src/c1-slam.html`, `src/c14-packages.html`, `src/c16-end.html` | `upright/src/u2-offer.html`, `upright/src/u5-packages.html` |
| Approval, 72 hours, and [the venue's filming rule](https://consensus-hongkong.coindesk.com/faq/) | `src/c14-packages.html`, `src/c15-steps.html` | `upright/src/u6-approve.html` |
| When each scene starts | `film/index.html` | `upright/film/index.html` |

A number that counts up is written twice in its file: once as text, and once in the `FX.count` line that animates it. Change both.

When a clip or its scene moves, check both ends of the clip frame by frame. It must begin on the first frame of its own shot, stop before the source cuts away, and start no later than the tile it plays in. A few stray frames or an empty tile look like a glitch.

## What is where

| Path | Contents |
|---|---|
| `src/` | The scenes, one file each, and their shared styles (`_base.css`) |
| `film/index.html` | The film: which scene plays when, and the sound |
| `film/compositions/world.html` | The globe, light rays and dust behind every scene |
| `film/lib/fx.js` | The beat grid and the shared motion helpers |
| `upright/` | The upright version: its scenes (`src/`), and which one plays when (`film/index.html`) |
| `film/assets/img/` | Portrait, mark, film grain, globe map, brand tiles, and the tournament, event, stage and press pictures |
| `footage/` | The Consensus Hong Kong recap, as posted, and ten short cuts from other videos, all with their sound removed |
| `build/` | Setup, assembly, sound, scene replacement, encoding, cover and comparison scripts |

## The music

The song has no separate copy here. `build/setup.sh` takes the finished sound from the published reel and `build/encode.sh` puts it back unchanged, so a change to the picture never touches it.

Until the 82-second cut is on the site, the published reel still has the 78-second sound, with the skip in it. Make `mix.wav` with `build/extend-sound.py` instead (its first lines say how), then run `build/upright-sound.py`.

The song file is lost, so new music needs it sent again. New timing can be made from the finished sound: the reel was 55 seconds until its sixth cut, and `build/extend-sound.py` made the longer mix by playing twelve bars twice. **Leave and come back a whole number of bars apart.** The seventh cut's join was half a beat out, and people heard the music skip. Encode a new mix once, by naming it:

```bash
bash build/encode.sh out/reel.mp4 film/assets/audio/mix.wav
```

The 55-second mix was made like this:

- **Song:** 55 seconds from 1.9805 s, through `volume=-3dB,alimiter=limit=0.84:attack=2:release=40:level=disabled,afade=t=in:st=0:d=0.02,afade=t=out:st=53.4:d=1.6`. It comes out at -14 LUFS.
- **Whooshes:** the three from `build/whooshes.py`, in turn, at 28% volume, starting 0.34 s before the hits at 6.49, 14.90, 24.43, 33.41, 42.94 and 51.35 s and cut to half a second.
- **Beat grid:** `build/grid.json`. One eighth note is 0.280374 s (107 BPM), and the first beat is at 2.0 s. The drums repeat every 16 eighths, on eighths 0, 2, 4, 8 and 12: put what moves on those. The same numbers are at the top of `film/lib/fx.js`, which is the copy the scenes read.

## Sources

- **Footage:** Matt's own, from his posts and from the videos he made for brands. The [Consensus Hong Kong recap](https://www.tiktok.com/t/ZTyK62ekQ/) is there as posted. The rest are short cuts:
  - `consensus-floor.mp4`: the conversation inside Consensus Hong Kong in [Interview Highlights](https://www.tiktok.com/t/ZTyK6YPv7/), from 12.07 s, at about a third of its speed: half speed, then slowed again to 69% with motion interpolation. The small caption that was burned into it is painted out.
  - `hkcec-slow.mp4`: the convention centre shot from the Consensus Hong Kong recap, slowed 3.5 times with motion interpolation.
  - `photon-dinner.mp4`: from 43 s of the private dinner film for Photon, which the portfolio serves (`dist/portfolio/assets/history-media/photon-private-dinner.mp4`).
  - `solana-spaces-merch.mp4`: from 17.5 s of [the merch recap for Solana Spaces](https://x.com/RVAClassic/status/2123154958627598374).
  - `swap-io.mp4`: from 28 s of [the video for swap.io](https://x.com/RVAClassic/status/2120373032955130178).
  - `helm-launch.mp4`: from 45.4 s of the Helm Trading launch video, which the portfolio serves (`dist/portfolio/assets/film-previews/helm-launch.mp4`).
  - `bbw-main-stage.mp4`, `aster-broadcast.mp4` and `aster-clip.mp4`: from the [Binance Blockchain Week recap](https://x.com/RVAClassic/status/2130338609643602205). The last is @Aster_DEX's own clip of Matt, credited on screen.
  - `okx-unboxing.mp4`: from the [OKX Vietnam unboxing](https://x.com/RVAClassic/status/2133222838173888824).
- **Pictures:** the tournament photo is the one on the sponsor page, and the player card is a frame of Aster's clip. The Breakpoint London picture is a frame of [Matt's video from there](https://x.com/RVAClassic/status/2124426549013418308), at 1.96 s. The Superteam Spotlight picture is a frame of [the interview](https://x.com/RVAClassic/status/2122781154160030103), at 14.8 s, where the sign is whole. The talk posters and the other podcast and interview pictures are the ones on the sponsor page.
- **Brand tiles:** Binance and OKX from [Simple Icons](https://simpleicons.org/), Solflare's app icon from solflare.com, KAST's mark from kast.xyz, and Toshi.bet's X profile picture. Each mark belongs to its owner.
- **Globe map:** the earth specular map from the three.js examples (r170).
- **Installed by setup:** GSAP, three.js, Lucide icons, Inter and JetBrains Mono, at the versions in `package.json`. Archivo comes from the site's own fonts.
