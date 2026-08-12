import type { Image, PortableTextBlock } from 'sanity'

export type ProductKind = 'perfume' | 'attar' | 'candle'

export interface Variant {
  _key: string
  label: string
  price: number
  compareAtPrice?: number
  stock: number
  sku?: string
}

export interface Product {
  _id: string
  title: string
  slug: string
  kind: ProductKind
  tagline?: string
  sku?: string
  badge?: string
  description?: PortableTextBlock[]
  variants: Variant[]
  notes?: { top?: string[]; heart?: string[]; base?: string[] }
  ingredients?: string
  howToUse?: string
  longevity?: string
  burnTime?: string
  candleShape?: 'jar' | 'bear' | 'sphere' | 'pillar'
  candleQuote?: string
  images: (Image & { alt?: string })[]
  accentColor?: string
  model3dUrl?: string
  forWomen?: boolean
  featured?: boolean
  related?: Product[]
}

export interface CartLine {
  productId: string
  variantKey: string
  variantLabel: string
  slug: string
  title: string
  price: number
  qty: number
  image?: Image
}

export interface CustomerDetails {
  name: string
  email: string
  phone: string
  address: string
  pincode: string
}

/** Lowest price across variants — what the card shows. */
export const fromPrice = (p: Product) =>
  Math.min(...(p.variants?.map((v) => v.price) ?? [0]))

export const totalStock = (p: Product) =>
  (p.variants ?? []).reduce((n, v) => n + (v.stock ?? 0), 0)
