import { ShieldCheck, Award, CheckCircle2 } from 'lucide-react'

const PARTNERS = [
  { name: 'Emirates', category: 'Airline Partner', code: 'EK' },
  { name: 'Etihad Airways', category: 'Airline Partner', code: 'EY' },
  { name: 'Qatar Airways', category: 'Airline Partner', code: 'QR' },
  { name: 'Saudia', category: 'Official Pilgrimage', code: 'SV' },
  { name: 'Four Seasons', category: 'Luxury Hotels', code: '5★' },
  { name: 'Jumeirah', category: 'Dubai Preferred', code: '5★' },
  { name: 'The Ritz-Carlton', category: 'Global Resorts', code: '5★' },
  { name: 'Atlantis The Royal', category: 'Iconic Resort', code: '5★' },
]

export default function PartnerMarquee() {
  // Duplicate array for seamless infinite marquee loop
  const marqueeItems = [...PARTNERS, ...PARTNERS]

  return (
    <section className="py-12 bg-[#051122] border-y border-gold/15 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-32 bg-gold/5 blur-[80px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-80 h-32 bg-navy blur-[80px] pointer-events-none" />

      <div className="max-width-container mx-auto px-6 mb-8">
        {/* Trust Badges Bar */}
        <div className="flex flex-wrap items-center justify-between gap-6 pb-6 border-b border-white/10 text-xs font-inter tracking-wide text-white/70">
          <div className="flex items-center gap-2">
            <ShieldCheck size={18} className="text-gold" />
            <span><strong className="text-white">DTCM Licensed</strong> • Dubai Tourism Verified</span>
          </div>
          <div className="flex items-center gap-2">
            <Award size={18} className="text-gold" />
            <span><strong className="text-white">IATA Accredited</strong> • Global Flight Partner</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 size={18} className="text-gold" />
            <span><strong className="text-white">Authorised Umrah</strong> • Direct Saudi Pilgrimage Operator</span>
          </div>
        </div>

        <div className="text-center pt-6">
          <span className="font-inter text-[11px] font-semibold uppercase tracking-[0.25em] text-gold/80">
            Aviation &amp; World-Class Hospitality Partners
          </span>
        </div>
      </div>

      {/* Infinite Scrolling Ticker Track */}
      <div className="relative w-full overflow-hidden flex">
        {/* Left and right fade masks */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#051122] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#051122] to-transparent z-10 pointer-events-none" />

        <div className="flex gap-6 animate-marquee whitespace-nowrap py-2 hover:[animation-play-state:paused]">
          {marqueeItems.map((partner, index) => (
            <div
              key={`${partner.name}-${index}`}
              className="flex items-center gap-4 px-6 py-3 rounded-xl bg-white/[0.04] border border-white/10 hover:border-gold/40 hover:bg-white/[0.08] transition-all duration-300 flex-shrink-0 group cursor-default"
            >
              <div className="w-8 h-8 rounded-full bg-gold/15 text-gold font-playfair font-bold text-xs flex items-center justify-center flex-shrink-0 group-hover:bg-gold group-hover:text-navy transition-colors">
                {partner.code}
              </div>
              <div className="flex flex-col text-left">
                <span className="font-playfair text-sm font-bold text-white group-hover:text-gold transition-colors">
                  {partner.name}
                </span>
                <span className="font-inter text-[9px] uppercase tracking-wider text-white/50">
                  {partner.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
