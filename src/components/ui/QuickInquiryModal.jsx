import { useState } from 'react'
import { X, Send, CheckCircle, Phone } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInquiryModal } from '../../context/ModalContext'

export default function QuickInquiryModal() {
  const { isOpen, modalData, closeModal } = useInquiryModal()
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    travelDate: '',
    guests: '2 Guests',
    notes: '',
  })

  if (!isOpen) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleClose = () => {
    setSubmitted(false)
    closeModal()
  }

  const title = modalData?.title || 'Bespoke Travel Inquiry'
  const subtitle = modalData?.subtitle || 'Our private travel concierge will tailor every detail to your desires.'

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9990] flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="absolute inset-0 bg-navy/85 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative z-10 bg-white rounded-xl shadow-2xl border border-gold/30 w-full max-w-xl overflow-hidden"
        >
          {/* Header Bar */}
          <div className="bg-navy p-6 text-white relative">
            <button
              onClick={handleClose}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/80 hover:text-white transition-colors"
            >
              <X size={18} />
            </button>
            <div className="font-inter text-[11px] font-semibold uppercase tracking-widest text-gold mb-1">
              Private Concierge
            </div>
            <h2 className="font-playfair text-2xl font-bold text-white pr-8">
              {title}
            </h2>
            <p className="text-white/70 text-xs mt-1.5 leading-relaxed">
              {subtitle}
            </p>
          </div>

          <div className="p-6 md:p-8">
            {submitted ? (
              <div className="text-center py-6">
                <div className="w-16 h-16 rounded-full bg-green-500/10 text-green-600 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle size={36} />
                </div>
                <h3 className="font-playfair text-2xl font-bold text-navy mb-2">
                  Inquiry Received
                </h3>
                <p className="text-text-sec text-sm max-w-sm mx-auto mb-6 leading-relaxed">
                  Thank you, <strong>{form.name || 'Valued Guest'}</strong>. A dedicated Sky Luxe luxury travel specialist has received your request and will contact you within 2 to 4 hours.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href={`https://wa.me/971567810135?text=Hello%20Sky%20Luxe,%20I%20just%20submitted%20an%20inquiry%20for%20${encodeURIComponent(title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#25D366] text-white rounded font-inter font-semibold text-xs hover:bg-[#1ebe59] transition-colors"
                  >
                    Connect Instantly on WhatsApp
                  </a>
                  <button
                    onClick={handleClose}
                    className="px-5 py-2.5 bg-bg-light text-navy rounded font-inter font-medium text-xs hover:bg-gray-200 transition-colors"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-inter text-[11px] font-semibold uppercase tracking-wider text-text-sec mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Sheikh Mohammed"
                      className="w-full px-3.5 py-2.5 bg-bg-light border border-gray-200 rounded text-sm text-navy focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block font-inter text-[11px] font-semibold uppercase tracking-wider text-text-sec mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={e => setForm({ ...form, phone: e.target.value })}
                      placeholder="+971 50 000 0000"
                      className="w-full px-3.5 py-2.5 bg-bg-light border border-gray-200 rounded text-sm text-navy focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-inter text-[11px] font-semibold uppercase tracking-wider text-text-sec mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      placeholder="name@domain.com"
                      className="w-full px-3.5 py-2.5 bg-bg-light border border-gray-200 rounded text-sm text-navy focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block font-inter text-[11px] font-semibold uppercase tracking-wider text-text-sec mb-1.5">
                      Estimated Travel Date
                    </label>
                    <input
                      type="date"
                      value={form.travelDate}
                      onChange={e => setForm({ ...form, travelDate: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-bg-light border border-gray-200 rounded text-sm text-navy focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-inter text-[11px] font-semibold uppercase tracking-wider text-text-sec mb-1.5">
                    Special Desires or Preferences
                  </label>
                  <textarea
                    rows={3}
                    value={form.notes}
                    onChange={e => setForm({ ...form, notes: e.target.value })}
                    placeholder="E.g. 5-star overwater villa, private halal dining, airport limousine, specific airline preference..."
                    className="w-full px-3.5 py-2.5 bg-bg-light border border-gray-200 rounded text-sm text-navy focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all resize-none"
                  />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-1.5 text-xs text-text-sec">
                    <Phone size={13} className="text-gold" />
                    <span>Or call <a href="tel:+971567810135" className="text-navy font-semibold hover:text-gold">+971 56 781 0135</a></span>
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gold text-navy font-inter font-semibold text-xs tracking-wider uppercase rounded hover:bg-gold-dark hover:text-white transition-all shadow-md"
                  >
                    <Send size={14} />
                    Send Request
                  </button>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
