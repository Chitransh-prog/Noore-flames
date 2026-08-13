/**
 * Finds out exactly why the storefront shows no data.
 * node scripts/doctor.mjs
 */
import { createClient } from '@sanity/client'
import { readFileSync, existsSync } from 'node:fs'

const line = () => console.log('─'.repeat(58))
let fatal = false

// ---- 1. env file ----
line(); console.log('1. ENV FILE')
if (!existsSync('.env.local')) {
  console.log('   ✗ .env.local does not exist in this directory')
  console.log('   → you may be in the wrong folder. pwd:', process.cwd())
  process.exit(1)
}

const raw = readFileSync('.env.local', 'utf8')
const env = Object.fromEntries(
  raw.split('\n')
    .filter((l) => l.trim() && !l.startsWith('#') && l.includes('='))
    .map((l) => {
      const i = l.indexOf('=')
      return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^["']|["']$/g, '')]
    }),
)

const need = ['NEXT_PUBLIC_SANITY_PROJECT_ID', 'NEXT_PUBLIC_SANITY_DATASET', 'SANITY_API_WRITE_TOKEN']
for (const key of need) {
  const v = env[key]
  if (!v) { console.log(`   ✗ ${key} is MISSING or empty`); fatal = true }
  else console.log(`   ✓ ${key} = ${key.includes('TOKEN') ? v.slice(0, 8) + '…(' + v.length + ' chars)' : v}`)
}
if (fatal) { console.log('\n→ Fill these in .env.local, then re-run.'); process.exit(1) }

const projectId = env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = env.NEXT_PUBLIC_SANITY_DATASET

// ---- 2. read connection (no CDN, so we see the truth) ----
line(); console.log('2. WHAT IS ACTUALLY IN THE DATASET')
const live = createClient({ projectId, dataset, apiVersion: '2024-10-01', useCdn: false })

let counts
try {
  counts = await live.fetch(`{
    "products": count(*[_type == "product"]),
    "productsPublished": count(*[_type == "product" && !(_id in path("drafts.**"))]),
    "productsWithVariants": count(*[_type == "product" && count(variants) > 0]),
    "productsFeatured": count(*[_type == "product" && featured == true]),
    "collections": count(*[_type == "collection"]),
    "settings": count(*[_type == "siteSettings"]),
    "heroSlides": count(*[_type == "heroSlide"]),
    "anyDoc": count(*[])
  }`)
  console.log('  ', JSON.stringify(counts, null, 2).replace(/\n/g, '\n   '))
} catch (e) {
  console.log('   ✗ READ FAILED:', e.message)
  if (/not found|does not exist/i.test(e.message))
    console.log(`   → dataset "${dataset}" or project "${projectId}" does not exist.`)
  process.exit(1)
}

// ---- 3. list what types exist ----
line(); console.log('3. DOCUMENT TYPES PRESENT')
const types = await live.fetch(`array::unique(*[]._type)`)
console.log('  ', types.length ? types.join(', ') : '(dataset is completely empty)')

// ---- 4. write test ----
line(); console.log('4. WRITE TEST')
const writer = createClient({
  projectId, dataset, apiVersion: '2024-10-01',
  token: env.SANITY_API_WRITE_TOKEN, useCdn: false,
})
try {
  await writer.createOrReplace({ _type: 'doctorPing', _id: 'doctor-ping', at: new Date().toISOString() })
  console.log('   ✓ write succeeded — token has Editor rights')
  await writer.delete('doctor-ping')
  console.log('   ✓ cleanup ok')
} catch (e) {
  console.log('   ✗ WRITE FAILED:', e.statusCode ?? '', e.message)
  if (e.statusCode === 401) console.log('   → token is invalid or expired. Regenerate at sanity.io/manage → API → Tokens.')
  if (e.statusCode === 403) console.log('   → token lacks Editor rights. It is probably a Viewer token.')
  fatal = true
}

// ---- 5. sample a product ----
if (counts.products > 0) {
  line(); console.log('5. SAMPLE PRODUCT')
  const s = await live.fetch(`*[_type=="product"][0]{
    _id, title, "slug": slug.current, kind, featured,
    "variantCount": count(variants), "imageCount": count(images),
    "firstPrice": variants[0].price
  }`)
  console.log('  ', JSON.stringify(s))
  if (!s.variantCount) console.log('   ⚠ no variants — cards will show ₹0 and read as sold out')
  if (!s.slug) console.log('   ⚠ no slug — product page will 404')
}

// ---- 6. CDN staleness ----
line(); console.log('6. CDN vs LIVE')
const cdn = createClient({ projectId, dataset, apiVersion: '2024-10-01', useCdn: true })
const cdnCount = await cdn.fetch(`count(*[_type == "product"])`)
console.log(`   live API: ${counts.products}   CDN: ${cdnCount}`)
if (cdnCount < counts.products)
  console.log('   ⚠ CDN is stale. The app reads via CDN — wait ~60s or set useCdn:false temporarily.')

// ---- verdict ----
line(); console.log('VERDICT')
if (counts.anyDoc === 0) {
  console.log('   The dataset is EMPTY. The seed script has never written successfully.')
  console.log('   → run: node scripts/seed-data.mjs   and paste any error it prints.')
} else if (counts.products === 0) {
  console.log('   Documents exist but ZERO products. Seed wrote settings/collections only,')
  console.log('   or it failed partway. → re-run: node scripts/seed-data.mjs')
} else if (counts.productsWithVariants === 0) {
  console.log('   Products exist but have NO variants — schema/data mismatch.')
  console.log('   → re-run: node scripts/seed-data.mjs')
} else if (counts.productsFeatured === 0) {
  console.log('   Products fine, but none featured. The home grid filters on featured.')
} else if (cdnCount < counts.products) {
  console.log('   Data is fine — the CDN is just stale. rm -rf .next && pnpm dev')
} else {
  console.log('   Data looks HEALTHY. If the site still shows nothing, it is a')
  console.log('   front-end problem, not a data problem: rm -rf .next && pnpm dev')
}
line()
