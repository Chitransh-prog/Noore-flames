'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ShoppingBag, Heart } from 'lucide-react'
import { useCart } from '@/lib/cart-store'
import { useWishlist } from '@/lib/wishlist-store'
import { cn } from '@/lib/utils'

const NAV = [
  { href: '/collections/perfumes', label: 'Perfumes' },
  { href: '/collections/attars', label: 'Attars' },
  { href: '/collections/candles', label: 'Candles' },
  { href: '/collections/for-her', label: 'For Her' },
  { href: '/about', label: 'Our Story' },
]

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [mounted, setMounted] = useState(false)
  const count = useCart((s) => s.count())
  const toggle = useCart((s) => s.toggle)
  const wishCount = useWishlist((s) => s.items.length)

  useEffect(() => setMounted(true), [])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled ? 'bg-ivory/90 backdrop-blur-md py-3 shadow-[0_1px_0_rgba(201,162,39,0.25)]' : 'py-6',
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <nav className="hidden gap-8 md:flex">
          {NAV.slice(0, 3).map((item) => (
            <Link key={item.href} href={item.href} className="eyebrow hover:text-gold transition-colors">
              {item.label}
            </Link>
          ))}
        </nav>

        <Link href="/" className="display text-2xl tracking-[0.2em] md:absolute md:left-1/2 md:-translate-x-1/2">
          NOOR<span className="text-gold">·</span>E<span className="text-gold">·</span>FLAMES
        </Link>

        <div className="flex items-center gap-8">
          {NAV.slice(3).map((item) => (
            <Link key={item.href} href={item.href} className="eyebrow hidden hover:text-gold transition-colors md:block">
              {item.label}
            </Link>
          ))}
          <Link href="/wishlist" aria-label="Wishlist" className="relative">
            <Heart className="size-5" strokeWidth={1.25} />
            {mounted && wishCount > 0 && (
              <span className="absolute -right-2 -top-2 grid size-4 place-items-center rounded-full bg-gold text-[10px] text-ivory">
                {wishCount}
              </span>
            )}
          </Link>

          <button onClick={() => toggle(true)} aria-label="Open cart" className="relative">
            <ShoppingBag className="size-5" strokeWidth={1.25} />
            {mounted && count > 0 && (
              <span className="absolute -right-2 -top-2 grid size-4 place-items-center rounded-full bg-gold text-[10px] text-ivory">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
