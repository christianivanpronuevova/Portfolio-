import { ArrowDown, Mail, MapPin, Download } from 'lucide-react'
import { hero, profile, contact } from '../content/siteConfig'
import Reveal from '../components/Reveal'
import SocialLinks from '../components/SocialLinks'

function Portrait() {
  if (!profile.photo) {
    return (
      <div className="grid h-full w-full place-items-center rounded-full bg-paper-2" role="img" aria-label="Profile photo placeholder">
        <span className="display text-8xl text-ink/70">{profile.initials}</span>
      </div>
    )
  }
  return (
    <img
      src={profile.photo}
      alt={profile.photoAlt}
      width="848"
      height="848"
      fetchPriority="high"
      className="h-full w-full rounded-full object-cover shadow-[0_40px_80px_-40px_rgba(18,20,23,0.55)]"
    />
  )
}

export default function Hero() {
  const [first, ...rest] = profile.fullName.split(' ')
  const last = rest.pop()
  const middle = rest.join(' ')
  return (
    <section id="home" className="relative overflow-hidden pt-[72px]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="grain absolute inset-0 [mask-image:radial-gradient(ellipse_at_75%_35%,black_5%,transparent_60%)]" />
        <div className="animate-float absolute -right-32 top-16 h-[460px] w-[460px] rounded-full bg-accent-soft/60 blur-3xl" />
      </div>

      <div className="container-x relative grid grid-cols-1 items-center gap-12 pb-20 pt-12 sm:pt-16 lg:min-h-[calc(100svh-72px)] lg:grid-cols-[1.35fr_0.65fr] lg:gap-16 lg:pb-24">
        <div className="order-2 min-w-0 lg:order-1">
          <Reveal>
            <p className="text-sm text-muted sm:text-base">{hero.greeting}</p>
          </Reveal>
          <Reveal delay={60}>
            <h1 className="display mt-2 text-[3.4rem] leading-[0.95] sm:text-7xl lg:text-[6.2rem]">
              {first} {middle}
              <br />
              <em className="text-accent">{last}</em>
            </h1>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-7 flex max-w-2xl flex-wrap items-baseline gap-x-2 gap-y-1 text-lg font-medium leading-relaxed text-ink sm:text-xl">
              {profile.roles.map((r, i) => (
                <span key={r} className="flex items-baseline gap-x-2">
                  <span className="whitespace-nowrap">{r}</span>
                  {i < profile.roles.length - 1 && <span className="text-clay" aria-hidden="true">/</span>}
                </span>
              ))}
            </p>
            <p className="mt-3 text-sm text-muted">
              <span className="font-medium text-ink-soft">Also:</span> {profile.additional.join(' · ')}
            </p>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{hero.intro}</p>
          </Reveal>
          <Reveal delay={260} className="mt-9 flex flex-wrap items-center gap-3">
            {contact.email && (
              <a href="#contact" className="btn-primary">
                <Mail size={16} /> Get in touch
              </a>
            )}
            <a href="#projects" className="btn-ghost">
              See my work <ArrowDown size={16} />
            </a>
            {profile.resumeUrl && (
              <a href={profile.resumeUrl} className="btn-ghost" download>
                Résumé <Download size={16} />
              </a>
            )}
            <SocialLinks className="ml-1" noEmail />
          </Reveal>
          <Reveal delay={320}>
            <dl className="mt-12 grid max-w-xl grid-cols-3 border-t border-line pt-5">
              {hero.facts.map((f) => (
                <div key={f.label} className="pr-3">
                  <dt className="text-[0.68rem] uppercase tracking-[0.14em] text-muted">{f.label}</dt>
                  <dd className="mt-1 text-sm font-semibold leading-snug sm:text-[0.95rem]">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={120} className="order-1 mx-auto w-[64%] max-w-[22rem] sm:w-[48%] lg:order-2 lg:w-full lg:max-w-none">
          <div className="relative aspect-square">
            <div className="absolute -inset-4 rounded-full border border-line sm:-inset-6" aria-hidden="true" />
            <div className="absolute -inset-10 hidden rounded-full border border-line/60 sm:block" aria-hidden="true" />
            <Portrait />
            <p className="absolute -bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-card px-3.5 py-1.5 text-xs font-medium text-ink-soft shadow-sm">
              <MapPin size={13} className="text-accent" aria-hidden="true" /> {profile.location}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
