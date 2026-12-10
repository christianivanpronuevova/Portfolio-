/* ==========================================================================
   SITE CONTENT — EDIT YOUR INFORMATION HERE
   --------------------------------------------------------------------------
   Almost everything you see on the website comes from this one file.
   Change the text between the quotes, save, and the website updates.

   • Fields marked  // TODO  are placeholders waiting for your real details.
   • Leave a link as ""  (empty) to hide that button or social icon.
   • Images go in  /public/images/ . Reference them like "/images/profile.jpg".
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. PERSONAL DETAILS
   -------------------------------------------------------------------------- */
export const profile = {
  fullName: 'Christian Ivan Pronuevo',
  shortName: 'Christian Ivan',
  initials: 'CI',
  location: 'Bulacan, Philippines',
  // Your main professional identity (shown large under your name and in the footer)
  roles: ['Virtual Assistant', 'Digital Operations', 'Lead Generation'],
  // Additional capabilities (shown smaller, below the roles)
  additional: ['AI Tools', 'AI Prompting', 'Beginner Website Development'],
  // Your photo. Put a square-ish image (at least 800×1000px) in /public/images/
  // and set e.g. photo: '/images/profile.jpg'. Leave "" to show the placeholder.
  photo: '/images/profile.webp', // circular portrait (transparent corners)
  photoAlt: 'Portrait of Christian Ivan Pronuevo',
  // Optional: link to a PDF resume in /public (e.g. '/Christian-Ivan-Resume.pdf')
  resumeUrl: '', // TODO: add your resume PDF (button hides while empty)
}

/* --------------------------------------------------------------------------
   2. CONTACT & SOCIAL LINKS   (empty "" = hidden on the site)
   -------------------------------------------------------------------------- */
export const contact = {
  email: 'christianivanpronuevova@gmail.com', // professional email
  linkedin: '', // TODO: full URL, e.g. 'https://www.linkedin.com/in/your-name'
  upwork: '', // TODO: full URL to your Upwork profile
  facebook: '', // TODO: full URL to your professional Facebook page
  // Add any other profiles here (OnlineJobs.ph, GitHub, Telegram, etc.)
  others: [
    // { label: 'OnlineJobs.ph', url: 'https://...' },
    // { label: 'Telegram', url: 'https://t.me/yourname' },
  ],
  // OPTIONAL form service. If empty, the contact form opens the visitor's
  // email app with the message pre-filled (needs `email` above).
  // To receive messages directly, create a free form at formspree.io and set
  // VITE_FORM_ENDPOINT in Vercel (see README). You can also paste it here.
  formEndpoint: import.meta.env.VITE_FORM_ENDPOINT || '',
}

/* --------------------------------------------------------------------------
   3. HERO (first screen)
   -------------------------------------------------------------------------- */
export const hero = {
  // Short line above your name
  greeting: 'Hello, I’m',
  intro:
    'A remote virtual assistant with nearly three years of experience in digital operations, content management, and lead generation. I help teams stay organized and keep digital work running smoothly. I’m also learning website development, building my first sites with the help of AI tools.',
  // Small facts shown under the intro. Keep them true — no invented numbers.
  facts: [
    { label: 'Experience', value: 'Nearly 3 years remote' },
    { label: 'Core work', value: 'VA · Operations · Leads' },
    { label: 'Currently learning', value: 'Web development' },
  ],
}

/* --------------------------------------------------------------------------
   4. ABOUT
   -------------------------------------------------------------------------- */
