import type { ProductKind } from '@/lib/commerce/types'

export interface CollectionConfig {
  slug: string
  title: string
  intro: string
  kind?: ProductKind
  filter?: 'forWomen' | 'all'
  dark?: boolean
}

/**
 * Source of truth for collection routes. A Sanity `collection` document
 * with the same slug overrides title/intro/products, but the route works
 * either way — pages never 404 because someone forgot to create a doc.
 */
export const COLLECTIONS: CollectionConfig[] = [
  {
    slug: 'perfumes',
    title: 'The Perfumes',
    intro: 'Eau de parfums built on natural oils and given the time to settle properly.',
    kind: 'perfume',
  },
  {
    slug: 'attars',
    title: 'The Attars',
    intro: 'Alcohol-free oil perfumes in the traditional method. Concentrated, long-wearing, close to the skin.',
    kind: 'attar',
  },
  {
    slug: 'candles',
    title: 'The Candles',
    intro: 'Hand-poured in small batches, each carrying a line worth keeping.',
    kind: 'candle',
    dark: true,
  },
  {
    slug: 'for-her',
    title: 'For Her',
    intro: 'Fragrances that complement presence rather than announce it.',
    filter: 'forWomen',
  },
  {
    slug: 'all',
    title: 'Everything',
    intro: 'The complete house — perfumes, attars and candles.',
    filter: 'all',
  },
]

export const getCollectionConfig = (slug: string) =>
  COLLECTIONS.find((c) => c.slug === slug)
