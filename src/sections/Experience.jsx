import { experience, experienceSummary } from '../content/siteConfig'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'

const strengths = ['Working with remote teams', 'High volumes of digital content', 'Following established workflows', 'Organizing digital files', 'Supporting daily operations', 'Maintaining accurate records']

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container-x grid grid-cols-1 gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading index="03" eyebrow="Experience" title="Nearly three years of remote work." intro={experienceSummary} />
          <Reveal delay={120} className="mt-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">What this experience built</p>
            <ul className="mt-4 flex flex-wrap gap-2">{strengths.map((s) => <li key={s} className="chip">{s}</li>)}</ul>
          </Reveal>
        </div>

        <ol className="relative border-l border-line">
          {experience.map((e, i) => (
            <Reveal as="li" key={e.role} delay={i * 80} className="relative pb-14 pl-8 last:pb-0 sm:pl-12">
              <span className="absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-paper bg-accent ring-1 ring-accent" aria-hidden="true" />
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                <span>{e.type}</span>
                {e.period && <><span aria-hidden="true">·</span><span>{e.period}</span></>}
              </div>
              <h3 className="display mt-2 text-3xl sm:text-[2.1rem]">{e.role}</h3>
              {e.company && <p className="mt-1 font-medium text-ink-soft">{e.company}</p>}
              <ul className="mt-5 space-y-2.5">
                {e.responsibilities.map((r) => (
                  <li key={r} className="flex gap-3 text-[0.97rem] leading-relaxed text-ink-soft">
                    <span className="mt-2.5 h-1 w-3 shrink-0 rounded bg-clay" aria-hidden="true" />{r}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
