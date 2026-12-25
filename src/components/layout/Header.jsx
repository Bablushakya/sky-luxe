import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, Pen, ChevronDown, ArrowRight, Sparkles, Phone } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollHeader } from '../../hooks/useScrollHeader'
import { useMobileNav } from '../../hooks/useMobileNav'
import { SERVICE_CATEGORIES } from '../../constants/services'
import { useInquiryModal } from '../../context/ModalContext'
import { BRAND, buildWhatsAppUrl } from '../../config/brand'
import BrandLogo from '../ui/BrandLogo'
import Button from '../ui/Button'

const CENTER_LINKS = [
  { label: 'Home',         href: '/' },
  { label: 'Destinations', href: '/destinations' },
  { label: 'Packages',     href: '/packages' },
  { label: 'Umrah',        href: '/umrah' },
  { label: 'About',        href: '/about' },
  { label: 'Contact',      href: '/contact' },
]

export default function Header({ hideLogo = false }) {
  const scrolled = useScrollHeader()
  const { open, toggle, close } = useMobileNav()
  const { openModal } = useInquiryModal()
  const { pathname, search } = useLocation()

  const [openRoute, setOpenRoute] = useState(null)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true)
  const [mobileExpandedCat, setMobileExpandedCat] = useState('visa-services')
  const closeTimeoutRef = useRef(null)
  const mobileToggleRef = useRef(null)
  const mobileNavRef = useRef(null)
  const servicesTriggerRef = useRef(null)
  const restoreMobileFocusRef = useRef(false)
  const prevMobileOpenRef = useRef(false)

  const routeKey = `${pathname}${search}`
  const servicesOpen = openRoute === routeKey
  const isServicesActive = pathname.startsWith('/services')

  const setServicesOpen = (updater) => {
    setOpenRoute(prev => {
      const currentlyOpen = prev === routeKey
      const next = typeof updater === 'function' ? updater(currentlyOpen) : updater
      return next ? routeKey : null
    })
  }

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (servicesOpen) {
          setOpenRoute(null)
          servicesTriggerRef.current?.focus?.()
        }
        if (open) {
          restoreMobileFocusRef.current = true
          close()
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [close, open, servicesOpen])

  // Manage mobile menu keyboard focus trap and focus restoration
  useEffect(() => {
    if (open) {
      restoreMobileFocusRef.current = true
      const raf = requestAnimationFrame(() => {
        const firstFocusable = mobileNavRef.current?.querySelector(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
        firstFocusable?.focus?.()
      })

      const onTabTrap = (e) => {
        if (e.key !== 'Tab' || !mobileNavRef.current) return
        const inner = Array.from(
          mobileNavRef.current.querySelectorAll(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        )
        const focusable = mobileToggleRef.current
          ? [mobileToggleRef.current, ...inner]
          : inner
        if (focusable.length === 0) return

        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        const active = document.activeElement

        if (e.shiftKey) {
          if (!focusable.includes(active) || active === first) {
            e.preventDefault()
            last.focus()
          }
        } else {
          if (!focusable.includes(active) || active === last) {
            e.preventDefault()
            first.focus()
          }
        }
      }

      document.addEventListener('keydown', onTabTrap)
      prevMobileOpenRef.current = true
      return () => {
        cancelAnimationFrame(raf)
        document.removeEventListener('keydown', onTabTrap)
      }
    }

    if (prevMobileOpenRef.current && restoreMobileFocusRef.current) {
      prevMobileOpenRef.current = false
      mobileToggleRef.current?.focus?.()
    } else {
      prevMobileOpenRef.current = false
    }
  }, [open])

  const openServicesMenu = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current)
    setServicesOpen(true)
  }

  const scheduleCloseServicesMenu = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setServicesOpen(false)
    }, 160)
  }

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
        <div className="max-width-container mx-auto pointer-events-auto relative">
          <div
            className={`rounded-2xl px-4 sm:px-5 transition-all duration-500 backdrop-blur-2xl border ${
              scrolled
                ? 'bg-[#040D1A]/90 border-gold/30 py-2.5 shadow-[0_14px_45px_rgba(2,8,18,0.65)]'
                : 'bg-[#071B36]/65 border-white/15 py-3 shadow-[0_10px_35px_rgba(4,13,26,0.4)]'
            }`}
          >
            <div className="flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center gap-4">
              {/* Brand Logo */}
              <div
                className={`justify-self-start flex items-center transition-opacity duration-200 ${
                  hideLogo ? 'opacity-0' : 'opacity-100'
                }`}
              >
                <Link to="/" aria-label={`${BRAND.name} Home`}>
                  <BrandLogo size={34} isNavbar />
                </Link>
              </div>

              {/* Navigation Pill */}
              <nav
                className="hidden lg:flex items-center gap-0.5 justify-self-center px-2 py-1 rounded-full bg-white/[0.06] border border-white/10 backdrop-blur-md shadow-inner"
                aria-label="Main navigation"
              >
                <NavLink
                  to="/"
                  end
                  className={({ isActive }) =>
                    `font-inter text-[11px] tracking-wider uppercase font-medium px-3.5 py-2 rounded-full transition-all duration-200 whitespace-nowrap ${
                      isActive
                        ? 'bg-gold/20 text-gold font-semibold shadow-sm'
                        : 'text-white/85 hover:text-white hover:bg-white/[0.08]'
                    }`
                  }
                >
                  Home
                </NavLink>

                {/* Services Mega-Dropdown Trigger */}
                <div
                  className="relative"
                  onMouseEnter={openServicesMenu}
                  onMouseLeave={scheduleCloseServicesMenu}
                >
                  <button
                    ref={servicesTriggerRef}
                    type="button"
                    onClick={() => setServicesOpen(prev => !prev)}
                    aria-expanded={servicesOpen}
                    aria-haspopup="true"
                    className={`flex items-center gap-1.5 font-inter text-[11px] tracking-wider uppercase font-medium px-3.5 py-2 rounded-full transition-all duration-200 whitespace-nowrap ${
                      isServicesActive || servicesOpen
                        ? 'bg-gold/20 text-gold font-semibold shadow-sm'
                        : 'text-white/85 hover:text-white hover:bg-white/[0.08]'
                    }`}
                  >
                    <span>Services</span>
                    <ChevronDown
                      size={13}
                      className={`transition-transform duration-300 ${servicesOpen ? 'rotate-180 text-gold' : 'text-white/60'}`}
                    />
                  </button>
                </div>

                {CENTER_LINKS.slice(1).map(link => (
                  <NavLink
                    key={link.href}
                    to={link.href}
                    className={({ isActive }) =>
                      `font-inter text-[11px] tracking-wider uppercase font-medium px-3.5 py-2 rounded-full transition-all duration-200 whitespace-nowrap ${
                        isActive
                          ? 'bg-gold/20 text-gold font-semibold shadow-sm'
                          : 'text-white/85 hover:text-white hover:bg-white/[0.08]'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </nav>

              {/* Right CTA Controls */}
              <div className="hidden lg:flex items-center gap-2.5 justify-self-end">
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-white/15 hover:border-gold/50 text-white/90 hover:text-gold font-inter text-[11px] font-medium transition-all bg-white/[0.05] whitespace-nowrap"
                  aria-label={`Call ${BRAND.phoneDisplay}`}
                >
                  <Phone size={12} className="text-gold" />
                  <span className="hidden xl:inline">{BRAND.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={() => openModal({ title: 'Plan Your Journey' })}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-gold via-gold-light to-gold text-navy font-inter font-bold text-[11px] tracking-wider uppercase hover:shadow-gold hover:scale-[1.03] transition-all duration-300 whitespace-nowrap"
                >
                  <Pen size={13} />
                  Plan Your Journey
                </button>
              </div>

              {/* Mobile / Tablet Right Controls */}
              <div className="flex lg:hidden items-center gap-2">
                <a
                  href={BRAND.phoneHref}
                  aria-label={`Call ${BRAND.phoneDisplay}`}
                  className="text-gold p-2 rounded-full bg-white/[0.06] border border-white/15 hover:border-gold/50 transition-colors"
                >
                  <Phone size={17} />
                </a>
                <button
                  ref={mobileToggleRef}
                  type="button"
                  className="text-white p-2 rounded-full bg-white/[0.06] border border-white/15 hover:border-gold/50 hover:bg-white/10 transition-colors"
                  onClick={toggle}
                  aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
                  aria-expanded={open}
                  aria-controls="mobile-nav-overlay"
                >
                  {open ? <X size={20} /> : <Menu size={20} />}
                </button>
              </div>
            </div>
          </div>

          {/* Desktop Services Mega-Dropdown */}
          <AnimatePresence>
            {servicesOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.98 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={openServicesMenu}
                onMouseLeave={scheduleCloseServicesMenu}
                className="hidden lg:block absolute left-0 right-0 mt-3 rounded-2xl bg-[#051226]/95 backdrop-blur-2xl border border-gold/30 shadow-[0_28px_70px_rgba(2,8,18,0.75)] overflow-hidden"
              >
                <div className="px-6 py-3.5 border-b border-white/10 bg-white/[0.03] flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-inter text-white/80">
                    <Sparkles size={14} className="text-gold" />
                    <span>{BRAND.name} — Four Core Travel Divisions</span>
                  </div>
                  <Link
                    to="/services"
                    onClick={() => setServicesOpen(false)}
                    className="inline-flex items-center gap-1.5 text-xs font-inter font-semibold text-gold hover:text-gold-light transition-colors"
                  >
                    View All Services
                    <ArrowRight size={13} />
                  </Link>
                </div>

                <div className="grid grid-cols-4 gap-5 p-6">
                  {SERVICE_CATEGORIES.map(category => {
                    const Icon = category.icon
                    return (
                      <div
                        key={category.id}
                        className="rounded-xl p-4 bg-white/[0.04] border border-white/10 hover:border-gold/35 hover:bg-white/[0.06] transition-all duration-300 flex flex-col"
                      >
                        <Link
                          to={category.href}
                          onClick={() => setServicesOpen(false)}
                          className="flex items-center gap-3 pb-3 mb-3 border-b border-white/10 group"
                        >
                          <div className="w-9 h-9 rounded-lg bg-gold/15 border border-gold/30 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-navy transition-colors flex-shrink-0">
                            <Icon size={17} />
                          </div>
                          <div>
                            <div className="font-playfair text-sm font-bold text-white group-hover:text-gold transition-colors leading-tight">
                              {category.title}
                            </div>
                            <div className="font-inter text-[10px] text-white/50 mt-0.5">
                              {category.items.length} Services
                            </div>
                          </div>
                        </Link>

                        <ul className="flex flex-col gap-1.5 flex-1">
                          {category.items.map(item => (
                            <li key={item}>
                              <Link
                                to={`/services?category=${category.id}&service=${encodeURIComponent(item)}`}
                                onClick={() => setServicesOpen(false)}
                                className="group/item flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-xs font-inter text-white/75 hover:text-gold hover:bg-white/[0.07] transition-all"
                              >
                                <span className="leading-snug">{item}</span>
                                <ArrowRight
                                  size={12}
                                  className="text-gold opacity-0 -translate-x-1 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all flex-shrink-0"
                                />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )
                  })}
                </div>

                <div className="px-6 py-3.5 border-t border-white/10 bg-[#040D1A]/70 flex items-center justify-between gap-4">
                  <p className="text-xs text-white/65 font-inter">
                    Based in the UAE? Request visa assistance for Oman, Qatar, Saudi Arabia, or the UAE — plus flights, hotels, and holiday packages.
                  </p>
                  <div className="flex items-center gap-3">
                    <Link
                      to="/packages"
                      onClick={() => setServicesOpen(false)}
                      className="text-xs font-inter font-medium text-white/80 hover:text-gold transition-colors"
                    >
                      Browse Packages
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setServicesOpen(false)
                        openModal({ title: 'Travel Service Inquiry' })
                      }}
                      className="px-4 py-1.5 rounded-full bg-gold text-navy font-inter font-bold text-[11px] uppercase tracking-wider hover:bg-gold-light transition-colors"
                    >
                      Request Assistance
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Mobile Glassmorphism Nav Overlay */}
      {open && (
        <div
          id="mobile-nav-overlay"
          ref={mobileNavRef}
          onClick={(e) => {
            if (e.target === e.currentTarget) close()
          }}
          className="fixed inset-0 z-40 bg-[#040D1A]/95 backdrop-blur-2xl flex flex-col pt-24 px-6 pb-8 gap-2 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <nav className="flex flex-col gap-1">
            <NavLink
              to="/"
              end
              onClick={close}
              className={({ isActive }) =>
                `font-playfair text-xl font-medium py-3 border-b border-white/10 transition-colors ${
                  isActive ? 'text-gold font-bold' : 'text-white/85'
                }`
              }
            >
              Home
            </NavLink>

            <div className="border-b border-white/10 py-3">
              <button
                type="button"
                aria-expanded={mobileServicesOpen}
                onClick={() => setMobileServicesOpen(prev => !prev)}
                className="w-full flex items-center justify-between font-playfair text-xl font-medium text-white/90"
              >
                <span className={isServicesActive ? 'text-gold font-bold' : ''}>Services</span>
                <ChevronDown
                  size={18}
                  className={`text-gold transition-transform duration-300 ${mobileServicesOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {mobileServicesOpen && (
                <div className="mt-3 flex flex-col gap-2 pl-2">
                  {SERVICE_CATEGORIES.map(cat => {
                    const isCatOpen = mobileExpandedCat === cat.id
                    const Icon = cat.icon
                    return (
                      <div key={cat.id} className="rounded-xl bg-white/[0.04] border border-white/10 overflow-hidden">
                        <button
                          type="button"
                          aria-expanded={isCatOpen}
                          onClick={() => setMobileExpandedCat(isCatOpen ? null : cat.id)}
                          className="w-full flex items-center justify-between px-3.5 py-2.5 text-left"
                        >
                          <div className="flex items-center gap-2.5">
                            <Icon size={15} className="text-gold" />
                            <span className="font-inter text-xs font-semibold text-white">{cat.title}</span>
                          </div>
                          <ChevronDown
                            size={14}
                            className={`text-white/60 transition-transform ${isCatOpen ? 'rotate-180 text-gold' : ''}`}
                          />
                        </button>
                        {isCatOpen && (
                          <div className="px-3.5 pb-3 pt-1 flex flex-col gap-1 border-t border-white/10">
                            {cat.items.map(item => (
                              <Link
                                key={item}
                                to={`/services?category=${cat.id}&service=${encodeURIComponent(item)}`}
                                onClick={close}
                                className="py-1.5 text-xs font-inter text-white/75 hover:text-gold flex items-center justify-between"
                              >
                                <span>{item}</span>
                                <ArrowRight size={12} className="text-gold/70" />
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}
            </div>

            {CENTER_LINKS.slice(1).map(link => (
              <NavLink
                key={link.href}
                to={link.href}
                onClick={close}
                className={({ isActive }) =>
                  `font-playfair text-xl font-medium py-3 border-b border-white/10 transition-colors ${
                    isActive ? 'text-gold font-bold' : 'text-white/85'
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
                restoreMobileFocusRef.current = false
                close()
                openModal({ title: 'Plan Your Journey' })
              }}
              className="w-full justify-center"
              size="lg"
            >
              <Pen size={16} />
              Plan Your Journey
            </Button>
            <a
              href={buildWhatsAppUrl(`Hello ${BRAND.name}!\n\nI would like to enquire about your travel services.\n\nPlease share details and availability.\n\nThank you!`)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-3.5 px-4 rounded bg-[#25D366] hover:bg-[#1ebe59] text-navy font-inter font-bold text-sm transition-colors"
            >
              Chat on WhatsApp ({BRAND.phoneDisplay})
            </a>
          </div>
        </div>
      )}
    </>
  )
}
