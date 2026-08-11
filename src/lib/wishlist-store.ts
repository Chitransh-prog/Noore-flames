'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Image } from 'sanity'

export interface WishlistItem {
  productId: string
  slug: string
  title: string
  kind: string
  price: number
  variantKey: string
  variantLabel: string
  image?: Image
  inStock: boolean
}

interface WishlistState {
  items: WishlistItem[]
  toggle: (item: WishlistItem) => void
  remove: (productId: string) => void
  has: (productId: string) => boolean
  clear: () => void
  count: () => number
  total: () => number
}

export const useWishlist = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],
      toggle: (item) =>
        set((s) => ({
          items: s.items.some((i) => i.productId === item.productId)
            ? s.items.filter((i) => i.productId !== item.productId)
            : [...s.items, item],
        })),
      remove: (productId) =>
        set((s) => ({ items: s.items.filter((i) => i.productId !== productId) })),
      has: (productId) => get().items.some((i) => i.productId === productId),
      clear: () => set({ items: [] }),
      count: () => get().items.length,
      total: () => get().items.reduce((n, i) => n + (i.inStock ? i.price : 0), 0),
    }),
    { name: 'nef-wishlist' },
  ),
)
