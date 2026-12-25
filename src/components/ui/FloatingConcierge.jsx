import { useState } from 'react'
import { Phone, MessageSquare, X, ChevronUp } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInquiryModal } from '../../context/ModalContext'
import { BRAND, buildWhatsAppUrl } from '../../config/brand'

function WhatsAppIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

export default function FloatingConcierge() {
  const [expanded, setExpanded] = useState(false)
  const { openModal } = useInquiryModal()

  const defaultWaUrl = buildWhatsAppUrl(
    `Hello ${BRAND.name}!\n\nI would like assistance with travel, visa, flight or holiday planning.\n\nPlease share details and availability.\n\nThank you!`
  )

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {/* Expanded Travel Desk Card */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            className="w-72 bg-navy text-white rounded-xl shadow-2xl border border-gold/30 p-5 overflow-hidden relative"
          >
            <button
              type="button"
              onClick={() => setExpanded(false)}
              aria-label="Close travel desk panel"
              className="absolute top-3 right-3 text-white/60 hover:text-white"
            >
              <X size={16} />
            </button>

            <div className="flex items-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-ping inline-block" />
              <span className="w-2 h-2 rounded-full bg-green-500 inline-block -ml-3" />
              <span className="font-inter text-[11px] font-semibold uppercase tracking-wider text-gold">
                {BRAND.shortName} Travel Desk
              </span>
            </div>

            <p className="font-playfair text-lg font-bold text-white mb-1">
              {BRAND.tagline}
            </p>
            <p className="text-white/75 text-xs mb-4 leading-relaxed">
              Reach our UAE team for visa assistance, flights, hotel bookings, Umrah, or holiday planning.
            </p>

            <div className="flex flex-col gap-2">
              <a
                href={defaultWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-2.5 px-3 rounded bg-[#25D366] text-navy font-inter font-bold text-xs hover:bg-[#1ebe59] transition-colors"
              >
                <WhatsAppIcon size={15} />
                WhatsApp Inquiry
              </a>
              <button
                type="button"
                onClick={() => {
                  setExpanded(false)
                  openModal({ title: 'Plan Your Journey with Zahara Way' })
                }}
                className="flex items-center justify-center gap-2 w-full py-2.5 px-3 rounded bg-white/10 hover:bg-gold hover:text-navy text-white font-inter font-semibold text-xs transition-all border border-white/10"
              >
                <MessageSquare size={13} />
                Open Inquiry Form
              </button>
              <a
                href={BRAND.phoneHref}
                className="flex items-center justify-center gap-2 w-full py-1.5 text-center text-xs text-gold hover:text-gold-light"
              >
                <Phone size={12} />
                {BRAND.phoneDisplay}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Action Buttons Row: Floating WhatsApp + Desk Toggle */}
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => setExpanded(prev => !prev)}
          aria-expanded={expanded}
          aria-label="Toggle travel assistance menu"
          className="hidden sm:flex items-center gap-2.5 px-4 py-3 rounded-full bg-navy text-white shadow-gold border border-gold/40 hover:border-gold hover:scale-105 transition-all duration-300 group"
        >
          <span className="font-inter text-xs font-semibold tracking-wider text-white group-hover:text-gold transition-colors">
            Travel Desk
          </span>
          <ChevronUp
            size={15}
            className={`text-gold transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
          />
        </button>

        <a
          href={defaultWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat with ${BRAND.name} on WhatsApp`}
          className="flex items-center gap-2 px-4 py-3 rounded-full bg-[#25D366] hover:bg-[#1ebe59] text-navy shadow-lg hover:scale-105 transition-all duration-300 font-inter text-xs font-bold"
        >
          <WhatsAppIcon size={18} />
          <span className="hidden md:inline">WhatsApp Us</span>
        </a>
      </div>
    </div>
  )
}
