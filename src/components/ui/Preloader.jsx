import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock'
import { BRAND } from '../../config/brand'

/**
 * Cinematic Window-Reveal Preloader
 * - Displays Zahara Way emblem in exact viewport center over #071B36 navy
 * - Opens two diagonal shutter panels (bottom-left & top-right)
 * - Simultaneously travels & scales the center emblem onto the exact navbar emblem DOM rect
 * - Hands off seamlessly to the navbar logo with zero duplication or flicker
 */
export default function Preloader({ onDockComplete, onDone }) {
  const prefersReducedMotion = useReducedMotion()
  const [phase, setPhase] = useState('reveal') // 'reveal' | 'open' | 'docked' | 'fade'
  const [targetTransform, setTargetTransform] = useState({ x: 0, y: 0, scale: 0.4 })
  const centerEmblemRef = useRef(null)
  const completedRef = useRef(false)
  const onDockCompleteRef = useRef(onDockComplete)
  const onDoneRef = useRef(onDone)

  useEffect(() => {
    onDockCompleteRef.current = onDockComplete
    onDoneRef.current = onDone
  }, [onDockComplete, onDone])

  // Lock body scroll only until window panels begin opening
  useBodyScrollLock(phase === 'reveal')

  // Reduced-motion path: quick, calm fade without diagonal travel
  useEffect(() => {
    if (!prefersReducedMotion) return
    const finish = () => {
      if (completedRef.current) return
      completedRef.current = true
      onDockCompleteRef.current?.()
      onDoneRef.current?.()
    }
    const dockTimer = setTimeout(() => {
      onDockCompleteRef.current?.()
      setPhase('fade')
    }, 250)
    const doneTimer = setTimeout(finish, 480)
    return () => {
      clearTimeout(dockTimer)
      clearTimeout(doneTimer)
    }
  }, [prefersReducedMotion])

  // Standard cinematic sequence (~2.25s total)
  useEffect(() => {
    if (prefersReducedMotion) return

    const finish = () => {
      if (completedRef.current) return
      completedRef.current = true
      onDockCompleteRef.current?.()
      onDoneRef.current?.()
    }

    // Measure navbar emblem position right before opening starts
    const measureTarget = () => {
      const centerEl = centerEmblemRef.current
      const navbarEl = document.querySelector('[data-navbar-emblem="true"]')
      if (!centerEl || !navbarEl) return

      const from = centerEl.getBoundingClientRect()
      const to = navbarEl.getBoundingClientRect()
      if (!from.width || !to.width) return

      const fromCx = from.left + from.width / 2
      const fromCy = from.top + from.height / 2
      const toCx = to.left + to.width / 2
      const toCy = to.top + to.height / 2

      setTargetTransform({
        x: toCx - fromCx,
        y: toCy - fromCy,
        scale: to.width / from.width,
      })
    }

    // Stage 1 (0–900ms): Logo reveal (450ms) + hold (450ms)
    const openTimer = setTimeout(() => {
      measureTarget()
      setPhase('open')
    }, 900)

    // Stage 2 (900–1950ms): Window panels open (1050ms) & logo docks onto navbar (950ms)
    const dockTimer = setTimeout(() => {
      onDockCompleteRef.current?.()
      setPhase('docked')
    }, 1900)

    // Stage 3 (1900–2200ms): Cleanup & unmount
    const doneTimer = setTimeout(finish, 2220)

    // Hard safety fallback so page is never stuck hidden
    const safetyTimer = setTimeout(finish, 3200)

    return () => {
      clearTimeout(openTimer)
      clearTimeout(dockTimer)
      clearTimeout(doneTimer)
      clearTimeout(safetyTimer)
    }
  }, [prefersReducedMotion])

  const isOpening = phase === 'open' || phase === 'docked' || phase === 'fade'

  if (prefersReducedMotion) {
    return (
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: phase === 'fade' ? 0 : 1 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
        className="fixed inset-0 z-[9995] bg-navy flex items-center justify-center pointer-events-none"
        aria-hidden="true"
      >
        <div className="w-24 h-24 rounded-full overflow-hidden border border-gold/50 shadow-lg bg-navy">
          <img
            src="/images/zahara-way-logo.webp"
            alt=""
            width={96}
            height={96}
            loading="eager"
            fetchPriority="high"
            className="w-full h-full object-cover rounded-full"
          />
        </div>
      </motion.div>
    )
  }

  return (
    <div
      className={`fixed inset-0 z-[9995] overflow-hidden ${
        isOpening ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
      aria-hidden="true"
    >
      {/* Bottom-Left Diagonal Window Panel */}
      <motion.div
        initial={{ x: '0%', y: '0%' }}
        animate={isOpening ? { x: '-106%', y: '106%' } : { x: '0%', y: '0%' }}
        transition={{ duration: 1.05, ease: [0.76, 0, 0.24, 1] }}
        style={{ clipPath: 'polygon(0 -0.5%, 0 100%, 100.5% 100%)' }}
        className="absolute inset-0 bg-navy will-change-transform"
      >
        {/* Subtle gold diagonal seam line */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <line x1="0" y1="0" x2="100" y2="100" stroke="#C9A45C" strokeWidth="0.22" strokeOpacity="0.45" />
        </svg>
      </motion.div>

      {/* Top-Right Diagonal Window Panel */}
      <motion.div
        initial={{ x: '0%', y: '0%' }}
        animate={isOpening ? { x: '106%', y: '-106%' } : { x: '0%', y: '0%' }}
        transition={{ duration: 1.05, ease: [0.76, 0, 0.24, 1] }}
        style={{ clipPath: 'polygon(-0.5% 0, 100% 0, 100% 100.5%)' }}
        className="absolute inset-0 bg-navy will-change-transform"
      >
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <line x1="0" y1="0" x2="100" y2="100" stroke="#C9A45C" strokeWidth="0.22" strokeOpacity="0.45" />
        </svg>
      </motion.div>

      {/* Central Logo -> Travels & Scales into Navbar Logo */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.div
          ref={centerEmblemRef}
          initial={{ opacity: 0, scale: 0.86 }}
          animate={
            phase === 'reveal'
              ? { opacity: 1, scale: 1, x: 0, y: 0 }
              : phase === 'open'
                ? {
                    opacity: 1,
                    x: targetTransform.x,
                    y: targetTransform.y,
                    scale: targetTransform.scale,
                  }
                : {
                    opacity: 0,
                    x: targetTransform.x,
                    y: targetTransform.y,
                    scale: targetTransform.scale,
                  }
          }
          transition={
            phase === 'reveal'
              ? { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
              : phase === 'open'
                ? { duration: 0.95, delay: 0.08, ease: [0.22, 1, 0.36, 1] }
                : { duration: 0.2, ease: 'easeOut' }
          }
          className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden bg-navy border border-gold/50 shadow-2xl will-change-transform"
        >
          <img
            src="/images/zahara-way-logo.webp"
            alt=""
            width={112}
            height={112}
            loading="eager"
            fetchPriority="high"
            decoding="sync"
            className="w-full h-full object-cover rounded-full"
          />
        </motion.div>

        {/* Subtle Brand Wordmark below center emblem — fades out as emblem lifts off */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={
            phase === 'reveal'
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: -6 }
          }
          transition={{ duration: phase === 'reveal' ? 0.45 : 0.22, delay: phase === 'reveal' ? 0.12 : 0 }}
          className="mt-4 text-center pointer-events-none"
        >
          <div className="font-playfair text-xl sm:text-2xl font-bold text-white tracking-wide">
            {BRAND.shortName}
          </div>
          <div className="font-inter text-[10px] font-semibold tracking-[0.25em] uppercase text-gold mt-1">
            {BRAND.subName}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
