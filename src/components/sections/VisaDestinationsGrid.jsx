import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, MessageSquare } from 'lucide-react'
import CountryFlag from '../ui/CountryFlag'
import { VISA_DESTINATIONS } from '../../constants/visaDestinations'
import { useInquiryModal } from '../../context/ModalContext'

export default function VisaDestinationsGrid({ showHeading = true }) {
  const { openModal } = useInquiryModal()
  const CardHeading = showHeading ? 'h4' : 'h3'

  return (
    <div className={showHeading ? 'mt-12' : ''}>
      {showHeading && (
        <div className="text-center mb-10">
          <span className="font-inter text-[11px] font-bold uppercase tracking-[0.2em] text-gold-accessible block mb-2">
            Approved Destinations
          </span>
          <h3 className="font-playfair text-2xl sm:text-3xl font-bold text-navy mb-2">
            Visa Assistance for Four Selected Destinations
          </h3>
          <p className="text-text-sec text-sm max-w-2xl mx-auto leading-relaxed">
            Serving customers across the UAE with visa assistance for Oman, Qatar, Saudi Arabia, and the United Arab Emirates.
            Eligibility and final approvals remain subject to nationality, residency status, and the relevant government authorities.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {VISA_DESTINATIONS.map(dest => (
          <div
            key={dest.id}
            className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-gold/45 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col h-full"
          >
            {/* Consistent Navy & Flag Card Header */}
            <div className="relative h-36 bg-navy flex items-center justify-between px-6 overflow-hidden flex-shrink-0">
              <div className="absolute -right-8 -top-8 w-28 h-28 rounded-full bg-gold/15 blur-2xl pointer-events-none" />
              <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

              <div className="relative z-10 flex items-center gap-3.5">
                <CountryFlag
                  code={dest.code}
                  className="w-12 h-8 rounded shadow-md border border-white/25 flex-shrink-0"
                />
                <div>
                  <span className="font-inter text-[10px] font-semibold uppercase tracking-[0.2em] text-gold block">
                    {dest.code}
                  </span>
                  <span className="font-inter text-xs text-white/80 flex items-center gap-1 mt-0.5">
                    <MapPin size={11} className="text-gold flex-shrink-0" />
                    {dest.capital}
                  </span>
                </div>
              </div>

              <span
                aria-hidden="true"
                className="font-playfair text-5xl font-bold text-white/[0.06] select-none leading-none"
              >
                {dest.code}
              </span>
            </div>

            {/* Card Body */}
            <div className="p-6 flex flex-col flex-1">
              <CardHeading className="font-playfair text-xl font-bold text-navy leading-snug mb-1 group-hover:text-gold-accessible transition-colors">
                {dest.name}
              </CardHeading>
              <p className="font-inter text-[11px] text-text-sec mb-3">
                Capital: <strong className="text-navy/85">{dest.capital}</strong>
              </p>

              <p className="text-xs text-text-sec leading-relaxed mb-6 flex-1">
                {dest.summary}
              </p>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-2 mt-auto">
                {dest.detailPath ? (
                  <Link
                    to={dest.detailPath}
                    className="inline-flex items-center gap-1 text-xs font-inter font-semibold text-navy hover:text-gold-accessible transition-colors"
                  >
                    <span>Explore Guide</span>
                    <ArrowRight size={12} />
                  </Link>
                ) : (
                  <span className="text-xs font-inter text-text-sec">
                    Visa Assistance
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
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-navy hover:bg-gold text-white hover:text-navy font-inter font-semibold text-xs transition-colors"
                >
                  <MessageSquare size={12} />
                  <span>Inquire</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
