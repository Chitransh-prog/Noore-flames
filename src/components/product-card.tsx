import Image from 'next/image'
import Link from 'next/link'
import { urlFor } from '@/lib/sanity/image'
import { inr } from '@/lib/utils'
import type { Product } from '@/lib/commerce/types'

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/product/${product.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-parchment">
        {product.images?.[0] && (
          <Image
            src={urlFor(product.images[0]).width(800).url()}
            alt={product.title}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
          />
        )}
        <div className="absolute inset-0 bg-charcoal/0 transition-colors duration-500 group-hover:bg-charcoal/5" />
      </div>
      <div className="mt-4 text-center">
        <p className="eyebrow">{product.kind}</p>
        <h3 className="display mt-1 text-xl">{product.title}</h3>
        <p className="mt-1 text-sm text-smoke">
          {inr(product.price)}
          {product.sizeMl ? ` · ${product.sizeMl}ml` : ''}
        </p>
      </div>
    </Link>
  )
}
