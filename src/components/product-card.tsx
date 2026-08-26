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
  const mainImg = product.images?.[0]
  const hoverImg = product.images?.[1] || mainImg

  return (
    <Link href={`/product/${product.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-lg)] bg-[#E8DFCF]/50">
        {mainImg && (
          <Image
            src={urlFor(mainImg).width(800).url()}
            alt={mainImg.alt ?? product.title}
            fill
            sizes="(max-width: 768px) 50vw, 33vw"
            className={`object-cover transition-all duration-700 ease-out group-hover:scale-105 ${
              hoverImg !== mainImg ? 'group-hover:opacity-0' : ''
            }`}
          />
        )}

        {hoverImg && hoverImg !== mainImg && (
          <Image
            src={urlFor(hoverImg).width(800).url()}
            alt={hoverImg.alt ?? product.title}
            fill
            sizes="(max-width: 768px) 50vw, 33vw"
            className="object-cover opacity-0 transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-100"
          />
        )}

        {/* Badge pill */}
        {product.badge && (
          <span className="absolute left-3.5 top-3.5 rounded-full bg-[#181716]/75 backdrop-blur-md px-3 py-1 text-[10px] font-medium tracking-[0.2em] uppercase text-[#F7F4EE]">
            {product.badge}
          </span>
        )}

        {/* Wishlist Button */}
        <WishlistButton product={product} className="absolute right-3.5 top-3.5 z-10" />

        {/* Quick View Hover Bar */}
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#181716]/90 via-[#181716]/60 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="text-xs font-semibold tracking-[0.22em] text-[#F7F4EE] uppercase">
            QUICK VIEW
          </span>
          <span className="grid size-8 place-items-center rounded-full bg-[#C8AE7A] text-[#181716]">
            <ArrowUpRight className="size-4" strokeWidth={2} />
          </span>
        </div>

        {out && (
          <span className="absolute inset-x-0 bottom-0 bg-[#181716]/90 py-2.5 text-center eyebrow !text-[#F7F4EE]">
            Sold Out
          </span>
        )}
      </div>

      <div className="mt-4 flex flex-col gap-1 px-0.5">
        <p className="eyebrow !text-[#7D5C1A]">{product.kind}</p>
        <h3 className="display text-lg text-[#181716] group-hover:text-[#A98950] transition-colors">
          {product.title}
        </h3>
        <p className="text-sm font-semibold tnum text-[#181716]">
          {product.variants?.length > 1 ? 'From ' : ''}{inr(price)}
        </p>
      </div>
    </Link>
  )
}
