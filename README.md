# ChronoSync - Next.js Global Timezone Converter

ChronoSync is now a **Next.js** app with SEO-first routing and metadata.

## Stack

- Next.js (Pages Router)
- React 18 + TypeScript
- Tailwind (CDN runtime config)

## Run locally

1. Install dependencies:
   `npm install`
2. Start dev server:
   `npm run dev`
3. Build production output:
   `npm run build`
4. Run production server:
   `npm run start`

## SEO setup

- Shared keywords are in `data/seoKeywords.ts`.
- CSV keywords were integrated and include your custom `rtimezone` keyword.
- Page-level metadata and JSON-LD are handled in `components/SEO.tsx`.

## Manual sitemap updates

This project uses a static sitemap file:

- `public/sitemap.xml`
- `public/robots.txt`

When you add or remove SEO pages manually:

1. Open `public/sitemap.xml`.
2. Add/remove `<url>` entries with `<loc>`, `<lastmod>`, `<changefreq>`, and `<priority>`.
3. Keep `Sitemap: https://chronosync.app/sitemap.xml` in `public/robots.txt`.
4. Rebuild and redeploy.

## Routes

- `/` -> global converter
- `/:slug` -> static country pages (`india`, `usa`, `uk`, etc.)
- `/about`
