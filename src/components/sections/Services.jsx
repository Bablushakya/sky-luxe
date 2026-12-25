import { Link } from 'react-router-dom'
import { ArrowRight, MessageSquare } from 'lucide-react'
import Reveal from '../ui/Reveal'
import { SectionEyebrow, SectionTitle, GoldDivider } from '../ui/Typography'
import Button from '../ui/Button'
import { SIGNATURE_SERVICES } from '../../constants/services'
import { useInquiryModal } from '../../context/ModalContext'

export default function Services() {
  const { openModal } = useInquiryModal()

  return (
    <section className="py-24 bg-white relative overflow-hidden" id="services">
      <div className="absolute top-1/3 left-0 w-72 h-72 bg-gold/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-navy/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-width-container mx-auto px-6 relative z-10">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
          <div>
            <Reveal><SectionEyebrow>Zahara Way Travel &amp; Tourism</SectionEyebrow></Reveal>
            <Reveal delay={0.1}><SectionTitle>Our Signature Services</SectionTitle></Reveal>
            <Reveal delay={0.2}><GoldDivider /></Reveal>
            <Reveal delay={0.3}>
              <p className="text-text-sec max-w-xl leading-relaxed text-base">
                Serving customers across the UAE with visa assistance for Oman, Qatar, Saudi Arabia, and the UAE — alongside flight bookings, hotel reservations, and custom holiday packages.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.3}>
            <Button to="/services" variant="outline-navy">
              View All Services
              <ArrowRight size={15} />
            </Button>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-7">
          {SIGNATURE_SERVICES.map(({ id, icon: Icon, name, image, desc, href, inquiryService, ctaLabel }, i) => (
            <Reveal
              key={id}
              delay={i * 0.07}
              direction="up"
              className={
                i < 3
                  ? 'lg:col-span-2'
                  : i === 4
                    ? 'md:col-span-2 lg:col-span-3'
                    : 'lg:col-span-3'
              }
            >
              <div className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-gold/40 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col h-full">
                {/* Service Image */}
                <div className="relative h-52 overflow-hidden flex-shrink-0">
                  <img
                    src={image}
                    alt={`${name} — Zahara Way Travel and Tourism UAE`}
                    width={800}
                    height={533}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/25 to-transparent" />
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gold text-navy flex items-center justify-center flex-shrink-0 shadow-md">
                      <Icon size={20} strokeWidth={1.8} />
                    </div>
                    <h3 className="font-playfair text-xl font-bold text-white leading-snug">
                      {name}
                    </h3>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-text-sec text-sm leading-relaxed mb-6 flex-1">
                    {desc}
                  </p>

                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-3 mt-auto">
                    <Link
                      to={href}
                      className="inline-flex items-center gap-1.5 text-xs font-inter font-semibold text-navy hover:text-gold-accessible transition-colors"
                    >
                      <span>Learn More</span>
                      <ArrowRight size={13} />
                    </Link>

                    <button
                      type="button"
                      onClick={() =>
                        openModal({
                          title: `Inquiry: ${name}`,
                          service: inquiryService,
                        })
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-navy hover:bg-gold text-white hover:text-navy font-inter font-semibold text-xs transition-colors"
                    >
                      <MessageSquare size={13} />
                      {ctaLabel}
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
