import { useState } from 'react'
import { Phone, Mail, MapPin, Send, CheckCircle2, MessageSquare, Clock } from 'lucide-react'
import { useForm } from 'react-hook-form'
import Reveal from '../ui/Reveal'
import { SectionEyebrow, SectionTitle, GoldDivider } from '../ui/Typography'

const CONTACT_INFO = [
  { Icon: Phone,  label: 'Direct Phone / WhatsApp', value: '+971 56 781 0135', href: 'tel:+971567810135' },
  { Icon: Mail,   label: 'Private Email Desk',       value: 'info@skyluxetravel.ae', href: 'mailto:info@skyluxetravel.ae' },
  { Icon: Clock,  label: 'Concierge Desk Hours',     value: '24 Hours / 7 Days a Week', href: null },
  { Icon: MapPin, label: 'Dubai Headquarters',       value: 'Office 1205, B2B Tower, Business Bay, Dubai, UAE', href: null },
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const { register, handleSubmit, formState: { errors } } = useForm()

  const onSubmit = () => {
    setSubmitted(true)
  }

  return (
    <section className="py-24 bg-bg-light" id="contact">
      <div className="max-width-container mx-auto px-6">
        <div className="text-center mb-16">
          <Reveal><SectionEyebrow>Personal Concierge</SectionEyebrow></Reveal>
          <Reveal delay={0.1}><SectionTitle>Begin Your Journey</SectionTitle></Reveal>
          <Reveal delay={0.2}><GoldDivider center /></Reveal>
          <Reveal delay={0.3}>
            <p className="text-text-sec max-w-lg mx-auto leading-relaxed text-base">
              Connect directly with our Dubai travel curators. We will design an extraordinary vacation tailored precisely to your timeline and desires.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Contact Details & Dubai Office Card */}
          <Reveal direction="left">
            <div>
              <SectionEyebrow>Dubai Headquarters</SectionEyebrow>
              <h3 className="font-playfair text-3xl font-bold text-navy mt-1 mb-3">
                Let Us Plan Your Next Extraordinary Journey
              </h3>
              <GoldDivider />
              <p className="text-text-sec text-sm leading-relaxed mb-8">
                Whether arranging a private island getaway, first-class flights, or sacred Umrah accommodations, our dedicated team in Business Bay is at your service.
              </p>

              <div className="flex flex-col gap-5">
                {CONTACT_INFO.map(({ Icon, label, value, href }) => (
                  <div key={label} className="flex gap-4 items-start p-4 rounded-xl bg-white border border-gray-100 shadow-sm">
                    <div className="w-12 h-12 rounded-full bg-gold/15 flex items-center justify-center flex-shrink-0 text-gold">
                      <Icon size={20} />
                    </div>
                    <div>
                      <div className="font-inter text-[10px] font-bold uppercase tracking-wider text-text-sec mb-0.5">{label}</div>
                      {href ? (
                        <a href={href} className="text-navy font-semibold text-sm hover:text-gold transition-colors">{value}</a>
                      ) : (
                        <span className="text-navy font-medium text-sm">{value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Direct WhatsApp Callout */}
              <div className="mt-8 p-6 rounded-xl bg-navy text-white border border-gold/30 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <div className="font-playfair text-lg font-bold text-white">Need an Instant Response?</div>
                  <div className="text-xs text-white/70">Connect with our senior concierge on WhatsApp.</div>
                </div>
                <a
                  href="https://wa.me/971567810135"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-lg bg-[#25D366] hover:bg-[#1ebe59] text-white font-inter font-bold text-xs uppercase tracking-wider transition-colors flex items-center gap-2 flex-shrink-0"
                >
                  <MessageSquare size={16} />
                  WhatsApp Now
                </a>
              </div>
            </div>
          </Reveal>

          {/* Inquiry Form */}
          <Reveal direction="right">
            <div className="bg-white rounded-2xl p-8 md:p-10 shadow-lg border border-gold/30">
              <span className="font-inter text-[11px] font-bold uppercase tracking-widest text-gold block mb-1">
                Trip Inquiry
              </span>
              <h3 className="font-playfair text-2xl font-bold text-navy mb-2">
                Send a Bespoke Request
              </h3>
              <p className="text-text-sec text-xs mb-8">
                Fill in the details below and a senior travel specialist will contact you within 2–4 hours.
              </p>

              {submitted ? (
                <div className="text-center py-10">
                  <div className="w-16 h-16 rounded-full bg-green-500/15 text-green-600 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 size={36} />
                  </div>
                  <h4 className="font-playfair text-2xl font-bold text-navy mb-2">Thank You for Your Inquiry</h4>
                  <p className="text-text-sec text-sm max-w-sm mx-auto mb-6 leading-relaxed">
                    Your luxury travel request has been received. Our team will review your preferences and get in touch with a customized quote shortly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 bg-navy text-white rounded text-xs font-inter font-semibold hover:bg-gold hover:text-navy transition-colors"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-inter text-[11px] font-semibold uppercase tracking-wider text-text-sec mb-1">
                        Full Name *
                      </label>
                      <input
                        {...register('name', { required: true })}
                        placeholder="Your full name"
                        className={`w-full px-3.5 py-2.5 rounded-lg bg-bg-light border text-sm text-navy outline-none transition-all ${
                          errors.name ? 'border-red-400' : 'border-gray-200 focus:border-gold'
                        }`}
                      />
                    </div>
                    <div>
                      <label className="block font-inter text-[11px] font-semibold uppercase tracking-wider text-text-sec mb-1">
                        Phone / WhatsApp *
                      </label>
                      <input
                        {...register('phone', { required: true })}
                        placeholder="+971 XX XXX XXXX"
                        className={`w-full px-3.5 py-2.5 rounded-lg bg-bg-light border text-sm text-navy outline-none transition-all ${
                          errors.phone ? 'border-red-400' : 'border-gray-200 focus:border-gold'
                        }`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-inter text-[11px] font-semibold uppercase tracking-wider text-text-sec mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        {...register('email', { required: true })}
                        placeholder="your@email.com"
                        className={`w-full px-3.5 py-2.5 rounded-lg bg-bg-light border text-sm text-navy outline-none transition-all ${
                          errors.email ? 'border-red-400' : 'border-gray-200 focus:border-gold'
                        }`}
                      />
                    </div>
                    <div>
                      <label className="block font-inter text-[11px] font-semibold uppercase tracking-wider text-text-sec mb-1">
                        Service of Interest
                      </label>
                      <select
                        {...register('service')}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-bg-light border border-gray-200 text-sm text-navy focus:border-gold outline-none"
                      >
                        <option>Holiday Package</option>
                        <option>Umrah Pilgrimage</option>
                        <option>First / Business Class Flights</option>
                        <option>5-Star Hotel Reservation</option>
                        <option>Visa Assistance</option>
                        <option>Private Chauffeur / Transfer</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-inter text-[11px] font-semibold uppercase tracking-wider text-text-sec mb-1">
                        Desired Destination
                      </label>
                      <input
                        {...register('destination')}
                        placeholder="e.g. Maldives, Switzerland, Makkah..."
                        className="w-full px-3.5 py-2.5 rounded-lg bg-bg-light border border-gray-200 text-sm text-navy focus:border-gold outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-inter text-[11px] font-semibold uppercase tracking-wider text-text-sec mb-1">
                        Estimated Budget
                      </label>
                      <select
                        {...register('budget')}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-bg-light border border-gray-200 text-sm text-navy focus:border-gold outline-none"
                      >
                        <option>AED 5,000 – AED 10,000</option>
                        <option>AED 10,000 – AED 25,000</option>
                        <option>AED 25,000 – AED 50,000</option>
                        <option>AED 50,000+ (Ultra VIP)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-inter text-[11px] font-semibold uppercase tracking-wider text-text-sec mb-1">
                      Travel Details &amp; Special Requests
                    </label>
                    <textarea
                      rows={3}
                      {...register('message')}
                      placeholder="Share your travel dates, number of guests, specific hotel preferences, or any custom wishes..."
                      className="w-full px-3.5 py-2.5 rounded-lg bg-bg-light border border-gray-200 text-sm text-navy focus:border-gold outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-lg bg-gold hover:bg-gold-dark text-navy font-inter font-bold text-xs uppercase tracking-widest transition-all shadow-md flex items-center justify-center gap-2 mt-2"
                  >
                    <Send size={15} />
                    Submit Private Inquiry
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
