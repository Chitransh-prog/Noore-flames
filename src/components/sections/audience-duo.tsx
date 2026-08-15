import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { urlFor } from '@/lib/sanity/image'
import type { Product } from '@/lib/commerce/types'

export default function AudienceDuo({ products }: { products: Product[] }) {
  const her = products.find((p) => p.forWomen && p.images?.[0])
  const him = products.find((p) => !p.forWomen && p.images?.[0])
  if (!her || !him) return null

  const tiles = [
    { title: 'Women', href: '/collections/for-her', product: her },
    { title: 'Unisex', href: '/collections/all', product: him },
  ]

  return (
    <section className="mx-auto max-w-7xl px-6 py-6">
      <div className="grid gap-5 md:grid-cols-2">
        {tiles.map((t) => (
          <Link
            key={t.title}
            href={t.href}
            className="group relative block aspect-[3/2] overflow-hidden rounded-[var(--radius-lg)] bg-charcoal md:aspect-[16/10]"
          >
            <Image
              src={urlFor(t.product.images[0]).width(1400).url()}
              alt={t.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />

            {/* pill label — left, vertically centred */}
            <span className="absolute left-6 top-1/2 -translate-y-1/2 rounded-full glass-dark px-8 py-3.5 md:px-10 md:py-4">
              <em className="script text-fluid-2xl !text-ivory md:text-fluid-3xl">{t.title}</em>
            </span>

            {/* view button — bottom-right */}
            <span className="absolute bottom-5 right-5 grid size-11 place-items-center rounded-full bg-ivory text-charcoal shadow-lg transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">
              <ArrowUpRight className="size-4" strokeWidth={1.75} />
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
