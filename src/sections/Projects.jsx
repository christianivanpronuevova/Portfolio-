import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, X, ExternalLink, FlaskConical, BadgeCheck } from 'lucide-react'
import { projects } from '../content/siteConfig'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import ProjectCover from '../components/ProjectCover'
import { FoldersDemo, LeadsDemo, AiDemo } from '../components/ProjectDemos'

const demos = { folders: FoldersDemo, leads: LeadsDemo, ai: AiDemo }

function TypeBadge({ type, dark }) {
  if (type === 'learning') {
    return (
      <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${dark ? 'bg-paper/90 text-accent-deep' : 'bg-accent-soft text-accent-deep'}`}>
        <BadgeCheck size={12} aria-hidden="true" /> Hands-on project
      </span>
    )
  }
  return type === 'demo' ? (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${dark ? 'bg-paper/90 text-ink' : 'bg-clay-soft text-clay'}`}>
      <FlaskConical size={12} aria-hidden="true" /> Demonstration
    </span>
  ) : (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${dark ? 'bg-paper/90 text-accent-deep' : 'bg-accent-soft text-accent-deep'}`}>
      <BadgeCheck size={12} aria-hidden="true" /> Client work
    </span>
  )
}

function ProjectCard({ p, i, onOpen }) {
  const large = i === 0
  const span = large ? 'md:col-span-2 lg:col-span-3' : i === 3 ? 'md:col-span-2 lg:col-span-1' : ''
  return (
    <Reveal delay={(i % 3) * 90} className={span}>
      <article className="group h-full">
        <button
          type="button"
          onClick={() => onOpen(p)}
          className="block w-full text-left"
          aria-label={`View details: ${p.title}`}
        >
          <div className={`relative overflow-hidden rounded-3xl border border-line bg-paper-2 ${large ? 'aspect-[16/10] md:aspect-[21/10]' : 'aspect-[16/11]'}`}>
            <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.03]">
              <ProjectCover project={p} />
            </div>
            <div className="absolute left-4 top-4"><TypeBadge type={p.type} dark /></div>
            <span className="absolute bottom-4 right-4 grid h-12 w-12 translate-y-2 place-items-center rounded-full bg-ink text-paper opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:opacity-100">
              <ArrowUpRight size={20} aria-hidden="true" />
            </span>
          </div>
        </button>
        <div className={`mt-5 flex flex-wrap justify-between gap-x-6 gap-y-3 ${large ? 'items-end' : 'flex-col'}`}>
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">{p.category}</p>
            <h3 className={`display mt-2 ${large ? 'text-3xl sm:text-4xl' : 'text-3xl'}`}>{p.title}</h3>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{p.summary}</p>
          </div>
          <button type="button" onClick={() => onOpen(p)} className="btn-ghost w-fit shrink-0 !px-5 !py-2.5">
            View Project <ArrowUpRight size={16} />
          </button>
        </div>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {p.tools.map((t) => <li key={t} className="chip">{t}</li>)}
        </ul>
      </article>
    </Reveal>
  )
}

function ProjectModal({ project, onClose }) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    if (!project || !dialog) return
    if (!dialog.open) dialog.showModal()
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [project])

  if (!project) return null
  const Demo = demos[project.demo]
  const close = () => { ref.current?.close(); onClose() }

  return (
    <dialog
      ref={ref}
      onCancel={(e) => { e.preventDefault(); close() }}
      onClick={(e) => e.target === ref.current && close()}
      aria-labelledby="project-title"
      className="m-0 h-[100dvh] max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-ink/60 backdrop:backdrop-blur-sm sm:m-auto sm:h-[calc(100dvh-4rem)] sm:max-w-5xl"
    >
      <div className="flex h-full flex-col overflow-hidden bg-paper sm:rounded-3xl">
        <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4 sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <TypeBadge type={project.type} />
            <span className="truncate text-sm text-muted">{project.category}</span>
          </div>
          <button type="button" onClick={close} autoFocus className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line hover:bg-ink hover:text-paper" aria-label="Close project details">
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 pb-10 pt-8 sm:px-8">
          <h2 id="project-title" className="display text-4xl sm:text-5xl">{project.title}</h2>

          {project.gallery?.length ? (
            <div className="mt-8 grid gap-4 sm:grid-cols-[1fr_auto]">
              {project.gallery.map((src, i) => (
                <img key={src} src={src} alt={`${project.title} screenshot ${i + 1}`} loading="lazy"
                  className={`rounded-2xl border border-line bg-paper-2 object-cover object-top ${i === 0 ? 'aspect-[16/10] w-full' : 'hidden aspect-[390/844] h-full max-h-[22rem] w-auto sm:block'}`} />
              ))}
            </div>
          ) : !Demo ? (
            <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl border border-line"><ProjectCover project={project} /></div>
          ) : null}

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div className="space-y-4 text-[1.02rem] leading-relaxed text-ink-soft">
              {project.description.map((d, i) => <p key={i}>{d}</p>)}
            </div>
            <div className="space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Highlights</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">{project.highlights.map((h) => <li key={h} className="chip">{h}</li>)}</ul>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Tools & technologies</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">{project.tools.map((t) => <li key={t} className="chip !border-accent/30 !text-accent-deep">{t}</li>)}</ul>
              </div>
              {project.liveUrl ? (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  Visit live website <ExternalLink size={16} />
                </a>
              ) : project.type === 'client' ? (
                <p className="text-sm text-muted">Live link available on request.</p>
              ) : null}
            </div>
          </div>

          {Demo && (
            <div className="mt-12 border-t border-line pt-10">
              <p className="eyebrow">Interactive demonstration</p>
              <div className="mt-6"><Demo /></div>
            </div>
          )}
        </div>
      </div>
    </dialog>
  )
}

export default function Projects() {
  const [active, setActive] = useState(null)
  return (
    <section id="projects" className="section bg-paper-2/60">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            index="04"
            eyebrow="Work & demonstrations"
            title="Featured projects."
            intro="A hands-on website project from my learning, plus demonstrations of how I organize content, research leads, and use AI tools. Demonstrations are clearly labelled and are not client work."
          />
        </div>
        <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => <ProjectCard key={p.id} p={p} i={i} onOpen={setActive} />)}
        </div>
      </div>
      <ProjectModal key={active?.id} project={active} onClose={() => setActive(null)} />
    </section>
  )
}
