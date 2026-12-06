import { skills } from '../content/siteConfig'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import Icon from '../components/Icon'

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container-x">
        <SectionHeading
          index="04"
          eyebrow="Skills & technology"
          title="A practical toolkit for operations and the web."
          intro="The skills and tools I use in real work, grouped by area."
        />
        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((g, i) => (
            <Reveal key={g.category} delay={(i % 3) * 70} className="group bg-card p-7 transition-colors hover:bg-paper sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-line text-accent transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-paper">
                  <Icon name={g.icon} size={18} />
                </span>
                <h3 className="font-semibold tracking-tight">{g.category}</h3>
              </div>
              <ul className="mt-6 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li key={s} className="chip">{s}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
