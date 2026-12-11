import { Quote, CheckCircle2 } from 'lucide-react'
import Reveal from '../ui/Reveal'
import { SectionEyebrow, SectionTitle, GoldDivider } from '../ui/Typography'
import { TESTIMONIALS } from '../../constants/testimonials'
import { BRAND } from '../../config/brand'

export default function Testimonials() {
  return (
    <section className="py-24 bg-bg-light relative overflow-hidden" id="testimonials">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-width-container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <Reveal><SectionEyebrow>Client Focus</SectionEyebrow></Reveal>
          <Reveal delay={0.1}><SectionTitle>Guest Experiences &amp; Praise</SectionTitle></Reveal>
          <Reveal delay={0.2}><GoldDivider center /></Reveal>
          <Reveal delay={0.3}>
            <p className="text-text-sec max-w-lg mx-auto leading-relaxed text-base">
              See how {BRAND.name} makes visa guidance, flight reservations, hotel bookings, and holiday planning smoother for travellers across the UAE.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <div className="bg-white rounded-2xl p-8 shadow-sm-custom border border-gray-100 hover:border-gold/30 hover:shadow-xl hover:-translate-y-2 transition-all duration-500 h-full flex flex-col relative group">
                <Quote size={36} className="text-gold/25 mb-4 group-hover:text-gold/40 transition-colors" />

                <p className="text-navy/85 text-sm leading-relaxed italic my-4 flex-1 font-normal">
                  "{t.text}"
                </p>

                <div className="flex items-center gap-4 pt-6 border-t border-gray-100 mt-auto">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center font-playfair text-lg text-white font-bold flex-shrink-0 shadow-md`}>
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-playfair text-base font-bold text-navy flex items-center gap-1.5">
                      <span>{t.name}</span>
                      <CheckCircle2 size={14} className="text-gold" />
                    </div>
                    <div className="text-xs text-text-sec font-inter">{t.role}</div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
