type LogoProps = {
  className?: string
  inverted?: boolean
}

export function RienevanLogo({ className = 'h-7 w-auto', inverted = false }: LogoProps) {
  const color = inverted ? '#f6cf07' : '#080808'
  return (
    <svg viewBox="0 0 160 36" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-label="RieNevan">
      {/* R */}
      <path d="M2 4h8c3.3 0 6 2.7 6 6s-2.7 6-6 6h-8V4zm0 12l6 16" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      {/* lightning bolt replacing I */}
      <path d="M22 4l-5 14h5l-5 14" stroke="#f6cf07" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/>
      {/* ENEVAN as wordmark text */}
      <text x="30" y="28" fontFamily="Inter, system-ui, sans-serif" fontSize="24" fontWeight="900" fill={color} letterSpacing="0">RIENEVAN</text>
    </svg>
  )
}
