import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Compass, Thermometer, ShieldCheck, ArrowRight } from 'lucide-react'
import Seo from '../components/seo/Seo'
import { buildBreadcrumbSchema } from '../utils/seoSchemas'
import Reveal from '../components/ui/Reveal'
import { SectionEyebrow, GoldDivider } from '../components/ui/Typography'
import CtaBand from '../components/sections/CtaBand'
import { DESTINATIONS } from '../constants/destinations'
import { BRAND } from '../config/brand'

const REGIONS = ['All', 'Middle East', 'Asia Pacific']

const DESTINATIONS_SCHEMA = buildBreadcrumbSchema([
  { name: 'Home', path: '/' },
  { name: 'Destinations', path: '/destinations' },
])

export default function DestinationsPage() {
  const [selectedRegion, setSelectedRegion] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const filtered = DESTINATIONS.filter(dest => {
    const matchesRegion = selectedRegion === 'All' || dest.region.toLowerCase().includes(selectedRegion.toLowerCase())
    const matchesQuery =
      dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dest.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dest.desc.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesRegion && matchesQuery
  })

  return (
    <>
      <Seo
        title="Travel Destinations from UAE"
        path="/destinations"
        description="Explore regional and international destinations arranged from the UAE — Dubai, Saudi Arabia, and Bali with flight bookings, hotel reservations, and selected visa assistance."
        schema={DESTINATIONS_SCHEMA}
      />

      <section className="pt-36 pb-20 bg-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1600&q=80&auto=format&fit=crop"
            alt="Travel destinations arranged from the UAE"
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
              Explore Our Destinations
            </h1>
          </Reveal>
          <Reveal delay={0.2}><GoldDivider center /></Reveal>
          <Reveal delay={0.3}>
            <p className="text-white/75 max-w-xl mx-auto leading-relaxed text-base">
              Discover popular regional and international holiday destinations arranged from the UAE with flight bookings and hotel reservations. Visa assistance is offered for Oman, Qatar, Saudi Arabia, and the UAE.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 bg-bg-light">
        <div className="max-width-container mx-auto px-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 mb-12 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
              {REGIONS.map(region => (
                <button
                  key={region}
                  type="button"
                  onClick={() => setSelectedRegion(region)}
                  className={`px-4 py-2 rounded-full font-inter text-xs font-semibold tracking-wider uppercase transition-all ${
                    selectedRegion === region
                      ? 'bg-gold text-navy shadow-sm'
                      : 'bg-bg-light text-text-sec hover:bg-gray-200'
                  }`}
                >
                  {region}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search country or city..."
                aria-label="Search destinations"
                className="w-full pl-10 pr-4 py-2 bg-bg-light border border-gray-200 rounded-full text-xs text-navy focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-xl border border-gray-100">
              <Compass size={40} className="text-gold mx-auto mb-3" />
              <h2 className="font-playfair text-2xl font-bold text-navy mb-2">No Destinations Found</h2>
              <p className="text-text-sec text-sm">Try selecting another region or modifying your search keyword.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((dest, i) => (
                <Reveal key={dest.id} delay={i * 0.06}>
                  <div className="group bg-white rounded-xl overflow-hidden border border-gray-100 hover:border-gold/30 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col h-full">
                    <div className="relative h-64 overflow-hidden flex-shrink-0">
                      <img
                        src={dest.image}
                        alt={`${dest.name} — ${dest.country}`}
                        width={700}
                        height={480}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                        decoding="async"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-black/20" />
                      <span className="absolute top-3 left-3 bg-navy/90 backdrop-blur-md text-white font-inter text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded">
                        {dest.region}
                      </span>
                      <div className="absolute bottom-3 left-4 right-4">
                        <h2 className="font-playfair text-2xl font-bold text-white group-hover:text-gold transition-colors">
                          {dest.name}
                        </h2>
                        <div className="font-inter text-xs text-white/80">{dest.country}</div>
                      </div>
                    </div>

                    <div className="p-6 flex flex-col flex-1">
                      <p className="text-text-sec text-sm leading-relaxed mb-5 line-clamp-3">
                        {dest.desc}
                      </p>

                      <div className="grid grid-cols-2 gap-3 py-3 border-y border-gray-100 text-xs text-text-sec mb-5">
                        <div className="flex items-center gap-1.5">
                          <Compass size={14} className="text-gold" />
                          <span>Best: <strong className="text-navy">{dest.bestTime}</strong></span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Thermometer size={14} className="text-gold" />
                          <span>Avg: <strong className="text-navy">{dest.temp}</strong></span>
                        </div>
                      </div>

                      <div className="mt-auto pt-2 flex items-center justify-between gap-2">
                        <span className="text-[11px] font-inter text-text-sec flex items-center gap-1 line-clamp-1">
                          <ShieldCheck size={13} className="text-gold flex-shrink-0" />
                          <span className="truncate">{dest.visa}</span>
                        </span>
                        <Link
                          to={`/destinations/${dest.id}`}
                          className="inline-flex items-center gap-1 text-gold-accessible font-inter font-semibold text-xs tracking-wider uppercase hover:text-navy transition-colors flex-shrink-0"
                        >
                          Explore Guide
                          <ArrowRight size={14} />
                        </Link>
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
