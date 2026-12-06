// Interactive sample content shown inside the project details window.
// Everything here is DEMONSTRATION data, not client work.
import { useState } from 'react'
import { Folder, FolderOpen, FileImage, FileVideo, FileText, ChevronRight } from 'lucide-react'

/* ---------- Digital content organization ---------- */
const tree = [
  { name: '2025_Brand-Content', children: [
    { name: '01_Raw-Uploads', children: [{ file: 'IMG_raw_0412.jpg', kind: 'img' }, { file: 'VID_raw_0412.mp4', kind: 'vid' }] },
    { name: '02_In-Review', children: [{ file: '2025-04-12_IG_Post_SpringPromo_v2.jpg', kind: 'img' }] },
    { name: '03_Approved', children: [
      { name: 'Instagram', children: [{ file: '2025-04-14_IG_Reel_ProductDemo_FINAL.mp4', kind: 'vid' }, { file: '2025-04-15_IG_Carousel_Tips_FINAL.jpg', kind: 'img' }] },
      { name: 'Website', children: [{ file: '2025-04_Web_Banner_Hero_FINAL.jpg', kind: 'img' }] },
    ] },
    { name: '04_Scheduled', children: [{ file: 'Content_Calendar_April.xlsx', kind: 'doc' }] },
    { name: '05_Published-Archive', children: [{ file: '2025-03_Archive_Index.pdf', kind: 'doc' }] },
    { name: '_Templates & SOPs', children: [{ file: 'SOP_Naming-Convention.pdf', kind: 'doc' }, { file: 'SOP_Upload-Checklist.pdf', kind: 'doc' }] },
  ] },
]

function Node({ node, depth = 0 }) {
  const [open, setOpen] = useState(depth < 2)
  if (node.file) {
    const Icon = node.kind === 'img' ? FileImage : node.kind === 'vid' ? FileVideo : FileText
    return (
      <li className="flex items-center gap-2 py-1 text-[13px] text-ink-soft" style={{ paddingLeft: depth * 16 + 22 }}>
        <Icon size={14} className="shrink-0 text-muted" aria-hidden="true" />
        <span className="truncate font-mono text-[12px]">{node.file}</span>
      </li>
    )
  }
  return (
    <li>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center gap-1.5 rounded-md py-1 text-left text-[13px] font-medium hover:bg-paper-2"
        style={{ paddingLeft: depth * 16 }}
      >
        <ChevronRight size={14} className={`shrink-0 text-muted transition-transform ${open ? 'rotate-90' : ''}`} aria-hidden="true" />
        {open ? <FolderOpen size={15} className="shrink-0 text-accent" aria-hidden="true" /> : <Folder size={15} className="shrink-0 text-accent" aria-hidden="true" />}
        {node.name}
      </button>
      {open && <ul>{node.children.map((c, i) => <Node key={i} node={c} depth={depth + 1} />)}</ul>}
    </li>
  )
}

const tracker = [
  ['IG_Reel_ProductDemo', 'Instagram', 'Approved', '2025-04-14'],
  ['IG_Carousel_Tips', 'Instagram', 'Scheduled', '2025-04-15'],
  ['Web_Banner_Hero', 'Website', 'Published', '2025-04-02'],
  ['IG_Post_SpringPromo', 'Instagram', 'In review', '2025-04-18'],
]
const statusStyle = {
  Published: 'bg-accent text-paper', Scheduled: 'bg-accent-soft text-accent-deep', Approved: 'bg-clay-soft text-clay', 'In review': 'bg-paper-2 text-ink-soft',
}

