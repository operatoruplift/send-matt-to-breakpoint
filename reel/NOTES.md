# Notes: RVAClassic × Consensus Hong Kong 2027 reel

77.7 s · 1920×1080 · rendered at 60 fps, published at 30 fps · cut to YG “Pop It” (Matt’s choice of track).

## Structure (the song is the clock)

“Pop It” is a stop-start record: every loud bar lands on a hit, holds for about eight eighth notes, then drops out to vocal stabs before the next hit. The hits were measured from the audio (eighth note = 0.2804 s, 106.98 BPM): 13 in the 55-second mix, 18 since bars four to seven play twice. Every scene starts on one. The loud half of each bar carries the motion; the stop carries the reading.

| Time | Scene | Into it |
| --- | --- | --- |
| 0.00 | Cold open: viewfinder HUD, the halftone globe spins and locks on Hong Kong (22.28° N, 114.16° E) | — |
| 2.00 | CONSENSUS / HONG KONG slam, three day tiles (Mon 1, Tue 2, Wed 3 Feb), “I film all three days” | white flash |
| 6.49 | Shots from the last Consensus Hong Kong recap, then the film shrinks into a card over “Put your brand on the floor at Consensus Hong Kong.” | pixel wipe |
| 10.69 | Who walks that floor: 11,000 attendees, 122+ countries and regions, 62% senior leadership, over one slowed shot of the convention centre | flash cut |
| 14.90 | Who is filming: Matt’s photo resolves from halftone, Founder of Operator Uplift, 900+ events in one year, 20 hackathon prize finishes | pixel wipe |
| 19.95 | KOL / Content Creator: Binance, OKX, Toshi.bet, Solflare and KAST as app tiles | flash cut |
| 24.43 | On TikTok: 175K+ views on three recent TikToks, then 62.5K, 66.4K and 46.6K, each on its own film | pixel wipe |
| 29.48 | Coverage already shot: Consensus Hong Kong recap 29.3K, Interview Highlights 34.9K | flash cut |
| 33.41 | @RVAClassic on X: 9,781 followers, the pinned post at 38,466 impressions | pixel wipe |
| 37.61 | I compete, too: 3rd in Qualifier #2 of the Aster Open Qualifier on the main stage, then #1 in the Minara trading competition | flash cut |
| 42.66 | My jersey is on screen: at the venue, on the live stream, in Aster’s own clips | flash cut |
| 47.15 | Add-on, merch on camera: “Make it your logo.” I wear it, I unbox it, I post it | pixel wipe |
| 52.20 | On stage and in the press: two main stage talks, four podcasts and interviews | flash cut |
| 56.12 | Spotlight $300, Feature $600 on the hit at 60.33 s, $900 for one of each on the double hit at 61.17 s, then everything holds for four seconds | pixel wipe |
| 65.66 | Four steps: pick, film, files within 72 hours, you approve | pixel wipe |
| 70.14 | End card: @RVACLASSIC, the address, $900, DM and Telegram, disclaimer. The pointer clicks the address on the last hit | flash cut |

## Creative calls

- The look is consensus.rvaclassic.xyz’s: black ground, the cyan halftone globe, Archivo wide at the site’s 110% stretch, gold kickers, pink and cyan pills, and the stacked-pixel clusters. The pixel wipe is that motif turned into the transition.
- The five brand chips carry each brand’s own mark as an app-style tile: Binance and OKX from Simple Icons (CC0, the same marks the portfolio uses), Solflare’s app icon from solflare.com, KAST’s mark from kast.xyz, and Toshi.bet’s X profile picture, which Matt chose over the full logo because it is square like the others. Matt works with all five.
- No CoinDesk or Consensus marks are drawn. “Consensus Hong Kong” is set in type, as the site does, and the end card keeps the site’s disclaimer.
- Every number and line comes from the site, from Matt’s own TikToks (views read 21 Dec 2026) or, for attendance at the 2026 event, from the organizers’ release (linked in the README). “175K+” is the sum of 66.4K, 62.5K and 46.6K. “9,000+” is the sum of the views on the OKX unboxing (3,659) and giveaway (5,390) posts.
- The footage is Matt’s, with one exception: @Aster_DEX’s own clip of Matt at the tournament, credited on screen.
- What a package does not include stays out of its scene. The tournament, talks and press are shown as things that have happened, merch is labelled an add-on, and nothing promises views or stage time in Hong Kong.
- Each scene shows one idea and then holds, so its lines can be read before the cut. The film asks for about 24 characters a second, against 43 in the fifth cut, where the packages, the steps and the end card asked for about 70.

