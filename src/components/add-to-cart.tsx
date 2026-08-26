'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Minus, Plus, MessageCircle, ShoppingBag, Zap } from 'lucide-react'
import { useCart } from '@/lib/cart-store'
import { inr, cn } from '@/lib/utils'
import type { Product } from '@/lib/commerce/types'

export default function AddToCart({ product }: { product: Product }) {
  const router = useRouter()
  const variants = product.variants ?? []
  const [variantKey, setVariantKey] = useState(variants[0]?._key)
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const add = useCart((s) => s.add)

  const variant = variants.find((v) => v._key === variantKey) ?? variants[0]
  if (!variant) return <p className="mt-8 text-sm text-[#7A6F5E]">Product variant unavailable.</p>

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

  function handleBuyNow() {
    handleAdd()
    router.push('/checkout')
  }

  const whatsappMessage = encodeURIComponent(
    `Hello NOOR-E-FLAMES Atelier,\nI would like to order:\n- Product: ${product.title}\n- Size/Variant: ${variant.label}\n- Quantity: ${qty}\n- Total Price: ${inr(variant.price * qty)}\nLink: https://nooreflames.com/product/${product.slug}`
  )

  return (
    <div className="mt-8">
      <div className="flex flex-wrap items-baseline gap-4">
        <p className="display text-3xl font-semibold text-[#181716] tnum">
          {inr(variant.price)}
          {variant.compareAtPrice && variant.compareAtPrice > variant.price && (
            <span className="ml-3 text-lg text-[#7A6F5E] line-through font-normal">
              {inr(variant.compareAtPrice)}
            </span>
          )}
        </p>
        <span className="eyebrow !text-[#7D5C1A]">Inclusive of all taxes & free shipping above ₹999</span>
      </div>

      {variants.length > 1 && (
        <div className="mt-6">
          <p className="eyebrow !text-[#7D5C1A]">Select Size / Variant</p>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {variants.map((v) => (
              <button
                key={v._key}
                onClick={() => { setVariantKey(v._key); setQty(1) }}
                disabled={v.stock <= 0}
                className={cn(
                  'rounded-lg border px-5 py-3 text-xs font-semibold tracking-wider uppercase transition-all',
                  v._key === variantKey
                    ? 'border-[#A98950] bg-[#181716] text-[#F7F4EE] shadow'
                    : 'border-[#C8AE7A]/40 bg-white text-[#181716] hover:border-[#A98950]',
                  v.stock <= 0 && 'cursor-not-allowed line-through opacity-40',
                )}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Quantity & Cart Actions */}
      <div className="mt-6 flex flex-col gap-3">
        <div className="flex items-center gap-3">
          {/* Quantity Selector */}
          <div className="flex items-center rounded-lg border border-[#C8AE7A]/40 bg-white">
            <button
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              disabled={qty <= 1}
              aria-label="Decrease quantity"
              className="px-4 py-3.5 text-[#181716] disabled:opacity-30"
            >
              <Minus className="size-4" strokeWidth={1.5} />
            </button>
            <span className="w-10 text-center text-sm font-semibold tabular-nums text-[#181716]" aria-live="polite">
              {qty}
            </span>
            <button
              onClick={() => setQty((q) => Math.min(maxQty, q + 1))}
              disabled={qty >= maxQty}
              aria-label="Increase quantity"
              className="px-4 py-3.5 text-[#181716] disabled:opacity-30"
            >
              <Plus className="size-4" strokeWidth={1.5} />
            </button>
          </div>

          {/* Add to Bag Button */}
          <button
            disabled={soldOut}
            onClick={handleAdd}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#181716] px-8 py-3.5 text-xs font-semibold tracking-[0.2em] text-[#F7F4EE] uppercase transition-colors hover:bg-[#A98950] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ShoppingBag className="size-4" />
            <span>{soldOut ? 'Sold Out' : added ? 'Added to Bag ✓' : `Add to Bag — ${inr(variant.price * qty)}`}</span>
          </button>
        </div>

        {/* Buy Now & WhatsApp Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            disabled={soldOut}
            onClick={handleBuyNow}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#C8AE7A] px-6 py-3.5 text-xs font-semibold tracking-[0.2em] text-[#181716] uppercase transition-colors hover:bg-[#D4AA50] disabled:opacity-40"
          >
            <Zap className="size-4" />
            <span>BUY NOW</span>
          </button>

          <a
            href={`https://wa.me/919876543210?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#25D366] bg-white px-6 py-3.5 text-xs font-semibold tracking-[0.15em] text-[#128C7E] uppercase transition-colors hover:bg-[#25D366] hover:text-white"
          >
            <MessageCircle className="size-4" />
            <span>ORDER ON WHATSAPP</span>
          </a>
        </div>
      </div>

      {lowStock && (
        <p className="mt-3 text-xs font-medium text-[#A98950]">Only {variant.stock} left in stock for this size.</p>
      )}
    </div>
  )
}
