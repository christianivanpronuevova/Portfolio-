import { animation } from '../content/siteConfig'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'

export default function Animation() {
  const { wip } = animation
  return (
    <section id="animation" className="section bg-paper-2">
      <div className="container-x">
        <SectionHeading index="06" eyebrow={animation.eyebrow} title={animation.title} intro={animation.intro} />

        <p className="mt-16 text-xs font-semibold uppercase tracking-[0.18em] text-muted">{animation.shortsTitle}</p>
        <div className="mt-6 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {animation.shorts.map((s, i) => (
            <Reveal key={s.title} delay={i * 80}>
              <video
                className="aspect-[9/16] w-full rounded-2xl bg-ink object-cover shadow-lg"
                src={s.video}
                poster={s.poster}
                controls
                playsInline
                preload="none"
                aria-label={`${s.title}, 2D animated short`}
              />
              <h3 className="mt-5 text-xl font-semibold text-ink">{s.title}</h3>
              <p className="mt-1.5 leading-relaxed text-muted">{s.note}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-24 border-t border-line pt-12">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="text-2xl font-semibold text-ink">{wip.title}</h3>
            <span className="rounded-full bg-clay-soft px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-clay">{wip.label}</span>
          </div>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted">{wip.note}</p>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <video
              className="aspect-video w-full rounded-2xl bg-ink object-cover shadow-lg"
              src={wip.video}
              poster={wip.poster}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label={`${wip.title} preview`}
            />
            <img src={wip.image} alt={wip.imageAlt} loading="lazy" className="aspect-video w-full rounded-2xl object-cover shadow-lg" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
