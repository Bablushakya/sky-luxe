import { useMemo, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, XCircle, ChevronDown, Send, MessageCircle, ShieldCheck } from 'lucide-react'
import Seo from '../components/seo/Seo'
import { buildBreadcrumbSchema, buildServiceSchema } from '../utils/seoSchemas'
import { PACKAGES } from '../constants/packages'
import { SectionEyebrow, GoldDivider } from '../components/ui/Typography'
import Button from '../components/ui/Button'
import Reveal from '../components/ui/Reveal'
import { useInquiryModal } from '../context/ModalContext'
import { BRAND, buildWhatsAppUrl } from '../config/brand'

export default function PackageDetail() {
  const { slug } = useParams()
  const pkg = PACKAGES.find(p => p.slug === slug)
  const { openModal } = useInquiryModal()

  const [activeDay, setActiveDay] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)

  const pageSchema = useMemo(() => {
    if (!pkg) return null
    return [
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Holiday Packages', path: '/packages' },
        { name: pkg.title, path: `/packages/${pkg.slug}` },
      ]),
      buildServiceSchema({
        name: pkg.title,
        description: pkg.desc,
        serviceType: pkg.category,
        path: `/packages/${pkg.slug}`,
      }),
    ]
  }, [pkg])

  if (!pkg) {
    return (
      <div className="pt-40 pb-20 text-center max-width-container mx-auto px-6">
        <Seo title="Package Not Found" path={`/packages/${slug || ''}`} noIndex />
        <h1 className="font-playfair text-3xl font-bold text-navy mb-4">Package Not Found</h1>
        <p className="text-text-sec mb-6">The requested holiday itinerary could not be found.</p>
        <Button to="/packages" variant="outline-navy">Back to Packages</Button>
      </div>
    )
  }

  const gallery = pkg.gallery || [pkg.image]
  const waHref = buildWhatsAppUrl(
    `Hello ${BRAND.name}!\n\nI would like to enquire about the *${pkg.title}* package.\n\nPlease share details, pricing and availability.\n\nThank you!`
  )

  return (
    <>
      <Seo
        title={`${pkg.title} | Holiday Package from UAE`}
        path={`/packages/${pkg.slug}`}
        description={`${pkg.title} — ${pkg.desc} Tailor-made from the UAE with ${BRAND.name}.`}
        image={pkg.image}
        schema={pageSchema}
      />

      {/* Hero Banner */}
      <section className="relative min-h-[55vh] flex items-end overflow-hidden pt-28 pb-14">
        <img
          src={gallery[selectedImage] || pkg.image}
          alt={pkg.title}
          width={1200}
          height={800}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/60 to-black/30" />

        <div className="max-width-container mx-auto px-6 relative z-10 w-full">
          <Link
            to="/packages"
            className="inline-flex items-center gap-2 text-white/75 hover:text-white text-xs font-inter uppercase tracking-wider mb-5 transition-colors"
          >
            <ArrowLeft size={14} /> Back to All Packages
          </Link>
          <div className="flex flex-wrap items-center gap-3 mb-2">
            <span className="font-inter text-xs font-semibold uppercase tracking-widest text-gold">
              {pkg.duration}
            </span>
            <span className="text-white/40">•</span>
            <span className="bg-white/10 backdrop-blur-md text-white font-inter text-[10px] font-semibold tracking-wider px-2.5 py-0.5 rounded">
              {pkg.tag}
            </span>
          </div>
          <h1 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3">
            {pkg.title}
          </h1>
          <div className="flex items-center gap-2 text-xs text-white/85">
            <ShieldCheck size={14} className="text-gold" />
            <span>Custom Holiday Planning Available • {BRAND.name}</span>
          </div>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-20 bg-white">
        <div className="max-width-container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            <div className="lg:col-span-2">
              <Reveal>
                <SectionEyebrow>Journey Summary</SectionEyebrow>
                <h2 className="font-playfair text-2xl sm:text-3xl font-bold text-navy mt-1 mb-3">
                  Overview of the Experience
                </h2>
                <GoldDivider />
                <p className="text-text-sec text-base leading-relaxed mb-10">
                  {pkg.desc}
                </p>
              </Reveal>

              {/* Gallery Thumbnails */}
              <Reveal delay={0.1}>
                <h3 className="font-playfair text-xl font-bold text-navy mb-3">Gallery Highlights</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-12">
                  {gallery.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedImage(idx)}
                      aria-label={`View image ${idx + 1} for ${pkg.title}`}
                      className={`relative h-24 rounded-lg overflow-hidden border-2 transition-all ${
                        selectedImage === idx ? 'border-gold shadow-md scale-[1.02]' : 'border-transparent opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt={`${pkg.title} view ${idx + 1}`} width={400} height={240} className="w-full h-full object-cover" loading="lazy" decoding="async" />
                    </button>
                  ))}
                </div>
              </Reveal>

              {/* Day-by-Day Accordion Itinerary */}
              <Reveal delay={0.15}>
                <SectionEyebrow>Sample Day-By-Day Outline</SectionEyebrow>
                <h3 className="font-playfair text-2xl font-bold text-navy mt-1 mb-4">
                  Customizable Itinerary
                </h3>
                <div className="flex flex-col gap-3 mb-12">
                  {pkg.itinerary?.map(({ day, title, desc }) => {
                    const isOpen = activeDay === day
                    return (
                      <div
                        key={day}
                        className={`rounded-xl border transition-all overflow-hidden ${
                          isOpen ? 'border-gold/40 shadow-sm bg-white' : 'border-gray-200 bg-bg-light'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setActiveDay(isOpen ? null : day)}
                          aria-expanded={isOpen}
                          className="w-full p-5 text-left flex items-center justify-between gap-4"
                        >
                          <div className="flex items-center gap-4">
                            <span className={`w-10 h-10 rounded-full flex items-center justify-center font-playfair font-bold text-sm transition-colors flex-shrink-0 ${
                              isOpen ? 'bg-gold text-navy shadow-sm' : 'bg-navy text-white'
                            }`}>
                              D{day}
                            </span>
                            <div>
                              <span className="text-[10px] font-inter uppercase font-semibold text-gold-accessible block">
                                Day {day}
                              </span>
                              <h4 className="font-playfair text-base font-bold text-navy">
                                {title}
                              </h4>
                            </div>
                          </div>
                          <ChevronDown
                            size={18}
                            className={`text-gray-500 transition-transform duration-300 ${isOpen ? 'rotate-180 text-gold-accessible' : ''}`}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-5 pb-5 pt-2 text-sm text-text-sec leading-relaxed border-t border-gray-100">
                            {desc}
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </Reveal>

              {/* Inclusions & Exclusions */}
              <Reveal delay={0.2}>
                <h3 className="font-playfair text-2xl font-bold text-navy mb-6">
                  Typical Inclusions &amp; Notes
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                  <div className="p-6 rounded-xl bg-bg-light border border-green-200/50">
                    <h4 className="font-playfair text-lg font-bold flex items-center gap-2 mb-4 text-green-800">
                      <CheckCircle2 size={18} className="text-green-600" />
                      Can Include
                    </h4>
                    <ul className="flex flex-col gap-2.5 text-xs text-text-sec">
                      {pkg.includes?.map(inc => (
                        <li key={inc} className="flex items-start gap-2">
                          <span className="text-green-600 font-bold mt-0.5">✓</span>
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-6 rounded-xl bg-bg-light border border-red-200/50">
                    <h4 className="font-playfair text-lg font-bold flex items-center gap-2 mb-4 text-red-800">
                      <XCircle size={18} className="text-red-600" />
                      General Exclusions
                    </h4>
                    <ul className="flex flex-col gap-2.5 text-xs text-text-sec">
                      {pkg.excludes?.map(exc => (
                        <li key={exc} className="flex items-start gap-2">
                          <span className="text-red-600 font-bold mt-0.5">✕</span>
                          <span>{exc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Sticky Inquiry Card */}
            <div className="lg:col-span-1 lg:sticky lg:top-28">
              <Reveal direction="right">
                <div className="bg-white rounded-xl shadow-lg-custom border border-gold/30 p-6 md:p-8">
                  <div className="font-inter text-[10px] text-text-sec uppercase tracking-wider mb-1">
                    Custom Travel Quote
                  </div>
                  <div className="font-playfair text-2xl font-bold text-navy mb-2">
                    Tailored to Your Dates
                  </div>
                  <p className="text-xs text-text-sec mb-6 leading-relaxed">
                    Request a personalized proposal based on your preferred travel dates, departure airport in the UAE, hotel standard, and number of travellers.
                  </p>

                  <div className="flex flex-col gap-3 mb-6">
                    <button
                      type="button"
                      onClick={() =>
                        openModal({
                          title: `Package Inquiry: ${pkg.title}`,
                          service: 'International Holiday Packages',
                          destination: pkg.title,
                        })
                      }
                      className="w-full py-3.5 px-4 rounded-lg bg-gold text-navy font-inter font-bold text-xs uppercase tracking-widest hover:bg-gold-dark hover:text-navy transition-all shadow-md flex items-center justify-center gap-2"
                    >
                      <Send size={14} />
                      Request Custom Quote
                    </button>

                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 px-4 rounded-lg bg-[#25D366] text-navy font-inter font-bold text-xs flex items-center justify-center gap-2 hover:bg-[#1ebe59] transition-colors"
                    >
                      <MessageCircle size={15} />
                      Inquire on WhatsApp
                    </a>
                  </div>

                  <div className="pt-6 border-t border-gray-100 flex flex-col gap-2.5 text-xs text-text-sec">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                      <span>Flights, hotels &amp; transfers coordinated</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                      <span>Flexible itinerary customization</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                      <span>
                        {pkg.slug === 'dubai-city-escape'
                          ? 'UAE visa documentation guidance available'
                          : 'Travel itinerary planning from the UAE'}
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
