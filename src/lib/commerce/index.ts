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

export async function getAllProducts(): Promise<Product[]> {
  return sanityClient.fetch(ALL_PRODUCTS_QUERY, {}, { next: { revalidate: 60, tags: ['product'] } })
}

export async function getFeaturedProducts(): Promise<Product[]> {
  return sanityClient.fetch(FEATURED_PRODUCTS_QUERY, {}, { next: { revalidate: 60, tags: ['product'] } })
}

export async function getProduct(slug: string): Promise<Product | null> {
  return sanityClient.fetch(PRODUCT_BY_SLUG_QUERY, { slug }, { next: { revalidate: 60, tags: ['product'] } })
}

export async function getProductSlugs(): Promise<string[]> {
  return sanityClient.fetch(PRODUCT_SLUGS_QUERY)
}

export async function getProductsByKind(kind: string): Promise<Product[]> {
  return sanityClient.fetch(PRODUCTS_BY_KIND_QUERY, { kind }, { next: { revalidate: 60, tags: ['product'] } })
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