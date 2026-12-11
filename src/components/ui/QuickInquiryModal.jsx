import { useEffect } from 'react'
import { X, Phone } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInquiryModal } from '../../context/ModalContext'
import { BRAND } from '../../config/brand'
import InquiryForm from '../forms/InquiryForm'

export default function QuickInquiryModal() {
  const { isOpen, modalData, closeModal } = useInquiryModal()

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeModal()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, closeModal])

  const title = modalData?.title || 'Plan Your Journey'
  const subtitle =
    modalData?.subtitle ||
    `${BRAND.name} — Share your travel requirements for personalized assistance across the UAE.`

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[9990] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="inquiry-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="absolute inset-0 bg-navy/85 backdrop-blur-md"
          />

          {/* Modal Window */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative z-10 bg-white rounded-xl shadow-2xl border border-gold/30 w-full max-w-2xl max-h-[92vh] overflow-y-auto"
          >
            {/* Header Bar */}
            <div className="bg-navy p-6 text-white relative">
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close inquiry modal"
                className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/80 hover:text-white transition-colors"
              >
                <X size={18} />
              </button>
              <div className="font-inter text-[11px] font-semibold uppercase tracking-widest text-gold mb-1">
                {BRAND.name}
              </div>
              <h2 id="inquiry-modal-title" className="font-playfair text-2xl font-bold text-white pr-8">
                {title}
              </h2>
              <p className="text-white/75 text-xs mt-1.5 leading-relaxed">
                {subtitle}
              </p>
            </div>

            <div className="p-6 md:p-8">
              <InquiryForm
                contextTitle={title}
                defaultService={modalData?.service}
                defaultDestination={modalData?.destination}
                defaultTravelDate={modalData?.travelDate}
                defaultTravelers={modalData?.travelers}
                compact
                onDone={closeModal}
              />

              <div className="flex items-center justify-center gap-2 pt-4 mt-4 border-t border-gray-100 text-xs text-text-sec">
                <Phone size={13} className="text-gold" />
                <span>
                  Direct UAE Assistance:{' '}
                  <a href={BRAND.phoneHref} className="text-navy font-semibold hover:text-gold">
                    {BRAND.phoneDisplay}
                  </a>
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
