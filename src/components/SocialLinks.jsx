import { Mail, Link2 } from 'lucide-react'
import { contact } from '../content/siteConfig'
import { LinkedInIcon, FacebookIcon, UpworkIcon } from './BrandIcons'

// Builds the list of social links that actually have a URL.
export function getSocials() {
  const list = []
  if (contact.email) list.push({ label: 'Email', href: `mailto:${contact.email}`, Icon: Mail })
  if (contact.linkedin) list.push({ label: 'LinkedIn', href: contact.linkedin, Icon: LinkedInIcon })
  if (contact.upwork) list.push({ label: 'Upwork', href: contact.upwork, Icon: UpworkIcon })
  if (contact.facebook) list.push({ label: 'Facebook', href: contact.facebook, Icon: FacebookIcon })
  contact.others?.forEach((o) => o.url && list.push({ label: o.label, href: o.url, Icon: Link2 }))
  return list
}

export default function SocialLinks({ className = '', dark = false, noEmail = false }) {
  const socials = getSocials().filter((s) => !(noEmail && s.label === 'Email'))
  if (!socials.length) return null
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {socials.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target={href.startsWith('mailto:') ? undefined : '_blank'}
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            className={`grid h-10 w-10 place-items-center rounded-full border transition-colors ${
              dark ? 'border-paper/20 text-paper/80 hover:bg-paper hover:text-ink' : 'border-line text-ink-soft hover:bg-ink hover:text-paper'
            }`}
          >
            <Icon width={17} height={17} />
          </a>
        </li>
      ))}
    </ul>
  )
}
