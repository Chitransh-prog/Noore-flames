import Reveal from '@/components/reveal'

const PILLARS = [
  {
    n: '01',
    title: 'Natural at the source',
    body: 'Premium essential oils, natural wax and ingredients chosen for what they are rather than what they cost. Nothing synthetic standing in for the real thing.',
  },
  {
    n: '02',
    title: 'Made by hand, in small batches',
    body: 'Every candle is poured by hand in New Delhi. Every attar is blended and left to age before it is bottled. Small batches mean we can refuse the ones that are not right.',
  },
  {
    n: '03',
    title: 'Built to be remembered',
    body: 'We do not chase trends or seasonal drops. A fragrance earns its place by still being worth wearing three years from now.',
  },
]

export default function BrandPillars() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <Reveal className="text-center">
        <p className="eyebrow">Why we make things this way</p>
        <h2 className="mt-3 text-fluid-2xl">Luxury inspired by nature</h2>
        <div className="rule-gold mx-auto mt-7 w-32" />
      </Reveal>

      <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
        {PILLARS.map((p, i) => (
          <Reveal key={p.n} delay={i * 0.1}>
            <div className="border-t border-sandstone/30 pt-6">
              <span className="display text-fluid-xl text-gold-deep">{p.n}</span>
              <h3 className="display mt-3 text-fluid-lg">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-smoke">{p.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
