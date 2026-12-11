import { ArrowRight, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'
import Button from '../ui/Button'
import { useInquiryModal } from '../../context/ModalContext'
import { BRAND } from '../../config/brand'

const HIGHLIGHTS = [
  { title: 'Visa Services', label: 'Saudi & UAE Guidance' },
  { title: 'Flights & Hotels', label: 'Worldwide Reservations' },
  { title: 'Tour Packages', label: 'Custom & Family Trips' },
]

export default function Hero() {
  const { openModal } = useInquiryModal()

  return (
    <section className="relative min-h-[620px] lg:h-[86vh] lg:max-h-[780px] flex items-center overflow-hidden pt-24 pb-24">
      {/* Background with luxury gradient overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1920&q=85&auto=format&fit=crop"
          alt="Dubai skyline representing UAE travel with Zahara Way Travel and Tourism"
          className="w-full h-full object-cover object-[center_35%] scale-105"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#040D1A]/92 via-[#071B36]/75 to-[#071B36]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#040D1A] via-transparent to-[#040D1A]/55" />

        <div className="absolute top-1/4 left-1/3 w-80 h-80 bg-gold/10 rounded-full blur-[110px] pointer-events-none animate-pulse-glow" />
      </div>

      <div className="max-width-container mx-auto px-6 relative z-10 w-full">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.07] border border-gold/35 backdrop-blur-md mb-5"
          >
            <Sparkles size={12} className="text-gold" />
            <span className="font-inter text-[10px] font-semibold tracking-[0.22em] uppercase text-gold">
              {BRAND.name} • {BRAND.countryShort}
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="font-playfair text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-bold text-white leading-[1.12] mb-4 tracking-tight"
          >
            Discover the World with{' '}
            <span className="gold-gradient-text italic font-normal">Zahara Way</span>
          </motion.h1>

          {/* Supporting Text */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.26 }}
            className="text-white/80 text-sm sm:text-base leading-relaxed max-w-xl mb-7 font-normal"
          >
            From visa assistance and flight bookings to hotel reservations and unforgettable holiday experiences, we make your journey easier.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.34 }}
            className="flex flex-wrap items-center gap-3.5"
          >
            <Button to="/services" size="md" variant="primary">
              Explore Our Services
              <ArrowRight size={15} />
            </Button>
            <button
              type="button"
              onClick={() => openModal({ title: 'Plan Your Journey' })}
              className="inline-flex items-center gap-2 px-5 py-3 font-inter font-semibold tracking-wide rounded bg-white/[0.08] backdrop-blur-md border border-white/25 text-white hover:bg-white/15 hover:border-gold/50 text-xs sm:text-sm transition-all duration-300"
            >
              Plan Your Journey
            </button>
          </motion.div>
        </div>

        {/* Highlights Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-10 pt-5 border-t border-white/15 inline-flex flex-wrap items-center gap-6 sm:gap-10"
        >
          {HIGHLIGHTS.map(({ title, label }) => (
            <div key={title} className="border-l border-gold/60 pl-3.5">
              <div className="font-playfair text-lg sm:text-xl font-bold text-white leading-none">{title}</div>
              <div className="font-inter text-[10px] uppercase tracking-[0.16em] text-white/65 mt-1.5">{label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
