/**
 * Seeds products, collections and site settings from scripts/catalogue.mjs.
 * Images are handled separately by scripts/fetch-images.mjs.
 *
 *   node scripts/seed.mjs
 *   node scripts/seed.mjs --signature-only   (the client's 8 only)
 *
 * createOrReplace by _id — safe to re-run, but it OVERWRITES Studio edits.
 */
import { createClient } from '@sanity/client'
import { readFileSync } from 'node:fs'
import { CATALOGUE } from './catalogue.mjs'

const env = Object.fromEntries(
  readFileSync('.env.local', 'utf8').split('\n')
    .filter((l) => l.trim() && !l.startsWith('#') && l.includes('='))
    .map((l) => { const i = l.indexOf('='); return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^["']|["']$/g, '')] })
)

const client = createClient({
  projectId: env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-10-01',
  token: env.SANITY_API_WRITE_TOKEN,
  useCdn: false,
})

if (!client.config().token) {
  console.error('✗ SANITY_API_WRITE_TOKEN missing from .env.local (needs Editor rights)')
  process.exit(1)
}

const k = () => Math.random().toString(36).slice(2, 12)
const block = (text) => ({
  _type: 'block', _key: k(), style: 'normal', markDefs: [],
  children: [{ _type: 'span', _key: k(), text, marks: [] }],
})

const SIGNATURE = new Set([
  'noor-oud-royale', 'sultans-amber', 'midnight-majlis', 'zafran-bloom',
  'mukhallat-e-noor', 'ruh-al-gulab', 'ember-and-oud', 'saffron-nights',
])

const items = process.argv.includes('--signature-only')
  ? CATALOGUE.filter((p) => SIGNATURE.has(p.slug))
  : CATALOGUE

const tx = client.transaction()

for (const p of items) {
  const { slug, body, search, variants, ...rest } = p
  tx.createOrReplace({
    _type: 'product',
    _id: `product-${slug}`,
    ...rest,
    slug: { _type: 'slug', current: slug },
    description: body.map(block),
    variants: variants.map((v) => ({ _type: 'object', _key: k(), ...v })),
    // images intentionally omitted — run fetch-images.mjs next
    images: [],
  })
}

const COLLECTIONS = [
  { slug: 'perfumes', title: 'The Perfumes', intro: 'Eau de parfums built on natural oils and given the time to settle properly.', match: (p) => p.kind === 'perfume' },
  { slug: 'attars', title: 'The Attars', intro: 'Alcohol-free oil perfumes in the traditional method. Concentrated, long-wearing, close to the skin.', match: (p) => p.kind === 'attar' },
  { slug: 'candles', title: 'The Candles', intro: 'Hand-poured in small batches, each carrying a line worth keeping.', match: (p) => p.kind === 'candle' },
  { slug: 'for-her', title: 'For Her', intro: 'Fragrances that complement presence rather than announce it.', match: (p) => p.forWomen },
]

for (const c of COLLECTIONS) {
  const members = items.filter(c.match)
  tx.createOrReplace({
    _type: 'collection',
    _id: `collection-${c.slug}`,
    title: c.title,
    slug: { _type: 'slug', current: c.slug },
    intro: c.intro,
    products: members.map((p) => ({ _type: 'reference', _key: k(), _ref: `product-${p.slug}` })),
  })
}

tx.createOrReplace({
  _type: 'siteSettings',
  _id: 'siteSettings',
  brandName: 'NOOR-E-FLAMES',
  tagline: 'Where Fragrance Meets Flames',
  heroHeadline: 'Where Fragrance Meets Flames',
  heroSub: 'Luxury perfumes, traditional attars and handcrafted candles — made with natural ingredients and premium essential oils.',
  aboutBody: [
    'At Noor-e-Flames we believe luxury should feel natural, timeless and meaningful.',
    'Every product is made with high-quality natural ingredients, premium essential oils and clean-burning natural wax. We do not follow trends. We create experiences that stay with people.',
    'True luxury is not loud. It is pure, intentional and timeless.',
  ].map(block),
  email: 'Nooreflames@gmail.com',
  address: 'Najafgarh, New Delhi 110043',
  freeShippingAbove: 999,
})

await tx.commit()

const byKind = items.reduce((a, p) => ({ ...a, [p.kind]: (a[p.kind] ?? 0) + 1 }), {})
console.log(`✓ ${items.length} products`, byKind)
console.log(`✓ ${COLLECTIONS.length} collections`)
console.log('✓ site settings')
console.log('\nNext: node scripts/fetch-images.mjs --init')
