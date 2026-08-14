import Image from 'next/image'
import Link from 'next/link'
import { urlFor } from '@/lib/sanity/image'
import { inr } from '@/lib/utils'
import { fromPrice, totalStock, type Product } from '@/lib/commerce/types'
import WishlistButton from '@/components/wishlist-button'
import QuickAdd from '@/components/quick-add'

export default function ProductCard({ product }: { product: Product }) {
  const price = fromPrice(product)
  const out = totalStock(product) <= 0
  const hasHover = product.images?.length > 1

  return (
    <Link href={`/product/${product.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-parchment">
        {product.images?.[0] && (
          <Image
            src={urlFor(product.images[0]).width(800).url()}
            alt={product.images[0].alt ?? product.title}
            fill
            sizes="(max-width: 768px) 50vw, 33vw"
            className="object-cover transition-all duration-[900ms] ease-out
                       group-hover:scale-105 group-hover:opacity-0"
          />
        )}
        {hasHover && (
          <Image
            src={urlFor(product.images[1]).width(800).url()}
            alt=""
            fill
            sizes="(max-width: 768px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out
           group-hover:scale-110"
          />
        )}
        <WishlistButton product={product} className="absolute right-3 top-3 z-10" />

        {product.badge && !out && (
          <span className="eyebrow absolute left-4 top-4 bg-ivory/90 px-3 py-1 !text-charcoal">
            {product.badge}
          </span>
        )}
        {!out && <QuickAdd product={product} />}

        {out && (
          <span className="eyebrow absolute inset-x-0 bottom-0 bg-charcoal/85 py-2 text-center !text-ivory">
            Sold Out
          </span>
        )}
      </div>
      <div className="mt-4 text-center">
        <p className="eyebrow">{product.kind}</p>
        <h3 className="display mt-1 text-fluid-lg">{product.title}</h3>
        <p className="mt-1 text-sm text-smoke">
          {product.variants?.length > 1 ? 'From ' : ''}{inr(price)}
        </p>
      </div>
    </Link>
  )
}
