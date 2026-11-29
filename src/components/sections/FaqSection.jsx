import { useState } from 'react'
import { Plus } from 'lucide-react'
import Reveal from '../ui/Reveal'
import { SectionEyebrow, SectionTitle, GoldDivider } from '../ui/Typography'
import { FAQ } from '../../constants/faq'

export default function FaqSection() {
  const [open, setOpen] = useState(null)

  return (
    <section className="py-24 bg-white" id="faq">
      <div className="max-width-container mx-auto px-6">
        <div className="text-center mb-14">
          <Reveal><SectionEyebrow>Common Questions</SectionEyebrow></Reveal>
          <Reveal delay={0.1}><SectionTitle>Frequently Asked</SectionTitle></Reveal>
          <Reveal delay={0.2}><GoldDivider center /></Reveal>
        </div>
        <div className="max-w-2xl mx-auto flex flex-col gap-3">
          {FAQ.map((item, i) => {
            const isOpen = open === i
            return (
              <Reveal key={i} delay={i * 0.06}>
                <div className={`rounded-lg border transition-all duration-300 overflow-hidden ${
                  isOpen ? 'border-gold/30 shadow-sm-custom' : 'border-gray-100'
                }`}>
                  <button
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                  >
                    <span className="font-playfair text-base font-medium text-navy">{item.q}</span>
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                      isOpen ? 'bg-gold rotate-45' : 'bg-gold/10'
                    }`}>
                      <Plus size={14} className={isOpen ? 'text-navy' : 'text-gold'} />
                    </div>
                  </button>
                  <div className={`overflow-hidden transition-all duration-400 ease-smooth ${isOpen ? 'max-h-64' : 'max-h-0'}`}>
                    <p className="px-5 pb-5 text-sm text-text-sec leading-relaxed">{item.a}</p>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
