import type { Product } from '@/lib/commerce/types'

/**
 * Label/value rows instead of a three-column grid — the reference's
 * layout, and it collapses to stacked pairs on narrow screens.
 */
export default function ProductSpecs({ product }: { product: Product }) {
  const rows: { label: string; value: string }[] = []

  if (product.notes?.top?.length) rows.push({ label: 'Top', value: product.notes.top.join(', ') })
  if (product.notes?.heart?.length) rows.push({ label: 'Heart', value: product.notes.heart.join(', ') })
  if (product.notes?.base?.length) rows.push({ label: 'Base', value: product.notes.base.join(', ') })
  if (product.longevity) rows.push({ label: 'Wears', value: product.longevity })
  if (product.burnTime) rows.push({ label: 'Burn time', value: product.burnTime })
  if (product.variants?.length)
    rows.push({ label: 'Sizes', value: product.variants.map((v) => v.label).join(' · ') })

  if (!rows.length) return null

  return (
    <div className="mt-9 border-t border-charcoal/15">
      {rows.map((r) => (
        <div key={r.label} className="spec-row">
          <div className="eyebrow">{r.label}</div>
          <div className="display text-fluid-base leading-snug">{r.value}</div>
        </div>
      ))}
    </div>
  )
}
