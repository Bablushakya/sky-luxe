import { Link } from 'react-router-dom'
import { ArrowRight, Compass, CreditCard, Moon, Plane } from 'lucide-react'

const QUICK_SERVICE_CARDS = [
  {
    id: 'visa-assistance',
    icon: CreditCard,
    title: 'Visa Assistance',
    desc: 'Oman, Qatar, Saudi Arabia & UAE',
    to: '/services?category=visa-services',
  },
  {
    id: 'umrah-saudi-visa',
    icon: Moon,
    title: 'Umrah & Saudi Visa',
    desc: 'Pilgrimage & Saudi visa guidance',
    to: '/umrah',
  },
  {
    id: 'flights-hotels',
    icon: Plane,
    title: 'Flights & Hotels',
    desc: 'Reservations tailored to your dates',
    to: '/services?category=flight-booking-services',
  },
  {
    id: 'holiday-package',
    icon: Compass,
    title: 'Holiday Package',
    desc: 'Dubai City & Desert Experience',
    to: '/packages/dubai-city-escape',
  },
]

export default function QuickServiceCards() {
  return (
    <section
      aria-label="Quick service shortcuts"
      className="relative z-20 mt-6 md:mt-8 mb-6 px-4 sm:px-6"
    >
      <div className="max-width-container mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {QUICK_SERVICE_CARDS.map(({ id, icon: Icon, title, desc, to }) => (
            <Link
              key={id}
              to={to}
              className="group flex items-center gap-4 p-4 sm:p-5 rounded-xl bg-navy border border-gold/25 hover:border-gold/60 shadow-md-custom hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 h-full min-h-[76px] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
            >
              <div className="w-11 h-11 rounded-lg bg-gold/15 border border-gold/30 text-gold group-hover:bg-gold group-hover:text-navy flex items-center justify-center flex-shrink-0 transition-colors">
                <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
              </div>

              <div className="min-w-0 flex-1">
                <span className="block font-playfair text-base font-bold text-white group-hover:text-gold transition-colors leading-snug">
                  {title}
                </span>
                <span className="block font-inter text-xs text-white/75 mt-0.5 leading-snug">
                  {desc}
                </span>
              </div>

              <ArrowRight
                size={16}
                className="text-gold opacity-75 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all flex-shrink-0"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
