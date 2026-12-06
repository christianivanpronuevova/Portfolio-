import { ArrowUp } from 'lucide-react'
import { navLinks, profile } from '../content/siteConfig'
import SocialLinks from '../components/SocialLinks'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-ink pt-20 text-paper">
      <div className="container-x">
        <div className="grid gap-12 border-b border-paper/10 pb-14 md:grid-cols-[1.4fr_1fr_auto]">
          <div>
            <p className="display text-4xl sm:text-5xl">{profile.fullName}</p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-paper/60">{profile.roles.join(' · ')}</p>
            <SocialLinks dark className="mt-6" />
          </div>
          <nav aria-label="Footer">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-paper/40">Navigate</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}><a href={l.href} className="text-paper/75 transition-colors hover:text-paper">{l.label}</a></li>
              ))}
            </ul>
          </nav>
          <div>
            <a href="#home" className="inline-flex items-center gap-2 rounded-full border border-paper/20 px-4 py-2 text-sm text-paper/80 transition-colors hover:bg-paper hover:text-ink">
              Back to top <ArrowUp size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="flex flex-col gap-2 py-8 text-xs text-paper/45 sm:flex-row sm:justify-between">
          <p>© {year} {profile.fullName}. All rights reserved.</p>
          <p>{profile.location}</p>
        </div>
      </div>
    </footer>
  )
}
