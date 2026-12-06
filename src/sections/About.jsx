import { Check } from 'lucide-react'
import { about } from '../content/siteConfig'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-x">
        <SectionHeading index="01" eyebrow="About me" title={about.title} />
        <div className="mt-14 grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <div className="space-y-6 text-base leading-[1.8] text-ink-soft sm:text-[1.075rem]">
            {about.paragraphs.map((p, i) => (
              <Reveal as="p" key={i} delay={i * 80} className={i === 0 ? 'text-lg text-ink sm:text-xl sm:leading-[1.7]' : ''}>
                {p}
              </Reveal>
            ))}
          </div>
          <Reveal delay={150} className="card h-fit p-7 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">What I bring</p>
            <ul className="mt-5 divide-y divide-line">
              {about.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 py-3.5 text-[0.95rem]">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent text-paper">
                    <Check size={12} strokeWidth={3} aria-hidden="true" />
                  </span>
                  {h}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
