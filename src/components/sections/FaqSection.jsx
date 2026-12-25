import { useState } from 'react'
import { Plus, MessageSquare } from 'lucide-react'
import Reveal from '../ui/Reveal'
import { SectionEyebrow, SectionTitle, GoldDivider } from '../ui/Typography'
import { FAQ } from '../../constants/faq'
import { BRAND, buildWhatsAppUrl } from '../../config/brand'

export default function FaqSection() {
  const [open, setOpen] = useState(0)

  const faqWaUrl = buildWhatsAppUrl(
    `Hello ${BRAND.name}!\n\nI have a question about your travel and visa services.\n\nPlease share details and availability.\n\nThank you!`
  )

  return (
    <section className="py-24 bg-white relative overflow-hidden" id="faq">
      <div className="max-width-container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <Reveal><SectionEyebrow>Travel Guidance</SectionEyebrow></Reveal>
          <Reveal delay={0.1}><SectionTitle>Frequently Asked Questions</SectionTitle></Reveal>
          <Reveal delay={0.2}><GoldDivider center /></Reveal>
          <Reveal delay={0.3}>
            <p className="text-text-sec max-w-lg mx-auto leading-relaxed text-base">
              Clear answers about our visa assistance, flight booking services, hotel reservations, and custom holiday planning.
            </p>
          </Reveal>
        </div>

        <div className="max-w-3xl mx-auto flex flex-col gap-4">
          {FAQ.map((item, i) => {
            const isOpen = open === i
            return (
              <Reveal key={item.q} delay={i * 0.05}>
                <div className={`rounded-xl border transition-all duration-300 overflow-hidden ${
                  isOpen ? 'border-gold/40 shadow-md bg-white' : 'border-gray-200/80 bg-bg-light/60 hover:border-gray-300'
                }`}>
                  <button
                    type="button"
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                  >
                    <span className="font-playfair text-lg font-bold text-navy">{item.q}</span>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                      isOpen ? 'bg-gold rotate-45 text-navy' : 'bg-gold/15 text-gold'
                    }`}>
                      <Plus size={16} />
                    </div>
                  </button>
                  <div className={`overflow-hidden transition-all duration-300 ease-smooth ${isOpen ? 'max-h-72' : 'max-h-0'}`}>
                    <p className="px-6 pb-6 text-sm text-text-sec leading-relaxed border-t border-gray-100/60 pt-3">
                      {item.a}
                    </p>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={0.35}>
          <div className="text-center mt-12">
            <p className="text-sm text-text-sec mb-3">
              Have a specific travel or visa question?
            </p>
            <a
              href={faqWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-navy hover:bg-gold text-white hover:text-navy font-inter font-semibold text-xs transition-colors shadow-sm"
            >
              <MessageSquare size={14} className="text-gold" />
              Message Us on WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
