import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInquiryModal } from '../../context/ModalContext'
import { BRAND } from '../../config/brand'
import InquiryForm from '../forms/InquiryForm'

// All naturally focusable elements inside a modal
const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'

export default function QuickInquiryModal() {
  const { isOpen, modalData, closeModal } = useInquiryModal()

  // Holds the element that triggered openModal so we can restore focus on close
  const triggerRef = useRef(null)
  // Ref to the modal panel itself for focus-trap calculations
  const panelRef = useRef(null)

  // ── Capture trigger, trap focus, handle Escape ────────────────────────────
  useEffect(() => {
    if (!isOpen) return

    // Remember which element had focus when the modal opened
    triggerRef.current = document.activeElement

    // Move focus into the modal on the next frame (after AnimatePresence renders)
    const raf = requestAnimationFrame(() => {
      if (!panelRef.current) return
      const first = panelRef.current.querySelectorAll(FOCUSABLE)[0]
      if (first) first.focus()
    })

    // Trap Tab / Shift+Tab within the modal; close on Escape
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        closeModal()
        return
      }
      if (e.key !== 'Tab') return

      const focusable = Array.from(
        panelRef.current?.querySelectorAll(FOCUSABLE) ?? []
      ).filter((el) => !el.closest('[aria-hidden="true"]'))

      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement
      const insidePanel = panelRef.current?.contains(active)

      if (e.shiftKey) {
        // Shift+Tab: wrap from first element (or outside panel) to last
        if (!insidePanel || active === first) {
          e.preventDefault()
          last.focus()
        }
      } else {
        // Tab: wrap from last element (or outside panel) to first
        if (!insidePanel || active === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', onKeyDown)

    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, closeModal])

  // ── Restore focus to trigger element when modal closes ───────────────────
  useEffect(() => {
    if (!isOpen && triggerRef.current) {
      // Small delay so AnimatePresence exit animation doesn't interfere
      const id = setTimeout(() => {
        if (triggerRef.current?.isConnected) {
          triggerRef.current.focus?.()
        }
        triggerRef.current = null
      }, 50)
      return () => clearTimeout(id)
    }
  }, [isOpen])

  const title = modalData?.title || 'Plan Your Journey'
  const subtitle =
    modalData?.subtitle ||
    `${BRAND.name} — Share your travel requirements and we will prepare your WhatsApp enquiry.`

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[9990] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="inquiry-modal-title"
          aria-describedby="inquiry-modal-desc"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="absolute inset-0 bg-navy/85 backdrop-blur-md"
            aria-hidden="true"
          />

          {/* Modal Window */}
          <motion.div
            ref={panelRef}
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
                aria-label="Close enquiry modal"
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
              <p id="inquiry-modal-desc" className="text-white/75 text-xs mt-1.5 leading-relaxed">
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
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
