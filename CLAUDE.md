# Instructions for Claude

This repo is the DJ Mireiel web press kit, published by Netlify from `main`.

- Plain static site: `index.html`, `css/style.css`, `js/main.js`, `img/`, `fonts/`. No build step, no frameworks. Keep it that way.
- Every push to `main` costs 15 Netlify credits (free plan: 300/month). To push without publishing, put `[skip netlify]` in the commit message.
- Workflow: make changes on the `preview` branch first (free test link: https://preview--mireiel.netlify.app). Only when the user says "publish", merge `preview` into `main` (one deploy per round). Never push straight to `main` unless asked.
- Bilingual: elements with `data-es` / `data-en` get their text replaced from those attributes; always update both. Spanish is the default.
- Venue changes touch three places: the card in `index.html` (`#trayectoria`), the `VENUES` ticker list in `js/main.js`, and the counters (`data-to` in the stats, the "17+ salas" sticker).
- Design: black, ivory text, silver double-line borders (`--dbl`), pink `#ff3ea5` only as a small accent; headings in Big Shoulders Display, body in Jost. Hearts echo the logo.
- Phone/WhatsApp: +34 661 877 230; Instagram @Mireiel_. Don't change contact details unless asked.
- Commit author email: 95368181+Anna-2812@users.noreply.github.com
