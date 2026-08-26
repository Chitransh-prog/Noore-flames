'use client'

import { useState } from 'react'
import Reveal from '@/components/reveal'
import { Mail, MapPin, Phone, MessageCircle, Send, Check } from 'lucide-react'

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <main className="min-h-screen bg-[#F7F4EE] pt-32 pb-24 text-[#181716]">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="text-center">
          <p className="eyebrow !text-[#7D5C1A]">GET IN TOUCH</p>
          <h1 className="display mt-3 text-[clamp(2.5rem,5vw,4.8rem)] text-[#181716]">
            Contact Our <span className="italic text-[#A98950]">Atelier</span>
          </h1>
          <div className="rule-gold mx-auto mt-6 w-32" />
          <p className="mt-6 max-w-xl mx-auto text-sm font-light leading-relaxed text-[#7A6F5E]">
            Whether you have questions regarding fragrance notes, custom candle gifting orders, or order tracking, we are here to assist.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Contact Details Column */}
          <div className="flex flex-col justify-between rounded-[var(--radius-lg)] bg-[#181716] p-10 lg:p-14 text-[#F7F4EE]">
            <div>
              <span className="eyebrow !text-[#C8AE7A]">ATELIER LOCATION</span>
              <h2 className="display mt-3 text-3xl font-light text-[#F7F4EE]">
                NOOR-E-FLAMES Studio
              </h2>
              <div className="rule-gold mt-6 w-20" />

              <div className="mt-8 space-y-6">
                <div className="flex items-start gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#24211F] text-[#D4AA50]">
                    <MapPin className="size-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-[0.18em] text-[#C8AE7A] uppercase">Address</p>
                    <p className="mt-1 text-sm font-light text-[#F7F4EE]/80">Najafgarh, New Delhi 110043, India</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#24211F] text-[#D4AA50]">
                    <Mail className="size-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-[0.18em] text-[#C8AE7A] uppercase">Email Enquiries</p>
                    <p className="mt-1 text-sm font-light text-[#F7F4EE]/80">Nooreflames@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#24211F] text-[#D4AA50]">
                    <MessageCircle className="size-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-[0.18em] text-[#C8AE7A] uppercase">WhatsApp Concierge</p>
                    <p className="mt-1 text-sm font-light text-[#F7F4EE]/80">+91 98765 43210 (Mon–Sat, 10am–7pm IST)</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-[#F7F4EE]/10">
              <a
                href="https://wa.me/919876543210?text=Hello%20NOOR-E-FLAMES%20Concierge"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-full bg-[#C8AE7A] px-8 py-3.5 text-xs font-semibold tracking-[0.2em] text-[#181716] uppercase transition-colors hover:bg-[#D4AA50]"
              >
                <MessageCircle className="size-4" />
                <span>CHAT ON WHATSAPP</span>
              </a>
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="rounded-[var(--radius-lg)] border border-[#C8AE7A]/30 bg-white p-8 lg:p-12 shadow-sm">
            <h3 className="display text-2xl text-[#181716]">Send Us a Message</h3>
            <p className="mt-2 text-xs text-[#7A6F5E]">We usually respond within 24 hours.</p>

            {submitted ? (
              <div className="mt-8 rounded-lg bg-[#F7F4EE] p-8 text-center">
                <span className="mx-auto grid size-12 place-items-center rounded-full bg-[#181716] text-[#D4AA50]">
                  <Check className="size-6" />
                </span>
                <h4 className="display mt-4 text-xl text-[#181716]">Message Received</h4>
                <p className="mt-2 text-sm font-light text-[#7A6F5E]">
                  Thank you for reaching out to NOOR-E-FLAMES. Our atelier team will contact you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div>
                  <label className="eyebrow block !text-[#7D5C1A] mb-2">Your Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="E.g. Ananya Sharma"
                    className="w-full rounded-lg border border-[#C8AE7A]/30 bg-[#F7F4EE]/50 px-4 py-3 text-sm text-[#181716] focus:border-[#A98950] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="eyebrow block !text-[#7D5C1A] mb-2">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@example.com"
                    className="w-full rounded-lg border border-[#C8AE7A]/30 bg-[#F7F4EE]/50 px-4 py-3 text-sm text-[#181716] focus:border-[#A98950] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="eyebrow block !text-[#7D5C1A] mb-2">Subject</label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Product Inquiry / Custom Order"
                    className="w-full rounded-lg border border-[#C8AE7A]/30 bg-[#F7F4EE]/50 px-4 py-3 text-sm text-[#181716] focus:border-[#A98950] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="eyebrow block !text-[#7D5C1A] mb-2">Message</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="How can we help you?"
                    className="w-full rounded-lg border border-[#C8AE7A]/30 bg-[#F7F4EE]/50 px-4 py-3 text-sm text-[#181716] focus:border-[#A98950] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#181716] px-8 py-4 text-xs font-semibold tracking-[0.2em] text-[#F7F4EE] uppercase hover:bg-[#A98950] transition-colors"
                >
                  <Send className="size-4 text-[#D4AA50]" />
                  <span>SEND MESSAGE</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
