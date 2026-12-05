# DJ Mireiel · Web Press Kit

Live site: https://mireiel.netlify.app (Spanish by default, English at `/#en`)

Every push to `main` is published automatically by Netlify.
**Each publish uses 15 of the monthly Netlify credits (300/month on the free plan)**,
so group several changes into one push.

Test first on the `preview` branch (free): https://preview--mireiel.netlify.app
When it looks good, merge `preview` into `main` to publish.

## Where things are

| What you want to change | File |
|---|---|
| Texts, venues, genres, contact | `index.html` |
| Colours, fonts, sizes, spacing | `css/style.css` |
| WhatsApp message, venue ticker list, animations | `js/main.js` |
| Photos | `img/` (`hero.jpg`, `boat-party.jpg`, `cabina.jpg`) |
| Logo used on the site | `img/logo.png` |
| Logo files to download (SVG/PNG) | `logo/` |
| Fonts | `fonts/` |

## Common edits

- **Add a venue:** in `index.html`, find the section `id="trayectoria"` and add
  `<li>Name <i>· City</i></li>` inside the right card. Also add the name to the
  `VENUES` list at the top of `js/main.js` (the scrolling ticker), and update the
  numbers (`data-to="17"` venues, `data-to="7"` regions) and the "17+ salas" sticker.
- **Texts in two languages:** most texts have `data-es="..."` and `data-en="..."`.
  Change **both** attributes (the visible text is replaced by them on load).
- **Replace a photo:** overwrite the file in `img/` with the same name
  (JPG, ~1200–1600 px wide, under 300 KB if possible).
- **Colours:** the variables at the top of `css/style.css` (`--pink`, `--ivory`, …).

No build step: the folder is published as is (see `netlify.toml`).
