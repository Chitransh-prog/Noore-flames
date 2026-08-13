import Image from 'next/image'
import Link from 'next/link'
import { urlFor } from '@/lib/sanity/image'
import Reveal from '@/components/reveal'
import type { Product } from '@/lib/commerce/types'

export default function Gifting({ products }: { products: Product[] }) {
  const feature = products.find((p) => p.badge === 'New') ?? products.find((p) => p.featured) ?? products[0]
  if (!feature?.images?.[0]) return null

  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="grid gap-8 md:grid-cols-5 md:gap-10">
        <Reveal className="md:col-span-3">
          <div className="relative aspect-[4/3] overflow-hidden bg-parchment md:aspect-[5/4]">
            <Image
              src={urlFor(feature.images[0]).width(1600).url()}
              alt={feature.images[0].alt ?? feature.title}
              fill
              sizes="(max-width: 768px) 100vw, 60vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-charcoal/20" />
            <div className="absolute inset-x-8 top-8">
              <p className="display text-fluid-2xl italic text-ivory">The art of giving</p>
            </div>
            <div className="absolute inset-x-8 bottom-8 max-w-sm text-ivory">
              <p className="text-sm leading-relaxed text-ivory/85">
                Every piece arrives in gold-foiled packaging, ready to gift.
              </p>
              <Link href="/collections/for-her" className="mt-4 inline-block border-b border-gold pb-0.5">
                <span className="eyebrow !text-ivory">Shop gift sets</span>
              </Link>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="md:col-span-2">
          <div className="flex h-full flex-col justify-center">
            <p className="eyebrow">Gifting, done right</p>
            <h3 className="display mt-3 text-fluid-2xl leading-tight">
              Transform their journey with something remembered.
            </h3>
            <p className="mt-6 leading-relaxed text-smoke">
              For weddings, Diwali, or the kind of thank-you that deserves more than a card.
            </p>
            <p className="mt-4 text-sm text-smoke">
              Free shipping across India. Handwritten note on request.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}