import { shortForm } from '../content/siteConfig'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'

export default function ShortForm() {
  return (
    <section id="short-form" className="section">
      <div className="container-x">
        <SectionHeading index="06" eyebrow={shortForm.eyebrow} title={shortForm.title} intro={shortForm.intro} />
        <div className="mt-16 space-y-20">
          {shortForm.edits.map((e) => (
            <Reveal key={e.title} className="grid grid-cols-1 items-center gap-10 md:grid-cols-[minmax(0,340px)_1fr] md:gap-16">
              <video
                className="mx-auto aspect-[9/16] w-full max-w-[340px] rounded-2xl bg-ink object-cover shadow-lg"
                src={e.video}
                poster={e.poster}
                controls
                playsInline
                preload="metadata"
                aria-label={`${e.title}, short-form video edit`}
              />
              <div>
                <span className="inline-block rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-accent">{e.label}</span>
                <h3 className="display mt-5 text-3xl text-ink sm:text-4xl">{e.title}</h3>
                <p className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-muted">{e.kind}</p>
                <blockquote className="mt-6 border-l-2 border-clay pl-4 text-lg italic text-ink-soft">
                  <span className="mb-1 block text-xs font-semibold not-italic uppercase tracking-[0.14em] text-clay">Hook</span>
                  “{e.hook}”
                </blockquote>
                <p className="mt-6 max-w-xl leading-relaxed text-muted">{e.note}</p>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted/90">
                  <span className="font-semibold text-ink-soft">Note:</span> {e.disclaimer}
                </p>
                <a href={e.video} target="_blank" rel="noopener" className="btn-primary mt-8">
                  Open video in full screen
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