export const about = {
  title: 'Organized, reliable, and detail-focused.',
  paragraphs: [
    'For nearly three years I have worked remotely in digital operations, content management, administrative support, and lead generation. My day-to-day has involved keeping large volumes of digital content organized, tracked, uploaded, and quality-checked so that teams can rely on what they find.',
    'I have supported both lead generation and content teams: researching prospects, collecting and organizing lead data, fulfilling content requests, and maintaining structured folders in Google Drive and Dropbox. I am comfortable with repetitive, detail-heavy workflows, following standard operating procedures, and juggling multiple responsibilities without losing accuracy.',
    'Outside my core work, I use AI tools like Claude and ChatGPT every day, and I’m learning website development. I’m a beginner: I create websites with AI tools doing much of the coding, while I plan the content, review the results, and test them on different screens. My first hands-on project is a website for a nail salon, Nail Alchemy.',
  ],
  highlights: [
    'Nearly 3 years of remote work',
    'Supported remote content & lead generation teams',
    'High-volume digital asset organization',
    'Strong attention to detail and SOPs',
    'Clear, reliable team communication',
    'Daily use of AI tools',
  ],
  // Headings for the two lists beside the About text
  coreTitle: 'Professional experience',
  developingTitle: 'Additional & developing skills',
}

/* --------------------------------------------------------------------------
   5. AREAS OF WORK  (shown as a list inside the About section)
   icon = any icon name from https://lucide.dev/icons (PascalCase)
   -------------------------------------------------------------------------- */
export const services = [
  // level: 'core' = established professional experience
  //        'additional' = extra capability   'learning' = skill still developing
  {
    icon: 'Briefcase',
    title: 'Virtual Assistance',
    level: 'core',
    description: 'Administrative support, task coordination, file management, and daily operational assistance.',
  },
  {
    icon: 'Workflow',
    title: 'Digital Operations',
    level: 'core',
    description: 'Workflow coordination, documentation, content tracking, and digital organization.',
  },
  {
    icon: 'Target',
    title: 'Lead Generation',
    level: 'core',
    description: 'Online research, prospect identification, data collection, and lead organization.',
  },
  {
    icon: 'FolderKanban',
    title: 'Content Management',
    level: 'core',
    description: 'Content organization, asset management, uploading, scheduling, and quality checking.',
  },
  {
    icon: 'AtSign',
    title: 'Social Media Support',
    level: 'core',
    description: 'Instagram account assistance, content coordination, and social media organization.',
  },
  {
    icon: 'Sparkles',
    title: 'AI Tools & Prompting',
    level: 'additional',
    description: 'Using Claude and ChatGPT for research, writing, productivity, and organizing digital workflows.',
  },
  {
    icon: 'Code2',
    title: 'Website Development',
    level: 'learning',
    description: 'Beginner. Creating simple, responsive websites, a skill I’m actively developing.',
  },
]

/* --------------------------------------------------------------------------
   6. WEBSITE DEVELOPMENT SECTION
   -------------------------------------------------------------------------- */
export const webDev = {
  eyebrow: 'Website development · learning',
  title: 'Learning to build websites.',
  intro:
    'Website development is a skill I’m actively building, and I’m still a beginner. I build sites with help from AI tools like Claude, while I plan the structure and content, review each change, and test on desktop and mobile. These are my hands-on projects so far.',
  practicedTitle: 'What I’ve practiced so far',
  capabilities: [
    'Planning a page’s sections and content',
    'Writing prompts to create and refine a website',
    'Adjusting layouts, text, and images',
    'Checking how a site looks on phones and desktops',
    'Publishing a site on Vercel',
  ],
  toolsTitle: 'Tools I’ve used so far',
  tools: ['HTML & CSS (basics)', 'React', 'Next.js', 'Vite', 'Tailwind CSS', 'GitHub', 'Vercel'],
  // Website screenshots shown in the showcase. Add more blocks to add more sites.
  showcase: [
    {
      title: 'Nail Alchemy',
      kind: 'Hands-on learning project · Nail salon website',
      note: 'My first business website: a services menu, a filterable design gallery, an appointment request form, and a mobile-friendly layout.',
      desktop: '/images/projects/nail-alchemy-desktop.webp',
      mobile: '/images/projects/nail-alchemy-mobile.webp',
      url: 'https://nail-alchemy.vercel.app',
    },
  ],
}

/* --------------------------------------------------------------------------
   6a. SHORT-FORM EDITS SECTION (direct link: /#short-form)
   To ADD an edit: copy one block in `edits`, change the details.
   video/poster live in public/videos and public/images/edits.
   -------------------------------------------------------------------------- */
