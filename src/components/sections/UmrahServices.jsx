import { AlertTriangle, MapPin, Moon, Sparkles } from 'lucide-react'
import Reveal from '../ui/Reveal'
import { SectionEyebrow, SectionTitle, GoldDivider, DemoBadge } from '../ui/Typography'
import Button from '../ui/Button'
import { UMRAH_PACKAGES } from '../../constants/umrahPackages'
import { useCurrency } from '../../context/CurrencyContext'
import { useInquiryModal } from '../../context/ModalContext'

export default function UmrahServices() {
  const { formatPrice } = useCurrency()
  const { openModal } = useInquiryModal()

  return (
    <section className="py-24 bg-white relative overflow-hidden" id="umrah">
      <div className="max-width-container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">

          {/* Left: Visual Stack */}
          <Reveal direction="left">
            <div className="relative h-[520px] lg:h-[580px]">
              {/* Back larger photo */}
              <div className="absolute top-0 right-0 w-[85%] h-[420px] rounded-2xl overflow-hidden shadow-lg border border-gold/20">
                <img
                  src="https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?w=900&q=80&auto=format&fit=crop"
                  alt="Masjid al-Haram Makkah"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 right-4 bg-navy/90 backdrop-blur-md px-3 py-1.5 rounded-lg text-white font-inter text-xs flex items-center gap-1.5 border border-gold/30">
                  <Moon size={14} className="text-gold" />
                  <span>Makkah Al-Mukarramah</span>
                </div>
              </div>

              {/* Front smaller overlay */}
              <div className="absolute bottom-0 left-0 w-[62%] h-[300px] rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src="https://images.unsplash.com/photo-1565024144485-d0f6b1b8dd93?w=700&q=80&auto=format&fit=crop"
                  alt="Al-Masjid an-Nabawi Madinah"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 bg-navy/90 backdrop-blur-md px-3 py-1.5 rounded-lg text-white font-inter text-xs flex items-center gap-1.5 border border-gold/30">
                  <Sparkles size={14} className="text-gold" />
                  <span>Al-Madinah Al-Munawwarah</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: Content & Package Tiers */}
          <Reveal direction="right">
            <div>
              <SectionEyebrow>Sacred Spiritual Journeys</SectionEyebrow>
              <SectionTitle className="mt-1">
                Your Umrah Journey,<br />
                <em className="text-gold not-italic font-playfair italic">Bespoke &amp; Reverently Guided</em>
              </SectionTitle>
              <GoldDivider />
              <p className="text-text-sec leading-relaxed mb-8 text-base">
                We understand the spiritual weight of performing Umrah. From direct courtyard 5★ hotels facing the holy Kaaba to high-speed Haramain VIP rail transfers and dedicated scholars, our Dubai pilgrimage desk attends to every sacred detail.
              </p>

              {/* Package Tiers List */}
              <div className="flex flex-col gap-3.5 mb-7">
                {UMRAH_PACKAGES.map(pkg => (
                  <div
                    key={pkg.id}
                    onClick={() => openModal({
                      title: `Umrah Inquiry: ${pkg.name}`,
                      subtitle: `${pkg.duration} • Makkah: ${pkg.makkahHotel} • Price: ${formatPrice(pkg.price)}`,
                    })}
                    className="p-4 rounded-xl bg-bg-light border-l-4 border-gold border border-gray-100 hover:border-gold hover:shadow-md transition-all duration-300 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-playfair text-base font-bold text-navy group-hover:text-gold transition-colors">
                          {pkg.name}
                        </span>
                        <span className="text-[10px] font-inter uppercase font-semibold text-gold bg-gold/10 px-2 py-0.5 rounded">
                          {pkg.tier}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-text-sec mt-1">
                        <MapPin size={13} className="text-gold flex-shrink-0" />
                        <span className="line-clamp-1">{pkg.makkahHotel}</span>
                      </div>
                    </div>

                    <div className="sm:text-right flex-shrink-0">
                      <div className="font-playfair text-xl font-bold text-navy">
                        {formatPrice(pkg.price)}
                        <span className="text-xs font-sans font-normal text-text-sec"> / pilgrim</span>
                      </div>
                      <span className="text-[10px] text-text-sec uppercase font-inter block">
                        Sample <DemoBadge />
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Disclaimer notice */}
              <div className="flex gap-2.5 items-start bg-gold/8 border border-gold/25 rounded-lg p-3.5 mb-8 text-xs text-text-sec leading-relaxed">
                <AlertTriangle size={15} className="text-gold flex-shrink-0 mt-0.5" />
                <span>
                  All Umrah packages are fully customizable. Final rates vary based on Islamic calendar dates (Ramadan, Rajab, Sha'ban) and room view (City View, Haram View, Kaaba View).
                </span>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-4">
                <Button to="/umrah" size="md">
                  View Full Umrah Portal
                </Button>
                <a
                  href="https://wa.me/971567810135?text=Assalamu%20Alaikum,%20I%20would%20like%20to%20inquire%20about%20Sky%20Luxe%20Umrah%20packages."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded bg-[#25D366] text-white font-inter font-semibold text-sm hover:bg-[#1ebe59] transition-all shadow-sm"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  WhatsApp Pilgrimage Desk
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
