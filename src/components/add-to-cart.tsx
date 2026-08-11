'use client'

import { useState } from 'react'
import { useCart } from '@/lib/cart-store'
import type { Product } from '@/lib/commerce/types'

export default function AddToCart({ product }: { product: Product }) {
  const [qty, setQty] = useState(1)
  const add = useCart((s) => s.add)
  const soldOut = product.stock <= 0

  return (
    <div className="mt-8 flex flex-col gap-4 sm:flex-row">
      <div className="flex items-center border border-gold/30">
        <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-4 py-3" aria-label="Decrease">–</button>
        <span className="w-10 text-center text-sm">{qty}</span>
        <button onClick={() => setQty((q) => q + 1)} className="px-4 py-3" aria-label="Increase">+</button>
      </div>
      <button
        disabled={soldOut}
        onClick={() =>
          add({
            productId: product._id,
            slug: product.slug,
            title: product.title,
            price: product.price,
            qty,
            image: product.images?.[0],
          })
        }
        className="flex-1 bg-charcoal px-10 py-4 text-ivory transition-colors hover:bg-gold disabled:cursor-not-allowed disabled:opacity-40"
      >
        <span className="eyebrow !text-ivory">{soldOut ? 'Sold Out' : 'Add to Bag'}</span>
      </button>
    </div>
  )
}
