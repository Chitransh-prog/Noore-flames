/**
 * Pushes ALL product/collection/settings text into Sanity. No images.
 *
 *   node scripts/seed-data.mjs                  # all 12 products
 *   node scripts/seed-data.mjs --signature      # the client's core 8 only
 *   node scripts/seed-data.mjs --dry            # print, write nothing
 *
 * Uses createIfNotExists + patch, NOT createOrReplace — so images you
 * upload in the Studio are never wiped by a re-run. Text fields ARE
 * overwritten on each run; image, model3d and any field not listed here
 * are left exactly as they are.
 */
import { createClient } from '@sanity/client'
import { readFileSync } from 'node:fs'

// ---------------------------------------------------------------- env
const env = Object.fromEntries(
  readFileSync('.env.local', 'utf8')
    .split('\n')
    .filter((l) => l.trim() && !l.startsWith('#') && l.includes('='))
    .map((l) => {
      const i = l.indexOf('=')
      return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^["']|["']$/g, '')]
    }),
)

const DRY = process.argv.includes('--dry')
const SIGNATURE_ONLY = process.argv.includes('--signature')

const client = createClient({
  projectId: env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-10-01',
  token: env.SANITY_API_WRITE_TOKEN,
  useCdn: false,
})

if (!DRY && !client.config().token) {
  console.error('✗ SANITY_API_WRITE_TOKEN missing from .env.local (needs Editor rights)')
  process.exit(1)
}

// ------------------------------------------------------------ helpers
let seq = 0
const k = (p = 'k') => `${p}${(seq++).toString(36)}${Math.random().toString(36).slice(2, 8)}`

const blocks = (paragraphs) =>
  paragraphs.map((text) => ({
    _type: 'block',
    _key: k('b'),
    style: 'normal',
    markDefs: [],
    children: [{ _type: 'span', _key: k('s'), text, marks: [] }],
  }))

const sizes = (rows) =>
  rows.map((r) => ({ _type: 'object', _key: k('v'), ...r }))

// ---------------------------------------------------------- catalogue
const PRODUCTS = [
  // ============================== PERFUMES ==============================
  {
    slug: 'noor-oud-royale',
    title: 'Noor Oud Royale',
    kind: 'perfume',
    tagline: 'Smoke, resin and quiet authority.',
    badge: 'Bestseller',
    featured: true,
    accentColor: '#8B5A2B',
    longevity: '8–10 hours on skin',
    howToUse: 'Spray onto pulse points — wrists, base of the neck, behind the ears. Do not rub.',
    ingredients: 'Alcohol Denat., Parfum, Aqua, natural essential oils. No parabens.',
    variants: [
      { label: '30ml', price: 2600, stock: 18 },
      { label: '50ml', price: 3800, compareAtPrice: 4500, stock: 24 },
      { label: '100ml', price: 6200, stock: 9 },
    ],
    notes: {
      top: ['Bergamot', 'Pink Pepper', 'Saffron'],
      heart: ['Cambodian Oud', 'Turkish Rose', 'Patchouli'],
      base: ['Grey Amber', 'Sandalwood', 'Musk'],
    },
    body: [
      'Our founding fragrance and the one everything else is measured against. Cambodian oud layered over Turkish rose, settled into grey amber and sandalwood.',
      'It opens sharp and animalic, then softens over the first hour into something warm and close to the skin. Built for evenings and cold weather.',
    ],
  },
  {
    slug: 'sultans-amber',
    title: "Sultan's Amber",
    kind: 'perfume',
    tagline: 'Resinous, golden, unhurried.',
    featured: true,
    accentColor: '#C9821F',
    longevity: '7–9 hours on skin',
    howToUse: 'Two sprays is plenty. Layer over unscented moisturiser to extend wear.',
    ingredients: 'Alcohol Denat., Parfum, Aqua, natural essential oils.',
    variants: [
      { label: '30ml', price: 2200, stock: 22 },
      { label: '50ml', price: 3200, stock: 31 },
      { label: '100ml', price: 5400, stock: 12 },
    ],
    notes: {
      top: ['Mandarin', 'Cardamom'],
      heart: ['Labdanum', 'Benzoin', 'Jasmine'],
      base: ['Vanilla', 'Tonka Bean', 'Cedar'],
    },
    body: [
      'Labdanum and benzoin carry this one — a thick, honeyed amber cut with just enough vanilla to keep it from turning heavy.',
      'A slow fragrance. It sits on the skin for eight hours and gets better in the last three.',
    ],
  },
  {
    slug: 'midnight-majlis',
    title: 'Midnight Majlis',
    kind: 'perfume',
    tagline: 'Incense, leather and cold air.',
    accentColor: '#3E4A54',
    longevity: '9–11 hours on skin',
    howToUse: 'Apply sparingly — this one projects. One spray on the chest is enough.',
    ingredients: 'Alcohol Denat., Parfum, Aqua, natural resins and essential oils.',
    variants: [
      { label: '50ml', price: 3400, stock: 18 },
      { label: '100ml', price: 5800, stock: 7 },
    ],
    notes: {
      top: ['Black Pepper', 'Elemi'],
      heart: ['Frankincense', 'Birch Tar', 'Leather'],
      base: ['Cedarwood', 'Vetiver', 'Oakmoss'],
    },
    body: [
      'Frankincense and birch tar over a dry cedar base. Inspired by the hour after guests leave, when the incense is still burning and the room has gone quiet.',
      'The most polarising thing we make. People either wear it every day or not at all.',
    ],
  },
  {
    slug: 'zafran-bloom',
    title: 'Zafran Bloom',
    kind: 'perfume',
    tagline: 'Saffron, rose and a spine of oud.',
    badge: 'New',
    featured: true,
    forWomen: true,
    accentColor: '#B5486A',
    longevity: '6–8 hours on skin',
    howToUse: 'Spray into the hair and onto the collarbone for a softer, longer trail.',
    ingredients: 'Alcohol Denat., Parfum, Aqua, saffron and rose absolutes.',
    variants: [
      { label: '30ml', price: 2400, stock: 20 },
      { label: '50ml', price: 3600, stock: 27 },
    ],
    notes: {
      top: ['Kashmiri Saffron', 'Lychee', 'Pink Pepper'],
      heart: ['Damask Rose', 'Peony', 'Magnolia'],
      base: ['Light Oud', 'White Musk', 'Amber'],
    },
    body: [
      'Made for the women who told us the florals on the market were too soft. Kashmiri saffron sits at the top and stays present the whole way down.',
      'Grace with something underneath it. Wears beautifully in Delhi summers.',
    ],
  },

  // =============================== ATTARS ===============================
  {
    slug: 'mukhallat-e-noor',
    title: 'Mukhallat-e-Noor',
    kind: 'attar',
    tagline: 'Alcohol-free. Oil-based. Aged six months.',
    featured: true,
    accentColor: '#6B3A12',
    longevity: '12+ hours on skin',
    howToUse: 'Two drops on the wrist with the dabber. Apply less than you think you need.',
    ingredients: 'Sandalwood oil base, oud, rose absolute, natural musk. No alcohol, no water.',
    variants: [
      { label: '6ml', price: 1300, stock: 34 },
      { label: '12ml', price: 2200, stock: 40 },
    ],
    notes: {
      top: ['Sandalwood Oil'],
      heart: ['Oud', 'Rose', 'Musk'],
      base: ['Amber', 'Saffron'],
    },
    body: [
      'A classic mukhallat blended in sandalwood oil and aged for six months before bottling. No alcohol, no water, no filler.',
      'Two drops lasts the full day and stays close to the skin rather than filling a room.',
    ],
  },
  {
    slug: 'ruh-al-gulab',
    title: 'Ruh Al Gulab',
    kind: 'attar',
    tagline: 'Pure rose otto from Kannauj.',
    forWomen: true,
    accentColor: '#9B3A4E',
    longevity: '8–10 hours on skin',
    howToUse: 'A single drop behind each ear. Warms and opens with body heat.',
    ingredients: 'Steam-distilled rose otto, sandalwood oil. Nothing else.',
    variants: [
      { label: '6ml', price: 1100, stock: 26 },
      { label: '12ml', price: 1800, stock: 22 },
    ],
    notes: { top: ['Fresh Rose Petal'], heart: ['Rose Otto'], base: ['Sandalwood'] },
    body: [
      'Single-note rose attar, steam-distilled the traditional way in Kannauj. Nothing added.',
      'The truest rose we can source. It smells like the flower, not like perfume.',
    ],
  },
  {
    slug: 'oud-muattar',
    title: 'Oud Muattar',
    kind: 'attar',
    tagline: 'For the ones who already know oud.',
    badge: 'Limited Edition',
    accentColor: '#4A2C14',
    longevity: '14+ hours on skin',
    howToUse: 'One drop. Genuinely one.',
    ingredients: 'Aged oud oil, ambergris accord, natural musk.',
    variants: [{ label: '6ml', price: 2800, stock: 8 }],
    notes: { top: ['Smoked Wood'], heart: ['Aged Oud'], base: ['Ambergris', 'Musk'] },
    body: [
      'Aged oud with almost nothing else in the way. Uncompromising, and priced accordingly.',
      'We make a small quantity each year and it usually goes before we announce it.',
    ],
  },

  // ============================== CANDLES ===============================
  {
    slug: 'ember-and-oud',
    title: 'Ember & Oud',
    kind: 'candle',
    tagline: 'Hand-poured soy wax. 45 hours.',
    featured: true,
    accentColor: '#B98A3A',
    burnTime: 'Approx. 45 hours',
    candleQuote: "Some memories don't fade. They wait to be lit again.",
    howToUse: 'Trim the wick to 5mm before each light. First burn: 2 hours to form an even melt pool.',
    ingredients: 'Soy-coconut wax blend, cotton wick, oud and cedar essential oils.',
    variants: [{ label: '200g', price: 1299, stock: 35 }],
    body: [
      'Oud, smoked cedar and a thread of vanilla in a natural soy-coconut wax blend with a cotton wick. Poured by hand in small batches in New Delhi.',
      'Burns clean for roughly 45 hours with no soot if you keep the wick trimmed.',
    ],
  },
  {
    slug: 'saffron-nights',
    title: 'Saffron Nights',
    kind: 'candle',
    tagline: 'Saffron, amber and warm milk.',
    accentColor: '#D9A441',
    burnTime: 'Approx. 42 hours',
    candleQuote: 'Light it slowly. There is no hurry tonight.',
    howToUse: 'Burn for no more than 4 hours at a stretch. Keep away from draughts.',
    ingredients: 'Soy-coconut wax blend, cotton wick, saffron and amber oils.',
    variants: [{ label: '200g', price: 1199, stock: 29 }],
    body: [
      'Softer than Ember & Oud and made for bedrooms. Saffron over amber with a milky, almost edible base.',
      'The one people buy as a gift and then come back for themselves.',
    ],
  },

  // ================= SCULPTED CANDLES (proposed line) ==================
  {
    slug: 'noor-bear',
    title: 'Noor Bear',
    kind: 'candle',
    tagline: 'A sculpted bear in unscented ivory wax.',
    badge: 'New',
    featured: true,
    accentColor: '#EFE3CE',
    burnTime: 'Approx. 20 hours (small) · 40 hours (large)',
    candleQuote: 'Kept, not burned.',
    howToUse: 'Most people keep these as objects. If you do light it, burn on a heatproof dish — sculpted wax melts outward.',
    ingredients: 'Soy wax, cotton wick. Available unscented or in Saffron Nights.',
    variants: [
      { label: 'Small · 120g', price: 749, stock: 40 },
      { label: 'Large · 260g', price: 1349, stock: 18 },
    ],
    body: [
      'A hand-moulded bear, poured in ivory soy wax and finished by hand. Sold as much as an object as a candle.',
      'Our most-gifted piece. Sits well on a shelf whether or not it is ever lit.',
    ],
  },
  {
    slug: 'gulab-bloom-candle',
    title: 'Gulab Bloom',
    kind: 'candle',
    tagline: 'A rose, moulded in wax.',
    forWomen: true,
    accentColor: '#D68A9C',
    burnTime: 'Approx. 28 hours',
    candleQuote: 'It blooms once, and then it burns.',
    howToUse: 'Place on a heatproof plate. The petals soften and settle as it burns.',
    ingredients: 'Soy wax, cotton wick, rose absolute.',
    variants: [{ label: '180g', price: 899, stock: 25 }],
    body: [
      'A sculpted rose in soft pink wax, scented with the same Kannauj rose otto we use in Ruh Al Gulab.',
      'It changes shape as it burns, which is either the point or the problem depending on who you ask.',
    ],
  },
  {
    slug: 'bubble-cube',
    title: 'Bubble Cube',
    kind: 'candle',
    tagline: 'Geometric, matte, quietly modern.',
    accentColor: '#E8DCC8',
    burnTime: 'Approx. 24 hours',
    candleQuote: 'Order, softened.',
    howToUse: 'Burn on a dish. Best used within six months of purchase.',
    ingredients: 'Soy wax, cotton wick. Unscented or Ember & Oud.',
    variants: [{ label: '150g', price: 649, stock: 44 }],
    body: [
      'A cube of stacked wax spheres with a matte finish. The most architectural thing we make.',
      'Popular with people buying for a desk or a bathroom rather than a living room.',
    ],
  },
]

const SIGNATURE = new Set([
  'noor-oud-royale', 'sultans-amber', 'midnight-majlis', 'zafran-bloom',
  'mukhallat-e-noor', 'ruh-al-gulab', 'ember-and-oud', 'saffron-nights',
])

const items = SIGNATURE_ONLY ? PRODUCTS.filter((p) => SIGNATURE.has(p.slug)) : PRODUCTS

const COLLECTIONS = [
  { slug: 'perfumes', title: 'The Perfumes', intro: 'Eau de parfums built on natural oils and given the time to settle properly.', match: (p) => p.kind === 'perfume' },
  { slug: 'attars', title: 'The Attars', intro: 'Alcohol-free oil perfumes in the traditional method. Concentrated, long-wearing, close to the skin.', match: (p) => p.kind === 'attar' },
  { slug: 'candles', title: 'The Candles', intro: 'Hand-poured in small batches, each carrying a line worth keeping.', match: (p) => p.kind === 'candle' },
  { slug: 'for-her', title: 'For Her', intro: 'Fragrances that complement presence rather than announce it.', match: (p) => p.forWomen },
]

// ------------------------------------------------------------- dry run
if (DRY) {
  console.log(`\n${items.length} products would be written:\n`)
  items.forEach((p) => {
    const lo = Math.min(...p.variants.map((v) => v.price))
    console.log(`  ${p.kind.padEnd(8)} ${p.title.padEnd(20)} from ₹${lo}  (${p.variants.length} size${p.variants.length > 1 ? 's' : ''})`)
  })
  console.log(`\n${COLLECTIONS.length} collections, 1 siteSettings.`)
  console.log('\nNo images touched. Re-run without --dry to write.\n')
  process.exit(0)
}

// --------------------------------------------------------------- write
console.log(`Writing ${items.length} products…`)

for (const p of items) {
  const { slug, body, variants, ...fields } = p
  const _id = `product-${slug}`

  // create the shell only if absent — this is what protects your images
  await client.createIfNotExists({
    _type: 'product',
    _id,
    title: p.title,
    slug: { _type: 'slug', current: slug },
    kind: p.kind,
    images: [],
  })

  // then set text fields only; images / model3d are never mentioned
  await client
    .patch(_id)
    .set({
      ...fields,
      slug: { _type: 'slug', current: slug },
      description: blocks(body),
      variants: sizes(variants),
    })
    .commit()

  process.stdout.write(`  ✓ ${p.title}\n`)
}

console.log(`\nWriting ${COLLECTIONS.length} collections…`)

for (const c of COLLECTIONS) {
  const _id = `collection-${c.slug}`
  const members = items.filter(c.match)

  await client.createIfNotExists({
    _type: 'collection',
    _id,
    title: c.title,
    slug: { _type: 'slug', current: c.slug },
  })

  await client
    .patch(_id)
    .set({
      title: c.title,
      slug: { _type: 'slug', current: c.slug },
      intro: c.intro,
      products: members.map((p) => ({
        _type: 'reference',
        _key: k('r'),
        _ref: `product-${p.slug}`,
      })),
    })
    .commit()

  console.log(`  ✓ ${c.title} (${members.length})`)
}

await client.createIfNotExists({ _type: 'siteSettings', _id: 'siteSettings' })
await client
  .patch('siteSettings')
  .set({
    brandName: 'NOOR-E-FLAMES',
    tagline: 'Where Fragrance Meets Flames',
    heroHeadline: 'Where Fragrance Meets Flames',
    heroSub: 'Luxury perfumes, traditional attars and handcrafted candles — made with natural ingredients and premium essential oils.',
    aboutBody: blocks([
      'At Noor-e-Flames we believe luxury should feel natural, timeless and meaningful.',
      'Every product is made with high-quality natural ingredients, premium essential oils and clean-burning natural wax. We do not follow trends. We create experiences that stay with people.',
      'True luxury is not loud. It is pure, intentional and timeless.',
    ]),
    email: 'Nooreflames@gmail.com',
    address: 'Najafgarh, New Delhi 110043',
    freeShippingAbove: 999,
  })
  .commit()

console.log('  ✓ site settings')

const byKind = items.reduce((a, p) => ({ ...a, [p.kind]: (a[p.kind] ?? 0) + 1 }), {})
console.log(`\nDone.`, byKind)
console.log('\nNext: open /studio → Product → upload images to each.')
console.log('Re-running this script will NOT remove those images.\n')
