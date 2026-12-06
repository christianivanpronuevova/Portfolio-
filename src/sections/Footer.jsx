import { ArrowUp } from 'lucide-react'
import { navLinks, profile } from '../content/siteConfig'
import SocialLinks from '../components/SocialLinks'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-line">
      <div className="container-x flex flex-col gap-8 py-12 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="display text-3xl">{profile.fullName}</p>
          <p className="mt-2 text-sm text-muted">{profile.roles.join(' · ')}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}><a href={l.href} className="text-muted transition-colors hover:text-ink">{l.label}</a></li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="container-x">
      <div className="flex flex-col gap-4 border-t border-line py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {year} {profile.fullName} · {profile.location}</p>
        <div className="flex items-center gap-3">
          <SocialLinks />
          <a href="#home" className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 hover:border-ink hover:text-ink">
            Top <ArrowUp size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
      </div>
    </footer>
  )
}
