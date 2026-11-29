import { Play, ArrowRight, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'
import Button from '../ui/Button'
import { useInquiryModal } from '../../context/ModalContext'

const stats = [
  { num: '500+', label: 'Curated Itineraries' },
  { num: '60+',  label: 'Global Destinations' },
  { num: '99.8%', label: 'Guest Satisfaction' },
  { num: '24/7', label: 'VIP Concierge' },
]

export default function Hero() {
  const { openModal } = useInquiryModal()

  return (
    <section className="relative min-h-[750px] lg:h-screen lg:max-h-[960px] flex items-center overflow-hidden pt-20">
      {/* Background with luxury gradient overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1920&q=85&auto=format&fit=crop"
          alt="Dubai skyline at sunset"
          className="w-full h-full object-cover object-[center_35%]"
          loading="eager"
          fetchpriority="high"
        />
        {/* Layered luxury ambient gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#040D1A]/95 via-[#071B36]/80 to-[#071B36]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#040D1A] via-transparent to-[#040D1A]/60" />

        {/* Ambient Pulsing Glow Orbs */}
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-gold/10 rounded-full blur-[120px] pointer-events-none animate-pulse-glow" />
        <div className="absolute bottom-1/3 right-10 w-80 h-80 bg-navy/80 rounded-full blur-[100px] pointer-events-none" />
      </div>

      <div className="max-width-container mx-auto px-6 relative z-10 w-full py-16">
        <div className="max-w-2xl lg:max-w-3xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-gold/15 border border-gold/30 backdrop-blur-md mb-6"
          >
            <Sparkles size={14} className="text-gold" />
            <span className="font-inter text-[11px] font-semibold tracking-[0.25em] uppercase text-gold">
              Dubai's Premier Luxury Travel Agency
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-playfair text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.08] mb-6 tracking-tight"
          >
            Curating Extraordinary<br />
            Journeys with <span className="gold-gradient-text italic font-normal">Sky Luxe</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-white/80 text-base sm:text-lg leading-relaxed max-w-xl mb-10 font-normal"
          >
            From exclusive overwater retreats in the Maldives to 5-star VIP Umrah sanctuaries and Alpine Swiss escapes — experience bespoke travel tailored to perfection.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-wrap items-center gap-4"
          >
            <Button to="/packages" size="lg" variant="primary">
              <Play size={16} />
              Explore Sample Packages
            </Button>
            <button
              onClick={() => openModal({ title: 'Plan Your Bespoke Itinerary' })}
              className="inline-flex items-center gap-2 px-8 py-4 font-inter font-semibold tracking-wide rounded transition-all duration-300 border-2 border-white/70 text-white hover:bg-white/10 hover:border-white text-base"
            >
              Plan Your Journey
              <ArrowRight size={16} />
            </button>
          </motion.div>
        </div>

        {/* Floating Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 pt-8 border-t border-white/15 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl"
        >
          {stats.map(({ num, label }) => (
            <div key={label} className="border-l-2 border-gold/50 pl-4">
              <div className="font-playfair text-2xl sm:text-3xl font-bold text-white tracking-wide">{num}</div>
              <div className="font-inter text-[11px] uppercase tracking-wider text-white/60 mt-0.5">{label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
