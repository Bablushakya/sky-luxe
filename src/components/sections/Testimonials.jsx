import { Star } from 'lucide-react'
import Reveal from '../ui/Reveal'
import { SectionEyebrow, SectionTitle, GoldDivider } from '../ui/Typography'
import { TESTIMONIALS } from '../../constants/testimonials'

function Stars({ count }) {
  return (
    <div className="flex gap-0.5 ml-auto">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={13} className="fill-gold text-gold" />
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section className="py-24 bg-bg-light" id="testimonials">
      <div className="max-width-container mx-auto px-6">
        <div className="text-center mb-14">
          <Reveal><SectionEyebrow>What Travellers Say</SectionEyebrow></Reveal>
          <Reveal delay={0.1}><SectionTitle>Guest Experiences</SectionTitle></Reveal>
          <Reveal delay={0.2}><GoldDivider center /></Reveal>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <div className="bg-white rounded-lg p-7 shadow-sm-custom border border-gray-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-md-custom h-full flex flex-col">
                <div className="font-playfair text-5xl leading-none text-gold/50 mb-4">"</div>
                <p className="text-text-sec text-sm leading-relaxed italic mb-6 flex-1">{t.text}</p>
                <div className="flex items-center gap-3 pt-5 border-t border-gray-100">
                  <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center font-playfair text-lg text-white font-semibold flex-shrink-0`}>
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-playfair text-sm font-semibold text-navy">{t.name}</div>
                    <div className="text-xs text-text-sec">{t.role}</div>
                  </div>
                  <Stars count={t.stars} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.4}>
          <p className="text-center mt-8 text-xs text-text-sec italic">
            ⚠ The testimonials above are fictional sample reviews created for demonstration purposes only. They do not represent verified customer reviews.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
