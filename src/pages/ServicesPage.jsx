import { Plane, Hotel, CreditCard, Car, Compass, Building2, CheckCircle2, ArrowRight } from 'lucide-react'
import Reveal from '../components/ui/Reveal'
import { SectionEyebrow, GoldDivider } from '../components/ui/Typography'
import CtaBand from '../components/sections/CtaBand'
import PartnerMarquee from '../components/sections/PartnerMarquee'
import { useInquiryModal } from '../context/ModalContext'

const DETAILED_SERVICES = [
  {
    icon: Plane,
    title: 'Aviation & Flight Ticketing',
    subtitle: 'First, Business & Private Charters',
    desc: 'Access exclusive corporate airline seat allocations with preferential change policies, seat reservations, and airport fast-track lounge services worldwide.',
    perks: ['Complimentary seat selection & extra baggage', 'Direct Emirates & Etihad partner inventory', 'Discreet private jet charters across GCC & Europe'],
  },
  {
    icon: Hotel,
    title: '5★ Luxury Hotels & Private Atolls',
    subtitle: 'VIP Status & Complimentary Upgrades',
    desc: 'Unlock preferred rates and elite amenities at leading luxury hotel brands including Four Seasons, Jumeirah, Aman, and The Ritz-Carlton.',
    perks: ['Complimentary room upgrade upon availability', 'Daily gourmet breakfast for two included', '$100 resort / spa dining credit at partner hotels'],
  },
  {
    icon: CreditCard,
    title: 'Global Visa Assistance',
    subtitle: 'Seamless Processing for UAE Residents',
    desc: 'Take the hassle out of embassy appointments and document requirements. Comprehensive visa concierge for Schengen, UK, US, Saudi, Japan, and Turkey.',
    perks: ['Complete document checklist verification', 'Priority embassy biometric appointments', 'Fast-track electronic eVisa issuance within 24–48h'],
  },
  {
    icon: Car,
    title: 'Chauffeur & Airport Limousines',
    subtitle: 'Mercedes S-Class, Maybach & Sprinters',
    desc: 'Arrive in uncompromised elegance. Professional multi-lingual chauffeurs, airport tarmac meet-and-greet, and private intercity vehicle transfers.',
    perks: ['Flight-tracked airport pickups with zero wait time', 'Pristine late-model Mercedes-Benz fleet', 'Discreet executive security drivers on demand'],
  },
  {
    icon: Compass,
    title: 'Bespoke Private Itineraries',
    subtitle: 'Tailor-Made Vacation Design',
    desc: 'Craft every moment of your vacation with our senior travel designers. From private island picnics to Michelin-starred culinary reservations.',
    perks: ['One-on-one consultation with destination specialist', 'Private yacht charters and helicopter tours', 'Exclusive after-hours museum & palace admissions'],
  },
  {
    icon: Building2,
    title: 'Corporate Travel & MICE',
    subtitle: 'Executive Delegations & Conferences',
    desc: 'Streamlined corporate mobility for businesses, government delegations, and VIP incentive trips with dedicated account management.',
    perks: ['Centralized monthly corporate billing options', '24/7 dedicated corporate flight desk', 'Complete venue booking and event logistics'],
  },
]

export default function ServicesPage() {
  const { openModal } = useInquiryModal()

  return (
    <>
      {/* Hero Header */}
      <section className="pt-36 pb-20 bg-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1600&q=80&auto=format&fit=crop"
            alt="Luxury Services"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-navy/90 via-navy/80 to-navy" />

        <div className="max-width-container mx-auto px-6 relative z-10 text-center">
          <Reveal><SectionEyebrow>Comprehensive Travel Suite</SectionEyebrow></Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-1">
              Our Premium Services
            </h1>
          </Reveal>
          <Reveal delay={0.2}><GoldDivider center /></Reveal>
          <Reveal delay={0.3}>
            <p className="text-white/75 max-w-xl mx-auto leading-relaxed text-base">
              Every dimension of luxury travel handled under one roof with Dubai’s highest standards of discretion and excellence.
            </p>
          </Reveal>
        </div>
      </section>

      <PartnerMarquee />

      {/* Services Grid */}
      <section className="py-20 bg-bg-light">
        <div className="max-width-container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {DETAILED_SERVICES.map(({ icon: Icon, title, subtitle, desc, perks }, i) => (
              <Reveal key={title} delay={i * 0.06}>
                <div className="p-8 rounded-2xl bg-white border border-gray-100 hover:border-gold/30 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full">
                  <div className="w-14 h-14 rounded-xl bg-gold/15 flex items-center justify-center mb-6 text-gold">
                    <Icon size={28} />
                  </div>
                  <span className="font-inter text-[10px] font-bold uppercase tracking-wider text-gold mb-1">
                    {subtitle}
                  </span>
                  <h3 className="font-playfair text-2xl font-bold text-navy mb-3">
                    {title}
                  </h3>
                  <p className="text-text-sec text-xs leading-relaxed mb-6">
                    {desc}
                  </p>

                  <div className="mt-auto pt-6 border-t border-gray-100">
                    <span className="font-inter text-[11px] font-bold uppercase text-navy block mb-3">
                      Exclusive Perks
                    </span>
                    <ul className="flex flex-col gap-2 text-xs text-text-sec mb-6">
                      {perks.map((p, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 size={14} className="text-gold flex-shrink-0 mt-0.5" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      onClick={() => openModal({ title: `Service Request: ${title}`, subtitle })}
                      className="w-full py-2.5 rounded-lg bg-navy hover:bg-gold text-white hover:text-navy font-inter font-semibold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
                    >
                      Inquire Service
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
