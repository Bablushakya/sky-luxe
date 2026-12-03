import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Reveal from '../ui/Reveal'
import { SectionEyebrow, SectionTitle, GoldDivider } from '../ui/Typography'
import { SERVICES } from '../../constants/services'

export default function Services() {
  return (
    <section className="py-24 bg-white relative overflow-hidden" id="services">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-0 w-72 h-72 bg-gold/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-navy/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-width-container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <Reveal><SectionEyebrow>Bespoke Tourism &amp; Hospitality</SectionEyebrow></Reveal>
          <Reveal delay={0.1}><SectionTitle>Our Signature Services</SectionTitle></Reveal>
          <Reveal delay={0.2}><GoldDivider center /></Reveal>
          <Reveal delay={0.3}>
            <p className="text-text-sec max-w-lg mx-auto leading-relaxed text-base">
              From commercial &amp; private aviation to exclusive five-star resort privileges, we elevate every detail of your itinerary.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {SERVICES.map(({ icon: Icon, name, desc, href }, i) => (
            <Reveal key={name} delay={i * 0.08} direction="up">
              <Link
                to={href}
                className="group bg-white rounded-2xl p-7 text-center
                           flex flex-col items-center border border-gray-100/90
                           hover:border-gold/40 hover:shadow-xl hover:-translate-y-2
                           transition-all duration-500 cursor-pointer relative overflow-hidden h-full"
              >
                {/* Gold Top Accent Line on hover */}
                <span className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-gold via-gold-light to-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" />

                {/* Animated Icon Circle */}
                <div className="w-16 h-16 rounded-2xl bg-gold/10 flex items-center justify-center mb-6 transition-all duration-500 group-hover:bg-gold group-hover:scale-110 group-hover:shadow-gold">
                  <Icon size={28} className="text-gold group-hover:text-navy transition-colors duration-300" strokeWidth={1.6} />
                </div>

                <h3 className="font-playfair text-lg font-bold text-navy mb-2.5 group-hover:text-gold transition-colors">
                  {name}
                </h3>
                <p className="text-text-sec text-xs leading-relaxed mb-6 flex-1 font-light">
                  {desc}
                </p>

                <div className="mt-auto flex items-center gap-1.5 text-xs font-inter font-semibold text-gold group-hover:text-gold-dark transition-colors">
                  <span>Explore Service</span>
                  <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
