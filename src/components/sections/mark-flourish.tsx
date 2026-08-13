import Reveal from '@/components/reveal'

export default function MarkFlourish() {
  return (
    <section className="relative overflow-hidden px-6 py-24 md:py-32">
      <Reveal className="mx-auto max-w-7xl text-center">
        <p className="eyebrow">Est. New Delhi</p>
        <p
          className="display mt-6 whitespace-nowrap text-[clamp(3.5rem,14vw,11rem)] font-light leading-none tracking-[0.08em]"
          aria-hidden="true"
        >
          Noor-e-Flames
        </p>
        <p className="mt-6 text-sm italic text-smoke">
          Where fragrance meets flames — luxury inspired by nature.
        </p>
      </Reveal>
    </section>
  )
}
