import { ShieldCheck, FileCheck2, Headphones } from 'lucide-react'

const SERVICES_STRIP = [
  { name: 'Oman Visa Assistance', category: 'Muscat Destination', code: 'OMN' },
  { name: 'Qatar Visa Assistance', category: 'Doha Destination', code: 'QAT' },
  { name: 'Saudi Tourist Visa', category: 'Riyadh Destination', code: 'KSA' },
  { name: '1-Year Multiple Entry', category: 'Saudi Visa Support', code: '1YR' },
  { name: 'Umrah Visa Guidance', category: 'Pilgrimage Desk', code: 'UMR' },
  { name: 'UAE Tourist Visa', category: 'Abu Dhabi Destination', code: 'UAE' },
  { name: 'International Flights', category: 'Flight Booking', code: 'AIR' },
  { name: 'Hotel Reservations', category: 'Accommodation', code: 'HTL' },
  { name: 'Family Holidays', category: 'Tour Packages', code: 'FAM' },
  { name: 'Custom Itineraries', category: 'Travel Planning', code: 'VIP' },
]

export default function PartnerMarquee() {
  const marqueeItems = [...SERVICES_STRIP, ...SERVICES_STRIP]

  return (
    <section className="py-12 bg-[#051122] border-y border-gold/15 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-32 bg-gold/5 blur-[80px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-80 h-32 bg-navy blur-[80px] pointer-events-none" />

      <div className="max-width-container mx-auto px-6 mb-8">
        <div className="flex flex-wrap items-center justify-between gap-6 pb-6 border-b border-white/10 text-xs font-inter tracking-wide text-white/75">
          <div className="flex items-center gap-2">
            <ShieldCheck size={18} className="text-gold" />
            <span><strong className="text-white">UAE Travel Agency</strong> • Serving Travellers Across the Emirates</span>
          </div>
          <div className="flex items-center gap-2">
            <FileCheck2 size={18} className="text-gold" />
            <span><strong className="text-white">Visa Guidance</strong> • Oman, Qatar, Saudi Arabia &amp; UAE</span>
          </div>
          <div className="flex items-center gap-2">
            <Headphones size={18} className="text-gold" />
            <span><strong className="text-white">Dedicated Support</strong> • Flights, Hotels &amp; Custom Tours</span>
          </div>
        </div>

        <div className="text-center pt-6">
          <span className="font-inter text-[11px] font-semibold uppercase tracking-[0.25em] text-gold/85">
            Comprehensive Travel &amp; Visa Solutions
          </span>
        </div>
      </div>

      <div className="relative w-full overflow-hidden flex">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#051122] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#051122] to-transparent z-10 pointer-events-none" />

        <div className="flex gap-6 animate-marquee whitespace-nowrap py-2 hover:[animation-play-state:paused]">
          {marqueeItems.map((item, index) => (
            <div
              key={`${item.name}-${index}`}
              className="flex items-center gap-4 px-6 py-3 rounded-xl bg-white/[0.04] border border-white/10 hover:border-gold/40 hover:bg-white/[0.08] transition-all duration-300 flex-shrink-0 group cursor-default"
            >
              <div className="w-9 h-9 rounded-full bg-gold/15 text-gold font-inter font-bold text-[10px] tracking-wider flex items-center justify-center flex-shrink-0 group-hover:bg-gold group-hover:text-navy transition-colors">
                {item.code}
              </div>
              <div className="flex flex-col text-left">
                <span className="font-playfair text-sm font-bold text-white group-hover:text-gold transition-colors">
                  {item.name}
                </span>
                <span className="font-inter text-[9px] uppercase tracking-wider text-white/55">
                  {item.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
