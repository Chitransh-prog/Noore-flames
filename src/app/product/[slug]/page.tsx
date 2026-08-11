import { notFound } from 'next/navigation'
import Image from 'next/image'
import { PortableText } from 'next-sanity'
import ProductViewer from '@/components/product-viewer'
import AddToCart from '@/components/add-to-cart'
import ProductCard from '@/components/product-card'
import Reveal from '@/components/reveal'
import { getProduct, getProductSlugs } from '@/lib/commerce'
import { urlFor } from '@/lib/sanity/image'
import { inr } from '@/lib/utils'

export const revalidate = 60

export async function generateStaticParams() {
  const slugs = await getProductSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = await getProduct(slug)
  return { title: product?.title ?? 'Product', description: product?.tagline }
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = await getProduct(slug)
  if (!product) notFound()

  return (
    <>
      <section className="mx-auto grid max-w-7xl gap-16 px-6 pt-36 lg:grid-cols-2">
        <div className="lg:sticky lg:top-32 lg:h-fit">
          <div className="bg-parchment">
            <ProductViewer
              kind={product.kind}
              accent={product.accentColor}
              quote={product.candleQuote}
              modelUrl={product.model3dUrl}
            />
          </div>
          <div className="mt-4 grid grid-cols-4 gap-3">
            {product.images?.slice(0, 4).map((img, i) => (
              <div key={i} className="relative aspect-square bg-parchment">
                <Image src={urlFor(img).width(400).url()} alt="" fill className="object-cover" />
              </div>
            ))}
          </div>
        </div>

        <div className="pt-4">
          <p className="eyebrow">{product.kind}{product.forWomen ? ' · For Her' : ''}</p>
          <h1 className="mt-3 text-5xl">{product.title}</h1>
          {product.tagline && <p className="mt-3 text-smoke italic">{product.tagline}</p>}

          <p className="mt-6 text-2xl">
            {inr(product.price)}
            {product.compareAtPrice && (
              <span className="ml-3 text-base text-smoke line-through">{inr(product.compareAtPrice)}</span>
            )}
          </p>

          <div className="rule-gold my-8" />

          {product.description && (
            <div className="prose-sm space-y-4 leading-relaxed text-smoke">
              <PortableText value={product.description} />
            </div>
          )}

          {product.candleQuote && (
            <blockquote className="my-8 border-l-2 border-gold pl-5 display text-xl">
              &ldquo;{product.candleQuote}&rdquo;
            </blockquote>
          )}

          {product.notes && (
            <div className="mt-10 grid grid-cols-3 gap-6">
              {(['top', 'heart', 'base'] as const).map((k) =>
                product.notes?.[k]?.length ? (
                  <div key={k}>
                    <p className="eyebrow text-gold">{k} Notes</p>
                    <p className="mt-2 text-sm text-smoke">{product.notes[k]!.join(', ')}</p>
                  </div>
                ) : null,
              )}
            </div>
          )}

          <AddToCart product={product} />

          <p className="mt-6 text-xs text-smoke">
            Free shipping across India above ₹999 · Dispatched in 2–3 business days
          </p>
        </div>
      </section>

      {!!product.related?.length && (
        <section className="mx-auto max-w-7xl px-6 py-28">
          <Reveal className="text-center">
            <p className="eyebrow">You may also love</p>
            <div className="rule-gold mx-auto mt-5 w-32" />
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-6 lg:grid-cols-3">
            {product.related.map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
        </section>
      )}
    </>
  )
}
