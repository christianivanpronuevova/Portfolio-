import { about, services } from '../content/siteConfig'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import Icon from '../components/Icon'

function AreaList({ title, items }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">{title}</p>
      <ul className="mt-4 divide-y divide-line border-y border-line">
        {items.map((s) => (
          <li key={s.title} className="group flex gap-4 py-4">
            <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent transition-colors group-hover:bg-accent group-hover:text-paper">
              <Icon name={s.icon} size={17} />
            </span>
            <div>
              <h3 className="flex flex-wrap items-center gap-2 font-semibold tracking-tight">
                {s.title}
                {s.level === 'learning' && <span className="rounded-full bg-clay-soft px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-clay">Learning</span>}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{s.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-x">
        <SectionHeading index="01" eyebrow="About me" title={about.title} />
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <div className="space-y-6 text-base leading-[1.8] text-ink-soft sm:text-[1.075rem]">
            {about.paragraphs.map((p, i) => (
              <Reveal as="p" key={i} delay={i * 80} className={i === 0 ? 'text-lg text-ink sm:text-xl sm:leading-[1.7]' : ''}>
                {p}
              </Reveal>
            ))}
            <Reveal as="ul" delay={200} className="flex flex-wrap gap-2 pt-2">
              {about.highlights.map((h) => <li key={h} className="chip">{h}</li>)}
            </Reveal>
          </div>

          <Reveal delay={150} className="space-y-10">
            <AreaList title={about.coreTitle} items={services.filter((s) => s.level === 'core')} />
            <AreaList title={about.developingTitle} items={services.filter((s) => s.level !== 'core')} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
