// Icons used by name in siteConfig.js. To use a new icon from lucide.dev,
// import it below and add it to the `icons` map.
import {
  AtSign, Briefcase, ClipboardList, Code2, Compass, FolderKanban, Hammer, Layers,
  ListChecks, PackageCheck, Sparkles, Target, Workflow, Wrench, Globe, Search,
  Rocket, Lightbulb, Bot, Users, Mail, MonitorSmartphone,
} from 'lucide-react'

const icons = {
  AtSign, Briefcase, ClipboardList, Code2, Compass, FolderKanban, Hammer, Layers,
  ListChecks, PackageCheck, Sparkles, Target, Workflow, Wrench, Globe, Search,
  Rocket, Lightbulb, Bot, Users, Mail, MonitorSmartphone,
}

export default function Icon({ name, ...props }) {
  const Cmp = icons[name] || Sparkles
  return <Cmp aria-hidden="true" {...props} />
}
