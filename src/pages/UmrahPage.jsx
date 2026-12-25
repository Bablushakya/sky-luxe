import { Moon, Sparkles, MapPin, CheckCircle2, ShieldCheck, HeartHandshake } from 'lucide-react'
import Seo from '../components/seo/Seo'
import { buildBreadcrumbSchema, buildServiceSchema } from '../utils/seoSchemas'
import Reveal from '../components/ui/Reveal'
import { SectionEyebrow, SectionTitle, GoldDivider } from '../components/ui/Typography'
import CtaBand from '../components/sections/CtaBand'
import { UMRAH_OPTIONS } from '../constants/umrahPackages'
import { useInquiryModal } from '../context/ModalContext'
import { BRAND, buildWhatsAppUrl } from '../config/brand'

const UMRAH_STEPS = [
  {
    step: 1,
    title: 'Ihram & Niyyah',
    desc: 'Enter the sacred state of Ihram at the designated Meeqat with intention for performing Umrah.',
  },
  {
    step: 2,
    title: 'Tawaf Al-Umrah',
    desc: 'Circumambulate the Holy Kaaba seven times, beginning and concluding at the Hajar al-Aswad.',
  },
  {
    step: 3,
    title: 'Sa\'i (Safa & Marwah)',
    desc: 'Walk seven times between the hills of Safa and Marwah in Masjid al-Haram.',
  },
  {
    step: 4,
    title: 'Tahallul (Halq / Taqseer)',
    desc: 'Conclude the Umrah rites with shaving (Halq) or trimming (Taqseer) of hair.',
  },
]

const UMRAH_SCHEMA = [
  buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Umrah & Saudi Arabia Visas', path: '/umrah' },
  ]),
  buildServiceSchema({
    name: 'Umrah & Saudi Arabia Visa Assistance',
    description: 'Saudi Arabia Umrah Visa assistance, Saudi Tourist Visa, 1-Year Multiple Entry Visa guidance, flight bookings, and hotel reservations in Makkah and Madinah from the UAE.',
    serviceType: 'Umrah Visa & Travel Assistance',
    path: '/umrah',
  }),
]

