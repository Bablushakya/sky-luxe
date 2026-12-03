import { Plane, CreditCard, Hotel, Package, Star } from 'lucide-react'

export const SERVICES = [
  {
    icon:  Plane,
    name:  'Flight Booking',
    desc:  'International and domestic flights with flexible itineraries tailored to your schedule and preferences.',
    href:  '/services?category=flight-booking-services',
  },
  {
    icon:  CreditCard,
    name:  'Visa Services',
    desc:  'Complete visa assistance and documentation support for Saudi Arabia, UAE, and global destinations.',
    href:  '/services?category=visa-services',
  },
  {
    icon:  Hotel,
    name:  'Hotel Booking',
    desc:  'Curated luxury and boutique hotel selections worldwide, from city suites to private island retreats.',
    href:  '/services?category=hotel-reservation-services',
  },
  {
    icon:  Package,
    name:  'Holiday Packages',
    desc:  'All-inclusive and tailor-made holiday packages crafted to deliver memorable travel experiences.',
    href:  '/services?category=holiday-tour-packages',
  },
  {
    icon:  Star,
    name:  'Umrah Services',
    desc:  'Faith-centered travel planning for Umrah pilgrims, including flights, accommodation, and guided support.',
    href:  '/umrah',
  },
]

export const SERVICE_CATEGORIES = [
  {
    id: 'visa-services',
    number: '01',
    title: 'Visa Services',
    shortTitle: 'Visa Services',
    subtitle: 'Saudi, UAE & Global Entry Concierge',
    desc: 'Hassle-free visa application processing, multiple-entry permits, and end-to-end documentation guidance.',
    icon: CreditCard,
    href: '/services?category=visa-services',
    items: [
      'Saudi Arabia Tourist Visa',
      'Saudi Arabia 1-Year Multiple Entry Visa',
      'Saudi Arabia Umrah Visa',
      'UAE Tourist Visa Assistance',
      'Visa Application Assistance',
      'Visa Documentation Guidance',
    ],
  },
  {
    id: 'flight-booking-services',
    number: '02',
    title: 'Flight Booking Services',
    shortTitle: 'Flight Booking',
    subtitle: 'International, Domestic & VIP Routes',
    desc: 'Seamless flight reservations, competitive fares, flexible itineraries, and 24/7 ticketing support.',
    icon: Plane,
    href: '/services?category=flight-booking-services',
    items: [
      'International Flight Booking',
      'Domestic Flight Booking',
      'Flight Reservations',
      'Flight Ticket Assistance',
    ],
  },
  {
    id: 'hotel-reservation-services',
    number: '03',
    title: 'Hotel Reservation Services',
    shortTitle: 'Hotel Reservations',
    subtitle: 'Handpicked Stays & Luxury Resorts',
    desc: 'Preferred rates and tailored accommodation arrangements across 5-star hotels, resorts, and boutique stays.',
    icon: Hotel,
    href: '/services?category=hotel-reservation-services',
    items: [
      'Hotel Reservations',
      'Hotel Booking Assistance',
      'Accommodation Arrangements',
    ],
  },
  {
    id: 'holiday-tour-packages',
    number: '04',
    title: 'Holiday & Tour Packages',
    shortTitle: 'Holiday & Tours',
    subtitle: 'Bespoke, Family & Destination Escapes',
    desc: 'Curated international holiday packages, family getaways, and custom destination-based travel planning.',
    icon: Package,
    href: '/services?category=holiday-tour-packages',
    items: [
      'International Holiday Packages',
      'Custom Tour Packages',
      'Family Holiday Packages',
      'International Travel Planning',
      'Destination-based Travel Packages',
    ],
  },
]
