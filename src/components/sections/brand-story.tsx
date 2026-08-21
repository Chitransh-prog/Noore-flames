import Reveal from '@/components/reveal'

export default function BrandStory() {
  return (
    <section className="relative overflow-hidden bg-parchment py-28">
        <div className="pointer-events-none absolute inset-0 opacity-[0.03] [background:repeating-conic-gradient(rgba(196,168,130,0.3)_0%_25%,transparent_0%_50%)_0_0/60px_60px]" />
      <div className="mx-auto max-w-3xl px-6 text-center">
        <Reveal>
          <p className="eyebrow">Our Story</p>
          <h2 className="mt-4 text-fluid-2xl leading-tight">
            We began with a simple frustration
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-8 space-y-5 leading-relaxed text-smoke">
            <p>
              Most of what is sold as luxury fragrance in India is neither. It is synthetic,
              mass-produced and priced for the label rather than the bottle. We wanted something
              made the way attars have been made here for centuries — slowly, from real materials,
              by people who can tell you where each note came from.
            </p>
            <p>
              Noor-e-Flames is eight products. Not eighty. Four perfumes, two attars and two
              candles, each one kept in the range because it earns its place. When something
              stops meeting the standard, we stop making it.
            </p>
            <p className="display text-fluid-lg italic text-charcoal">
              Luxury inspired by nature. Crafted with passion. Remembered through fragrance.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
