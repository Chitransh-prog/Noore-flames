'use client'

import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useCart } from '@/lib/cart-store'
import { urlFor } from '@/lib/sanity/image'
import { inr } from '@/lib/utils'

export default function CartDrawer() {
  const { lines, isOpen, toggle, setQty, subtotal } = useCart()

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-[60] bg-charcoal/40 backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => toggle(false)}
          />
          <motion.aside
            className="fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col bg-ivory"
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between border-b border-gold/20 px-6 py-5">
              <p className="eyebrow">Your Bag ({lines.length})</p>
              <button onClick={() => toggle(false)} aria-label="Close cart"><X className="size-5" strokeWidth={1.25} /></button>
            </div>

            <div className="flex-1 overflow-y-auto px-6">
              {lines.length === 0 && <p className="py-16 text-center text-sm text-smoke">Your bag is empty.</p>}
              {lines.map((line) => (
                <div key={line.productId} className="flex gap-4 border-b border-gold/10 py-5">
                  <div className="relative size-24 shrink-0 bg-parchment">
                    {line.image && (
                      <Image src={urlFor(line.image).width(240).url()} alt={line.title} fill className="object-cover" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="display text-lg">{line.title}</p>
                    <p className="mt-1 text-sm text-smoke">{inr(line.price)}</p>
                    <div className="mt-3 flex items-center gap-3 text-sm">
                      <button onClick={() => setQty(line.productId, line.qty - 1)}>–</button>
                      <span>{line.qty}</span>
                      <button onClick={() => setQty(line.productId, line.qty + 1)}>+</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {lines.length > 0 && (
              <div className="border-t border-gold/20 px-6 py-5">
                <div className="flex justify-between text-sm">
                  <span className="eyebrow">Subtotal</span>
                  <span>{inr(subtotal())}</span>
                </div>
                <Link
                  href="/checkout"
                  onClick={() => toggle(false)}
                  className="mt-4 block bg-charcoal py-4 text-center text-ivory transition-colors hover:bg-gold"
                >
                  <span className="eyebrow !text-ivory">Proceed to Checkout</span>
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
