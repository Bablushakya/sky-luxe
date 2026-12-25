export default function BrandLogo({ size = 36, compact = false, className = '', isNavbar = false }) {
  const emblemSize = size + 10

  return (
    <div
      data-navbar-logo={isNavbar ? 'true' : undefined}
      className={`inline-flex items-center gap-3 flex-shrink-0 group ${className}`}
    >
      <div
        data-navbar-emblem={isNavbar ? 'true' : undefined}
        className="relative flex items-center justify-center rounded-full overflow-hidden bg-navy border border-gold/40 shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:border-gold flex-shrink-0"
        style={{ width: emblemSize, height: emblemSize }}
      >
        <img
          src="/images/zahara-way-logo.webp"
          alt="Zahara Way Travel and Tourism emblem logo"
          width={emblemSize}
          height={emblemSize}
          decoding="async"
          className="w-full h-full object-cover rounded-full"
        />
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
