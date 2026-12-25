import { ArrowRight, CheckCircle2, MessageSquare } from 'lucide-react'
import Reveal from '../ui/Reveal'
import { SectionEyebrow, SectionTitle, GoldDivider } from '../ui/Typography'
import Button from '../ui/Button'
import { PACKAGES } from '../../constants/packages'
import { useInquiryModal } from '../../context/ModalContext'

export function FeaturedPackageShowcase({ pkg }) {
  const { openModal } = useInquiryModal()

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-md-custom border border-gray-100 hover:border-gold/40 transition-all duration-500 hover:shadow-xl grid grid-cols-1 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)]">
      {/* Media Column */}
      <div className="relative min-h-[280px] sm:min-h-[360px] lg:min-h-[460px] overflow-hidden">
        <img
          src={pkg.image}
          alt={pkg.title}
          width={900}
          height={600}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/75 via-navy/15 to-black/15" />

        <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center gap-2">
          <span className="bg-navy/90 backdrop-blur-md text-gold font-inter text-[11px] font-bold tracking-wider uppercase px-3 py-1 rounded-full border border-gold/40">
            Featured Package
          </span>
          <span className="bg-gold text-navy font-inter text-[11px] font-bold tracking-wide px-3 py-1 rounded-full">
            {pkg.category}
          </span>
        </div>

        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
          <span className="font-inter text-xs font-medium bg-[#040D1A]/75 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/15">
            {pkg.tag} • {pkg.duration}
          </span>
        </div>
      </div>

      {/* Content Column */}
      <div className="p-7 sm:p-9 lg:p-10 flex flex-col justify-between">
        <div>
          <span className="font-inter text-[11px] font-bold uppercase tracking-[0.2em] text-gold-accessible block mb-2">
            Featured Package • {pkg.duration}
          </span>
          <h3 className="font-playfair text-2xl sm:text-3xl lg:text-4xl font-bold text-navy leading-tight mb-4">
            {pkg.title}
          </h3>
          <p className="text-text-sec text-sm sm:text-base leading-relaxed mb-6">
            {pkg.desc}
          </p>

          {pkg.includes?.length > 0 && (
            <div className="mb-8">
              <div className="font-inter text-[11px] font-bold uppercase tracking-wider text-navy/75 mb-3">
                What Can Be Included
              </div>
              <ul className="grid grid-cols-1 gap-2.5">
                {pkg.includes.map((inc) => (
                  <li key={inc} className="flex items-start gap-2.5 text-sm text-navy/85">
                    <CheckCircle2 size={16} className="text-gold-accessible flex-shrink-0 mt-0.5" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="font-inter text-[10px] text-text-sec uppercase tracking-wider mb-0.5">
              Custom Planning
            </div>
            <div className="font-playfair text-xl font-bold text-navy">
              Quote on Request
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                openModal({
                  title: `Package Inquiry: ${pkg.title}`,
                  service: 'International Holiday Packages',
                  destination: pkg.title,
                })
              }
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded border border-gold/50 text-navy hover:bg-gold hover:text-navy font-inter font-semibold text-xs transition-colors"
              aria-label={`Quick inquiry for ${pkg.title}`}
            >
              <MessageSquare size={15} />
              <span>Inquire</span>
            </button>
            <Button to={`/packages/${pkg.slug}`} size="sm">
              View Details
              <ArrowRight size={14} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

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
        <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
          <div>
            <Reveal><SectionEyebrow>Holiday &amp; Tour Packages</SectionEyebrow></Reveal>
            <Reveal delay={0.1}><SectionTitle>Featured Holiday Package</SectionTitle></Reveal>
            <Reveal delay={0.2}><GoldDivider /></Reveal>
            <Reveal delay={0.3}>
              <p className="text-text-sec max-w-lg leading-relaxed text-base">
                Tailored travel arrangements from the UAE designed around your preferred dates, hotel standard, and group requirements.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.3}>
            <Button to="/packages" variant="outline-navy">View Package Details</Button>
          </Reveal>
        </div>

        {PACKAGES.length === 1 ? (
          <Reveal delay={0.15}>
            <FeaturedPackageShowcase pkg={PACKAGES[0]} />
          </Reveal>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PACKAGES.map((pkg, i) => (
              <PackageCard key={pkg.slug} pkg={pkg} delay={i * 0.08} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
