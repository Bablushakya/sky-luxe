export default function BrandLogo({ size = 36, compact = false, className = '' }) {
  return (
    <div className={`inline-flex items-center gap-3 flex-shrink-0 group ${className}`}>
      <div
        className="relative flex items-center justify-center rounded-xl bg-white/[0.06] border border-gold/35 backdrop-blur-md transition-transform duration-300 group-hover:scale-105 group-hover:border-gold flex-shrink-0"
        style={{ width: size + 6, height: size + 6 }}
      >
        <svg
          width={size * 0.78}
          height={size * 0.78}
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="20" cy="20" r="18" stroke="#C9A45C" strokeWidth="1.4" />
          <circle cx="20" cy="20" r="14.5" stroke="#C9A45C" strokeWidth="0.6" strokeDasharray="2 2" opacity="0.7" />
          {/* Stylized Z + Way compass arch */}
          <path
            d="M12.5 14H27.5L13 26H27.5"
            stroke="#C9A45C"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20 7.5L21.5 11L20 10.2L18.5 11L20 7.5Z"
            fill="#DFC08A"
          />
        </svg>
      </div>
      {!compact && (
        <div className="flex flex-col leading-none text-left">
          <span className="font-playfair text-lg sm:text-xl font-bold text-white tracking-wide group-hover:text-gold transition-colors whitespace-nowrap">
            Zahara Way
          </span>
          <span className="font-inter text-[9px] font-semibold tracking-[0.2em] uppercase text-gold whitespace-nowrap mt-0.5">
            Travel and Tourism
          </span>
        </div>
      )}
    </div>
  )
}
