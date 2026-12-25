import { Plane, CreditCard, Hotel, Package, Moon } from 'lucide-react'

/**
 * 5 Homepage Service Cards requested for Zahara Way Travel and Tourism
 */
export const SIGNATURE_SERVICES = [
  {
    id: 'visa-assistance',
    icon: CreditCard,
    name: 'Visa Assistance',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&q=80&auto=format&fit=crop',
    desc: 'Serving customers across the UAE with visa assistance for Oman, Qatar, Saudi Arabia, and the United Arab Emirates, including documentation guidance.',
    href: '/services?category=visa-services',
    inquiryService: 'Visa Services',
    ctaLabel: 'Inquire for Visa',
  },
  {
    id: 'flight-bookings',
    icon: Plane,
    name: 'Flight Bookings',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80&auto=format&fit=crop',
    desc: 'International and domestic flight reservations, routing options, and attentive ticket assistance tailored around your preferred schedule.',
    href: '/services?category=flight-booking-services',
    inquiryService: 'Flight Booking Services',
    ctaLabel: 'Inquire for Flights',
  },
  {
    id: 'hotel-reservations',
    icon: Hotel,
    name: 'Hotel Reservations',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80&auto=format&fit=crop',
    desc: 'Carefully arranged hotel reservations and accommodation options across the UAE and leading international destinations.',
    href: '/services?category=hotel-reservation-services',
    inquiryService: 'Hotel Reservation Services',
    ctaLabel: 'Inquire for Hotels',
  },
  {
    id: 'holiday-packages',
    icon: Package,
    name: 'Holiday Packages',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80&auto=format&fit=crop',
    desc: 'Custom tour packages, family holiday packages, and end-to-end international travel planning designed around your preferences.',
    href: '/packages',
    inquiryService: 'Holiday & Tour Packages',
    ctaLabel: 'Plan a Holiday',
  },
  {
    id: 'umrah-saudi-visa',
    icon: Moon,
    name: 'Umrah & Saudi Arabia Visa Assistance',
    image: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?w=800&q=80&auto=format&fit=crop',
    desc: 'Thoughtful Saudi Arabia Umrah Visa assistance, accommodation arrangements in Makkah and Madinah, and supportive pilgrimage coordination.',
    href: '/umrah',
    inquiryService: 'Umrah & Saudi Arabia Visa Assistance',
    ctaLabel: 'Inquire for Umrah',
  },
]

/**
 * 4 Core Business Service Divisions (Phase 3)
 */
export const SERVICE_CATEGORIES = [
  {
    id: 'visa-services',
    number: '01',
    title: 'Visa Services',
    shortTitle: 'Visa Services',
    subtitle: 'Oman, Qatar, Saudi Arabia & UAE Support',
    desc: 'Structured visa application assistance and clear documentation guidance for customers across the UAE travelling to Oman, Qatar, Saudi Arabia, or the United Arab Emirates. Eligibility and final visa decisions remain subject to the relevant authorities.',
    icon: CreditCard,
    href: '/services?category=visa-services',
    items: [
      'Oman Visa Assistance',
      'Qatar Visa Assistance',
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
    shortTitle: 'Flight Bookings',
    subtitle: 'International & Domestic Air Travel',
    desc: 'Reliable flight reservations and responsive ticket assistance for individual travellers, families, and group itineraries departing from or arriving in the UAE.',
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
    subtitle: 'Carefully Selected Accommodation',
    desc: 'Tailored hotel reservations, booking assistance, and accommodation arrangements matched to your location preferences, travel dates, and comfort level.',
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
    shortTitle: 'Holiday Packages',
    subtitle: 'Custom, Family & International Planning',
    desc: 'Destination-based travel packages, family getaways, and custom international tour planning crafted around your schedule and interests.',
    icon: Package,
    href: '/services?category=holiday-tour-packages',
    items: [
      'International Holiday Packages',
      'Custom Tour Packages',
      'Family Holiday Packages',
      'International Travel Planning',
      'Destination-Based Travel Packages',
    ],
  },
]

export const INQUIRY_SERVICE_OPTIONS = [
  'Oman Visa Assistance',
  'Qatar Visa Assistance',
  'Saudi Arabia Tourist Visa',
  'Saudi Arabia 1-Year Multiple Entry Visa',
  'Saudi Arabia Umrah Visa',
  'UAE Tourist Visa Assistance',
  'Visa Application & Documentation Guidance',
  'International & Domestic Flight Booking',
  'Hotel Reservation Services',
  'International Holiday Packages',
  'Custom / Family Tour Packages',
  'Umrah Travel & Visa Assistance',
]
