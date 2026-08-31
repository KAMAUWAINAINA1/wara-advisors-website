# WARA — West Africa Resource Advisors

Static bilingual (FR / EN) website. No build step, no dependencies. Just open or host the files.

## Files
- `index.html` — the whole site (one page, anchored sections)
- `assets/css/styles.css` — styling
- `assets/js/script.js` — language toggle, menu, form
- `assets/img/` — logo, lion mark, team photos, favicon

## Run / host
- Preview: open `index.html` in a browser.
- Host: upload the whole folder to any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages, or plain cPanel/LWS). No server code needed.

## Language
- Default is French; the FR/EN toggle in the header switches everything instantly and remembers the choice.
- All copy lives in one place: the `I18N` object at the top of `assets/js/script.js` (each key has `fr` and `en`). Edit text there, not in the HTML.

## Contact form
Static sites can't email on their own. Two options, set in `assets/js/script.js`:
1. **Mailto (default)** — submitting opens the visitor's mail app pre-filled to `assistance@wara-advisors.com`. Works with zero setup.
2. **Formspree (recommended)** — create a free form at https://formspree.io and paste the endpoint into `FORM_ENDPOINT`. Submissions then arrive in the inbox with no mail app needed.

## Swapping the logo
The header logo is `assets/img/wara-logo.png` (transparent, works on the light header). If you get a clean vector/PNG from the client, drop it in with the same name.

## Notes
- Team photos were lifted from the current site screenshots. If higher-res originals exist, replace `assets/img/team-*.jpg` (square, face centred).
- The gold lion in the hero is `assets/img/lion-mark.png`.
- Phone/email/links are set in `index.html` (contact section + footer).
