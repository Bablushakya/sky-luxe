/**
 * Official visa-service destinations for Zahara Way Travel and Tourism.
 *
 * Customer service market: United Arab Emirates (UAE).
 * Visa-service destinations (ONLY these four countries):
 *   1. Oman — Muscat
 *   2. Qatar — Doha
 *   3. Saudi Arabia — Riyadh
 *   4. United Arab Emirates — Abu Dhabi
 *
 * Do NOT add other GCC countries (e.g. Bahrain, Kuwait) here unless confirmed.
 */
export const VISA_DESTINATIONS = [
  {
    id: 'oman',
    code: 'OM',
    name: 'Oman',
    capital: 'Muscat',
    summary: 'Visa application assistance and documentation guidance for travel to Oman.',
    inquiryService: 'Oman Visa Assistance',
    detailPath: null, // No dedicated /destinations/oman route exists yet
  },
  {
    id: 'qatar',
    code: 'QA',
    name: 'Qatar',
    capital: 'Doha',
    summary: 'Visa application assistance and documentation guidance for travel to Qatar.',
    inquiryService: 'Qatar Visa Assistance',
    detailPath: null, // No dedicated /destinations/qatar route exists yet
  },
  {
    id: 'saudi-arabia',
    code: 'SA',
    name: 'Saudi Arabia',
    capital: 'Riyadh',
    summary: 'Assistance for Saudi Tourist, 1-Year Multiple Entry, and Umrah visa applications.',
    inquiryService: 'Saudi Arabia Tourist Visa',
    detailPath: '/destinations/saudi-arabia',
  },
  {
    id: 'uae',
    code: 'AE',
    name: 'United Arab Emirates',
    capital: 'Abu Dhabi',
    summary: 'UAE Tourist Visa assistance and documentation support for eligible travellers.',
    inquiryService: 'UAE Tourist Visa Assistance',
    detailPath: '/destinations/dubai',
  },
]
