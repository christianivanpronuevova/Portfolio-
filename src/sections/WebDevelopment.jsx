import { ArrowUpRight, Check } from 'lucide-react'
import { webDev } from '../content/siteConfig'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'

function BrowserMock() {
  return (
    <div className="relative" aria-hidden="true">
      <div className="overflow-hidden rounded-2xl border border-paper/15 bg-[#1b1f24] shadow-2xl">
        <div className="flex items-center gap-1.5 border-b border-paper/10 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-paper/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-paper/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-paper/20" />
          <span className="ml-3 h-5 flex-1 rounded-full bg-paper/5 px-3 text-[10px] leading-5 text-paper/40">yourbusiness.com</span>
        </div>
        <div className="space-y-4 p-5">
          <div className="flex items-center justify-between">
            <span className="h-2.5 w-16 rounded bg-paper/50" />
            <div className="flex gap-2">
              {[1, 2, 3].map((k) => <span key={k} className="h-2 w-8 rounded bg-paper/15" />)}
              <span className="h-2 w-12 rounded bg-clay/80" />
            </div>
          </div>
          <div className="grid grid-cols-5 gap-4 pt-3">
            <div className="col-span-3 space-y-2.5">
              <span className="block h-4 w-full rounded bg-paper/70" />
              <span className="block h-4 w-4/5 rounded bg-paper/70" />
              <span className="block h-2 w-full rounded bg-paper/15" />
              <span className="block h-2 w-3/4 rounded bg-paper/15" />
              <div className="flex gap-2 pt-2">
                <span className="h-6 w-20 rounded-full bg-accent" />
                <span className="h-6 w-16 rounded-full border border-paper/20" />
              </div>
            </div>
            <div className="col-span-2 rounded-xl bg-[linear-gradient(150deg,#2a5c51,#b8643c)] opacity-90" />
          </div>
          <div className="grid grid-cols-3 gap-3 pt-2">
            {[1, 2, 3].map((k) => (
              <div key={k} className="space-y-2 rounded-lg border border-paper/10 p-3">
                <span className="block h-5 w-5 rounded bg-accent/70" />
                <span className="block h-2 w-full rounded bg-paper/30" />
                <span className="block h-2 w-2/3 rounded bg-paper/15" />
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* phone */}
      <div className="absolute -bottom-10 -right-2 w-28 overflow-hidden rounded-[1.4rem] border-4 border-[#2a2f36] bg-[#1b1f24] p-2.5 shadow-2xl sm:-right-6 sm:w-32">
        <span className="mx-auto mb-2 block h-1 w-8 rounded-full bg-paper/20" />
        <span className="block h-2.5 w-full rounded bg-paper/70" />
        <span className="mt-1.5 block h-2.5 w-3/4 rounded bg-paper/70" />
        <span className="mt-3 block h-14 rounded-lg bg-[linear-gradient(150deg,#2a5c51,#b8643c)]" />
        <span className="mt-3 block h-4 w-14 rounded-full bg-accent" />
        <span className="mt-3 block h-1.5 w-full rounded bg-paper/15" />
        <span className="mt-1 block h-1.5 w-2/3 rounded bg-paper/15" />
      </div>
    </div>
  )
}

export default function WebDevelopment() {
  return (
    <section id="web-development" className="section relative overflow-hidden bg-ink text-paper">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:64px_64px]" />
      <div className="container-x relative">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading index="03" eyebrow="Website development" title={webDev.title} intro={webDev.intro} light />
            <Reveal delay={120}>
              <ul className="mt-10 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {webDev.capabilities.map((c) => (
                  <li key={c} className="flex items-center gap-3 text-[0.95rem] text-paper/85">
                    <Check size={16} className="shrink-0 text-clay" aria-hidden="true" /> {c}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <Reveal delay={150} className="pb-10 lg:pl-6">
            <BrowserMock />
          </Reveal>
        </div>

        <Reveal className="mt-20">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-paper/50">Tools & technologies I work with</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {webDev.tools.map((t) => (
              <li key={t} className="rounded-full border border-paper/15 px-4 py-2 text-sm text-paper/85 transition-colors hover:border-paper/50">
                {t}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="mt-16 flex flex-col items-start justify-between gap-8 rounded-3xl border border-paper/10 bg-paper/[0.04] p-8 sm:p-10 md:flex-row md:items-center">
          <h3 className="display max-w-xl text-3xl sm:text-4xl">{webDev.cta}</h3>
          <a href="#contact" className="btn shrink-0 bg-paper text-ink hover:-translate-y-0.5 hover:bg-accent-soft">
            Let’s build it <ArrowUpRight size={16} />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
