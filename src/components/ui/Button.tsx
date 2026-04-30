import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

type ButtonProps = {
  children: ReactNode
  to?: string
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'outline' | 'yellow'
  size?: 'sm' | 'md'
}

const base =
  'inline-flex items-center justify-center font-semibold uppercase tracking-widest text-xs transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2'

const variants = {
  primary:
    'bg-brand-black text-white px-6 py-3 hover:bg-zinc-800 focus-visible:outline-brand-black',
  outline:
    'border border-brand-black text-brand-black px-6 py-3 hover:bg-brand-black hover:text-white focus-visible:outline-brand-black',
  yellow:
    'bg-brand-yellow text-brand-black px-6 py-3 hover:opacity-90 focus-visible:outline-brand-yellow',
}

export function Button({
  children,
  to,
  href,
  onClick,
  variant = 'primary',
}: ButtonProps) {
  const className = `${base} ${variants[variant]}`

  if (to) {
    return (
      <Link to={to} className={className}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={className}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" onClick={onClick} className={className}>
      {children}
    </button>
  )
}
