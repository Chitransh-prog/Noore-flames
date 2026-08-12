/**
 * Downloads product photos from URLs you supply, then uploads them to Sanity.
 *
 *   1. node scripts/fetch-images.mjs --init     → writes image-urls.json
 *   2. Fill it with direct image URLs (see below)
 *   3. node scripts/fetch-images.mjs            → downloads + uploads
 *
 * WHERE TO GET URLS — all free for commercial use, no attribution required:
 *   unsplash.com/license        → right-click image, "Copy image address"
 *   pexels.com                  → the /photos/<id>/ page has a direct .jpeg link
 *   pixabay.com
 *
 * Do NOT paste Pinterest links. Pinterest hosts other people's copyrighted
 * work; it is not a licensing source and this is a commercial storefront.
 */
import { createClient } from '@sanity/client'
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs'
import { CATALOGUE } from './catalogue.mjs'

const env = Object.fromEntries(
  readFileSync('.env.local', 'utf8').split('\n')
    .filter((l) => l.trim() && !l.startsWith('#') && l.includes('='))
    .map((l) => { const i = l.indexOf('='); return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^["']|["']$/g, '')] })
)

// --- init mode ---
if (process.argv.includes('--init')) {
  const template = Object.fromEntries(
    CATALOGUE.map((p) => [p.slug, { search: p.search, urls: ['', '', ''] }]),
  )
  writeFileSync('image-urls.json', JSON.stringify(template, null, 2))
  console.log('✓ wrote image-urls.json\n')
  console.log('Search terms to use on unsplash.com or pexels.com:\n')
  CATALOGUE.forEach((p) => console.log(`  ${p.slug.padEnd(22)} → "${p.search}"`))
  console.log('\nPaste 2–3 direct image URLs per product, then re-run without --init.')
  process.exit(0)
}

if (!existsSync('image-urls.json')) {
  console.error('✗ image-urls.json missing. Run: node scripts/fetch-images.mjs --init')
  process.exit(1)
}

const client = createClient({
  projectId: env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-10-01',
  token: env.SANITY_API_WRITE_TOKEN,
  useCdn: false,
})

const map = JSON.parse(readFileSync('image-urls.json', 'utf8'))
mkdirSync('.image-cache', { recursive: true })
const key = () => Math.random().toString(36).slice(2, 12)

for (const [slug, entry] of Object.entries(map)) {
  const urls = (entry.urls ?? []).filter((u) => u && u.startsWith('http'))
  if (!urls.length) { console.log(`· ${slug} — no urls, skipped`); continue }

  if (urls.some((u) => /pinterest|pinimg/.test(u))) {
    console.log(`✗ ${slug} — Pinterest URL found, skipped. Use Unsplash or Pexels.`)
    continue
  }

  const doc = await client.fetch(`*[_type=="product" && slug.current==$slug][0]{_id,title}`, { slug })
  if (!doc) { console.log(`· ${slug} — no product in Sanity yet, skipped`); continue }

  process.stdout.write(`↓ ${doc.title} `)
  const assetIds = []

  for (const url of urls) {
    try {
      const res = await fetch(url)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const ext = (res.headers.get('content-type') ?? '').includes('png') ? 'png' : 'jpg'
      const asset = await client.assets.upload('image', buf, { filename: `${slug}-${assetIds.length + 1}.${ext}` })
      assetIds.push(asset._id)
      process.stdout.write('.')
    } catch (e) {
      process.stdout.write('x')
    }
  }

  if (assetIds.length) {
    await client.patch(doc._id).set({
      images: assetIds.map((id, i) => ({
        _type: 'image',
        _key: key(),
        asset: { _type: 'reference', _ref: id },
        alt: i === 0 ? doc.title : `${doc.title} — view ${i + 1}`,
      })),
    }).commit()
    console.log(` ✓ ${assetIds.length}`)
  } else {
    console.log(' — all failed')
  }
}

console.log('\nDone. Verify placement in /studio.')
