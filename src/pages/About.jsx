import { CheckCircle2 } from 'lucide-react'
import Reveal from '../components/ui/Reveal'
import { SectionEyebrow, SectionTitle, GoldDivider } from '../components/ui/Typography'
import WhyChoose from '../components/sections/WhyChoose'
import Testimonials from '../components/sections/Testimonials'
import PartnerMarquee from '../components/sections/PartnerMarquee'
import CtaBand from '../components/sections/CtaBand'

const LEADERSHIP = [
  {
    name: 'Tariq Al-Mansoor',
    role: 'Founder & Managing Director',
    bio: 'Over 18 years shaping luxury tourism across the GCC, formerly heading premium airline relations in Dubai.',
  },
  {
    name: 'Fatima Zahra',
    role: 'Head of Private Concierge',
    bio: 'Specialist in tailor-made European escapes, private island charters, and bespoke VIP family itineraries.',
  },
  {
    name: 'Sheikh Hamza Qureshi',
    role: 'Director of Sacred Journeys',
    bio: 'Dedicated pilgrimage curator ensuring every Umrah journey meets the highest standards of spiritual reverence and luxury.',
  },
]

export default function About() {
  return (
    <>
      {/* Page Hero */}
      <section className="pt-36 pb-20 bg-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1600&q=80&auto=format&fit=crop"
            alt="Sky Luxe Dubai"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-navy/90 via-navy/80 to-navy" />

        <div className="max-width-container mx-auto px-6 relative z-10 text-center">
          <Reveal><SectionEyebrow>The Sky Luxe Heritage</SectionEyebrow></Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-1">
              About Sky Luxe Travel
            </h1>
          </Reveal>
          <Reveal delay={0.2}><GoldDivider center /></Reveal>
          <Reveal delay={0.3}>
            <p className="text-white/75 max-w-xl mx-auto leading-relaxed text-base">
              A premier Dubai-based luxury travel agency dedicated to crafting unforgettable, bespoke travel experiences for discerning global travellers.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Story & Essence */}
      <section className="py-20 bg-white">
        <div className="max-width-container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <Reveal direction="left">
              <div>
                <SectionEyebrow>Born in Dubai</SectionEyebrow>
                <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-navy mt-1 mb-3">
                  Redefining Luxury Travel<br />From the Heart of Dubai
                </h2>
                <GoldDivider />
                <p className="text-text-sec text-base leading-relaxed mb-6">
                  Founded in Business Bay, Dubai, <strong>Sky Luxe Travel &amp; Tourism</strong> was established on a single principle: that luxury travel should never be generic. Every traveller possesses a distinct rhythm, aesthetic, and vision for their journey.
                </p>
                <p className="text-text-sec text-base leading-relaxed mb-8">
                  Whether negotiating preferred suite rates at iconic European grand hotels, organizing private desert dune banquets, or orchestrating seamless 5-star Umrah pilgrimages with direct Kaaba views, our team brings relentless attention to every nuance.
                </p>

                <div className="grid grid-cols-2 gap-4 text-xs font-inter text-navy">
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-bg-light">
                    <CheckCircle2 size={16} className="text-gold" />
                    <span>IATA Accredited</span>
                  </div>
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-bg-light">
                    <CheckCircle2 size={16} className="text-gold" />
                    <span>DTCM Dubai Licensed</span>
                  </div>
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-bg-light">
                    <CheckCircle2 size={16} className="text-gold" />
                    <span>24/7 VIP Global Desk</span>
                  </div>
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-bg-light">
                    <CheckCircle2 size={16} className="text-gold" />
                    <span>Official Umrah Agency</span>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal direction="right">
              <div className="relative">
                <div className="rounded-2xl overflow-hidden shadow-2xl border border-gold/20 h-[460px]">
                  <img
                    src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=900&q=80&auto=format&fit=crop"
                    alt="Luxury Hospitality Dubai"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-navy text-white p-6 rounded-xl border border-gold/40 shadow-xl max-w-xs">
                  <div className="font-playfair text-3xl font-bold text-gold">100%</div>
                  <div className="font-inter text-xs font-semibold text-white mt-1">Bespoke Customization</div>
                  <div className="text-[11px] text-white/60 mt-0.5">Every itinerary hand-crafted from scratch.</div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <PartnerMarquee />

      {/* Leadership Team */}
      <section className="py-20 bg-bg-light">
        <div className="max-width-container mx-auto px-6">
          <div className="text-center mb-16">
            <Reveal><SectionEyebrow>Private Concierge Leadership</SectionEyebrow></Reveal>
            <Reveal delay={0.1}>
              <SectionTitle>Meet Our Travel Curators</SectionTitle>
            </Reveal>
            <Reveal delay={0.2}><GoldDivider center /></Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {LEADERSHIP.map((leader, i) => (
              <Reveal key={leader.name} delay={i * 0.08}>
                <div className="p-8 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-lg transition-all text-center">
                  <div className="w-20 h-20 rounded-full bg-navy text-gold font-playfair font-bold text-2xl flex items-center justify-center mx-auto mb-4 border-2 border-gold/40">
                    {leader.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <h3 className="font-playfair text-xl font-bold text-navy mb-1">
                    {leader.name}
                  </h3>
                  <div className="font-inter text-xs font-semibold text-gold uppercase tracking-wider mb-3">
                    {leader.role}
                  </div>
                  <p className="text-xs text-text-sec leading-relaxed">
                    {leader.bio}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <WhyChoose />
      <Testimonials />
      <CtaBand />
    </>
  )
}
