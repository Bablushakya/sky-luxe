import { Link } from 'react-router-dom'
import { ArrowRight, MessageSquare } from 'lucide-react'
import CountryFlag from '../ui/CountryFlag'
import { VISA_DESTINATIONS } from '../../constants/visaDestinations'
import { useInquiryModal } from '../../context/ModalContext'

export default function VisaDestinationsGrid({ compact = false }) {
  const { openModal } = useInquiryModal()

  return (
    <div className={compact ? 'mt-16 pt-12 border-t border-gray-100' : 'mt-12'}>
      <div className="text-center mb-8">
        <span className="font-inter text-[11px] font-bold uppercase tracking-[0.2em] text-gold-accessible block mb-2">
          Visa-Service Destinations
        </span>
        <h3 className="font-playfair text-2xl sm:text-3xl font-bold text-navy mb-2">
          Visa Assistance for Selected Destinations
        </h3>
        <p className="text-text-sec text-sm max-w-2xl mx-auto leading-relaxed">
          Based in the UAE? Explore visa assistance for Oman, Qatar, Saudi Arabia, and the United Arab Emirates.
          Eligibility and final approvals remain subject to nationality, residency status, and the relevant government authorities.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {VISA_DESTINATIONS.map(dest => (
          <div
            key={dest.id}
            className="bg-bg-light rounded-2xl p-5 border border-gray-100 hover:border-gold/40 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col h-full group"
          >
            <div className="flex items-center gap-3.5 mb-3.5">
              <CountryFlag code={dest.code} />
              <div>
                <h4 className="font-playfair text-lg font-bold text-navy leading-tight group-hover:text-gold-accessible transition-colors">
                  {dest.name}
                </h4>
                <span className="font-inter text-[11px] text-text-sec">
                  Capital: <strong className="text-navy/85">{dest.capital}</strong>
                </span>
              </div>
            </div>

            <p className="text-xs text-text-sec leading-relaxed mb-5 flex-1">
              {dest.summary}
            </p>

            <div className="pt-3.5 border-t border-gray-200/70 flex items-center justify-between gap-2 mt-auto">
              {dest.detailPath ? (
                <Link
                  to={dest.detailPath}
                  className="inline-flex items-center gap-1 text-[11px] font-inter font-semibold text-navy hover:text-gold-accessible transition-colors"
                >
                  <span>Guide</span>
                  <ArrowRight size={12} />
                </Link>
              ) : (
                <span className="text-[11px] font-inter text-text-sec">
                  Visa Inquiry
                </span>
              )}

              <button
                type="button"
                onClick={() =>
                  openModal({
                    title: `Visa Assistance: ${dest.name}`,
                    service: dest.inquiryService,
                    destination: `${dest.name} (${dest.capital})`,
                  })
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-navy hover:bg-gold text-white hover:text-navy font-inter font-semibold text-[11px] transition-colors"
              >
                <MessageSquare size={12} />
                <span>Inquire</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
