import { Phone, MapPin, MessageSquare, Globe } from 'lucide-react'
import Reveal from '../ui/Reveal'
import { SectionEyebrow, SectionTitle, GoldDivider } from '../ui/Typography'
import { BRAND, buildWhatsAppUrl } from '../../config/brand'
import InquiryForm from '../forms/InquiryForm'

const CONTACT_INFO = [
  { Icon: Phone,  label: 'Phone / WhatsApp', value: BRAND.phoneDisplay, href: BRAND.phoneHref },
  { Icon: Globe,  label: 'Website',          value: BRAND.websiteDisplay, href: null },
  { Icon: MapPin, label: 'Region',           value: `Serving Customers Across the ${BRAND.country}`, href: null },
]

export default function Contact() {
  const waHref = buildWhatsAppUrl(
    `Hello ${BRAND.name}!\n\nI would like to discuss my upcoming travel plans.\n\nPlease share details, pricing and availability.\n\nThank you!`
  )

  return (
    <section className="py-24 bg-bg-light" id="contact">
      <div className="max-width-container mx-auto px-6">
        <div className="text-center mb-16">
          <Reveal><SectionEyebrow>Get in Touch</SectionEyebrow></Reveal>
          <Reveal delay={0.1}><SectionTitle>Begin Your Journey</SectionTitle></Reveal>
          <Reveal delay={0.2}><GoldDivider center /></Reveal>
          <Reveal delay={0.3}>
            <p className="text-text-sec max-w-lg mx-auto leading-relaxed text-base">
              Connect with {BRAND.name}. Share your visa, flight, hotel, or holiday requirements and our UAE travel team will assist you promptly.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
          {/* Contact Details */}
          <Reveal direction="left">
            <div>
              <SectionEyebrow>{BRAND.tagline}</SectionEyebrow>
              <h3 className="font-playfair text-3xl font-bold text-navy mt-1 mb-3">
                Let Us Help Plan Your Next Journey
              </h3>
              <GoldDivider />
              <p className="text-text-sec text-sm leading-relaxed mb-8">
                Serving customers across the UAE — whether you need visa assistance for Oman, Qatar, Saudi Arabia, or the UAE, flight reservations, hotel arrangements, or custom tour packages, our team is ready to assist.
              </p>

              <div className="flex flex-col gap-4">
                {CONTACT_INFO.map(({ Icon, label, value, href }) => (
                  <div key={label} className="flex gap-4 items-start p-4 rounded-xl bg-white border border-gray-100 shadow-sm">
                    <div className="w-11 h-11 rounded-full bg-gold/15 flex items-center justify-center flex-shrink-0 text-gold-accessible">
                      <Icon size={19} />
                    </div>
                    <div>
                      <div className="font-inter text-[10px] font-bold uppercase tracking-wider text-text-sec mb-0.5">{label}</div>
                      {href ? (
                        <a href={href} className="text-navy font-semibold text-sm hover:text-gold-accessible transition-colors">{value}</a>
                      ) : (
                        <span className="text-navy font-medium text-sm">{value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-6 rounded-xl bg-navy text-white border border-gold/30 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <div className="font-playfair text-lg font-bold text-white">Direct WhatsApp Support</div>
                  <div className="text-xs text-white/75">Chat directly with {BRAND.shortName} on {BRAND.phoneDisplay}.</div>
                </div>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-lg bg-[#25D366] hover:bg-[#1ebe59] text-navy font-inter font-bold text-xs uppercase tracking-wider transition-colors flex items-center gap-2 flex-shrink-0"
                >
                  <MessageSquare size={16} />
                  WhatsApp Now
                </a>
              </div>
            </div>
          </Reveal>

          {/* Inquiry Form */}
          <Reveal direction="right">
            <div className="bg-white rounded-2xl p-6 sm:p-8 md:p-10 shadow-lg border border-gold/30">
              <span className="font-inter text-[11px] font-bold uppercase tracking-widest text-gold-accessible block mb-1">
                Travel Inquiry Form
              </span>
              <h3 className="font-playfair text-2xl font-bold text-navy mb-2">
                Send Your Travel Request
              </h3>
              <p className="text-text-sec text-xs mb-7">
                Complete the form below or send your inquiry directly to our WhatsApp travel desk.
              </p>

              <InquiryForm contextTitle="Contact Page Enquiry" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
