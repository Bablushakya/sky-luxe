import { FileCheck2, MessageCircle, Compass } from 'lucide-react'
import Reveal from '../ui/Reveal'
import { SectionEyebrow, SectionTitle, GoldDivider } from '../ui/Typography'
import { BRAND } from '../../config/brand'

const SERVICE_STANDARDS = [
  {
    icon: FileCheck2,
    step: '01',
    title: 'Clear Documentation Guidance',
    desc: 'Structured checklists and honest guidance for Oman, Qatar, Saudi Arabia, and UAE visa applications — without misleading approval promises.',
  },
  {
    icon: Compass,
    step: '02',
    title: 'Tailored Travel Coordination',
    desc: 'Flight reservations, hotel bookings, Umrah planning, and holiday itineraries coordinated around your preferred dates and group needs.',
  },
  {
    icon: MessageCircle,
    step: '03',
    title: 'Direct WhatsApp Travel Desk',
    desc: `Speak directly with our UAE-based team on ${BRAND.phoneDisplay}. Review every enquiry message yourself before sending on WhatsApp.`,
  },
]

export default function Testimonials() {
  return (
    <section className="py-20 bg-bg-light border-y border-gray-100" id="service-standards">
      <div className="max-width-container mx-auto px-6">
        <div className="text-center mb-14">
          <Reveal><SectionEyebrow>How We Support You</SectionEyebrow></Reveal>
          <Reveal delay={0.1}><SectionTitle>Our Service Standards</SectionTitle></Reveal>
          <Reveal delay={0.2}><GoldDivider center /></Reveal>
          <Reveal delay={0.3}>
            <p className="text-text-sec max-w-xl mx-auto leading-relaxed text-base">
              Practical, transparent assistance designed around how travellers across the UAE actually plan visas, flights, hotels, and Umrah trips.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICE_STANDARDS.map(({ icon: Icon, step, title, desc }, i) => (
            <Reveal key={title} delay={i * 0.08}>
              <div className="bg-white rounded-xl p-7 border border-gray-200/80 hover:border-gold/40 transition-all duration-300 h-full flex flex-col">
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-lg bg-navy text-gold flex items-center justify-center flex-shrink-0">
                    <Icon size={20} strokeWidth={1.75} />
                  </div>
                  <span className="font-playfair text-2xl font-bold text-gold-accessible/70 select-none">
                    {step}
                  </span>
                </div>

                <h3 className="font-playfair text-xl font-bold text-navy mb-2.5">
                  {title}
                </h3>
                <p className="text-text-sec text-sm leading-relaxed flex-1">
                  {desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
