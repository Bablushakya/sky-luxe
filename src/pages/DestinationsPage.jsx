import Seo from '../components/seo/Seo'
import { buildBreadcrumbSchema } from '../utils/seoSchemas'
import Reveal from '../components/ui/Reveal'
import { SectionEyebrow, GoldDivider } from '../components/ui/Typography'
import VisaDestinationsGrid from '../components/sections/VisaDestinationsGrid'
import CtaBand from '../components/sections/CtaBand'
import { BRAND } from '../config/brand'

const DESTINATIONS_SCHEMA = buildBreadcrumbSchema([
  { name: 'Home', path: '/' },
  { name: 'Destinations', path: '/destinations' },
])

export default function DestinationsPage() {
  return (
    <>
      <Seo
        title="Travel & Visa Destinations | UAE"
        path="/destinations"
        description="Serving customers across the UAE with visa assistance for Oman, Qatar, Saudi Arabia, and the United Arab Emirates."
        schema={DESTINATIONS_SCHEMA}
      />

      <section className="pt-36 pb-20 bg-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1600&q=80&auto=format&fit=crop"
            alt="Dubai skyline representing UAE travel services"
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
              Our Destinations
            </h1>
          </Reveal>
          <Reveal delay={0.2}><GoldDivider center /></Reveal>
          <Reveal delay={0.3}>
            <p className="text-white/75 max-w-2xl mx-auto leading-relaxed text-base">
              Serving customers across the UAE with visa assistance for Oman, Qatar, Saudi Arabia, and the United Arab Emirates, alongside flight bookings and hotel reservations.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 bg-bg-light">
        <div className="max-width-container mx-auto px-6">
          <Reveal>
            <VisaDestinationsGrid />
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
