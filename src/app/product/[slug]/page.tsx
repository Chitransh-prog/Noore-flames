import { notFound } from 'next/navigation'
import Image from 'next/image'
import { PortableText } from 'next-sanity'
import ProductViewer from '@/components/product-viewer'
import AddToCart from '@/components/add-to-cart'
import ProductCard from '@/components/product-card'
import ProductDetails from '@/components/product-details'
import Reveal from '@/components/reveal'
import { getProduct, getProductSlugs } from '@/lib/commerce'
import { urlFor } from '@/lib/sanity/image'
import { fromPrice } from '@/lib/commerce/types'

export const revalidate = 60

export async function generateStaticParams() {
  const slugs = await getProductSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = await getProduct(slug)
  if (!product) return { title: 'Product' }
  return {
    title: product.title,
    description: product.tagline,
    openGraph: {
      title: product.title,
      description: product.tagline,
      images: product.images?.[0]
        ? [urlFor(product.images[0]).width(1200).height(630).url()]
        : undefined,
    },
  }
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = await getProduct(slug)
  if (!product) notFound()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: product.tagline,
    image: product.images?.map((i) => urlFor(i).width(1200).url()),
    brand: { '@type': 'Brand', name: 'Noor-e-Flames' },
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'INR',
      lowPrice: fromPrice(product),
      offerCount: product.variants?.length ?? 1,
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="mx-auto grid max-w-7xl gap-12 px-6 pt-36 lg:grid-cols-2 lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:h-fit">
          <div className="bg-parchment">
            <ProductViewer
              kind={product.kind}
              accent={product.accentColor}
              quote={product.candleQuote}
              modelUrl={product.model3dUrl}
            />
          </div>
          {product.images?.length > 1 && (
            <div className="mt-4 grid grid-cols-4 gap-3">
              {product.images.slice(0, 4).map((img, i) => (
                <div key={i} className="relative aspect-square bg-parchment">
                  <Image
                    src={urlFor(img).width(400).url()}
                    alt={img.alt ?? ''}
                    fill
                    sizes="15vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="pt-2">
          {product.badge && <p className="eyebrow text-gold">{product.badge}</p>}
          <p className="eyebrow mt-1">
            {product.kind}
            {product.forWomen ? ' · For Her' : ''}
          </p>
          <h1 className="mt-3 text-fluid-3xl">{product.title}</h1>
          {product.tagline && (
            <p className="display mt-3 text-fluid-lg italic text-smoke">{product.tagline}</p>
          )}

          <div className="rule-gold my-7" />

          {product.description && (
            <div className="space-y-4 leading-relaxed text-smoke">
              <PortableText value={product.description} />
            </div>
          )}

          {product.candleQuote && (
            <blockquote className="my-8 border-l-2 border-gold pl-5">
              <p className="display text-fluid-lg">&ldquo;{product.candleQuote}&rdquo;</p>
              <span className="eyebrow mt-2 block">Printed on the jar</span>
            </blockquote>
          )}

          {product.notes && (
            <div className="mt-9 grid grid-cols-3 gap-5">
              {(['top', 'heart', 'base'] as const).map((k) =>
                product.notes?.[k]?.length ? (
                  <div key={k}>
                    <p className="eyebrow text-gold">{k} Notes</p>
                    <p className="mt-2 text-sm leading-relaxed text-smoke">
                      {product.notes[k]!.join(', ')}
                    </p>
                  </div>
                ) : null,
              )}
            </div>
          )}

          <AddToCart product={product} />

          <ProductDetails product={product} />
        </div>
      </section>

      {!!product.related?.length && (
        <section className="mx-auto max-w-7xl px-6 py-28">
          <Reveal className="text-center">
            <p className="eyebrow">You may also love</p>
            <div className="rule-gold mx-auto mt-5 w-32" />
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-6 lg:grid-cols-3">
            {product.related.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </section>
      )}
    </>
  )
}
