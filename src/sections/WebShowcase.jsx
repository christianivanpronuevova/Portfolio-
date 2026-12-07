import { ArrowUpRight, Check } from 'lucide-react'
import { webDev } from '../content/siteConfig'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'

function Browser({ src, alt, url }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-paper/15 bg-[#1b1f24] shadow-2xl">
      <div className="flex items-center gap-1.5 border-b border-paper/10 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-paper/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-paper/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-paper/20" />
        <span className="ml-3 truncate text-[11px] text-paper/40">{url ? url.replace(/^https?:\/\//, '') : 'preview'}</span>
      </div>
      <img src={src} alt={alt} loading="lazy" className="aspect-[16/10] w-full object-cover object-top" />
    </div>
  )
}

function Phone({ src, alt }) {
  return (
    <div className="w-[34%] max-w-[9.5rem] overflow-hidden rounded-[1.6rem] border-[5px] border-[#2a2f36] bg-[#1b1f24] shadow-2xl">
      <img src={src} alt={alt} loading="lazy" className="aspect-[390/760] w-full object-cover object-top" />
    </div>
  )
}

export default function WebShowcase() {
  return (
    <section id="websites" className="section relative overflow-hidden bg-ink text-paper">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:64px_64px]" />
      <div className="container-x relative">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <SectionHeading index="05" eyebrow={webDev.eyebrow} title={webDev.title} intro={webDev.intro} light />
          <Reveal delay={120}>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-paper/45">{webDev.practicedTitle}</p>
            <ul className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {webDev.capabilities.map((c) => (
                <li key={c} className="flex items-center gap-2.5 text-[0.93rem] text-paper/80">
                  <Check size={15} className="shrink-0 text-clay" aria-hidden="true" /> {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="mt-20 space-y-24">
          {webDev.showcase.map((site, i) => (
            <Reveal key={site.title} className={`grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-14 ${i % 2 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
              <div className="relative pb-10 pr-4 sm:pr-10">
                <Browser src={site.desktop} alt={`${site.title} desktop screenshot`} url={site.url} />
                {site.mobile && (
                  <div className="absolute -bottom-0 right-0 flex w-full justify-end">
                    <Phone src={site.mobile} alt={`${site.title} mobile screenshot`} />
                  </div>
                )}
              </div>
              <div>
                <p className="font-mono text-xs text-paper/40">0{i + 1}</p>
                <h3 className="display mt-3 text-4xl sm:text-5xl">{site.title}</h3>
                <p className="mt-2 text-sm font-medium uppercase tracking-[0.12em] text-accent-soft">{site.kind}</p>
                <p className="mt-5 max-w-md leading-relaxed text-paper/70">{site.note}</p>
                {site.url && (
                  <a href={site.url} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-2 border-b border-paper/30 pb-1 text-sm font-semibold text-paper transition-colors hover:border-paper">
                    Visit website <ArrowUpRight size={15} />
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-24 border-t border-paper/10 pt-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-paper/45">{webDev.toolsTitle}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {webDev.tools.map((t) => (
              <li key={t} className="rounded-full border border-paper/15 px-4 py-2 text-sm text-paper/80">{t}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
