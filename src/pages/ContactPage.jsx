import Contact from '../components/sections/Contact'
import FaqSection from '../components/sections/FaqSection'
import Reveal from '../components/ui/Reveal'
import { SectionEyebrow, GoldDivider } from '../components/ui/Typography'

export default function ContactPage() {
  return (
    <>
      <section className="pt-36 pb-20 bg-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1600&q=80&auto=format&fit=crop"
            alt="Contact Sky Luxe"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-navy/90 via-navy/80 to-navy" />

        <div className="max-width-container mx-auto px-6 relative z-10 text-center">
          <Reveal><SectionEyebrow>Concierge Access</SectionEyebrow></Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-1">
              Contact Sky Luxe
            </h1>
          </Reveal>
          <Reveal delay={0.2}><GoldDivider center /></Reveal>
          <Reveal delay={0.3}>
            <p className="text-white/75 max-w-lg mx-auto leading-relaxed text-base">
              Our Dubai travel consultants and 24/7 VIP concierge desk are always prepared to assist your next extraordinary voyage.
            </p>
          </Reveal>
        </div>
      </section>
      <Contact />
      <FaqSection />
    </>
  )
}
