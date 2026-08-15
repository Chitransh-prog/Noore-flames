'use client'

import { useState, useMemo } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart } from 'lucide-react'
import { urlFor } from '@/lib/sanity/image'
import { inr } from '@/lib/utils'
import { fromPrice, type Product, type ProductKind } from '@/lib/commerce/types'
import { useWishlist } from '@/lib/wishlist-store'

const TABS: { label: string; kind: ProductKind | 'all' | 'women' }[] = [
  { label: 'Perfumes', kind: 'perfume' },
  { label: 'Attars', kind: 'attar' },
  { label: 'Candles', kind: 'candle' },
  { label: 'For Her', kind: 'women' },
  { label: 'Everything', kind: 'all' },
]

export default function BestCollection({ products }: { products: Product[] }) {
  const [active, setActive] = useState<typeof TABS[number]['kind']>('perfume')
  const wl = useWishlist((s) => s.items)
  const toggle = useWishlist((s) => s.toggle)

  const shown = useMemo(() => {
    if (active === 'all') return products.slice(0, 8)
    if (active === 'women') return products.filter((p) => p.forWomen).slice(0, 8)
    return products.filter((p) => p.kind === active).slice(0, 8)
  }, [active, products])

  if (!products.length) return null

  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="text-fluid-2xl">
          Our best <em className="script text-fluid-2xl">collection</em>
        </h2>
        <Link
          href="/collections/all"
          className="rounded-full bg-gold px-4 py-1.5 text-xs font-medium text-ivory hover:bg-gold-deep"
        >
          View all →
        </Link>
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-[190px_1fr] md:gap-12">
        {/* tabs — vertical on desktop, horizontal-scroll on mobile */}
        <div
          role="tablist"
          className="flex gap-2 overflow-x-auto pb-1 md:flex-col md:overflow-visible"
        >
          {TABS.map((t) => (
            <button
              key={t.kind}
              role="tab"
              aria-selected={active === t.kind}
              onClick={() => setActive(t.kind)}
              className={`shrink-0 whitespace-nowrap px-5 py-3 text-left text-sm transition-colors md:px-6 ${
                active === t.kind
                  ? 'bg-gold/15 font-medium text-charcoal'
                  : 'text-smoke hover:bg-parchment'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* grid */}
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {shown.map((p) => {
              const saved = wl.some((i) => i.productId === p._id)
              const v = p.variants?.[0]
              return (
                <motion.div
                  key={p._id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35 }}
                >
                  <Link href={`/product/${p.slug}`} className="group block">
                    <div className="relative aspect-square overflow-hidden rounded-[var(--radius-lg)] bg-parchment">
                      {p.images?.[0] && (
                        <Image
                          src={urlFor(p.images[0]).width(600).url()}
                          alt={p.images[0].alt ?? p.title}
                          fill
                          sizes="(max-width: 768px) 50vw, 25vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      )}
                      <button
                        onClick={(e) => {
                          e.preventDefault(); e.stopPropagation()
                          if (!v) return
                          toggle({
                            productId: p._id, slug: p.slug, title: p.title, kind: p.kind,
                            price: v.price, variantKey: v._key, variantLabel: v.label,
                            image: p.images?.[0], inStock: v.stock > 0,
                          })
                        }}
                        aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
                        className="absolute right-3 top-3 grid size-9 place-items-center rounded-full shadow-md bg-ivory/90 hover:bg-ivory"
                      >
                        <Heart className={`size-4 ${saved ? 'fill-gold text-gold' : 'text-charcoal'}`} strokeWidth={1.5} />
                      </button>
                    </div>
                    <div className="mt-3 flex items-baseline justify-between gap-2">
                      <p className="truncate text-sm text-smoke">
                        {p.title}
                        {v?.label && <span className="text-xs"> · {v.label}</span>}
                      </p>
                      <p className="shrink-0 text-sm tnum text-charcoal">{inr(fromPrice(p))}</p>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
