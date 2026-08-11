/**
 * Seeds Noor-e-Flames sample content.
 *
 *   node scripts/seed.mjs
 *   node scripts/seed.mjs --images ~/nef-assets/converted
 *
 * With --images it uploads every .webp/.png/.jpg in that folder and attaches
 * them to products in filename order. Without it, documents are created
 * imageless and you attach photos in the Studio.
 */
import { createClient } from '@sanity/client'
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { join, extname, basename } from 'node:path'

// --- env -------------------------------------------------------------
const env = Object.fromEntries(
  readFileSync('.env.local', 'utf8')
    .split('\n')
    .filter((l) => l.trim() && !l.startsWith('#') && l.includes('='))
    .map((l) => {
      const i = l.indexOf('=')
      return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^["']|["']$/g, '')]
    }),
)

const client = createClient({
  projectId: env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-10-01',
  token: env.SANITY_API_WRITE_TOKEN,
  useCdn: false,
})

if (!client.config().token) {
  console.error('✗ SANITY_API_WRITE_TOKEN missing from .env.local (needs Editor rights)')
  process.exit(1)
}

// --- helpers ---------------------------------------------------------
const block = (text) => ({
  _type: 'block',
  _key: Math.random().toString(36).slice(2, 10),
  style: 'normal',
  markDefs: [],
  children: [{ _type: 'span', _key: Math.random().toString(36).slice(2, 10), text, marks: [] }],
})

const imgRef = (id) => ({
  _type: 'image',
  _key: Math.random().toString(36).slice(2, 10),
  asset: { _type: 'reference', _ref: id },
})

// --- image upload ----------------------------------------------------
const flagIdx = process.argv.indexOf('--images')
const imageDir = flagIdx > -1 ? process.argv[flagIdx + 1]?.replace(/^~/, process.env.HOME) : null
let assetIds = []

if (imageDir) {
  if (!existsSync(imageDir)) {
    console.error(`✗ ${imageDir} not found`)
    process.exit(1)
  }
  const files = readdirSync(imageDir)
    .filter((f) => ['.webp', '.png', '.jpg', '.jpeg'].includes(extname(f).toLowerCase()))
    .sort()

  console.log(`↑ uploading ${files.length} images…`)
  for (const f of files) {
    const asset = await client.assets.upload('image', readFileSync(join(imageDir, f)), {
      filename: basename(f),
    })
    assetIds.push(asset._id)
    process.stdout.write('.')
  }
  console.log(`\n✓ ${assetIds.length} images uploaded`)
}

// hand out 3 images per product, cycling if we run short
let cursor = 0
const takeImages = (n = 3) => {
  if (!assetIds.length) return []
  const out = []
  for (let i = 0; i < n; i++) {
    out.push(imgRef(assetIds[cursor % assetIds.length]))
    cursor++
  }
  return out
}

// --- products --------------------------------------------------------
const products = [
  {
    _id: 'product-noor-oud-royale',
    title: 'Noor Oud Royale',
    slug: 'noor-oud-royale',
    kind: 'perfume',
    tagline: 'The signature. Smoke, resin and quiet authority.',
    body: [
      'Our founding fragrance and the one everything else is measured against. Cambodian oud is layered over Turkish rose and left to settle into a base of grey amber and sandalwood.',
      'It opens sharp and animalic, then softens over the first hour into something warm and close to the skin. Built for evenings, cold weather and rooms where you want to be remembered.',
    ],
    price: 3800,
    compareAtPrice: 4500,
    sizeMl: 50,
    stock: 24,
    accentColor: '#8B5A2B',
    featured: true,
    notes: {
      top: ['Bergamot', 'Pink Pepper', 'Saffron'],
      heart: ['Cambodian Oud', 'Turkish Rose', 'Patchouli'],
      base: ['Grey Amber', 'Sandalwood', 'Musk'],
    },
  },
  {
    _id: 'product-sultans-amber',
    title: "Sultan's Amber",
    slug: 'sultans-amber',
    kind: 'perfume',
    tagline: 'Resinous, golden, unhurried.',
    body: [
      'Labdanum and benzoin carry this one — a thick, honeyed amber cut with just enough vanilla to keep it from turning heavy.',
      'A slow fragrance. It sits on the skin for eight hours and gets better in the last three.',
    ],
    price: 3200,
    sizeMl: 50,
    stock: 31,
    accentColor: '#C9821F',
    featured: true,
    notes: {
      top: ['Mandarin', 'Cardamom'],
      heart: ['Labdanum', 'Benzoin', 'Jasmine'],
      base: ['Vanilla', 'Tonka Bean', 'Cedar'],
    },
  },
  {
    _id: 'product-midnight-majlis',
    title: 'Midnight Majlis',
    slug: 'midnight-majlis',
    kind: 'perfume',
    tagline: 'Incense, leather and cold air.',
    body: [
      'Frankincense and birch tar over a dry cedar base. Inspired by the hour after guests leave, when the incense is still burning and the room has gone quiet.',
      'The most polarising thing we make. People either wear it every day or not at all.',
    ],
    price: 3400,
    sizeMl: 50,
    stock: 18,
    accentColor: '#3E4A54',
    notes: {
      top: ['Black Pepper', 'Elemi'],
      heart: ['Frankincense', 'Birch Tar', 'Leather'],
      base: ['Cedarwood', 'Vetiver', 'Oakmoss'],
    },
  },
  {
    _id: 'product-zafran-bloom',
    title: 'Zafran Bloom',
    slug: 'zafran-bloom',
    kind: 'perfume',
    tagline: 'Saffron, rose and a spine of oud.',
    body: [
      'Made for the women who told us the florals on the market were too soft. Kashmiri saffron sits at the top and stays present the whole way down.',
      'Grace with something underneath it. Wears beautifully in Delhi summers.',
    ],
    price: 3600,
    sizeMl: 50,
    stock: 27,
    accentColor: '#B5486A',
    forWomen: true,
    featured: true,
    notes: {
      top: ['Kashmiri Saffron', 'Lychee', 'Pink Pepper'],
      heart: ['Damask Rose', 'Peony', 'Magnolia'],
      base: ['Light Oud', 'White Musk', 'Amber'],
    },
  },
  {
    _id: 'product-mukhallat-e-noor',
    title: 'Mukhallat-e-Noor',
    slug: 'mukhallat-e-noor',
    kind: 'attar',
    tagline: 'Alcohol-free. Oil-based. Traditional.',
    body: [
      'A classic mukhallat blended in sandalwood oil and aged for six months before bottling. No alcohol, no water, no filler.',
      'Two drops on the wrist lasts the full day. Apply less than you think you need.',
    ],
    price: 2200,
    sizeMl: 12,
    stock: 40,
    accentColor: '#6B3A12',
    featured: true,
    notes: {
      top: ['Sandalwood Oil'],
      heart: ['Oud', 'Rose', 'Musk'],
      base: ['Amber', 'Saffron'],
    },
  },
  {
    _id: 'product-ruh-al-gulab',
    title: 'Ruh Al Gulab',
    slug: 'ruh-al-gulab',
    kind: 'attar',
    tagline: 'Pure rose otto from Kannauj.',
    body: [
      'Single-note rose attar, steam-distilled the traditional way in Kannauj. Nothing added.',
      'The truest rose we can source. It smells like the flower, not like perfume.',
    ],
    price: 1800,
    sizeMl: 12,
    stock: 22,
    accentColor: '#9B3A4E',
    forWomen: true,
    notes: {
      top: ['Fresh Rose Petal'],
      heart: ['Rose Otto'],
      base: ['Sandalwood'],
    },
  },
  {
    _id: 'product-ember-and-oud-candle',
    title: 'Ember & Oud',
    slug: 'ember-and-oud',
    kind: 'candle',
    tagline: 'Hand-poured soy wax. 45 hours.',
    body: [
      'Oud, smoked cedar and a thread of vanilla in a natural soy-coconut wax blend with a cotton wick. Poured by hand in small batches in New Delhi.',
      'Burns clean for roughly 45 hours. Trim the wick to 5mm before each light.',
    ],
    price: 1299,
    sizeMl: 200,
    stock: 35,
    accentColor: '#B98A3A',
    candleQuote: "Some memories don't fade. They wait to be lit again.",
    featured: true,
  },
  {
    _id: 'product-saffron-nights-candle',
    title: 'Saffron Nights',
    slug: 'saffron-nights',
    kind: 'candle',
    tagline: 'Saffron, amber and warm milk.',
    body: [
      'Softer than Ember & Oud and made for bedrooms. Saffron over amber with a milky, almost edible base.',
      'The one people buy as a gift and then come back for themselves.',
    ],
    price: 1199,
    sizeMl: 200,
    stock: 29,
    accentColor: '#D9A441',
    candleQuote: 'Light it slowly. There is no hurry tonight.',
  },
]

// --- collections -----------------------------------------------------
const collections = [
  {
    _id: 'collection-perfumes',
    title: 'The Perfumes',
    slug: 'perfumes',
    intro: 'Four eau de parfums built on natural oils and given the time to settle properly.',
    kinds: ['perfume'],
  },
  {
    _id: 'collection-attars',
    title: 'The Attars',
    slug: 'attars',
    intro: 'Alcohol-free oil perfumes in the traditional method. Concentrated, long-wearing, close to the skin.',
    kinds: ['attar'],
  },
  {
    _id: 'collection-candles',
    title: 'The Candles',
    slug: 'candles',
    intro: 'Hand-poured in small batches, each carrying a line worth keeping.',
    kinds: ['candle'],
  },
  {
    _id: 'collection-for-her',
    title: 'For Her',
    slug: 'for-her',
    intro: 'Fragrances that complement presence rather than announce it.',
    forWomen: true,
  },
]

// --- write -----------------------------------------------------------
const tx = client.transaction()

for (const p of products) {
  const { body, slug, ...rest } = p
  tx.createOrReplace({
    _type: 'product',
    ...rest,
    slug: { _type: 'slug', current: slug },
    description: body.map(block),
    images: takeImages(3),
  })
}

for (const c of collections) {
  const members = products.filter((p) =>
    c.forWomen ? p.forWomen : c.kinds.includes(p.kind),
  )
  tx.createOrReplace({
    _type: 'collection',
    _id: c._id,
    title: c.title,
    slug: { _type: 'slug', current: c.slug },
    intro: c.intro,
    products: members.map((p) => ({
      _type: 'reference',
      _key: p._id.slice(-10),
      _ref: p._id,
    })),
  })
}

tx.createOrReplace({
  _type: 'siteSettings',
  _id: 'siteSettings',
  brandName: 'NOOR-E-FLAMES',
  tagline: 'Where Fragrance Meets Flames',
  heroHeadline: 'Where Fragrance Meets Flames',
  heroSub:
    'Luxury perfumes, traditional attars and handcrafted candles — made with natural ingredients and premium essential oils.',
  aboutBody: [
    'At Noor-e-Flames we believe luxury should feel natural, timeless and meaningful.',
    'Every product is made with high-quality natural ingredients, premium essential oils and clean-burning natural wax. We do not follow trends. We create experiences that stay with people.',
    'True luxury is not loud. It is pure, intentional and timeless.',
  ].map(block),
  email: 'Nooreflames@gmail.com',
  address: 'Najafgarh, New Delhi 110043',
  freeShippingAbove: 999,
})

// hero slides use the last few uploaded images if available
const heroCount = Math.min(3, assetIds.length)
for (let i = 0; i < Math.max(heroCount, 0); i++) {
  const asset = assetIds[assetIds.length - 1 - i]
  tx.createOrReplace({
    _type: 'heroSlide',
    _id: `heroSlide-${i + 1}`,
    title: `Hero ${i + 1}`,
    order: i,
    focal: ['in', 'left', 'out'][i % 3],
    image: { _type: 'image', asset: { _type: 'reference', _ref: asset } },
  })
}

await tx.commit()

console.log(`✓ ${products.length} products`)
console.log(`✓ ${collections.length} collections`)
console.log('✓ site settings')
console.log(heroCount ? `✓ ${heroCount} hero slides` : '· no hero slides (run with --images)')
console.log('\nOpen http://localhost:3000/studio to review.')
