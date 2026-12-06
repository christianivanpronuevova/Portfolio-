import { ArrowDownRight, ArrowRight, MapPin, Download } from 'lucide-react'
import { hero, profile } from '../content/siteConfig'
import Reveal from '../components/Reveal'
import PortraitPlaceholder from '../components/PortraitPlaceholder'

function Headline() {
  const [before, after] = hero.headline.split(hero.highlight)
  if (after === undefined) return hero.headline
  return (
    <>
      {before}
      <em className="text-accent">{hero.highlight}</em>
      {after}
    </>
  )
}

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-[72px]">
      {/* Subtle animated background elements */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="grain absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_30%,black_10%,transparent_65%)]" />
        <div className="animate-float absolute -right-24 top-24 h-[420px] w-[420px] rounded-full bg-accent-soft/70 blur-3xl" />
        <div className="animate-float absolute -left-32 bottom-0 h-[320px] w-[320px] rounded-full bg-clay-soft/70 blur-3xl [animation-delay:-4s]" />
      </div>

      <div className="container-x relative grid items-center gap-14 pb-20 pt-14 sm:pt-20 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16 lg:pb-28 lg:pt-24">
        <div>
          <Reveal>
            <p className="eyebrow">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/50" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              {hero.eyebrow}
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="display mt-6 text-[2.6rem] sm:text-6xl lg:text-[4.4rem]">
              <Headline />
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">{hero.intro}</p>
          </Reveal>

          <Reveal delay={240} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary">
              View My Projects <ArrowDownRight size={16} />
            </a>
            <a href="#contact" className="btn-ghost">
              Contact Me <ArrowRight size={16} />
            </a>
            {profile.resumeUrl && (
              <a href={profile.resumeUrl} className="btn-ghost" download>
                Résumé <Download size={16} />
              </a>
            )}
          </Reveal>

          <Reveal delay={320}>
            <dl className="mt-12 grid max-w-xl grid-cols-3 divide-x divide-line border-y border-line">
              {hero.facts.map((f) => (
                <div key={f.label} className="px-3 py-4 first:pl-0 sm:px-5">
                  <dt className="text-[0.68rem] uppercase tracking-[0.14em] text-muted">{f.label}</dt>
                  <dd className="mt-1 text-sm font-semibold sm:text-base">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={200} className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div className="relative">
            <div className="absolute -inset-3 rounded-[2.2rem] border border-line" aria-hidden="true" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.8rem] bg-ink">
              {profile.photo ? (
                <div className="relative flex h-full w-full items-center justify-center">
                  {/* concentric rings framing the circular portrait */}
                  <div aria-hidden="true" className="absolute inset-0">
                    <div className="absolute left-1/2 top-[46%] h-[96%] w-[96%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-paper/10" />
                    <div className="absolute left-1/2 top-[46%] h-[118%] w-[118%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-paper/[0.06]" />
                    <div className="absolute -bottom-24 -right-16 h-64 w-64 rounded-full bg-accent/50 blur-3xl" />
                  </div>
                  <img
                    src={profile.photo}
                    alt={profile.photoAlt}
                    width="848"
                    height="848"
                    fetchPriority="high"
                    className="relative -mt-[8%] w-[78%] rounded-full object-cover shadow-[0_30px_60px_-25px_rgba(0,0,0,0.8)] ring-1 ring-paper/15"
                  />
                  <p className="absolute right-6 top-6 text-[0.65rem] uppercase tracking-[0.2em] text-paper/45">{profile.initials} · Portfolio</p>
                </div>
              ) : (
                <PortraitPlaceholder />
              )}
            </div>
            <div className="card absolute -bottom-6 -left-4 flex items-center gap-3 px-4 py-3 shadow-[0_20px_40px_-20px_rgba(18,20,23,0.35)] sm:-left-8">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-accent-soft text-accent">
                <MapPin size={16} aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold leading-tight">{profile.fullName}</p>
                <p className="text-xs text-muted">{profile.location}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Roles ticker */}
      <div className="relative border-y border-line bg-ink py-4 text-paper" aria-label="Professional roles">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap motion-reduce:animate-none">
          {[...Array(4)].flatMap((_, k) =>
            profile.roles.map((r, i) => (
              <span key={`${k}-${i}`} className="flex items-center gap-10 text-sm tracking-wide text-paper/80" aria-hidden={k > 0}>
                <span className="display text-2xl italic text-paper">{r}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-clay" />
              </span>
            )),
          )}
        </div>
      </div>
    </section>
  )
}
