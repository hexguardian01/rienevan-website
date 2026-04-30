import { Link, NavLink } from 'react-router-dom'

// RIENEVAN logo image from Figma
const imgLogo = 'https://www.figma.com/api/mcp/asset/22f0af25-c5b3-4358-978d-ea8fe6b599c5'

const navLinks = [
  { to: '/', label: 'Trang chủ', end: true },
  { to: '/shop', label: 'Cửa hàng', end: false },
  { to: '/about', label: 'About us', end: false },
]

export function Header() {
  return (
    <header className="bg-white border-b border-dashed border-black/50 flex items-center pl-5 h-[68px] sticky top-0 z-50">
      {/* Nav pills — left */}
      <div className="flex items-center gap-3 shrink-0">
        {navLinks.map(({ to, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center justify-center w-[150px] h-[30px] text-[12px] font-['Space_Grotesk'] font-medium tracking-[-0.48px] transition-colors ${
                isActive
                  ? 'bg-white border border-[#0c0c0c] text-[#0c0c0c]'
                  : 'bg-[#0c0c0c] text-white border border-[#0c0c0c]'
              }`
            }
          >
            {label}
          </NavLink>
        ))}
      </div>

      {/* Divider + logo + search + icons — right */}
      <div className="flex flex-1 items-center gap-[250px] pl-5 border-l border-dashed border-black/50 min-w-0">
        {/* Logo */}
        <Link to="/" className="shrink-0">
          <img src={imgLogo} alt="RIENEVAN" className="h-[45px] w-[108px] object-contain" />
        </Link>

        {/* Search + icon strip */}
        <div className="flex flex-1 items-center gap-3 min-w-0">
          {/* Search */}
          <div className="flex items-center gap-2 bg-[#f4f4f5] border border-[#d3d4d6] pl-2.5 pr-9 py-2 w-[247px] shrink-0">
            <svg className="w-5 h-5 text-[#a1a1aa] shrink-0" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="7" />
              <path strokeLinecap="round" d="M17 17l4 4" />
            </svg>
            <span className="text-[14px] font-['Space_Grotesk'] font-medium text-[#a1a1aa] tracking-[-0.56px]">
              Tìm kiếm sản phẩm
            </span>
          </div>

          {/* Icons strip — black */}
          <div className="flex flex-1 items-center justify-end bg-[#0c0c0c] pr-5 py-6">
            <div className="flex items-center gap-4">
              {/* User icon */}
              <button className="text-white">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0" />
                </svg>
              </button>
              {/* Cart icon */}
              <button className="text-white">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile: hamburger (md:hidden) */}
      {/* Keep mobile layout minimal, desktop layout above */}
    </header>
  )
}
