import { productAds } from '../content/siteConfig'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'

export default function ProductAds() {
  return (
    <section id="ads" className="section bg-ink text-paper">
      <div className="container-x">
        <SectionHeading index="08" eyebrow={productAds.eyebrow} title={productAds.title} intro={productAds.intro} light />
        <div className="mx-auto mt-16 grid max-w-3xl grid-cols-1 gap-12 sm:grid-cols-2">
          {productAds.ads.map((ad, i) => (
            <Reveal key={ad.title} delay={i * 80}>
              <video
                className="aspect-[9/16] w-full rounded-2xl bg-black object-cover shadow-2xl"
                src={ad.video}
                poster={ad.poster}
                controls
                playsInline
                preload="none"
                aria-label={`${ad.title} product ad`}
              />
              <h3 className="display mt-6 text-3xl">{ad.title}</h3>
              <p className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-accent-soft">{ad.kind}</p>
              <p className="mt-3 leading-relaxed text-paper/70">{ad.note}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
