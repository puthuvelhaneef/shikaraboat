# Shikara Boat Tour Alleppey — Fantastic Boat Cruise

Static multilingual website (EN / ML / HI / AR RTL) hosted on Cloudflare Pages.

## Cloudflare Pages Settings
- **Framework preset**: None
- **Build command**: *(leave empty)*
- **Build output directory**: `/` (root)

## Staging vs Production
Currently configured for safe staging (`noindex, nofollow`, `robots.txt: Disallow: /`, `_headers: X-Robots-Tag: noindex, nofollow`).
When connecting `shikaraboat.com`, remove `noindex, nofollow`, remove `_headers`, and allow indexing in `robots.txt`.
