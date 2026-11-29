import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Preloader() {
  const [loading, setLoading] = useState(() => {
    try {
      return !sessionStorage.getItem('skyluxe_preloaded')
    } catch {
      return false
    }
  })
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!loading) return

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => {
            setLoading(false)
            try {
              sessionStorage.setItem('skyluxe_preloaded', 'true')
            } catch {
              // ignore
            }
          }, 300)
          return 100
        }
        const diff = Math.floor(Math.random() * 15) + 10
        return Math.min(100, prev + diff)
      })
    }, 120)

    return () => clearInterval(interval)
  }, [loading])

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[9999] bg-[#040D1A] flex flex-col items-center justify-center pointer-events-auto"
        >
          {/* Ambient Glows */}
          <div className="absolute w-96 h-96 bg-gold/10 rounded-full blur-[100px] pointer-events-none -top-10" />
          <div className="absolute w-80 h-80 bg-[#0B2344] rounded-full blur-[80px] pointer-events-none -bottom-10" />

          {/* Logo Animation */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="flex flex-col items-center mb-10 relative z-10"
          >
            {/* Spinning Compass Ring */}
            <div className="relative w-24 h-24 mb-6 flex items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full border border-dashed border-gold/40"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-2 rounded-full border border-gold/20"
              />
              {/* Inner Luxury Monogram */}
              <svg width="48" height="48" viewBox="0 0 36 36" fill="none">
                <circle cx="18" cy="18" r="17" stroke="#C9A45C" strokeWidth="1.2"/>
                <path d="M9 23L18 10L27 23" stroke="#C9A45C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M12 23L18 14L24 23" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.8"/>
                <path d="M9 23H27" stroke="#C9A45C" strokeWidth="1.2" strokeLinecap="round"/>
              </svg>
            </div>

            <motion.h1
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="font-playfair text-3xl font-bold tracking-wider text-white text-center"
            >
              Sky Luxe
            </motion.h1>
            <motion.span
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="font-inter text-[11px] font-semibold tracking-[0.3em] uppercase text-gold mt-1"
            >
              Travel &amp; Tourism • Dubai
            </motion.span>
          </motion.div>

          {/* Progress Bar */}
          <div className="w-56 h-1 bg-white/10 rounded-full overflow-hidden relative z-10 mb-3">
            <motion.div
              className="h-full bg-gradient-to-r from-gold via-gold-light to-gold rounded-full"
              style={{ width: `${progress}%` }}
              transition={{ ease: 'easeOut', duration: 0.2 }}
            />
          </div>
          <div className="font-inter text-xs tracking-widest text-white/50 z-10">
            {progress}%
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
