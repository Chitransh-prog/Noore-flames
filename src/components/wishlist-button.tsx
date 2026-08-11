'use client'

import { useEffect, useState } from 'react'
import { Heart } from 'lucide-react'
import { motion } from 'framer-motion'
import { useWishlist } from '@/lib/wishlist-store'
import { cn } from '@/lib/utils'
import type { Product } from '@/lib/commerce/types'

export default function WishlistButton({
  product,
  variant = 'icon',
  className,
}: {
  product: Product
  variant?: 'icon' | 'full'
  className?: string
}) {
  const [mounted, setMounted] = useState(false)
  const toggle = useWishlist((s) => s.toggle)
  const items = useWishlist((s) => s.items)

  useEffect(() => setMounted(true), [])
  const saved = mounted && items.some((i) => i.productId === product._id)

  const v = product.variants?.[0]

  function handleClick(e: React.MouseEvent) {
    e.preventDefault()
    e.stopPropagation()
    if (!v) return
    toggle({
      productId: product._id,
      slug: product.slug,
      title: product.title,
      kind: product.kind,
      price: v.price,
      variantKey: v._key,
      variantLabel: v.label,
      image: product.images?.[0],
      inStock: v.stock > 0,
    })
  }

  if (variant === 'full') {
    return (
      <button
        onClick={handleClick}
        aria-pressed={saved}
        className={cn(
          'flex items-center justify-center gap-2 border px-6 py-4 transition-colors',
          saved ? 'border-gold bg-gold/10' : 'border-gold/30 hover:border-gold/70',
          className,
        )}
      >
        <Heart
          className={cn('size-4 transition-colors', saved && 'fill-gold text-gold')}
          strokeWidth={1.5}
        />
        <span className="eyebrow !text-charcoal">
          {saved ? 'Saved' : 'Add to Wishlist'}
        </span>
      </button>
    )
  }

  return (
    <motion.button
      onClick={handleClick}
      whileTap={{ scale: 0.82 }}
      aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
      aria-pressed={saved}
      className={cn(
        'grid size-9 place-items-center rounded-full bg-ivory/85 backdrop-blur-sm transition-colors hover:bg-ivory',
        className,
      )}
    >
      <Heart
        className={cn('size-4 transition-colors', saved ? 'fill-gold text-gold' : 'text-charcoal')}
        strokeWidth={1.5}
      />
    </motion.button>
  )
}
