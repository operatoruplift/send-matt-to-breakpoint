# Notes: RVAClassic × Consensus Hong Kong 2027 reel

55.0 s · 1920×1080 · rendered at 60 fps, published at 30 fps · cut to YG “Pop It” (Matt’s choice of track).

## Structure (the song is the clock)

“Pop It” is a stop-start record: every loud bar lands on a hit, holds for about eight eighth notes, then drops out to vocal stabs before the next hit. The 13 hits were measured from the audio (eighth note = 0.2804 s, 106.98 BPM) and every scene starts on one. The loud half of each bar carries the motion; the stop carries the reading.

| Time | Scene | Into it |
| --- | --- | --- |
| 0.00 | Cold open: viewfinder HUD, the halftone globe spins and locks on Hong Kong (22.28° N, 114.16° E) | — |
| 2.00 | CONSENSUS / HONG KONG slam, 1–3 Feb 2027 · HKCEC, then three day tiles (Mon 1, Tue 2, Wed 3 Feb) | white flash, pulled into the pin |
| 6.49 | Seven eighth-note cuts from the prior Consensus Hong Kong recap, then the film shrinks into a card under “Content from the floor at Consensus Hong Kong.” | pixel wipe |
| 10.69 | Event, place, focus, filming window over the harbour footage | flash cut |
| 14.90 | Who is filming: Matt’s photo resolves from halftone, @RVAClassic, Operator Uplift, then “KOL / Content Creator” over Binance, OKX and Toshi.bet, with Solflare and KAST beneath, each with its logo, then “Main stage speaker · Dec 2026” over AI Tinkerers and SpaceX & GrokBot | pixel wipe |
| 19.95 | 9,781 followers on X (21 Dec 2026), the pinned post at 38,466 impressions | flash cut |
| 24.43 | 20 hackathon prize finishes, 900+ events, 3rd on the main stage in the Aster trading competition at Binance Blockchain Week, then the card splits on the 27.79 s hit and #1 in the Minara trading competition ($1,000 to $25,104) drops in below | pixel wipe |
| 29.48 | Three latest TikToks in phones: 66.4K, 62.5K, 46.6K, “175K+ views” | flash cut |
| 33.41 | Consensus Hong Kong recap 29.3K, Interview Highlights 34.9K | pixel wipe |
| 37.61 | Spotlight $300 on the first hit, Feature $600 on the double hit 0.84 s later | flash, shake |
| 42.94 | $600 + $300 = $900, filmed 1–3 Feb 2027, files within 72 hours, nothing posts until approved | pixel wipe |
| 47.43 | Four steps and the booking buttons; a cursor clicks Book Feature | flash cut |
| 51.35 | End card: @RVACLASSIC, consensus.rvaclassic.xyz, $900, DM and Telegram, disclaimer | pixel wipe |

## Creative calls

- The look is consensus.rvaclassic.xyz’s: black ground, the cyan halftone globe, Archivo wide at the site’s 110% stretch, gold kickers, pink and cyan pills, and the stacked-pixel clusters. The pixel wipe is that motif turned into the transition.
- The five brand chips carry each brand’s own mark as an app-style tile: Binance and OKX from Simple Icons (CC0, the same marks the portfolio uses), Solflare’s app icon from solflare.com, KAST’s mark from kast.xyz, and Toshi.bet’s X profile picture, which Matt chose over the full logo because it is square like the others. Matt works with all five.
- No CoinDesk or Consensus marks are drawn. “Consensus Hong Kong” is set in type, as the site does, and the end card keeps the site’s disclaimer.
- Every number and line comes from the site or from Matt’s own TikToks (views read 21 Dec 2026). “175K+” is the sum of 66.4K, 62.5K and 46.6K.
- All footage is Matt’s: the Consensus Hong Kong recap, Interview Highlights, and the three latest TikToks.

## Measured

- `hyperframes check`: the first pass found five errors (four scenes had videos without ids, which would have frozen them in the render, and one CSS/GSAP transform conflict). All are fixed.
- Lines that left too early were moved forward so each one is read inside its bar.
- Second cut (6 Dec 2026): the roles became “KOL / Content Creator” with five brands at Matt’s request, replacing Nansen. Two labels rose to the 28 px floor (the pinned-post label, the step numbers), the packages’ filming line arrives two eighths earlier, and the end card’s disclaimer is up from the first beat, so the film’s last line is on screen for over three seconds.
- Third cut (6 Dec 2026): the prices rose to Spotlight $300 and Feature $600, $900 for one of each, at Matt’s request, in all four scenes that show them. In the record, the third card is now Matt’s 3rd place on the main stage in the Aster trading competition at Binance Blockchain Week Bangkok, in place of 13 years in esports, which the site still lists. The card lands without a counter, because an ordinal counting up reads “1rd” and “2rd” on the way.
- Fourth cut (21 Dec 2026): figures pulled again on 21 December. X: 9,781 followers, and the pinned post at 38,466 impressions, 216 likes and 28 replies. TikTok views were unchanged since 6 December, so the TikTok scene now dates them 21 December. Who is filming gains a “Main stage speaker · Dec 2026” row under the brands, with Matt’s talks at AI Tinkerers Da Nang (5 Dec) and the SpaceX & GrokBot Hosted Meetup (12 Dec), each chip with a microphone icon; the title lands on the stab at 12 eighths and the chips on the next two eighths. The copy block moved up 50 px to make room.

## Warnings kept on purpose

- `nested_media_start_basis_ambiguous`: clip times are scene-local, as intended.
- `line_unread` on a few HUD and flourish lines in the cold open (coordinates, timecode, date code): texture, not copy. The same for the “1–3 FEB 2027” pill in the slam, which the three day tiles repeat a beat later.
