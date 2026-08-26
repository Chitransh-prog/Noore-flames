import type { Product } from './types'

export const MOCK_PRODUCTS: Product[] = [
  {
    _id: 'prod-oud-noir',
    title: 'Oud Noir',
    slug: 'oud-noir',
    kind: 'perfume',
    tagline: 'Deep smoked oud, amber, and damask rose',
    badge: 'Best Seller',
    featured: true,
    accentColor: '#C8AE7A',
    variants: [
      { _key: 'v1', label: '50ml', price: 3499, compareAtPrice: 3999, stock: 15, sku: 'ON-50' },
      { _key: 'v2', label: '100ml', price: 5499, compareAtPrice: 6299, stock: 10, sku: 'ON-100' },
    ],
    notes: {
      top: ['Kashmiri Saffron', 'Smoked Bergamot', 'Pink Pepper'],
      heart: ['Damask Rose', 'Incense', 'Cardamom'],
      base: ['Dark Oud', 'Amber Resin', 'Sandalwood'],
    },
    ingredients: 'Alcohol Denat., Parfum (Fragrance), Aqua, Essential Oils of Agarwood, Rose, & Amber.',
    longevity: '12+ Hours',
    images: [
      { _type: 'image', asset: { _ref: 'img-1278', _type: 'reference' }, alt: 'Oud Noir Perfume Bottle' },
      { _type: 'image', asset: { _ref: 'img-1271', _type: 'reference' }, alt: 'Oud Noir Packaging' },
    ],
    forWomen: false,
  },
  {
    _id: 'prod-cutting-chai',
    title: 'Cutting Chai Candle',
    slug: 'cutting-chai-candle',
    kind: 'candle',
    tagline: 'Handcrafted soy wax candle infused with cardamom and CTC black tea',
    badge: 'Artisanal',
    featured: true,
    candleShape: 'jar',
    candleQuote: 'Inspired by morning tea rituals in Old Delhi.',
    burnTime: '45+ Hours',
    accentColor: '#A86A2A',
    variants: [
      { _key: 'v1', label: '220g Glass Jar', price: 1299, compareAtPrice: 1599, stock: 25, sku: 'CC-220' },
    ],
    notes: {
      top: ['Crushed Cardamom', 'Ginger Root'],
      heart: ['Assam Black Tea', 'Warm Cinnamon'],
      base: ['Vanilla Bean', 'Condensed Milk Accord'],
    },
    ingredients: '100% Natural Soy & Coconut Wax, Cotton Wick, Premium Essential Oils.',
    images: [
      { _type: 'image', asset: { _ref: 'img-1274', _type: 'reference' }, alt: 'Cutting Chai Candle' },
      { _type: 'image', asset: { _ref: 'img-1273', _type: 'reference' }, alt: 'Cutting Chai Candle Scene' },
    ],
  },
  {
    _id: 'prod-mukhallat-noor',
    title: 'Mukhallat-e-Noor',
    slug: 'mukhallat-e-noor',
    kind: 'attar',
    tagline: 'Pure non-alcoholic fragrance oil with royal Mysore sandalwood and saffron',
    badge: 'Heritage',
    featured: true,
    accentColor: '#D4AA50',
    variants: [
      { _key: 'v1', label: '6ml Pure Oil', price: 1899, compareAtPrice: 2199, stock: 20, sku: 'MN-6' },
      { _key: 'v2', label: '12ml Pure Oil', price: 3299, compareAtPrice: 3799, stock: 12, sku: 'MN-12' },
    ],
    notes: {
      top: ['Zafran (Saffron)', 'White Amber'],
      heart: ['Royal Rose', 'Dehn Al Oud'],
      base: ['Mysore Sandalwood', 'Black Musk'],
    },
    ingredients: 'Pure Perfume Oil (Concentrated Attar), Non-alcoholic Base Oils.',
    longevity: '24+ Hours',
    images: [
      { _type: 'image', asset: { _ref: 'img-1283', _type: 'reference' }, alt: 'Mukhallat-e-Noor Attar Vial' },
      { _type: 'image', asset: { _ref: 'img-1296', _type: 'reference' }, alt: 'Attar Packaging' },
    ],
    forWomen: false,
  },
  {
    _id: 'prod-mango-berry',
    title: 'Mango Berry Bliss',
    slug: 'mango-berry-bliss',
    kind: 'candle',
    tagline: 'Vibrant sun-ripened Alphonso mangoes and wild forest berries',
    badge: 'New Launch',
    featured: true,
    candleShape: 'jar',
    burnTime: '50 Hours',
    accentColor: '#E8DFCF',
    variants: [
      { _key: 'v1', label: '250g Ceramic Jar', price: 1499, compareAtPrice: 1799, stock: 18, sku: 'MBB-250' },
    ],
    notes: {
      top: ['Alphonso Mango', 'Wild Blackberry'],
      heart: ['Peach Nectar', 'Passionfruit'],
      base: ['Creamy Coconut', 'Golden Amber'],
    },
    ingredients: '100% Botanical Wax blend, Lead-free cotton wick.',
    images: [
      { _type: 'image', asset: { _ref: 'img-1275', _type: 'reference' }, alt: 'Mango Berry Bliss Candle' },
    ],
    forWomen: true,
  },
  {
    _id: 'prod-zafran-bloom',
    title: 'Zafran Bloom',
    slug: 'zafran-bloom',
    kind: 'perfume',
    tagline: 'Kashmiri saffron enveloped in jasmine sambac and warm woods',
    badge: 'Signature',
    featured: true,
    accentColor: '#C8AE7A',
    variants: [
      { _key: 'v1', label: '50ml', price: 3799, compareAtPrice: 4299, stock: 14, sku: 'ZB-50' },
      { _key: 'v2', label: '100ml', price: 5899, compareAtPrice: 6599, stock: 8, sku: 'ZB-100' },
    ],
    notes: {
      top: ['Golden Saffron', 'Neroli Blossom'],
      heart: ['Jasmine Sambac', 'Damask Rose'],
      base: ['Cedarwood', 'Vanilla Resin', 'Cashmere Musk'],
    },
    ingredients: 'Alcohol Denat., Fragrance (Parfum), Botanical Extracts.',
    longevity: '10+ Hours',
    images: [
      { _type: 'image', asset: { _ref: 'img-1297', _type: 'reference' }, alt: 'Zafran Bloom Perfume' },
    ],
    forWomen: true,
  },
  {
    _id: 'prod-bear-luxe',
    title: 'Bear Luxe Candle',
    slug: 'bear-luxe-candle',
    kind: 'candle',
    tagline: 'Sculptural artisanal bear-shaped soy wax candle',
    badge: 'Sculptural',
    featured: false,
    candleShape: 'bear',
    burnTime: '30 Hours',
    variants: [
      { _key: 'v1', label: '180g Sculptural', price: 1199, compareAtPrice: 1399, stock: 30, sku: 'BLC-180' },
    ],
    notes: {
      top: ['Toasted Almond', 'Vanilla Cream'],
      heart: ['Warm Honey', 'Tonka Bean'],
      base: ['Cedarwood'],
    },
    ingredients: '100% Pure Soy Wax, Organic Cotton Wick.',
    images: [
      { _type: 'image', asset: { _ref: 'img-1276', _type: 'reference' }, alt: 'Bear Luxe Candle' },
    ],
  },
  {
    _id: 'prod-sultans-amber',
    title: "Sultan's Amber",
    slug: 'sultans-amber',
    kind: 'attar',
    tagline: 'Rich golden amber oil with roasted spice and cedarwood',
    badge: 'Classic',
    featured: false,
    accentColor: '#A98950',
    variants: [
      { _key: 'v1', label: '6ml Pure Oil', price: 1699, compareAtPrice: 1999, stock: 22, sku: 'SA-6' },
      { _key: 'v2', label: '12ml Pure Oil', price: 2999, compareAtPrice: 3499, stock: 15, sku: 'SA-12' },
    ],
    notes: {
      top: ['Coriander', 'Sweet Amber'],
      heart: ['Labdanum', 'Roasted Cloves'],
      base: ['Atlas Cedarwood', 'Vanilla Pod'],
    },
    ingredients: '100% Pure Concentrated Perfume Oil.',
    longevity: '24+ Hours',
    images: [
      { _type: 'image', asset: { _ref: 'img-1296', _type: 'reference' }, alt: "Sultan's Amber Attar" },
    ],
  },
  {
    _id: 'prod-velvet-cocoa',
    title: 'Velvet Cocoa Candle',
    slug: 'velvet-cocoa-candle',
    kind: 'candle',
    tagline: 'Rich roasted cocoa beans, roasted hazelnut, and dark sandalwood',
    badge: 'Indulgent',
    featured: false,
    candleShape: 'jar',
    burnTime: '45 Hours',
    variants: [
      { _key: 'v1', label: '220g Jar', price: 1399, compareAtPrice: 1699, stock: 16, sku: 'VCC-220' },
    ],
    notes: {
      top: ['Dark Cocoa Powder', 'Hazelnut Butter'],
      heart: ['Espresso Bean', 'Cinnamon Bark'],
      base: ['Smooth Sandalwood', 'Brown Sugar'],
    },
    ingredients: 'Natural Wax, Natural Essential Oil Perfume.',
    images: [
      { _type: 'image', asset: { _ref: 'img-1277', _type: 'reference' }, alt: 'Velvet Cocoa Candle' },
    ],
  },
]

// Helper to convert mock asset refs to local public image URLs
export function getProductImageUrl(imgRef?: string | any): string {
  if (!imgRef) return '/IMG_1278.jpg'
  if (typeof imgRef === 'string' && imgRef.startsWith('/')) return imgRef
  const ref = typeof imgRef === 'string' ? imgRef : imgRef?.asset?._ref || ''

  const map: Record<string, string> = {
    'img-1278': '/IMG_1278.jpg',
    'img-1274': '/IMG_1274.jpg',
    'img-1283': '/IMG_1283.jpg',
    'img-1275': '/IMG_1275.jpg',
    'img-1297': '/IMG_1297.jpg',
    'img-1276': '/IMG_1276.jpg',
    'img-1296': '/IMG_1296.jpg',
    'img-1277': '/IMG_1277.jpg',
    'img-1273': '/IMG_1273.jpg',
    'img-1271': '/IMG_1271.png',
    'img-1293': '/IMG_1293.jpg',
  }

  return map[ref] || '/IMG_1278.jpg'
}