export function FoldersDemo() {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 [&>*]:min-w-0">
      <div className="rounded-2xl border border-line bg-card p-4">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">Folder structure (click to expand)</p>
        <ul>{tree.map((n, i) => <Node key={i} node={n} />)}</ul>
      </div>
      <div className="space-y-5">
        <div className="rounded-2xl border border-line bg-card p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Naming convention</p>
          <p className="mt-3 rounded-lg bg-paper-2 px-3 py-2 font-mono text-[12px] text-ink">YYYY-MM-DD_Platform_Type_Topic_Version</p>
          <p className="mt-2 text-sm text-muted">Every file sorts by date and can be identified without opening it.</p>
        </div>
        <div className="overflow-x-auto rounded-2xl border border-line bg-card p-4">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">Asset tracker</p>
          <table className="w-full min-w-[420px] text-left text-[13px]">
            <thead><tr className="text-muted"><th className="pb-2 font-medium">Asset</th><th className="pb-2 font-medium">Channel</th><th className="pb-2 font-medium">Status</th><th className="pb-2 font-medium">Date</th></tr></thead>
            <tbody>
              {tracker.map(([a, c, s, d]) => (
                <tr key={a} className="border-t border-line">
                  <td className="py-2 font-mono text-[12px]">{a}</td><td className="py-2">{c}</td>
                  <td className="py-2"><span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${statusStyle[s]}`}>{s}</span></td>
                  <td className="py-2 text-muted">{d}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

/* ---------- Lead generation ---------- */
const leads = [
  { business: 'Brightline Dental Studio', industry: 'Dental clinic', location: 'Austin, TX', role: 'Practice Manager', site: 'brightline-dental.example', source: 'Google Maps', status: 'Qualified' },
  { business: 'Northgate Realty Group', industry: 'Real estate', location: 'Denver, CO', role: 'Broker / Owner', site: 'northgate-realty.example', source: 'LinkedIn', status: 'Contacted' },
  { business: 'Fern & Field Café', industry: 'Food & beverage', location: 'Portland, OR', role: 'Owner', site: 'fernfield.example', source: 'Instagram', status: 'New' },
  { business: 'Summit Physio Clinic', industry: 'Healthcare', location: 'Calgary, AB', role: 'Clinic Director', site: 'summitphysio.example', source: 'Business directory', status: 'Qualified' },
  { business: 'Harbor Home Cleaning', industry: 'Home services', location: 'Tampa, FL', role: 'Operations Lead', site: 'harborclean.example', source: 'Google Maps', status: 'New' },
  { business: 'Atlas Fitness Co.', industry: 'Fitness', location: 'Brisbane, QLD', role: 'Founder', site: 'atlasfit.example', source: 'LinkedIn', status: 'Contacted' },
]
const leadStatus = { New: 'bg-paper-2 text-ink-soft', Contacted: 'bg-clay-soft text-clay', Qualified: 'bg-accent-soft text-accent-deep' }

export function LeadsDemo() {
  const [filter, setFilter] = useState('All')
  const rows = filter === 'All' ? leads : leads.filter((l) => l.status === filter)
  const steps = ['Define the ideal customer profile', 'Research prospects on Google Maps, LinkedIn & directories', 'Collect verified business details', 'Organize, de-duplicate & tag in the sheet', 'Track outreach status']
  return (
    <div className="space-y-5">
      <ol className="grid gap-2 sm:grid-cols-5">
        {steps.map((s, i) => (
          <li key={s} className="rounded-xl border border-line bg-card p-3 text-[13px] leading-snug">
            <span className="font-mono text-[11px] text-accent">Step {i + 1}</span>
            <p className="mt-1">{s}</p>
          </li>
        ))}
      </ol>
      <div className="rounded-2xl border border-line bg-card p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Sample lead sheet · fictional data</p>
          <div className="flex gap-1" role="group" aria-label="Filter by status">
            {['All', 'New', 'Contacted', 'Qualified'].map((f) => (
              <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${filter === f ? 'bg-ink text-paper' : 'border border-line hover:border-ink/40'}`}>
                {f}
              </button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-[13px]">
            <thead><tr className="text-muted">{['Business', 'Industry', 'Location', 'Decision maker', 'Website', 'Source', 'Status'].map((h) => <th key={h} className="pb-2 pr-3 font-medium">{h}</th>)}</tr></thead>
            <tbody>
              {rows.map((l) => (
                <tr key={l.business} className="border-t border-line">
                  <td className="py-2 pr-3 font-medium">{l.business}</td><td className="py-2 pr-3">{l.industry}</td><td className="py-2 pr-3">{l.location}</td>
                  <td className="py-2 pr-3">{l.role}</td><td className="py-2 pr-3 font-mono text-[12px] text-muted">{l.site}</td><td className="py-2 pr-3">{l.source}</td>
                  <td className="py-2"><span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${leadStatus[l.status]}`}>{l.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-muted">All businesses, websites (.example) and details are invented for this demonstration. No real contact data is shown.</p>
      </div>
    </div>
  )
}

/* ---------- AI-assisted development ---------- */
const aiSteps = [
  { title: 'Plan', prompt: 'Act as a web strategist. For a small nail salon, suggest a one-page website structure, the goal of each section, and the content the owner needs to provide.', out: 'Hero → About → Services menu → Gallery → Booking request → Contact. A checklist of photos, prices and opening hours to collect from the owner.' },
  { title: 'Structure content', prompt: 'Rewrite these service notes into short, friendly descriptions under 30 words each. Keep a premium but warm tone.', out: 'Clear service cards with consistent length and tone, ready to place into the layout.' },
  { title: 'Build', prompt: 'Using React and Tailwind CSS, build a responsive services section with 3 columns on desktop and 1 on mobile. Use semantic HTML and accessible buttons.', out: 'Code that I paste in, check in the browser, and refine with follow-up prompts until it looks right on phones and desktops.' },
  { title: 'Test & refine', prompt: 'Review this page for accessibility, broken links, and mobile layout issues. List problems by priority.', out: 'A list of fixes to work through. I check each change in the browser before publishing.' },
]

export function AiDemo() {
  const [active, setActive] = useState(0)
  const s = aiSteps[active]
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="AI workflow steps">
        {aiSteps.map((st, i) => (
          <button key={st.title} type="button" role="tab" aria-selected={active === i} onClick={() => setActive(i)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${active === i ? 'bg-ink text-paper' : 'border border-line hover:border-ink/40'}`}>
            <span className="mr-1.5 font-mono text-xs opacity-60">0{i + 1}</span>{st.title}
          </button>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-2" role="tabpanel">
        <div className="rounded-2xl bg-ink p-5 text-paper">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-paper/50">Example prompt</p>
          <p className="mt-3 font-mono text-[13px] leading-relaxed text-paper/90">“{s.prompt}”</p>
        </div>
        <div className="rounded-2xl border border-line bg-card p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">What it produces · my role</p>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{s.out}</p>
        </div>
      </div>
      <p className="text-xs text-muted">Illustrative prompts from my learning process. AI writes much of the code; I plan, review, and test the results.</p>
    </div>
  )
}
