import { useState } from 'react'
import { Mail, Send, ArrowUpRight, Copy, Check, MapPin } from 'lucide-react'
import { contact, profile } from '../content/siteConfig'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { getSocials } from '../components/SocialLinks'

const empty = { name: '', email: '', subject: '', message: '' }

function Field({ label, id, error, as: Tag = 'input', ...props }) {
  return (
    <div>
      <label htmlFor={id} className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{label}</label>
      <Tag
        id={id}
        name={id}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`mt-2 w-full rounded-xl border bg-card px-4 py-3 text-[0.97rem] text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-ink ${error ? 'border-clay' : 'border-line'}`}
        {...props}
      />
      {error && <p id={`${id}-error`} className="mt-1.5 text-xs text-clay">{error}</p>}
    </div>
  )
}

export default function Contact() {
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: 'idle', text: '' })
  const [copied, setCopied] = useState(false)
  const socials = getSocials().filter((s) => s.label !== 'Email')

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const validate = () => {
    const er = {}
    if (!form.name.trim()) er.name = 'Please enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) er.email = 'Please enter a valid email address.'
    if (!form.subject.trim()) er.subject = 'Please add a subject.'
    if (form.message.trim().length < 10) er.message = 'Please write a short message (at least 10 characters).'
    setErrors(er)
    return !Object.keys(er).length
  }

  const submit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    // Option A: a form service endpoint is configured → send directly
    if (contact.formEndpoint) {
      setStatus({ type: 'loading', text: 'Sending…' })
      try {
        const res = await fetch(contact.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        })
        if (!res.ok) throw new Error()
        setForm(empty)
        setStatus({ type: 'success', text: 'Thank you! Your message has been sent. I’ll get back to you by email.' })
      } catch {
        setStatus({ type: 'error', text: `Sorry, the message could not be sent. Please email me directly${contact.email ? ` at ${contact.email}` : ''}.` })
      }
      return
    }

    // Option B: no backend → open the visitor's email app with the message ready
    if (contact.email) {
      const body = `${form.message}\n\n— ${form.name}\n${form.email}`
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`
      setStatus({ type: 'success', text: 'Your email app should now open with your message ready. Just press send.' })
      return
    }
    setStatus({ type: 'error', text: 'Contact details are being updated. Please reach out through one of the profiles listed.' })
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch { /* clipboard unavailable */ }
  }

  return (
    <section id="contact" className="section relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-accent-soft/60 blur-3xl" />
      <div className="container-x relative">
        <SectionHeading
          index="08"
          eyebrow="Contact"
          title="Have a Project in Mind? Let’s Work Together."
          intro="Whether you need reliable remote support, help with lead generation, or a new website for your business, send me a message and I’ll reply by email."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal className="space-y-4">
            {contact.email && (
              <div className="card p-6 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Email</p>
                <a href={`mailto:${contact.email}`} className="mt-3 block break-all text-lg font-semibold underline decoration-line underline-offset-4 hover:decoration-ink sm:text-xl">
                  {contact.email}
                </a>
                <div className="mt-5 flex flex-wrap gap-2">
                  <a href={`mailto:${contact.email}`} className="btn-primary !px-5 !py-2.5"><Mail size={16} /> Send an email</a>
                  <button type="button" onClick={copyEmail} className="btn-ghost !px-5 !py-2.5" aria-live="polite">
                    {copied ? <><Check size={16} /> Copied</> : <><Copy size={16} /> Copy</>}
                  </button>
                </div>
              </div>
            )}

            {socials.length > 0 && (
              <ul className="card divide-y divide-line">
                {socials.map(({ label, href, Icon }) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between px-6 py-4 hover:bg-paper">
                      <span className="flex items-center gap-3 font-medium"><Icon width={18} height={18} className="text-accent" /> {label}</span>
                      <ArrowUpRight size={18} className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            )}

            <div className="card p-6 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">What happens next</p>
              <ol className="mt-4 space-y-3">
                {['You send a short message about your project or the support you need.', 'I reply by email to ask questions and understand the scope.', 'We agree on the tasks, timeline, and how we’ll work together.'].map((t, i) => (
                  <li key={t} className="flex gap-3 text-[0.95rem] leading-relaxed text-ink-soft">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent-soft font-mono text-[11px] font-semibold text-accent-deep">{i + 1}</span>
                    {t}
                  </li>
                ))}
              </ol>
            </div>

            <p className="flex items-center gap-2 px-1 text-sm text-muted">
              <MapPin size={15} aria-hidden="true" /> {profile.location} · remote-first
            </p>
          </Reveal>

          <Reveal delay={120}>
            <form onSubmit={submit} noValidate className="card grid gap-5 p-6 sm:grid-cols-2 sm:p-8">
              <Field label="Name" id="name" autoComplete="name" placeholder="Your name" value={form.name} onChange={update} error={errors.name} />
              <Field label="Email" id="email" type="email" autoComplete="email" placeholder="you@company.com" value={form.email} onChange={update} error={errors.email} />
              <div className="sm:col-span-2">
                <Field label="Subject" id="subject" placeholder="e.g. Website for my business" value={form.subject} onChange={update} error={errors.subject} />
              </div>
              <div className="sm:col-span-2">
                <Field label="Message" id="message" as="textarea" rows={5} placeholder="Tell me a little about your project or the support you need…" value={form.message} onChange={update} error={errors.message} />
              </div>
              <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-muted">
                  {contact.formEndpoint ? 'Your message is sent securely to my inbox.' : 'Submitting opens your email app with this message ready to send.'}
                </p>
                <button type="submit" disabled={status.type === 'loading'} className="btn-accent shrink-0 disabled:opacity-60">
                  {status.type === 'loading' ? 'Sending…' : 'Send Message'} <Send size={16} />
                </button>
              </div>
              <p role="status" aria-live="polite" className={`text-sm sm:col-span-2 ${status.type === 'error' ? 'text-clay' : 'text-accent'} ${status.text ? '' : 'sr-only'}`}>
                {status.text}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
