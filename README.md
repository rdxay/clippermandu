# Clippermandu

Website for a Nepali clipping marketplace. Plain HTML, CSS and JavaScript, built by Node with no packages to install.

- `node build.mjs` builds the site into `dist/`
- `node build.mjs --serve` also previews it at http://localhost:4173

## Settings (`config.json`)

| Setting | What it does |
| --- | --- |
| `email`, `whatsapp` | Shown on the contact page. WhatsApp needs the country code, such as +977 |
| `formEndpoint` | The web app link from `google/form-to-sheet.gs` (ends in `/exec`). While empty, forms tell visitors nothing was sent |
| `clipperCount`, `creatorCount` | Real counts for the home page boxes. Leave empty until you have them |
| `siteUrl` | Your domain, such as https://example.com. Also creates the sitemap |
| `legalReviewed` | Set to `true` after a lawyer approves the legal pages, to remove the draft notice |

## Files

- `pages.mjs`: page text and layout
- `sections.mjs`: dashboard previews, infographics, creator benefits
- `protect.mjs`: how clips and views are checked
- `legal.mjs`: draft privacy policy, creator terms and clipper rules
- `google/form-to-sheet.gs`: Apps Script that saves sign-ups in the Google Sheet
- `assets/`: styles, script and icon

Photos load from Unsplash. Example creators and dashboard numbers are invented and labelled as examples.
