'use client'

import { useState } from 'react'
import { useCart } from '@/lib/cart-store'
import { cn } from '@/lib/utils'
import type { Product } from '@/lib/commerce/types'

/** Appears on card hover — adds the default size without leaving the grid. */
export default function QuickAdd({ product }: { product: Product }) {
  const [added, setAdded] = useState(false)
  const add = useCart((s) => s.add)
  const v = product.variants?.[0]
  if (!v || v.stock <= 0) return null

  return (
    <button
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        add({
          productId: product._id,
          variantKey: v._key,
          variantLabel: v.label,
          slug: product.slug,
          title: product.title,
          price: v.price,
          qty: 1,
          image: product.images?.[0],
        })
        setAdded(true)
        setTimeout(() => setAdded(false), 1600)
      }}
      className={cn(
        'absolute inset-x-3 bottom-3 z-10 border border-gold bg-ivory/95 py-2.5 backdrop-blur-sm',
        'opacity-0 transition-all duration-300 group-hover:opacity-100 hover:bg-gold/15',
        'focus-visible:opacity-100',
        // always visible on touch, where hover never fires
        '[@media(pointer:coarse)]:opacity-100',
      )}
    >
      <span className="eyebrow">{added ? 'Added ✓' : 'Quick add'}</span>
    </button>
  )
}
