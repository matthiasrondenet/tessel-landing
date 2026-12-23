# tessel-landing

One-page site (French and English) for the Tessel app, built from the Claude Design mockup (`Tessel Landing` and `Tessel Privacy`). Same stack as `atlantic-s-ateos-landing`: React 19, TypeScript, Vite, no CSS framework, no third-party requests (Inter and Phosphor icons are bundled), CSP meta tag added at build time.

The language follows the browser (French if any `navigator.languages` entry starts with `fr`, English otherwise). The header button switches it and remembers the choice in `localStorage`. All copy lives in `src/i18n.tsx`.

## The name

“Tessel” comes from *tessera* (in French, *tesselle*), one of the small tiles that make up a mosaic. In the app, each half-day is a tile, and together they make up the month. Hence the tagline “Your time, tile by tile” (“Votre temps, tuile par tuile”).

## Development

```bash
npm install
npm run dev
npm run build
```

## Things to fill in

- **Google Play link:** `PLAY_STORE_URL` in `src/constants.ts`. While empty, the store button reads "coming soon" and is not clickable.
- **Contact:** `CONTACT_EMAIL` in `src/constants.ts` (`tessel@yasd.io`), used by every contact link and the account deletion path.
- **Privacy policy:** review `src/i18n.tsx` (`policyBlocks`) before publishing. It describes the app, the API and the hosting as they are (backup, deletion, retention, logs): update it when any of them changes. `/privacy/#delete` is the account deletion URL declared on Google Play, so keep that id.

## Deploy

`.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages on pushes to `main`. The site is served at the root of the custom domain `tessel.yasd.io` (set under Settings → Pages), so Vite keeps its default base `/`. To serve it from `github.io/<repo>/` instead, build with `VITE_BASE=/<repo>/`. Pages must be enabled once under Settings → Pages → Source: GitHub Actions.
