# cindymateus.com

Astro static site (EN `/`, FR `/fr/`, PT-PT `/pt/`).

```bash
# Node 22 is needed. A local copy lives in ../.tools/ (not part of the repo).
export PATH="$PWD/../.tools/node-v22.24.0-darwin-arm64/bin:$PATH"
npm install
npm run dev        # local dev server
npm run build      # outputs dist/
```

- Values still to fill in: `src/config.ts` (Calendly link, email, Instagram).
- Copy for all languages: `src/i18n/{en,fr,pt}.ts`. Legal drafts: `src/i18n/legal.ts`.
- Staging: build with `PUBLIC_NOINDEX=1 SITE_URL=https://<staging-url> npm run build` so search engines ignore it.
- Live: `npm run build` (defaults to https://cindymateus.com).
