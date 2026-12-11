import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, Compass, Plane, Hotel, Moon, Calendar, Users, MapPin } from 'lucide-react'
import { useInquiryModal } from '../../context/ModalContext'

export default function SearchPanel() {
  const [activeTab, setActiveTab] = useState('packages')
  const navigate = useNavigate()
  const { openModal } = useInquiryModal()

  const [destination, setDestination] = useState('')
  const [travelDate, setTravelDate] = useState('')
  const [travellers, setTravellers] = useState('2 Travelers')
  const [flightRouteType, setFlightRouteType] = useState('International Flight Booking')
  const [umrahOption, setUmrahOption] = useState('Saudi Arabia Umrah Visa')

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

  return (
    <div className="relative z-30 -mt-16 mb-8 px-4 sm:px-6">
      <div className="max-width-container mx-auto">
        <div className="bg-navy rounded-2xl shadow-2xl border border-gold/30 overflow-hidden">
          {/* Tabs bar */}
          <div className="flex border-b border-white/10 bg-[#051428] overflow-x-auto">
            {[
              { id: 'packages', label: 'Holiday Packages', icon: Compass },
              { id: 'flights',  label: 'Flight Bookings',  icon: Plane },
              { id: 'hotels',   label: 'Hotel Reservations', icon: Hotel },
              { id: 'umrah',    label: 'Umrah & Visas',    icon: Moon },
            ].map(({ id, label, icon: Icon }) => {
              const active = activeTab === id
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTab(id)}
                  className={`flex items-center gap-2 px-6 py-4 font-inter text-xs tracking-wider uppercase font-semibold whitespace-nowrap transition-all border-b-2 ${
                    active
                      ? 'border-gold text-gold bg-navy'
                      : 'border-transparent text-white/60 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon size={16} className={active ? 'text-gold' : 'text-white/50'} />
                  {label}
                </button>
              )
            })}
          </div>

          {/* Form Body */}
          <form onSubmit={handleSearch} className="p-6 md:p-8 bg-navy grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="quick-search-destination" className="font-inter text-[11px] font-semibold tracking-widest uppercase text-gold/80 flex items-center gap-1.5">
                <MapPin size={13} />
                {activeTab === 'flights' ? 'Route / Destination' : 'Destination'}
              </label>
              <input
                id="quick-search-destination"
                type="text"
                value={destination}
                onChange={e => setDestination(e.target.value)}
                placeholder={
                  activeTab === 'packages' ? 'Turkey, Maldives, Switzerland...' :
                  activeTab === 'flights' ? 'UAE to Riyadh, London, Istanbul...' :
                  activeTab === 'hotels' ? 'Dubai, Makkah, Maldives...' :
                  'Makkah & Madinah (Saudi Arabia)'
                }
                className="w-full px-3.5 py-3 rounded-lg bg-white/10 border border-white/20 text-sm text-white placeholder:text-white/40 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="quick-search-date" className="font-inter text-[11px] font-semibold tracking-widest uppercase text-gold/80 flex items-center gap-1.5">
                <Calendar size={13} />
                Preferred Travel Date
              </label>
              <input
                id="quick-search-date"
                type="date"
                value={travelDate}
                onChange={e => setTravelDate(e.target.value)}
                className="w-full px-3.5 py-3 rounded-lg bg-white/10 border border-white/20 text-sm text-white focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="quick-search-option" className="font-inter text-[11px] font-semibold tracking-widest uppercase text-gold/80 flex items-center gap-1.5">
                <Users size={13} />
                {activeTab === 'flights' ? 'Flight Service' : activeTab === 'umrah' ? 'Visa / Travel Option' : 'Travelers'}
              </label>
              {activeTab === 'flights' ? (
                <select
                  id="quick-search-option"
                  value={flightRouteType}
                  onChange={e => setFlightRouteType(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-lg bg-[#071B36] border border-white/20 text-sm text-white focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all"
                >
                  <option>International Flight Booking</option>
                  <option>Domestic Flight Booking</option>
                  <option>Flight Reservations</option>
                  <option>Flight Ticket Assistance</option>
                </select>
              ) : activeTab === 'umrah' ? (
                <select
                  id="quick-search-option"
                  value={umrahOption}
                  onChange={e => setUmrahOption(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-lg bg-[#071B36] border border-white/20 text-sm text-white focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all"
                >
                  <option>Saudi Arabia Umrah Visa</option>
                  <option>Saudi Arabia Tourist Visa</option>
                  <option>Saudi Arabia 1-Year Multiple Entry Visa</option>
                  <option>Umrah Travel &amp; Hotel Arrangement</option>
                </select>
              ) : (
                <select
                  id="quick-search-option"
                  value={travellers}
                  onChange={e => setTravellers(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-lg bg-[#071B36] border border-white/20 text-sm text-white focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all"
                >
                  <option>1 Traveler</option>
                  <option>2 Travelers</option>
                  <option>3–4 Travelers (Family)</option>
                  <option>5–8 Travelers (Group)</option>
                  <option>9+ Travelers (Large Group)</option>
                </select>
              )}
            </div>

            <div>
              <button
                type="submit"
                className="w-full h-12 rounded-lg bg-gradient-to-r from-gold via-gold-light to-gold text-navy font-inter font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:shadow-gold hover:scale-[1.02] transition-all duration-300"
              >
                <Search size={16} />
                {activeTab === 'packages' && !destination.trim() ? 'Explore Packages' : 'Request Assistance'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
