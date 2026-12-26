<div align="center">

<img src="docs/readme/banner.webp" alt="The top of consensus.rvaclassic.xyz: Content from the floor at Consensus Hong Kong, in large white letters over Victoria Harbour at dusk, with the mountains and two towers standing in front of the title. Under it, a booking bar: Spotlight, $300, 1 short video and 1 X post. Feature, $600, 2 videos, a thread and a recap mention. 2 and 3 Feb 2027, HKCEC, Hong Kong. Independent creator page. Not affiliated with or endorsed by CoinDesk or Consensus." width="100%">

<br><br>

<a href="https://consensus.rvaclassic.xyz/#packages"><img src="https://img.shields.io/badge/See_the_packages-D70052?style=for-the-badge&labelColor=000000" alt="See the packages" height="36"></a>&nbsp;&nbsp;
<a href="https://rvaclassic.xyz"><img src="https://img.shields.io/badge/See_the_portfolio-171C23?style=for-the-badge&labelColor=000000" alt="See the portfolio" height="36"></a>&nbsp;&nbsp;
<a href="mailto:matthew.d.sim@gmail.com"><img src="https://img.shields.io/badge/Email_Matt-F7D9C6?style=for-the-badge&labelColor=000000" alt="Email Matt" height="36"></a>

<br><br>

<img src="https://img.shields.io/badge/packages-%24300_and_%24600-F7D9C6?style=flat-square&labelColor=000000" alt="Packages at $300 and $600">
<img src="https://img.shields.io/badge/event-Hong_Kong%2C_2_and_3_Feb_2027-FBE072?style=flat-square&labelColor=000000" alt="Event in Hong Kong, 2 and 3 Feb 2027">
<img src="https://img.shields.io/badge/build-none%2C_static_HTML-C5CCD4?style=flat-square&labelColor=000000" alt="No build step, static HTML">
<img src="https://img.shields.io/badge/hosted_on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white&labelColor=000000" alt="Hosted on Vercel">
<a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-6F6163?style=flat-square&labelColor=000000" alt="License: MIT"></a>

<h3>Content from the floor at Consensus Hong Kong.</h3>

<b>Meet Matt</b> &nbsp;→&nbsp; <b>See the posts</b> &nbsp;→&nbsp; <b>Pick Spotlight or Feature</b> &nbsp;→&nbsp; <b>Email Matt</b>

<br>

<a href="#how-it-works">How it works</a> &nbsp;·&nbsp;
<a href="#the-packages">Packages</a> &nbsp;·&nbsp;
<a href="#the-portfolio-at-rvaclassicxyz">Portfolio</a> &nbsp;·&nbsp;
<a href="#status">Status</a> &nbsp;·&nbsp;
<a href="#run-it-locally">Run it locally</a> &nbsp;·&nbsp;
<a href="#credits-and-sources">Credits</a>

</div>

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/screens-dark.webp">
  <img src="docs/readme/screens-light.webp" alt="The page on a phone in four steps. Plan it: pick a package, where to film, which days, and merch to wear on camera. Pick a package: Spotlight at $300, Feature at $600, or one of each for $900, with merch on camera as an add-on. See the coverage: event recaps, interviews and client films, with view counts for the TikToks. Send the brief: email it, copy it, or paste it on X or Telegram; final files arrive within 72 hours." width="100%">
</picture>

<p align="center"><sub>Captured on 24 December 2026 at phone size, with the dates updated on 25 December.</sub></p>

**This is an independent creator page for Matt Sim (@RVAClassic).** It offers two content packages for Consensus Hong Kong 2027, CoinDesk's Asia flagship, at the Hong Kong Convention and Exhibition Centre. The event is 2 and 3 Feb 2027, focused on digital assets, tokenization, institutional finance and AI. The page is live at [consensus.rvaclassic.xyz](https://consensus.rvaclassic.xyz), and its earlier addresses, binanceweek.rvaclassic.xyz and breakpoint.rvaclassic.xyz, redirect to it. The top of the page, the footer and the share image all state that it is not affiliated with or endorsed by CoinDesk or Consensus.

