# Static assets

Files placed here are served from the site root (`/`).

## PPMondwest-Regular.woff2

The design uses **PP Mondwest** as the serif accent font, loaded from
`/PPMondwest-Regular.woff2` (see the `@font-face` rule in `src/index.css`).

This is a licensed typeface, so the font file itself is **not** committed to
the repository. Drop your licensed `PPMondwest-Regular.woff2` into this
`public/` folder and it will be picked up automatically. Until then, the serif
elements gracefully fall back to `Georgia, serif` via `font-display: swap`.
