'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ShoppingBag, Heart } from 'lucide-react'
import { useCart } from '@/lib/cart-store'
import { useWishlist } from '@/lib/wishlist-store'
import MobileNav from '@/components/mobile-nav'
import { cn } from '@/lib/utils'
import Image from 'next/image'

const LEFT = [
  { href: '/collections/perfumes', label: 'Perfumes' },
  { href: '/collections/attars', label: 'Attars' },
  { href: '/collections/candles', label: 'Candles' },
]
const RIGHT = [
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
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-[38px] z-50 transition-all duration-500',
        scrolled
          ? 'bg-ivory/94 py-2 shadow-[0_1px_0_rgba(182,130,53,0.22)] backdrop-blur-md'
          : 'bg-ivory/85 py-4 backdrop-blur-sm',
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex flex-1 items-center gap-7">
          <MobileNav />
          <nav className="hidden gap-7 lg:flex">
            {LEFT.map((item) => (
              <Link key={item.href} href={item.href} className="eyebrow transition-colors hover:text-gold">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="Noor-e-Flames — Home">
          <Image
            src="/Logo.png"
            alt=""
            width={180}
            height={48}
            priority
            className="h-8 w-auto sm:h-10"
          />
          <span className="display hidden text-[clamp(1rem,1.6vw,1.35rem)] font-light tracking-[0.16em] sm:inline">
            Noor-e-Flames
          </span>
        </Link>

        <div className="flex flex-1 items-center justify-end gap-5 sm:gap-7">
          <nav className="hidden gap-7 lg:flex">
            {RIGHT.map((item) => (
              <Link key={item.href} href={item.href} className="eyebrow transition-colors hover:text-gold">
                {item.label}
              </Link>
            ))}
          </nav>

          <Link href="/wishlist" aria-label="Wishlist" className="relative grid size-11 place-items-center">
            <Heart className="size-5" strokeWidth={1.25} />
            {mounted && wishCount > 0 && (
              <span className="absolute right-1 top-1 grid size-4 place-items-center rounded-full bg-gold text-[10px] text-ivory">
                {wishCount}
              </span>
            )}
          </Link>

          <button
            onClick={() => toggle(true)}
            aria-label="Open cart"
            className="relative grid size-11 place-items-center"
          >
            <ShoppingBag className="size-5" strokeWidth={1.25} />
            {mounted && count > 0 && (
              <span className="absolute right-1 top-1 grid size-4 place-items-center rounded-full bg-gold text-[10px] text-ivory">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
