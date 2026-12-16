# CLAUDE.md

Static wedding invitation site for Lobna & Yassine: vanilla HTML/CSS/JS, with no framework, dependencies, build or tests. RSVPs go to a Google Apps Script that writes to a Google Sheet. `README.md` (in French) is the owners' guide to filling in content, setting up the script and hosting.

## Two pages, two audiences

**The private page is disabled.** It lives in `archives/civil-2026-lhay/`, outside the published `docs/`, so it isn't served. Its code and config are kept. Its `../` paths only resolve from its original location: to preview or re-enable it, `git mv archives/civil-2026-lhay docs/mariage-lobna-yassine/civil-2026-lhay`. Don't move it back unless asked. `main.js` and `style.css` must keep supporting it.

| | Public page | Private page |
|---|---|---|
| Event | Celebration in Tunisia, 26 March 2027 | Civil ceremony in L'Haÿ-les-Roses, 24 October 2026 |
| Folder | `docs/mariage-lobna-yassine/` | `archives/civil-2026-lhay/` (disabled) |
| Content | `js/config.js` | `civil-2026-lhay/config.js` |
| RSVP form | Guests travelling from Europe (housing, transport) | Simple attendance |

**The private page must stay undiscoverable from the public one.** Its link is sent by hand to a small circle, and other guests are not meant to learn it exists. Never link to it or mention it in public page content, `robots.txt` or a sitemap. Comments count too: everything under `docs/` is served as is. Keep `noindex` on every page.

## Layout

- `docs/`: the published root (GitHub Pages, branch `main`, folder `/docs`, domain `www.sayloby.com`). Pushing to `main` publishes. Don't rename it, and keep internal notes out of it.
- `docs/index.html`: redirects the domain root to the public page.
- `docs/mariage-lobna-yassine/js/main.js` and `css/style.css`: **shared by both pages**; the private page loads them through `../`. Check both pages after any change.
- `css/tunis.css`: the public page's look (opening door, tile colours), loaded after `style.css` by that page only. Restyle the public page here, not in `style.css`.
- `js/tunis.js`: the public page's motion and extras (walking through the door on scroll, jasmine canvas, knockable door, −/+ stepper, shortcut bar, footer tiles). Loaded after `main.js` by that page only; the page must stay complete without it and with reduced motion. `main.js` announces a sent RSVP with an `rsvp:envoye` event on `document`.
- `mariage.ics`: calendar file behind "Ajouter à mon agenda", with its own copy of the date, time (UTC) and place.
- `images/porte-vantail.svg` (one door leaf, mirrored in CSS for the other), `porte-cadre.svg`, `carreau.svg` and `carreau-envers.svg` (two faces of the footer tiles) and `prenoms-arabes.svg`: the public page's drawings. The Arabic names are outlines on purpose: one WebKit build misplaced the letters' dots when they were live text.
- `civil-2026-lhay/effets-festifs.{js,css}`: canvas sparkles and fireworks in the hero, private page only.
- `apps-script/Code.gs`: RSVP backend. This is only a source copy; the live one is pasted into the Apps Script editor.

## Preview

```bash
cd docs && python -m http.server 8000
```

- http://localhost:8000/mariage-lobna-yassine/
- http://localhost:8000/mariage-lobna-yassine/civil-2026-lhay/ (only once moved back)

Both configs contain the **live** RSVP endpoint, so submitting a form locally adds a real row and may email the couple. To test form behaviour, temporarily set `rsvp.endpoint` to `""` (falls back to a `mailto:` link) and restore it afterwards.

Check at phone width first: most guests open the site on a phone.

## How the front end works

Each page sets `window.MARIAGE_CONFIG`, then `main.js` fills elements by `id`, one IIFE per section.

