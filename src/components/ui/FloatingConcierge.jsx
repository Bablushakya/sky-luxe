import { useState } from 'react'
import { Phone, MessageSquare, X, ChevronUp } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInquiryModal } from '../../context/ModalContext'

export default function FloatingConcierge() {
  const [expanded, setExpanded] = useState(false)
  const { openModal } = useInquiryModal()

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Expanded Luxury Card */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            className="mb-3 w-72 bg-navy text-white rounded-xl shadow-2xl border border-gold/30 p-5 overflow-hidden relative"
          >
            <button
              onClick={() => setExpanded(false)}
              className="absolute top-3 right-3 text-white/50 hover:text-white"
            >
              <X size={16} />
            </button>

            <div className="flex items-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-ping inline-block" />
              <span className="w-2 h-2 rounded-full bg-green-500 inline-block -ml-3" />
              <span className="font-inter text-[11px] font-semibold uppercase tracking-wider text-gold">
                Concierge Online
              </span>
            </div>

            <h4 className="font-playfair text-lg font-bold text-white mb-1">
              Private Travel Desk
            </h4>
            <p className="text-white/70 text-xs mb-4 leading-relaxed">
              Available 24/7 for bespoke flight, hotel, package, and Umrah bookings.
            </p>

            <div className="flex flex-col gap-2">
              <a
                href="https://wa.me/971567810135"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-2.5 px-3 rounded bg-[#25D366] text-white font-inter font-semibold text-xs hover:bg-[#1ebe59] transition-colors"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp Chat
              </a>
              <button
                onClick={() => {
                  setExpanded(false)
                  openModal({ title: 'VIP Travel Consultation' })
                }}
                className="flex items-center justify-center gap-2 w-full py-2.5 px-3 rounded bg-white/10 hover:bg-gold hover:text-navy text-white font-inter font-semibold text-xs transition-all border border-white/10"
              >
                <MessageSquare size={13} />
                Quick Inquiry Form
              </button>
              <a
                href="tel:+971567810135"
                className="flex items-center justify-center gap-2 w-full py-1.5 text-center text-xs text-gold hover:text-gold-light"
              >
                <Phone size={12} />
                +971 56 781 0135
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Pill Button */}
      <button
        onClick={() => setExpanded(prev => !prev)}
        className="flex items-center gap-3 px-4 py-3 rounded-full bg-navy text-white shadow-gold border border-gold/40 hover:border-gold hover:scale-105 transition-all duration-300 group"
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-gold"></span>
        </span>
        <span className="font-inter text-xs font-semibold tracking-wider text-white group-hover:text-gold transition-colors">
          24/7 VIP Concierge
        </span>
        <ChevronUp
          size={16}
          className={`text-gold transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
        />
      </button>
    </div>
  )
}
