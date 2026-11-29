import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Header from './Header'
import Footer from './Footer'
import Preloader from '../ui/Preloader'
import FloatingConcierge from '../ui/FloatingConcierge'
import QuickInquiryModal from '../ui/QuickInquiryModal'
import { ModalProvider } from '../../context/ModalContext'

export default function Layout() {
  const { pathname } = useLocation()

  // Scroll to top on route change
  useEffect(() => {
    try {
      window.scrollTo(0, 0)
    } catch {
      // safe fallback
    }
  }, [pathname])

  return (
    <ModalProvider>
      <Preloader />
      <div className="flex flex-col min-h-screen relative overflow-x-hidden">
        <Header />
        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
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
