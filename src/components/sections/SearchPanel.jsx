import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, Compass, Plane, Hotel, Moon, Calendar, Users, MapPin } from 'lucide-react'
import { useInquiryModal } from '../../context/ModalContext'

export default function SearchPanel() {
  const [activeTab, setActiveTab] = useState('packages') // 'packages' | 'flights' | 'hotels' | 'umrah'
  const navigate = useNavigate()
  const { openModal } = useInquiryModal()

  // Form states
  const [destination, setDestination] = useState('')
  const [travelDate, setTravelDate] = useState('')
  const [travellers, setTravellers] = useState('2 Travellers')
  const [cabinClass, setCabinClass] = useState('Business Class')
  const [umrahTier, setUmrahTier] = useState('VIP 5★ Experience')

  const handleSearch = (e) => {
    e.preventDefault()
    if (activeTab === 'packages') {
      navigate('/packages')
    } else if (activeTab === 'umrah') {
      navigate('/umrah')
    } else {
      // For flights / hotels, trigger concierge booking modal directly with search specs
      openModal({
        title: activeTab === 'flights' ? 'Luxury Flight Reservation' : '5-Star Hotel Reservation',
        subtitle: `Destination: ${destination || 'Flexible'} • Dates: ${travelDate || 'Flexible'} • Guests: ${travellers}`,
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
              { id: 'flights',  label: 'Luxury Flights',   icon: Plane },
              { id: 'hotels',   label: '5★ Hotels & Resorts', icon: Hotel },
              { id: 'umrah',    label: 'Umrah Pilgrimage', icon: Moon },
            ].map(({ id, label, icon: Icon }) => {
              const active = activeTab === id
              return (
                <button
                  key={id}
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
            {/* Field 1 */}
            <div className="flex flex-col gap-1.5">
              <label className="font-inter text-[11px] font-semibold tracking-widest uppercase text-gold/80 flex items-center gap-1.5">
                <MapPin size={13} />
                {activeTab === 'flights' ? 'Departure & Destination' : 'Destination'}
              </label>
              <input
                type="text"
                value={destination}
                onChange={e => setDestination(e.target.value)}
                placeholder={
                  activeTab === 'packages' ? 'Where would you love to go?' :
                  activeTab === 'flights' ? 'Dubai (DXB) to London, Paris...' :
                  activeTab === 'hotels' ? 'Maldives, Zurich, Istanbul...' :
                  'Makkah & Madinah (Saudi Arabia)'
                }
                className="w-full px-3.5 py-3 rounded-lg bg-white/10 border border-white/20 text-sm text-white placeholder:text-white/40 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all"
              />
            </div>

            {/* Field 2 */}
            <div className="flex flex-col gap-1.5">
              <label className="font-inter text-[11px] font-semibold tracking-widest uppercase text-gold/80 flex items-center gap-1.5">
                <Calendar size={13} />
                Estimated Travel Date
              </label>
              <input
                type="date"
                value={travelDate}
                onChange={e => setTravelDate(e.target.value)}
                className="w-full px-3.5 py-3 rounded-lg bg-white/10 border border-white/20 text-sm text-white focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all"
              />
            </div>

            {/* Field 3 */}
            <div className="flex flex-col gap-1.5">
              <label className="font-inter text-[11px] font-semibold tracking-widest uppercase text-gold/80 flex items-center gap-1.5">
                <Users size={13} />
                {activeTab === 'flights' ? 'Cabin Class & Guests' : activeTab === 'umrah' ? 'Package Tier' : 'Travelers'}
              </label>
              {activeTab === 'flights' ? (
                <select
                  value={cabinClass}
                  onChange={e => setCabinClass(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-lg bg-[#071B36] border border-white/20 text-sm text-white focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all"
                >
                  <option>First Class Suite</option>
                  <option>Business Class</option>
                  <option>Premium Economy</option>
                  <option>Economy</option>
                </select>
              ) : activeTab === 'umrah' ? (
                <select
                  value={umrahTier}
                  onChange={e => setUmrahTier(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-lg bg-[#071B36] border border-white/20 text-sm text-white focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all"
                >
                  <option>VIP 5★ Experience (Clock Tower Front)</option>
                  <option>Premium Umrah (5★ Makkah & Madinah)</option>
                  <option>Standard Economy Umrah</option>
                </select>
              ) : (
                <select
                  value={travellers}
                  onChange={e => setTravellers(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-lg bg-[#071B36] border border-white/20 text-sm text-white focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all"
                >
                  <option>1 Solo Explorer</option>
                  <option>2 Travellers (Couples/Honeymoon)</option>
                  <option>3–4 Travellers (Family)</option>
                  <option>5+ Travellers (Group)</option>
                  <option>Private VIP Delegations</option>
                </select>
              )}
            </div>

            {/* Field 4: Submit Button */}
            <div>
              <button
                type="submit"
                className="w-full h-12 rounded-lg bg-gradient-to-r from-gold via-gold-light to-gold text-navy font-inter font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:shadow-gold hover:scale-[1.02] transition-all duration-300"
              >
                <Search size={16} />
                {activeTab === 'packages' ? 'Discover Packages' : activeTab === 'umrah' ? 'Explore Umrah' : 'Check Availability'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
