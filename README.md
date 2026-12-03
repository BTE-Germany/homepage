# BTE Germany — Homepage v3

The website of BuildTheEarth Germany: Germany in Minecraft, 1:1, block by block.
Next.js 16 (App Router), React 19, Tailwind CSS 4, next-intl, GSAP + Lenis.

## Development

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm dev:lan    # same, but reachable from other machines; allow their origin via DEV_ALLOWED_ORIGINS in .env.local
pnpm lint
pnpm build
```

Translations live in `messages/` (`en.json` is the Crowdin source). Guides are MDX files in `content/guides/<locale>/`.

## Brand

The corporate identity is documented in **`brand/ci/BTE-Germany-Corporate-Identity.pdf`**. Its HTML source is `brand/ci/index.src.html`.

| Path | What |
| --- | --- |
| `app/globals.css` | Colour, type, shape and motion tokens for the web |
| `components/brand/` | Brand components: block buttons, tags, pixel images, map, reveal, ticker |
| `brand/logo/` | Globe, lockups and wordmark as SVG (light and inverse) |
| `lib/germanyGrid.ts` | Germany as a block grid, generated from `lib/cities.ts` |

Scripts:

- `pnpm brand:pdf` renders the CI PDF. Needs a Chromium for Playwright (`pnpm exec playwright-core install chromium`) or `CHROMIUM_PATH`.
- `pnpm brand:map` regenerates `lib/germanyGrid.ts` after `lib/cities.ts` changes.
- `scripts/gen-globe.cjs` and `scripts/gen-logos.cjs` rebuild the logo SVGs from `public/logo.png` and the brand fonts (see the comments at the top of each script).
