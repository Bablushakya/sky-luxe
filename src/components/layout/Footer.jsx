import { Link } from 'react-router-dom'
import { Phone, Globe, MapPin, MessageCircle } from 'lucide-react'
import { NAV_LINKS } from '../../constants/navLinks'
import { BRAND, buildWhatsAppUrl } from '../../config/brand'
import BrandLogo from '../ui/BrandLogo'

const CURRENT_YEAR = new Date().getFullYear()

const SERVICES_LINKS = [
  { label: 'Visa Services',               href: '/services?category=visa-services' },
  { label: 'Flight Booking Services',     href: '/services?category=flight-booking-services' },
  { label: 'Hotel Reservation Services',  href: '/services?category=hotel-reservation-services' },
  { label: 'Holiday & Tour Packages',     href: '/services?category=holiday-tour-packages' },
  { label: 'Umrah & Saudi Visa Support',  href: '/umrah' },
  { label: 'Custom Travel Inquiry',       href: '/contact' },
]

export default function Footer() {
  return (
    <footer className="bg-navy border-t border-white/5 pt-20 pb-8">
      <div className="max-width-container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-block mb-5" aria-label={`${BRAND.name} Home`}>
              <BrandLogo size={34} />
            </Link>
            <p className="text-gold font-inter text-xs font-semibold tracking-wider uppercase mb-2">
              {BRAND.tagline}
            </p>
            <p className="text-white/60 text-sm leading-relaxed max-w-[280px] mb-6">
              {BRAND.name} — A trusted UAE travel agency providing visa assistance, flight bookings, hotel reservations, and custom holiday packages.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <div className="font-inter text-[11px] font-bold tracking-[0.15em] uppercase text-white/60 mb-5">
              Quick Links
            </div>
            <ul className="flex flex-col gap-2.5">
              {NAV_LINKS.map(link => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm text-white/65 hover:text-gold transition-colors duration-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <div className="font-inter text-[11px] font-bold tracking-[0.15em] uppercase text-white/60 mb-5">
              Our Services
            </div>
            <ul className="flex flex-col gap-2.5">
              {SERVICES_LINKS.map(link => (
                <li key={link.label}>
                  <Link to={link.href} className="text-sm text-white/65 hover:text-gold transition-colors duration-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div className="font-inter text-[11px] font-bold tracking-[0.15em] uppercase text-white/60 mb-5">
              Contact Us
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex gap-3 items-start">
                <Phone size={15} className="text-gold mt-0.5 flex-shrink-0" />
                <a href={BRAND.phoneHref} className="text-sm text-white/70 hover:text-gold transition-colors leading-snug">
                  {BRAND.phoneDisplay}
                </a>
              </div>
              <div className="flex gap-3 items-start">
                <MessageCircle size={15} className="text-gold mt-0.5 flex-shrink-0" />
                <a
                  href={buildWhatsAppUrl(`Hello ${BRAND.name}!\n\nI would like to make a travel enquiry.\n\nPlease share details and availability.\n\nThank you!`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/70 hover:text-gold transition-colors leading-snug"
                >
                  WhatsApp Travel Desk
                </a>
              </div>
              <div className="flex gap-3 items-start">
                <Globe size={15} className="text-gold mt-0.5 flex-shrink-0" />
                <span className="text-sm text-white/70 leading-snug">
                  {BRAND.websiteDisplay}
                </span>
              </div>
              <div className="flex gap-3 items-start">
                <MapPin size={15} className="text-gold mt-0.5 flex-shrink-0" />
                <span className="text-sm text-white/70 leading-snug">
                  Serving Travellers Across the {BRAND.country}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <p className="text-xs text-white/60">
            &copy; {CURRENT_YEAR} {BRAND.name}. All rights reserved.
          </p>
          <p className="text-xs text-white/60">
            {BRAND.tagline} • {BRAND.country}
          </p>
        </div>
      </div>
    </footer>
  )
}
