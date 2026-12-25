import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, ArrowRight, MessageSquare, Compass } from 'lucide-react'
import Seo from '../components/seo/Seo'
import { buildBreadcrumbSchema, buildPackageCatalogSchema } from '../utils/seoSchemas'
import Reveal from '../components/ui/Reveal'
import { SectionEyebrow, GoldDivider } from '../components/ui/Typography'
import CtaBand from '../components/sections/CtaBand'
import { PACKAGES } from '../constants/packages'
import { useInquiryModal } from '../context/ModalContext'
import { BRAND } from '../config/brand'

const CATEGORIES = ['All', 'UAE & Regional', 'Island & Beach', 'Cultural & Discovery']

const PACKAGES_SCHEMA = [
  buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Holiday Packages', path: '/packages' },
  ]),
  buildPackageCatalogSchema(PACKAGES),
]

export default function Packages() {
  const [selectedCat, setSelectedCat] = useState('All')
  const [search, setSearch] = useState('')
  const { openModal } = useInquiryModal()

  const filtered = PACKAGES.filter(p => {
    const matchesCat = selectedCat === 'All' || p.category === selectedCat
    const matchesSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.desc.toLowerCase().includes(search.toLowerCase())
    return matchesCat && matchesSearch
  })

  return (
    <>
      <Seo
        title="Holiday & Tour Packages from UAE"
        path="/packages"
        description="Browse custom international holiday packages, family tours, and destination-based getaways arranged from the UAE by Zahara Way Travel and Tourism."
        schema={PACKAGES_SCHEMA}
      />

      {/* Page Hero */}
      <section className="pt-36 pb-20 bg-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&q=80&auto=format&fit=crop"
            alt="International Holiday Packages from UAE"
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
              International holiday packages, family getaways, and custom tour itineraries designed around your preferred travel dates and requirements.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Catalog & Filter Section */}
      <section className="py-16 bg-bg-light">
        <div className="max-width-container mx-auto px-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 mb-12 flex flex-col lg:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1.5 w-full lg:w-auto">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCat(cat)}
                  className={`px-4 py-2 rounded-full font-inter text-xs font-semibold tracking-wider uppercase transition-all ${
                    selectedCat === cat
                      ? 'bg-gold text-navy shadow-sm'
                      : 'bg-bg-light text-text-sec hover:bg-gray-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search packages..."
                aria-label="Search holiday packages"
                className="w-full pl-9 pr-3.5 py-2 bg-bg-light border border-gray-200 rounded-full text-xs text-navy focus:border-gold focus:ring-1 focus:ring-gold outline-none"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-xl border border-gray-100">
              <Compass size={40} className="text-gold mx-auto mb-3" />
              <h2 className="font-playfair text-2xl font-bold text-navy mb-2">No Packages Matched</h2>
              <p className="text-text-sec text-sm mb-5">Try another category or request a custom itinerary tailored to your destination.</p>
              <button
                type="button"
                onClick={() => openModal({ title: 'Custom Tour Package Request', service: 'Custom / Family Tour Packages' })}
                className="px-5 py-2.5 rounded-lg bg-gold text-navy font-inter font-bold text-xs uppercase tracking-wider"
              >
                Request Custom Package
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((pkg, i) => (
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
                      <span className="absolute bottom-3 left-3 bg-white/15 backdrop-blur-md text-white font-inter text-[10px] font-medium px-2.5 py-1 rounded-full">
                        {pkg.category}
                      </span>
                    </div>

                    <div className="p-6 flex flex-col flex-1">
                      <span className="font-inter text-[11px] font-bold uppercase tracking-widest text-gold-accessible mb-1">
                        {pkg.duration}
                      </span>
                      <h2 className="font-playfair text-xl font-bold text-navy mb-2 group-hover:text-gold-accessible transition-colors">
                        {pkg.title}
                      </h2>
                      <p className="text-text-sec text-xs leading-relaxed mb-5 line-clamp-2">
                        {pkg.desc}
                      </p>

                      <div className="flex flex-wrap gap-1 mb-6">
                        {pkg.includes?.slice(0, 2).map((item) => (
                          <span key={item} className="text-[10px] font-inter px-2 py-0.5 rounded bg-bg-light text-navy/70 border border-gray-100">
                            ✓ {item}
                          </span>
                        ))}
                      </div>

                      <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
                        <div>
                          <div className="text-[10px] uppercase font-inter text-text-sec">Tailor-Made</div>
                          <div className="font-playfair text-base font-bold text-navy">
                            Quote on Request
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              openModal({
                                title: `Inquiry: ${pkg.title}`,
                                service: 'International Holiday Packages',
                                destination: pkg.title,
                              })
                            }
                            className="p-2 rounded border border-gold/40 text-navy hover:bg-gold hover:text-navy transition-colors"
                            title="Quick Inquiry"
                            aria-label={`Quick inquiry for ${pkg.title}`}
                          >
                            <MessageSquare size={14} />
                          </button>
                          <Link
                            to={`/packages/${pkg.slug}`}
                            className="inline-flex items-center gap-1 px-3.5 py-2 rounded bg-navy text-white text-xs font-inter font-semibold hover:bg-gold hover:text-navy transition-colors"
                          >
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
