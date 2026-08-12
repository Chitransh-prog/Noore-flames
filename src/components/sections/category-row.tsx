import Link from 'next/link'
import ProductCard from '@/components/product-card'
import Reveal from '@/components/reveal'
import type { Product } from '@/lib/commerce/types'

export default function CategoryRow({
  eyebrow,
  title,
  blurb,
  href,
  products,
  dark = false,
}: {
  eyebrow: string
  title: string
  blurb: string
  href: string
  products: Product[]
  dark?: boolean
}) {
  if (!products.length) return null

  return (
    <section className={dark ? 'grain relative bg-charcoal py-24 text-ivory' : 'py-24'}>
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-gold">{eyebrow}</p>
          <h2 className="mt-3 text-fluid-2xl">{title}</h2>
          <p className={`mt-4 max-w-xl leading-relaxed ${dark ? 'text-ivory/65' : 'text-smoke'}`}>
            {blurb}
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-12 sm:gap-x-6 lg:grid-cols-4">
          {products.slice(0, 4).map((p, i) => (
            <Reveal key={p._id} delay={(i % 4) * 0.07}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12">
          <Link
            href={href}
            className={`inline-block border-b pb-1 ${dark ? 'border-gold/50' : 'border-gold'}`}
          >
            <span className={`eyebrow ${dark ? '!text-ivory' : '!text-charcoal'}`}>
              View all {title.toLowerCase()}
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
