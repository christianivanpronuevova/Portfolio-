import { workProcess } from '../content/siteConfig'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import Icon from '../components/Icon'

export default function Process() {
  return (
    <section id="process" className="section bg-ink text-paper">
      <div className="container-x">
        <SectionHeading index="07" eyebrow="My work process" title="Simple, transparent, and dependable." light />
        <ol className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-paper/10 bg-paper/10 sm:grid-cols-2 lg:grid-cols-4">
          {workProcess.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 90} className="group relative bg-ink p-8 transition-colors hover:bg-[#1a1d21]">
              <div className="flex items-center justify-between">
                <span className="display text-6xl text-paper/15 transition-colors group-hover:text-clay">0{i + 1}</span>
                <Icon name={s.icon} size={22} className="text-accent-soft" />
              </div>
              <h3 className="mt-10 text-xl font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-paper/65">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
