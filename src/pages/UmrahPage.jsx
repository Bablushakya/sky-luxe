import { Moon, Sparkles, MapPin, CheckCircle2, ShieldCheck, HeartHandshake } from 'lucide-react'
import Reveal from '../components/ui/Reveal'
import { SectionEyebrow, SectionTitle, GoldDivider, DemoBadge } from '../components/ui/Typography'
import CtaBand from '../components/sections/CtaBand'
import { UMRAH_PACKAGES } from '../constants/umrahPackages'
import { useCurrency } from '../context/CurrencyContext'
import { useInquiryModal } from '../context/ModalContext'

const UMRAH_STEPS = [
  {
    step: 1,
    title: 'Ihram & Niyyah',
    desc: 'Enter the sacred state of Ihram at the designated Meeqat with clean garments and solemn intention for Umrah.',
  },
  {
    step: 2,
    title: 'Tawaf Al-Umrah',
    desc: 'Circumambulate the Holy Kaaba seven times counter-clockwise, beginning and concluding at the Hajar al-Aswad.',
  },
  {
    step: 3,
    title: 'Sa\'i (Safa & Marwah)',
    desc: 'Walk seven times between the historic hills of Safa and Marwah, commemorating the devotion of Lady Hajar.',
  },
  {
    step: 4,
    title: 'Tahallul (Halq / Taqseer)',
    desc: 'Conclude the Umrah pilgrimage with shaving (Halq) or trimming (Taqseer) of hair, fulfilling the sacred rites.',
  },
]

export default function UmrahPage() {
  const { formatPrice } = useCurrency()
  const { openModal } = useInquiryModal()

  return (
    <>
      {/* Hero Header */}
      <section className="pt-36 pb-20 bg-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?w=1600&q=80&auto=format&fit=crop"
            alt="Masjid al-Haram"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-navy/90 via-navy/80 to-navy" />

        <div className="max-width-container mx-auto px-6 relative z-10 text-center">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/15 border border-gold/30 text-gold font-inter text-xs font-semibold uppercase tracking-widest mb-4">
              <Moon size={14} /> Sacred Journeys
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-1">
              VIP &amp; Luxury Umrah Services
            </h1>
          </Reveal>
          <Reveal delay={0.2}><GoldDivider center /></Reveal>
          <Reveal delay={0.3}>
            <p className="text-white/75 max-w-2xl mx-auto leading-relaxed text-base">
              A serene, seamless journey of devotion. From Clock Tower suites with panoramic Kaaba views to VIP Haramain express transit, our specialized Dubai pilgrimage consultants handle every sacred detail.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Trust credentials banner */}
      <section className="py-6 bg-[#040D1A] border-b border-gold/20 text-xs font-inter text-white/80">
        <div className="max-width-container mx-auto px-6 flex flex-wrap items-center justify-around gap-6">
          <div className="flex items-center gap-2">
            <ShieldCheck size={16} className="text-gold" />
            <span>Authorized Ministry of Hajj &amp; Umrah Partner</span>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles size={16} className="text-gold" />
            <span>5-Star Clock Tower Front Accommodations</span>
          </div>
          <div className="flex items-center gap-2">
            <HeartHandshake size={16} className="text-gold" />
            <span>Dedicated Multi-lingual Spiritual Guide</span>
          </div>
        </div>
      </section>

      {/* Package Tiers Grid */}
      <section className="py-20 bg-bg-light">
        <div className="max-width-container mx-auto px-6">
          <div className="text-center mb-16">
            <Reveal><SectionEyebrow>Bespoke Pilgrimage Tiers</SectionEyebrow></Reveal>
            <Reveal delay={0.1}>
              <SectionTitle>Curated Umrah Packages</SectionTitle>
            </Reveal>
            <Reveal delay={0.2}><GoldDivider center /></Reveal>
            <Reveal delay={0.3}>
              <p className="text-text-sec max-w-lg mx-auto leading-relaxed text-sm">
                Choose the journey that best serves your family or group. Every tier can be customized with private suites and business class flights.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {UMRAH_PACKAGES.map((pkg, i) => (
              <Reveal key={pkg.id} delay={i * 0.08}>
                <div className={`rounded-2xl p-8 bg-white border flex flex-col h-full shadow-sm hover:shadow-xl transition-all duration-300 relative ${
                  pkg.id === 'royal-vip-umrah'
                    ? 'border-gold shadow-gold/20 -translate-y-2'
                    : 'border-gray-200 hover:border-gold/30'
                }`}>
                  {pkg.id === 'royal-vip-umrah' && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gold text-navy font-inter font-bold text-[10px] tracking-widest uppercase shadow">
                      Most Exclusive
                    </span>
                  )}

                  <div className="text-center pb-6 border-b border-gray-100">
                    <span className="font-inter text-xs font-bold uppercase tracking-wider text-gold">
                      {pkg.duration}
                    </span>
                    <h3 className="font-playfair text-2xl font-bold text-navy mt-1 mb-3">
                      {pkg.name}
                    </h3>
                    <div className="font-playfair text-3xl font-bold text-navy">
                      {formatPrice(pkg.price)}
                    </div>
                    <span className="text-xs text-text-sec font-inter">
                      per pilgrim <DemoBadge />
                    </span>
                  </div>

                  {/* Hotels */}
                  <div className="py-6 border-b border-gray-100 flex flex-col gap-3 text-xs">
                    <div className="flex items-start gap-2">
                      <MapPin size={15} className="text-gold flex-shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-navy block">Makkah Accommodation:</strong>
                        <span className="text-text-sec">{pkg.makkahHotel}</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin size={15} className="text-gold flex-shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-navy block">Madinah Accommodation:</strong>
                        <span className="text-text-sec">{pkg.madinahHotel}</span>
                      </div>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="py-6 flex-1">
                    <span className="font-inter text-[11px] font-bold uppercase tracking-wider text-text-sec block mb-3">
                      Package Privileges
                    </span>
                    <ul className="flex flex-col gap-2.5 text-xs text-text-sec">
                      {pkg.features?.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 size={14} className="text-gold flex-shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Actions */}
                  <div className="pt-4 flex flex-col gap-2.5">
                    <button
                      onClick={() => openModal({
                        title: `Umrah Inquiry: ${pkg.name}`,
                        subtitle: `${pkg.duration} • Makkah: ${pkg.makkahHotel} • Price: ${formatPrice(pkg.price)}`,
                      })}
                      className="w-full py-3 rounded-lg bg-navy hover:bg-gold text-white hover:text-navy font-inter font-semibold text-xs tracking-wider uppercase transition-colors"
                    >
                      Inquire About Package
                    </button>
                    <a
                      href={`https://wa.me/971567810135?text=Hello%20Sky%20Luxe,%20I%20would%20like%20to%20book%20the%20${encodeURIComponent(pkg.name)}.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 rounded-lg bg-[#25D366]/10 hover:bg-[#25D366] text-green-700 hover:text-white font-inter font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
                    >
                      WhatsApp Specialist
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Step by step spiritual guide */}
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
                  <h4 className="font-playfair text-xl font-bold text-navy mb-2">
                    {title}
                  </h4>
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
