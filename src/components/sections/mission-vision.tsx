import Reveal from '@/components/reveal'

export default function MissionVision() {
  return (
    <section className="bg-[#181716] py-28 text-[#F7F4EE]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative rounded-[var(--radius-lg)] border border-[#C8AE7A]/25 bg-[#24211F] p-10 lg:p-14">
              <span className="eyebrow !text-[#C8AE7A]">OUR MISSION</span>
              <h3 className="display mt-4 text-[clamp(1.8rem,3vw,2.8rem)] leading-tight text-[#F7F4EE]">
                To elevate the everyday through <span className="italic text-[#D4AA50]">scent & flame.</span>
              </h3>
              <div className="rule-gold mt-6 w-20" />
              <p className="mt-6 text-base font-light leading-relaxed text-[#F7F4EE]/75">
                We exist to transform ordinary spaces into quiet sanctuaries. Through slow craftsmanship,
                honest ingredients, and beautiful tactile objects, we create olfactory experiences that linger long after the flame fades.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="relative rounded-[var(--radius-lg)] border border-[#C8AE7A]/25 bg-[#24211F] p-10 lg:p-14">
              <span className="eyebrow !text-[#C8AE7A]">OUR VISION</span>
              <h3 className="display mt-4 text-[clamp(1.8rem,3vw,2.8rem)] leading-tight text-[#F7F4EE]">
                A world intimately connected by <span className="italic text-[#D4AA50]">atmospheric design.</span>
              </h3>
              <div className="rule-gold mt-6 w-20" />
              <p className="mt-6 text-base font-light leading-relaxed text-[#F7F4EE]/75">
                To build an enduring luxury heritage fragrance brand from India that honors old-world traditions while pioneering contemporary digital and physical design excellence.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
