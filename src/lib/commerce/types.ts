import type { Image, PortableTextBlock } from 'sanity'

export type ProductKind = 'perfume' | 'attar' | 'candle'

export interface Product {
  _id: string
  title: string
  slug: string
  kind: ProductKind
  tagline?: string
  description?: PortableTextBlock[]
  price: number
  compareAtPrice?: number
  sizeMl?: number
  stock: number
  notes?: { top?: string[]; heart?: string[]; base?: string[] }
  candleQuote?: string
  images: Image[]
  accentColor?: string
  model3dUrl?: string
  forWomen?: boolean
  featured?: boolean
  related?: Product[]
}

export interface CartLine {
  productId: string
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
