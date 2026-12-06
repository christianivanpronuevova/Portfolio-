import { useState } from 'react'
import { Plus, ArrowUpRight } from 'lucide-react'
import { services } from '../content/siteConfig'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import Icon from '../components/Icon'

function ServiceCard({ s, i }) {
  const [open, setOpen] = useState(false)
  const featured = s.featured
  const id = `service-${i}`
  return (
    <Reveal
      delay={(i % 3) * 80}
      className={`group relative flex flex-col overflow-hidden rounded-3xl border p-7 transition-all duration-500 sm:p-8 ${
        featured
          ? 'border-ink bg-ink text-paper md:col-span-2'
          : 'border-line bg-card hover:-translate-y-1 hover:border-ink/30 hover:shadow-[0_24px_50px_-30px_rgba(18,20,23,0.35)]'
      }`}
    >
      {featured && (
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-accent/40 blur-3xl" />
      )}
      <div className="relative flex items-start justify-between">
        <span
          className={`grid h-12 w-12 place-items-center rounded-2xl ${
            featured ? 'bg-paper text-ink' : 'bg-accent-soft text-accent transition-colors group-hover:bg-accent group-hover:text-paper'
          }`}
        >
          <Icon name={s.icon} size={22} />
        </span>
        <span className={`font-mono text-xs ${featured ? 'text-paper/50' : 'text-muted'}`}>0{i + 1}</span>
      </div>

      {featured && <p className="relative mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-accent-soft">Main service</p>}
      <h3 className={`relative ${featured ? 'display mt-3 text-4xl sm:text-5xl' : 'mt-8 text-xl font-semibold tracking-tight'}`}>{s.title}</h3>
      <p className={`relative mt-3 leading-relaxed ${featured ? 'max-w-md text-paper/70 sm:text-lg' : 'text-[0.95rem] text-muted'}`}>
        {s.description}
      </p>

      {featured ? (
        <>
          <ul className="relative mt-8 grid gap-2 sm:grid-cols-2">
            {s.details.map((d) => (
              <li key={d} className="flex items-center gap-2 text-sm text-paper/85">
                <span className="h-1.5 w-1.5 rounded-full bg-clay" /> {d}
              </li>
            ))}
          </ul>
          <div className="relative mt-auto flex flex-wrap gap-3 pt-10">
            <a href={s.link || '#web-development'} className="btn bg-paper text-ink hover:-translate-y-0.5">
              Learn more <ArrowUpRight size={16} />
            </a>
            <a href="#contact" className="btn border border-paper/25 text-paper hover:border-paper">
              Start a project
            </a>
          </div>
        </>
      ) : (
        <div className="relative mt-auto pt-6">
          <div
            id={id}
            className={`grid transition-[grid-template-rows,opacity] duration-500 ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
          >
            <ul className="overflow-hidden">
              {s.details.map((d) => (
                <li key={d} className="flex items-center gap-2 border-t border-line py-2 text-sm text-ink-soft">
                  <span className="h-1 w-1 rounded-full bg-accent" /> {d}
                </li>
              ))}
            </ul>
          </div>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls={id}
            className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-accent"
          >
            <Plus size={16} className={`transition-transform duration-300 ${open ? 'rotate-45' : ''}`} aria-hidden="true" />
            {open ? 'Show less' : 'Learn more'}
          </button>
        </div>
      )}
    </Reveal>
  )
}

export default function Services() {
  return (
    <section id="services" className="section bg-paper-2/60">
      <div className="container-x">
        <SectionHeading
          index="02"
          eyebrow="Services"
          title="Operational support and websites, under one roof."
          intro="I help businesses with the day-to-day work that keeps things running, and with the online presence that helps them grow."
        />
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {services.map((s, i) => (
            <ServiceCard key={s.title} s={s} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
