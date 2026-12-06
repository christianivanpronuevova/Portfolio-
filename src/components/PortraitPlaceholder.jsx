import { profile } from '../content/siteConfig'

// Elegant stand-in until a real photo is set in siteConfig.js (profile.photo)
export default function PortraitPlaceholder() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[linear-gradient(160deg,#e3ebe6_0%,#ece8df_55%,#efe0d4_100%)] p-6" role="img" aria-label="Profile photo placeholder">
      <svg viewBox="0 0 200 250" className="absolute inset-x-0 bottom-0 mx-auto h-[82%] text-accent/25" aria-hidden="true">
        <circle cx="100" cy="88" r="44" fill="currentColor" />
        <path d="M18 250c0-50 36-86 82-86s82 36 82 86" fill="currentColor" />
      </svg>
      <div className="relative flex items-center justify-between text-[0.65rem] uppercase tracking-[0.2em] text-ink-soft/70">
        <span>Portrait</span>
        <span>{profile.initials} — 01</span>
      </div>
      <div className="relative">
        <p className="display text-7xl leading-none text-ink/85">{profile.initials}</p>
        <p className="mt-2 text-xs text-ink-soft/70">Add your photo in siteConfig.js</p>
      </div>
    </div>
  )
}
