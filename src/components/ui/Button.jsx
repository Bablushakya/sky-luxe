import { Link } from 'react-router-dom'

const variants = {
  primary: 'bg-gold text-navy border-2 border-gold hover:bg-gold-dark hover:border-gold-dark hover:shadow-gold hover:-translate-y-0.5 active:translate-y-0',
  outline: 'bg-transparent text-white border-2 border-white/70 hover:bg-white/10 hover:border-white hover:-translate-y-0.5 active:translate-y-0',
  'outline-navy': 'bg-transparent text-navy border-2 border-navy hover:bg-navy hover:text-white hover:-translate-y-0.5 active:translate-y-0',
  'outline-gold': 'bg-transparent text-gold border-2 border-gold hover:bg-gold hover:text-navy hover:-translate-y-0.5 active:translate-y-0',
  ghost: 'bg-transparent text-gold hover:text-gold-light',
}

const sizes = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  onClick,
  className = '',
  type = 'button',
  ...props
}) {
  const base = `inline-flex items-center justify-center gap-2 font-inter font-semibold tracking-wide rounded transition-all duration-300 -translate-y-0 cursor-pointer whitespace-nowrap ${variants[variant]} ${sizes[size]} ${className}`

  if (to) return <Link to={to} className={base} {...props}>{children}</Link>
  if (href) return <a href={href} className={base} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>
  return <button type={type} className={base} onClick={onClick} {...props}>{children}</button>
}
