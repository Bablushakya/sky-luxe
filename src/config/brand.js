export const BRAND = {
  name: 'Zahara Way Travel and Tourism',
  shortName: 'Zahara Way',
  subName: 'Travel and Tourism',
  tagline: 'Your Journey, Our Priority!',
  country: 'United Arab Emirates',
  countryShort: 'UAE',
  website: 'https://www.zaharawaytravel.com',
  websiteDisplay: 'www.zaharawaytravel.com',
  phoneDisplay: '+971 56 913 1467',
  phoneHref: 'tel:+971569131467',
  whatsappNumber: '971569131467',
  whatsappBaseUrl: 'https://wa.me/971569131467',
  serviceHours: 'Dedicated Support Across the UAE',
  defaultKeywords: [
    'Travel Agency in UAE',
    'Travel Agency in Dubai',
    'Saudi Arabia Visa Assistance UAE',
    'Umrah Visa Assistance UAE',
    'UAE Flight Booking Services',
    'Hotel Reservations UAE',
    'Holiday Packages from UAE',
    'International Tour Packages UAE',
  ],
}

/**
 * Phone number validation regex.
 * Accepts international format with optional leading +, spaces, dashes, parentheses.
 * Minimum 7 digits, maximum 15 digits (ITU-T E.164 standard).
 * Examples accepted: +971 56 913 1467 | 00971501234567 | 0501234567 | +1-800-555-0100
 */
export const PHONE_REGEX = /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{3,4}[-\s.]?[0-9]{3,4}$/

/**
 * Builds a properly encoded WhatsApp click-to-chat URL using the configured
 * international number without spaces.
 */
export function buildWhatsAppUrl(message = '') {
  if (!message) return BRAND.whatsappBaseUrl
  return `${BRAND.whatsappBaseUrl}?text=${encodeURIComponent(message)}`
}

/**
 * Formats enquiry form fields into a clean, professional pre-filled WhatsApp message.
 *
 * Rules:
 * - Only lines with actual values are included (no empty/undefined/null labels).
 * - contextTitle sets the subject line of the enquiry.
 * - All string values are trimmed before inclusion.
 */
export function buildInquiryWhatsAppMessage({
  contextTitle = 'Travel Enquiry',
  name = '',
  phone = '',
  service = '',
  destination = '',
  travelDate = '',
  travelers = '',
  notes = '',
} = {}) {
  const trim = (v) => (typeof v === 'string' ? v.trim() : '')

  const t = {
    name: trim(name),
    phone: trim(phone),
    service: trim(service),
    destination: trim(destination),
    travelDate: trim(travelDate),
    travelers: trim(travelers),
    notes: trim(notes),
  }

  const lines = []

  lines.push(`Hello ${BRAND.name}!`)
  lines.push('')
  lines.push(`I would like to enquire about: *${trim(contextTitle) || 'Travel Services'}*`)
  lines.push('')

  // Customer details block — only shown when at least one field has a value
  const hasCustomerDetails = t.name || t.phone
  if (hasCustomerDetails) {
    lines.push('*Customer Details:*')
    if (t.name) lines.push(`Name: ${t.name}`)
    if (t.phone) lines.push(`WhatsApp / Phone: ${t.phone}`)
    lines.push('')
  }

  // Enquiry details block — only shown when at least one field has a value
  const hasEnquiryDetails = t.service || t.destination || t.travelDate || t.travelers || t.notes
  if (hasEnquiryDetails) {
    lines.push('*Enquiry Details:*')
    if (t.service) lines.push(`Service: ${t.service}`)
    if (t.destination) lines.push(`Destination: ${t.destination}`)
    if (t.travelDate) lines.push(`Travel Date: ${t.travelDate}`)
    if (t.travelers) lines.push(`Number of Travellers: ${t.travelers}`)
    if (t.notes) lines.push(`Additional Requirements: ${t.notes}`)
    lines.push('')
  }

  lines.push('Please share details, pricing and availability.')
  lines.push('')
  lines.push('Thank you!')

  return lines.join('\n')
}
