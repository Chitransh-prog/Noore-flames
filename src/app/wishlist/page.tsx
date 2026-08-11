'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { X, Heart } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useWishlist } from '@/lib/wishlist-store'
import { useCart } from '@/lib/cart-store'
import { urlFor } from '@/lib/sanity/image'
import { inr } from '@/lib/utils'

export default function WishlistPage() {
  const [mounted, setMounted] = useState(false)
  const { items, remove, clear, total } = useWishlist()
  const add = useCart((s) => s.add)
  const toggleCart = useCart((s) => s.toggle)
  const router = useRouter()

  useEffect(() => setMounted(true), [])

  const available = items.filter((i) => i.inStock)

  function addAllToBag(thenCheckout = false) {
    available.forEach((i) =>
      add({
        productId: i.productId,
        variantKey: i.variantKey,
        variantLabel: i.variantLabel,
        slug: i.slug,
        title: i.title,
        price: i.price,
        qty: 1,
        image: i.image,
      }),
    )
    if (thenCheckout) {
      toggleCart(false)
      router.push('/checkout')
    }
  }

  if (!mounted) return <div className="min-h-[60vh]" />

  return (
    <section className="mx-auto max-w-5xl px-6 pt-40 pb-24">
      <div className="text-center">
        <p className="eyebrow">Saved</p>
        <h1 className="mt-3 text-fluid-3xl">Your Wishlist</h1>
        <div className="rule-gold mx-auto mt-7 w-32" />
      </div>

      {items.length === 0 ? (
        <div className="py-24 text-center">
          <Heart className="mx-auto size-8 text-gold/40" strokeWidth={1} />
          <p className="mt-5 text-smoke">Nothing saved yet.</p>
          <Link href="/collections/all" className="mt-6 inline-block border-b border-gold pb-1">
            <span className="eyebrow !text-charcoal">Browse the Collection</span>
          </Link>
        </div>
      ) : (
        <>
          <div className="mt-14 divide-y divide-gold/15 border-y border-gold/15">
            <AnimatePresence initial={false}>
              {items.map((item) => (
                <motion.div
                  key={item.productId}
                  layout
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex items-center gap-5 py-6"
                >
                  <Link href={`/product/${item.slug}`} className="relative size-24 shrink-0 bg-parchment sm:size-28">
                    {item.image && (
                      <Image
                        src={urlFor(item.image).width(280).url()}
                        alt={item.title}
                        fill
                        sizes="120px"
                        className="object-cover"
                      />
                    )}
                  </Link>

                  <div className="min-w-0 flex-1">
                    <p className="eyebrow">{item.kind}</p>
                    <Link href={`/product/${item.slug}`}>
                      <p className="display mt-1 text-fluid-lg">{item.title}</p>
                    </Link>
                    <p className="mt-1 text-sm text-smoke">
                      {item.variantLabel} · {inr(item.price)}
                    </p>
                    {!item.inStock && (
                      <p className="eyebrow mt-1 !text-gold">Sold Out</p>
                    )}
                  </div>

                  <div className="flex flex-col items-end gap-3">
                    <button
                      onClick={() => remove(item.productId)}
                      aria-label={`Remove ${item.title}`}
                      className="text-smoke hover:text-charcoal"
                    >
                      <X className="size-4" strokeWidth={1.5} />
                    </button>
                    <button
                      disabled={!item.inStock}
                      onClick={() =>
                        add({
                          productId: item.productId,
                          variantKey: item.variantKey,
                          variantLabel: item.variantLabel,
                          slug: item.slug,
                          title: item.title,
                          price: item.price,
                          qty: 1,
                          image: item.image,
                        })
                      }
                      className="eyebrow whitespace-nowrap border-b border-gold/40 pb-0.5 !text-charcoal
                                 hover:border-gold disabled:opacity-30"
                    >
                      Add to Bag
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="mt-10 flex flex-col items-center gap-5">
            <p className="text-sm text-smoke">
              {available.length} of {items.length} available · {inr(total())}
            </p>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <button
                disabled={available.length === 0}
                onClick={() => addAllToBag(false)}
                className="border border-gold/40 px-8 py-4 transition-colors hover:border-gold disabled:opacity-30"
              >
                <span className="eyebrow !text-charcoal">Add All to Bag</span>
              </button>
              <button
                disabled={available.length === 0}
                onClick={() => addAllToBag(true)}
                className="bg-charcoal px-10 py-4 text-ivory transition-colors hover:bg-gold disabled:opacity-30"
              >
                <span className="eyebrow !text-ivory">
                  Buy All — {inr(total())}
                </span>
              </button>
            </div>

            <button onClick={clear} className="eyebrow !text-smoke hover:!text-charcoal">
              Clear Wishlist
            </button>
          </div>
        </>
      )}
    </section>
  )
}
