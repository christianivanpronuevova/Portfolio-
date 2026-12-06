import Reveal from './Reveal'

export default function SectionHeading({ index, eyebrow, title, intro, align = 'left', light = false }) {
  const center = align === 'center'
  return (
    <Reveal className={`max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
      <p className={`eyebrow ${light ? '!text-accent-soft' : ''}`}>
        {index && <span className="font-mono opacity-70">{index}</span>}
        <span className={`h-px w-6 ${light ? 'bg-accent-soft/60' : 'bg-accent/50'}`} />
        {eyebrow}
      </p>
      <h2 className={`display mt-5 text-4xl sm:text-5xl md:text-6xl ${light ? 'text-paper' : 'text-ink'}`}>{title}</h2>
      {intro && (
        <p className={`mt-6 text-base leading-relaxed sm:text-lg ${light ? 'text-paper/70' : 'text-muted'} ${center ? 'mx-auto' : ''} max-w-2xl`}>
          {intro}
        </p>
      )}
    </Reveal>
  )
}
