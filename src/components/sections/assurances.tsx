import { Leaf, Package, ShieldCheck, Flame } from 'lucide-react'
import Reveal from '@/components/reveal'

const ITEMS = [
  { Icon: Leaf, label: 'Natural ingredients', sub: 'Premium essential oils and clean-burning natural wax' },
  { Icon: Flame, label: 'Hand-poured', sub: 'Made in small batches in New Delhi' },
  { Icon: Package, label: 'Free shipping above ₹999', sub: 'Dispatched in 2–3 business days' },
  { Icon: ShieldCheck, label: 'Secure checkout', sub: 'All major cards, UPI and net banking' },
]

export default function Assurances() {
  return (
    <section className="border-y border-gold/15 py-14">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 lg:grid-cols-4">
        {ITEMS.map(({ Icon, label, sub }, i) => (
          <Reveal key={label} delay={i * 0.06}>
            <div className="text-center">
              <Icon className="mx-auto size-5 text-gold" strokeWidth={1.25} />
              <p className="eyebrow mt-3 !text-charcoal">{label}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-smoke">{sub}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
