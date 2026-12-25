export function SectionEyebrow({ children, light = false, className = '' }) {
  return (
    <span className={`section-eyebrow ${light ? 'text-gold' : ''} ${className}`}>{children}</span>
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
