// Designed cover artwork for projects that don't have a screenshot yet.
// Pure SVG/CSS: fast, crisp and easy to replace with a real image later.

function Folders() {
  const rows = [
    ['01_Raw', 'w-24'], ['02_In-Review', 'w-28'], ['03_Approved', 'w-24'], ['04_Scheduled', 'w-28'], ['05_Published', 'w-24'],
  ]
  return (
    <div className="absolute inset-0 bg-[#e6ece8] p-6 pt-14 sm:p-8 sm:pt-14">
      <div className="grid h-full grid-cols-5 gap-4">
        <div className="col-span-2 space-y-2.5 rounded-xl bg-white/70 p-4 shadow-sm">
          <span className="block h-2 w-16 rounded bg-ink/60" />
          {rows.map(([name], i) => (
            <div key={name} className="flex items-center gap-2" style={{ paddingLeft: i === 2 ? 10 : 0 }}>
              <svg width="16" height="13" viewBox="0 0 16 13" aria-hidden="true" className="shrink-0"><path d="M0 2a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2Z" fill={i === 2 ? '#1e5b4f' : '#9fb8ae'} /></svg>
              <span className="truncate whitespace-nowrap text-[10px] font-medium text-ink/70">{name}</span>
            </div>
          ))}
        </div>
        <div className="col-span-3 grid grid-cols-3 content-start gap-3">
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className="aspect-square rounded-lg bg-white/80 p-1.5 shadow-sm">
              <div className={`h-3/4 rounded ${['bg-[#cfdcd6]', 'bg-[#efe0d4]', 'bg-[#dfe3e8]'][i % 3]}`} />
              <span className="mt-1 block h-1 w-3/4 rounded bg-ink/20" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function Leads() {
  const status = ['bg-accent', 'bg-clay', 'bg-ink/30', 'bg-accent', 'bg-ink/30', 'bg-clay']
  return (
    <div className="absolute inset-0 bg-[#efe7dc] p-6 pt-14 sm:p-8 sm:pt-14">
      <div className="h-full overflow-hidden rounded-xl bg-white/85 shadow-sm">
        <div className="flex gap-1 border-b border-ink/10 bg-ink/[0.03] px-3 py-2">
          {['Business', 'Industry', 'Location', 'Source', 'Status'].map((h) => (
            <span key={h} className="flex-1 text-[9px] font-semibold uppercase tracking-wide text-ink/60">{h}</span>
          ))}
        </div>
        {status.map((c, i) => (
          <div key={i} className="flex items-center gap-1 border-b border-ink/5 px-3 py-2.5">
            <span className="h-1.5 flex-1 rounded bg-ink/50" style={{ maxWidth: `${50 + (i * 13) % 40}%` }} />
            <span className="h-1.5 flex-1 rounded bg-ink/20" />
            <span className="h-1.5 flex-1 rounded bg-ink/20" />
            <span className="h-1.5 flex-1 rounded bg-ink/15" />
            <span className="flex flex-1 items-center"><span className={`h-3 w-10 rounded-full ${c}`} /></span>
          </div>
        ))}
      </div>
    </div>
  )
}

function Ai() {
  return (
    <div className="absolute inset-0 bg-ink p-6 pt-14 sm:p-8 sm:pt-14">
      <div aria-hidden="true" className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-accent/60 blur-3xl" />
      <div className="relative flex h-full flex-col justify-center gap-3">
        <div className="max-w-[80%] self-end rounded-2xl rounded-br-sm bg-paper/90 px-4 py-3">
          <span className="block h-1.5 w-40 max-w-full rounded bg-ink/60" />
          <span className="mt-1.5 block h-1.5 w-28 rounded bg-ink/30" />
        </div>
        <div className="max-w-[85%] rounded-2xl rounded-bl-sm border border-paper/15 bg-paper/[0.06] px-4 py-3">
          <div className="mb-2 flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-clay" />
            <span className="h-1.5 w-12 rounded bg-paper/50" />
          </div>
          <span className="block h-1.5 w-52 max-w-full rounded bg-paper/40" />
          <span className="mt-1.5 block h-1.5 w-44 max-w-full rounded bg-paper/25" />
          <div className="mt-3 rounded-lg bg-black/40 p-2 font-mono text-[9px] leading-relaxed text-accent-soft/80">
            {'<section id="hero">'}<br />&nbsp;&nbsp;{'<h1>…</h1>'}<br />{'</section>'}
          </div>
        </div>
      </div>
    </div>
  )
}

function Website({ label = 'Website' }) {
  return (
    <div className="absolute inset-0 bg-[#f3e7e1] p-6 pt-14 sm:p-8 sm:pt-14">
      <div className="h-full overflow-hidden rounded-xl bg-[#fbf8f5] shadow-sm">
        <div className="flex items-center gap-1 border-b border-ink/10 px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-ink/15" /><span className="h-2 w-2 rounded-full bg-ink/15" /><span className="h-2 w-2 rounded-full bg-ink/15" />
        </div>
        <div className="grid grid-cols-2 gap-4 p-5">
          <div>
            <p className="display text-2xl text-ink">{label}</p>
            <span className="mt-3 block h-1.5 w-full rounded bg-ink/20" />
            <span className="mt-1.5 block h-1.5 w-3/4 rounded bg-ink/20" />
            <span className="mt-4 block h-5 w-20 rounded-full bg-ink" />
          </div>
          <div className="aspect-[4/5] rounded-t-full bg-[linear-gradient(155deg,#efdcd2,#b98a7a)]" />
        </div>
      </div>
    </div>
  )
}

export default function ProjectCover({ project, className = '' }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`${project.title} preview`}
        loading="lazy"
        decoding="async"
        className={`absolute inset-0 h-full w-full object-cover object-top ${className}`}
      />
    )
  }
  const map = { folders: Folders, leads: Leads, ai: Ai, website: Website }
  const Cmp = map[project.cover] || Website
  return (
    <div role="img" aria-label={`${project.title} illustration`} className={className}>
      <Cmp label={project.coverLabel} />
    </div>
  )
}
