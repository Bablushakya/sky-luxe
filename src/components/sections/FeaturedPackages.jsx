import { Star, ArrowRight, MessageSquare } from 'lucide-react'
import Reveal from '../ui/Reveal'
import { SectionEyebrow, SectionTitle, GoldDivider, DemoBadge } from '../ui/Typography'
import Button from '../ui/Button'
import { PACKAGES } from '../../constants/packages'
import { useCurrency } from '../../context/CurrencyContext'
import { useInquiryModal } from '../../context/ModalContext'

function PackageCard({ pkg, delay }) {
  const { formatPrice } = useCurrency()
  const { openModal } = useInquiryModal()

  return (
    <Reveal delay={delay}>
      <div className="group bg-white rounded-xl overflow-hidden shadow-sm-custom border border-gray-100 hover:border-gold/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl h-full flex flex-col">
        {/* Image Container with Badges */}
        <div className="relative h-64 overflow-hidden flex-shrink-0">
          <img
            src={pkg.image}
            alt={pkg.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-black/20" />

          {/* Top Badges */}
          <div className="absolute top-3 left-3 flex items-center gap-2">
            <span className="bg-navy/90 backdrop-blur-md text-white font-inter text-[11px] font-semibold tracking-wide px-2.5 py-1 rounded">
              {pkg.tag}
            </span>
            <span className="bg-gold/90 text-navy font-inter text-[10px] font-bold tracking-wide px-2 py-1 rounded">
              5★ Luxury
            </span>
          </div>

          <div className="absolute top-3 right-3">
            <DemoBadge />
          </div>

          {/* Rating */}
          <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-navy/80 backdrop-blur-md text-white text-xs">
            <Star size={13} className="fill-gold text-gold" />
            <span className="font-semibold text-xs">4.9</span>
            <span className="text-white/60 text-[10px]">(Bespoke)</span>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-6 flex flex-col flex-1">
          <div className="font-inter text-[11px] font-bold uppercase tracking-widest text-gold mb-1">
            {pkg.duration}
          </div>
          <h3 className="font-playfair text-2xl font-bold text-navy mb-2 group-hover:text-gold transition-colors">
            {pkg.title}
          </h3>
          <p className="text-text-sec text-sm leading-relaxed mb-6 flex-1">
            {pkg.desc}
          </p>

          {/* Key Inclusions preview */}
          <div className="mb-6 flex flex-wrap gap-1.5">
            {pkg.includes?.slice(0, 3).map((inc) => (
              <span key={inc} className="text-[11px] font-inter px-2.5 py-1 rounded bg-bg-light text-navy/80 border border-gray-100">
                ✓ {inc}
              </span>
            ))}
          </div>

          {/* Price & Action row */}
          <div className="flex items-center justify-between pt-5 border-t border-gray-100 mt-auto">
            <div>
              <div className="font-inter text-[10px] text-text-sec uppercase tracking-wider mb-0.5">
                From Price
              </div>
              <div className="font-playfair text-2xl font-bold text-navy">
                {formatPrice(pkg.price)}
                <span className="text-xs font-sans font-normal text-text-sec"> / guest</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => openModal({ title: `Inquiry: ${pkg.title}`, subtitle: `Duration: ${pkg.duration} • Sample Price: ${formatPrice(pkg.price)}` })}
                className="p-2.5 rounded-lg border border-gold/40 text-navy hover:bg-gold hover:text-navy transition-colors"
                title="Quick Inquiry"
              >
                <MessageSquare size={16} />
              </button>
              <Button to={`/packages/${pkg.slug}`} size="sm">
                Details
                <ArrowRight size={14} />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  )
}

export default function FeaturedPackages() {
  return (
    <section className="py-24 bg-bg-light" id="packages">
      <div className="max-width-container mx-auto px-6">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-16">
          <div>
            <Reveal><SectionEyebrow>Handcrafted Journeys</SectionEyebrow></Reveal>
            <Reveal delay={0.1}><SectionTitle>Featured Holiday Packages</SectionTitle></Reveal>
            <Reveal delay={0.2}><GoldDivider /></Reveal>
            <Reveal delay={0.3}>
              <p className="text-text-sec max-w-lg leading-relaxed text-base">
                Meticulously designed sample itineraries across the globe. Each experience can be completely customized to your personal preferences.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.3}>
            <Button to="/packages" variant="outline-navy">View All 12+ Packages</Button>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PACKAGES.map((pkg, i) => (
            <PackageCard key={pkg.slug} pkg={pkg} delay={i * 0.08} />
          ))}
        </div>
      </div>
    </section>
  )
}
