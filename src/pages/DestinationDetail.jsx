import { useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Compass, Thermometer, ShieldCheck, CheckCircle2, Hotel, Send } from 'lucide-react'
import Seo from '../components/seo/Seo'
import { buildBreadcrumbSchema, buildServiceSchema } from '../utils/seoSchemas'
import Reveal from '../components/ui/Reveal'
import { SectionEyebrow, GoldDivider } from '../components/ui/Typography'
import Button from '../components/ui/Button'
import { DESTINATIONS } from '../constants/destinations'
import { PACKAGES } from '../constants/packages'
import { useInquiryModal } from '../context/ModalContext'
import { BRAND, buildWhatsAppUrl } from '../config/brand'

export default function DestinationDetail() {
  const { id } = useParams()
  const dest = DESTINATIONS.find(d => d.id === id)
  const { openModal } = useInquiryModal()

  const pageSchema = useMemo(() => {
    if (!dest) return null
    return [
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Destinations', path: '/destinations' },
        { name: dest.name, path: `/destinations/${dest.id}` },
      ]),
      buildServiceSchema({
        name: `${dest.name} Travel Arrangements`,
        description: dest.desc,
        serviceType: 'Destination Travel Planning',
        path: `/destinations/${dest.id}`,
      }),
    ]
  }, [dest])

  if (!dest) {
    return (
      <div className="pt-40 pb-20 text-center max-width-container mx-auto px-6">
        <Seo title="Destination Not Found" path={`/destinations/${id || ''}`} noIndex />
        <h1 className="font-playfair text-3xl font-bold text-navy mb-4">Destination Not Found</h1>
        <p className="text-text-sec mb-6">The requested destination guide is currently unavailable.</p>
        <Button to="/destinations" variant="outline-navy">View All Destinations</Button>
      </div>
    )
  }

  // Map each destination id to the package slugs that belong to it.
  // Using an explicit lookup avoids the fragile single-word string match that
  // previously returned zero results for 'Saudi Arabia' and 'Paris'.
  const DEST_PACKAGE_MAP = {
    'dubai':        ['dubai-city-escape'],
    'saudi-arabia': [],   // no Saudi-specific package yet — section stays hidden
    'bali':         ['bali-luxury-villa-escape'],
  }
  const relatedSlugs = DEST_PACKAGE_MAP[dest.id] ?? []
  const relatedPackages = PACKAGES.filter(p => relatedSlugs.includes(p.slug))

  const waHref = buildWhatsAppUrl(
    `Hello ${BRAND.name}!\n\nI would like to enquire about travel arrangements to *${dest.name}*.\n\nPlease share details, pricing and availability.\n\nThank you!`
  )

  return (
    <>
      <Seo
        title={`${dest.name} Travel Guide, Flights & Holidays`}
        path={`/destinations/${dest.id}`}
        description={`${dest.name} (${dest.country}) — ${dest.desc}`}
        image={dest.heroImage || dest.image}
        schema={pageSchema}
      />

      <section className="relative min-h-[60vh] flex items-end overflow-hidden pt-28 pb-16">
        <img
          src={dest.heroImage || dest.image}
          alt={`${dest.name} — ${dest.country}`}
          width={1600}
          height={900}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/60 to-black/30" />

        <div className="max-width-container mx-auto px-6 relative z-10 w-full">
          <Link
            to="/destinations"
            className="inline-flex items-center gap-2 text-white/70 hover:text-white text-xs font-inter uppercase tracking-wider mb-6 transition-colors"
          >
            <ArrowLeft size={14} /> Back to Destinations
          </Link>
          <div className="font-inter text-xs font-semibold uppercase tracking-[0.2em] text-gold mb-2">
            {dest.region} • {dest.country}
          </div>
          <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-3">
            {dest.name}
          </h1>
          <p className="text-white/80 text-lg max-w-2xl font-light leading-relaxed">
            {dest.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-6 pt-6 border-t border-white/15 text-xs text-white font-inter">
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md">
              <Compass size={14} className="text-gold" />
              Best Season: {dest.bestTime}
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md">
              <Thermometer size={14} className="text-gold" />
              Average Climate: {dest.temp}
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md">
              <ShieldCheck size={14} className="text-gold" />
              {dest.visa}
            </span>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-width-container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            <div className="lg:col-span-2">
              <Reveal>
                <SectionEyebrow>Destination Overview</SectionEyebrow>
                <h2 className="font-playfair text-3xl font-bold text-navy mt-1 mb-3">
                  Discover {dest.name}
                </h2>
                <GoldDivider />
                <p className="text-text-sec text-base leading-relaxed mb-10">
                  {dest.desc}
                </p>
              </Reveal>

              <Reveal delay={0.1}>
                <h3 className="font-playfair text-2xl font-bold text-navy mb-4">
                  Destination Highlights
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
                  {dest.highlights?.map((hl, i) => (
                    <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-bg-light border border-gray-100">
                      <CheckCircle2 size={18} className="text-gold flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-navy font-medium leading-relaxed">{hl}</span>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="p-6 rounded-xl bg-navy text-white mb-12 border border-gold/30">
                  <div className="flex items-center gap-2 text-gold font-inter text-xs font-semibold tracking-wider uppercase mb-2">
                    <Hotel size={16} />
                    Accommodation Arrangements
                  </div>
                  <h4 className="font-playfair text-xl font-bold text-white mb-4">
                    Hotel &amp; Stay Areas in {dest.name}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {dest.topHotels?.map(hotel => (
                      <div key={hotel} className="flex items-center gap-2 p-3 rounded-lg bg-white/10 text-xs font-inter text-white">
                        <span className="text-gold">★</span>
                        <span>{hotel}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              {relatedPackages.length > 0 && (
                <Reveal delay={0.3}>
                  <SectionEyebrow>Related Itineraries</SectionEyebrow>
                  <h3 className="font-playfair text-2xl font-bold text-navy mt-1 mb-6">
                    Travel Packages Featuring {dest.name}
                  </h3>
                  <div className="flex flex-col gap-4">
                    {relatedPackages.map(pkg => (
                      <div
                        key={pkg.slug}
                        className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 rounded-xl border border-gray-100 bg-bg-light hover:border-gold/30 transition-all gap-4"
                      >
                        <div>
                          <span className="text-[10px] font-inter font-bold uppercase tracking-wider text-gold-accessible">
                            {pkg.duration} • {pkg.tag}
                          </span>
                          <h4 className="font-playfair text-xl font-bold text-navy mt-0.5">
                            {pkg.title}
                          </h4>
                          <p className="text-xs text-text-sec mt-1 line-clamp-1">{pkg.desc}</p>
                        </div>
                        <div className="flex items-center gap-4 flex-shrink-0 w-full sm:w-auto justify-between sm:justify-end">
                          <Button to={`/packages/${pkg.slug}`} size="sm">
                            View Itinerary
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </Reveal>
              )}
            </div>

            <div className="lg:col-span-1 lg:sticky lg:top-28">
              <Reveal direction="right">
                <div className="bg-white rounded-xl shadow-lg-custom border border-gold/30 p-6 md:p-8">
                  <span className="font-inter text-[11px] font-semibold uppercase tracking-widest text-gold-accessible block mb-1">
                    {BRAND.shortName} Travel Desk
                  </span>
                  <h3 className="font-playfair text-2xl font-bold text-navy mb-2">
                    Plan Your {dest.name} Trip
                  </h3>
                  <p className="text-xs text-text-sec leading-relaxed mb-6">
                    {dest.hasVisaService
                      ? `Request flight reservations, hotel accommodations, visa assistance, or a custom travel itinerary for ${dest.name}.`
                      : `Request flight reservations, hotel accommodations, or a custom holiday itinerary to ${dest.name}.`}
                  </p>

                  <button
                    type="button"
                    onClick={() =>
                      openModal({
                        title: `Inquiry for ${dest.name}`,
                        service: 'Destination-Based Travel Packages',
                        destination: dest.name,
                      })
                    }
                    className="w-full py-3.5 px-4 rounded-lg bg-gold text-navy font-inter font-bold text-xs uppercase tracking-widest hover:bg-gold-dark hover:text-navy transition-all shadow-md flex items-center justify-center gap-2 mb-4"
                  >
                    <Send size={14} />
                    Inquire About {dest.name}
                  </button>

                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-4 rounded-lg bg-[#25D366] text-navy font-inter font-bold text-xs flex items-center justify-center gap-2 hover:bg-[#1ebe59] transition-colors"
                  >
                    WhatsApp Travel Desk
                  </a>

                  <div className="pt-6 mt-6 border-t border-gray-100 flex flex-col gap-2 text-xs text-text-sec">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                      <span>Flight &amp; hotel booking support</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                      <span>Custom travel dates &amp; family options</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                      <span>
                        {dest.hasVisaService
                          ? 'Visa assistance available (subject to eligibility)'
                          : 'Tailored holiday itinerary planning'}
                      </span>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
