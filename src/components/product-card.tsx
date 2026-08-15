import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { urlFor } from '@/lib/sanity/image'
import { inr } from '@/lib/utils'
import { fromPrice, totalStock, type Product } from '@/lib/commerce/types'
import WishlistButton from '@/components/wishlist-button'

export default function ProductCard({ product }: { product: Product }) {
  const price = fromPrice(product)
  const out = totalStock(product) <= 0

  return (
    <Link href={`/product/${product.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-lg)] bg-parchment">
        {product.images?.[0] && (
          <Image
            src={urlFor(product.images[0]).width(800).url()}
            alt={product.images[0].alt ?? product.title}
            fill
            sizes="(max-width: 768px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
        )}

        {/* pill label — top-left, on the image */}
        <span className="absolute left-4 top-4 rounded-full glass-dark px-4 py-1.5 text-xs font-medium text-ivory">
          {product.title}
        </span>

        {/* wishlist heart — top-right (unchanged) */}
        <WishlistButton product={product} className="absolute right-4 top-4 z-10" />

        {/* view button — bottom-right circle with arrow */}
        <span
          aria-hidden="true"
          className="absolute bottom-4 right-4 grid size-11 place-items-center rounded-full bg-ivory text-charcoal shadow-lg transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
        >
          <ArrowUpRight className="size-4" strokeWidth={1.75} />
        </span>

        {out && (
          <span className="absolute inset-x-0 bottom-0 bg-charcoal/85 py-2 text-center eyebrow !text-ivory">
            Sold Out
          </span>
        )}
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-3 px-1">
        <div className="min-w-0">
          <p className="eyebrow">{product.kind}</p>
          {product.tagline && (
            <p className="mt-1 truncate text-sm text-smoke">{product.tagline}</p>
          )}
        </div>
        <p className="shrink-0 text-sm tnum text-charcoal">
          {product.variants?.length > 1 ? 'From ' : ''}{inr(price)}
        </p>
      </div>
    </Link>
  )
}