export const shortForm = {
  eyebrow: 'Short-form video editing',
  title: 'Short-Form Edits',
  intro:
    'Vertical Reels and Shorts I edit in CapCut Desktop: a strong hook in the first seconds, tight pacing, word-by-word captions, keyframed punch-ins and clean sound design.',
  edits: [
    {
      title: 'Why Your Dog Pulls on the Leash',
      kind: 'Vertical Reel · 9:16 · 33 s',
      label: 'Independent sample',
      hook: 'Your dog isn’t pulling to be bad.',
      note: 'A quick dog training tip: why dogs pull, the mistake owners make, and the simple fix. Built from licensed stock footage, with my own script, captions and sound design.',
      disclaimer: 'This is an independently created portfolio sample, not a paid client project.',
      video: '/videos/dog-leash-pulling.mp4',
      poster: '/images/edits/dog-leash-pulling-poster.webp',
    },
  ],
}

/* --------------------------------------------------------------------------
   6b. ANIMATION SECTION (AI-assisted learning projects)
   To ADD a short: copy one block in `shorts`, change the details.
   video/poster live in public/videos and public/images/animation.
   -------------------------------------------------------------------------- */
export const animation = {
  eyebrow: 'Animation · learning',
  title: 'Learning to make animated shorts.',
  intro:
    'Animation is something I’m exploring as a beginner. I make these short stories with AI tools like Claude doing much of the building, while I come up with the idea, plan the scenes, review each version, and decide what to change.',
  shortsTitle: '2D animated shorts',
  shorts: [
    {
      title: 'The Man Behind the Model',
      note: 'A short story about a work-from-home chat job.',
      video: '/videos/man-behind-the-model.mp4',
      poster: '/images/animation/man-behind-the-model-poster.webp',
    },
    {
      title: 'The Replacement',
      note: 'A night-shift agent and the new AI at the office.',
      video: '/videos/trained-replacement.mp4',
      poster: '/images/animation/trained-replacement-poster.webp',
    },
    {
      title: 'Voice Sold',
      note: 'A voice artist and an AI voice that sounds like him.',
      video: '/videos/voice-sold.mp4',
      poster: '/images/animation/voice-sold-poster.webp',
    },
  ],
  wip: {
    title: 'The Employee Who Trained His Replacement (3D)',
    label: 'Work in progress',
    note: 'My first try at a 3D short: an office set and three characters. It isn’t finished yet, so this is an early preview.',
    video: '/videos/office-3d-wip.mp4',
    poster: '/images/animation/office-3d-wip-poster.webp',
    image: '/images/animation/character-lineup-3d.webp',
    imageAlt: '3D character lineup: an older manager, an office worker, and a robot',
  },
}

/* --------------------------------------------------------------------------
   6c. AI PRODUCT ADS SECTION
   To ADD an ad: copy one block in `ads`, change the details.
   -------------------------------------------------------------------------- */
export const productAds = {
  eyebrow: 'Product ads · learning',
  title: 'AI Product Ads',
  intro:
    'Short vertical ads I made with AI video tools while learning. I write the idea and the tagline, plan each shot, and pick and edit the takes that work best. These are concept ads, not client work.',
  ads: [
    {
      title: 'Noir Atlas',
      kind: 'Perfume concept ad · 16 s',
      note: 'A dark, warm fragrance ad: amber light, desert dunes, and the line “Wear somewhere.”',
      video: '/videos/noir-atlas.mp4',
      poster: '/images/ads/noir-atlas-poster.webp',
    },
    {
      title: 'Orbit Cold Brew',
      kind: 'Coffee concept ad · 17 s',
      note: 'An empty glass, ice, and a slow pour that ends on the line “Cold. Smooth. Orbit.”',
      video: '/videos/orbit-cold-brew.mp4',
      poster: '/images/ads/orbit-cold-brew-poster.webp',
    },
  ],
}

/* --------------------------------------------------------------------------
   7. SKILLS (no percentages — just honest lists)
   -------------------------------------------------------------------------- */
