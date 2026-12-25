import { CheckCircle2, Compass, ShieldCheck, HeartHandshake } from 'lucide-react'
import Seo from '../components/seo/Seo'
import { buildBreadcrumbSchema } from '../utils/seoSchemas'
import Reveal from '../components/ui/Reveal'
import { SectionEyebrow, SectionTitle, GoldDivider } from '../components/ui/Typography'
import WhyChoose from '../components/sections/WhyChoose'
import Testimonials from '../components/sections/Testimonials'
import PartnerMarquee from '../components/sections/PartnerMarquee'
import CtaBand from '../components/sections/CtaBand'
import { BRAND } from '../config/brand'

const VALUES = [
  {
    icon: Compass,
    title: 'Tailored Travel Solutions',
    bio: 'Every itinerary, flight routing, and hotel arrangement is matched carefully to your dates, group size, and preferences.',
  },
  {
    icon: ShieldCheck,
    title: 'Clear Visa Guidance',
    bio: 'Structured application assistance and documentation checklists for Oman, Qatar, Saudi Arabia, and United Arab Emirates visa services.',
  },
  {
    icon: HeartHandshake,
    title: 'UAE-Focused Service Care',
    bio: 'Responsive communication by phone and WhatsApp so travellers across the UAE always have dependable support.',
  },
]

const ABOUT_SCHEMA = buildBreadcrumbSchema([
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
])

export default function About() {
  return (
    <>
      <Seo
        title="About Us | UAE Travel Agency"
        path="/about"
        description="Learn about Zahara Way Travel and Tourism — serving customers across the UAE with visa assistance for Oman, Qatar, Saudi Arabia, and the UAE, plus flights, hotels, and holiday planning."
        schema={ABOUT_SCHEMA}
      />

      {/* Page Hero */}
      <section className="pt-36 pb-20 bg-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1600&q=80&auto=format&fit=crop"
            alt={`${BRAND.name} — UAE Travel Agency`}
            width={1600}
            height={900}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-navy/90 via-navy/80 to-navy" />

        <div className="max-width-container mx-auto px-6 relative z-10 text-center">
          <Reveal><SectionEyebrow light>{BRAND.tagline}</SectionEyebrow></Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-1">
              About {BRAND.shortName}
            </h1>
          </Reveal>
          <Reveal delay={0.2}><GoldDivider center /></Reveal>
          <Reveal delay={0.3}>
            <p className="text-white/75 max-w-xl mx-auto leading-relaxed text-base">
              A dedicated UAE travel agency committed to making visa assistance, flight bookings, hotel reservations, and holiday planning seamless and trustworthy.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Story & Mission */}
      <section className="py-20 bg-white">
        <div className="max-width-container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <Reveal direction="left">
              <div>
                <SectionEyebrow>Who We Are</SectionEyebrow>
                <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-navy mt-1 mb-3">
                  Trusted Travel Planning<br />for UAE Travellers
                </h2>
                <GoldDivider />
                <p className="text-text-sec text-base leading-relaxed mb-6">
                  <strong>{BRAND.name}</strong> serves individuals, families, and groups across the United Arab Emirates with reliable travel coordination and personal attention.
                </p>
                <p className="text-text-sec text-base leading-relaxed mb-8">
                  Guided by our promise — <em>"{BRAND.tagline}"</em> — we serve customers across the UAE with visa assistance for Oman, Qatar, Saudi Arabia, and the United Arab Emirates, alongside flight bookings, hotel reservations, and custom holiday packages.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-inter text-navy">
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-bg-light">
                    <CheckCircle2 size={16} className="text-gold flex-shrink-0" />
                    <span>Oman, Qatar, Saudi &amp; UAE Visas</span>
                  </div>
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-bg-light">
                    <CheckCircle2 size={16} className="text-gold flex-shrink-0" />
                    <span>International &amp; Domestic Flights</span>
                  </div>
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-bg-light">
                    <CheckCircle2 size={16} className="text-gold flex-shrink-0" />
                    <span>Hotel Reservation Assistance</span>
                  </div>
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-bg-light">
                    <CheckCircle2 size={16} className="text-gold flex-shrink-0" />
                    <span>Custom &amp; Family Tour Packages</span>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal direction="right">
              <div className="relative">
                <div className="rounded-2xl overflow-hidden shadow-2xl border border-gold/20 h-[380px] sm:h-[460px]">
                  <img
                    src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=900&q=80&auto=format&fit=crop"
                    alt="Hospitality and curated travel planning"
                    width={900}
                    height={600}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:left-4 bg-navy text-white p-5 rounded-xl border border-gold/40 shadow-xl max-w-xs">
                  <div className="font-playfair text-xl font-bold text-gold">{BRAND.tagline}</div>
                  <div className="font-inter text-xs font-semibold text-white mt-1">{BRAND.name}</div>
                  <div className="text-[11px] text-white/70 mt-0.5">Personalized travel assistance for UAE customers.</div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <PartnerMarquee />

      {/* Core Principles */}
      <section className="py-20 bg-bg-light">
        <div className="max-width-container mx-auto px-6">
          <div className="text-center mb-16">
            <Reveal><SectionEyebrow>Our Commitment</SectionEyebrow></Reveal>
            <Reveal delay={0.1}>
              <SectionTitle>How We Support Every Journey</SectionTitle>
            </Reveal>
            <Reveal delay={0.2}><GoldDivider center /></Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {VALUES.map((item, i) => {
              const Icon = item.icon
              return (
                <Reveal key={item.title} delay={i * 0.08}>
                  <div className="p-8 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-lg transition-all text-center h-full">
                    <div className="w-16 h-16 rounded-full bg-navy text-gold flex items-center justify-center mx-auto mb-5 border-2 border-gold/40">
                      <Icon size={26} />
                    </div>
                    <h3 className="font-playfair text-xl font-bold text-navy mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-text-sec leading-relaxed">
                      {item.bio}
                    </p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <WhyChoose />
      <Testimonials />
      <CtaBand />
    </>
  )
}
