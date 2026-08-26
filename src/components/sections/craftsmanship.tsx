import Reveal from '@/components/reveal'
import { Sparkles, Clock, Flame } from 'lucide-react'

const PILLARS = [
  {
    icon: Sparkles,
    number: '01',
    title: 'RAW MATERIALS',
    body: 'We source pure botanical extracts, Mysore sandalwood, Kashmiri saffron, and natural soy-coconut wax. Nothing synthetic substitutes for genuine quality.',
  },
  {
    icon: Clock,
    number: '02',
    title: 'PATIENCE & TIME',
    body: 'True luxury cannot be rushed. Our attars are aged in cool dark cellars and our perfumes mature to perfection before bottling.',
  },
  {
    icon: Flame,
    number: '03',
    title: 'HANDCRAFTED',
    body: 'Every single candle is hand-poured in small artisanal batches in New Delhi. Each wick is placed with intention and care.',
  },
]

export default function CraftsmanshipSection() {
  return (
    <section className="bg-[#F7F4EE] py-28 text-[#181716]">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="text-center">
          <p className="eyebrow !text-[#7D5C1A]">OUR PHILOSOPHY</p>
          <h2 className="display mt-3 text-[clamp(2.2rem,4vw,3.8rem)] text-[#181716]">
            The Pillars of <span className="italic text-[#A98950]">Craftsmanship</span>
          </h2>
          <div className="rule-gold mx-auto mt-6 w-32" />
        </Reveal>

        <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
          {PILLARS.map((p, i) => {
            const Icon = p.icon
            return (
              <Reveal key={p.number} delay={i * 0.15}>
                <div className="relative flex flex-col items-start rounded-[var(--radius-lg)] border border-[#C8AE7A]/30 bg-white p-8 shadow-sm transition-transform duration-300 hover:-translate-y-1">
                  <div className="flex w-full items-center justify-between">
                    <span className="grid size-12 place-items-center rounded-full bg-[#F7F4EE] text-[#A98950]">
                      <Icon className="size-6" strokeWidth={1.5} />
                    </span>
                    <span className="display text-3xl text-[#7D5C1A]/40">{p.number}</span>
                  </div>

                  <h3 className="display mt-6 text-xl font-normal tracking-wide text-[#181716]">
                    {p.title}
                  </h3>

                  <p className="mt-3 text-sm font-light leading-relaxed text-[#7A6F5E]">
                    {p.body}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