- **Content changes belong in the config files.** Titles of a few sections are hard-coded in the HTML ("Le déroulement de la soirée" / "de la journée", "Bon à savoir").
- **An empty value hides its element.** Optional blocks start `hidden` in the HTML and are revealed by `main.js`. New optional content must follow this: no `undefined`, `NaN` or broken images.
- `style.css` has `[hidden] { display: none !important; }` so that class-level `display` can't override `hidden`. Keep it.
- `config.palette` overrides the CSS variables in `:root`. The two pages use different keys: `tunis.css` defines `chaux`, `bleu`, `nuit`, `azur` and `safran`, then maps the names `style.css` expects onto them. The SVG drawings have their own hard-coded colours. `effets-festifs.js` has its own hard-coded colours.
- `cheminImages: "../images/"` is what lets the private page use the shared photos.
- `lieu.mapsQuery` should be a precise address. A generic name such as "Hôtel de Ville" makes the keyless map embed show the whole world.
- Photos: under 300 KB each, in `images/`.

### The two `index.html`

They share the `id`s that `main.js` fills, but no longer the same markup. Apply changes to shared elements to both by hand. **Don't run the README's `sed` regeneration command**: it would overwrite the private page. The public page loads `tunis.css`, puts the door inside the `<h1>` and has its own section wrappers (`histoire`, `soiree`, `reponse`). The private page:

- has its own title, description and `og:` tags;
- has two `<canvas class="hero__festif">` and loads `effets-festifs.css` and `.js`;
- uses the heading "Le déroulement de la journée";
- has no `#champs-voyage` block.

## RSVP flow

`main.js` posts `FormData` to `rsvp.endpoint` → `doPost` in `Code.gs` → a row in the Sheet, plus an email if `EMAIL_NOTIFICATION` is set (blank in the repo).

- Both pages use the same endpoint. `formulaire=voyage` goes to the "Tunisie — Europe" tab; everything else goes to "RSVP".
- The travel questions need both `rsvp.voyage` in the config **and** `#champs-voyage` in the HTML. Code touching those fields must be guarded by `champsVoyage`, since they don't exist on the private page.
- **The success message is optimistic.** The request is `no-cors`, so the browser can't read the response and only detects network failures. The Sheet row is the only proof. Keep `FormData`: JSON would trigger a preflight request that Apps Script can't answer.
- The `site` field is a honeypot: when it is filled, the page shows success and sends nothing.
- The form is `novalidate`; validation lives in the `submit` handler. The server recomputes totals and clamps companions to 0–50.

**Adding or moving a form field** touches all of these:

1. The HTML input, on each page that needs it.
2. `donnees` and `lienMailto` in `main.js`.
3. `COLONNES` or `COLONNES_VOYAGE`, and the matching `ligne` array, in `Code.gs`.
4. Hard-coded column positions in `Code.gs`: `notifier`, `notifierVoyage`, `totauxVoyage`, the `setColumnWidth` calls, and `COL_PRESENCE` / `COL_TOTAL`. The comment saying only those two constants need updating is wrong.
5. The header row of the existing Sheet, by hand: headers are only written to an empty tab. Append new columns at the end so existing rows stay aligned.

**Editing `Code.gs` deploys nothing.** Remind the user to paste it into the Apps Script editor (keeping their `EMAIL_NOTIFICATION`), then use Déployer ▸ Gérer les déploiements ▸ Modifier ▸ Version : Nouvelle. This keeps the same `/exec` URL. `testerEnregistrement` and `testerEnregistrementVoyage` run there and add a test row to delete.

## Conventions

- Everything is in French: UI text, comments, identifiers (`rempli`, `afficher`, `masquer`) and commit messages (present tense, e.g. "Ajoute…", "Corrige…"). Guests are addressed as "vous", with inclusive forms such as "présent·e".
- ES5 style in the browser and in `Code.gs`: `var`, `function`, no modules. CSS is mobile-first with BEM-like names (`hero__voile`, `bouton--clair`).
- Insert config text with `textContent`, never `innerHTML`.
- Use relative paths only, so the folder can move to another host.
- Preserve accessibility: labels, visible focus, `aria-*`, and `prefers-reduced-motion` for any animation.
- Comments explain why, often recording a real-world constraint (town hall rules, schedule gaps). Keep them accurate when changing the value beside them.
- Dates, times and places are repeated across config text (`dateISO`, `programme`, `lieu`, `infos`, `rsvp`), and some appear in the README, HTML and `Code.gs`. Search for every occurrence when one changes.
