import { Link } from 'react-router-dom'
import { ArrowRight, MessageSquare } from 'lucide-react'
import Seo from '../components/seo/Seo'
import { buildBreadcrumbSchema, buildPackageCatalogSchema } from '../utils/seoSchemas'
import Reveal from '../components/ui/Reveal'
import { SectionEyebrow, GoldDivider } from '../components/ui/Typography'
import { FeaturedPackageShowcase } from '../components/sections/FeaturedPackages'
import CtaBand from '../components/sections/CtaBand'
import { PACKAGES } from '../constants/packages'
import { useInquiryModal } from '../context/ModalContext'
import { BRAND } from '../config/brand'

const PACKAGES_SCHEMA = [
  buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Holiday Packages', path: '/packages' },
  ]),
  buildPackageCatalogSchema(PACKAGES),
]

export default function Packages() {
  const { openModal } = useInquiryModal()

  return (
    <>
      <Seo
        title="Holiday & Tour Packages from UAE"
        path="/packages"
        description="Explore curated holiday package planning from the UAE with Zahara Way Travel and Tourism."
        schema={PACKAGES_SCHEMA}
      />

      {/* Page Hero */}
      <section className="pt-36 pb-20 bg-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1600&q=80&auto=format&fit=crop"
            alt="Holiday Package from UAE"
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
              Holiday &amp; Tour Packages
            </h1>
          </Reveal>
          <Reveal delay={0.2}><GoldDivider center /></Reveal>
          <Reveal delay={0.3}>
            <p className="text-white/75 max-w-xl mx-auto leading-relaxed text-base">
              Curated travel arrangements tailored from the UAE around your preferred dates, hotel standard, and group requirements.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Featured Package Section */}
      <section className="py-20 bg-bg-light">
        <div className="max-width-container mx-auto px-6">
          {PACKAGES.length === 1 ? (
            <Reveal>
              <FeaturedPackageShowcase pkg={PACKAGES[0]} />
            </Reveal>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {PACKAGES.map((pkg, i) => (
                <Reveal key={pkg.slug} delay={i * 0.05}>
                  <div className="group bg-white rounded-xl overflow-hidden border border-gray-100 hover:border-gold/30 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col h-full">
                    <div className="relative h-60 overflow-hidden flex-shrink-0">
                      <img
                        src={pkg.image}
                        alt={pkg.title}
                        width={900}
                        height={600}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                        decoding="async"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-black/20" />
                      <span className="absolute top-3 left-3 bg-navy/90 backdrop-blur-md text-white font-inter text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded">
                        {pkg.tag}
                      </span>
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <span className="font-inter text-[11px] font-bold uppercase tracking-widest text-gold-accessible mb-1">
                        {pkg.duration}
                      </span>
                      <h2 className="font-playfair text-xl font-bold text-navy mb-2">
                        {pkg.title}
                      </h2>
                      <p className="text-text-sec text-xs leading-relaxed mb-5 flex-1">
                        {pkg.desc}
                      </p>
                      <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
                        <span className="font-playfair text-base font-bold text-navy">Quote on Request</span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openModal({ title: `Inquiry: ${pkg.title}`, service: 'International Holiday Packages', destination: pkg.title })}
                            className="p-2 rounded border border-gold/40 text-navy hover:bg-gold transition-colors"
                            aria-label={`Quick inquiry for ${pkg.title}`}
                          >
                            <MessageSquare size={14} />
                          </button>
                          <Link to={`/packages/${pkg.slug}`} className="inline-flex items-center gap-1 px-3.5 py-2 rounded bg-navy text-white text-xs font-inter font-semibold hover:bg-gold hover:text-navy transition-colors">
                            Itinerary
                            <ArrowRight size={13} />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <CtaBand />
    </>
  )
}
