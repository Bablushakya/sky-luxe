import { Link } from 'react-router-dom'
import Reveal from '../ui/Reveal'
import { SectionEyebrow, SectionTitle, GoldDivider } from '../ui/Typography'
import { SERVICES } from '../../constants/services'

export default function Services() {
  return (
    <section className="py-24 bg-white" id="services">
      <div className="max-width-container mx-auto px-6">
        <div className="text-center">
          <Reveal><SectionEyebrow>What We Offer</SectionEyebrow></Reveal>
          <Reveal delay={0.1}><SectionTitle>Our Premium Services</SectionTitle></Reveal>
          <Reveal delay={0.2}><GoldDivider center /></Reveal>
          <Reveal delay={0.3}>
            <p className="text-text-sec max-w-lg mx-auto leading-relaxed">
              From visa processing to luxury hotel reservations, we handle every detail of your journey with expertise and care.
            </p>
          </Reveal>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 mt-14">
          {SERVICES.map(({ icon: Icon, name, desc, href }, i) => (
            <Reveal key={name} delay={i * 0.08}>
              <Link
                to={href}
                className="group bg-white border border-gray-100 rounded-lg p-6 text-center
                           flex flex-col items-center transition-all duration-300 cursor-pointer
                           hover:-translate-y-1.5 hover:shadow-md-custom hover:border-gold/25
                           relative overflow-hidden"
              >
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center" />
                <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mb-5 transition-colors group-hover:bg-gold/20">
                  <Icon size={26} className="text-gold" strokeWidth={1.5} />
                </div>
                <h3 className="font-playfair text-base font-semibold text-navy mb-2">{name}</h3>
                <p className="text-text-sec text-xs leading-relaxed">{desc}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
