import Reveal from '../ui/Reveal'
import Button from '../ui/Button'
import { BRAND } from '../../config/brand'

export default function CtaBand() {
  return (
    <section className="py-24 bg-navy relative overflow-hidden text-center border-t border-gold/15">
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-80 h-80 bg-gold/10 rounded-full blur-[100px] pointer-events-none animate-pulse-glow" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-80 h-80 bg-gold/10 rounded-full blur-[100px] pointer-events-none animate-pulse-glow" />

      <div className="max-width-container mx-auto px-6 relative z-10">
        <Reveal>
          <span className="section-eyebrow text-gold">{BRAND.tagline}</span>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mt-1 mb-4">
            Ready to Plan Your<br />
            <em className="text-gold not-italic font-playfair italic">Next Journey?</em>
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="text-white/70 text-base mb-10 max-w-md mx-auto leading-relaxed">
            Serving customers across the UAE with visa assistance for Oman, Qatar, Saudi Arabia, and the UAE, plus flights, hotels, and custom holiday plans.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <Button to="/contact" size="lg">Plan Your Journey</Button>
        </Reveal>
      </div>
    </section>
  )
}