## Measured

- `hyperframes check`: the first pass found five errors (four scenes had videos without ids, which would have frozen them in the render, and one CSS/GSAP transform conflict). All are fixed.
- Lines that left too early were moved forward so each one is read inside its bar.
- Second cut (6 Dec 2026): the roles became “KOL / Content Creator” with five brands at Matt’s request, replacing Nansen. Two labels rose to the 28 px floor (the pinned-post label, the step numbers), the packages’ filming line arrives two eighths earlier, and the end card’s disclaimer is up from the first beat, so the film’s last line is on screen for over three seconds.
- Third cut (6 Dec 2026): the prices rose to Spotlight $300 and Feature $600, $900 for one of each, at Matt’s request, in all four scenes that show them. In the record, the third card is now Matt’s 3rd place on the main stage in the Aster trading competition at Binance Blockchain Week Bangkok, in place of 13 years in esports, which the site still lists. The card lands without a counter, because an ordinal counting up reads “1rd” and “2rd” on the way.
- Fourth cut (21 Dec 2026): figures pulled again on 21 December. X: 9,781 followers, and the pinned post at 38,466 impressions, 216 likes and 28 replies. TikTok views were unchanged since 6 December, so the TikTok scene now dates them 21 December. Who is filming gains a “Main stage speaker · Dec 2026” row under the brands, with Matt’s talks at AI Tinkerers Da Nang (5 Dec) and the SpaceX & GrokBot Hosted Meetup (12 Dec), each chip with a microphone icon; the title lands on the stab at 12 eighths and the chips on the next two eighths. The copy block moved up 50 px to make room.
- Fifth cut (23 Dec 2026): Matt’s #1 in the Minara trading competition (19 Dec 2026, $1,000 to $25,104.42) joins the record. The third card lands on its hit as before, now with its text in the upper half. Four eighths later it splits, and the win drops into the lower half in gold. The last stabs light four borders in turn instead of three. The published video got this card as an edit to the finished file, because the project was missing that day; here it is part of the scene.
- Rebuilt (23 Dec 2026): the folder this project was made in was lost with its temporary workspace. It was put back together from the record of the work, each original file and edit applied in its original order, with the same library versions and the same TikToks downloaded again. The whole film was rendered from it and compared, frame by frame, with the 21 December original and the published file. The sound is identical. The picture matches except in the letters of a few small labels (such as “1–3 FEB 2027”, “Files within 72 hours” and “DM @RVAClassic”), which sit up to half a pixel to one side. The likely reason is a newer browser: this render used Chrome 159.0.8154.112, and December’s version was not recorded. The third record card moves within one frame of the published edit. At rest its gold line sits one pixel higher, and its coloured bar is one pixel thicker, so it now matches the other two cards. The published files were not replaced.
- Sixth cut (23 Dec 2026): longer and calmer, at Matt’s request. The film grew from 55 to 77.7 seconds and from 13 scenes to 16, with less text in almost all of them. New scenes: who walks the floor, the tournament screens, merch on camera, and stages and press. Fixed on the way:
  - “FEB” ran off the bottom of the three day tiles, in every cut until this one.
  - The globe was upside down in every cut until this one, with Australia above Asia. The map is read from the other end now (`world.html`).
  - A dark overlay near the frame’s edges greyed the text under it. It is gone.
  - Pictures keep their signs, name plates and logos whole: the tournament’s big screen and the Breakpoint interview were both cut off by their tiles at first. In the live stream clip, the edge of the webcam’s own picture cuts Matt’s face, in every frame there is.
  - The mix was lengthened from the finished sound by `build/extend-sound.py`; the join is at 37.61 s, on a hit.
- Wording, after the sixth cut (23 Dec 2026): the tournament scene names the qualifier, “Qualifier #2, on the main stage”, as the result board in Matt’s recap does, and no longer gives a prize pool.

## Warnings kept on purpose

- `composition_file_too_large`: one, for the length of `world.html`. It is one shader and its timeline, and is easier to follow in one piece.
- `nested_media_start_basis_ambiguous`: clip times are scene-local, as intended. There are 22 of these.
- `line_unread` on the HUD lines in the cold open and the floor scene (coordinates, REC, timecode): texture, not copy.
