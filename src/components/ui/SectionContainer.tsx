import type { ReactNode } from 'react'

type SectionContainerProps = {
  children: ReactNode
  className?: string
  dark?: boolean
  fullBleed?: boolean
}

export function SectionContainer({
  children,
  className = '',
  dark = false,
  fullBleed = false,
}: SectionContainerProps) {
  return (
    <section
      className={`py-14 md:py-20 ${dark ? 'bg-brand-black text-brand-offwhite' : 'bg-transparent'} ${className}`}
    >
      {fullBleed ? children : <div className="container">{children}</div>}
    </section>
  )
}