export const skills = [
  // level: 'core' | 'additional' | 'learning'  (groups the cards under headings)
  { category: 'Administrative', level: 'core', icon: 'ClipboardList', items: ['Data Entry', 'File Management', 'Documentation', 'Online Research', 'Task Coordination'] },
  { category: 'Digital Operations', level: 'core', icon: 'Layers', items: ['Content Management', 'Digital Asset Management', 'Content Tracking', 'File Organization', 'Quality Checking'] },
  { category: 'Lead Generation & Social', level: 'core', icon: 'Target', items: ['Lead Generation', 'Prospect Research', 'Instagram Management', 'Social Media Coordination'] },
  { category: 'Tools', level: 'core', icon: 'Wrench', items: ['Google Workspace', 'Google Drive', 'Google Sheets', 'Microsoft Office & Excel', 'Dropbox', 'Telegram', 'CapCut (basic video editing)'] },
  { category: 'AI & Productivity', level: 'additional', icon: 'Sparkles', items: ['Claude', 'ChatGPT', 'AI Prompting', 'Workflow Assistance'] },
  { category: 'Website Development', level: 'learning', icon: 'Code2', items: ['Building simple websites', 'HTML & CSS basics', 'Responsive layouts', 'React, Vite & Tailwind CSS (basics)', 'Publishing on Vercel'] },
]

export const skillLevels = {
  core: { title: 'Core professional skills', note: 'Used daily in nearly three years of remote work.' },
  additional: { title: 'Additional capabilities', note: 'Tools I rely on to work faster and more accurately.' },
  learning: { title: 'Currently learning', note: 'Beginner level, learning by building.' },
}

/* --------------------------------------------------------------------------
   8. PROJECTS
   --------------------------------------------------------------------------
   To ADD a project: copy one block { ... }, paste it at the end of the list,
   and change the details.
   • type: 'client'   → paid work for a real business ("Client work" badge)
           'learning' → hands-on learning project ("Hands-on project" badge)
           'demo'     → demonstration / sample project ("Demonstration" badge)
   • image: '/images/projects/your-screenshot.jpg'  (leave "" for the designed cover)
   • cover: which designed cover to show when there is no image:
            'website' | 'folders' | 'leads' | 'ai'
   • liveUrl: the live website link (button hides while empty)
   • demo: optional built-in interactive sample shown in the details window:
            'folders' | 'leads' | 'ai'
   -------------------------------------------------------------------------- */
