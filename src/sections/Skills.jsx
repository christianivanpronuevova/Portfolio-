import { skills, skillLevels } from '../content/siteConfig'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import Icon from '../components/Icon'

export default function Skills() {
  return (
    <section id="skills" className="section bg-paper-2/60">
      <div className="container-x">
        <SectionHeading
          index="02"
          eyebrow="Skills & tools"
          title="What I work with."
          intro="Grouped by experience level, so it’s clear what I do professionally and what I’m still learning."
        />
        <div className="mt-14 space-y-14">
          {Object.entries(skillLevels).map(([level, meta]) => {
            const groups = skills.filter((g) => g.level === level)
            if (!groups.length) return null
            return (
              <div key={level}>
                <Reveal className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-3">
                  <h3 className="text-lg font-semibold tracking-tight">
                    {meta.title}
                    {level === 'learning' && <span className="ml-2 align-middle rounded-full bg-clay-soft px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-clay">Beginner</span>}
                  </h3>
                  <p className="text-sm text-muted">{meta.note}</p>
                </Reveal>
                <div className={`mt-6 grid grid-cols-1 gap-4 ${groups.length > 1 ? 'sm:grid-cols-2' : ''} ${groups.length > 2 ? 'lg:grid-cols-4' : ''}`}>
                  {groups.map((g, i) => (
                    <Reveal key={g.category} delay={(i % 4) * 70} className="card p-6">
                      <div className="flex items-center gap-3">
                        <span className="grid h-9 w-9 place-items-center rounded-xl border border-line text-accent">
                          <Icon name={g.icon} size={17} />
                        </span>
                        <h4 className="font-semibold tracking-tight">{g.category}</h4>
                      </div>
                      <ul className="mt-5 flex flex-wrap gap-1.5">
                        {g.items.map((s) => <li key={s} className="chip">{s}</li>)}
                      </ul>
                    </Reveal>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
