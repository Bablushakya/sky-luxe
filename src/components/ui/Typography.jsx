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