export default function UmrahPage() {
  const { openModal } = useInquiryModal()

  return (
    <>
      <Seo
        title="Umrah & Saudi Arabia Visa Assistance UAE"
        path="/umrah"
        description="Saudi Arabia Umrah Visa assistance, Saudi Tourist Visa, and 1-Year Multiple Entry Visa guidance with flight bookings and hotel reservations in Makkah and Madinah from the UAE."
        schema={UMRAH_SCHEMA}
      />

      {/* Hero Header */}
      <section className="pt-36 pb-20 bg-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?w=1600&q=80&auto=format&fit=crop"
            alt="Masjid al-Haram in Makkah"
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
          <Reveal>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/15 border border-gold/30 text-gold font-inter text-xs font-semibold uppercase tracking-widest mb-4">
              <Moon size={14} /> Umrah &amp; Saudi Visa Support
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-1">
              Umrah &amp; Saudi Arabia Travel Assistance
            </h1>
          </Reveal>
          <Reveal delay={0.2}><GoldDivider center /></Reveal>
          <Reveal delay={0.3}>
            <p className="text-white/75 max-w-2xl mx-auto leading-relaxed text-base">
              {BRAND.name} provides Saudi Arabia Umrah Visa guidance, Tourist and 1-Year Multiple Entry Visa assistance, flight bookings, and hotel reservations in Makkah and Madinah.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Support Pillars */}
      <section className="py-6 bg-[#040D1A] border-b border-gold/20 text-xs font-inter text-white/80">
        <div className="max-width-container mx-auto px-6 flex flex-wrap items-center justify-around gap-6">
          <div className="flex items-center gap-2">
            <ShieldCheck size={16} className="text-gold" />
            <span>Saudi Arabia Umrah &amp; Tourist Visa Guidance</span>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles size={16} className="text-gold" />
            <span>Makkah &amp; Madinah Hotel Arrangements</span>
          </div>
          <div className="flex items-center gap-2">
            <HeartHandshake size={16} className="text-gold" />
            <span>Dedicated UAE Phone &amp; WhatsApp Support</span>
          </div>
        </div>
      </section>

      {/* Options Grid */}
      <section className="py-20 bg-bg-light">
        <div className="max-width-container mx-auto px-6">
          <div className="text-center mb-16">
            <Reveal><SectionEyebrow>Tailored Assistance</SectionEyebrow></Reveal>
            <Reveal delay={0.1}>
              <SectionTitle>Umrah &amp; Saudi Travel Options</SectionTitle>
            </Reveal>
            <Reveal delay={0.2}><GoldDivider center /></Reveal>
            <Reveal delay={0.3}>
              <p className="text-text-sec max-w-lg mx-auto leading-relaxed text-sm">
                Whether you only need Saudi Arabia Umrah Visa assistance or complete flight and hotel coordination for your family, we arrange options around your travel dates.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {UMRAH_OPTIONS.map((opt, i) => {
              const waHref = buildWhatsAppUrl(
                `Assalamu Alaikum ${BRAND.name}!\n\nI would like to enquire about *${opt.name}*.\n\nPlease share details, pricing and availability.\n\nJazakAllah Khair!`
              )
              return (
                <Reveal key={opt.id} delay={i * 0.08}>
                  <div className="rounded-2xl p-8 bg-white border border-gray-200 hover:border-gold/40 flex flex-col h-full shadow-sm hover:shadow-xl transition-all duration-300 relative">
                    <div className="text-center pb-6 border-b border-gray-100">
                      <span className="font-inter text-xs font-bold uppercase tracking-wider text-gold-accessible">
                        {opt.tier}
                      </span>
                      <h2 className="font-playfair text-2xl font-bold text-navy mt-1 mb-2">
                        {opt.name}
                      </h2>
                      <p className="text-xs text-text-sec font-inter">
                        {opt.subtitle}
                      </p>
                    </div>

                    <div className="py-6 border-b border-gray-100 flex flex-col gap-3 text-xs">
                      <div className="flex items-start gap-2">
                        <MapPin size={15} className="text-gold flex-shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-navy block">Makkah:</strong>
                          <span className="text-text-sec">{opt.makkahHotel}</span>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <MapPin size={15} className="text-gold flex-shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-navy block">Madinah:</strong>
                          <span className="text-text-sec">{opt.madinahHotel}</span>
                        </div>
                      </div>
                    </div>

                    <div className="py-6 flex-1">
                      <span className="font-inter text-[11px] font-bold uppercase tracking-wider text-text-sec block mb-3">
                        Support Included
                      </span>
                      <ul className="flex flex-col gap-2.5 text-xs text-text-sec">
                        {opt.features?.map((feat, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle2 size={14} className="text-gold flex-shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 flex flex-col gap-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          openModal({
                            title: opt.name,
                            service: 'Umrah Travel & Visa Assistance',
                            destination: 'Makkah & Madinah, Saudi Arabia',
                          })
                        }
                        className="w-full py-3 rounded-lg bg-navy hover:bg-gold text-white hover:text-navy font-inter font-semibold text-xs tracking-wider uppercase transition-colors"
                      >
                        Inquire Now
                      </button>
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2.5 rounded-lg bg-[#25D366]/10 hover:bg-[#25D366] text-green-800 hover:text-navy font-inter font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
                      >
                        WhatsApp Travel Desk
                      </a>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Step by step guide */}
      <section className="py-20 bg-white">
        <div className="max-width-container mx-auto px-6">
          <div className="text-center mb-14">
            <Reveal><SectionEyebrow>Pilgrimage Essentials</SectionEyebrow></Reveal>
            <Reveal delay={0.1}>
              <SectionTitle>Four Sacred Rites of Umrah</SectionTitle>
            </Reveal>
            <Reveal delay={0.2}><GoldDivider center /></Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {UMRAH_STEPS.map(({ step, title, desc }, i) => (
              <Reveal key={step} delay={i * 0.08}>
                <div className="p-6 rounded-xl bg-bg-light border border-gray-100 h-full flex flex-col">
                  <div className="w-12 h-12 rounded-full bg-gold/15 text-navy font-playfair font-bold text-xl flex items-center justify-center mb-4">
                    0{step}
                  </div>
                  <h3 className="font-playfair text-xl font-bold text-navy mb-2">
                    {title}
                  </h3>
                  <p className="text-xs text-text-sec leading-relaxed flex-1">
                    {desc}
                  </p>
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
