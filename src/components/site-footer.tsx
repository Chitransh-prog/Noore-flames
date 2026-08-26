import Link from 'next/link'
import Image from 'next/image'

export default function SiteFooter() {
  return (
    <footer className="relative bg-[#181716] pt-20 pb-12 text-[#F7F4EE]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-5 lg:gap-8">
          {/* Brand Col */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image src="/Logo.png" alt="NOOR-E-FLAMES Logo" width={140} height={40} className="h-8 w-auto invert brightness-200" />
              <span className="display text-2xl font-light tracking-[0.2em]">
                NOOR<span className="text-[#D4AA50]">·</span>E<span className="text-[#D4AA50]">·</span>FLAMES
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm font-light leading-relaxed text-[#F7F4EE]/65">
              WHERE FRAGRANCE MEETS FLAMES. Artisanal luxury perfumes, traditional non-alcoholic attars, and handcrafted soy wax candles poured with intention in New Delhi.
            </p>
            <div className="rule-gold mt-6 w-32" />
          </div>

          {/* Col 1: Shop */}
          <div>
            <p className="eyebrow !text-[#C8AE7A]">COLLECTIONS</p>
            <ul className="mt-4 space-y-3 text-sm font-light text-[#F7F4EE]/75">
              <li><Link href="/shop" className="hover:text-[#D4AA50] transition-colors">All Products</Link></li>
              <li><Link href="/shop?category=perfumes" className="hover:text-[#D4AA50] transition-colors">Fine Perfumes</Link></li>
              <li><Link href="/shop?category=attars" className="hover:text-[#D4AA50] transition-colors">Traditional Attars</Link></li>
              <li><Link href="/shop?category=candles" className="hover:text-[#D4AA50] transition-colors">Handpoured Candles</Link></li>
            </ul>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <p className="eyebrow !text-[#C8AE7A]">EXPLORE</p>
            <ul className="mt-4 space-y-3 text-sm font-light text-[#F7F4EE]/75">
              <li><Link href="/about" className="hover:text-[#D4AA50] transition-colors">About Our Atelier</Link></li>
              <li><Link href="/journal" className="hover:text-[#D4AA50] transition-colors">The Journal</Link></li>
              <li><Link href="/contact" className="hover:text-[#D4AA50] transition-colors">Contact Us</Link></li>
              <li><Link href="/wishlist" className="hover:text-[#D4AA50] transition-colors">Your Wishlist</Link></li>
            </ul>
          </div>

          {/* Col 3: Contact */}
          <div>
            <p className="eyebrow !text-[#C8AE7A]">ATELIER STUDIO</p>
            <div className="mt-4 space-y-2 text-sm font-light text-[#F7F4EE]/75">
              <p>Najafgarh, New Delhi 110043</p>
              <p>Email: Nooreflames@gmail.com</p>
              <p>WhatsApp Support Available</p>
              <div className="mt-4">
                <a
                  href="https://wa.me/919876543210?text=Hello%20NOOR-E-FLAMES%20Atelier"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#C8AE7A]/40 px-4 py-2 text-xs font-medium tracking-[0.15em] text-[#D4AA50] uppercase hover:bg-[#C8AE7A] hover:text-[#181716] transition-all"
                >
                  CHAT ON WHATSAPP
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[#F7F4EE]/10 pt-8 text-xs font-light text-[#F7F4EE]/45 sm:flex-row">
          <p>© {new Date().getFullYear()} NOOR-E-FLAMES. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/policies/shipping" className="hover:text-[#D4AA50]">Shipping & Returns</Link>
            <Link href="/policies/privacy" className="hover:text-[#D4AA50]">Privacy Policy</Link>
            <Link href="/policies/terms" className="hover:text-[#D4AA50]">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
