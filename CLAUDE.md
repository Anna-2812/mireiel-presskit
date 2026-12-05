# Instructions for Claude

This repo is the DJ Mireiel web press kit. Netlify publishes it automatically:

| Branch | What Netlify does | Cost |
|---|---|---|
| `preview` | Test link: https://preview--mireiel.netlify.app | Free |
| `main` | Real site: https://mireiel.netlify.app | 15 credits per push (300/month on the free plan) |

The person asking for changes may not be technical and usually writes in Spanish. Reply in their language, in plain words.

## Workflow (always follow this)

1. **Make every change on `preview`**, never directly on `main`. Commit and push to `preview`, then give the user the test link (https://preview--mireiel.netlify.app) and tell them it takes about a minute to update.
2. Let them review. Several rounds of changes on `preview` are fine (free).
3. **Publish only when the user explicitly says so** ("publica", "publícalo", "sube a la web real", "publish"). Then fast-forward `main` to `preview` (`git checkout main && git merge --ff-only preview && git push origin main`) and confirm the real site will update in about a minute. One publish per round, not one per small edit.
4. If unsure whether they want to publish, ask. Never push to `main` on your own initiative.
5. Changes that don't affect the site (README, CLAUDE.md) can go to `main` without publishing by putting `[skip netlify]` in the commit message; push the same commit to `preview` too so both branches stay in sync.
6. "Deshaz el último cambio" / "undo": revert the last commit on `preview` (`git revert`), push, and give the test link again. If it was already published, ask before also publishing the revert.

## The site

- Plain static site: `index.html`, `css/style.css`, `js/main.js`, `img/`, `fonts/`. No build step, no frameworks. Keep it that way.
- Bilingual: elements with `data-es` / `data-en` get their text replaced from those attributes on load; always update both. Spanish is the default; `/#en` opens English.
- Venue changes touch three places: the card in `index.html` (`#trayectoria`), the `VENUES` ticker list in `js/main.js`, and the counters (`data-to` in the stats for venues and regions, and the "17+ salas" sticker in the hero).
- Photos: replace files in `img/` (JPG, ~1200–1600 px wide, ideally under 300 KB). Keep the same file names or update the references in `index.html`.
- Design: black background, ivory text, silver double-line borders (`--dbl`), pink `#ff3ea5` only as a small accent; headings in Big Shoulders Display, body in Jost. Hearts echo the logo. Don't add new colours or fonts unless asked.
- Contact: phone/WhatsApp +34 661 877 230; Instagram @Mireiel_. Don't change contact details unless asked.
- Downloadable logo files live in `logo/`; the site uses `img/logo.png`.
