/**
 * Lightweight inline SVG flags for the four verified visa-service destinations.
 * Avoids broken Unicode emoji flags on Windows and prevents unrelated imagery.
 */
export default function CountryFlag({ code, className = 'w-10 h-7 rounded shadow-sm border border-gray-200 flex-shrink-0' }) {
  switch (code) {
    case 'OM': // Oman
      return (
        <svg viewBox="0 0 60 40" className={className} role="img" aria-label="Flag of Oman">
          <rect width="60" height="40" fill="#FFFFFF" />
          <rect y="13.33" width="60" height="13.34" fill="#DB161B" />
          <rect y="26.67" width="60" height="13.33" fill="#008000" />
          <rect width="18" height="40" fill="#DB161B" />
          {/* Simplified white emblem representation */}
          <path d="M6 12L12 18M12 12L6 18M9 10V19" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      )
    case 'QA': // Qatar
      return (
        <svg viewBox="0 0 60 40" className={className} role="img" aria-label="Flag of Qatar">
          <rect width="60" height="40" fill="#8A1538" />
          <polygon
            fill="#FFFFFF"
            points="0,0 17,0 22,2.22 17,4.44 22,6.67 17,8.89 22,11.11 17,13.33 22,15.56 17,17.78 22,20 17,22.22 22,24.44 17,26.67 22,28.89 17,31.11 22,33.33 17,35.56 22,37.78 17,40 0,40"
          />
        </svg>
      )
    case 'SA': // Saudi Arabia
      return (
        <svg viewBox="0 0 60 40" className={className} role="img" aria-label="Flag of Saudi Arabia">
          <rect width="60" height="40" fill="#006C35" />
          {/* Simplified calligraphic & sword emblem silhouette */}
          <rect x="14" y="13" width="32" height="3.2" rx="1.6" fill="#FFFFFF" opacity="0.92" />
          <rect x="18" y="18.2" width="24" height="2.2" rx="1.1" fill="#FFFFFF" opacity="0.88" />
          <path d="M16 27H42L44 26H16V27Z" fill="#FFFFFF" />
          <rect x="40" y="24.5" width="1.6" height="4" rx="0.5" fill="#FFFFFF" />
        </svg>
      )
    case 'AE': // United Arab Emirates
      return (
        <svg viewBox="0 0 60 40" className={className} role="img" aria-label="Flag of the United Arab Emirates">
          <rect width="60" height="13.33" fill="#00732F" />
          <rect y="13.33" width="60" height="13.34" fill="#FFFFFF" />
          <rect y="26.67" width="60" height="13.33" fill="#000000" />
          <rect width="16" height="40" fill="#FF0000" />
        </svg>
      )
    default:
      return null
  }
}
