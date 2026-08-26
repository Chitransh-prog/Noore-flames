/**
 * Single seam between the storefront and the commerce backend.
 * Today: Sanity. To move to Medusa v2, reimplement these functions
 * against the Medusa Store API — no storefront component needs to change.
 */
import { sanityClient } from '@/lib/sanity/client'
import {
  ALL_PRODUCTS_QUERY,
  FEATURED_PRODUCTS_QUERY,
  PRODUCT_BY_SLUG_QUERY,
  PRODUCT_SLUGS_QUERY,
  COLLECTION_BY_SLUG_QUERY,
  SITE_SETTINGS_QUERY,
  HERO_SLIDES_QUERY,
  PRODUCTS_BY_KIND_QUERY,
} from '@/lib/sanity/queries'
import type { Product } from './types'

import { MOCK_PRODUCTS } from './mock-products'

export async function getAllProducts(): Promise<Product[]> {
  try {
    const res = await sanityClient.fetch(ALL_PRODUCTS_QUERY, {}, { next: { revalidate: 60, tags: ['product'] } })
    return res && res.length > 0 ? res : MOCK_PRODUCTS
  } catch {
    return MOCK_PRODUCTS
  }
}

export async function getFeaturedProducts(): Promise<Product[]> {
  try {
    const res = await sanityClient.fetch(FEATURED_PRODUCTS_QUERY, {}, { next: { revalidate: 60, tags: ['product'] } })
    return res && res.length > 0 ? res : MOCK_PRODUCTS.filter((p) => p.featured)
  } catch {
    return MOCK_PRODUCTS.filter((p) => p.featured)
  }
}

export async function getProduct(slug: string): Promise<Product | null> {
  try {
    const res = await sanityClient.fetch(PRODUCT_BY_SLUG_QUERY, { slug }, { next: { revalidate: 60, tags: ['product'] } })
    return res || MOCK_PRODUCTS.find((p) => p.slug === slug) || null
  } catch {
    return MOCK_PRODUCTS.find((p) => p.slug === slug) || null
  }
}

export async function getProductSlugs(): Promise<string[]> {
  try {
    const res = await sanityClient.fetch(PRODUCT_SLUGS_QUERY)
    return res && res.length > 0 ? res : MOCK_PRODUCTS.map((p) => p.slug)
  } catch {
    return MOCK_PRODUCTS.map((p) => p.slug)
  }
}

export async function getProductsByKind(kind: string): Promise<Product[]> {
  try {
    const res = await sanityClient.fetch(PRODUCTS_BY_KIND_QUERY, { kind }, { next: { revalidate: 60, tags: ['product'] } })
    return res && res.length > 0 ? res : MOCK_PRODUCTS.filter((p) => p.kind === kind)
  } catch {
    return MOCK_PRODUCTS.filter((p) => p.kind === kind)
  }
}

export async function getCollection(slug: string) {
  return sanityClient.fetch(COLLECTION_BY_SLUG_QUERY, { slug }, { next: { revalidate: 60, tags: ['collection'] } })
}

export async function getSiteSettings() {
  return sanityClient.fetch(SITE_SETTINGS_QUERY, {}, { next: { revalidate: 300, tags: ['siteSettings'] } })
}

/** Hero slide document — matches the current heroSlide schema fields. */
export interface HeroSlide {
  _id: string
  backgroundImage: any
  mobileImage?: any
  overlayOpacity?: number
  textPosition?: 'left' | 'center' | 'right'
  mobileTextPosition?: 'top' | 'center' | 'bottom'
  eyebrow?: string
  headline: string
  tagline?: string
  ctaText?: string
  ctaLink: string
  secondaryLinkText?: string
  secondaryLink?: string
}

export async function getHeroSlides(): Promise<HeroSlide[]> {
  return sanityClient.fetch(HERO_SLIDES_QUERY, {}, { next: { revalidate: 300, tags: ['heroSlide'] } })
}

export interface HomePageData {
  gateVideoUrl?: string
  gateWordmark?: string
  gateTagline?: string
  gateMidText?: string
  gateEndText?: string
  introEyebrow?: string
  introHeadline?: string
  introBody?: string
  storyHeadline?: string
  storyBody?: any[]
  storyClosingLine?: string
  ctaHeadline?: string
  ctaBody?: string
  brandName?: string
  email?: string
  phone?: string
  address?: string
  instagram?: string
  freeShippingAbove?: number
}

export async function getHomePage(): Promise<HomePageData | null> {
  const { HOME_PAGE_QUERY } = await import('@/lib/sanity/queries')
  return sanityClient.fetch(HOME_PAGE_QUERY, {}, { next: { revalidate: 120, tags: ['homePage'] } })
}
