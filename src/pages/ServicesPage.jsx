import { useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { CheckCircle2, ArrowRight, Sparkles, Compass, ShieldCheck } from 'lucide-react'
import Seo from '../components/seo/Seo'
import { buildBreadcrumbSchema, buildServiceCatalogSchema } from '../utils/seoSchemas'
import Reveal from '../components/ui/Reveal'
import { SectionEyebrow, SectionTitle, GoldDivider } from '../components/ui/Typography'
import CtaBand from '../components/sections/CtaBand'
import PartnerMarquee from '../components/sections/PartnerMarquee'
import VisaDestinationsGrid from '../components/sections/VisaDestinationsGrid'
import { SERVICE_CATEGORIES } from '../constants/services'
import { useInquiryModal } from '../context/ModalContext'
import { BRAND } from '../config/brand'

const SUPPORT_HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    title: 'Documentation & Visa Guidance',
    subtitle: 'Oman, Qatar, Saudi Arabia & UAE Visa Assistance',
    desc: 'Serving customers across the UAE with clear document checklists and application guidance for Oman, Qatar, Saudi Arabia, and UAE visa services. Final decisions remain subject to the relevant authorities.',
  },
  {
    icon: Compass,
    title: 'End-to-End Travel Coordination',
    subtitle: 'Flights, Hotels & Custom Packages',
    desc: 'Combine international or domestic flights, hotel reservations, and custom family or destination-based tour packages into one smooth plan.',
  },
]

const SERVICES_SCHEMA = [
  buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
  ]),
  buildServiceCatalogSchema(SERVICE_CATEGORIES),
]

