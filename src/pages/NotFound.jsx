import { Link } from 'react-router-dom'
import { Home, MessageCircle } from 'lucide-react'
import Seo from '../components/seo/Seo'
import { BRAND, buildWhatsAppUrl } from '../config/brand'

const waHref = buildWhatsAppUrl(
  `Hello ${BRAND.name}!\n\nI was looking for a page on your website and could not find it.\n\nPlease help me find the right information.\n\nThank you!`
)

export default function NotFound() {
  return (
    <>
      <Seo
        title="Page Not Found"
        path="/404"
        noIndex
        description={`The page you are looking for could not be found. Return to ${BRAND.name} and explore our travel services.`}
      />

      {/* Full-height centred layout matching the existing design system */}
      <div className="min-h-screen bg-navy flex flex-col items-center justify-center px-6 pt-28 pb-16 text-center relative overflow-hidden">
        {/* Ambient glow blobs matching CtaBand / Hero patterns */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/8 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold/8 rounded-full blur-[120px] pointer-events-none" />

        {/* 404 numeral */}
        <p className="font-playfair text-[120px] sm:text-[160px] font-bold leading-none text-gold/20 select-none mb-2">
          404
        </p>

        {/* Eyebrow */}
        <span className="font-inter text-xs font-semibold tracking-[0.2em] uppercase text-gold mb-4 inline-block">
          Page Not Found
        </span>

        {/* Headline */}
        <h1 className="font-playfair text-3xl sm:text-4xl font-bold text-white mb-4 max-w-lg">
          We couldn't find that page
        </h1>

        {/* Body copy */}
        <p className="text-white/65 text-sm sm:text-base leading-relaxed max-w-md mb-10">
          The page you're looking for may have moved, been renamed, or no longer exists.
          Use the links below to get back on track, or contact our travel desk directly.
        </p>

        {/* Gold divider */}
        <div className="w-14 h-0.5 bg-gradient-to-r from-gold via-gold-light to-transparent mb-10 mx-auto" />

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold text-navy font-inter font-bold text-sm uppercase tracking-wider hover:bg-gold-light transition-all shadow-gold hover:-translate-y-0.5"
          >
            <Home size={16} />
            Back to Home
          </Link>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 border border-white/20 text-white font-inter font-semibold text-sm hover:bg-white/15 hover:border-gold/50 transition-all"
          >
            <MessageCircle size={16} className="text-gold" />
            Chat on WhatsApp
          </a>
        </div>

        {/* Quick links */}
        <div className="mt-12 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-white/50 font-inter">
          {[
            { label: 'Services',     href: '/services' },
            { label: 'Packages',     href: '/packages' },
            { label: 'Destinations', href: '/destinations' },
            { label: 'Umrah',        href: '/umrah' },
            { label: 'Contact',      href: '/contact' },
          ].map(link => (
            <Link
              key={link.href}
              to={link.href}
              className="hover:text-gold transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </>
  )
}
