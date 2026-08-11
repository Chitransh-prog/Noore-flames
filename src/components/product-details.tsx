'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import type { Product } from '@/lib/commerce/types'

export default function ProductDetails({ product }: { product: Product }) {
  const [open, setOpen] = useState<string | null>(null)

  const rows = [
    product.howToUse && { id: 'use', label: 'How to Use', body: product.howToUse },
    product.ingredients && { id: 'ing', label: 'Ingredients', body: product.ingredients },
    (product.longevity || product.burnTime) && {
      id: 'wear',
      label: product.kind === 'candle' ? 'Burn Time' : 'Longevity',
      body: product.kind === 'candle' ? product.burnTime! : product.longevity!,
    },
    {
      id: 'ship',
      label: 'Shipping & Returns',
      body: 'Dispatched within 2–3 business days from New Delhi. Free shipping on orders above ₹999. Unopened items may be returned within 7 days of delivery.',
    },
  ].filter(Boolean) as { id: string; label: string; body: string }[]

  return (
    <div className="mt-12 border-t border-gold/20">
      {rows.map((row) => (
        <div key={row.id} className="border-b border-gold/20">
          <button
            onClick={() => setOpen(open === row.id ? null : row.id)}
            aria-expanded={open === row.id}
            className="flex w-full items-center justify-between py-5 text-left"
          >
            <span className="eyebrow !text-charcoal">{row.label}</span>
            <motion.span animate={{ rotate: open === row.id ? 45 : 0 }} transition={{ duration: 0.3 }}>
              <Plus className="size-4 text-gold" strokeWidth={1.5} />
            </motion.span>
          </button>
          <AnimatePresence initial={false}>
            {open === row.id && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <p className="pb-5 text-sm leading-relaxed text-smoke">{row.body}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  )
}
