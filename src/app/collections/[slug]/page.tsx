import { notFound } from 'next/navigation'
import CollectionHero from '@/components/collections/collection-hero'
import ProductCard from '@/components/product-card'
import Reveal from '@/components/reveal'
import { getAllProducts, getCollection } from '@/lib/commerce'
import { COLLECTIONS, getCollectionConfig } from '@/lib/collections-config'
import type { Product } from '@/lib/commerce/types'

export const revalidate = 60

export function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const config = getCollectionConfig(slug)
  return { title: config?.title ?? 'Collection', description: config?.intro }
}

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const config = getCollectionConfig(slug)
  if (!config) notFound()

  // A curated Sanity collection wins; otherwise derive from all products.
  const [curated, all] = await Promise.all([
    getCollection(slug).catch(() => null),
    getAllProducts().catch(() => [] as Product[]),
  ])

  let products: Product[] = curated?.products?.length ? curated.products : []

  if (!products.length) {
    products = all.filter((p) => {
      if (config.kind) return p.kind === config.kind
      if (config.filter === 'forWomen') return p.forWomen
      return true
    })
  }

  const title = curated?.title ?? config.title
  const intro = curated?.intro ?? config.intro

  return (
    <>
      <CollectionHero kind={config.kind} title={title} intro={intro} dark={config.dark} />

      <section className="mx-auto max-w-7xl px-6 py-20">
        {products.length === 0 ? (
          <div className="py-24 text-center">
            <p className="text-sm text-smoke">
              No products in this collection yet.
            </p>
            <p className="mt-2 text-xs text-smoke/70">
              {all.length === 0
                ? 'The catalogue is empty — add products in /studio.'
                : `${all.length} products exist, but none match "${config.kind ?? config.filter}".`}
            </p>
          </div>
        ) : (
          <>
            <p className="eyebrow mb-10">{products.length} products</p>
            <div className="grid grid-cols-2 gap-x-6 gap-y-14 lg:grid-cols-3">
              {products.map((p, i) => (
                <Reveal key={p._id} delay={(i % 3) * 0.08}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          </>
        )}
      </section>
    </>
  )
}
