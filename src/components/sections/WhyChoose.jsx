import { Star, CheckCircle, Clock, Globe, HeadphonesIcon } from 'lucide-react'
import Reveal from '../ui/Reveal'
import { SectionEyebrow, SectionTitle, GoldDivider } from '../ui/Typography'

const features = [
  {
    icon:  CheckCircle,
    title: 'Personalized Travel Planning',
    desc:  'Every itinerary is crafted around your interests, timeline, and travel style — never a one-size-fits-all package.',
  },
  {
    icon:  Clock,
    title: 'Convenient Travel Assistance',
    desc:  'Visas, transfers, insurance, and hotel check-ins — we streamline every step so you can travel without worry.',
  },
  {
    icon:  Globe,
    title: 'Destination Expertise',
    desc:  'Our team brings firsthand knowledge of destinations across the Middle East, Europe, Asia, and beyond.',
  },
  {
    icon:  HeadphonesIcon,
    title: 'Dedicated Customer Support',
    desc:  'From the moment you inquire to the day you return home, our team is here every step of the way.',
  },
]

export default function WhyChoose() {
  return (
    <section className="py-24 bg-white" id="about">
      <div className="max-width-container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">

          {/* Image side */}
          <Reveal direction="left">
            <div className="relative h-[500px] lg:h-[560px]">
              <div className="absolute inset-0 rounded-lg overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=75&auto=format&fit=crop"
                  alt="Luxury travel planning"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              {/* Floating badge with smooth floating animation */}
              <div className="absolute bottom-8 -right-4 md:-right-8 bg-white/95 backdrop-blur-md rounded-xl p-5 shadow-xl border border-gold/30 flex items-center gap-4 min-w-[220px] animate-float">
                <div className="w-12 h-12 rounded-full bg-gold/15 flex items-center justify-center flex-shrink-0 text-gold">
                  <Star size={24} className="fill-gold" />
                </div>
                <div>
                  <strong className="block font-playfair text-base text-navy font-bold">5★ Luxury Standards</strong>
                  <span className="text-xs text-text-sec">Dubai's Elite Concierge</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Content side */}
          <Reveal direction="right">
            <div>
              <SectionEyebrow>Why Travel with Us</SectionEyebrow>
              <SectionTitle className="mt-1">
                The Sky Luxe<br />
                <em className="text-gold not-italic font-playfair italic">Difference</em>
              </SectionTitle>
              <GoldDivider />
              <p className="text-text-sec leading-relaxed mb-8 max-w-md">
                We believe great travel begins with thoughtful planning. Every journey we design is built around your preferences, comfort, and peace of mind.
              </p>
              <div className="flex flex-col gap-4">
                {features.map(({ icon: Icon, title, desc }) => (
                  <div
                    key={title}
                    className="flex gap-4 items-start p-4 rounded-lg border border-transparent transition-all duration-300 hover:bg-white hover:border-gold/25 hover:shadow-sm-custom hover:translate-x-1 cursor-default"
                  >
                    <div className="w-11 h-11 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 transition-colors group-hover:bg-gold/20">
                      <Icon size={20} className="text-gold" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="font-playfair text-base font-semibold text-navy mb-1">{title}</h3>
                      <p className="text-text-sec text-sm leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
