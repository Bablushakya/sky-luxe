import { Star, CheckCircle, Clock, Globe, HeadphonesIcon } from 'lucide-react'
import Reveal from '../ui/Reveal'
import { SectionEyebrow, SectionTitle, GoldDivider } from '../ui/Typography'
import { BRAND } from '../../config/brand'

const features = [
  {
    icon:  CheckCircle,
    title: 'Personalized Travel Planning',
    desc:  'Every itinerary is tailored around your schedule, family preferences, and destination goals — never a generic template.',
  },
  {
    icon:  Clock,
    title: 'Complete Visa & Booking Assistance',
    desc:  'Serving customers across the UAE with visa guidance for Oman, Qatar, Saudi Arabia, and the UAE, alongside flight reservations and hotel bookings.',
  },
  {
    icon:  Globe,
    title: 'UAE Customer Support',
    desc:  'Dedicated support for travellers across the UAE with visa assistance for Oman, Qatar, Saudi Arabia, and the UAE, alongside flight and hotel bookings.',
  },
  {
    icon:  HeadphonesIcon,
    title: 'Responsive Customer Care',
    desc:  'Reach our travel team directly by phone or WhatsApp for attentive assistance before and throughout your trip.',
  },
]

export default function WhyChoose() {
  return (
    <section className="py-24 bg-white" id="about">
      <div className="max-width-container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Image side */}
          <Reveal direction="left">
            <div className="relative h-[420px] sm:h-[500px] lg:h-[560px]">
              <div className="absolute inset-0 rounded-xl overflow-hidden shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=75&auto=format&fit=crop"
                  alt="Zahara Way Travel and Tourism hotel and travel hospitality"
                  width={800}
                  height={533}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="absolute bottom-5 right-4 md:-right-6 bg-white/95 backdrop-blur-md rounded-xl p-4 sm:p-5 shadow-xl border border-gold/30 flex items-center gap-3.5 max-w-[260px] animate-float">
                <div className="w-11 h-11 rounded-full bg-gold/15 flex items-center justify-center flex-shrink-0 text-gold-accessible">
                  <Star size={22} className="fill-gold" />
                </div>
                <div>
                  <strong className="block font-playfair text-sm sm:text-base text-navy font-bold">
                    {BRAND.tagline}
                  </strong>
                  <span className="text-xs text-text-sec">{BRAND.shortName} • {BRAND.countryShort}</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Content side */}
          <Reveal direction="right">
            <div>
              <SectionEyebrow>Why Travel with Us</SectionEyebrow>
              <SectionTitle className="mt-1">
                The Zahara Way<br />
                <em className="text-gold-accessible not-italic font-playfair italic">Difference</em>
              </SectionTitle>
              <GoldDivider />
              <p className="text-text-sec leading-relaxed mb-8 max-w-md">
                We believe seamless travel begins with clear communication and thoughtful planning. Every service we provide is built around your comfort and peace of mind.
              </p>
              <div className="flex flex-col gap-4">
                {features.map(({ icon: Icon, title, desc }) => (
                  <div
                    key={title}
                    className="flex gap-4 items-start p-4 rounded-lg border border-transparent transition-all duration-300 hover:bg-bg-light hover:border-gold/25 hover:shadow-sm-custom hover:translate-x-1 cursor-default"
                  >
                    <div className="w-11 h-11 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                      <Icon size={20} className="text-gold-accessible" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="font-playfair text-base font-semibold text-navy mb-1">{title}</h3>
                      <p className="text-text-sec text-sm leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
