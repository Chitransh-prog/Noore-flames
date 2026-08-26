import Image from 'next/image'
import Reveal from '@/components/reveal'

function InstagramIcon({ className = 'size-6' }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

const INSTA_IMAGES = [
  { src: '/IMG_1273.jpg', alt: 'NOOR-E-FLAMES Candle Aesthetic' },
  { src: '/IMG_1293.jpg', alt: 'Luxury Packaging Box' },
  { src: '/IMG_1301.jpg', alt: 'Ember and Oud Candle Light' },
  { src: '/IMG_1304.jpg', alt: 'Sculptural Rose Candle' },
  { src: '/IMG_1296.jpg', alt: "Sultan's Amber Attar Bottle" },
  { src: '/IMG_1275.jpg', alt: 'Mango Berry Bliss Candle' },
]

export default function InstagramGrid() {
  return (
    <section className="bg-[#181716] py-24 text-[#F7F4EE]">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="text-center">
          <p className="eyebrow !text-[#C8AE7A]">SOCIAL PROOF</p>
          <h2 className="display mt-3 text-[clamp(1.8rem,3.5vw,3.2rem)] text-[#F7F4EE]">
            FOLLOW THE FLAME <span className="italic text-[#D4AA50]">@NOOREFLAMES</span>
          </h2>
          <div className="rule-gold mx-auto mt-6 w-32" />
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {INSTA_IMAGES.map((item, i) => (
            <Reveal key={item.src} delay={i * 0.08}>
              <a
                href="https://instagram.com/nooreflames"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block aspect-square overflow-hidden rounded-[var(--radius-md)] bg-[#24211F]"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 16vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-[#181716]/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <InstagramIcon className="size-6 text-[#D4AA50]" />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
