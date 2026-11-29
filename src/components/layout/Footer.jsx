import { Link } from 'react-router-dom'
import { Phone, Mail, Globe, MapPin } from 'lucide-react'
import { NAV_LINKS } from '../../constants/navLinks'

const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    icon: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
      </svg>
    ),
  },
  {
    name: 'Facebook',
    icon: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
        <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    icon: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
        <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z"/>
      </svg>
    ),
  },
  {
    name: 'Twitter / X',
    icon: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
]

const SERVICES_LINKS = [
  { label: 'Flight Booking',   href: '/services' },
  { label: 'Visa Services',    href: '/services' },
  { label: 'Hotel Booking',    href: '/services' },
  { label: 'Holiday Packages', href: '/packages' },
  { label: 'Umrah Services',   href: '/umrah' },
  { label: 'Custom Itineraries', href: '/contact' },
]

export default function Footer() {
  return (
    <footer className="bg-navy border-t border-white/5 pt-20 pb-8">
      <div className="max-width-container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <svg width="32" height="32" viewBox="0 0 36 36" fill="none">
                <circle cx="18" cy="18" r="17" stroke="#C9A45C" strokeWidth="1.2"/>
                <path d="M9 23L18 10L27 23" stroke="#C9A45C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M12 23L18 14L24 23" stroke="white" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" opacity="0.6"/>
                <path d="M9 23H27" stroke="#C9A45C" strokeWidth="1.2" strokeLinecap="round"/>
              </svg>
              <div className="flex flex-col leading-none">
                <span className="font-playfair text-xl font-bold text-white">Sky Luxe</span>
                <span className="font-inter text-[10px] font-medium tracking-[0.2em] uppercase text-gold">Travel &amp; Tourism</span>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-[260px] mb-6">
              A Dubai-based premium travel agency dedicated to crafting exceptional journeys for discerning travellers. This is a demo website.
            </p>
            <div className="flex gap-3">
              {SOCIAL_LINKS.map((item, i) => (
                <a key={i} href="#" aria-label={item.name} className="w-9 h-9 border border-white/15 rounded-full flex items-center justify-center transition-all duration-300 hover:border-gold hover:bg-gold/10 text-white/50 hover:text-gold">
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <div className="font-inter text-[11px] font-bold tracking-[0.15em] uppercase text-white/40 mb-5">Quick Links</div>
            <ul className="flex flex-col gap-2.5">
              {NAV_LINKS.map(link => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm text-white/60 hover:text-gold transition-colors duration-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <div className="font-inter text-[11px] font-bold tracking-[0.15em] uppercase text-white/40 mb-5">Services</div>
            <ul className="flex flex-col gap-2.5">
              {SERVICES_LINKS.map(link => (
                <li key={link.label}>
                  <Link to={link.href} className="text-sm text-white/60 hover:text-gold transition-colors duration-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div className="font-inter text-[11px] font-bold tracking-[0.15em] uppercase text-white/40 mb-5">Contact</div>
            <div className="flex flex-col gap-4">
              {[
                { Icon: Phone, text: '+971 56 781 0135', href: 'tel:+971567810135' },
                { Icon: Mail,  text: 'info@skyluxetravel.ae', href: 'mailto:info@skyluxetravel.ae' },
                { Icon: Globe, text: 'www.skyluxetravel.ae', href: 'https://www.skyluxetravel.ae' },
                { Icon: MapPin,text: 'Office 1205, B2B Tower, Business Bay, Dubai, UAE', href: null },
              ].map(({ Icon, text, href }, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <Icon size={15} className="text-gold mt-0.5 flex-shrink-0" />
                  {href
                    ? <a href={href} className="text-sm text-white/60 hover:text-gold transition-colors leading-snug">{text}</a>
                    : <span className="text-sm text-white/60 leading-snug">{text}</span>
                  }
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/6 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/35">
            &copy; 2026 Sky Luxe Travel &amp; Tourism. All rights reserved. | Demo Website — Sample Content Only
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(item => (
              <a key={item} href="#" className="text-xs text-white/35 hover:text-gold transition-colors">{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