There is no checkout. The bar under the title is a planner: a sponsor picks a package, where to film, which days and any merch, and the page writes a short brief they can email, copy, or paste on X or Telegram. Each package button also opens an email to matthew.d.sim@gmail.com with the package in the subject line, and sponsors can also message [@RVAClassic on X](https://x.com/RVAClassic) or [@operatoruplift on Telegram](https://t.me/operatoruplift). Matt is looking for one Feature ($600) and one Spotlight ($300), $900 in total support for Consensus Hong Kong. The offer is a draft: nothing has been sent or booked.

The same repository serves Matt's portfolio at [rvaclassic.xyz](https://rvaclassic.xyz). Both sites are hand-written static files in `dist/`, with no framework and no build step. The previous sponsor page remains in git history.

<br>

## How it works

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/flow-dark.png">
  <img src="docs/readme/flow-light.png" alt="dist/, hand-written files: HTML, CSS and a little JavaScript, local images, fonts and video, no package.json and no build step. A git push to main reaches Vercel, which serves it as is: pushes to main deploy production, no install or build command, routes by host before files. Host routing gives two sites from one deploy: the creator page on the consensus host and the portfolio on rvaclassic.xyz, with robots, sitemap and llms.txt per host." width="100%">
</picture>

<table>
  <tr valign="top">
    <td width="33%"><b>No build step</b><br><sub>Hand-written HTML, CSS and JavaScript in <code>dist/</code>. Vercel runs no install or build command and serves the folder exactly as committed.</sub></td>
    <td width="33%"><b>One deploy, host routing</b><br><sub><a href="vercel.json"><code>vercel.json</code></a> sends <code>rvaclassic.xyz</code> to the portfolio, and sends <code>/llms.txt</code> on <code>consensus.rvaclassic.xyz</code> and on <code>*.vercel.app</code> to the Consensus Hong Kong offer file, and redirects the two earlier sponsor addresses there.</sub></td>
    <td width="33%"><b>Email, X or Telegram</b><br><sub>Sponsors write to matthew.d.sim@gmail.com (Spotlight uses the subject “Consensus Hong Kong Spotlight ($300)”, Feature uses “Consensus Hong Kong Feature ($600)”, the merch add-on uses “Consensus Hong Kong merch add-on”), or message @RVAClassic on X or @operatoruplift on Telegram.</sub></td>
  </tr>
</table>

<p align="center"><sub>Static HTML · CSS · JavaScript · Archivo · Vercel host routing</sub></p>

<br>

## The packages

As listed on the sponsor page. Every X figure on the page was pulled 26 December 2026: 9,796 followers, and the pinned @toly post at 38,774 views and 217 likes.

<table>
  <tr>
    <th width="22%" align="left">Package</th>
    <th width="14%" align="left">Price</th>
    <th width="64%" align="left">What the sponsor gets</th>
  </tr>
  <tr valign="top">
    <td><b>Spotlight</b></td>
    <td>$300</td>
    <td>1 short video (about 15 to 60 seconds) filmed at your booth, stage, or side event, plus 1 X post from @RVAClassic. You may repost or embed the finished pieces, with credit.</td>
  </tr>
  <tr valign="top">
    <td><b>Feature</b></td>
    <td>$600</td>
    <td>2 short videos, 1 X thread (or a longer recap post), and a mention in an event recap. Same usage, plus the raw clip on request.</td>
  </tr>
  <tr valign="top">
    <td><b>Merch on camera</b><br><sub>add-on</sub></td>
    <td>Priced separately</td>
    <td>On top of either package, Matt wears the sponsor's shirt, hoodie or cap on the days agreed, in what he films and posts from Hong Kong and on any stage he is on.</td>
  </tr>
</table>

Filmed 2 and 3 Feb 2027 (Asia/Hong_Kong). Delivered within 72 hours of filming. Filming inside HKCEC needs written permission from the CoinDesk events team. What is not included: guaranteed view counts, stage time, token or trading calls, or any post that goes out before you have seen the draft if you want a review.

After the packages come eight films Matt has already shot, with view counts for the TikToks, and the reel. An Exposure section then opens on the harbour with the size of the 2026 event, by the organizers' own count, and shows where a sponsor's brand gets seen: Matt's 3rd place in Qualifier #2 of the Aster Open Qualifier, on the main stage at Binance Blockchain Week Bangkok, his main-stage talks at AI Tinkerers Da Nang (5 Dec 2026) and the SpaceX & GrokBot Hosted Meetup in Da Nang (12 Dec 2026), the merch add-on (with Matt's unboxing of OKX Vietnam's Christmas care package, Dec 2026, as a recent example), and the interviews, podcasts and articles he has been featured in, led by episode 1 of the YATF! (Your Average Tech Founder) podcast, each article labeled branded content as its publication discloses. It says plainly that past appearances are not part of a package and that stage time in Hong Kong is not promised.

<br>

## The portfolio at rvaclassic.xyz

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/portfolio-dark.webp">
  <img src="docs/readme/portfolio-light.webp" alt="Four views of the portfolio at rvaclassic.xyz. The opening: Cool products, great services, content that converts, beside a sculpted head wrapped in purple tape printed SHIPPED, with cards of Matt's work drifting past behind it. Builder: Operator Uplift first, the commitment app on Solana, then hackathon wins, client websites and more builds. Kept showing up: pixel koi that follow the cursor and eat what you drop, beside the residencies and hacker houses Matt joined. Work with Matt: projects from $2,500, sponsorship, or the $100 Starter Launch Drop with $50 a month hosting." width="100%">
</picture>

<p align="center"><sub>Captured on 25 December 2026 at 1440 by 900.</sub></p>

[`dist/portfolio/`](dist/portfolio) is Matt's portfolio, served at the apex domain. It has Builder, Founder, Events and Creator sections, with Operator Uplift, his Lead Engineer work at Candles and all 20 hackathon prize finishes under Builder, the partners and platforms he works with, a Featured in section with interviews and articles, and Matt's services: custom product, GTM and launch video projects from $2,500, the Starter Launch Drop (a $100 one-time website and launch package, plus $50 a month for hosting and maintenance), and separately quoted video, design, social and business development work. The public RVAClassic brand kit lives at [`/portfolio/brand/`](dist/portfolio/brand), with logos, favicons, fonts, tokens and the brand guide. [`brand.md`](brand.md) records the palette, type, voice and pricing rules.

Between the facts there are four things to scroll through or play with: a box of numbers that turns, posters that fly past toward the logo's star, a pond of pixel koi to feed, and a line that draws itself through the four steps of working together. Each has a still version for anyone who asks their device for less motion, and the page reads in full without JavaScript.

<br>

## Status

<table>
  <tr valign="top">
    <td width="16%" align="center"><img src="https://img.shields.io/badge/LIVE-34d399?style=for-the-badge" alt="Live"></td>
    <td>The sponsor page is live at <a href="https://consensus.rvaclassic.xyz">consensus.rvaclassic.xyz</a>. The earlier sponsor addresses, binanceweek.rvaclassic.xyz and breakpoint.rvaclassic.xyz, redirect to it. Consensus Hong Kong, 2 and 3 Feb 2027 at HKCEC. Filming 2 and 3 Feb 2027 (Asia/Hong_Kong), with delivery within 72 hours.</td>
    <td width="22%"><a href="https://consensus.rvaclassic.xyz">Sponsor page</a></td>
  </tr>
  <tr valign="top">
    <td align="center"><img src="https://img.shields.io/badge/DRAFT-C5CCD4?style=for-the-badge&labelColor=0B0E11" alt="Draft"></td>
    <td>$900 in total support for Consensus Hong Kong: one Feature ($600) and one Spotlight ($300).</td>
    <td><a href="mailto:matthew.d.sim@gmail.com">matthew.d.sim@gmail.com</a></td>
  </tr>
  <tr valign="top">
    <td align="center"><img src="https://img.shields.io/badge/LIVE-34d399?style=for-the-badge" alt="Live"></td>
    <td>Matt's portfolio at <a href="https://rvaclassic.xyz">rvaclassic.xyz</a>, with the brand kit at <code>/portfolio/brand/</code>. Served from this repository by host routing.</td>
    <td><a href="https://rvaclassic.xyz">Portfolio</a></td>
  </tr>
</table>

<br>

## Run it locally

<table>
  <tr valign="top">
    <td width="33%"><b>Prerequisites</b><br><sub>Python 3, or any static file server. Nothing to install or build.</sub></td>
    <td width="33%"><b>Read first</b><br><sub><a href="brand.md">brand.md</a> for the portfolio palette, type and voice, and the <a href="dist/assets/fonts/README.md">font notes</a> before touching typography.</sub></td>
    <td width="33%"><b>What is not here</b><br><sub>No backend, payments or analytics, and no tests. The brief is written in the visitor's own browser and goes nowhere until they send it, by email to matthew.d.sim@gmail.com, or on X or Telegram.</sub></td>
  </tr>
</table>

```bash
python3 -m http.server 8080 --directory dist   # serves the folder as is
```

Open http://localhost:8080 for the sponsor page and http://localhost:8080/portfolio/ for the portfolio. Host routing in `vercel.json` only runs on Vercel, so locally the portfolio stays at `/portfolio/`. Both pages load everything they show from this repository, so they also work offline.

<details>
<summary><b>Deploy and routing</b></summary>
<br>

The GitHub repository is connected to Vercel. Pushes to `main` deploy the production site. Vercel serves `dist/` directly with the Other framework preset and no build or install command. DNS is managed outside this repository: each sponsor address is a CNAME record at the domain's DNS host, pointing at Vercel.

`vercel.json` routes the apex domain to the portfolio before filesystem handling. `consensus.rvaclassic.xyz` and preview hosts serve the sponsor page from `dist/index.html`. `binanceweek.rvaclassic.xyz` and `breakpoint.rvaclassic.xyz`, the page's earlier addresses, send every path to the same path on `consensus.rvaclassic.xyz` with a 308 redirect. Shared assets stay under `dist/assets/`.

| Request | `rvaclassic.xyz` | `consensus.rvaclassic.xyz` | `*.vercel.app` |
|---|---|---|---|
| `/` | Portfolio (`portfolio/index.html`) | Sponsor page | Sponsor page |
| `/portfolio/` | Portfolio | 308 redirect to `https://rvaclassic.xyz/` | Portfolio |
| `/robots.txt` | `robots-apex.txt` | `robots.txt` | `robots.txt` |
| `/sitemap.xml` | `sitemap-apex.xml` | `sitemap.xml` | `sitemap.xml` |
| `/llms.txt` | `llms-apex.txt` | `llms-consensus.txt` | `llms-consensus.txt` |

Public source: https://github.com/operatoruplift/send-matt-to-breakpoint

</details>

<details>
<summary><b>Site files</b></summary>
<br>

| Path | Contents |
|---|---|
| `dist/index.html` | Sponsor page for Consensus Hong Kong 2027, Spotlight and Feature, and social metadata |
| `dist/styles.css` | The sponsor page's look: the dusk palette taken from its photos, the event's pink for booking, titles that stand behind the city, the misty slide change, the package and film pages, the brief, and the rules for phones, reduced motion and no script |
| `dist/hk.js` | What the sponsor page does: the three-slide opening, the planner and the brief it writes, package and film pages that open from their cards (each has its own address, and Back closes it), silent film previews, scroll reveals and count-ups. Without it the packages are plain sections, and each film links to where it was posted |
| `dist/assets/consensus-hk-og.jpg` | The 1200 by 630 share image, drawn with the page's own styles. The page requests it as `?v=5`; raise that number when the image changes so X and Telegram fetch the new one |
| `dist/assets/hk/` | The Hong Kong photographs, their cut-out masks and the clouds. Sources, licences and what was changed are in [its README](dist/assets/hk/README.md) |
| `dist/assets/binanceweek-og.png` | The previous Bangkok share image, kept in the folder and no longer requested by the page |
| `dist/reel-player.js` | The brand-themed player for the reel: poster with a play button, chaptered timeline with hover preview, keyboard control, sound and full screen, auto-hiding controls, an end screen with the booking buttons. Without it the video keeps its native controls |
| `dist/assets/reel/` | The 82-second Consensus Hong Kong reel at 1080p (for sharp screens) and 720p (phones and Save-Data), and its poster, the reel's title laid out around the play button (`reel/build/poster.sh`). Nothing downloads until play. Rendered from a HyperFrames film (three.js world layer, GSAP scenes) cut to the hits of YG's "Pop It", whose source is in [`reel/`](reel/README.md) |
| `reel/` | The reel's source, with a guide to changing a number in it, rendering it and publishing it. Not served by the site |
| `dist/assets/tiktok/` | Six-second silent square previews and posters of three recent TikToks, for their cards under Coverage. They load only when a card is hovered or its page is opened |
| `dist/assets/films/` | Silent previews and posters for two more films: six seconds from the opening of the two-minute Binance Blockchain Week Bangkok recap Matt posted on X on 8 Dec 2026, and seven seconds of his OKX Vietnam unboxing (16 Dec 2026), under On camera. Also the covers of two of his TikToks, the Consensus Hong Kong recap and Interview Highlights |
| `dist/site.js` | Unused video-dialog helper kept from the previous page |
| `dist/journey.js`, `dist/journey.css` | Previous page animation, not loaded by the current sponsor page |
| `dist/assets/` | Locally served images, fonts, illustrations and the sponsorship video |
| `dist/portfolio/index.html` | The portfolio: the opening, Builder, Founder, the koi pond, Events, Creator, partnerships, Featured in, services and contact, with JSON-LD |
| `dist/portfolio/editorial.css` | All of the portfolio's styles. The plain layout comes first and needs no script; the moving scenes are switched on by a `motion` class, which a visitor who asks for reduced motion never gets |
| `dist/portfolio/editorial.js` | What moves: the opening and its drifting cards, the turning box, the poster flight, the line through the four steps, silent film previews, the referral code buttons and the pause buttons |
| `dist/portfolio/koi.js` | The koi pond, drawn on a canvas as small tiles. It loads only when the pond is close to the screen and rests whenever it is out of view |
| `dist/portfolio/fonts/` | DM Serif Display and Inter, with their OFL licences |
| `dist/portfolio/assets/editorial/` | The head, ribbon, star, cards and posters made for the redesign. [Its README](dist/portfolio/assets/editorial/README.md) says where the head comes from and how each was made |
| `dist/portfolio/assets/sheets/` | Small pictures that appear together, packed into one file each |
| `art/`, `tools/sheets.py` | Those pictures on their own, and the script that packs them |
| `dist/portfolio/assets/` | Build previews, film previews and history media |
| `dist/portfolio/brand/` | The public brand kit: asset browser, guide, logos, favicons, fonts, tokens and ZIP |
| `dist/robots*.txt`, `dist/sitemap*.xml`, `dist/llms-apex.txt`, `dist/llms-consensus.txt` | Per-host crawler files, chosen by `vercel.json` |
| `vercel.json` | Static deployment configuration and host routing |
| `brand.md` | RVAClassic visual identity, voice and pricing notes |

</details>

<br>

## When a room full of people opens it

Vercel protects every site from floods of traffic. When one network address asks for many files in a short time, it can answer some requests with a 403 and a security check for about 30 seconds. The limit is not published and it moves: in tests on 26 December 2026 it struck on a third visit in a row, and at another moment let eight through. A page can pass that check; a picture cannot, so it used to stay missing until the visitor reloaded. People at an event often share one address, so both pages ask for little and recover by themselves. Measured on 26 December 2026, a phone opening the portfolio asks for 10 files instead of 45, and 59 instead of 101 by the end of the page.

- **Sheets.** `python3 tools/sheets.py` packs the pictures in `art/` into `dist/portfolio/assets/sheets/`. The page shows one cell of a sheet at a time (`.cel` in `editorial.css`). Run it again after changing a picture. A new card can also be an ordinary `<img>`.
- **Logos.** The vector ones are drawn inside the page, once, at its end. The bitmap ones share `logos.webp`.
- **No `poster` on a video further down the page.** Browsers fetch it at once, wherever the video is. The `<img>` under each preview does that job and waits for its turn.
- **Recovery.** The first script in each page's `<head>` asks again for a refused picture, font, style sheet, script or video cover: once after a few seconds, then after the 30. If the page's own script is refused, everything that would have faded in is simply shown.
- **Caching** (`vercel.json`). Browsers keep pictures and video for a day, fonts for good, and CSS and JavaScript for an hour when the link carries `?v=`. Raise `?v=` when a style sheet or script changes. A picture that has to change at once needs a new name or a `?v=` of its own.

## Credits and sources

The sponsor page takes its colours from its photographs of Hong Kong at dusk (peach #F7D9C6, mauve, ink #1D1A1C), with the event's own pink #D70052 for booking. The photographs are free-licence pictures from Unsplash and Pexels; [`dist/assets/hk/README.md`](dist/assets/hk/README.md) names each photographer, links each source and says what was changed. The event sets type in Roc Grotesk and Neue Haas Grotesk, served from its own Adobe Fonts kits; those kits are licensed to CoinDesk, so this page does not load them or copy their files. Its stylesheet names both families first, so adding an Adobe Fonts web project that includes them (one `<link>` in `dist/index.html`) switches the headings and text to the real faces. Until then everything is set in Archivo, self-hosted from [`dist/assets/fonts/`](dist/assets/fonts) under the SIL Open Font License; the giant titles always are, because their size is fitted to it. IBM Plex Mono remains in that folder, unused.

The sponsor page uses Matt's existing portrait and the RVAClassic mark. Its own design does not include the event company's marks, wordmarks, or trademarked art, and Matt is not in any of the photographs of the city. The reel in `dist/assets/reel/` was made for this page on 6 December 2026 and recut on 23 December 2026, when it grew from 55 to 82 seconds; on 25 December 2026 one of its scenes was corrected. It keeps the look the page had until the redesign of 24 December 2026 (black ground, cyan halftone globe, Archivo, pixel blocks), draws no event company marks, sets "Consensus Hong Kong" in type as the page does, and ends on the page's disclaimer. It is cut to YG's "Pop It" (the page credits the song under the player). The footage is Matt's own (his event recaps, interviews and OKX Vietnam unboxing, and videos he made for Photon, Solana Spaces, swap.io and Helm Trading), except one clip of Matt at the Aster tournament from @Aster_DEX, credited on screen and under the player. It shows the five brands Matt works with as a KOL and content creator, each with its own mark as an app-style tile: Binance and OKX from Simple Icons (CC0), Solflare's app icon from solflare.com, KAST's mark from kast.xyz, and Toshi.bet's X profile picture. Its attendance figures for the 2026 event (11,000 registered attendees, over 122 countries and regions, 62% senior leadership) are [the organizers' own](https://investingnews.com/consensus-hong-kong-2026-concludes-with-11000-attendees-driving-the-global-dialogue-on-finance-and-digital-assets/). Its audience figures are the ones the page shows, dated 21 December 2026. Its prices match the page: Spotlight $300, Feature $600. The X and Telegram glyphs come from [Simple Icons](https://simpleicons.org/) (CC0), as do the Binance diamond and OKX block mark on the portfolio. The Exposure section reuses the portfolio's photo from the Aster trading competition, the AI Tinkerers Da Nang and Grok meetup posters and six interview and podcast thumbnails, and links the same interviews, podcasts and articles as the portfolio's Featured in section. The Coverage section reuses the portfolio's Photon and Founders mixer films, shows the two TikTok pieces listed there with their own covers, including the prior Consensus Hong Kong recap (29.3K views), and adds three recent TikTok edits and the Binance Blockchain Week Bangkok recap. X figures were pulled 21 December 2026 through the FxTwitter API (the follower count, and each post's views, likes, reposts, replies, quotes and bookmarks). TikTok figures were read from TikTok the same day, unchanged since 6 December: 29,300 views on the Consensus Hong Kong recap, 34,900 on Interview Highlights, and, on both sites, 66,400 on Nightshot and 62,500 on Night out (both posted 5 December 2026) and 46,600 on Only possible on Solana (24 November 2026). The two newest have no captions, so their titles describe what each shows. Older artwork and video files remain in `dist/assets/` and are not used by the current page.

<details>
<summary><b>Portfolio content and attribution notes</b></summary>
<br>

The portfolio was redesigned on 25 December 2026 after a reference Matt chose. Its sections carry the same facts, prices and links as before, plus what only the sponsor page had shown: the Binance Blockchain Week recap and the OKX Vietnam unboxing. The earlier page, with the sky and projector hero, is in git history. The Starter Launch Drop is $100 one-time for the website and launch package, plus $50 a month for hosting and maintenance; initial domain registration and setup are included for now, and scope, delivery date and future domain renewals are agreed before kickoff. Video editing, graphic design, social media management and business development are separate custom projects with brief links and scoped quotes. Operator Uplift is described with 7,150+ accounts on both sites, the figure Matt confirmed on 22 November 2026; AI review is described as one verification signal. Historical Velocity Esports partnerships are labeled separately from Operator Uplift's use of Solana. Binance KOL and OKX KOL were announced 1 December 2026. Solflare Guardian was announced 22 November 2026. Nansen is listed as Community Ambassador since June 2026. The current roles and the dated entries in the teams list follow Matt's X profile as of 6 December 2026, where Solflare and Nansen are also listed as KOL roles; Founders Inc is labeled as workspace membership. X and TikTok follower counts, the pinned post's views and the clips' views on the portfolio were read on 26 December 2026. The 900+ events attended in one year and the 13 years in esports are the figures the sponsor page carries. The four newest catalog entries (Uplift Pulse, Proof Market, Uplift Commitments and Commitment Escrow) are December 2026 hackathon builds from Operator Uplift's public repositories, labeled as entries, not wins. Cookies Global is listed as represented at two Breakpoints. The swap.io client video and the Solana Spaces Breakpoint merch video link the posts on X. The Featured in section links to original features from CEO Weekly, Voyage New York and New York Weekly supplied by Matt, each labeled branded content to match its publication's disclosure. Additional testimonials require original sources before inclusion. The hero line and the descriptions lead with the five brands the Consensus Hong Kong reel shows (Binance, OKX, Toshi.bet, Solflare and KAST); Nansen stays in the current roles and in both logo rows. Work with Matt has a brand sponsorship block whose exposure list uses only facts published elsewhere on the portfolio; it links to the sponsor page for packages instead of quoting prices, so the two sites cannot disagree on them. Partnerships ends with "Sign up with my links": Matt's referral links for Binance, OKX (Wallet and DEX), Toshi.bet, KAST and Nansen, supplied by Matt on 7 December 2026, with copyable codes where the platform uses one, `rel="sponsored"` on each link, a disclosure that he may earn a reward or commission, and an 18+ and legality note for Toshi.bet. The block is the `#links` section of the portfolio page, and its copy buttons are in `editorial.js`. Referral links stay off the sponsor page, whose sponsors may compete with these platforms. The newest card in Events is the main stage speaker card for the SpaceX & GrokBot Hosted Meetup in Da Nang on 12 December 2026, the poster Matt posted on X on 10 December; it stands beside the Aster qualifier photo and the AI Tinkerers card, and the same talk is listed under Speaking & pitches and in the sponsorship block's main stages. Featured in leads with episode 1 of the YATF! (Your Average Tech Founder) podcast on YouTube, shown with the episode's own thumbnail; the sponsor page leads its press with the same episode. Events has a Trading competitions line: 1st in the Minara trading competition (19 December 2026, $1,000 to $49,758.88 in virtual dollars, as Matt posted on X) and 3rd in Qualifier #2 of the Aster Open Qualifier, on the main stage at Binance Blockchain Week. It is kept apart from the hackathon count.

Updated on 26 December 2026:

- **Operator Uplift** has its new look. The phone is a capture of the live app (a guest's Today screen) and the silent clip is one real visit from picking a challenge to the first day done. Both sit over the lake picture from Operator Uplift's own site, which Matt confirmed the right to publish. The copy follows the new homepage: free challenges first, and public staking is not open yet.
- **Last Alive**, Matt's 25-minute anime film (posted on X on 23 December 2026), opens the films in Creator, with its own title card and a silent preview cut from the film. It also has a card in the opening and a poster in the gallery.
- **Afterglow Da Nang** (10 January 2027, with Flap Vietnam) is the first card in Events, because Matt is a co-host on Luma. `data-until` and `data-then` in the markup change its wording once the night has passed.
- **Candles** carries its top 15 place in the US App Store's Finance chart, a figure supplied by Matt.
- Also added: the Binance unboxing, the full YATF! episode on X and the Make APAC Great Again member spotlight.
- **On X** is ranked by views: ten picture cards, a list of 29 more posts, and 1.2M+ views in the headline numbers (200 of his own posts, counted 26 December 2026). The pictures, in `art/clips/` and `dist/portfolio/assets/posts/`, are the posts' own photos and frames of their videos; the boarding pass is drawn from the flight in its post.

The Featured in section links interviews from Web3 TV, Ivy Tier, Web3 Educator, Matt's Operator Uplift interview archive, Benyam Ephrem, Outpost Lookout and Secret Experts Podcast Episode 18. The original Web3 TV upload replaces the duplicate Operator Uplift repost. The unlisted archive link was supplied for inclusion by Matt; the Spotify episode covers an earlier AI-agent chapter of Operator Uplift. Thumbnails for the YouTube interviews come from the linked uploads. LinkedIn reach is the rounded public-profile count displayed on October 22, 2026. The Actioners and The Residency story links Matt's own posts documenting the rejection and later selection. The EMpower Founders Residency line links the residency's Da Nang 2026 cohort page, which lists Matt Sim of Uplift among the founders. Founders Inc workspace use was confirmed by Matt; workspace use is not described as program acceptance.

Event case-study counts and roles, clothing-brand names and McShin Foundation roles were confirmed firsthand by Matt. RSVP counts, accepted guests and attendance remain distinct. The uncertain founder-event prize was omitted. The Photon case links the complete client-published recap, while a separate client post supplies Matt's camera credit. Event photos and the Render Hackathon photo come from Matt's public posts and are compressed to WebP. Interviews link to their original hosts; client and event films play a muted preview under the pointer or from their play button, and link to the client's post or the full recap. The hackathon list is ordered by total event prize pool and labels pools as event totals, not Matt's payouts. Non-cash prizes are named instead: the honorable mention in the CertiK × Colosseum Security Side Track won CertiK AI Auditor credits, and the Agentic Loops prize was a full hacker-house sponsorship. Exact MCP course titles are not invented; the page links LinkedIn's certifications section.

Attribution corrections: Epic Games is an RVAClassic creator partnership, while MLG and Quest Nutrition remain in the Velocity Esports context. Other creator partnerships are separate from the expandable list of past teams and collaborations, which does not label every relationship as employment or a formal partnership. Lovable, icm.run and Operator Uplift are the corrected event labels; the NOIR event shows Matt's 75+ RSVPs and about 20 attendees. Speaking and pitches are not presented as brand partnerships. Esports links distinguish personal playing results from the Fatal Ambition roster's team result; sponsored placements from the old resumes are not treated as Matt's individual results.

Helm Trading's launch video and product demo link to the official client posts, with authorship confirmed by Matt. The Eva Tarot case study shows Matt's confirmed website, launch-video and social-strategy deliverables. The other builds, six featured and twelve in the expandable catalog, use their observed landing-page descriptions; COLD and Dragon Connector use stills from their own repositories rather than preview clips, Dragon Connector's participant app links to its open-source repository because the hackathon it was built for, planned for 12 and 13 December 2026, was canceled, and LOFI 247 links to its GitHub repository because it has no public web player; previews and demos are not presented as universally production-ready products. The Superteam Malaysia hostname typo was corrected to `superteammalaysia.vercel.app`. Road to Breakpoint DLMM timed out initially, then returned HTTP 200 on both HEAD and GET retries; transactional functionality is untested. Full resume PDFs and their personal contact details are not published.

The head in the portfolio's opening is the figure from the "Lumen & Co." website template that the redesign follows, recolored to the brand's purple and relettered from SPONSORED to SHIPPED; [its README](dist/portfolio/assets/editorial/README.md) says what was changed. DM Serif Display and Inter are served from `dist/portfolio/fonts/` under the SIL Open Font License. The portfolio logo files come from Epic Games' Unreal Engine CDN, MLG's official Amazon S3 assets, Quest Nutrition's website and [Solana's branding page](https://solana.com/branding). The OKX logo is the mark from okx.com's own header (the same artwork Simple Icons publishes), and the Nansen logo is the mark and wordmark from nansen.ai's header, rendered at high resolution on a transparent background. The KAST and RedotPay logos are the SVG files their own sites serve in their headers. The Solflare logo is the ivory wordmark from solflare.com's footer, and the Toshi.bet mark is its X profile picture (the mark the reel uses), with rounded corners added. The two recommendations, from Royston G. King and Snow Wong, link to [Matt's LinkedIn profile](https://www.linkedin.com/in/rvaclassic/), where they are published.

</details>

<br>

<p align="center"><sub>The site's code is MIT licensed (see <a href="LICENSE">LICENSE</a>); the photographs and written content are not covered. Third-party names, logos and imagery belong to their owners; the brand kit's terms are in <a href="dist/portfolio/brand/LICENSE-AND-SOURCES.md">LICENSE-AND-SOURCES.md</a>.</sub></p>

<p align="center"><sub>Built by <a href="https://rvaclassic.xyz">Matt Sim</a>, founder of <a href="https://operatoruplift.com">Operator Uplift</a>. More builds at <a href="https://github.com/operatoruplift">github.com/operatoruplift</a>. Want one built for your product? <a href="https://cal.com/rvaclassic/15min">Book a 15-minute call</a>.</sub></p>
