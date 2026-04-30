import { Link } from 'react-router-dom'
import { getSiteContent } from '../data'

export function Footer() {
  const { footer } = getSiteContent()

  return (
    <footer className="bg-brand-black text-brand-offwhite">
      <div className="container grid gap-10 py-12 md:grid-cols-3 md:py-16">
        {/* Brand */}
        <div>
          <p className="text-sm font-black uppercase tracking-widest2 text-brand-yellow">
            RieNevan
          </p>
          <p className="mt-5 text-xs leading-relaxed text-zinc-400">
            {footer.tagline}
          </p>
          <p className="mt-4 text-xs text-zinc-500">+84 777521722</p>
        </div>

        {/* Links */}
        <div>
          <p className="bracket-label text-zinc-500">[ Liên kết ]</p>
          <ul className="mt-4 space-y-3">
            {footer.links.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-sm text-zinc-300 hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Socials */}
        <div>
          <p className="bracket-label text-zinc-500">[ Mạng xã hội ]</p>
          <ul className="mt-4 space-y-3">
            {footer.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-zinc-300 hover:text-white"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs text-zinc-600">Chính sách đổi trả</p>
        </div>
      </div>
    </footer>
  )
}
