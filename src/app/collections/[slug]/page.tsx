import { notFound } from 'next/navigation'
import ProductCard from '@/components/product-card'
import Reveal from '@/components/reveal'
import { getCollection } from '@/lib/commerce'
import type { Product } from '@/lib/commerce/types'

export const revalidate = 60

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const collection = await getCollection(slug)
  if (!collection) notFound()

  return (
    <section className="mx-auto max-w-7xl px-6 pt-40">
      <Reveal className="text-center">
        <p className="eyebrow">Collection</p>
        <h1 className="mt-3 text-5xl">{collection.title}</h1>
        {collection.intro && <p className="mx-auto mt-5 max-w-xl text-smoke">{collection.intro}</p>}
        <div className="rule-gold mx-auto mt-8 w-40" />
      </Reveal>

      <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-14 lg:grid-cols-3">
        {collection.products?.map((p: Product, i: number) => (
          <Reveal key={p._id} delay={i * 0.06}><ProductCard product={p} /></Reveal>
        ))}
      </div>
    </section>
  )
}
