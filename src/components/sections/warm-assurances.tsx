import { RotateCcw, ShieldCheck, HeadphonesIcon } from 'lucide-react'

const ITEMS = [
  {
    Icon: RotateCcw,
    title: 'Easy return',
    body: 'Product return within 7 days of your purchase, no questions asked.',
  },
  {
    Icon: ShieldCheck,
    title: 'Secure payment',
    body: 'Every transaction protected — cards, UPI, net banking and COD.',
  },
  {
    Icon: HeadphonesIcon,
    title: 'Customer service',
    body: 'We are available Monday to Saturday for any question you have.',
  },
]

export default function WarmAssurances() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-10">
      <div className="grid gap-4 sm:grid-cols-3">
        {ITEMS.map(({ Icon, title, body }) => (
          <div key={title} className="flex gap-4 bg-gold/12 px-6 py-5">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-ivory">
              <Icon className="size-5 text-gold-deep" strokeWidth={1.5} />
            </span>
            <div>
              <p className="text-sm font-medium text-charcoal">{title}</p>
              <p className="mt-1 text-xs leading-relaxed text-smoke">{body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
