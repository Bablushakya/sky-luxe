import { ArrowRight, MessageSquare } from 'lucide-react'
import Reveal from '../ui/Reveal'
import { SectionEyebrow, SectionTitle, GoldDivider } from '../ui/Typography'
import Button from '../ui/Button'
import { PACKAGES } from '../../constants/packages'
import { useInquiryModal } from '../../context/ModalContext'

function PackageCard({ pkg, delay }) {
  const { openModal } = useInquiryModal()

  return (
    <Reveal delay={delay}>
      <div className="group bg-white rounded-xl overflow-hidden shadow-sm-custom border border-gray-100 hover:border-gold/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl h-full flex flex-col">
        <div className="relative h-64 overflow-hidden flex-shrink-0">
          <img
            src={pkg.image}
            alt={pkg.title}
            width={900}
            height={600}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/75 via-transparent to-black/20" />

          <div className="absolute top-3 left-3 flex items-center gap-2">
            <span className="bg-navy/90 backdrop-blur-md text-white font-inter text-[11px] font-semibold tracking-wide px-2.5 py-1 rounded">
              {pkg.tag}
            </span>
            <span className="bg-gold/90 text-navy font-inter text-[10px] font-bold tracking-wide px-2 py-1 rounded">
              {pkg.category}
            </span>
          </div>
        </div>

        <div className="p-6 flex flex-col flex-1">
          <div className="font-inter text-[11px] font-bold uppercase tracking-widest text-gold-accessible mb-1">
            {pkg.duration}
          </div>
          <h3 className="font-playfair text-2xl font-bold text-navy mb-2 group-hover:text-gold-accessible transition-colors">
            {pkg.title}
          </h3>
          <p className="text-text-sec text-sm leading-relaxed mb-6 flex-1">
            {pkg.desc}
          </p>

          <div className="mb-6 flex flex-wrap gap-1.5">
            {pkg.includes?.slice(0, 3).map((inc) => (
              <span key={inc} className="text-[11px] font-inter px-2.5 py-1 rounded bg-bg-light text-navy/80 border border-gray-100">
                ✓ {inc}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between pt-5 border-t border-gray-100 mt-auto">
            <div>
              <div className="font-inter text-[10px] text-text-sec uppercase tracking-wider mb-0.5">
                Custom Planning
              </div>
              <div className="font-playfair text-lg font-bold text-navy">
                Quote on Request
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  openModal({
                    title: `Package Inquiry: ${pkg.title}`,
                    service: 'International Holiday Packages',
                    destination: pkg.title,
                  })
                }
                className="p-2.5 rounded-lg border border-gold/40 text-navy hover:bg-gold hover:text-navy transition-colors"
                title="Quick Inquiry"
                aria-label={`Quick inquiry for ${pkg.title}`}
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
            <Reveal><SectionEyebrow>Holiday &amp; Tour Packages</SectionEyebrow></Reveal>
            <Reveal delay={0.1}><SectionTitle>Featured Holiday Packages</SectionTitle></Reveal>
            <Reveal delay={0.2}><GoldDivider /></Reveal>
            <Reveal delay={0.3}>
              <p className="text-text-sec max-w-lg leading-relaxed text-base">
                Destination-based travel packages, family getaways, and custom international tour itineraries tailored from the UAE to your dates and preferences.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.3}>
            <Button to="/packages" variant="outline-navy">View All Packages</Button>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PACKAGES.map((pkg, i) => (
            <PackageCard key={pkg.slug} pkg={pkg} delay={i * 0.08} />
          ))}
        </div>
      </div>
    </section>
  )
}
