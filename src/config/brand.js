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
 * Builds a properly encoded WhatsApp click-to-chat URL using the configured
 * international number without spaces.
 */
export function buildWhatsAppUrl(message = '') {
  if (!message) return BRAND.whatsappBaseUrl
  return `${BRAND.whatsappBaseUrl}?text=${encodeURIComponent(message)}`
}

/**
 * Formats inquiry form fields into a clean pre-filled WhatsApp message.
 */
export function buildInquiryWhatsAppMessage({
  contextTitle = 'Travel Inquiry',
  name = '',
  email = '',
  phone = '',
  service = '',
  destination = '',
  travelDate = '',
  travelers = '',
  notes = '',
} = {}) {
  const lines = [
    `Hello ${BRAND.name},`,
    `I would like to submit an inquiry (${contextTitle}).`,
  ]
  if (name) lines.push(`Full Name: ${name}`)
  if (email) lines.push(`Email: ${email}`)
  if (phone) lines.push(`WhatsApp / Phone: ${phone}`)
  if (service) lines.push(`Service Required: ${service}`)
  if (destination) lines.push(`Destination: ${destination}`)
  if (travelDate) lines.push(`Travel Date: ${travelDate}`)
  if (travelers) lines.push(`Number of Travelers: ${travelers}`)
  if (notes) lines.push(`Additional Requirements: ${notes}`)
  return lines.join('\n')
}
