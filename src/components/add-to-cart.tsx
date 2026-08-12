'use client'

import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { useCart } from '@/lib/cart-store'
import { inr, cn } from '@/lib/utils'
import type { Product } from '@/lib/commerce/types'

export default function AddToCart({ product }: { product: Product }) {
  const variants = product.variants ?? []
  const [variantKey, setVariantKey] = useState(variants[0]?._key)
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const add = useCart((s) => s.add)

  const variant = variants.find((v) => v._key === variantKey) ?? variants[0]
  if (!variant) return <p className="mt-8 text-sm text-smoke">Unavailable.</p>

  const soldOut = variant.stock <= 0
  const lowStock = variant.stock > 0 && variant.stock <= 5
  const maxQty = Math.min(variant.stock, 10)

  function handleAdd() {
    add({
      productId: product._id,
      variantKey: variant._key,
      variantLabel: variant.label,
      slug: product.slug,
      title: product.title,
      price: variant.price,
      qty,
      image: product.images?.[0],
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  return (
    <div className="mt-8">
      <div className="flex flex-wrap items-baseline gap-4">
        <p className="display text-fluid-xl tnum">
          {inr(variant.price)}
        {variant.compareAtPrice && variant.compareAtPrice > variant.price && (
          <span className="ml-3 text-base text-smoke line-through">
            {inr(variant.compareAtPrice)}
          </span>
          )}
        </p>
        <span className="eyebrow !text-smoke">Inclusive of all taxes</span>
      </div>

      {variants.length > 1 && (
        <div className="mt-6">
          <p className="eyebrow">Size</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {variants.map((v) => (
              <button
                key={v._key}
                onClick={() => { setVariantKey(v._key); setQty(1) }}
                disabled={v.stock <= 0}
                className={cn(
                  'border px-5 py-3 text-sm transition-colors',
                  v._key === variantKey
                    ? 'border-gold bg-gold/10 text-charcoal'
                    : 'border-gold/25 text-smoke hover:border-gold/60',
                  v.stock <= 0 && 'cursor-not-allowed line-through opacity-40',
                )}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <div className="flex items-center border border-gold/30">
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            disabled={qty <= 1}
            aria-label="Decrease quantity"
            className="px-4 py-4 disabled:opacity-30"
          >
            <Minus className="size-4" strokeWidth={1.5} />
          </button>
          <span className="w-12 text-center text-sm tabular-nums" aria-live="polite">{qty}</span>
          <button
            onClick={() => setQty((q) => Math.min(maxQty, q + 1))}
            disabled={qty >= maxQty}
            aria-label="Increase quantity"
            className="px-4 py-4 disabled:opacity-30"
          >
            <Plus className="size-4" strokeWidth={1.5} />
          </button>
        </div>

        <button
          disabled={soldOut}
          onClick={handleAdd}
          className="flex-1 bg-charcoal px-10 py-4 text-ivory transition-colors hover:bg-gold
                     disabled:cursor-not-allowed disabled:opacity-40"
        >
          <span className="eyebrow !text-ivory">
            {soldOut ? 'Sold Out' : added ? 'Added ✓' : `Add to Bag — ${inr(variant.price * qty)}`}
          </span>
        </button>
      </div>

      {lowStock && (
        <p className="mt-3 text-sm text-gold">Only {variant.stock} left in this size.</p>
      )}
      <p className="mt-5 text-xs text-smoke">
        Free shipping across India above ₹999 · Dispatched in 2–3 business days
      </p>
    </div>
  )
}
