import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const navItems = [
  { label: 'Trang chủ', to: '/' },
  { label: 'Cửa hàng', to: '/shop' },
  { label: 'About us', to: '/about' },
]

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white">
      <div className="container flex h-header items-center justify-between">
        <NavLink
          to="/"
          className="text-sm font-black uppercase tracking-widest2 text-brand-black"
        >
          RieNevan
        </NavLink>

        {/* Desktop nav */}
        <nav aria-label="Main navigation" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    isActive
                      ? 'text-xs font-semibold uppercase tracking-widest text-brand-black underline underline-offset-8'
                      : 'text-xs font-semibold uppercase tracking-widest text-brand-gray hover:text-brand-black'
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="md:hidden"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="block h-px w-6 bg-brand-black mb-1.5" />
          <span className="block h-px w-6 bg-brand-black mb-1.5" />
          <span className="block h-px w-6 bg-brand-black" />
        </button>
      </div>

      {/* Mobile nav drawer */}
      {open && (
        <nav className="border-t border-zinc-100 bg-white md:hidden">
          <ul className="container flex flex-col gap-0">
            {navItems.map((item) => (
              <li key={item.to} className="border-b border-zinc-100">
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `block py-4 text-xs font-semibold uppercase tracking-widest ${
                      isActive ? 'text-brand-black' : 'text-brand-gray'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
