import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { urlFor } from '@/lib/sanity/image'
import type { Product } from '@/lib/commerce/types'

/** Two large tap tiles — For Her / For Him — mirroring Rebel Scents' block. */
export default function AudienceDuo({ products }: { products: Product[] }) {
  const her = products.find((p) => p.forWomen && p.images?.[0])
  const him = products.find((p) => !p.forWomen && p.images?.[0])
  if (!her || !him) return null

  const tiles = [
    { title: 'Women', href: '/collections/for-her', product: her },
    { title: 'Unisex', href: '/collections/all', product: him },
  ]

  return (
    <section className="mx-auto max-w-7xl px-6 py-4">
      <div className="grid gap-4 md:grid-cols-2">
        {tiles.map((t) => (
          <Link
            key={t.title}
            href={t.href}
            className="group relative block aspect-[3/2] overflow-hidden bg-charcoal md:aspect-[16/10]"
          >
            <Image
              src={urlFor(t.product.images[0]).width(1400).url()}
              alt={t.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover opacity-70 transition-all duration-700 group-hover:scale-105 group-hover:opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-charcoal/70 via-transparent to-transparent" />

            <span
              aria-hidden="true"
              className="absolute left-6 top-1/2 -translate-y-1/2 rounded-full bg-charcoal/50 px-8 py-3 backdrop-blur-sm md:px-10 md:py-4"
            >
              <em className="script text-fluid-2xl !text-ivory md:text-fluid-3xl">{t.title}</em>
            </span>

            <span className="absolute bottom-5 right-5 grid size-10 place-items-center rounded-full bg-ivory transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">
              <ArrowUpRight className="size-4 text-charcoal" strokeWidth={1.5} />
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