export default function ServicesPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const activeCategory = searchParams.get('category') || 'all'
  const highlightedService = searchParams.get('service') || ''
  const { openModal } = useInquiryModal()

  useEffect(() => {
    if (activeCategory && activeCategory !== 'all') {
      const el = document.getElementById(activeCategory)
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }, 150)
      }
    }
  }, [activeCategory, highlightedService])

  const visibleCategories = activeCategory === 'all'
    ? SERVICE_CATEGORIES
    : SERVICE_CATEGORIES.filter(c => c.id === activeCategory)

  return (
    <>
      <Seo
        title="Visa, Flight, Hotel & Holiday Services in UAE"
        path="/services"
        description="Explore Zahara Way Travel and Tourism services in the UAE: Saudi Arabia tourist, 1-year multiple entry and Umrah visa assistance, UAE tourist visas, flight bookings, hotel reservations, and custom holiday packages."
        schema={SERVICES_SCHEMA}
      />

      {/* Hero Header */}
      <section className="pt-36 pb-20 bg-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&q=80&auto=format&fit=crop"
            alt={`${BRAND.name} Travel Services`}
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
          <Reveal><SectionEyebrow light>{BRAND.name}</SectionEyebrow></Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-1">
              Our Travel &amp; Visa Services
            </h1>
          </Reveal>
          <Reveal delay={0.2}><GoldDivider center /></Reveal>
          <Reveal delay={0.3}>
            <p className="text-white/75 max-w-2xl mx-auto leading-relaxed text-base">
              Serving customers across the UAE with visa assistance for Oman, Qatar, Saudi Arabia, and the UAE — plus international and domestic flight bookings, hotel reservations, and tailored holiday packages.
            </p>
          </Reveal>
        </div>
      </section>

      <PartnerMarquee />

      {/* Category Filter Pills & Core 4 Divisions */}
      <section className="py-20 bg-bg-light">
        <div className="max-width-container mx-auto px-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-12 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setSearchParams({})}
              className={`px-4 py-2 rounded-full font-inter text-xs font-semibold tracking-wider uppercase transition-all ${
                activeCategory === 'all'
                  ? 'bg-navy text-gold shadow-sm'
                  : 'bg-bg-light text-text-sec hover:bg-gray-200'
              }`}
            >
              All Services
            </button>
            {SERVICE_CATEGORIES.map(cat => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSearchParams({ category: cat.id })}
                className={`px-4 py-2 rounded-full font-inter text-xs font-semibold tracking-wider uppercase transition-all ${
                  activeCategory === cat.id
                    ? 'bg-gold text-navy shadow-sm'
                    : 'bg-bg-light text-text-sec hover:bg-gray-200'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>

          {highlightedService && (
            <div className="mb-10 p-5 rounded-2xl bg-navy text-white border border-gold/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gold/20 text-gold flex items-center justify-center flex-shrink-0">
                  <Sparkles size={18} />
                </div>
                <div>
                  <span className="font-inter text-[10px] uppercase tracking-widest text-gold block">
                    Selected Service
                  </span>
                  <h2 className="font-playfair text-xl font-bold text-white">
                    {highlightedService}
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  openModal({
                    title: `Request: ${highlightedService}`,
                    service: highlightedService,
                  })
                }
                className="px-5 py-2.5 rounded-full bg-gold text-navy font-inter font-bold text-xs uppercase tracking-wider hover:bg-gold-light transition-colors flex items-center gap-2 flex-shrink-0"
              >
                Inquire for {highlightedService}
                <ArrowRight size={14} />
              </button>
            </div>
          )}

          <div className={`grid grid-cols-1 ${visibleCategories.length === 1 ? 'max-w-4xl mx-auto' : 'lg:grid-cols-2'} gap-8`}>
            {visibleCategories.map((cat, i) => {
              const Icon = cat.icon
              return (
                <Reveal key={cat.id} delay={i * 0.06}>
                  <div
                    id={cat.id}
                    className="scroll-mt-28 p-8 rounded-2xl bg-white border border-gray-100 hover:border-gold/35 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full"
                  >
                    <div className="flex items-start justify-between gap-4 mb-5">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-gold/15 border border-gold/25 flex items-center justify-center text-gold flex-shrink-0">
                          <Icon size={26} />
                        </div>
                        <div>
                          <span className="font-inter text-[10px] font-bold uppercase tracking-widest text-gold-accessible block">
                            {cat.number} • {cat.subtitle}
                          </span>
                          <h2 className="font-playfair text-2xl font-bold text-navy">
                            {cat.title}
                          </h2>
                        </div>
                      </div>
                    </div>

                    <p className="text-text-sec text-sm leading-relaxed mb-6">
                      {cat.desc}
                    </p>

                    <div className="mb-6 flex-1">
                      <span className="font-inter text-[11px] font-bold uppercase tracking-wider text-navy/70 block mb-3">
                        Included Services (Click any service to inquire)
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {cat.items.map(item => {
                          const isHighlighted = highlightedService === item
                          return (
                            <button
                              key={item}
                              type="button"
                              onClick={() =>
                                openModal({
                                  title: `Service Inquiry: ${item}`,
                                  service: item,
                                  subtitle: `${cat.title} — ${BRAND.name}`,
                                })
                              }
                              className={`text-left px-3.5 py-2.5 rounded-xl border text-xs font-inter transition-all flex items-center justify-between gap-2 group ${
                                isHighlighted
                                  ? 'bg-gold/15 border-gold text-navy font-semibold shadow-sm'
                                  : 'bg-bg-light border-gray-100 text-navy/85 hover:border-gold/40 hover:bg-gold/5'
                              }`}
                            >
                              <span className="flex items-center gap-2">
                                <CheckCircle2 size={14} className="text-gold flex-shrink-0" />
                                <span>{item}</span>
                              </span>
                              <ArrowRight size={12} className="text-gold opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    <div className="pt-5 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
                      {cat.id === 'holiday-tour-packages' ? (
                        <Link
                          to="/packages"
                          className="text-xs font-inter font-semibold text-navy hover:text-gold-accessible transition-colors inline-flex items-center gap-1"
                        >
                          Browse Holiday Packages
                          <ArrowRight size={13} />
                        </Link>
                      ) : cat.id === 'visa-services' ? (
                        <Link
                          to="/umrah"
                          className="text-xs font-inter font-semibold text-navy hover:text-gold-accessible transition-colors inline-flex items-center gap-1"
                        >
                          View Umrah &amp; Saudi Visas
                          <ArrowRight size={13} />
                        </Link>
                      ) : (
                        <span className="text-xs font-inter text-text-sec">
                          {BRAND.serviceHours}
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() =>
                          openModal({
                            title: `Inquiry: ${cat.title}`,
                            service: cat.items[0],
                            subtitle: `${cat.subtitle} — ${BRAND.name}`,
                          })
                        }
                        className="px-5 py-2.5 rounded-lg bg-navy hover:bg-gold text-white hover:text-navy font-inter font-semibold text-xs uppercase tracking-wider transition-colors inline-flex items-center gap-2"
                      >
                        Inquire for {cat.shortTitle}
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>

          <div className="mt-16">
            <VisaDestinationsGrid />
          </div>

          <div className="mt-16">
            <div className="text-center mb-10">
              <SectionEyebrow>How We Work</SectionEyebrow>
              <SectionTitle>Dedicated Travel Support</SectionTitle>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SUPPORT_HIGHLIGHTS.map(({ icon: Icon, title, subtitle, desc }) => (
                <div
                  key={title}
                  className="p-7 rounded-2xl bg-white border border-gray-100 flex flex-col sm:flex-row items-start gap-5 hover:border-gold/30 transition-all shadow-sm"
                >
                  <div className="w-12 h-12 rounded-xl bg-navy text-gold flex items-center justify-center flex-shrink-0">
                    <Icon size={22} />
                  </div>
                  <div className="flex-1">
                    <span className="font-inter text-[10px] font-bold uppercase tracking-wider text-gold-accessible">
                      {subtitle}
                    </span>
                    <h3 className="font-playfair text-xl font-bold text-navy mt-0.5 mb-2">
                      {title}
                    </h3>
                    <p className="text-xs text-text-sec leading-relaxed mb-4">
                      {desc}
                    </p>
                    <button
                      type="button"
                      onClick={() => openModal({ title: `Inquiry: ${title}` })}
                      className="text-xs font-inter font-semibold text-gold-accessible hover:text-navy inline-flex items-center gap-1 transition-colors"
                    >
                      Inquire Now
                      <ArrowRight size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