export const projects = [
  {
    id: 'nail-alchemy',
    title: 'Nail Alchemy Website',
    category: 'Website Development',
    type: 'learning',
    summary:
      'My first hands-on website project: a site for a nail salon, built while learning web development.',
    description: [
      'Nail Alchemy is a website I created for a nail salon. It is a hands-on project that shows what I have been learning: how to plan a business website, present its services clearly, and make it work well on phones and desktops.',
      'The site includes an introduction, an about section, a services menu, a filterable nail-design gallery, an appointment request form that prepares a message for the studio, and a contact section.',
      'I am a beginner in web development. I built this site with Claude, which wrote much of the code, while I planned the sections and content, reviewed and adjusted the results, and tested the layout.',
    ],
    highlights: ['Website layout', 'Business presentation', 'Mobile-friendly design', 'Service presentation', 'Design gallery with filters', 'Appointment request form'],
    tools: ['Next.js', 'Tailwind CSS', 'Claude'],
    // Screenshots of the live site (desktop and phone).
    image: '/images/projects/nail-alchemy-desktop.webp',
    gallery: ['/images/projects/nail-alchemy-desktop.webp', '/images/projects/nail-alchemy-mobile.webp'],
    cover: 'website',
    coverLabel: 'Nail Alchemy',
    liveUrl: 'https://nail-alchemy.vercel.app',
  },
  {
    id: 'content-organization',
    title: 'Digital Content Organization',
    category: 'Digital Operations',
    type: 'demo',
    summary:
      'A sample digital asset organization workflow showing folder structures, naming conventions, categorization, and asset tracking.',
    description: [
      'This demonstration shows how I approach organizing a large content library so that any team member can find, track, and reuse files quickly.',
      'It reflects the kind of structure I maintain in Google Drive and Dropbox: a predictable folder hierarchy, consistent file naming, clear status stages, and a tracker that records where every asset is in the workflow.',
    ],
    highlights: ['Folder structures', 'Content categorization', 'Digital file management', 'Asset tracking', 'Organized workflows'],
    tools: ['Google Drive', 'Dropbox', 'Google Sheets'],
    image: '',
    cover: 'folders',
    demo: 'folders',
    liveUrl: '',
  },
  {
    id: 'lead-generation',
    title: 'Lead Generation Workflow',
    category: 'Lead Generation',
    type: 'demo',
    summary:
      'A demonstration of prospect research, lead collection, and spreadsheet organization using a clean, repeatable research workflow.',
    description: [
      'This demonstration walks through a lead generation workflow: defining the target profile, researching prospects online, collecting the right data points, and organizing everything in a clean spreadsheet with status tracking.',
      'All businesses and contacts shown are fictional sample data created for this demonstration.',
    ],
    highlights: ['Prospect research', 'Lead collection', 'Spreadsheet organization', 'Data management', 'Research workflow'],
    tools: ['Google Sheets', 'Online research', 'LinkedIn', 'Business directories'],
    image: '',
    cover: 'leads',
    demo: 'leads',
    liveUrl: '',
  },
  {
    id: 'ai-website-development',
    title: 'How I Build a Website',
    category: 'Website Development',
    type: 'demo',
    summary:
      'The steps I follow as a beginner to plan, build, and check a simple website.',
    description: [
      'This demonstration shows the process I follow while learning website development: planning the sections, writing the content, building with help from AI tools, then reviewing and testing the result on desktop and mobile.',
    ],
    highlights: ['Website planning', 'Content structuring', 'Clear instructions', 'Reviewing & testing', 'Learning by doing'],
    tools: ['Claude', 'Vercel'],
    image: '',
    cover: 'ai',
    demo: 'ai',
    liveUrl: '',
  },
]

/* --------------------------------------------------------------------------
   9. EXPERIENCE
   No company names or dates are invented. Fill in the TODO fields when you
   are ready; empty fields are simply not shown.
   -------------------------------------------------------------------------- */
export const experienceSummary =
  'Supporting distributed teams across content operations, lead generation, and social media, with a focus on accuracy and organized systems.'

export const experience = [
  {
    role: 'Content Manager',
    company: '', // optional — leave "" to keep the company private
    period: '', // TODO: e.g. 'Mar 2023 – Present'
    type: 'Remote · Content Team',
    responsibilities: [
      'Organized and maintained large volumes of digital files in Google Drive and Dropbox, using consistent categorization so the team could find assets quickly',
      'Managed content uploads, publishing schedules, and tracking systems to keep deliverables on time',
      'Performed quality checks and basic editing so content met standards before release',
      'Created promotional materials and prepared digital resources for team use',
      'Processed requests, maintained records, and monitored task completion with team members',
    ],
  },
  {
    role: 'Lead Generation Specialist',
    company: '',
    period: '', // TODO
    type: 'Remote · Lead Generation Team',
    responsibilities: [
      'Researched and identified qualified leads, prospects, and candidates across multiple online platforms',
      'Conducted outreach and initial communication with prospects',
      'Collected, organized, and maintained lead data; kept tracking sheets updated and monitored outreach activity',
    ],
  },
  {
    role: 'Social Media Virtual Assistant',
    company: '',
    period: '', // TODO
    type: 'Remote',
    responsibilities: [
      'Supported daily social media account management, including Instagram',
      'Prepared digital content for publishing and assisted with content scheduling',
      'Kept clear communication with the team while handling account activities',
    ],
  },
]

/* --------------------------------------------------------------------------
   10. NAVIGATION (ids must match section ids)
   -------------------------------------------------------------------------- */
export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Websites', href: '#websites' },
  { label: 'Edits', href: '#short-form' },
  { label: 'Animation', href: '#animation' },
  { label: 'Ads', href: '#ads' },
  { label: 'Contact', href: '#contact' },
]
