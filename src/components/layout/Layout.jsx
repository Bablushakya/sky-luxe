import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Header from './Header'
import Footer from './Footer'
import FloatingConcierge from '../ui/FloatingConcierge'
import Preloader from '../ui/Preloader'
import QuickInquiryModal from '../ui/QuickInquiryModal'
import { ModalProvider } from '../../context/ModalContext'

// Plays once per full page load; never replays on internal React Router navigation
let hasPlayedIntro = false

export default function Layout() {
  const { pathname } = useLocation()
  const [showPreloader, setShowPreloader] = useState(() => !hasPlayedIntro)
  const [logoDocked, setLogoDocked] = useState(() => hasPlayedIntro)

  useEffect(() => {
    try {
      window.scrollTo(0, 0)
    } catch {
      // safe fallback
    }
  }, [pathname])

  const handleDockComplete = () => {
    setLogoDocked(true)
  }

  const handlePreloaderDone = () => {
    hasPlayedIntro = true
    setShowPreloader(false)
    setLogoDocked(true)
  }

  return (
    <ModalProvider>
      {showPreloader && (
        <Preloader
          onDockComplete={handleDockComplete}
          onDone={handlePreloaderDone}
        />
      )}

      <div className="flex flex-col min-h-screen relative overflow-x-hidden">
        {/* Skip to main content — visible only on keyboard focus */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-1/2 focus:-translate-x-1/2 focus:z-[9999] focus:px-5 focus:py-2.5 focus:rounded-full focus:bg-gold focus:text-navy focus:font-inter focus:font-bold focus:text-sm focus:shadow-gold focus:outline-none focus:ring-2 focus:ring-navy focus:ring-offset-2"
        >
          Skip to main content
        </a>

        <Header hideLogo={!logoDocked} />
        <main id="main-content" className="flex-1" tabIndex={-1}>
          <AnimatePresence mode="wait">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
        <Footer />
        <FloatingConcierge />
        <QuickInquiryModal />
      </div>
    </ModalProvider>
  )
}
