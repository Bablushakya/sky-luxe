export function SectionEyebrow({ children, className = '' }) {
  return (
    <span className={`section-eyebrow ${className}`}>{children}</span>
  )
}

export function SectionTitle({ children, light = false, className = '' }) {
  return (
    <h2 className={`section-title ${light ? 'text-white' : 'text-text-primary'} ${className}`}>
      {children}
    </h2>
  )
}

export function GoldDivider({ center = false, className = '' }) {
  return <div className={`gold-divider ${center ? 'mx-auto' : ''} ${className}`} />
}

export function DemoBadge({ className = '' }) {
  return (
    <span className={`inline-block font-inter text-[10px] font-bold tracking-widest uppercase text-gold-dark bg-gold/10 border border-gold/30 px-2 py-0.5 rounded-sm ${className}`}>
      Demo
    </span>
  )
}

export function SamplePriceBadge() {
  return (
    <span className="font-inter text-[10px] font-semibold tracking-wider uppercase text-gold-dark bg-gold/10 border border-gold/30 px-1.5 py-0.5 rounded-sm ml-1">
      Illustrative
    </span>
  )
}
