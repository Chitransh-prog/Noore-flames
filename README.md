# Noor-e-Flames

E-commerce storefront for Noor-e-Flames — luxury perfumes, traditional attars
and hand-poured candles. New Delhi.

**Stack:** Next.js 16 (App Router, Turbopack) · Sanity CMS (embedded Studio at
`/studio`) · Three.js / React Three Fiber · Razorpay · Tailwind v4 · Zustand

## Setup

```bash
pnpm install
pnpm approve-builds          # allow esbuild's post-install
cp .env.example .env.local   # then fill it in
pnpm dev
```

Storefront: http://localhost:3000 · Studio: http://localhost:3000/studio

> Use **pnpm**, not npm. Mixing them breaks the dependency tree.

## Seeding content

```bash
node scripts/seed.mjs                  # products, collections, settings
node scripts/seed.mjs --signature-only # the client's core 8 only
node scripts/fetch-images.mjs --init   # writes image-urls.json + search terms
node scripts/fetch-images.mjs          # downloads and uploads images
node scripts/check.mjs                 # verify what's in the dataset
```

Image sources must be commercially licensed (Unsplash / Pexels / client-supplied).
Not Pinterest.

`seed.mjs` uses `createOrReplace`, so re-running **overwrites Studio edits**.
Retire it once real content is being entered.

## Architecture notes

- `src/lib/commerce/` — the only place that talks to the CMS. Swap in Medusa v2
  by reimplementing these functions; no storefront component changes.
- `src/components/three/` — `LocalCanvas` mounts one canvas per section via
  IntersectionObserver. Models are procedural, with `.glb` override per product.
- `useDeviceTier()` decides material quality. It must never gate whether a
  canvas mounts, only what it renders.
- 3D scenes need an `<Environment>` — transmission materials render as flat
  opaque colour without one.

## Known gaps

- Stock decrement on checkout is not transactional; two simultaneous buyers of
  the last unit both succeed. Acceptable at current volume.
- Sculpted candles (bear, rose, cube) fall back to the cylindrical jar model.
  They need photography or a `.glb`.
- Product copy is placeholder written in brand voice — not client-approved.
- Razorpay is on test keys. Live mode needs the client's account number, IFSC,
  account holder name and GST.

## Deploy

Vercel. Set every variable from `.env.example` in project settings, add the
deployed domain to Sanity's CORS origins, and point a Sanity webhook at
`/api/revalidate?secret=SANITY_REVALIDATE_SECRET`.
