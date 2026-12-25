import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { Search, Compass, Plane, Hotel, Moon, Calendar, Users, MapPin, ChevronDown } from 'lucide-react'
import { useInquiryModal } from '../../context/ModalContext'

const TABS = [
  { id: 'packages', label: 'Holiday Packages',   icon: Compass },
  { id: 'flights',  label: 'Flight Bookings',    icon: Plane },
  { id: 'hotels',   label: 'Hotel Reservations', icon: Hotel },
  { id: 'umrah',    label: 'Umrah & Visas',      icon: Moon },
]

export default function SearchPanel() {
  const [activeTab, setActiveTab] = useState('packages')
  const [isInteracting, setIsInteracting] = useState(false)
  const prefersReducedMotion = useReducedMotion()
  const navigate = useNavigate()
  const { openModal } = useInquiryModal()

  const [destination, setDestination] = useState('')
  const [travelDate, setTravelDate] = useState('')
  const [travellers, setTravellers] = useState('2 Travelers')
  const [flightRouteType, setFlightRouteType] = useState('International Flight Booking')
  const [umrahOption, setUmrahOption] = useState('Saudi Arabia Umrah Visa')

  const shouldFloat = !prefersReducedMotion && !isInteracting

  const handleSearch = (e) => {
    e.preventDefault()
    if (activeTab === 'packages') {
      if (destination.trim()) {
        openModal({
          title: 'Custom Holiday & Tour Package Inquiry',
          service: 'International Holiday Packages',
          destination: destination.trim(),
          travelDate,
          travelers: travellers,
        })
      } else {
        navigate('/packages')
      }
    } else if (activeTab === 'umrah') {
      openModal({
        title: `Umrah Inquiry — ${umrahOption}`,
        service: 'Umrah Travel & Visa Assistance',
        destination: destination.trim() || 'Makkah & Madinah, Saudi Arabia',
        travelDate,
        travelers: travellers,
      })
    } else if (activeTab === 'flights') {
      openModal({
        title: flightRouteType,
        service: 'International & Domestic Flight Booking',
        destination: destination.trim(),
        travelDate,
        travelers: travellers,
      })
    } else {
      openModal({
        title: 'Hotel Reservation Inquiry',
        service: 'Hotel Reservation Services',
        destination: destination.trim(),
        travelDate,
        travelers: travellers,
      })
    }
  }

  const selectClass =
    'w-full h-12 pl-3.5 pr-10 rounded-lg bg-[#040D1A] border border-white/20 text-sm text-white [color-scheme:dark] appearance-none focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-colors cursor-pointer'

  return (
    <div className="relative z-30 -mt-14 sm:-mt-16 mb-8 px-4 sm:px-6">
      <div className="max-width-container mx-auto">
        <motion.div
          animate={shouldFloat ? { y: [0, -6, 0] } : { y: 0 }}
          transition={
            shouldFloat
              ? { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
              : { duration: 0.25, ease: 'easeOut' }
          }
          onMouseEnter={() => setIsInteracting(true)}
          onMouseLeave={() => setIsInteracting(false)}
          onFocus={() => setIsInteracting(true)}
          onBlur={() => setIsInteracting(false)}
          className="bg-navy rounded-2xl shadow-lg-custom border border-gold/30 overflow-hidden will-change-transform"
        >
          {/* Tabs bar */}
          <div
            role="tablist"
            aria-label="Travel enquiry categories"
            className="flex border-b border-white/10 bg-[#040D1A] overflow-x-auto"
          >
            {TABS.map(({ id, label, icon: Icon }) => {
              const active = activeTab === id
              return (
                <button
                  key={id}
                  id={`search-tab-${id}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="search-panel-form"
                  onClick={() => setActiveTab(id)}
                  className={`flex items-center gap-2 px-5 sm:px-6 py-4 font-inter text-xs tracking-wider uppercase font-semibold whitespace-nowrap transition-colors border-b-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold ${
                    active
                      ? 'border-gold text-gold bg-navy'
                      : 'border-transparent text-white/70 hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  <Icon size={16} className={active ? 'text-gold' : 'text-white/60'} aria-hidden="true" />
                  {label}
                </button>
              )
            })}
          </div>

          {/* Form Body */}
          <form
            id="search-panel-form"
            role="tabpanel"
            aria-labelledby={`search-tab-${activeTab}`}
            onSubmit={handleSearch}
            className="p-5 sm:p-6 md:p-7 bg-navy grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_auto] gap-4 items-end"
          >
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="quick-search-destination"
                className="font-inter text-[11px] font-semibold tracking-widest uppercase text-gold flex items-center gap-1.5"
              >
                <MapPin size={13} aria-hidden="true" />
                {activeTab === 'flights' ? 'Route / Destination' : 'Destination'}
              </label>
              <input
                id="quick-search-destination"
                type="text"
                value={destination}
                onChange={e => setDestination(e.target.value)}
                placeholder={
                  activeTab === 'packages' ? 'Dubai, Abu Dhabi, Riyadh...' :
                  activeTab === 'flights' ? 'UAE to Riyadh, Muscat, Doha...' :
                  activeTab === 'hotels' ? 'Dubai, Makkah, Madinah...' :
                  'Makkah & Madinah (Saudi Arabia)'
                }
                className="w-full h-12 px-3.5 rounded-lg bg-white/10 border border-white/20 text-sm text-white placeholder:text-white/60 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-colors"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="quick-search-date"
                className="font-inter text-[11px] font-semibold tracking-widest uppercase text-gold flex items-center gap-1.5"
              >
                <Calendar size={13} aria-hidden="true" />
                Preferred Travel Date
              </label>
              <input
                id="quick-search-date"
                type="date"
                value={travelDate}
                onChange={e => setTravelDate(e.target.value)}
                className="w-full h-12 px-3.5 rounded-lg bg-white/10 border border-white/20 text-sm text-white [color-scheme:dark] focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-colors"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="quick-search-option"
                className="font-inter text-[11px] font-semibold tracking-widest uppercase text-gold flex items-center gap-1.5"
              >
                <Users size={13} aria-hidden="true" />
                {activeTab === 'flights' ? 'Flight Service' : activeTab === 'umrah' ? 'Visa / Travel Option' : 'Travelers'}
              </label>
              <div className="relative">
                {activeTab === 'flights' ? (
                  <select
                    id="quick-search-option"
                    value={flightRouteType}
                    onChange={e => setFlightRouteType(e.target.value)}
                    className={selectClass}
                  >
                    <option className="bg-[#040D1A] text-white">International Flight Booking</option>
                    <option className="bg-[#040D1A] text-white">Domestic Flight Booking</option>
                    <option className="bg-[#040D1A] text-white">Flight Reservations</option>
                    <option className="bg-[#040D1A] text-white">Flight Ticket Assistance</option>
                  </select>
                ) : activeTab === 'umrah' ? (
                  <select
                    id="quick-search-option"
                    value={umrahOption}
                    onChange={e => setUmrahOption(e.target.value)}
                    className={selectClass}
                  >
                    <option className="bg-[#040D1A] text-white">Saudi Arabia Umrah Visa</option>
                    <option className="bg-[#040D1A] text-white">Saudi Arabia Tourist Visa</option>
                    <option className="bg-[#040D1A] text-white">Saudi Arabia 1-Year Multiple Entry Visa</option>
                    <option className="bg-[#040D1A] text-white">Umrah Travel &amp; Hotel Arrangement</option>
                  </select>
                ) : (
                  <select
                    id="quick-search-option"
                    value={travellers}
                    onChange={e => setTravellers(e.target.value)}
                    className={selectClass}
                  >
                    <option className="bg-[#040D1A] text-white">1 Traveler</option>
                    <option className="bg-[#040D1A] text-white">2 Travelers</option>
                    <option className="bg-[#040D1A] text-white">3–4 Travelers (Family)</option>
                    <option className="bg-[#040D1A] text-white">5–8 Travelers (Group)</option>
                    <option className="bg-[#040D1A] text-white">9+ Travelers (Large Group)</option>
                  </select>
                )}
                <ChevronDown
                  size={16}
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-gold"
                />
              </div>
            </div>

            <div className="lg:min-w-[200px]">
              <button
                type="submit"
                className="w-full h-12 px-6 rounded-lg bg-gradient-to-r from-gold via-gold-light to-gold text-navy font-inter font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:shadow-gold hover:brightness-105 transition-all duration-200 whitespace-nowrap"
              >
                <Search size={15} aria-hidden="true" />
                {activeTab === 'packages' && !destination.trim() ? 'Explore Packages' : 'Request Assistance'}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  )
}
