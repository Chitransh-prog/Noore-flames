'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CartLine } from '@/lib/commerce/types'

interface CartState {
  lines: CartLine[]
  isOpen: boolean
  add: (line: CartLine) => void
  remove: (productId: string) => void
  setQty: (productId: string, qty: number) => void
  clear: () => void
  toggle: (open?: boolean) => void
  subtotal: () => number
  count: () => number
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      isOpen: false,
      add: (line) =>
        set((s) => {
          const existing = s.lines.find((l) => l.productId === line.productId)
          return {
            isOpen: true,
            lines: existing
              ? s.lines.map((l) =>
                  l.productId === line.productId ? { ...l, qty: l.qty + line.qty } : l,
                )
              : [...s.lines, line],
          }
        }),
      remove: (productId) => set((s) => ({ lines: s.lines.filter((l) => l.productId !== productId) })),
      setQty: (productId, qty) =>
        set((s) => ({
          lines: qty <= 0
            ? s.lines.filter((l) => l.productId !== productId)
            : s.lines.map((l) => (l.productId === productId ? { ...l, qty } : l)),
        })),
      clear: () => set({ lines: [] }),
      toggle: (open) => set((s) => ({ isOpen: open ?? !s.isOpen })),
      subtotal: () => get().lines.reduce((sum, l) => sum + l.price * l.qty, 0),
      count: () => get().lines.reduce((sum, l) => sum + l.qty, 0),
    }),
    { name: 'nef-cart' },
  ),
)
