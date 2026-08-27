'use client'

import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Menu, X, ShoppingBag, Heart, ArrowRight, Sparkles } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useCart } from '@/lib/cart-store'
import { useWishlist } from '@/lib/wishlist-store'

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/shop', label: 'All Products' },
  { href: '/shop?category=perfumes', label: 'Eau De Parfum' },
  { href: '/shop?category=attars', label: 'Traditional Attars' },
  { href: '/shop?category=candles', label: 'Handpoured Candles' },
  { href: '/about', label: 'About Us' },
  { href: '/journal', label: 'Journal' },
  { href: '/contact', label: 'Contact' },
]

const SECONDARY = [
  { href: '/wishlist', label: 'Wishlist' },
  { href: '/checkout', label: 'Checkout' },
  { href: '/policies/shipping', label: 'Shipping & Returns' },
]

export default function MobileNav() {
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const pathname = usePathname()
  const cartToggle = useCart((s) => s.toggle)
  const cartCount = useCart((s) => s.count())
  const wishCount = useWishlist((s) => s.items.length)

  useEffect(() => setMounted(true), [])

  // Close drawer on route change
  useEffect(() => setOpen(false), [pathname])

  // Lock body scroll + listen to Escape key when drawer is open
  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const drawerContent = (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[999] flex flex-col bg-[#12100E] text-[#F7F4EE] px-5 py-6 sm:px-8 lg:hidden overflow-hidden"
        >
          {/* Background Ambient Glow */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(200,174,122,0.15)_0%,rgba(18,16,14,0.98)_80%)]" />

          {/* Drawer Header */}
          <div className="relative z-10 flex items-center justify-between border-b border-[#C8AE7A]/20 pb-4">
            <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-2">
              <Image src="/Logo.png" alt="Noor-e-Flames" width={110} height={32} className="h-7 w-auto" priority />
              <span className="display text-base tracking-[0.16em] text-[#F7F4EE]">
                NOOR<span className="text-[#D4AA50]">·</span>E<span className="text-[#D4AA50]">·</span>FLAMES
              </span>
            </Link>

            <button
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="grid size-10 place-items-center rounded-full bg-[#181716] border border-[#C8AE7A]/30 text-[#F7F4EE] hover:bg-[#C8AE7A] hover:text-[#181716] transition-colors"
            >
              <X className="size-5" strokeWidth={1.5} />
            </button>
          </div>

          {/* Drawer Navigation Links */}
          <nav className="relative z-10 mt-6 flex flex-1 flex-col overflow-y-auto pr-1">
            <div className="space-y-1">
              {NAV.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.03, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between py-2.5 px-2 rounded-xl transition-colors hover:bg-[#181716] group"
                  >
                    <span className="display text-xl sm:text-2xl font-light text-[#F7F4EE] group-hover:text-[#D4AA50] transition-colors">
                      {item.label}
                    </span>
                    <ArrowRight className="size-4 text-[#C8AE7A]/40 group-hover:text-[#D4AA50] group-hover:translate-x-1 transition-all" />
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Quick Actions Row */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.4 }}
              className="mt-6 grid grid-cols-2 gap-3 border-t border-[#C8AE7A]/20 pt-6"
            >
              <button
                onClick={() => {
                  setOpen(false)
                  cartToggle(true)
                }}
                className="flex items-center justify-center gap-2 rounded-full bg-[#181716] border border-[#C8AE7A]/30 py-3 text-xs font-medium tracking-[0.12em] uppercase text-[#F7F4EE]"
              >
                <ShoppingBag className="size-4 text-[#D4AA50]" />
                <span>Bag ({cartCount})</span>
              </button>

              <Link
                href="/wishlist"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 rounded-full bg-[#181716] border border-[#C8AE7A]/30 py-3 text-xs font-medium tracking-[0.12em] uppercase text-[#F7F4EE]"
              >
                <Heart className="size-4 text-[#D4AA50]" />
                <span>Wishlist ({wishCount})</span>
              </Link>
            </motion.div>

            {/* Secondary Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45, duration: 0.4 }}
              className="mt-6 flex flex-wrap gap-x-6 gap-y-2 px-2"
            >
              {SECONDARY.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="text-xs font-medium tracking-[0.15em] uppercase text-[#C8AE7A] hover:text-[#F7F4EE] transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </motion.div>

            {/* Shop CTA */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.4 }}
              className="mt-6"
            >
              <Link
                href="/shop"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 w-full rounded-full bg-[#C8AE7A] py-3.5 text-xs font-semibold tracking-[0.2em] text-[#181716] uppercase hover:bg-[#D4AA50] transition-all"
              >
                <Sparkles className="size-4" />
                <span>EXPLORE ALL CREATIONS</span>
              </Link>
            </motion.div>

            {/* Drawer Footer Contact */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55, duration: 0.4 }}
              className="mt-auto pt-6 text-[11px] font-light text-[#F7F4EE]/50 border-t border-[#C8AE7A]/15 mt-6"
            >
              <p>Nooreflames@gmail.com · Najafgarh, New Delhi 110043</p>
            </motion.div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  )

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation menu"
        aria-expanded={open}
        className="grid size-9 sm:size-10 place-items-center text-charcoal hover:text-gold-deep transition-colors"
      >
        {open ? <X className="size-5" strokeWidth={1.5} /> : <Menu className="size-5" strokeWidth={1.5} />}
      </button>

      {/* Render overlay at document.body level via React Portal to bypass CSS transform clipping */}
      {mounted && typeof document !== 'undefined' ? createPortal(drawerContent, document.body) : null}
    </>
  )
}

