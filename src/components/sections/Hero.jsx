import { useState, useEffect } from 'react'
import { ArrowRight, Sparkles, MapPin, ChevronLeft, ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'
import Button from '../ui/Button'
import { useInquiryModal } from '../../context/ModalContext'
import { BRAND } from '../../config/brand'

const HERO_SLIDES = [
  {
    src: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1920&q=85&auto=format&fit=crop',
    alt: 'Dubai skyline in the United Arab Emirates',
    label: 'Dubai, UAE',
    tag: 'UAE Travel & Visas',
  },
  {
    src: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?w=1920&q=85&auto=format&fit=crop',
    alt: 'Masjid al-Haram in Makkah, Saudi Arabia',
    label: 'Makkah, Saudi Arabia',
    tag: 'Umrah & Saudi Visas',
  },
  {
    src: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=1920&q=85&auto=format&fit=crop',
    alt: 'Turquoise lagoon and island villas in the Maldives',
    label: 'Maldives',
    tag: 'Island Holiday Packages',
  },
  {
    src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=85&auto=format&fit=crop',
    alt: 'Alpine peaks and lakes in Switzerland',
    label: 'Switzerland',
    tag: 'Family & Scenic Tours',
  },
  {
    src: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=1920&q=85&auto=format&fit=crop',
    alt: 'Istanbul and Cappadocia vistas in Turkey',
    label: 'Turkey',
    tag: 'Cultural Escapes',
  },
]

const HIGHLIGHTS = [
  { title: 'Visa Services', label: 'Saudi & UAE Guidance' },
  { title: 'Flights & Hotels', label: 'Worldwide Reservations' },
  { title: 'Tour Packages', label: 'Custom & Family Trips' },
]

export default function Hero() {
  const { openModal } = useInquiryModal()
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide(prev => (prev + 1) % HERO_SLIDES.length)
    }, 5500)
    return () => clearInterval(timer)
  }, [])

  const goPrev = () => {
    setActiveSlide(prev => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
  }

  const goNext = () => {
    setActiveSlide(prev => (prev + 1) % HERO_SLIDES.length)
  }

  const currentSlide = HERO_SLIDES[activeSlide]

  return (
    <section className="relative min-h-[660px] lg:min-h-[700px] lg:h-[88vh] lg:max-h-[820px] flex items-center overflow-hidden pt-28 pb-28 bg-[#040D1A]">
      {/* Multi-Image Animated Background Slideshow */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeSlide
          return (
            <img
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              loading={idx === 0 ? 'eager' : 'lazy'}
              fetchPriority={idx === 0 ? 'high' : 'auto'}
              decoding="async"
              className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-[1500ms] ease-out ${
                isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
              }`}
              aria-hidden={!isActive}
            />
          )
        })}

        {/* High-contrast directional & vertical scrims so text is crystal clear over every image */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(4, 13, 26, 0.94) 0%, rgba(7, 27, 54, 0.84) 46%, rgba(7, 27, 54, 0.42) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(4, 13, 26, 0.72) 0%, rgba(4, 13, 26, 0.15) 45%, rgba(4, 13, 26, 0.94) 100%)',
          }}
        />

        <div className="absolute top-1/4 left-1/3 w-80 h-80 bg-gold/10 rounded-full blur-[110px] pointer-events-none" />
      </div>

      <div className="max-width-container mx-auto px-6 relative z-10 w-full">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div className="max-w-2xl">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#040D1A]/85 border border-gold/50 backdrop-blur-md shadow-md mb-5"
            >
              <Sparkles size={12} className="text-gold" />
              <span className="font-inter text-[10px] sm:text-[11px] font-semibold tracking-[0.2em] uppercase text-gold">
                {BRAND.name} • {BRAND.countryShort}
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="font-playfair text-3xl sm:text-5xl lg:text-[56px] font-bold text-white leading-[1.12] mb-5 tracking-tight drop-shadow-[0_4px_18px_rgba(0,0,0,0.6)]"
            >
              Discover the World with{' '}
              <span className="text-[#E8C878] italic font-semibold block sm:inline">
                Zahara Way
              </span>
            </motion.h1>

            {/* Supporting Text */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.26 }}
              className="text-white/95 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl mb-8 font-normal drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]"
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
                className="inline-flex items-center gap-2 px-5 py-3 font-inter font-semibold tracking-wide rounded bg-[#071B36]/85 backdrop-blur-md border-2 border-gold/60 text-white hover:bg-navy hover:border-gold text-xs sm:text-sm transition-all duration-300 shadow-md"
              >
                Plan Your Journey
              </button>
            </motion.div>

            {/* Highlights Strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mt-10 pt-5 border-t border-white/20 inline-flex flex-wrap items-center gap-6 sm:gap-10"
            >
              {HIGHLIGHTS.map(({ title, label }) => (
                <div key={title} className="border-l-2 border-gold pl-3.5">
                  <div className="font-playfair text-lg sm:text-xl font-bold text-white leading-none drop-shadow-sm">
                    {title}
                  </div>
                  <div className="font-inter text-[10px] uppercase tracking-[0.16em] text-white/80 mt-1.5">
                    {label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Interactive Slide Controls & Destination Tag */}
          <div className="flex items-center justify-between lg:flex-col lg:items-end gap-3">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-[#040D1A]/80 backdrop-blur-md border border-white/15 text-white">
              <MapPin size={14} className="text-gold flex-shrink-0" />
              <div className="text-left">
                <div className="font-inter text-[10px] uppercase tracking-wider text-gold font-semibold">
                  {currentSlide.tag}
                </div>
                <div className="font-playfair text-sm font-bold text-white leading-tight">
                  {currentSlide.label}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous hero background"
                className="w-8 h-8 rounded-full bg-[#040D1A]/80 border border-white/20 hover:border-gold text-white hover:text-gold flex items-center justify-center transition-colors"
              >
                <ChevronLeft size={15} />
              </button>

              <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#040D1A]/80 border border-white/15">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.label}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`Show ${slide.label} background`}
                    aria-pressed={idx === activeSlide}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === activeSlide ? 'w-6 bg-gold' : 'w-2 bg-white/40 hover:bg-white/75'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={goNext}
                aria-label="Next hero background"
                className="w-8 h-8 rounded-full bg-[#040D1A]/80 border border-white/20 hover:border-gold text-white hover:text-gold flex items-center justify-center transition-colors"
              >
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
