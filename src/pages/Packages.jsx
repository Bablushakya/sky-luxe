import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Star, ArrowRight, MessageSquare, SlidersHorizontal } from 'lucide-react'
import Reveal from '../components/ui/Reveal'
import { SectionEyebrow, GoldDivider, DemoBadge } from '../components/ui/Typography'
import CtaBand from '../components/sections/CtaBand'
import { PACKAGES } from '../constants/packages'
import { useCurrency } from '../context/CurrencyContext'
import { useInquiryModal } from '../context/ModalContext'

const CATEGORIES = ['All', 'Honeymoon', 'Luxury Retreats', 'Cultural & Discovery', 'Family & Scenic']

export default function Packages() {
  const [selectedCat, setSelectedCat] = useState('All')
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('featured') // 'featured' | 'price-asc' | 'price-desc'
  const { formatPrice } = useCurrency()
  const { openModal } = useInquiryModal()

  const filtered = PACKAGES.filter(p => {
    const matchesCat = selectedCat === 'All' || p.category === selectedCat
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
                          p.desc.toLowerCase().includes(search.toLowerCase()) ||
                          p.duration.toLowerCase().includes(search.toLowerCase())
    return matchesCat && matchesSearch
  }).sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price
    if (sortBy === 'price-desc') return b.price - a.price
    return 0
  })

  return (
    <>
      {/* Page Hero */}
      <section className="pt-36 pb-20 bg-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1540202404-a2f29016b523?w=1600&q=80&auto=format&fit=crop"
            alt="Luxury Escapes"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-navy/90 via-navy/80 to-navy" />

        <div className="max-width-container mx-auto px-6 relative z-10 text-center">
          <Reveal><SectionEyebrow>Handcrafted Vacations</SectionEyebrow></Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-1">
              Luxury Holiday Packages
            </h1>
          </Reveal>
          <Reveal delay={0.2}><GoldDivider center /></Reveal>
          <Reveal delay={0.3}>
            <p className="text-white/75 max-w-xl mx-auto leading-relaxed text-base">
              Explore our curated portfolio of bespoke journeys. Every itinerary can be tailored with private flights, 5-star suites, and personal concierges.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Catalog & Filter Section */}
      <section className="py-16 bg-bg-light">
        <div className="max-width-container mx-auto px-6">
          {/* Controls Bar */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 mb-12 flex flex-col lg:flex-row items-center justify-between gap-4">
            {/* Category tabs */}
            <div className="flex flex-wrap items-center gap-1.5 w-full lg:w-auto">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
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

            {/* Search & Sort */}
            <div className="flex items-center gap-3 w-full lg:w-auto">
              <div className="relative flex-1 lg:w-64">
                <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search packages..."
                  className="w-full pl-9 pr-3.5 py-2 bg-bg-light border border-gray-200 rounded-full text-xs text-navy focus:border-gold focus:ring-1 focus:ring-gold outline-none"
                />
              </div>

              <div className="flex items-center gap-1.5 bg-bg-light px-3 py-2 rounded-full border border-gray-200 text-xs text-text-sec">
                <SlidersHorizontal size={14} className="text-gold" />
                <select
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value)}
                  className="bg-transparent text-navy font-inter text-xs outline-none cursor-pointer"
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((pkg, i) => (
              <Reveal key={pkg.slug} delay={i * 0.05}>
                <div className="group bg-white rounded-xl overflow-hidden border border-gray-100 hover:border-gold/30 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col h-full">
                  {/* Image */}
                  <div className="relative h-60 overflow-hidden flex-shrink-0">
                    <img
                      src={pkg.image}
                      alt={pkg.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-black/20" />
                    <span className="absolute top-3 left-3 bg-navy/90 backdrop-blur-md text-white font-inter text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded">
                      {pkg.tag}
                    </span>
                    <div className="absolute top-3 right-3">
                      <DemoBadge />
                    </div>
                    <div className="absolute bottom-3 left-3 flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-navy/80 backdrop-blur-md text-white text-[11px]">
                      <Star size={12} className="fill-gold text-gold" />
                      <span>{pkg.rating || 4.9}</span>
                      <span className="text-white/60">({pkg.reviews || 80}+ reviews)</span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6 flex flex-col flex-1">
                    <span className="font-inter text-[11px] font-bold uppercase tracking-widest text-gold mb-1">
                      {pkg.duration}
                    </span>
                    <h3 className="font-playfair text-xl font-bold text-navy mb-2 group-hover:text-gold transition-colors">
                      {pkg.title}
                    </h3>
                    <p className="text-text-sec text-xs leading-relaxed mb-5 line-clamp-2">
                      {pkg.desc}
                    </p>

                    {/* Inclusions pill */}
                    <div className="flex flex-wrap gap-1 mb-6">
                      {pkg.includes?.slice(0, 2).map((item) => (
                        <span key={item} className="text-[10px] font-inter px-2 py-0.5 rounded bg-bg-light text-navy/70 border border-gray-100">
                          ✓ {item}
                        </span>
                      ))}
                    </div>

                    {/* Price and CTA */}
                    <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
                      <div>
                        <div className="text-[10px] uppercase font-inter text-text-sec">From Price</div>
                        <div className="font-playfair text-xl font-bold text-navy">
                          {formatPrice(pkg.price)}
                          <span className="text-[10px] font-sans font-normal text-text-sec"> / guest</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => openModal({
                            title: `Inquiry: ${pkg.title}`,
                            subtitle: `Duration: ${pkg.duration} • Price: ${formatPrice(pkg.price)}`,
                          })}
                          className="p-2 rounded border border-gold/40 text-navy hover:bg-gold hover:text-navy transition-colors"
                          title="Quick Inquiry"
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
        </div>
      </section>

      <CtaBand />
    </>
  )
}
