import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, Pen, ChevronDown, Globe } from 'lucide-react'
import { useScrollHeader } from '../../hooks/useScrollHeader'
import { useMobileNav } from '../../hooks/useMobileNav'
import { NAV_LINKS } from '../../constants/navLinks'
import { useCurrency } from '../../context/CurrencyContext'
import { useInquiryModal } from '../../context/ModalContext'
import Button from '../ui/Button'

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-3 flex-shrink-0 group" aria-label="Sky Luxe Travel Home">
      <div className="relative w-10 h-10 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
        <svg width="40" height="40" viewBox="0 0 36 36" fill="none">
          <circle cx="18" cy="18" r="17" stroke="#C9A45C" strokeWidth="1.2"/>
          <path d="M9 23L18 10L27 23" stroke="#C9A45C" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 23L18 14L24 23" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.8"/>
          <path d="M9 23H27" stroke="#C9A45C" strokeWidth="1.2" strokeLinecap="round"/>
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-playfair text-xl font-bold text-white tracking-wider group-hover:text-gold transition-colors">Sky Luxe</span>
        <span className="font-inter text-[9px] font-semibold tracking-[0.25em] uppercase text-gold">Travel &amp; Tourism</span>
      </div>
    </Link>
  )
}

function CurrencyPicker() {
  const { currency, setCurrency, currencies } = useCurrency()
  const [open, setOpen] = useState(false)

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-white/20 hover:border-gold text-white font-inter text-xs tracking-wider transition-all bg-white/5 hover:bg-white/10"
      >
        <Globe size={13} className="text-gold" />
        <span className="font-semibold">{currency}</span>
        <ChevronDown size={12} className={`transition-transform duration-200 text-white/60 ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 mt-2 w-44 bg-navy/95 backdrop-blur-md rounded-lg shadow-xl border border-gold/30 py-2 z-50">
            <div className="px-3 py-1 font-inter text-[10px] uppercase tracking-widest text-gold/80 border-b border-white/10 mb-1">
              Select Currency
            </div>
            {Object.values(currencies).map((curr) => (
              <button
                key={curr.code}
                onClick={() => {
                  setCurrency(curr.code)
                  setOpen(false)
                }}
                className={`w-full flex items-center justify-between px-3 py-1.5 text-xs text-left transition-colors font-inter ${
                  currency === curr.code
                    ? 'bg-gold/20 text-gold font-semibold'
                    : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span>{curr.name}</span>
                <span className="font-mono text-gold text-[11px]">{curr.code}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default function Header() {
  const scrolled = useScrollHeader()
  const { open, toggle, close } = useMobileNav()
  const { openModal } = useInquiryModal()

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-navy/95 backdrop-blur-md shadow-lg-custom py-3.5 border-b border-white/10' : 'bg-gradient-to-b from-navy/90 via-navy/50 to-transparent py-5'
      }`}>
        <div className="max-width-container mx-auto px-6 flex items-center justify-between gap-6">
          <Logo />

          {/* Desktop nav */}
          <nav className="hidden xl:flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map(link => (
              <NavLink
                key={link.href}
                to={link.href}
                className={({ isActive }) =>
                  `font-inter text-xs tracking-wider uppercase font-medium px-3 py-2 rounded transition-colors duration-200 relative group ${
                    isActive ? 'text-gold font-semibold' : 'text-white/85 hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-gold transition-all duration-300 ${
                      isActive ? 'w-5' : 'w-0 group-hover:w-5'
                    }`} />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right Action Bar */}
          <div className="hidden md:flex items-center gap-3">
            <CurrencyPicker />

            <button
              onClick={() => openModal({ title: 'Plan Your Bespoke Journey' })}
              className="inline-flex items-center gap-2 px-4 py-2 rounded bg-gold text-navy font-inter font-semibold text-xs tracking-wider uppercase hover:bg-gold-dark hover:text-white transition-all shadow-sm"
            >
              <Pen size={13} />
              Plan Your Trip
            </button>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex md:hidden items-center gap-2">
            <CurrencyPicker />
            <button
              className="text-white p-2 rounded hover:bg-white/10"
              onClick={toggle}
              aria-label="Toggle navigation"
              aria-expanded={open}
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile nav overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-navy/98 backdrop-blur-xl flex flex-col pt-24 px-6 pb-8 gap-2 overflow-y-auto"
          role="dialog"
          aria-modal="true"
        >
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map(link => (
              <NavLink
                key={link.href}
                to={link.href}
                onClick={close}
                className={({ isActive }) =>
                  `font-playfair text-xl font-medium py-3 border-b border-white/10 transition-colors ${
                    isActive ? 'text-gold font-bold' : 'text-white/80'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="pt-6 mt-4 flex flex-col gap-3">
            <Button
              onClick={() => {
                close()
                openModal({ title: 'Plan Your Bespoke Journey' })
              }}
              className="w-full justify-center"
              size="lg"
            >
              <Pen size={16} />
              Plan Your Trip
            </Button>
            <a
              href="https://wa.me/971567810135"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-3.5 px-4 rounded bg-[#25D366] text-white font-inter font-semibold text-sm"
            >
              Chat on WhatsApp (+971 56 781 0135)
            </a>
          </div>
        </div>
      )}
    </>
  )
}
